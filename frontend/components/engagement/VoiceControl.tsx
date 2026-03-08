'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { voiceService } from '@/services/voiceService';

export const VoiceControl: React.FC = () => {
  const [enabled, setEnabled] = useState(true);
  const [volume, setVolume] = useState(70);

  const toggleVoice = () => {
    const newEnabled = !enabled;
    setEnabled(newEnabled);
    voiceService.setEnabled(newEnabled);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    voiceService.setVolume(newVolume / 100);
  };

  const testVoice = () => {
    voiceService.speak({
      text: "Voice feedback is working. I'm here to support your learning.",
      tone: 'calm',
      priority: 'high',
    });
  };

  return (
    <Card>
      <h4 className="text-sm font-medium text-slate-300 mb-3">Voice Feedback</h4>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">Voice Guidance</span>
          <button
            onClick={toggleVoice}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              enabled ? 'bg-cyan-500' : 'bg-slate-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {enabled && (
          <>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Volume</span>
                <span className="text-slate-300">{volume}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-1 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={testVoice}
              className="w-full text-xs"
            >
              🔊 Test Voice
            </Button>
          </>
        )}

        <p className="text-xs text-slate-500 italic">
          {enabled 
            ? "Voice guidance will provide gentle prompts during your session"
            : "Voice guidance is disabled"}
        </p>
      </div>
    </Card>
  );
};
