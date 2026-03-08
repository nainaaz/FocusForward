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

export class MockAIService implements IAIService {
  private delay(ms: number = 800): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async generateHint(request: HintRequest): Promise<HintResponse> {
    await this.delay();
    
    return {
      hint: "Let's break this down into smaller pieces. Think about the main concept first, then how the details connect to it.",
      simplifiedExplanation: "The key idea here is about understanding patterns. When you see similar situations, you can apply what you've learned before.",
      keyPoints: [
        "Focus on the core concept first",
        "Look for patterns you recognize",
        "Connect new information to what you already know",
      ],
    };
  }

  async generateQuiz(request: QuizRequest): Promise<QuizResponse> {
    await this.delay(1000);
    
    const count = request.questionCount || 3;
    const questions = [
      {
        question: "What is the main concept we just covered?",
        options: [
          "Understanding patterns and connections",
          "Memorizing specific facts",
          "Following strict procedures",
          "Avoiding mistakes at all costs",
        ],
        correctIndex: 0,
        explanation: "Great! The focus is on understanding patterns, which helps you apply knowledge flexibly.",
      },
      {
        question: "How can you best remember new information?",
        options: [
          "Repeat it many times without thinking",
          "Connect it to something you already know",
          "Write it down exactly as shown",
          "Wait until you need it",
        ],
        correctIndex: 1,
        explanation: "Exactly! Making connections to existing knowledge creates stronger memories.",
      },
      {
        question: "When you encounter a difficult concept, what's a good first step?",
        options: [
          "Skip it and move on",
          "Memorize the definition",
          "Break it into smaller parts",
          "Ask for the answer immediately",
        ],
        correctIndex: 2,
        explanation: "Perfect! Breaking complex ideas into smaller pieces makes them easier to understand.",
      },
    ];
    
    return {
      questions: questions.slice(0, count),
    };
  }

  async generateFlashcards(request: FlashcardRequest): Promise<FlashcardResponse> {
    await this.delay(900);
    
    const count = request.cardCount || 5;
    const allCards = [
      {
        front: "What does 'engagement' mean in learning?",
        back: "Active participation and focus on the material, shown through interaction and attention.",
        category: "Core Concepts",
      },
      {
        front: "Why is breaking down complex topics helpful?",
        back: "It makes information easier to process and understand by reducing cognitive load.",
        category: "Learning Strategies",
      },
      {
        front: "What's the benefit of connecting new info to existing knowledge?",
        back: "It creates stronger neural pathways and makes recall easier later.",
        category: "Memory Techniques",
      },
      {
        front: "How does pattern recognition help learning?",
        back: "It allows you to apply familiar strategies to new situations efficiently.",
        category: "Cognitive Skills",
      },
      {
        front: "What's a sign of effective learning?",
        back: "Being able to explain concepts in your own words and apply them to new contexts.",
        category: "Assessment",
      },
    ];
    
    return {
      cards: allCards.slice(0, count),
    };
  }

  async generateEncouragement(request: EncouragementRequest): Promise<EncouragementResponse> {
    await this.delay(600);
    
    const { engagementScore, currentMode, timeInSession } = request.context;
    
    if (engagementScore >= 70) {
      return {
        message: "You're doing great! Your focus is strong. Keep up this momentum.",
        tone: 'celebratory',
      };
    }
    
    if (engagementScore >= 50) {
      return {
        message: "You're making progress. Let's keep building on what you've learned.",
        tone: 'supportive',
      };
    }
    
    if (engagementScore >= 30) {
      return {
        message: "It's okay to take a moment. Learning happens at different paces. Let's try a different approach.",
        tone: 'gentle',
      };
    }
    
    return {
      message: "Let's take a breath and try something more interactive. You've got this.",
      tone: 'gentle',
    };
  }

  async generateVoice(request: VoiceRequest): Promise<VoiceResponse> {
    await this.delay(1200);
    
    return {
      audioUrl: '/mock-audio.mp3',
      duration: 3.5,
    };
  }
}
