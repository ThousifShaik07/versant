import { Request, Response } from 'express';
import Question from '../models/Question.js';

// @desc    Get all questions
// @route   GET /api/questions
export const getQuestions = async (req: Request, res: Response) => {
  try {
    const { category, difficulty } = req.query;
    const filter: any = {};
    
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const questions = await Question.find(filter);
    res.json(questions);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get random test module
// @route   GET /api/questions/random
export const getRandomTest = async (req: Request, res: Response) => {
  try {
    const count = parseInt(req.query.count as string) || 10;
    const questions = await Question.aggregate([{ $sample: { size: count } }]);
    res.json(questions);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a question (Admin Only)
// @route   POST /api/questions
export const createQuestion = async (req: Request, res: Response) => {
  try {
    const question = new Question(req.body);
    const createdQuestion = await question.save();
    res.status(201).json(createdQuestion);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a question (Admin Only)
// @route   PUT /api/questions/:id
export const updateQuestion = async (req: Request, res: Response) => {
  try {
    const question = await Question.findById(req.params.id);
    if (question) {
      Object.assign(question, req.body);
      const updatedQuestion = await question.save();
      res.json(updatedQuestion);
    } else {
      res.status(404).json({ message: 'Question not found' });
    }
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
