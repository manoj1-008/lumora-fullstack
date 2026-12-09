require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const User = require('../models/User');
const Course = require('../models/Course');

const DEMO_USERS = [
  {
    name: 'Admin Lumora',
    email: 'admin@lumora.dev',
    password: 'Password123!',
    role: 'admin',
    bio: 'Platform administrator overseeing curriculum quality and role governance.',
    learningGoal: 'Scale adaptive technical learning paths across engineering cohorts',
    skills: ['System Architecture', 'Node.js', 'MongoDB', 'Security']
  },
  {
    name: 'Maya Patel',
    email: 'instructor@lumora.dev',
    password: 'Password123!',
    role: 'instructor',
    bio: 'Staff engineer and technical mentor specializing in React and distributed systems.',
    learningGoal: 'Build interactive project-based learning modules',
    skills: ['React', 'TypeScript', 'Distributed Systems', 'GraphQL']
  },
  {
    name: 'Aarav Sharma',
    email: 'learner@lumora.dev',
    password: 'Password123!',
    role: 'user',
    bio: 'Final-year CS student preparing for full-stack and security engineering interviews.',
    learningGoal: 'Master TypeScript full-stack engineering and system design',
    skills: ['React', 'Express', 'Python', 'MongoDB']
  }
];

async function seed() {
  try {
    await connectDB();
    await Course.deleteMany({});
    await User.deleteMany({});

    const createdUsers = [];
    for (const u of DEMO_USERS) {
      const created = await User.create(u);
      createdUsers.push(created);
    }

    const [admin, instructor, learner] = createdUsers;

    const demoCourses = [
      {
        title: 'Full-Stack TypeScript Architecture with React & Express',
        description:
          'Design type-safe REST APIs, modular Express controllers, JWT authentication flows, and responsive Vite + Tailwind frontends ready for production.',
        category: 'Full-Stack Development',
        difficulty: 'Intermediate',
        status: 'in_progress',
        progress: 65,
        estimatedHours: 18,
        tags: ['React', 'TypeScript', 'Express', 'JWT'],
        aiSummary: 'Covers end-to-end type safety, clean controller/service boundaries, and secure token handling.',
        createdBy: learner._id
      },
      {
        title: 'MongoDB Schema Modeling & Aggregation Pipelines',
        description:
          'Learn document embedding vs referencing, compound indexing strategies, text search, and high-throughput aggregation pipelines with Mongoose.',
        category: 'System Design',
        difficulty: 'Intermediate',
        status: 'completed',
        progress: 100,
        estimatedHours: 12,
        tags: ['MongoDB', 'Mongoose', 'Indexing', 'NoSQL'],
        aiSummary: 'Focuses on query planner optimization, compound indexes, and analytical aggregations.',
        createdBy: learner._id
      },
      {
        title: 'Applied OWASP API Security & RBAC Engineering',
        description:
          'Protect modern web applications against broken object-level authorization, injection attacks, credential stuffing, and JWT misuse.',
        category: 'Cybersecurity',
        difficulty: 'Advanced',
        status: 'in_progress',
        progress: 40,
        estimatedHours: 16,
        tags: ['OWASP', 'RBAC', 'Security', 'Auth'],
        aiSummary: 'Hands-on defense blueprint covering least-privilege access control and input validation.',
        createdBy: instructor._id
      },
      {
        title: 'Building Production LLM Learning Assistants',
        description:
          'Architect retrieval-augmented tutoring workflows, structured JSON output validation, prompt evaluation harnesses, and latency caching.',
        category: 'AI & Machine Learning',
        difficulty: 'Advanced',
        status: 'planned',
        progress: 0,
        estimatedHours: 20,
        tags: ['LLM', 'RAG', 'AI', 'Evaluation'],
        aiSummary: 'End-to-end guide to grounded AI assistants with deterministic guardrails.',
        createdBy: instructor._id
      },
      {
        title: 'Docker & CI/CD Deployment for MERN Applications',
        description:
          'Containerize Node.js APIs and Vite SPAs using multi-stage Dockerfiles, health checks, environment isolation, and automated test pipelines.',
        category: 'Cloud & DevOps',
        difficulty: 'Beginner',
        status: 'completed',
        progress: 100,
        estimatedHours: 10,
        tags: ['Docker', 'DevOps', 'CI/CD', 'Containers'],
        aiSummary: 'Practical deployment workflow from local containers to production environments.',
        createdBy: admin._id
      },
      {
        title: 'Graph Algorithms & Dynamic Programming Interview Lab',
        description:
          'Master shortest paths, topological sort, memoization, and state-space optimization through timed coding drills and visual traces.',
        category: 'Data Structures',
        difficulty: 'Intermediate',
        status: 'planned',
        progress: 15,
        estimatedHours: 24,
        tags: ['DSA', 'Graphs', 'DP', 'Interviews'],
        aiSummary: 'Structured pattern library for technical coding interviews.',
        createdBy: learner._id
      }
    ];

    await Course.insertMany(demoCourses);
    console.log(`[LUMORA Seed] Seeded ${createdUsers.length} users and ${demoCourses.length} learning modules.`);
  } catch (error) {
    console.error('[LUMORA Seed] Error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seed();
