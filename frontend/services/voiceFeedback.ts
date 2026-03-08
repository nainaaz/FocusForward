import { LearningMode } from '@/lib/adaptationEngine';
import { EngagementState } from '@/types';

export const VoiceFeedback = {
  // Mode switch messages
  modeSwitch: {
    HINT: {
      text: "Let's try a different approach together.",
      tone: 'gentle' as const,
      priority: 'medium' as const,
    },
    QUIZ: {
      text: "How about a quick check? No pressure.",
      tone: 'encouraging' as const,
      priority: 'medium' as const,
    },
    GAME: {
      text: "Let's make this more interactive.",
      tone: 'encouraging' as const,
      priority: 'medium' as const,
    },
    TEXT: {
      text: "Great! You're back on track.",
      tone: 'celebratory' as const,
      priority: 'low' as const,
    },
  },

  // Engagement state messages
  engagementDrop: {
    distracted: {
      text: "I notice your attention wandering. That's okay. Let's refocus together.",
      tone: 'gentle' as const,
      priority: 'medium' as const,
    },
    struggling: {
      text: "This seems challenging. Let me help break it down.",
      tone: 'gentle' as const,
      priority: 'medium' as const,
    },
    bored: {
      text: "Let's try something more engaging.",
      tone: 'encouraging' as const,
      priority: 'medium' as const,
    },
  },

  // Recovery messages
  recovery: {
    quick: {
      text: "Nice! Your focus is back.",
      tone: 'celebratory' as const,
      priority: 'low' as const,
    },
    sustained: {
      text: "Excellent work. You're doing great.",
      tone: 'celebratory' as const,
      priority: 'low' as const,
    },
  },

  // Session milestones
  milestones: {
    fiveMinutes: {
      text: "Five minutes of focused learning. Keep it up.",
      tone: 'encouraging' as const,
      priority: 'low' as const,
    },
    tenMinutes: {
      text: "Ten minutes! You're building great momentum.",
      tone: 'celebratory' as const,
      priority: 'low' as const,
    },
  },

  // Gentle reminders
  reminders: {
    takeBreak: {
      text: "You've been working hard. Consider taking a short break.",
      tone: 'calm' as const,
      priority: 'low' as const,
    },
    breathe: {
      text: "Let's take a breath. You're doing fine.",
      tone: 'calm' as const,
      priority: 'medium' as const,
    },
  },
};

export function getVoiceMessageForMode(mode: LearningMode) {
  return VoiceFeedback.modeSwitch[mode];
}

export function getVoiceMessageForState(state: EngagementState) {
  if (state === 'engaged') return null;
  return VoiceFeedback.engagementDrop[state];
}

export function getRecoveryMessage(timeToRecover: number) {
  return timeToRecover < 30000 
    ? VoiceFeedback.recovery.quick 
    : VoiceFeedback.recovery.sustained;
}
