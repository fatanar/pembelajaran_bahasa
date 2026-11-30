import { Router } from 'express';
import { SoalFileController } from '../controllers/soalFile.controller';
import { authenticate, requireAdmin } from '../lib/auth';

const router = Router();

// Authenticated users can read soal files and their questions
router.get('/', authenticate, SoalFileController.getAll);
router.get('/:id', authenticate, SoalFileController.getOne);

// Admin-only routes for creating soal files, generating AI soal into them, and manual CRUD
router.post('/', authenticate, requireAdmin, SoalFileController.createFile);
router.delete('/:id', authenticate, requireAdmin, SoalFileController.deleteFile);
router.post('/:id/generate', authenticate, requireAdmin, SoalFileController.generateIntoFile);
router.post('/:id/items', authenticate, requireAdmin, SoalFileController.addManualItem);
router.delete('/items/:itemId', authenticate, requireAdmin, SoalFileController.deleteItem);

export default router;
