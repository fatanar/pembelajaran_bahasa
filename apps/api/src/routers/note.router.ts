import { Router } from 'express';
import { NoteController } from '../controllers/note.controller';
import { authenticate } from '../lib/auth';

const router = Router();

router.use(authenticate);

router.get('/', NoteController.getAll);
router.get('/:id', NoteController.getById);
router.post('/', NoteController.create);
router.put('/:id', NoteController.update);
router.delete('/:id', NoteController.delete);
router.post('/:id/review', NoteController.review);

export default router;
