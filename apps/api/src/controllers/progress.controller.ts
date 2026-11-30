import { Response, NextFunction } from 'express';
import { ProgressService } from '../services/progress.service';
import { successResponse, errorResponse } from '../lib/response';
import { AuthRequest } from '../lib/auth';

export class ProgressController {
  static async getUserProgress(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return errorResponse(res, 'Tidak terautentikasi.', 401);
      }
      const progress = await ProgressService.getUserProgress(req.user.id);
      return successResponse(res, progress, 'Progress pengguna berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }

  static async updateProgress(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return errorResponse(res, 'Tidak terautentikasi.', 401);
      }
      const { lessonId, score, maxScore } = req.body;
      if (!lessonId) {
        return errorResponse(res, 'ID pelajaran wajib diisi.', 400);
      }
      const result = await ProgressService.completeLesson(
        req.user.id,
        Number(lessonId),
        Number(score || 0),
        Number(maxScore || 0)
      );
      return successResponse(res, result, 'Progress berhasil diperbarui.');
    } catch (err: any) {
      next(err);
    }
  }
}
