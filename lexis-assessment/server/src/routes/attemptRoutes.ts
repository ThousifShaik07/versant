import express from 'express';
import { saveAttempt, getUserAttempts } from '../controllers/attemptController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, saveAttempt);
router.get('/', protect, getUserAttempts);

export default router;
