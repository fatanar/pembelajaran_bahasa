import axios from 'axios';
import Cookies from 'js-cookie';
import { ApiResponse } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request interceptor to attach JWT token
api.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle unauthenticated 401s
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('token');
      if (typeof window !== 'undefined') {
        const currentPath = window.location.pathname;
        if (!currentPath.includes('/login') && !currentPath.includes('/register') && currentPath !== '/') {
          window.location.href = `/login?redirect=${encodeURIComponent(currentPath)}`;
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;

// ==================== AUTH API ====================
export const authApi = {
  register: (data: { email: string; password: string; name: string }) =>
    api.post<ApiResponse>('/auth/register', data),
  login: (data: { email: string; password: string; loginAs?: 'USER' | 'ADMIN' }) =>
    api.post<ApiResponse>('/auth/login', data),
  getMe: () => api.get<ApiResponse>('/auth/me'),
  forgotPassword: (email: string) =>
    api.post<ApiResponse>('/auth/forgot-password', { email }),
  verifyResetToken: (token: string) =>
    api.get<ApiResponse>(`/auth/verify-reset-token?token=${encodeURIComponent(token)}`),
  resetPassword: (data: { token: string; password: string }) =>
    api.post<ApiResponse>('/auth/reset-password', data),
};

// ==================== CHAPTERS API ====================
export const chapterApi = {
  getAll: () => api.get<ApiResponse>('/chapters'),
  getById: (id: number) => api.get<ApiResponse>(`/chapters/${id}`),
};

// ==================== LESSONS API ====================
export const lessonApi = {
  getByChapter: (chapterId: number) => api.get<ApiResponse>(`/lessons/chapter/${chapterId}`),
  getById: (id: number) => api.get<ApiResponse>(`/lessons/${id}`),
};

// ==================== VOCABULARY API ====================
export const vocabularyApi = {
  getByChapter: (chapterId: number) => api.get<ApiResponse>(`/vocabulary/chapter/${chapterId}`),
  search: (q: string) => api.get<ApiResponse>(`/vocabulary/search?q=${encodeURIComponent(q)}`),
};

// ==================== GRAMMAR (BUNPO) API ====================
export const grammarApi = {
  getAll: () => api.get<ApiResponse>('/grammar'),
  getByChapter: (chapterId: number) => api.get<ApiResponse>(`/grammar/chapter/${chapterId}`),
  getById: (id: number) => api.get<ApiResponse>(`/grammar/${id}`),
};

// ==================== EXERCISE API ====================
export const exerciseApi = {
  getByLesson: (lessonId: number) => api.get<ApiResponse>(`/exercises/lesson/${lessonId}`),
  checkAnswer: (exerciseId: number, answer: string) =>
    api.post<ApiResponse>('/exercises/check', { exerciseId, answer }),
};

// ==================== PROGRESS API ====================
export const progressApi = {
  getUserProgress: () => api.get<ApiResponse>('/progress'),
  completeLesson: (data: { lessonId: number; score: number; maxScore: number }) =>
    api.post<ApiResponse>('/progress/complete', data),
};

// ==================== CATATAN & ANKI FLASHCARD API ====================
export const categoriesApi = {
  getAll: () => api.get<ApiResponse>('/categories'),
  create: (data: { name: string; color?: string; icon?: string }) =>
    api.post<ApiResponse>('/categories', data),
  update: (id: number, data: { name?: string; color?: string; icon?: string }) =>
    api.put<ApiResponse>(`/categories/${id}`, data),
  delete: (id: number) => api.delete<ApiResponse>(`/categories/${id}`),
};

export const notesApi = {
  getAll: (params?: { type?: 'ANKI' | 'NOTE'; categoryId?: number; search?: string }) =>
    api.get<ApiResponse>('/notes', { params }),
  getById: (id: number) => api.get<ApiResponse>(`/notes/${id}`),
  create: (data: any) => api.post<ApiResponse>('/notes', data),
  update: (id: number, data: any) => api.put<ApiResponse>(`/notes/${id}`, data),
  delete: (id: number) => api.delete<ApiResponse>(`/notes/${id}`),
  review: (id: number, difficulty: number) =>
    api.post<ApiResponse>(`/notes/${id}/review`, { difficulty }),
};

export const practiceApi = {
  getCards: (params?: { categoryIds?: string; categoryNames?: string; limit?: number }) =>
    api.get<ApiResponse>('/practice/cards', { params }),
  finishSession: (data: { category?: string; mode: string; score: number; total: number }) =>
    api.post<ApiResponse>('/practice/finish', data),
  getStats: () => api.get<ApiResponse>('/practice/stats'),
};

// ==================== ADMIN API ====================
export const adminApi = {
  getStats: () => api.get<ApiResponse>('/admin/stats'),

  // Chapters
  getChapters: () => api.get<ApiResponse>('/admin/chapters'),
  getChapterById: (id: number) => api.get<ApiResponse>(`/admin/chapters/${id}`),
  createChapter: (data: any) => api.post<ApiResponse>('/admin/chapters', data),
  updateChapter: (id: number, data: any) => api.put<ApiResponse>(`/admin/chapters/${id}`, data),
  deleteChapter: (id: number) => api.delete<ApiResponse>(`/admin/chapters/${id}`),

  // Lessons
  getLessons: () => api.get<ApiResponse>('/admin/lessons'),
  createLesson: (data: any) => api.post<ApiResponse>('/admin/lessons', data),
  updateLesson: (id: number, data: any) => api.put<ApiResponse>(`/admin/lessons/${id}`, data),
  deleteLesson: (id: number) => api.delete<ApiResponse>(`/admin/lessons/${id}`),

  // Vocabulary
  getVocabulary: () => api.get<ApiResponse>('/admin/vocabulary'),
  createVocabulary: (data: any) => api.post<ApiResponse>('/admin/vocabulary', data),
  updateVocabulary: (id: number, data: any) => api.put<ApiResponse>(`/admin/vocabulary/${id}`, data),
  deleteVocabulary: (id: number) => api.delete<ApiResponse>(`/admin/vocabulary/${id}`),

  // Grammar (Bunpo)
  getGrammar: () => api.get<ApiResponse>('/admin/grammar'),
  createGrammar: (data: any) => api.post<ApiResponse>('/admin/grammar', data),
  updateGrammar: (id: number, data: any) => api.put<ApiResponse>(`/admin/grammar/${id}`, data),
  deleteGrammar: (id: number) => api.delete<ApiResponse>(`/admin/grammar/${id}`),

  // Exercises
  getExercises: () => api.get<ApiResponse>('/admin/exercises'),
  createExercise: (data: any) => api.post<ApiResponse>('/admin/exercises', data),
  updateExercise: (id: number, data: any) => api.put<ApiResponse>(`/admin/exercises/${id}`, data),
  deleteExercise: (id: number) => api.delete<ApiResponse>(`/admin/exercises/${id}`),

  // Users
  getUsers: () => api.get<ApiResponse>('/admin/users'),
  updateUser: (id: number, data: any) => api.put<ApiResponse>(`/admin/users/${id}`, data),
  deleteUser: (id: number) => api.delete<ApiResponse>(`/admin/users/${id}`),
};

// ==================== STUDY MATERIALS & AI SOAL API ====================
export const materialsApi = {
  // Categories (Files)
  getCategories: (type?: 'KOTOBA' | 'BUNPO') =>
    api.get<ApiResponse>('/materials/categories', { params: type ? { type } : undefined }),
  createCategory: (data: { name: string; type: 'KOTOBA' | 'BUNPO'; description?: string }) =>
    api.post<ApiResponse>('/materials/categories', data),
  updateCategory: (id: number, data: { name?: string; description?: string }) =>
    api.put<ApiResponse>(`/materials/categories/${id}`, data),
  deleteCategory: (id: number) => api.delete<ApiResponse>(`/materials/categories/${id}`),

  // Kotoba
  getKotoba: (categoryId?: number) =>
    api.get<ApiResponse>('/materials/kotoba', { params: categoryId ? { categoryId } : undefined }),
  createKotoba: (data: {
    categoryId: number;
    japanese: string;
    reading?: string;
    meaning: string;
    exampleJa?: string;
    exampleId?: string;
  }) => api.post<ApiResponse>('/materials/kotoba', data),
  updateKotoba: (id: number, data: any) => api.put<ApiResponse>(`/materials/kotoba/${id}`, data),
  deleteKotoba: (id: number) => api.delete<ApiResponse>(`/materials/kotoba/${id}`),

  // Bunpo
  getBunpo: (categoryId?: number) =>
    api.get<ApiResponse>('/materials/bunpo', { params: categoryId ? { categoryId } : undefined }),
  createBunpo: (data: {
    categoryId: number;
    pattern: string;
    explanation: string;
    exampleJa: string;
    exampleReading?: string;
    exampleId: string;
    particles?: string;
  }) => api.post<ApiResponse>('/materials/bunpo', data),
  updateBunpo: (id: number, data: any) => api.put<ApiResponse>(`/materials/bunpo/${id}`, data),
  deleteBunpo: (id: number) => api.delete<ApiResponse>(`/materials/bunpo/${id}`),

  // AI Soal Generator
  generateSoal: (data: {
    mode: 'KOTOBA' | 'BUNPO';
    categoryId: number;
    questionTypes?: string[];
    count?: number;
  }) => api.post<ApiResponse>('/materials/soal/generate', data),
};

// ==================== ADMIN SOAL FILES API ====================
export const soalFilesApi = {
  getAll: (params?: { type?: 'KOTOBA' | 'BUNPO'; babNumber?: number }) =>
    api.get<ApiResponse>('/soal-files', { params }),
  getOne: (id: number) => api.get<ApiResponse>(`/soal-files/${id}`),
  createFile: (data: {
    title: string;
    babNumber: number;
    type: 'KOTOBA' | 'BUNPO';
    sourceCatId?: number | null;
    description?: string;
  }) => api.post<ApiResponse>('/soal-files', data),
  deleteFile: (id: number) => api.delete<ApiResponse>(`/soal-files/${id}`),
  generateIntoFile: (
    id: number,
    data: { sourceCatId?: number; questionTypes?: string[]; count?: number }
  ) => api.post<ApiResponse>(`/soal-files/${id}/generate`, data),
  addManualItem: (id: number, data: any) => api.post<ApiResponse>(`/soal-files/${id}/items`, data),
  deleteItem: (itemId: number) => api.delete<ApiResponse>(`/soal-files/items/${itemId}`),
};
