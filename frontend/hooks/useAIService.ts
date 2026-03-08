import { useState } from 'react';
import AIServiceFactory from '@/services/aiServiceFactory';
import {
  HintRequest,
  HintResponse,
  QuizRequest,
  QuizResponse,
  FlashcardRequest,
  FlashcardResponse,
  EncouragementRequest,
  EncouragementResponse,
} from '@/services/aiService.types';

export const useAIService = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const service = AIServiceFactory.getService();

  const generateHint = async (request: HintRequest): Promise<HintResponse | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await service.generateHint(request);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate hint');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const generateQuiz = async (request: QuizRequest): Promise<QuizResponse | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await service.generateQuiz(request);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate quiz');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const generateFlashcards = async (request: FlashcardRequest): Promise<FlashcardResponse | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await service.generateFlashcards(request);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate flashcards');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const generateEncouragement = async (request: EncouragementRequest): Promise<EncouragementResponse | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await service.generateEncouragement(request);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate encouragement');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    generateHint,
    generateQuiz,
    generateFlashcards,
    generateEncouragement,
    isLoading,
    error,
  };
};
