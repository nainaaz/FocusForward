// Lightweight camera sensing service
// Extracts attention signals without storing frames

export interface CameraSignals {
  facePresent: boolean;
  motion: number; // 0-100
  lookingAway: boolean;
  confidence: number; // 0-100
}

class CameraService {
  private stream: MediaStream | null = null;
  private video: HTMLVideoElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private intervalId: number | null = null;
  private lastFrame: ImageData | null = null;
  private callback: ((signals: CameraSignals) => void) | null = null;

  async initialize(): Promise<MediaStream> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, facingMode: 'user' },
        audio: false,
      });

      this.video = document.createElement('video');
      this.video.srcObject = this.stream;
      this.video.autoplay = true;
      this.video.playsInline = true;

      this.canvas = document.createElement('canvas');
      this.canvas.width = 320;
      this.canvas.height = 240;
      this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });

      await this.video.play();
      return this.stream;
    } catch (error) {
      console.error('Camera initialization failed:', error);
      throw error;
    }
  }

  startTracking(callback: (signals: CameraSignals) => void) {
    this.callback = callback;
    this.intervalId = window.setInterval(() => {
      this.processFrame();
    }, 500);
  }

  private processFrame() {
    if (!this.video || !this.canvas || !this.ctx || !this.callback) return;

    this.ctx.drawImage(this.video, 0, 0, 320, 240);
    const frame = this.ctx.getImageData(0, 0, 320, 240);

    const signals = this.extractSignals(frame);
    this.callback(signals);
    this.lastFrame = frame;
  }

  private extractSignals(frame: ImageData): CameraSignals {
    const brightness = this.calculateBrightness(frame);
    const motion = this.lastFrame ? this.calculateMotion(frame, this.lastFrame) : 0;
    const centerBrightness = this.calculateCenterBrightness(frame);

    // Simple heuristics (no ML needed for hackathon)
    const facePresent = brightness > 30 && centerBrightness > 40;
    const lookingAway = facePresent && centerBrightness < 50;
    const confidence = facePresent ? Math.min(100, brightness + centerBrightness / 2) : 0;

    return {
      facePresent,
      motion: Math.min(100, motion * 10),
      lookingAway,
      confidence: Math.round(confidence),
    };
  }

  private calculateBrightness(frame: ImageData): number {
    let sum = 0;
    for (let i = 0; i < frame.data.length; i += 4) {
      sum += (frame.data[i] + frame.data[i + 1] + frame.data[i + 2]) / 3;
    }
    return sum / (frame.data.length / 4);
  }

  private calculateCenterBrightness(frame: ImageData): number {
    const centerX = 160;
    const centerY = 120;
    const radius = 60;
    let sum = 0;
    let count = 0;

    for (let y = centerY - radius; y < centerY + radius; y++) {
      for (let x = centerX - radius; x < centerX + radius; x++) {
        const i = (y * 320 + x) * 4;
        sum += (frame.data[i] + frame.data[i + 1] + frame.data[i + 2]) / 3;
        count++;
      }
    }
    return sum / count;
  }

  private calculateMotion(current: ImageData, previous: ImageData): number {
    let diff = 0;
    for (let i = 0; i < current.data.length; i += 16) {
      diff += Math.abs(current.data[i] - previous.data[i]);
    }
    return diff / (current.data.length / 16);
  }

  getStream(): MediaStream | null {
    return this.stream;
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    this.video = null;
    this.canvas = null;
    this.ctx = null;
    this.lastFrame = null;
    this.callback = null;
  }
}

export const cameraService = new CameraService();
