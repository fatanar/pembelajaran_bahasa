import { Router } from 'express';
import { StudyMaterialController } from '../controllers/studyMaterial.controller';
import { authenticate, requireAdmin } from '../lib/auth';

const router = Router();

// Public / Authenticated User read routes
router.get('/categories', authenticate, StudyMaterialController.getCategories);
router.get('/kotoba', authenticate, StudyMaterialController.getKotoba);
router.get('/bunpo', authenticate, StudyMaterialController.getBunpo);

// AI Soal Generation (Authenticated User)
router.post('/soal/generate', authenticate, StudyMaterialController.generateSoal);

// Admin-only CRUD for Categories (Files), Kotoba, and Bunpo
router.post('/categories', authenticate, requireAdmin, StudyMaterialController.createCategory);
router.put('/categories/:id', authenticate, requireAdmin, StudyMaterialController.updateCategory);
router.delete('/categories/:id', authenticate, requireAdmin, StudyMaterialController.deleteCategory);

router.post('/kotoba', authenticate, requireAdmin, StudyMaterialController.createKotoba);
router.put('/kotoba/:id', authenticate, requireAdmin, StudyMaterialController.updateKotoba);
router.delete('/kotoba/:id', authenticate, requireAdmin, StudyMaterialController.deleteKotoba);

router.post('/bunpo', authenticate, requireAdmin, StudyMaterialController.createBunpo);
router.put('/bunpo/:id', authenticate, requireAdmin, StudyMaterialController.updateBunpo);
router.delete('/bunpo/:id', authenticate, requireAdmin, StudyMaterialController.deleteBunpo);

export default router;
