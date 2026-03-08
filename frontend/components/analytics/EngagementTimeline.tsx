'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';

interface EngagementTimelineProps {
  data: Array<{ timestamp: number; score: number }>;
}

export const EngagementTimeline: React.FC<EngagementTimelineProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <Card className="p-6">
        <p className="text-slate-400 text-center">No engagement data recorded</p>
      </Card>
    );
  }

  const maxScore = 100;
  const minScore = 0;
  const height = 200;
  const width = 600;
  const padding = 40;

  const startTime = data[0].timestamp;
  const endTime = data[data.length - 1].timestamp;
  const timeRange = endTime - startTime;

  const points = data.map((point) => {
    const x = padding + ((point.timestamp - startTime) / timeRange) * (width - padding * 2);
    const y = height - padding - ((point.score - minScore) / (maxScore - minScore)) * (height - padding * 2);
    return { x, y, score: point.score };
  });

  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaData = `${pathData} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`;

  const getScoreColor = (score: number) => {
    if (score >= 70) return '#06b6d4';
    if (score >= 50) return '#14b8a6';
    if (score >= 30) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4 text-slate-200">Engagement Timeline</h3>
      <svg width={width} height={height} className="w-full">
        {[0, 25, 50, 75, 100].map((value) => {
          const y = height - padding - ((value - minScore) / (maxScore - minScore)) * (height - padding * 2);
          return (
            <g key={value}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x={padding - 10} y={y + 4} fill="#94a3b8" fontSize="12" textAnchor="end">
                {value}
              </text>
            </g>
          );
        })}
        <path d={areaData} fill="url(#gradient)" opacity="0.3" />
        <path d={pathData} fill="none" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((point, index) => (
          <circle key={index} cx={point.x} cy={point.y} r="4" fill={getScoreColor(point.score)} />
        ))}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#94a3b8" strokeWidth="2" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#94a3b8" strokeWidth="2" />
        <text x={width / 2} y={height - 10} fill="#94a3b8" fontSize="12" textAnchor="middle">Time</text>
        <text x={15} y={height / 2} fill="#94a3b8" fontSize="12" textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`}>Engagement</text>
      </svg>
    </Card>
  );
};
