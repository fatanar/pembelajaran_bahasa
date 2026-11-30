import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { successResponse, errorResponse } from '../lib/response';
import { AuthRequest } from '../lib/auth';

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, name } = req.body;
      if (!email || !password || !name) {
        return errorResponse(res, 'Nama, email, dan kata sandi wajib diisi.', 400);
      }
      const result = await AuthService.register({ email, password, name });
      return successResponse(res, result, 'Pendaftaran berhasil.', 201);
    } catch (err: any) {
      next(err);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, loginAs } = req.body;
      if (!email || !password) {
        return errorResponse(res, 'Email dan kata sandi wajib diisi.', 400);
      }
      const result = await AuthService.login({ email, password, loginAs });
      return successResponse(res, result, 'Login berhasil.', 200);
    } catch (err: any) {
      next(err);
    }
  }

  static async getMe(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return errorResponse(res, 'Tidak terautentikasi.', 401);
      }
      const user = await AuthService.getProfile(req.user.id);
      return successResponse(res, user, 'Profil pengguna berhasil dimuat.');
    } catch (err: any) {
      next(err);
    }
  }

  static async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { email } = req.body;
      if (!email) {
        return errorResponse(res, 'Alamat email wajib diisi.', 400);
      }
      const result = await AuthService.forgotPassword(email);
      return successResponse(res, result, result.message, 200);
    } catch (err: any) {
      next(err);
    }
  }

  static async verifyResetToken(req: Request, res: Response, next: NextFunction) {
    try {
      const token = req.query.token as string;
      if (!token) {
        return errorResponse(res, 'Token reset wajib disertakan.', 400);
      }
      const result = await AuthService.verifyResetToken(token);
      return successResponse(res, result, 'Token valid.');
    } catch (err: any) {
      next(err);
    }
  }

  static async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { token, password } = req.body;
      if (!token || !password) {
        return errorResponse(res, 'Token dan kata sandi baru wajib diisi.', 400);
      }
      const result = await AuthService.resetPassword({ token, password });
      return successResponse(res, result, result.message, 200);
    } catch (err: any) {
      next(err);
    }
  }
}
