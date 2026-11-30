import { Request, Response, NextFunction } from 'express';
import { ExerciseService } from '../services/exercise.service';
import { successResponse, errorResponse } from '../lib/response';

export class ExerciseController {
  static async getByLesson(req: Request, res: Response, next: NextFunction) {
    try {
      const lessonId = parseInt(req.params.lessonId, 10);
      if (isNaN(lessonId)) {
        return errorResponse(res, 'ID pelajaran tidak valid.', 400);
      }
      const exercises = await ExerciseService.getExercisesByLesson(lessonId);
      return successResponse(res, exercises, 'Daftar latihan berhasil diambil.');
    } catch (err: any) {
      next(err);
    }
  }

  static async checkAnswer(req: Request, res: Response, next: NextFunction) {
    try {
      const { exerciseId, answer } = req.body;
      if (!exerciseId || answer === undefined) {
        return errorResponse(res, 'ID latihan dan jawaban wajib diberikan.', 400);
      }
      const result = await ExerciseService.submitAnswer(exerciseId, String(answer));
      return successResponse(res, result, 'Jawaban berhasil diperiksa.');
    } catch (err: any) {
      next(err);
    }
  }
}
