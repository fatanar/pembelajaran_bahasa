import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { authenticate, requireAdmin } from '../lib/auth';

const router = Router();

// Protect all admin routes with auth and admin role
router.use(authenticate, requireAdmin);

// Stats
router.get('/stats', AdminController.getStats);

// Chapters CRUD
router.get('/chapters', AdminController.getChapters);
router.get('/chapters/:id', AdminController.getChapterById);
router.post('/chapters', AdminController.createChapter);
router.put('/chapters/:id', AdminController.updateChapter);
router.delete('/chapters/:id', AdminController.deleteChapter);

// Lessons CRUD
router.get('/lessons', AdminController.getLessons);
router.post('/lessons', AdminController.createLesson);
router.put('/lessons/:id', AdminController.updateLesson);
router.delete('/lessons/:id', AdminController.deleteLesson);

// Vocabulary CRUD
router.get('/vocabulary', AdminController.getVocabulary);
router.post('/vocabulary', AdminController.createVocabulary);
router.put('/vocabulary/:id', AdminController.updateVocabulary);
router.delete('/vocabulary/:id', AdminController.deleteVocabulary);

// Grammar CRUD
router.get('/grammar', AdminController.getGrammar);
router.post('/grammar', AdminController.createGrammar);
router.put('/grammar/:id', AdminController.updateGrammar);
router.delete('/grammar/:id', AdminController.deleteGrammar);

// Exercises CRUD
router.get('/exercises', AdminController.getExercises);
router.post('/exercises', AdminController.createExercise);
router.put('/exercises/:id', AdminController.updateExercise);
router.delete('/exercises/:id', AdminController.deleteExercise);

// Users Management
router.get('/users', AdminController.getUsers);
router.put('/users/:id', AdminController.updateUser);
router.delete('/users/:id', AdminController.deleteUser);

export default router;
