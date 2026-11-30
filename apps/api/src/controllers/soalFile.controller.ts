import { Request, Response, NextFunction } from 'express';
import { MaterialType } from '@prisma/client';
import { SoalFileService } from '../services/soalFile.service';
import { SoalType } from '../services/ai.service';
import { successResponse, errorResponse } from '../lib/response';

export class SoalFileController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const type = req.query.type as MaterialType | undefined;
      const babNumber = req.query.babNumber ? Number(req.query.babNumber) : undefined;
      const files = await SoalFileService.getSoalFiles(type, babNumber);
      return successResponse(res, files, 'Daftar file soal berhasil dimuat.');
    } catch (err) {
      next(err);
    }
  }

  static async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const file = await SoalFileService.getSoalFileWithQuestions(id);
      return successResponse(res, file, 'Detail file soal berhasil dimuat.');
    } catch (err) {
      next(err);
    }
  }

  static async createFile(req: Request, res: Response, next: NextFunction) {
    try {
      const { title, babNumber, type, sourceCatId, description } = req.body;
      if (!title || !babNumber || !type || !['KOTOBA', 'BUNPO'].includes(type)) {
        return errorResponse(res, 'Judul, nomor bab, dan tipe (KOTOBA / BUNPO) wajib diisi.', 400);
      }
      const created = await SoalFileService.createSoalFile({
        title,
        babNumber: Number(babNumber),
        type,
        sourceCatId: sourceCatId ? Number(sourceCatId) : null,
        description,
      });
      return successResponse(res, created, 'File soal baru berhasil dibuat.', 201);
    } catch (err) {
      next(err);
    }
  }

  static async deleteFile(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      await SoalFileService.deleteSoalFile(id);
      return successResponse(res, null, 'File soal berhasil dihapus.');
    } catch (err) {
      next(err);
    }
  }

  static async generateIntoFile(req: Request, res: Response, next: NextFunction) {
    try {
      const soalFileId = Number(req.params.id);
      const { sourceCatId, questionTypes, count } = req.body;
      const result = await SoalFileService.generateAndSaveToFile(soalFileId, {
        sourceCatId: sourceCatId ? Number(sourceCatId) : undefined,
        questionTypes: questionTypes as SoalType[] | undefined,
        count: count ? Number(count) : 6,
      });
      return successResponse(res, result, `${result.savedCount} soal AI berhasil ditambahkan ke file soal.`);
    } catch (err) {
      next(err);
    }
  }

  static async addManualItem(req: Request, res: Response, next: NextFunction) {
    try {
      const soalFileId = Number(req.params.id);
      const { soalType, question, correctAnswer, explanation } = req.body;
      if (!soalType || !question || !correctAnswer || !explanation) {
        return errorResponse(res, 'Tipe soal, pertanyaan, jawaban benar, dan penjelasan wajib diisi.', 400);
      }
      const created = await SoalFileService.createManualSoalItem(soalFileId, req.body);
      return successResponse(res, created, 'Soal manual berhasil ditambahkan.', 201);
    } catch (err) {
      next(err);
    }
  }

  static async deleteItem(req: Request, res: Response, next: NextFunction) {
    try {
      const itemId = Number(req.params.itemId);
      await SoalFileService.deleteSoalItem(itemId);
      return successResponse(res, null, 'Soal berhasil dihapus.');
    } catch (err) {
      next(err);
    }
  }
}
