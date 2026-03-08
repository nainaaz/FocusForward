'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';

interface MainContentProps {
  children: React.ReactNode;
}

export const MainContent: React.FC<MainContentProps> = ({ children }) => {
  return (
    <div className="flex-1 p-6 overflow-y-auto scrollbar-hide">
      <Card className="min-h-full">
        {children}
      </Card>
    </div>
  );
};
