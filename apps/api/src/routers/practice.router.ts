import { Router } from 'express';
import { PracticeController } from '../controllers/practice.controller';
import { authenticate } from '../lib/auth';

const router = Router();

router.use(authenticate);

router.get('/cards', PracticeController.getCards);
router.post('/finish', PracticeController.logSession);
router.get('/stats', PracticeController.getStats);

export default router;
