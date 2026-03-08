'use client';

import React, { useState, useEffect } from 'react';
import { LearningMode } from '@/lib/adaptationEngine';
import { Button } from '@/components/ui/Button';

interface ModeContentProps {
  mode: LearningMode;
  content: {
    title: string;
    text: string;
  };
}

export const ModeContent: React.FC<ModeContentProps> = ({ mode, content }) => {
  const [currentMode, setCurrentMode] = useState(mode);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  useEffect(() => {
    if (mode !== currentMode) {
      setIsTransitioning(true);
      
      // Fade out current content
      setTimeout(() => {
        setCurrentMode(mode);
      }, 300);
      
      // Fade in new content
      setTimeout(() => {
        setIsTransitioning(false);
      }, 350);
    }
  }, [mode, currentMode]);
  
  const renderContent = () => {
    switch (currentMode) {
      case 'TEXT':
        return <TextMode content={content} />;
      case 'HINT':
        return <HintMode content={content} />;
      case 'QUIZ':
        return <QuizMode content={content} />;
      case 'GAME':
        return <GameMode content={content} />;
      default:
        return <TextMode content={content} />;
    }
  };
  
  return (
    <div 
      className={`transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
    >
      {renderContent()}
    </div>
  );
};

const TextMode: React.FC<{ content: { title: string; text: string } }> = ({ content }) => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold text-slate-100">{content.title}</h2>
    <div className="prose prose-invert max-w-none">
      <p className="text-slate-300 leading-relaxed text-lg">{content.text}</p>
    </div>
  </div>
);

const HintMode: React.FC<{ content: { title: string; text: string } }> = ({ content }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-3">
      <span className="text-3xl animate-gentle-scale">💡</span>
      <h2 className="text-2xl font-bold text-teal-400">Let's break this down together</h2>
    </div>
    <div className="glass p-6 rounded-xl border-l-4 border-teal-500 calm-glow">
      <h3 className="text-xl font-semibold mb-3 text-slate-100">{content.title}</h3>
      <p className="text-slate-300 leading-relaxed">{content.text}</p>
    </div>
    <div className="glass p-4 rounded-xl bg-teal-500/5">
      <p className="text-sm text-slate-400 italic">
        💭 Think about: How does this connect to what you already know?
      </p>
    </div>
  </div>
);

const QuizMode: React.FC<{ content: { title: string; text: string } }> = ({ content }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-3">
      <span className="text-3xl animate-gentle-scale">❓</span>
      <h2 className="text-2xl font-bold text-amber-400">Quick check — no pressure</h2>
    </div>
    <div className="glass p-6 rounded-xl calm-glow">
      <p className="text-lg font-medium mb-4 text-slate-100">{content.title}</p>
      <div className="space-y-3">
        <Button variant="secondary" className="w-full text-left justify-start hover:border-cyan-500/50">
          A) Option one
        </Button>
        <Button variant="secondary" className="w-full text-left justify-start hover:border-cyan-500/50">
          B) Option two
        </Button>
        <Button variant="secondary" className="w-full text-left justify-start hover:border-cyan-500/50">
          C) Option three
        </Button>
      </div>
    </div>
    <p className="text-sm text-slate-400 text-center">
      Take your time. We're learning together.
    </p>
  </div>
);

const GameMode: React.FC<{ content: { title: string; text: string } }> = ({ content }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-3">
      <span className="text-3xl animate-gentle-scale">🎮</span>
      <h2 className="text-2xl font-bold text-purple-400">Let's make this interactive</h2>
    </div>
    <div className="glass p-8 rounded-xl text-center calm-glow">
      <div className="text-6xl mb-4 animate-soft-pulse">🎯</div>
      <h3 className="text-xl font-semibold mb-3 text-slate-100">{content.title}</h3>
      <p className="text-slate-300 mb-6">{content.text}</p>
      <div className="flex gap-3 justify-center">
        <Button variant="primary" size="lg" className="bg-gradient-to-r from-cyan-500 to-teal-500">
          Start Activity
        </Button>
        <Button variant="ghost" size="lg">
          Skip for now
        </Button>
      </div>
    </div>
  </div>
);
