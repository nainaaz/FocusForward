import { create } from 'zustand';
import { SessionState, ContentBlock } from '@/types';

interface SessionStore extends SessionState {
  currentContent: ContentBlock | null;
  setSession: (session: Partial<SessionState>) => void;
  setContent: (content: ContentBlock) => void;
  updateProgress: (progress: number) => void;
  endSession: () => void;
}

export const useSessionStore = create<SessionStore>((set) => ({
  sessionId: '',
  userId: '',
  contentId: '',
  progress: 0,
  startTime: Date.now(),
  isActive: false,
  currentContent: null,
  
  setSession: (session) => set(session),
  setContent: (content) => set({ currentContent: content }),
  updateProgress: (progress) => set({ progress }),
  endSession: () => set({ isActive: false }),
}));
