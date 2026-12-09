export type UserRole = 'user' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  bio: string;
  learningGoal: string;
  skills: string[];
  isActive: boolean;
  createdAt?: string;
}

export type CourseCategory =
  | 'Full-Stack Development'
  | 'AI & Machine Learning'
  | 'Cybersecurity'
  | 'System Design'
  | 'Cloud & DevOps'
  | 'Data Structures';

export type CourseDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseStatus = 'planned' | 'in_progress' | 'completed';

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  difficulty: CourseDifficulty;
  status: CourseStatus;
  progress: number;
  estimatedHours: number;
  tags: string[];
  aiSummary?: string;
  createdBy?: {
    id?: string;
    _id?: string;
    name: string;
    email: string;
    role: UserRole;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardStats {
  totalCourses: number;
  completed: number;
  inProgress: number;
  totalHours: number;
  avgProgress: number;
}

export interface AdminOverview {
  totalUsers: number;
  activeUsers: number;
  totalCourses: number;
  completedCourses: number;
  roleBreakdown: Record<string, number>;
}
