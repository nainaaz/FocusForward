import { EngagementSignals } from '@/types';
import { cameraService, CameraSignals } from './cameraService';

export class SignalTracker {
  private signals: EngagementSignals = {
    cursorMovement: 0,
    idleTime: 0,
    gazeConfidence: 100,
    headMovement: 0,
  };
  
  private cameraEnabled: boolean = false;
  private lastCameraSignals: CameraSignals | null = null;
  
  private lastMouseMove: number = Date.now();
  private lastActivity: number = Date.now();
  private mouseMoveCount: number = 0;
  private mouseResetInterval: NodeJS.Timeout | null = null;
  
  constructor() {
    this.startTracking();
  }
  
  private startTracking(): void {
    if (typeof window === 'undefined') return;
    
    // Track mouse movement
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('click', this.handleActivity);
    window.addEventListener('keydown', this.handleActivity);
    window.addEventListener('scroll', this.handleActivity);
    window.addEventListener('focus', this.handleFocus);
    window.addEventListener('blur', this.handleBlur);
    
    // Reset mouse movement counter every second
    this.mouseResetInterval = setInterval(() => {
      this.signals.cursorMovement = this.mouseMoveCount;
      this.mouseMoveCount = 0;
    }, 1000);
    
    // Update idle time continuously
    setInterval(() => {
      this.signals.idleTime = Date.now() - this.lastActivity;
    }, 100);
  }
  
  private handleMouseMove = (): void => {
    this.mouseMoveCount++;
    this.lastMouseMove = Date.now();
    this.handleActivity();
  };
  
  private handleActivity = (): void => {
    this.lastActivity = Date.now();
    this.signals.idleTime = 0;
  };
  
  private handleFocus = (): void => {
    this.signals.gazeConfidence = 100;
    this.handleActivity();
  };
  
  private handleBlur = (): void => {
    this.signals.gazeConfidence = 0;
  };
  
  getSignals(): EngagementSignals {
    return { ...this.signals };
  }
  
  updateGazeConfidence(confidence: number): void {
    this.signals.gazeConfidence = Math.max(0, Math.min(100, confidence));
  }
  
  updateHeadMovement(movement: number): void {
    this.signals.headMovement = Math.max(0, movement);
  }
  
  enableCamera(): void {
    this.cameraEnabled = true;
    cameraService.startTracking((signals) => {
      this.lastCameraSignals = signals;
      this.blendCameraSignals(signals);
    });
  }
  
  private blendCameraSignals(camera: CameraSignals): void {
    // Face missing → strong engagement drop
    if (!camera.facePresent) {
      this.signals.gazeConfidence = Math.min(this.signals.gazeConfidence, 20);
    } else {
      // Looking away → gradual drop
      if (camera.lookingAway) {
        this.signals.gazeConfidence = Math.max(40, camera.confidence * 0.6);
      } else {
        this.signals.gazeConfidence = Math.max(this.signals.gazeConfidence, camera.confidence);
      }
    }
    
    // Motion bursts → possible distraction (reduce head movement score)
    // Steady posture → increase head movement score
    if (camera.motion > 50) {
      this.signals.headMovement = Math.max(0, this.signals.headMovement - 5);
    } else if (camera.motion < 20 && camera.facePresent) {
      this.signals.headMovement = Math.min(50, this.signals.headMovement + 2);
    }
  }
  
  getCameraSignals(): CameraSignals | null {
    return this.lastCameraSignals;
  }
  
  isCameraEnabled(): boolean {
    return this.cameraEnabled;
  }
  
  simulateSignals(signals: Partial<EngagementSignals>): void {
    this.signals = { ...this.signals, ...signals };
  }
  
  destroy(): void {
    if (typeof window === 'undefined') return;
    
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('click', this.handleActivity);
    window.removeEventListener('keydown', this.handleActivity);
    window.removeEventListener('scroll', this.handleActivity);
    window.removeEventListener('focus', this.handleFocus);
    window.removeEventListener('blur', this.handleBlur);
    
    if (this.mouseResetInterval) {
      clearInterval(this.mouseResetInterval);
    }
    
    if (this.cameraEnabled) {
      cameraService.stop();
    }
  }
}
