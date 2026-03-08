import { useEffect, useRef } from 'react';
import { voiceService } from '@/services/voiceService';
import { getVoiceMessageForMode, getRecoveryMessage } from '@/services/voiceFeedback';
import { LearningMode } from '@/lib/adaptationEngine';

interface UseVoiceFeedbackOptions {
  enabled?: boolean;
  onModeSwitch?: boolean;
  onRecovery?: boolean;
}

export const useVoiceFeedback = (options: UseVoiceFeedbackOptions = {}) => {
  const { 
    enabled = true, 
    onModeSwitch = true, 
    onRecovery = true 
  } = options;
  
  const lastModeRef = useRef<LearningMode | null>(null);
  const recoveryStartRef = useRef<number | null>(null);

  useEffect(() => {
    voiceService.setEnabled(enabled);
  }, [enabled]);

  const handleModeSwitch = (mode: LearningMode, previousMode: LearningMode | null) => {
    if (!enabled || !onModeSwitch) return;
    if (mode === previousMode) return;

    const message = getVoiceMessageForMode(mode);
    if (message) {
      voiceService.speak(message);
    }

    lastModeRef.current = mode;
  };

  const handleRecovery = () => {
    if (!enabled || !onRecovery) return;

    const now = Date.now();
    const timeToRecover = recoveryStartRef.current 
      ? now - recoveryStartRef.current 
      : 0;

    const message = getRecoveryMessage(timeToRecover);
    voiceService.speak(message);

    recoveryStartRef.current = null;
  };

  const markRecoveryStart = () => {
    if (!recoveryStartRef.current) {
      recoveryStartRef.current = Date.now();
    }
  };

  const speak = (text: string, tone: 'calm' | 'encouraging' | 'gentle' | 'celebratory' = 'calm') => {
    if (!enabled) return;
    voiceService.speak({ text, tone, priority: 'medium' });
  };

  const stop = () => {
    voiceService.stop();
  };

  const setVolume = (volume: number) => {
    voiceService.setVolume(volume);
  };

  return {
    handleModeSwitch,
    handleRecovery,
    markRecoveryStart,
    speak,
    stop,
    setVolume,
    isPlaying: voiceService.isCurrentlyPlaying(),
  };
};
