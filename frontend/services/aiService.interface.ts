import {
  HintRequest,
  HintResponse,
  QuizRequest,
  QuizResponse,
  FlashcardRequest,
  FlashcardResponse,
  EncouragementRequest,
  EncouragementResponse,
  VoiceRequest,
  VoiceResponse,
} from './aiService.types';

export interface IAIService {
  generateHint(request: HintRequest): Promise<HintResponse>;
  generateQuiz(request: QuizRequest): Promise<QuizResponse>;
  generateFlashcards(request: FlashcardRequest): Promise<FlashcardResponse>;
  generateEncouragement(request: EncouragementRequest): Promise<EncouragementResponse>;
  generateVoice?(request: VoiceRequest): Promise<VoiceResponse>;
}
