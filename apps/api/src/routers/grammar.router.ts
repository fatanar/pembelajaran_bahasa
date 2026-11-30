import { Router } from 'express';
import { GrammarController } from '../controllers/grammar.controller';

const router = Router();

router.get('/', GrammarController.getAll);
router.get('/chapter/:chapterId', GrammarController.getByChapter);
router.get('/:id', GrammarController.getById);

export default router;
