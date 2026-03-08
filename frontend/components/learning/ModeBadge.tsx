'use client';

import React, { useState, useEffect } from 'react';
import { LearningMode } from '@/lib/adaptationEngine';

interface ModeBadgeProps {
  mode: LearningMode;
  className?: string;
}

export const ModeBadge: React.FC<ModeBadgeProps> = ({ mode, className = '' }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayMode, setDisplayMode] = useState(mode);
  
  useEffect(() => {
    if (mode !== displayMode) {
      setIsTransitioning(true);
      
      // Fade out
      setTimeout(() => {
        setDisplayMode(mode);
      }, 200);
      
      // Fade in
      setTimeout(() => {
        setIsTransitioning(false);
      }, 400);
    }
  }, [mode, displayMode]);
  
  const modeConfig = {
    TEXT: {
      label: 'Reading',
      color: 'from-cyan-500 to-blue-500',
      icon: '📖',
      glow: 'shadow-cyan-500/20',
    },
    HINT: {
      label: 'Guided',
      color: 'from-teal-500 to-emerald-500',
      icon: '💡',
      glow: 'shadow-teal-500/20',
    },
    QUIZ: {
      label: 'Quiz',
      color: 'from-amber-500 to-yellow-500',
      icon: '❓',
      glow: 'shadow-amber-500/20',
    },
    GAME: {
      label: 'Interactive',
      color: 'from-purple-500 to-pink-500',
      icon: '🎮',
      glow: 'shadow-purple-500/20',
    },
  };
  
  const config = modeConfig[displayMode];
  
  return (
    <div 
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r ${config.color} text-white font-medium text-sm shadow-lg ${config.glow} transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'} ${className}`}
    >
      <span className="text-lg">{config.icon}</span>
      <span>{config.label} Mode</span>
    </div>
  );
};
