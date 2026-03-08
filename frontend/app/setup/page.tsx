'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cameraService, CameraSignals } from '@/lib/cameraService';

export default function CameraSetupPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [signals, setSignals] = useState<CameraSignals | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleEnableCamera = async () => {
    try {
      setError(null);
      const stream = await cameraService.initialize();
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      cameraService.startTracking((signals) => setSignals(signals));
      setCameraEnabled(true);
    } catch (err) {
      setError('Camera access denied. Please allow camera access to continue.');
      console.error(err);
    }
  };

  const handleDisableCamera = () => {
    cameraService.stop();
    setCameraEnabled(false);
    setSignals(null);
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const handleStartSession = () => {
    router.push('/session');
  };

  useEffect(() => {
    return () => {
      cameraService.stop();
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold gradient-text">Camera Setup</h1>
          <p className="text-slate-400">Enable camera for enhanced attention tracking</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-slate-200">🔒 Privacy First</h2>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Only attention signals analyzed (face presence, motion)</span>
              </div>
              <div className="flex gap-2">
                <span className="text-cyan-400">✓</span>
                <span>No video frames stored or transmitted</span>
              </div>
              <div className="flex gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Processing happens locally in your browser</span>
              </div>
              <div className="flex gap-2">
                <span className="text-cyan-400">✓</span>
                <span>You can disable camera anytime</span>
              </div>
            </div>

            <div className="pt-4 space-y-3">
              {!cameraEnabled ? (
                <Button onClick={handleEnableCamera} className="w-full">
                  Enable Camera to Start
                </Button>
              ) : (
                <>
                  <Button onClick={handleDisableCamera} variant="secondary" className="w-full">
                    Disable Camera
                  </Button>
                  <Button onClick={handleStartSession} variant="primary" className="w-full">
                    Start Session
                  </Button>
                </>
              )}
            </div>

            {error && (
              <div className="text-sm text-amber-400 bg-amber-500/10 p-3 rounded-lg border border-amber-500/30">
                {error}
              </div>
            )}
          </Card>

          <Card className="p-6 space-y-4">
            <h2 className="text-xl font-semibold text-slate-200">📹 Camera Preview</h2>
            <div className="aspect-video bg-slate-900/50 rounded-lg overflow-hidden relative">
              {cameraEnabled ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover mirror"
                  />
                  {signals && (
                    <div className="absolute top-3 left-3 right-3 space-y-2">
                      <div className={`glass px-3 py-2 rounded-lg text-sm ${signals.facePresent ? 'border border-cyan-500/50' : ''}`}>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">Face Detected</span>
                          <span className={signals.facePresent ? 'text-cyan-400' : 'text-slate-500'}>
                            {signals.facePresent ? '✓' : '✗'}
                          </span>
                        </div>
                      </div>
                      <div className="glass px-3 py-2 rounded-lg text-sm">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-slate-300">Confidence</span>
                          <span className="text-cyan-400">{signals.confidence}%</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 transition-all duration-300"
                            style={{ width: `${signals.confidence}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500">
                  <div className="text-center space-y-2">
                    <div className="text-6xl">📷</div>
                    <div className="text-sm">Enable camera to start</div>
                  </div>
                </div>
              )}
            </div>

            {signals && (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="glass p-3 rounded-lg">
                  <div className="text-slate-400 mb-1">Motion</div>
                  <div className="text-slate-200 font-medium">{Math.round(signals.motion)}/100</div>
                </div>
                <div className="glass p-3 rounded-lg">
                  <div className="text-slate-400 mb-1">Looking Away</div>
                  <div className="text-slate-200 font-medium">{signals.lookingAway ? 'Yes' : 'No'}</div>
                </div>
              </div>
            )}
          </Card>
        </div>

        <Card className="p-4 bg-cyan-500/5 border-cyan-500/30">
          <div className="flex gap-3 text-sm text-slate-300">
            <span className="text-cyan-400">💡</span>
            <span>
              Camera is required for this demo. Enable camera access to experience real-time attention tracking.
            </span>
          </div>
        </Card>
      </div>

      <style jsx>{`
        .mirror {
          transform: scaleX(-1);
        }
      `}</style>
    </div>
  );
}
