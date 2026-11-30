import { Response, NextFunction } from 'express';
import { AuthRequest } from '../lib/auth';
import { NoteService } from '../services/note.service';
import { successResponse, errorResponse } from '../lib/response';

export class NoteController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const { type, categoryId, search } = req.query;
      const notes = await NoteService.getNotes(req.user.id, {
        type: type as any,
        categoryId: categoryId ? parseInt(String(categoryId), 10) : undefined,
        search: search ? String(search) : undefined,
      });
      return successResponse(res, notes, 'Daftar catatan berhasil diambil.');
    } catch (err) {
      next(err);
    }
  }

  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const id = parseInt(req.params.id, 10);
      const note = await NoteService.getNoteById(req.user.id, id);
      return successResponse(res, note, 'Detail catatan berhasil diambil.');
    } catch (err) {
      next(err);
    }
  }

  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const { japanese, indonesian } = req.body;
      if (!japanese || !japanese.trim() || !indonesian || !indonesian.trim()) {
        return errorResponse(res, 'Tulisan bahasa Jepang dan arti bahasa Indonesia wajib diisi.', 400);
      }
      const note = await NoteService.createNote(req.user.id, req.body);
      return successResponse(res, note, 'Catatan / Anki berhasil dibuat.', 201);
    } catch (err) {
      next(err);
    }
  }

  static async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const id = parseInt(req.params.id, 10);
      const note = await NoteService.updateNote(req.user.id, id, req.body);
      return successResponse(res, note, 'Catatan berhasil diperbarui.');
    } catch (err) {
      next(err);
    }
  }

  static async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const id = parseInt(req.params.id, 10);
      await NoteService.deleteNote(req.user.id, id);
      return successResponse(res, null, 'Catatan berhasil dihapus.');
    } catch (err) {
      next(err);
    }
  }

  static async review(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return errorResponse(res, 'Tidak terautentikasi', 401);
      const id = parseInt(req.params.id, 10);
      const { difficulty } = req.body;
      const note = await NoteService.recordReview(req.user.id, id, difficulty || 2);
      return successResponse(res, note, 'Review berhasil dicatat.');
    } catch (err) {
      next(err);
    }
  }
}
