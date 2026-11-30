import { Response } from 'express';

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: any;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
  };
}

export const successResponse = <T>(
  res: Response,
  data?: T,
  message: string = 'Sukses',
  statusCode: number = 200,
  meta?: ApiResponse['meta']
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    meta,
  });
};

export const errorResponse = (
  res: Response,
  message: string = 'Terjadi kesalahan',
  statusCode: number = 500,
  error?: any
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error,
  });
};
