import { create } from 'zustand';
import { LearningMode } from '@/lib/adaptationEngine';
import { EngagementState } from '@/types';

interface EngagementDataPoint {
  timestamp: number;
  score: number;
  state: EngagementState;
  mode: LearningMode;
}

interface ModeStats {
  mode: LearningMode;
  timeSpent: number;
  avgEngagement: number;
  switchCount: number;
}

interface SessionAnalytics {
  engagementHistory: EngagementDataPoint[];
  modeStats: Record<LearningMode, ModeStats>;
  sessionDuration: number;
  averageEngagement: number;
  peakEngagement: number;
  lowestEngagement: number;
  totalModeSwitch: number;
  completedModules: string[];
}

interface SessionAnalyticsStore extends SessionAnalytics {
  recordEngagement: (score: number, state: EngagementState, mode: LearningMode) => void;
  recordModeSwitch: (mode: LearningMode) => void;
  completeModule: (moduleId: string) => void;
  calculateSummary: () => void;
  reset: () => void;
}

const initialModeStats: Record<LearningMode, ModeStats> = {
  TEXT: { mode: 'TEXT', timeSpent: 0, avgEngagement: 0, switchCount: 0 },
  HINT: { mode: 'HINT', timeSpent: 0, avgEngagement: 0, switchCount: 0 },
  QUIZ: { mode: 'QUIZ', timeSpent: 0, avgEngagement: 0, switchCount: 0 },
  GAME: { mode: 'GAME', timeSpent: 0, avgEngagement: 0, switchCount: 0 },
};

export const useSessionAnalyticsStore = create<SessionAnalyticsStore>((set, get) => ({
  engagementHistory: [],
  modeStats: { ...initialModeStats },
  sessionDuration: 0,
  averageEngagement: 0,
  peakEngagement: 0,
  lowestEngagement: 100,
  totalModeSwitch: 0,
  completedModules: [],

  recordEngagement: (score, state, mode) => {
    const dataPoint: EngagementDataPoint = {
      timestamp: Date.now(),
      score,
      state,
      mode,
    };

    set((s) => ({
      engagementHistory: [...s.engagementHistory, dataPoint],
    }));
  },

  recordModeSwitch: (mode) => {
    set((s) => ({
      modeStats: {
        ...s.modeStats,
        [mode]: {
          ...s.modeStats[mode],
          switchCount: s.modeStats[mode].switchCount + 1,
        },
      },
      totalModeSwitch: s.totalModeSwitch + 1,
    }));
  },

  completeModule: (moduleId) => {
    set((s) => ({
      completedModules: [...s.completedModules, moduleId],
    }));
  },

  calculateSummary: () => {
    const { engagementHistory, modeStats } = get();

    if (engagementHistory.length === 0) return;

    const totalScore = engagementHistory.reduce((sum, d) => sum + d.score, 0);
    const avgEngagement = Math.round(totalScore / engagementHistory.length);
    const peakEngagement = Math.max(...engagementHistory.map((d) => d.score));
    const lowestEngagement = Math.min(...engagementHistory.map((d) => d.score));

    const firstTimestamp = engagementHistory[0].timestamp;
    const lastTimestamp = engagementHistory[engagementHistory.length - 1].timestamp;
    const sessionDuration = lastTimestamp - firstTimestamp;

    // Calculate mode stats
    const updatedModeStats = { ...modeStats };
    let currentMode = engagementHistory[0].mode;
    let modeStartTime = engagementHistory[0].timestamp;
    let modeScores: Record<LearningMode, number[]> = {
      TEXT: [],
      HINT: [],
      QUIZ: [],
      GAME: [],
    };

    engagementHistory.forEach((point, index) => {
      modeScores[point.mode].push(point.score);

      if (point.mode !== currentMode || index === engagementHistory.length - 1) {
        const timeSpent = point.timestamp - modeStartTime;
        updatedModeStats[currentMode].timeSpent += timeSpent;
        currentMode = point.mode;
        modeStartTime = point.timestamp;
      }
    });

    // Calculate average engagement per mode
    Object.keys(modeScores).forEach((mode) => {
      const scores = modeScores[mode as LearningMode];
      if (scores.length > 0) {
        const avg = scores.reduce((sum, s) => sum + s, 0) / scores.length;
        updatedModeStats[mode as LearningMode].avgEngagement = Math.round(avg);
      }
    });

    set({
      averageEngagement: avgEngagement,
      peakEngagement,
      lowestEngagement,
      sessionDuration,
      modeStats: updatedModeStats,
    });
  },

  reset: () => {
    set({
      engagementHistory: [],
      modeStats: { ...initialModeStats },
      sessionDuration: 0,
      averageEngagement: 0,
      peakEngagement: 0,
      lowestEngagement: 100,
      totalModeSwitch: 0,
      completedModules: [],
    });
  },
}));
