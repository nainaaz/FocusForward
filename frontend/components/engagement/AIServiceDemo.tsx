'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAIService } from '@/hooks/useAIService';

export const AIServiceDemo: React.FC = () => {
  const { generateHint, generateQuiz, generateEncouragement, isLoading } = useAIService();
  const [result, setResult] = useState<string>('');

  const testHint = async () => {
    const response = await generateHint({
      content: 'Focus techniques and attention management',
      difficulty: 2,
      userContext: { engagementState: 'struggling' },
    });
    if (response) {
      setResult(JSON.stringify(response, null, 2));
    }
  };

  const testQuiz = async () => {
    const response = await generateQuiz({
      content: 'Focus techniques',
      difficulty: 2,
      questionCount: 2,
    });
    if (response) {
      setResult(JSON.stringify(response, null, 2));
    }
  };

  const testEncouragement = async () => {
    const response = await generateEncouragement({
      context: {
        engagementScore: 45,
        currentMode: 'HINT',
        timeInSession: 300,
      },
    });
    if (response) {
      setResult(JSON.stringify(response, null, 2));
    }
  };

  return (
    <Card>
      <h4 className="text-sm font-medium text-slate-300 mb-3">AI Service Test</h4>
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <Button variant="secondary" size="sm" onClick={testHint} disabled={isLoading}>
            Test Hint
          </Button>
          <Button variant="secondary" size="sm" onClick={testQuiz} disabled={isLoading}>
            Test Quiz
          </Button>
          <Button variant="secondary" size="sm" onClick={testEncouragement} disabled={isLoading}>
            Test Encourage
          </Button>
        </div>
        {isLoading && (
          <div className="text-xs text-cyan-400 animate-pulse">Generating...</div>
        )}
        {result && (
          <pre className="text-xs text-slate-400 bg-black/20 p-3 rounded overflow-auto max-h-60">
            {result}
          </pre>
        )}
      </div>
    </Card>
  );
};
