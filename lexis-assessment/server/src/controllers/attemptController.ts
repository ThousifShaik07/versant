import { Request, Response } from 'express';
import Attempt from '../models/Attempt.js';

// @desc    Save test attempt
// @route   POST /api/attempts
export const saveAttempt = async (req: Request, res: Response) => {
  try {
    const { testName, score, skills, details } = req.body;
    
    const attempt = await Attempt.create({
      user: (req as any).user._id,
      testName,
      score,
      skills,
      details,
    });

    res.status(201).json(attempt);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get user attempts
// @route   GET /api/attempts
export const getUserAttempts = async (req: Request, res: Response) => {
  try {
    const attempts = await Attempt.find({ user: (req as any).user._id }).sort({ createdAt: -1 });
    res.json(attempts);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
