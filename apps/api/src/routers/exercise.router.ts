import { Router } from 'express';
import { ExerciseController } from '../controllers/exercise.controller';

const router = Router();

router.get('/lesson/:lessonId', ExerciseController.getByLesson);
router.post('/check', ExerciseController.checkAnswer);

export default router;
