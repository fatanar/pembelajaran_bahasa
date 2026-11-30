import { Router } from 'express';
import authRouter from './auth.router';
import chapterRouter from './chapter.router';
import lessonRouter from './lesson.router';
import vocabularyRouter from './vocabulary.router';
import grammarRouter from './grammar.router';
import exerciseRouter from './exercise.router';
import progressRouter from './progress.router';
import adminRouter from './admin.router';
import categoryRouter from './category.router';
import noteRouter from './note.router';
import practiceRouter from './practice.router';
import studyMaterialRouter from './studyMaterial.router';
import soalFileRouter from './soalFile.router';

const router = Router();

// Auth & Users
router.use('/auth', authRouter);

// Catatan & Anki Flashcards (Fitur Utama Catatan Bahasa Jepang)
router.use('/categories', categoryRouter);
router.use('/notes', noteRouter);
router.use('/practice', practiceRouter);

// Materi Kotoba, Bunpo & AI Soal Generator
router.use('/materials', studyMaterialRouter);
router.use('/soal-files', soalFileRouter);

// Minna no Nihongo & Kurikulum
router.use('/chapters', chapterRouter);
router.use('/lessons', lessonRouter);
router.use('/vocabulary', vocabularyRouter);
router.use('/grammar', grammarRouter);
router.use('/exercises', exerciseRouter);
router.use('/progress', progressRouter);
router.use('/admin', adminRouter);

export default router;
