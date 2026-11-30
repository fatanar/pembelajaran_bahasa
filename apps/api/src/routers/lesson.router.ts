import { Router } from 'express';
import { LessonController } from '../controllers/lesson.controller';

const router = Router();

router.get('/chapter/:chapterId', LessonController.getByChapter);
router.get('/:id', LessonController.getById);

export default router;
