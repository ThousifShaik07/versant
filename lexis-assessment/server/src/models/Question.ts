import mongoose, { Schema, Document } from 'mongoose';

export interface IQuestion extends Document {
  type: 'speech-sample' | 'read-aloud' | 'repeat-sentence' | 'sentence-build' | 'listening' | 'reading' | 'writing';
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  instruction: string;
  content: string; // The text to read or the listening transcript
  options?: string[]; // For multiple choice
  correctAnswer?: string;
  audioPrompt?: string; // URL to audio file
  timeLimit: number; // in seconds
  scoreWeight: number;
}

const QuestionSchema: Schema = new Schema({
  type: { 
    type: String, 
    required: true, 
    enum: ['speech-sample', 'read-aloud', 'repeat-sentence', 'sentence-build', 'listening', 'reading', 'writing'] 
  },
  category: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  instruction: { type: String, required: true },
  content: { type: String, required: true },
  options: [{ type: String }],
  correctAnswer: { type: String },
  audioPrompt: { type: String },
  timeLimit: { type: number, default: 60 },
  scoreWeight: { type: Number, default: 1 }
});

export default mongoose.model<IQuestion>('Question', QuestionSchema);
