'use client';

import React, { useEffect } from 'react';
import { MainContent } from '@/components/layout/MainContent';
import { EngagementPanel } from '@/components/layout/EngagementPanel';
import { ModeBadge } from '@/components/learning/ModeBadge';
import { ModeContent } from '@/components/learning/ModeContent';
import { AdaptationReason } from '@/components/engagement/AdaptationReason';
import { useSessionStore } from '@/stores/sessionStore';
import { useInterventionStore } from '@/stores/interventionStore';
import { useEngagement } from '@/hooks/useEngagement';
import { useAdaptation } from '@/hooks/useAdaptation';
import { useSessionAnalyticsStore } from '@/stores/sessionAnalyticsStore';
import { useEngagementStore } from '@/stores/engagementStore';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { cameraService } from '@/lib/cameraService';

export default function SessionPage() {
  const { setSession, setContent } = useSessionStore();
  const { addToast } = useInterventionStore();
  const { score, state } = useEngagementStore();
  const { recordEngagement, recordModeSwitch } = useSessionAnalyticsStore();
  const router = useRouter();
  
  const { enableCamera } = useEngagement({ enabled: true });
  
  const { currentMode, lastDecision, forceMode } = useAdaptation({
    enabled: true,
    voiceEnabled: true,
    onModeSwitch: (mode) => {
      recordModeSwitch(mode);
    },
  });
  
  useEffect(() => {
    const sessionId = 'session-' + Date.now();
    const startTime = Date.now();
    
    setSession({
      sessionId,
      userId: 'user-demo',
      contentId: 'content-1',
      progress: 15,
      startTime,
      isActive: true,
    });
    
    setContent({
      id: 'content-1',
      type: 'text',
      title: 'Introduction to Focus Techniques',
      content: 'Learning to maintain focus is a skill that can be developed through practice and awareness. When you notice your attention wandering, gently bring it back to the present moment without judgment. This creates a positive feedback loop that strengthens your ability to concentrate over time.',
      difficulty: 2,
    });
    
    // Enable camera if it was initialized in setup
    if (cameraService.getStream()) {
      enableCamera();
    }
    
    setTimeout(() => {
      addToast({
        message: 'Session started! Your engagement is being monitored.',
        type: 'success',
        duration: 3000,
      });
    }, 1000);
  }, []); // Empty deps to run only once
  
  useEffect(() => {
    const interval = setInterval(() => {
      recordEngagement(score, state, currentMode);
    }, 1000);
    
    return () => clearInterval(interval);
  }, [score, state, currentMode, recordEngagement]);
  
  const handleEndSession = () => {
    router.push('/summary');
  };
  
  return (
    <div className="flex-1 flex overflow-hidden">
      <MainContent>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <ModeBadge mode={currentMode} />
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
                Analyzing...
              </div>
              <Button variant="secondary" size="sm" onClick={handleEndSession}>
                End Session
              </Button>
            </div>
          </div>
          
          <ModeContent 
            mode={currentMode}
            content={{
              title: 'Introduction to Focus Techniques',
              text: 'Learning to maintain focus is a skill that can be developed through practice and awareness. When you notice your attention wandering, gently bring it back to the present moment without judgment.',
            }}
          />
          
          <AdaptationReason decision={lastDecision} />
        </div>
      </MainContent>
      <EngagementPanel currentMode={currentMode} onModeChange={forceMode} />
    </div>
  );
}
