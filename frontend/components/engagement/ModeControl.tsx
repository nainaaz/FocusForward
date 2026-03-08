'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LearningMode } from '@/lib/adaptationEngine';

interface ModeControlProps {
  currentMode: LearningMode;
  onModeChange: (mode: LearningMode) => void;
}

export const ModeControl: React.FC<ModeControlProps> = ({ currentMode, onModeChange }) => {
  const modes: { mode: LearningMode; label: string; icon: string }[] = [
    { mode: 'TEXT', label: 'Text', icon: '📖' },
    { mode: 'HINT', label: 'Hint', icon: '💡' },
    { mode: 'QUIZ', label: 'Quiz', icon: '❓' },
    { mode: 'GAME', label: 'Game', icon: '🎮' },
  ];
  
  return (
    <Card>
      <h4 className="text-sm font-medium text-slate-300 mb-3">Manual Mode Control</h4>
      <div className="grid grid-cols-2 gap-2">
        {modes.map(({ mode, label, icon }) => (
          <Button
            key={mode}
            variant={currentMode === mode ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => onModeChange(mode)}
            className="text-left justify-start"
          >
            <span className="mr-2">{icon}</span>
            {label}
          </Button>
        ))}
      </div>
      <p className="text-xs text-slate-400 mt-3">
        Override automatic mode switching for testing
      </p>
    </Card>
  );
};
