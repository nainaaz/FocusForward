import { EngagementState } from '@/types';

export type LearningMode = 'TEXT' | 'HINT' | 'QUIZ' | 'GAME';

export interface AdaptationDecision {
  shouldSwitch: boolean;
  targetMode: LearningMode;
  reason: string;
  confidence: number;
}

interface EngagementHistory {
  timestamp: number;
  score: number;
  state: EngagementState;
}

interface AdaptationConfig {
  sustainedThreshold: number;
  recoveryThreshold: number;
  minSustainedDuration: number;
  cooldownPeriod: number;
  modeProgression: Record<LearningMode, LearningMode>;
}

const DEFAULT_CONFIG: AdaptationConfig = {
  sustainedThreshold: 50,
  recoveryThreshold: 70,
  minSustainedDuration: 15000, // 15 seconds
  cooldownPeriod: 30000, // 30 seconds
  modeProgression: {
    TEXT: 'HINT',
    HINT: 'QUIZ',
    QUIZ: 'GAME',
    GAME: 'TEXT', // Recovery loop
  },
};

export class AdaptationEngine {
  private config: AdaptationConfig;
  private history: EngagementHistory[] = [];
  private currentMode: LearningMode = 'TEXT';
  private lastAdaptationTime: number = 0;
  private maxHistorySize: number = 60; // Keep 60 seconds of history
  
  constructor(config: Partial<AdaptationConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }
  
  recordEngagement(score: number, state: EngagementState): void {
    this.history.push({
      timestamp: Date.now(),
      score,
      state,
    });
    
    // Trim old history
    const cutoff = Date.now() - this.maxHistorySize * 1000;
    this.history = this.history.filter(h => h.timestamp > cutoff);
  }
  
  private getSustainedLowEngagement(): { sustained: boolean; duration: number; avgScore: number } {
    const now = Date.now();
    const sustainedWindow = now - this.config.minSustainedDuration;
    
    const recentHistory = this.history.filter(h => h.timestamp >= sustainedWindow);
    
    if (recentHistory.length === 0) {
      return { sustained: false, duration: 0, avgScore: 100 };
    }
    
    const avgScore = recentHistory.reduce((sum, h) => sum + h.score, 0) / recentHistory.length;
    const allBelowThreshold = recentHistory.every(h => h.score < this.config.sustainedThreshold);
    
    const duration = now - recentHistory[0].timestamp;
    
    return {
      sustained: allBelowThreshold && duration >= this.config.minSustainedDuration,
      duration,
      avgScore,
    };
  }
  
  private detectRecovery(): { recovered: boolean; avgScore: number } {
    const now = Date.now();
    const recoveryWindow = now - 10000; // Last 10 seconds
    
    const recentHistory = this.history.filter(h => h.timestamp >= recoveryWindow);
    
    if (recentHistory.length === 0) {
      return { recovered: false, avgScore: 0 };
    }
    
    const avgScore = recentHistory.reduce((sum, h) => sum + h.score, 0) / recentHistory.length;
    const recovered = avgScore >= this.config.recoveryThreshold;
    
    return { recovered, avgScore };
  }
  
  private generateReason(
    sustained: boolean,
    avgScore: number,
    state: EngagementState,
    recovered: boolean
  ): string {
    if (recovered) {
      return 'Focus recovered. Returning to standard content.';
    }
    
    if (!sustained) {
      return '';
    }
    
    const reasons: string[] = [];
    
    if (avgScore < 30) {
      reasons.push('Very low engagement detected');
    } else if (avgScore < 50) {
      reasons.push('Low engagement sustained');
    }
    
    switch (state) {
      case 'distracted':
        reasons.push('attention wandering');
        break;
      case 'struggling':
        reasons.push('difficulty with content');
        break;
      case 'bored':
        reasons.push('minimal interaction');
        break;
    }
    
    const recentHistory = this.history.slice(-10);
    const lowGaze = recentHistory.filter(h => h.state === 'distracted').length > 5;
    const highIdle = avgScore < 40;
    
    if (lowGaze) reasons.push('reduced gaze');
    if (highIdle) reasons.push('increased idle time');
    
    return reasons.join(', ') + '.';
  }
  
  private canAdapt(): boolean {
    const now = Date.now();
    return now - this.lastAdaptationTime >= this.config.cooldownPeriod;
  }
  
  evaluate(): AdaptationDecision {
    if (this.history.length === 0) {
      return {
        shouldSwitch: false,
        targetMode: this.currentMode,
        reason: '',
        confidence: 0,
      };
    }
    
    const latestEntry = this.history[this.history.length - 1];
    const { sustained, duration, avgScore } = this.getSustainedLowEngagement();
    const { recovered, avgScore: recoveryScore } = this.detectRecovery();
    
    // Check for recovery - return to TEXT mode
    if (recovered && this.currentMode !== 'TEXT') {
      if (this.canAdapt()) {
        this.lastAdaptationTime = Date.now();
        this.currentMode = 'TEXT';
        
        return {
          shouldSwitch: true,
          targetMode: 'TEXT',
          reason: this.generateReason(false, recoveryScore, latestEntry.state, true),
          confidence: Math.min(100, recoveryScore),
        };
      }
    }
    
    // Check for sustained low engagement - progress to next mode
    if (sustained && this.canAdapt()) {
      const targetMode = this.config.modeProgression[this.currentMode];
      const reason = this.generateReason(sustained, avgScore, latestEntry.state, false);
      
      // Calculate confidence based on how sustained and low the engagement is
      const durationFactor = Math.min(1, duration / this.config.minSustainedDuration);
      const scoreFactor = 1 - (avgScore / 100);
      const confidence = Math.round((durationFactor * 0.5 + scoreFactor * 0.5) * 100);
      
      this.lastAdaptationTime = Date.now();
      this.currentMode = targetMode;
      
      return {
        shouldSwitch: true,
        targetMode,
        reason,
        confidence,
      };
    }
    
    return {
      shouldSwitch: false,
      targetMode: this.currentMode,
      reason: '',
      confidence: 0,
    };
  }
  
  getCurrentMode(): LearningMode {
    return this.currentMode;
  }
  
  setMode(mode: LearningMode): void {
    this.currentMode = mode;
  }
  
  reset(): void {
    this.history = [];
    this.currentMode = 'TEXT';
    this.lastAdaptationTime = 0;
  }
}
