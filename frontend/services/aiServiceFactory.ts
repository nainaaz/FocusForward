import { IAIService } from './aiService.interface';
import { MockAIService } from './mockAIService';
import { GeminiAIService } from './geminiAIService';
import { ElevenLabsVoiceService } from './elevenLabsVoiceService';
import { AIServiceConfig } from './aiService.types';

class AIServiceFactory {
  private static instance: IAIService | null = null;
  private static voiceService: ElevenLabsVoiceService | null = null;

  static initialize(config: AIServiceConfig): void {
    switch (config.provider) {
      case 'gemini':
        if (!config.apiKey) {
          throw new Error('Gemini API key required');
        }
        this.instance = new GeminiAIService(config.apiKey, config.model);
        break;
      case 'mock':
      default:
        this.instance = new MockAIService();
        break;
    }
  }

  static initializeVoice(apiKey: string, voiceId?: string): void {
    this.voiceService = new ElevenLabsVoiceService(apiKey, voiceId);
  }

  static getService(): IAIService {
    if (!this.instance) {
      this.instance = new MockAIService();
    }
    return this.instance;
  }

  static getVoiceService(): ElevenLabsVoiceService | null {
    return this.voiceService;
  }
}

export default AIServiceFactory;
