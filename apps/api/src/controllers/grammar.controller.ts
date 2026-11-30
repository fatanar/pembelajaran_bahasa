import { Request, Response, NextFunction } from 'express';
import { GrammarService } from '../services/grammar.service';
import { successResponse, errorResponse } from '../lib/response';

export class GrammarController {
  static async getByChapter(req: Request, res: Response, next: NextFunction) {
    try {
      const chapterId = parseInt(req.params.chapterId, 10);
      if (isNaN(chapterId)) {
        return errorResponse(res, 'ID bab tidak valid.', 400);
      }
      const grammarList = await GrammarService.getGrammarByChapter(chapterId);
      return successResponse(res, grammarList, 'Daftar tata bahasa berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const grammarList = await GrammarService.getAllGrammarPoints();
      return successResponse(res, grammarList, 'Semua materi tata bahasa berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return errorResponse(res, 'ID tata bahasa tidak valid.', 400);
      }
      const grammar = await GrammarService.getGrammarById(id);
      return successResponse(res, grammar, 'Detail materi tata bahasa berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }
}
