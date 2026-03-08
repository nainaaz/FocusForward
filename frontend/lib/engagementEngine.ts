import { EngagementSignals, EngagementState } from '@/types';

interface EngagementConfig {
  updateInterval: number;
  smoothingWindow: number;
  cooldownPeriod: number;
  thresholds: {
    engaged: number;
    distracted: number;
    struggling: number;
  };
}

const DEFAULT_CONFIG: EngagementConfig = {
  updateInterval: 1000,
  smoothingWindow: 5,
  cooldownPeriod: 10000,
  thresholds: {
    engaged: 70,
    distracted: 50,
    struggling: 30,
  },
};

export class EngagementEngine {
  private config: EngagementConfig;
  private signals: EngagementSignals = {
    cursorMovement: 0,
    idleTime: 0,
    gazeConfidence: 100,
    headMovement: 0,
  };
  
  private scoreHistory: number[] = [];
  private currentScore: number = 100;
  private lastAdaptationTime: number = 0;
  private isRunning: boolean = false;
  private intervalId: NodeJS.Timeout | null = null;
  
  constructor(config: Partial<EngagementConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }
  
  updateSignals(signals: Partial<EngagementSignals>): void {
    this.signals = { ...this.signals, ...signals };
  }
  
  private calculateRawScore(): number {
    const { cursorMovement, idleTime, gazeConfidence, headMovement } = this.signals;
    
    // Cursor movement score (0-25 points)
    const cursorScore = Math.min(25, cursorMovement * 0.5);
    
    // Idle time penalty (0-30 points)
    const idleScore = Math.max(0, 30 - (idleTime / 1000) * 2);
    
    // Gaze confidence (0-30 points)
    const gazeScore = (gazeConfidence / 100) * 30;
    
    // Head movement score (0-15 points)
    const headScore = Math.min(15, headMovement * 0.3);
    
    return Math.min(100, cursorScore + idleScore + gazeScore + headScore);
  }
  
  private smoothScore(rawScore: number): number {
    this.scoreHistory.push(rawScore);
    
    if (this.scoreHistory.length > this.config.smoothingWindow) {
      this.scoreHistory.shift();
    }
    
    const sum = this.scoreHistory.reduce((acc, val) => acc + val, 0);
    return Math.round(sum / this.scoreHistory.length);
  }
  
  private determineState(score: number): EngagementState {
    const { thresholds } = this.config;
    
    if (score >= thresholds.engaged) return 'engaged';
    if (score >= thresholds.distracted) return 'distracted';
    if (score >= thresholds.struggling) return 'struggling';
    return 'bored';
  }
  
  getScore(): number {
    return this.currentScore;
  }
  
  getState(): EngagementState {
    return this.determineState(this.currentScore);
  }
  
  canTriggerAdaptation(): boolean {
    const now = Date.now();
    return now - this.lastAdaptationTime >= this.config.cooldownPeriod;
  }
  
  markAdaptationTriggered(): void {
    this.lastAdaptationTime = Date.now();
  }
  
  compute(): { score: number; state: EngagementState; canAdapt: boolean } {
    const rawScore = this.calculateRawScore();
    this.currentScore = this.smoothScore(rawScore);
    const state = this.determineState(this.currentScore);
    const canAdapt = this.canTriggerAdaptation();
    
    return { score: this.currentScore, state, canAdapt };
  }
  
  start(callback: (result: { score: number; state: EngagementState; canAdapt: boolean }) => void): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.intervalId = setInterval(() => {
      const result = this.compute();
      callback(result);
    }, this.config.updateInterval);
  }
  
  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }
  
  reset(): void {
    this.signals = {
      cursorMovement: 0,
      idleTime: 0,
      gazeConfidence: 100,
      headMovement: 0,
    };
    this.scoreHistory = [];
    this.currentScore = 100;
    this.lastAdaptationTime = 0;
  }
}
