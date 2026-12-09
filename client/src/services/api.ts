import axios from 'axios';
import type { AdminOverview, Course, DashboardStats, User, UserRole } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('lumora_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function extractErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as
      | { message?: string; details?: Array<{ field: string; message: string }> }
      | undefined;
    if (data?.details?.length) {
      return data.details.map((d) => `${d.field}: ${d.message}`).join(' | ');
    }
    if (data?.message) return data.message;
  }
  return 'Something went wrong. Please try again.';
}

export const authApi = {
  register: (payload: { name: string; email: string; password: string; learningGoal?: string }) =>
    api.post<{ data: { token: string; user: User } }>('/auth/register', payload),
  login: (payload: { email: string; password: string }) =>
    api.post<{ data: { token: string; user: User } }>('/auth/login', payload),
  me: () => api.get<{ data: { user: User } }>('/auth/me'),
  updateProfile: (payload: Partial<Pick<User, 'name' | 'bio' | 'learningGoal' | 'skills'>>) =>
    api.patch<{ data: { user: User } }>('/auth/profile', payload),
  changePassword: (payload: { currentPassword: string; newPassword: string }) =>
    api.patch('/auth/password', payload)
};

export const courseApi = {
  list: (params: Record<string, string | number | boolean | undefined>) =>
    api.get<{
      data: {
        courses: Course[];
        pagination: { total: number; page: number; limit: number; totalPages: number };
      };
    }>('/courses', { params }),
  stats: () => api.get<{ data: { stats: DashboardStats } }>('/courses/stats'),
  create: (payload: Omit<Course, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>) =>
    api.post<{ data: { course: Course } }>('/courses', payload),
  update: (id: string, payload: Partial<Omit<Course, 'id' | 'createdBy'>>) =>
    api.patch<{ data: { course: Course } }>(`/courses/${id}`, payload),
  remove: (id: string) => api.delete(`/courses/${id}`)
};

export const adminApi = {
  overview: () => api.get<{ data: { overview: AdminOverview } }>('/admin/overview'),
  users: (params?: { search?: string; role?: string }) =>
    api.get<{ data: { users: User[] } }>('/admin/users', { params }),
  updateUser: (id: string, payload: { role?: UserRole; isActive?: boolean }) =>
    api.patch<{ data: { user: User } }>(`/admin/users/${id}`, payload)
};
