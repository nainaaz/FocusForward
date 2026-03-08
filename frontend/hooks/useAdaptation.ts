import { useEffect, useRef, useState } from 'react';
import { AdaptationEngine, LearningMode, AdaptationDecision } from '@/lib/adaptationEngine';
import { useEngagementStore } from '@/stores/engagementStore';
import { useInterventionStore } from '@/stores/interventionStore';
import { useVoiceFeedback } from '@/hooks/useVoiceFeedback';

interface UseAdaptationOptions {
  enabled?: boolean;
  voiceEnabled?: boolean;
  onModeSwitch?: (mode: LearningMode, reason: string) => void;
}

export const useAdaptation = (options: UseAdaptationOptions = {}) => {
  const { enabled = true, voiceEnabled = true, onModeSwitch } = options;
  const engineRef = useRef<AdaptationEngine | null>(null);
  const { score, state } = useEngagementStore();
  const { addToast } = useInterventionStore();
  const [currentMode, setCurrentMode] = useState<LearningMode>('TEXT');
  const [lastDecision, setLastDecision] = useState<AdaptationDecision | null>(null);
  const [isActive, setIsActive] = useState(false);
  const previousModeRef = useRef<LearningMode>('TEXT');
  
  const { handleModeSwitch: voiceModeSwitch, handleRecovery, markRecoveryStart } = useVoiceFeedback({
    enabled: voiceEnabled,
    onModeSwitch: true,
    onRecovery: true,
  });
  
  useEffect(() => {
    if (!enabled) return;
    
    engineRef.current = new AdaptationEngine({
      sustainedThreshold: 50,
      recoveryThreshold: 70,
      minSustainedDuration: 15000,
      cooldownPeriod: 30000,
    });
    
    setIsActive(true);
    
    return () => {
      setIsActive(false);
    };
  }, [enabled]);
  
  useEffect(() => {
    if (!engineRef.current || !isActive) return;
    
    engineRef.current.recordEngagement(score, state);
    
    // Track recovery start
    if (score < 50) {
      markRecoveryStart();
    }
    
    const evaluationInterval = setInterval(() => {
      if (!engineRef.current) return;
      
      const decision = engineRef.current.evaluate();
      setLastDecision(decision);
      
      if (decision.shouldSwitch) {
        const previousMode = previousModeRef.current;
        setCurrentMode(decision.targetMode);
        previousModeRef.current = decision.targetMode;
        
        const modeMessages: Record<LearningMode, string> = {
          TEXT: 'Returning to reading mode',
          HINT: 'Switching to guided hints',
          QUIZ: 'Let\'s try a quick quiz',
          GAME: 'Time for an interactive activity',
        };
        
        const message = `${modeMessages[decision.targetMode]}. ${decision.reason}`;
        
        addToast({
          message,
          type: decision.targetMode === 'TEXT' ? 'success' : 'info',
          duration: 5000,
        });
        
        // Voice feedback
        if (voiceEnabled) {
          if (decision.targetMode === 'TEXT') {
            handleRecovery();
          } else {
            voiceModeSwitch(decision.targetMode, previousMode);
          }
        }
        
        if (onModeSwitch) {
          onModeSwitch(decision.targetMode, decision.reason);
        }
      }
    }, 1000);
    
    return () => {
      clearInterval(evaluationInterval);
    };
  }, [score, state, isActive, voiceEnabled, onModeSwitch, addToast, voiceModeSwitch, handleRecovery, markRecoveryStart]);
  
  const forceMode = (mode: LearningMode) => {
    if (engineRef.current) {
      engineRef.current.setMode(mode);
      setCurrentMode(mode);
    }
  };
  
  const reset = () => {
    if (engineRef.current) {
      engineRef.current.reset();
      setCurrentMode('TEXT');
      setLastDecision(null);
    }
  };
  
  return {
    currentMode,
    lastDecision,
    isActive,
    forceMode,
    reset,
  };
};
