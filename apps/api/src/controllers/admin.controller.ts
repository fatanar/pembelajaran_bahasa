import { Request, Response, NextFunction } from 'express';
import { AdminService } from '../services/admin.service';
import { successResponse, errorResponse } from '../lib/response';

export class AdminController {
  // Stats
  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await AdminService.getDashboardStats();
      return successResponse(res, stats, 'Statistik dashboard admin.');
    } catch (err: any) {
      next(err);
    }
  }

  // Chapters
  static async getChapters(req: Request, res: Response, next: NextFunction) {
    try {
      const chapters = await AdminService.getChapters();
      return successResponse(res, chapters);
    } catch (err: any) {
      next(err);
    }
  }

  static async getChapterById(req: Request, res: Response, next: NextFunction) {
    try {
      const chapter = await AdminService.getChapterById(Number(req.params.id));
      if (!chapter) return errorResponse(res, 'Bab tidak ditemukan', 404);
      return successResponse(res, chapter);
    } catch (err: any) {
      next(err);
    }
  }

  static async createChapter(req: Request, res: Response, next: NextFunction) {
    try {
      const chapter = await AdminService.createChapter(req.body);
      return successResponse(res, chapter, 'Bab berhasil dibuat.', 201);
    } catch (err: any) {
      next(err);
    }
  }

  static async updateChapter(req: Request, res: Response, next: NextFunction) {
    try {
      const chapter = await AdminService.updateChapter(Number(req.params.id), req.body);
      return successResponse(res, chapter, 'Bab berhasil diperbarui.');
    } catch (err: any) {
      next(err);
    }
  }

  static async deleteChapter(req: Request, res: Response, next: NextFunction) {
    try {
      await AdminService.deleteChapter(Number(req.params.id));
      return successResponse(res, null, 'Bab berhasil dihapus.');
    } catch (err: any) {
      next(err);
    }
  }

  // Lessons
  static async getLessons(req: Request, res: Response, next: NextFunction) {
    try {
      const lessons = await AdminService.getLessons();
      return successResponse(res, lessons);
    } catch (err: any) {
      next(err);
    }
  }

  static async createLesson(req: Request, res: Response, next: NextFunction) {
    try {
      const lesson = await AdminService.createLesson(req.body);
      return successResponse(res, lesson, 'Pelajaran berhasil dibuat.', 201);
    } catch (err: any) {
      next(err);
    }
  }

  static async updateLesson(req: Request, res: Response, next: NextFunction) {
    try {
      const lesson = await AdminService.updateLesson(Number(req.params.id), req.body);
      return successResponse(res, lesson, 'Pelajaran berhasil diperbarui.');
    } catch (err: any) {
      next(err);
    }
  }

  static async deleteLesson(req: Request, res: Response, next: NextFunction) {
    try {
      await AdminService.deleteLesson(Number(req.params.id));
      return successResponse(res, null, 'Pelajaran berhasil dihapus.');
    } catch (err: any) {
      next(err);
    }
  }

  // Vocabulary
  static async getVocabulary(req: Request, res: Response, next: NextFunction) {
    try {
      const vocabulary = await AdminService.getVocabulary();
      return successResponse(res, vocabulary);
    } catch (err: any) {
      next(err);
    }
  }

  static async createVocabulary(req: Request, res: Response, next: NextFunction) {
    try {
      const vocab = await AdminService.createVocabulary(req.body);
      return successResponse(res, vocab, 'Kosakata berhasil ditambahkan.', 201);
    } catch (err: any) {
      next(err);
    }
  }

  static async updateVocabulary(req: Request, res: Response, next: NextFunction) {
    try {
      const vocab = await AdminService.updateVocabulary(Number(req.params.id), req.body);
      return successResponse(res, vocab, 'Kosakata berhasil diperbarui.');
    } catch (err: any) {
      next(err);
    }
  }

  static async deleteVocabulary(req: Request, res: Response, next: NextFunction) {
    try {
      await AdminService.deleteVocabulary(Number(req.params.id));
      return successResponse(res, null, 'Kosakata berhasil dihapus.');
    } catch (err: any) {
      next(err);
    }
  }

  // Grammar
  static async getGrammar(req: Request, res: Response, next: NextFunction) {
    try {
      const grammar = await AdminService.getGrammar();
      return successResponse(res, grammar);
    } catch (err: any) {
      next(err);
    }
  }

  static async createGrammar(req: Request, res: Response, next: NextFunction) {
    try {
      const grammar = await AdminService.createGrammar(req.body);
      return successResponse(res, grammar, 'Tata bahasa berhasil dibuat.', 201);
    } catch (err: any) {
      next(err);
    }
  }

  static async updateGrammar(req: Request, res: Response, next: NextFunction) {
    try {
      const grammar = await AdminService.updateGrammar(Number(req.params.id), req.body);
      return successResponse(res, grammar, 'Tata bahasa berhasil diperbarui.');
    } catch (err: any) {
      next(err);
    }
  }

  static async deleteGrammar(req: Request, res: Response, next: NextFunction) {
    try {
      await AdminService.deleteGrammar(Number(req.params.id));
      return successResponse(res, null, 'Tata bahasa berhasil dihapus.');
    } catch (err: any) {
      next(err);
    }
  }

  // Exercises
  static async getExercises(req: Request, res: Response, next: NextFunction) {
    try {
      const exercises = await AdminService.getExercises();
      return successResponse(res, exercises);
    } catch (err: any) {
      next(err);
    }
  }

  static async createExercise(req: Request, res: Response, next: NextFunction) {
    try {
      const exercise = await AdminService.createExercise(req.body);
      return successResponse(res, exercise, 'Latihan soal berhasil dibuat.', 201);
    } catch (err: any) {
      next(err);
    }
  }

  static async updateExercise(req: Request, res: Response, next: NextFunction) {
    try {
      const exercise = await AdminService.updateExercise(Number(req.params.id), req.body);
      return successResponse(res, exercise, 'Latihan soal berhasil diperbarui.');
    } catch (err: any) {
      next(err);
    }
  }

  static async deleteExercise(req: Request, res: Response, next: NextFunction) {
    try {
      await AdminService.deleteExercise(Number(req.params.id));
      return successResponse(res, null, 'Latihan soal berhasil dihapus.');
    } catch (err: any) {
      next(err);
    }
  }

  // Users
  static async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await AdminService.getUsers();
      return successResponse(res, users);
    } catch (err: any) {
      next(err);
    }
  }

  static async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await AdminService.updateUser(Number(req.params.id), req.body);
      return successResponse(res, user, 'Pengguna berhasil diperbarui.');
    } catch (err: any) {
      next(err);
    }
  }

  static async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      await AdminService.deleteUser(Number(req.params.id));
      return successResponse(res, null, 'Pengguna berhasil dihapus.');
    } catch (err: any) {
      next(err);
    }
  }
}
