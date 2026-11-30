import { Request, Response, NextFunction } from 'express';
import { ChapterService } from '../services/chapter.service';
import { successResponse, errorResponse } from '../lib/response';

export class ChapterController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const chapters = await ChapterService.getAllChapters(true);
      return successResponse(res, chapters, 'Daftar bab berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return errorResponse(res, 'ID bab tidak valid.', 400);
      }
      const chapter = await ChapterService.getChapterById(id, true);
      return successResponse(res, chapter, 'Detail bab berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }
}
