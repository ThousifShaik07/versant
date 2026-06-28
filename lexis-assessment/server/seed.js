import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/Question.js';

dotenv.config();

const questions = [
  {
    type: 'read-aloud',
    category: 'Speaking',
    difficulty: 'medium',
    instruction: 'Read the text aloud into your microphone.',
    content: 'The solar system consists of the Sun and the objects that orbit it, including the eight planets and various dwarf planets.',
    timeLimit: 40,
    scoreWeight: 10
  },
  {
    type: 'listening',
    category: 'Listening',
    difficulty: 'hard',
    instruction: 'Listen to the audio and answer the following question.',
    content: 'What was the main reason for the decline of the industry discussed in the transcript?',
    options: ['Lack of funding', 'Technological shifts', 'Market saturation', 'Labor disputes'],
    correctAnswer: 'Technological shifts',
    audioPrompt: 'https://example.com/audio1.mp3',
    timeLimit: 60,
    scoreWeight: 15
  },
  {
    type: 'writing',
    category: 'Writing',
    difficulty: 'medium',
    instruction: 'Write a short summary (50-100 words) of the benefits of renewable energy.',
    content: 'Renewable energy sources like solar and wind are becoming increasingly important...',
    timeLimit: 300,
    scoreWeight: 20
  },
  {
    type: 'grammar',
    category: 'Grammar',
    difficulty: 'easy',
    instruction: 'Choose the correct form of the verb.',
    content: 'She ____ to the store yesterday.',
    options: ['go', 'gone', 'went', 'going'],
    correctAnswer: 'went',
    timeLimit: 15,
    scoreWeight: 5
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/lexis');
    await Question.deleteMany({});
    await Question.insertMany(questions);
    console.log('Database Seeded Successfully');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
