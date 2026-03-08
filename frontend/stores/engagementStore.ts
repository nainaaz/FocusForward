import { create } from 'zustand';
import { EngagementMetrics } from '@/types';

interface EngagementStore extends EngagementMetrics {
  updateMetrics: (metrics: Partial<EngagementMetrics>) => void;
  recordActivity: () => void;
  incrementFocusTime: () => void;
  reset: () => void;
}

export const useEngagementStore = create<EngagementStore>((set) => ({
  score: 100,
  state: 'engaged',
  focusTime: 0,
  interactionCount: 0,
  lastActivity: Date.now(),
  
  updateMetrics: (metrics) => set((state) => ({ ...state, ...metrics })),
  recordActivity: () => set((state) => ({ 
    interactionCount: state.interactionCount + 1,
    lastActivity: Date.now()
  })),
  incrementFocusTime: () => set((state) => ({
    focusTime: state.focusTime + 1
  })),
  reset: () => set({
    score: 100,
    state: 'engaged',
    focusTime: 0,
    interactionCount: 0,
    lastActivity: Date.now()
  }),
}));
