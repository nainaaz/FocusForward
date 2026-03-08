'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { EngagementTimeline } from '@/components/analytics/EngagementTimeline';
import { ModeEffectiveness } from '@/components/analytics/ModeEffectiveness';
import { useSessionAnalyticsStore } from '@/stores/sessionAnalyticsStore';
import { useSessionStore } from '@/stores/sessionStore';

export default function SummaryPage() {
  const {
    engagementHistory,
    modeStats,
    sessionDuration,
    averageEngagement,
    peakEngagement,
    totalModeSwitch,
    calculateSummary,
  } = useSessionAnalyticsStore();

  const { endSession } = useSessionStore();

  useEffect(() => {
    calculateSummary();
    endSession();
  }, []); // Empty deps - only run once on mount

  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  const getEncouragementMessage = (avgEngagement: number) => {
    if (avgEngagement >= 80) return "Outstanding focus! You're building excellent learning habits.";
    if (avgEngagement >= 70) return "Great work! Your engagement was strong throughout the session.";
    if (avgEngagement >= 60) return "Good effort! You maintained solid focus during your learning.";
    if (avgEngagement >= 50) return "You're making progress! Each session builds your focus skills.";
    return "Every session is a step forward. You're developing your learning abilities.";
  };

  const getEngagementLevel = (score: number) => {
    if (score >= 80) return { label: 'Excellent', color: 'text-cyan-400' };
    if (score >= 70) return { label: 'Strong', color: 'text-teal-400' };
    if (score >= 60) return { label: 'Good', color: 'text-emerald-400' };
    if (score >= 50) return { label: 'Moderate', color: 'text-amber-400' };
    return { label: 'Developing', color: 'text-slate-400' };
  };

  const engagementLevel = getEngagementLevel(averageEngagement);

  return (
    <div className="flex-1 overflow-y-auto scrollbar-hide p-8">
      <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4 animate-gentle-scale">🎯</div>
          <h1 className="text-4xl font-bold gradient-text">Session Complete!</h1>
          <p className="text-xl text-slate-300">{getEncouragementMessage(averageEngagement)}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6 text-center">
            <div className="text-sm text-slate-400 mb-2">Average Engagement</div>
            <div className={`text-4xl font-bold ${engagementLevel.color} mb-1`}>{averageEngagement}</div>
            <div className="text-xs text-slate-500">{engagementLevel.label}</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-sm text-slate-400 mb-2">Session Duration</div>
            <div className="text-4xl font-bold text-slate-200 mb-1">{formatDuration(sessionDuration)}</div>
            <div className="text-xs text-slate-500">Total time</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-sm text-slate-400 mb-2">Peak Engagement</div>
            <div className="text-4xl font-bold text-cyan-400 mb-1">{peakEngagement}</div>
            <div className="text-xs text-slate-500">Highest score</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-sm text-slate-400 mb-2">Adaptations</div>
            <div className="text-4xl font-bold text-teal-400 mb-1">{totalModeSwitch}</div>
            <div className="text-xs text-slate-500">Mode switches</div>
          </Card>
        </div>

        <EngagementTimeline data={engagementHistory.map((d) => ({ timestamp: d.timestamp, score: d.score }))} />
        <ModeEffectiveness modeStats={modeStats} totalDuration={sessionDuration} />

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Module Progress</h3>
          <div className="flex items-center gap-3">
            <div className="text-5xl">✓</div>
            <div>
              <div className="text-xl font-medium text-slate-200">Introduction to Focus Techniques</div>
              <div className="text-sm text-slate-400">Completed successfully</div>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border-cyan-500/30">
          <h3 className="text-lg font-semibold mb-3 text-cyan-400">💡 Insights</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            {averageEngagement >= 70 && <li>• Your focus was consistently strong. Keep up this excellent momentum!</li>}
            {peakEngagement >= 90 && <li>• You achieved peak engagement of {peakEngagement}. You're capable of deep focus!</li>}
            {totalModeSwitch > 0 && <li>• The system adapted {totalModeSwitch} times to support your learning journey.</li>}
            <li>• Each session builds your ability to maintain focus. You're developing valuable skills.</li>
          </ul>
        </Card>

        <div className="flex gap-4 justify-center pb-8">
          <Link href="/setup">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-teal-500">Start New Session</Button>
          </Link>
          <Link href="/">
            <Button variant="secondary" size="lg">Return Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
