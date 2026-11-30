import { Request, Response, NextFunction } from 'express';
import { VocabularyService } from '../services/vocabulary.service';
import { successResponse, errorResponse } from '../lib/response';

export class VocabularyController {
  static async getByChapter(req: Request, res: Response, next: NextFunction) {
    try {
      const chapterId = parseInt(req.params.chapterId, 10);
      if (isNaN(chapterId)) {
        return errorResponse(res, 'ID bab tidak valid.', 400);
      }
      const vocabulary = await VocabularyService.getVocabularyByChapter(chapterId);
      return successResponse(res, vocabulary, 'Daftar kosakata berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }

  static async search(req: Request, res: Response, next: NextFunction) {
    try {
      const q = req.query.q as string;
      if (!q) {
        return errorResponse(res, 'Kata kunci pencarian tidak boleh kosong.', 400);
      }
      const results = await VocabularyService.searchVocabulary(q);
      return successResponse(res, results, 'Pencarian kosakata berhasil.');
    } catch (err: any) {
      next(err);
    }
  }
}
