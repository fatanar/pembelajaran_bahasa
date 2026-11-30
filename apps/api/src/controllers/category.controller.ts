import { Response, NextFunction } from 'express';
import { AuthRequest } from '../lib/auth';
import { CategoryService } from '../services/category.service';
import { successResponse, errorResponse } from '../lib/response';

export class CategoryController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const categories = await CategoryService.getCategories(req.user.id);
      return successResponse(res, categories, 'Daftar kategori berhasil diambil.');
    } catch (err) {
      next(err);
    }
  }

  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const { name, color, icon } = req.body;
      if (!name || !name.trim()) {
        return errorResponse(res, 'Nama kategori wajib diisi.', 400);
      }
      const category = await CategoryService.createCategory(req.user.id, { name, color, icon });
      return successResponse(res, category, 'Kategori berhasil dibuat.', 201);
    } catch (err) {
      next(err);
    }
  }

  static async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const id = parseInt(req.params.id, 10);
      const category = await CategoryService.updateCategory(req.user.id, id, req.body);
      return successResponse(res, category, 'Kategori berhasil diperbarui.');
    } catch (err) {
      next(err);
    }
  }

  static async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const id = parseInt(req.params.id, 10);
      await CategoryService.deleteCategory(req.user.id, id);
      return successResponse(res, null, 'Kategori berhasil dihapus.');
    } catch (err) {
      next(err);
    }
  }
}
