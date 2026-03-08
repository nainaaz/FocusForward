'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';

interface SignalVisualizerProps {
  cursorMovement: number;
  idleTime: number;
  gazeConfidence: number;
  headMovement: number;
}

export const SignalVisualizer: React.FC<SignalVisualizerProps> = ({
  cursorMovement,
  idleTime,
  gazeConfidence,
  headMovement,
}) => {
  const [signals, setSignals] = useState({
    cursor: 0,
    idle: 0,
    gaze: 100,
    head: 0,
  });

  useEffect(() => {
    setSignals({
      cursor: cursorMovement,
      idle: idleTime,
      gaze: gazeConfidence,
      head: headMovement,
    });
  }, [cursorMovement, idleTime, gazeConfidence, headMovement]);

  const getBarColor = (value: number, max: number) => {
    const percentage = (value / max) * 100;
    if (percentage > 70) return 'bg-emerald-500';
    if (percentage > 40) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <Card className="space-y-3">
      <h4 className="text-sm font-medium text-slate-300">Live Signals</h4>
      
      <div className="space-y-2">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400">Cursor</span>
            <span className="text-slate-300">{signals.cursor}/50</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full smooth-transition ${getBarColor(signals.cursor, 50)}`}
              style={{ width: `${Math.min(100, (signals.cursor / 50) * 100)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400">Idle</span>
            <span className="text-slate-300">{Math.floor(signals.idle / 1000)}s</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full smooth-transition ${signals.idle > 15000 ? 'bg-red-500' : signals.idle > 5000 ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: `${Math.min(100, (signals.idle / 30000) * 100)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400">Gaze</span>
            <span className="text-slate-300">{signals.gaze}%</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full smooth-transition ${getBarColor(signals.gaze, 100)}`}
              style={{ width: `${signals.gaze}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400">Head</span>
            <span className="text-slate-300">{signals.head}/50</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full smooth-transition ${getBarColor(signals.head, 50)}`}
              style={{ width: `${Math.min(100, (signals.head / 50) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
};
