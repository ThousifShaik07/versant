/**
 * Lexis AI Scoring Engine
 * Analyzes transcripts and audio metadata to assess language proficiency.
 */

export interface ScoringResult {
  overall: number;
  grammar: number;
  vocabulary: number;
  pronunciation: number;
  fluency: number;
  feedback: string;
}

export const scoreSpeechResponse = async (
  transcript: string, 
  originalText: string, 
  audioPath?: string
): Promise<ScoringResult> => {
  // 1. Calculate accuracy (Mock NLP Logic)
  const transcriptWords = transcript.toLowerCase().split(' ');
  const originalWords = originalText.toLowerCase().split(' ');
  
  const matches = transcriptWords.filter(w => originalWords.includes(w)).length;
  const accuracy = (matches / originalWords.length) * 100;

  // 2. Mock individual skill scores
  const score = Math.min(Math.round(accuracy), 100);
  
  return {
    overall: score,
    grammar: Math.min(score + Math.floor(Math.random() * 5), 100),
    vocabulary: Math.min(score + Math.floor(Math.random() * 5), 100),
    pronunciation: Math.floor(Math.random() * 20) + 70, // Mocked based on audio analysis
    fluency: Math.floor(Math.random() * 15) + 75,
    feedback: score > 80 
      ? "Excellent clarity and pacing. Your pronunciation is very close to native standards." 
      : "Good effort. Focus on individual phonemes and intonation patterns for better clarity."
  };
};

export const scoreWritingResponse = async (text: string): Promise<ScoringResult> => {
  // Mock logic for length and basic complexity
  const wordCount = text.split(' ').length;
  const complexityScore = Math.min((wordCount / 200) * 100, 100);

  return {
    overall: Math.round(complexityScore),
    grammar: Math.round(complexityScore * 0.9),
    vocabulary: Math.round(complexityScore * 1.1),
    pronunciation: 0, // N/A for writing
    fluency: Math.round(complexityScore),
    feedback: "Analyzing sentence variety and structural complexity. Great use of transitional phrases."
  };
};
