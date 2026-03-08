export interface VoiceConfig {
  enabled: boolean;
  volume: number;
  rate: number;
  pitch: number;
}

export interface VoiceMessage {
  text: string;
  tone: 'calm' | 'encouraging' | 'gentle' | 'celebratory';
  priority: 'low' | 'medium' | 'high';
}

export class VoiceService {
  private config: VoiceConfig;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isPlaying: boolean = false;
  private queue: VoiceMessage[] = [];

  constructor(config: Partial<VoiceConfig> = {}) {
    this.config = {
      enabled: true,
      volume: 0.7,
      rate: 0.9,
      pitch: 1.0,
      ...config,
    };
  }

  speak(message: VoiceMessage): void {
    if (!this.config.enabled) return;

    // High priority messages interrupt current speech
    if (message.priority === 'high' && this.isPlaying) {
      this.stop();
    }

    // If already playing and not high priority, queue it
    if (this.isPlaying && message.priority !== 'high') {
      this.queue.push(message);
      return;
    }

    this.speakNow(message);
  }

  private speakNow(message: VoiceMessage): void {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      console.log('[Voice]', message.text);
      return;
    }

    this.currentUtterance = new SpeechSynthesisUtterance(message.text);
    this.currentUtterance.volume = this.config.volume;
    this.currentUtterance.rate = this.getToneRate(message.tone);
    this.currentUtterance.pitch = this.getTonePitch(message.tone);

    this.currentUtterance.onstart = () => {
      this.isPlaying = true;
    };

    this.currentUtterance.onend = () => {
      this.isPlaying = false;
      this.currentUtterance = null;
      this.processQueue();
    };

    this.currentUtterance.onerror = () => {
      this.isPlaying = false;
      this.currentUtterance = null;
      this.processQueue();
    };

    window.speechSynthesis.speak(this.currentUtterance);
  }

  private processQueue(): void {
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      if (next) {
        this.speakNow(next);
      }
    }
  }

  private getToneRate(tone: string): number {
    switch (tone) {
      case 'calm': return 0.85;
      case 'gentle': return 0.9;
      case 'encouraging': return 0.95;
      case 'celebratory': return 1.0;
      default: return 0.9;
    }
  }

  private getTonePitch(tone: string): number {
    switch (tone) {
      case 'calm': return 0.95;
      case 'gentle': return 1.0;
      case 'encouraging': return 1.05;
      case 'celebratory': return 1.1;
      default: return 1.0;
    }
  }

  stop(): void {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    this.isPlaying = false;
    this.currentUtterance = null;
    this.queue = [];
  }

  setEnabled(enabled: boolean): void {
    this.config.enabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  setVolume(volume: number): void {
    this.config.volume = Math.max(0, Math.min(1, volume));
  }

  isCurrentlyPlaying(): boolean {
    return this.isPlaying;
  }
}

export const voiceService = new VoiceService();
