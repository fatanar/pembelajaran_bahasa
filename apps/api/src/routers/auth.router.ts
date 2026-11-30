import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticate } from '../lib/auth';

const router = Router();

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.get('/me', authenticate, AuthController.getMe);
router.post('/forgot-password', AuthController.forgotPassword);
router.get('/verify-reset-token', AuthController.verifyResetToken);
router.post('/reset-password', AuthController.resetPassword);

export default router;
