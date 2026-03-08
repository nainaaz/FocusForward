export interface AIServiceConfig {
  provider: 'gemini' | 'mock';
  apiKey?: string;
  model?: string;
}

export interface HintRequest {
  content: string;
  difficulty: number;
  userContext?: {
    engagementState: string;
    previousAttempts?: number;
  };
}

export interface HintResponse {
  hint: string;
  simplifiedExplanation: string;
  keyPoints: string[];
}

export interface QuizRequest {
  content: string;
  difficulty: number;
  questionCount?: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizResponse {
  questions: QuizQuestion[];
}

export interface FlashcardRequest {
  content: string;
  cardCount?: number;
}

export interface Flashcard {
  front: string;
  back: string;
  category?: string;
}

export interface FlashcardResponse {
  cards: Flashcard[];
}

export interface EncouragementRequest {
  context: {
    engagementScore: number;
    currentMode: string;
    timeInSession: number;
    recentProgress?: string;
  };
}

export interface EncouragementResponse {
  message: string;
  tone: 'supportive' | 'motivational' | 'celebratory' | 'gentle';
}

export interface VoiceRequest {
  text: string;
  tone: 'calm' | 'encouraging' | 'guiding';
}

export interface VoiceResponse {
  audioUrl: string;
  duration: number;
}
