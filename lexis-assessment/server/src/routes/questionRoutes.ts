import express from 'express';
import { 
  getQuestions, 
  getRandomTest, 
  createQuestion, 
  updateQuestion 
} from '../controllers/questionController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getQuestions);
router.get('/random', protect, getRandomTest);
router.post('/', protect, adminOnly, createQuestion);
router.put('/:id', protect, adminOnly, updateQuestion);

export default router;
