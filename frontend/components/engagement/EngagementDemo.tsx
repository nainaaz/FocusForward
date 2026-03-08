'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useEngagement } from '@/hooks/useEngagement';

export const EngagementDemo: React.FC = () => {
  const { simulateSignals, updateGazeConfidence, updateHeadMovement } = useEngagement({ enabled: false });
  
  const simulateEngaged = () => {
    simulateSignals({
      cursorMovement: 50,
      idleTime: 0,
      gazeConfidence: 100,
      headMovement: 20,
    });
  };
  
  const simulateDistracted = () => {
    simulateSignals({
      cursorMovement: 10,
      idleTime: 15000,
      gazeConfidence: 30,
      headMovement: 5,
    });
  };
  
  const simulateBored = () => {
    simulateSignals({
      cursorMovement: 0,
      idleTime: 30000,
      gazeConfidence: 0,
      headMovement: 0,
    });
  };
  
  return (
    <Card className="mt-6">
      <h3 className="text-lg font-semibold mb-4">Engagement Simulator</h3>
      <div className="grid grid-cols-3 gap-3">
        <Button variant="secondary" size="sm" onClick={simulateEngaged}>
          Simulate Engaged
        </Button>
        <Button variant="secondary" size="sm" onClick={simulateDistracted}>
          Simulate Distracted
        </Button>
        <Button variant="secondary" size="sm" onClick={simulateBored}>
          Simulate Bored
        </Button>
      </div>
      
      <div className="mt-4 space-y-2">
        <div>
          <label className="text-xs text-slate-400 block mb-1">Gaze Confidence</label>
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="100"
            onChange={(e) => updateGazeConfidence(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">Head Movement</label>
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="20"
            onChange={(e) => updateHeadMovement(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    </Card>
  );
};
