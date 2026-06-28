import { create } from 'zustand';

interface Question {
  id: string;
  type: string;
  content: string;
  instruction: string;
  timeLimit: number;
}

interface AssessmentState {
  questions: Question[];
  currentIdx: number;
  answers: Record<string, any>;
  isStarted: boolean;
  timeLeft: number;
  
  startAssessment: (questions: Question[]) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  saveAnswer: (questionId: string, answer: any) => void;
  setTimeLeft: (time: number) => void;
  completeAssessment: () => void;
}

export const useAssessmentStore = create<AssessmentState>((set) => ({
  questions: [],
  currentIdx: 0,
  answers: {},
  isStarted: false,
  timeLeft: 3600,

  startAssessment: (questions) => set({ 
    questions, 
    isStarted: true, 
    currentIdx: 0, 
    answers: {},
    timeLeft: questions.reduce((acc, q) => acc + q.timeLimit, 0)
  }),

  nextQuestion: () => set((state) => ({ 
    currentIdx: Math.min(state.currentIdx + 1, state.questions.length - 1) 
  })),

  prevQuestion: () => set((state) => ({ 
    currentIdx: Math.max(state.currentIdx - 1, 0) 
  })),

  saveAnswer: (questionId, answer) => set((state) => ({
    answers: { ...state.answers, [questionId]: answer }
  })),

  setTimeLeft: (time) => set({ timeLeft: time }),

  completeAssessment: () => set({ isStarted: false }),
}));
