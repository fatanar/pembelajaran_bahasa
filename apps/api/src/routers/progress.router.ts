import { Router } from 'express';
import { ProgressController } from '../controllers/progress.controller';
import { authenticate } from '../lib/auth';

const router = Router();

router.use(authenticate);
router.get('/', ProgressController.getUserProgress);
router.post('/complete', ProgressController.updateProgress);

export default router;
