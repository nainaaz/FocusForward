'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { AdaptationDecision } from '@/lib/adaptationEngine';

interface AdaptationReasonProps {
  decision: AdaptationDecision | null;
}

export const AdaptationReason: React.FC<AdaptationReasonProps> = ({ decision }) => {
  if (!decision || !decision.reason) {
    return (
      <Card className="p-4">
        <div className="text-sm text-slate-400">
          Monitoring engagement patterns...
        </div>
      </Card>
    );
  }
  
  return (
    <Card className="p-4 border-l-4 border-cyan-500">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-cyan-400">Adaptation Reason</span>
          <span className="text-xs text-slate-400">
            Confidence: {decision.confidence}%
          </span>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {decision.reason}
        </p>
      </div>
    </Card>
  );
};
