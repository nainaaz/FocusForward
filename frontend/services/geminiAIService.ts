import { IAIService } from './aiService.interface';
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

export class GeminiAIService implements IAIService {
  private apiKey: string;
  private model: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta';

  constructor(apiKey: string, model: string = 'gemini-pro') {
    this.apiKey = apiKey;
    this.model = model;
  }

  private async callGemini(prompt: string): Promise<string> {
    // TODO: Implement actual Gemini API call
    // const response = await fetch(`${this.baseUrl}/models/${this.model}:generateContent`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'x-goog-api-key': this.apiKey,
    //   },
    //   body: JSON.stringify({
    //     contents: [{ parts: [{ text: prompt }] }],
    //   }),
    // });
    // const data = await response.json();
    // return data.candidates[0].content.parts[0].text;
    
    throw new Error('Gemini API not yet implemented. Use MockAIService for now.');
  }

  async generateHint(request: HintRequest): Promise<HintResponse> {
    const prompt = `
You are a supportive learning assistant. Generate a helpful hint for this content:

Content: ${request.content}
Difficulty: ${request.difficulty}/5
User State: ${request.userContext?.engagementState || 'neutral'}

Provide:
1. A gentle hint (not the full answer)
2. A simplified explanation
3. 3 key points to remember

Format as JSON with keys: hint, simplifiedExplanation, keyPoints (array)
Use supportive, non-judgmental language.
`;

    const response = await this.callGemini(prompt);
    return JSON.parse(response);
  }

  async generateQuiz(request: QuizRequest): Promise<QuizResponse> {
    const prompt = `
Generate ${request.questionCount || 3} multiple choice questions about:

Content: ${request.content}
Difficulty: ${request.difficulty}/5

For each question provide:
- question text
- 4 options
- correct answer index (0-3)
- supportive explanation

Format as JSON with key: questions (array)
Use encouraging language in explanations.
`;

    const response = await this.callGemini(prompt);
    return JSON.parse(response);
  }

  async generateFlashcards(request: FlashcardRequest): Promise<FlashcardResponse> {
    const prompt = `
Create ${request.cardCount || 5} flashcards from:

Content: ${request.content}

Each card should have:
- front: question or concept
- back: clear, concise answer
- category: topic area

Format as JSON with key: cards (array)
`;

    const response = await this.callGemini(prompt);
    return JSON.parse(response);
  }

  async generateEncouragement(request: EncouragementRequest): Promise<EncouragementResponse> {
    const { engagementScore, currentMode, timeInSession } = request.context;
    
    const prompt = `
Generate a supportive message for a learner with:
- Engagement score: ${engagementScore}/100
- Current mode: ${currentMode}
- Time in session: ${Math.floor(timeInSession / 60)} minutes

The message should be:
- Supportive and non-judgmental
- Appropriate for their engagement level
- Encouraging without pressure

Format as JSON with keys: message, tone (supportive/motivational/celebratory/gentle)
`;

    const response = await this.callGemini(prompt);
    return JSON.parse(response);
  }

  async generateVoice(request: VoiceRequest): Promise<VoiceResponse> {
    // Voice generation would use ElevenLabs, not Gemini
    throw new Error('Voice generation should use ElevenLabs service');
  }
}
