import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config';
import { errorResponse } from './response';

export interface AuthUserPayload {
  id: number;
  email: string;
  role: 'USER' | 'ADMIN';
  name: string;
}

export interface AuthRequest extends Request {
  user?: AuthUserPayload;
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 'Akses tidak diizinkan. Token tidak ditemukan.', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, config.jwtSecret) as AuthUserPayload;
    req.user = decoded;
    next();
  } catch (err: any) {
    if (err.name === 'TokenExpiredError') {
      return errorResponse(res, 'Sesi telah berakhir, silakan login kembali.', 401);
    }
    return errorResponse(res, 'Token otentikasi tidak valid.', 401);
  }
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    return errorResponse(res, 'Akses ditolak. Fitur ini hanya untuk Administrator.', 403);
  }
  next();
};

export const generateToken = (payload: AuthUserPayload): string => {
  return jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn as any,
  });
};
