import { Response, NextFunction } from 'express';
import { AuthRequest } from '../lib/auth';
import { PracticeService } from '../services/practice.service';
import { successResponse, errorResponse } from '../lib/response';

export class PracticeController {
  static async getCards(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const { categoryIds, categoryNames, limit } = req.query;

      let catIds: number[] | undefined;
      if (categoryIds) {
        catIds = String(categoryIds)
          .split(',')
          .map((id) => parseInt(id.trim(), 10))
          .filter((id) => !isNaN(id));
      }

      let catNames: string[] | undefined;
      if (categoryNames) {
        catNames = String(categoryNames)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }

      const cards = await PracticeService.getPracticeCards(req.user.id, {
        categoryIds: catIds,
        categoryNames: catNames,
        limit: limit ? parseInt(String(limit), 10) : 50,
      });

      return successResponse(res, cards, 'Kartu latihan berhasil diambil.');
    } catch (err) {
      next(err);
    }
  }

  static async logSession(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const { category, mode, score, total } = req.body;
      const log = await PracticeService.logPracticeSession(req.user.id, {
        category,
        mode: mode || 'FLASHCARD',
        score: score || 0,
        total: total || 0,
      });
      return successResponse(res, log, 'Sesi latihan berhasil disimpan.', 201);
    } catch (err) {
      next(err);
    }
  }

  static async getStats(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const stats = await PracticeService.getPracticeStats(req.user.id);
      return successResponse(res, stats, 'Statistik latihan berhasil diambil.');
    } catch (err) {
      next(err);
    }
  }
}
