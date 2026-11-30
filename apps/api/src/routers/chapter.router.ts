import { Router } from 'express';
import { ChapterController } from '../controllers/chapter.controller';

const router = Router();

router.get('/', ChapterController.getAll);
router.get('/:id', ChapterController.getById);

export default router;
