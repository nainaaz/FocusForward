'use client';

import { useEffect } from 'react';
import AIServiceFactory from '@/services/aiServiceFactory';

export function AIServiceProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    AIServiceFactory.initialize({ provider: 'mock' });
  }, []);

  return <>{children}</>;
}
