'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { LearningMode } from '@/lib/adaptationEngine';

interface ModeStats {
  mode: LearningMode;
  timeSpent: number;
  avgEngagement: number;
  switchCount: number;
}

interface ModeEffectivenessProps {
  modeStats: Record<LearningMode, ModeStats>;
  totalDuration: number;
}

export const ModeEffectiveness: React.FC<ModeEffectivenessProps> = ({ modeStats, totalDuration }) => {
  const modes = Object.values(modeStats).filter((m) => m.timeSpent > 0);

  if (modes.length === 0) {
    return (
      <Card className="p-6">
        <p className="text-slate-400 text-center">No mode data recorded</p>
      </Card>
    );
  }

  const mostEffective = modes.reduce((best, current) =>
    current.avgEngagement > best.avgEngagement ? current : best
  );

  const modeConfig = {
    TEXT: { label: 'Reading', icon: '📖', color: 'from-cyan-500 to-blue-500' },
    HINT: { label: 'Guided', icon: '💡', color: 'from-teal-500 to-emerald-500' },
    QUIZ: { label: 'Quiz', icon: '❓', color: 'from-amber-500 to-yellow-500' },
    GAME: { label: 'Interactive', icon: '🎮', color: 'from-purple-500 to-pink-500' },
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4 text-slate-200">Learning Mode Effectiveness</h3>
      <div className="space-y-4">
        {modes.sort((a, b) => b.avgEngagement - a.avgEngagement).map((mode) => {
          const config = modeConfig[mode.mode];
          const percentage = (mode.timeSpent / totalDuration) * 100;
          const isMostEffective = mode.mode === mostEffective.mode;

          return (
            <div key={mode.mode} className={`glass p-4 rounded-xl ${isMostEffective ? 'border-2 border-cyan-500 calm-glow' : ''}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{config.icon}</span>
                  <span className="font-medium text-slate-200">{config.label}</span>
                  {isMostEffective && (
                    <span className="text-xs px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      Most Effective
                    </span>
                  )}
                </div>
                <span className="text-sm text-slate-400">{formatTime(mode.timeSpent)}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Avg Engagement</span>
                  <span className="text-slate-300 font-medium">{mode.avgEngagement}/100</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${config.color} transition-all duration-500`} style={{ width: `${mode.avgEngagement}%` }} />
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>{percentage.toFixed(1)}% of session</span>
                  <span>{mode.switchCount} switches</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
