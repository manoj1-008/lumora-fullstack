import { describe, it, expect, beforeEach, vi } from 'vitest';
import request from 'supertest';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const { createApp } = require('../src/app');
const User = require('../src/models/User');
const Course = require('../src/models/Course');
const { signToken } = require('../src/utils/jwt');

describe('LUMORA REST API Integration & Security Tests', () => {
  const app = createApp();
  const userId = new mongoose.Types.ObjectId();
  const adminId = new mongoose.Types.ObjectId();
  const courseId = new mongoose.Types.ObjectId();

  let mockUser;
  let mockAdmin;
  let mockCourse;

  beforeEach(async () => {
    vi.restoreAllMocks();
    const hashedPassword = await bcrypt.hash('Password123!', 10);

    mockUser = {
      _id: userId,
      name: 'Aarav Sharma',
      email: 'learner@lumora.dev',
      password: hashedPassword,
      role: 'user',
      bio: 'CS student',
      learningGoal: 'Master MERN',
      skills: ['React', 'Node.js'],
      isActive: true,
      comparePassword: (pw) => bcrypt.compare(pw, hashedPassword),
      save: vi.fn().mockResolvedValue(true),
      toJSON() {
        return {
          id: this._id.toString(),
          name: this.name,
          email: this.email,
          role: this.role,
          bio: this.bio,
          learningGoal: this.learningGoal,
          skills: this.skills,
          isActive: this.isActive
        };
      }
    };

    mockAdmin = {
      ...mockUser,
      _id: adminId,
      name: 'Admin Lumora',
      email: 'admin@lumora.dev',
      role: 'admin',
      save: vi.fn().mockResolvedValue(true),
      toJSON() {
        return {
          id: this._id.toString(),
          name: this.name,
          email: this.email,
          role: this.role,
          isActive: this.isActive
        };
      }
    };

    mockCourse = {
      _id: courseId,
      title: 'TypeScript Full-Stack Mastery',
      description: 'Complete guide to React, TypeScript, Express, and MongoDB.',
      category: 'Full-Stack Development',
      difficulty: 'Intermediate',
      status: 'in_progress',
      progress: 50,
      estimatedHours: 14,
      tags: ['React', 'TypeScript'],
      createdBy: userId,
      populate: vi.fn().mockResolvedValue(true),
      save: vi.fn().mockResolvedValue(true),
      deleteOne: vi.fn().mockResolvedValue(true),
      toJSON() {
        return {
          id: this._id.toString(),
          title: this.title,
          description: this.description,
          category: this.category,
          difficulty: this.difficulty,
          status: this.status,
          progress: this.progress,
          estimatedHours: this.estimatedHours,
          tags: this.tags
        };
      }
    };
  });

  it('GET /api/health returns healthy status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.service).toBe('lumora-api');
  });

  it('POST /api/v1/auth/register validates input and creates a user with JWT', async () => {
    vi.spyOn(User, 'findOne').mockResolvedValue(null);
    vi.spyOn(User, 'create').mockResolvedValue(mockUser);

    const badRes = await request(app).post('/api/v1/auth/register').send({
      name: 'A',
      email: 'invalid-email',
      password: 'weak'
    });
    expect(badRes.status).toBe(400);
    expect(badRes.body.details.length).toBeGreaterThan(0);

    const okRes = await request(app).post('/api/v1/auth/register').send({
      name: 'Aarav Sharma',
      email: 'learner@lumora.dev',
      password: 'Password123!'
    });
    expect(okRes.status).toBe(201);
    expect(okRes.body.data.token).toBeTruthy();
    expect(okRes.body.data.user.email).toBe('learner@lumora.dev');
  });

  it('POST /api/v1/auth/login authenticates valid credentials and rejects wrong password', async () => {
    vi.spyOn(User, 'findOne').mockReturnValue({
      select: vi.fn().mockResolvedValue(mockUser)
    });

    const failRes = await request(app).post('/api/v1/auth/login').send({
      email: 'learner@lumora.dev',
      password: 'WrongPassword1!'
    });
    expect(failRes.status).toBe(401);

    const okRes = await request(app).post('/api/v1/auth/login').send({
      email: 'learner@lumora.dev',
      password: 'Password123!'
    });
    expect(okRes.status).toBe(200);
    expect(okRes.body.data.token).toBeTruthy();
  });

  it('GET /api/v1/auth/me requires Bearer JWT and returns authenticated profile', async () => {
    const unauthRes = await request(app).get('/api/v1/auth/me');
    expect(unauthRes.status).toBe(401);

    vi.spyOn(User, 'findById').mockResolvedValue(mockUser);
    const token = signToken(mockUser);

    const okRes = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(okRes.status).toBe(200);
    expect(okRes.body.data.user.email).toBe('learner@lumora.dev');
  });

  it('RBAC blocks non-admin users from /api/v1/admin/overview and allows admins', async () => {
    const userToken = signToken(mockUser);
    const adminToken = signToken(mockAdmin);

    vi.spyOn(User, 'findById').mockResolvedValueOnce(mockUser);
    const forbiddenRes = await request(app)
      .get('/api/v1/admin/overview')
      .set('Authorization', `Bearer ${userToken}`);
    expect(forbiddenRes.status).toBe(403);

    vi.spyOn(User, 'findById').mockResolvedValueOnce(mockAdmin);
    vi.spyOn(User, 'countDocuments').mockResolvedValue(3);
    vi.spyOn(Course, 'countDocuments').mockResolvedValue(6);
    vi.spyOn(User, 'aggregate').mockResolvedValue([
      { _id: 'admin', count: 1 },
      { _id: 'user', count: 2 }
    ]);

    const adminRes = await request(app)
      .get('/api/v1/admin/overview')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(adminRes.status).toBe(200);
    expect(adminRes.body.data.overview.totalUsers).toBe(3);
    expect(adminRes.body.data.overview.totalCourses).toBe(6);
  });

  it('Course CRUD creates, updates, and deletes a learning module for its owner', async () => {
    const userToken = signToken(mockUser);
    vi.spyOn(User, 'findById').mockResolvedValue(mockUser);
    vi.spyOn(Course, 'create').mockResolvedValue(mockCourse);
    vi.spyOn(Course, 'findById').mockResolvedValue(mockCourse);

    const createRes = await request(app)
      .post('/api/v1/courses')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        title: 'TypeScript Full-Stack Mastery',
        description: 'Complete guide to React, TypeScript, Express, and MongoDB.',
        category: 'Full-Stack Development',
        difficulty: 'Intermediate',
        progress: 50,
        estimatedHours: 14,
        tags: ['React', 'TypeScript']
      });
    expect(createRes.status).toBe(201);
    expect(createRes.body.data.course.title).toBe('TypeScript Full-Stack Mastery');

    const updateRes = await request(app)
      .patch(`/api/v1/courses/${courseId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ progress: 100 });
    expect(updateRes.status).toBe(200);
    expect(mockCourse.status).toBe('completed');

    const deleteRes = await request(app)
      .delete(`/api/v1/courses/${courseId}`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body.success).toBe(true);
  });

  it('Returns structured 404 JSON for unknown routes', async () => {
    const res = await request(app).get('/api/v1/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
