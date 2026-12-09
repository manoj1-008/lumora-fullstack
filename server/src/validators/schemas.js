const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  learningGoal: z.string().trim().max(160).optional()
});

const loginSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  password: z.string().min(1, 'Password is required')
});

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  bio: z.string().trim().max(400).optional(),
  learningGoal: z.string().trim().max(160).optional(),
  skills: z.array(z.string().trim().min(1).max(40)).max(15).optional()
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'New password must be at least 8 characters')
    .regex(/[A-Z]/, 'New password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'New password must contain at least one number')
});

const CATEGORIES = [
  'Full-Stack Development',
  'AI & Machine Learning',
  'Cybersecurity',
  'System Design',
  'Cloud & DevOps',
  'Data Structures'
];

const createCourseSchema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters').max(140),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(2000),
  category: z.enum(CATEGORIES).default('Full-Stack Development'),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Intermediate'),
  status: z.enum(['planned', 'in_progress', 'completed']).default('planned'),
  progress: z.number().min(0).max(100).default(0),
  estimatedHours: z.number().min(1).max(500).default(8),
  tags: z.array(z.string().trim().min(1).max(30)).max(10).default([]),
  aiSummary: z.string().trim().max(600).optional().default('')
});

const updateCourseSchema = createCourseSchema.partial();

const adminUpdateUserSchema = z.object({
  role: z.enum(['user', 'instructor', 'admin']).optional(),
  isActive: z.boolean().optional()
});

module.exports = {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
  createCourseSchema,
  updateCourseSchema,
  adminUpdateUserSchema
};
