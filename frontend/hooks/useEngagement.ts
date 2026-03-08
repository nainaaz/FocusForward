import { useEffect, useRef, useState } from 'react';
import { EngagementEngine } from '@/lib/engagementEngine';
import { SignalTracker } from '@/lib/signalTracker';
import { useEngagementStore } from '@/stores/engagementStore';
import { EngagementState } from '@/types';

interface UseEngagementOptions {
  enabled?: boolean;
  onAdaptationNeeded?: (state: EngagementState, score: number) => void;
}

export const useEngagement = (options: UseEngagementOptions = {}) => {
  const { enabled = true, onAdaptationNeeded } = options;
  const engineRef = useRef<EngagementEngine | null>(null);
  const trackerRef = useRef<SignalTracker | null>(null);
  const { updateMetrics, incrementFocusTime } = useEngagementStore();
  const [isActive, setIsActive] = useState(false);
  
  useEffect(() => {
    if (!enabled) return;
    
    engineRef.current = new EngagementEngine({
      updateInterval: 1000,
      smoothingWindow: 5,
      cooldownPeriod: 10000,
    });
    
    trackerRef.current = new SignalTracker();
    
    engineRef.current.start((result) => {
      const { score, state, canAdapt } = result;
      
      updateMetrics({
        score,
        state,
        lastActivity: Date.now(),
      });
      
      // Increment focus time every second
      incrementFocusTime();
      
      if (canAdapt && score < 50 && onAdaptationNeeded) {
        onAdaptationNeeded(state, score);
        engineRef.current?.markAdaptationTriggered();
      }
    });
    
    setIsActive(true);
    
    const signalInterval = setInterval(() => {
      if (trackerRef.current && engineRef.current) {
        const signals = trackerRef.current.getSignals();
        engineRef.current.updateSignals(signals);
      }
    }, 1000);
    
    return () => {
      engineRef.current?.stop();
      trackerRef.current?.destroy();
      clearInterval(signalInterval);
      setIsActive(false);
    };
  }, [enabled, onAdaptationNeeded, updateMetrics, incrementFocusTime]);
  
  const simulateSignals = (signals: Parameters<SignalTracker['simulateSignals']>[0]) => {
    trackerRef.current?.simulateSignals(signals);
  };
  
  const updateGazeConfidence = (confidence: number) => {
    trackerRef.current?.updateGazeConfidence(confidence);
  };
  
  const updateHeadMovement = (movement: number) => {
    trackerRef.current?.updateHeadMovement(movement);
  };
  
  const enableCamera = () => {
    trackerRef.current?.enableCamera();
  };
  
  const getCameraSignals = () => {
    return trackerRef.current?.getCameraSignals() || null;
  };
  
  const isCameraEnabled = () => {
    return trackerRef.current?.isCameraEnabled() || false;
  };
  
  const reset = () => {
    engineRef.current?.reset();
  };
  
  return {
    isActive,
    simulateSignals,
    updateGazeConfidence,
    updateHeadMovement,
    enableCamera,
    getCameraSignals,
    isCameraEnabled,
    reset,
  };
};
