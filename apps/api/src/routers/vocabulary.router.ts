import { Router } from 'express';
import { VocabularyController } from '../controllers/vocabulary.controller';

const router = Router();

router.get('/search', VocabularyController.search);
router.get('/chapter/:chapterId', VocabularyController.getByChapter);

export default router;
