export type EngagementState = 'engaged' | 'distracted' | 'struggling' | 'bored';

export type InterventionType = 'hint' | 'explanation' | 'encouragement' | 'break' | 'difficulty';

export type LearningMode = 'TEXT' | 'HINT' | 'QUIZ' | 'GAME';

export interface EngagementMetrics {
  score: number;
  state: EngagementState;
  focusTime: number;
  interactionCount: number;
  lastActivity: number;
}

export interface Intervention {
  id: string;
  type: InterventionType;
  content: string;
  priority: 'low' | 'medium' | 'high';
  displayMode: 'toast' | 'modal' | 'inline';
  expiresIn: number;
  timestamp: number;
}

export interface SessionState {
  sessionId: string;
  userId: string;
  contentId: string;
  progress: number;
  startTime: number;
  isActive: boolean;
}

export interface ContentBlock {
  id: string;
  type: 'text' | 'quiz' | 'video' | 'interactive';
  title: string;
  content: string;
  difficulty: number;
}

export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  duration: number;
}

export interface EngagementSignals {
  cursorMovement: number;
  idleTime: number;
  gazeConfidence: number;
  headMovement: number;
}
