import { Request, Response, NextFunction } from 'express';
import { MaterialType } from '@prisma/client';
import { StudyMaterialService } from '../services/studyMaterial.service';
import { AiSoalService, SoalType } from '../services/ai.service';
import { successResponse, errorResponse } from '../lib/response';

export class StudyMaterialController {
  // ==================== CATEGORIES (FILES) ====================
  static async getCategories(req: Request, res: Response, next: NextFunction) {
    try {
      const type = req.query.type as MaterialType | undefined;
      const categories = await StudyMaterialService.getCategories(type);
      return successResponse(res, categories, 'Kategori materi berhasil dimuat.');
    } catch (err) {
      next(err);
    }
  }

  static async createCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, type, description } = req.body;
      if (!name || !type || !['KOTOBA', 'BUNPO'].includes(type)) {
        return errorResponse(res, 'Nama kategori dan tipe (KOTOBA / BUNPO) wajib diisi.', 400);
      }
      const category = await StudyMaterialService.createCategory({ name, type, description });
      return successResponse(res, category, 'File / Kategori baru berhasil dibuat.', 201);
    } catch (err) {
      next(err);
    }
  }

  static async updateCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const { name, description } = req.body;
      const updated = await StudyMaterialService.updateCategory(id, { name, description });
      return successResponse(res, updated, 'Kategori berhasil diperbarui.');
    } catch (err) {
      next(err);
    }
  }

  static async deleteCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      await StudyMaterialService.deleteCategory(id);
      return successResponse(res, null, 'Kategori beserta isinya berhasil dihapus.');
    } catch (err) {
      next(err);
    }
  }

  // ==================== KOTOBA ====================
  static async getKotoba(req: Request, res: Response, next: NextFunction) {
    try {
      const categoryId = req.query.categoryId ? Number(req.query.categoryId) : undefined;
      const items = await StudyMaterialService.getKotoba(categoryId);
      return successResponse(res, items, 'Data Kotoba berhasil dimuat.');
    } catch (err) {
      next(err);
    }
  }

  static async createKotoba(req: Request, res: Response, next: NextFunction) {
    try {
      const { categoryId, japanese, reading, meaning, exampleJa, exampleId } = req.body;
      if (!categoryId || !japanese || !meaning) {
        return errorResponse(res, 'Kategori, kata Jepang, dan arti wajib diisi.', 400);
      }
      const created = await StudyMaterialService.createKotoba({
        categoryId: Number(categoryId),
        japanese,
        reading,
        meaning,
        exampleJa,
        exampleId,
      });
      return successResponse(res, created, 'Kotoba berhasil ditambahkan.', 201);
    } catch (err) {
      next(err);
    }
  }

  static async updateKotoba(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const updated = await StudyMaterialService.updateKotoba(id, {
        ...req.body,
        ...(req.body.categoryId ? { categoryId: Number(req.body.categoryId) } : {}),
      });
      return successResponse(res, updated, 'Kotoba berhasil diperbarui.');
    } catch (err) {
      next(err);
    }
  }

  static async deleteKotoba(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      await StudyMaterialService.deleteKotoba(id);
      return successResponse(res, null, 'Kotoba berhasil dihapus.');
    } catch (err) {
      next(err);
    }
  }

  // ==================== BUNPO ====================
  static async getBunpo(req: Request, res: Response, next: NextFunction) {
    try {
      const categoryId = req.query.categoryId ? Number(req.query.categoryId) : undefined;
      const items = await StudyMaterialService.getBunpo(categoryId);
      return successResponse(res, items, 'Data Bunpo berhasil dimuat.');
    } catch (err) {
      next(err);
    }
  }

  static async createBunpo(req: Request, res: Response, next: NextFunction) {
    try {
      const { categoryId, pattern, explanation, exampleJa, exampleReading, exampleId, particles } =
        req.body;
      if (!categoryId || !pattern || !explanation || !exampleJa || !exampleId) {
        return errorResponse(
          res,
          'Kategori, pola bunpo, penjelasan, contoh kalimat Jepang, dan arti wajib diisi.',
          400
        );
      }
      const created = await StudyMaterialService.createBunpo({
        categoryId: Number(categoryId),
        pattern,
        explanation,
        exampleJa,
        exampleReading,
        exampleId,
        particles,
      });
      return successResponse(res, created, 'Bunpo berhasil ditambahkan.', 201);
    } catch (err) {
      next(err);
    }
  }

  static async updateBunpo(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const updated = await StudyMaterialService.updateBunpo(id, {
        ...req.body,
        ...(req.body.categoryId ? { categoryId: Number(req.body.categoryId) } : {}),
      });
      return successResponse(res, updated, 'Bunpo berhasil diperbarui.');
    } catch (err) {
      next(err);
    }
  }

  static async deleteBunpo(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      await StudyMaterialService.deleteBunpo(id);
      return successResponse(res, null, 'Bunpo berhasil dihapus.');
    } catch (err) {
      next(err);
    }
  }

  // ==================== AI SOAL GENERATOR ====================
  static async generateSoal(req: Request, res: Response, next: NextFunction) {
    try {
      const { mode, categoryId, questionTypes, count } = req.body;
      if (!mode || !['KOTOBA', 'BUNPO'].includes(mode) || !categoryId) {
        return errorResponse(res, 'Mode (KOTOBA / BUNPO) dan categoryId wajib diisi.', 400);
      }

      const result = await AiSoalService.generateSoal({
        mode,
        categoryId: Number(categoryId),
        questionTypes: questionTypes as SoalType[] | undefined,
        count: count ? Number(count) : 6,
      });

      return successResponse(res, result, 'Soal berhasil dibuat.');
    } catch (err) {
      next(err);
    }
  }
}
