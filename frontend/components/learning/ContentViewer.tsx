'use client';

import React from 'react';
import { useSessionStore } from '@/stores/sessionStore';

export const ContentViewer: React.FC = () => {
  const { currentContent } = useSessionStore();
  
  if (!currentContent) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        No content loaded
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">{currentContent.title}</h2>
        <div className="text-sm text-slate-400">Difficulty: {currentContent.difficulty}/5</div>
      </div>
      
      <div className="prose prose-invert max-w-none">
        <p className="text-slate-300 leading-relaxed">{currentContent.content}</p>
      </div>
    </div>
  );
};
