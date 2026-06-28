import mongoose, { Schema, Document } from 'mongoose';

export interface IAttempt extends Document {
  user: mongoose.Schema.Types.ObjectId;
  testName: string;
  score: number;
  skills: {
    listening: number;
    reading: number;
    speaking: number;
    writing: number;
  };
  details: any[]; // Detailed answers
  status: 'completed' | 'in-progress';
  createdAt: Date;
}

const AttemptSchema: Schema = new Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  testName: { type: String, required: true },
  score: { type: Number, required: true },
  skills: {
    listening: { type: Number, default: 0 },
    reading: { type: Number, default: 0 },
    speaking: { type: Number, default: 0 },
    writing: { type: Number, default: 0 },
  },
  details: [{ type: Object }],
  status: { type: String, enum: ['completed', 'in-progress'], default: 'completed' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IAttempt>('Attempt', AttemptSchema);
