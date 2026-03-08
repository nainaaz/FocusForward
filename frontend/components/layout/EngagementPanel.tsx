'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useEngagementStore } from '@/stores/engagementStore';
import { EngagementDemo } from '@/components/engagement/EngagementDemo';
import { ModeControl } from '@/components/engagement/ModeControl';
import { VoiceControl } from '@/components/engagement/VoiceControl';
import { LearningMode } from '@/lib/adaptationEngine';

interface EngagementPanelProps {
  currentMode?: LearningMode;
  onModeChange?: (mode: LearningMode) => void;
}

export const EngagementPanel: React.FC<EngagementPanelProps> = ({ currentMode, onModeChange }) => {
  const { score, state, focusTime, interactionCount } = useEngagementStore();
  
  const stateVariant = {
    engaged: 'success',
    distracted: 'warning',
    struggling: 'error',
    bored: 'info',
  }[state] as 'success' | 'warning' | 'error' | 'info';
  
  return (
    <div className="w-80 p-6 space-y-4 overflow-y-auto scrollbar-hide border-l border-white/10">
      <div>
        <h2 className="text-lg font-semibold mb-4">Engagement</h2>
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Status</span>
            <Badge variant={stateVariant}>{state}</Badge>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Focus Score</span>
              <span className="font-medium">{score}/100</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 smooth-transition"
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="glass p-3 rounded-lg">
              <div className="text-2xl font-bold">{Math.floor(focusTime / 60)}</div>
              <div className="text-xs text-slate-400">Minutes</div>
            </div>
            <div className="glass p-3 rounded-lg">
              <div className="text-2xl font-bold">{interactionCount}</div>
              <div className="text-xs text-slate-400">Interactions</div>
            </div>
          </div>
        </Card>
      </div>
      
      <VoiceControl />
      
      {currentMode && onModeChange && (
        <ModeControl currentMode={currentMode} onModeChange={onModeChange} />
      )}
      
      <EngagementDemo />
      
      <div>
        <h3 className="text-sm font-medium mb-3 text-slate-400">Activity Feed</h3>
        <div className="space-y-2">
          <Card className="p-3 text-sm text-slate-300">
            <div className="text-xs text-slate-500 mb-1">2 min ago</div>
            Started new section
          </Card>
          <Card className="p-3 text-sm text-slate-300">
            <div className="text-xs text-slate-500 mb-1">5 min ago</div>
            Completed quiz
          </Card>
        </div>
      </div>
    </div>
  );
};
