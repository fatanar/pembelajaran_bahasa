import { Request, Response, NextFunction } from 'express';
import { LessonService } from '../services/lesson.service';
import { successResponse, errorResponse } from '../lib/response';

export class LessonController {
  static async getByChapter(req: Request, res: Response, next: NextFunction) {
    try {
      const chapterId = parseInt(req.params.chapterId, 10);
      if (isNaN(chapterId)) {
        return errorResponse(res, 'ID bab tidak valid.', 400);
      }
      const lessons = await LessonService.getLessonsByChapter(chapterId, true);
      return successResponse(res, lessons, 'Daftar pelajaran berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return errorResponse(res, 'ID pelajaran tidak valid.', 400);
      }
      const lesson = await LessonService.getLessonById(id);
      return successResponse(res, lesson, 'Detail pelajaran berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }
}
