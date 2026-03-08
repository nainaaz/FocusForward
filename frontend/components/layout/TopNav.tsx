'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useSessionStore } from '@/stores/sessionStore';

export const TopNav: React.FC = () => {
  const { isActive, progress } = useSessionStore();
  
  return (
    <nav className="glass border-b border-white/10 px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-4">
          <Link href="/">
            <h1 className="text-2xl font-bold gradient-text cursor-pointer hover:opacity-80 transition-opacity">Focus Forward</h1>
          </Link>
          {isActive && <Badge variant="success">Active Session</Badge>}
        </div>
        
        <div className="flex items-center gap-6">
          {isActive && (
            <div className="text-sm text-slate-400">
              Progress: <span className="text-slate-200 font-medium">{progress}%</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
