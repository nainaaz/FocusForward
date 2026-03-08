# Camera Integration - Focus Forward

## Overview
Lightweight camera sensing service that extracts attention signals without ML or frame storage.

## Architecture

### Camera Service (`lib/cameraService.ts`)
- **No frame storage**: Processes frames in-memory only
- **Low CPU usage**: 320x240 resolution, 500ms intervals
- **Simple heuristics**: Brightness-based face detection (no ML needed)

### Signal Extraction
```typescript
interface CameraSignals {
  facePresent: boolean;      // Face detected in frame
  motion: number;            // 0-100 motion intensity
  lookingAway: boolean;      // Face present but low center brightness
  confidence: number;        // 0-100 detection confidence
}
```

### Signal Blending (in SignalTracker)
- **Face missing** → Strong engagement drop (gaze confidence ≤ 20)
- **Looking away** → Gradual drop (gaze confidence = 40-60%)
- **Motion bursts** (>50) → Possible distraction (reduce head score)
- **Steady posture** (<20) → Increase head score

## User Flow

### 1. Landing Page (`/`)
- Click "Start Learning Session"
- Routes to `/setup`

### 2. Camera Setup Page (`/setup`)
**Privacy First Panel:**
- ✓ Only attention signals analyzed
- ✓ No video frames stored or transmitted
- ✓ Processing happens locally in browser
- ✓ Can disable camera anytime

**Camera Preview Panel:**
- Live video preview (mirrored)
- Face detection indicator (✓/✗)
- Confidence bar (0-100%)
- Motion and looking away metrics

**Actions:**
- Enable Camera → Initialize webcam + start tracking
- Disable Camera → Stop tracking
- Start Session → Continue to `/session` (with or without camera)

### 3. Session Page (`/session`)
- Auto-enables camera if initialized in setup
- Camera signals blend with cursor/idle/gaze signals
- Real-time engagement scoring with camera data

## Technical Details

### Heuristics (No ML Required)
```javascript
// Face detection
brightness = average pixel brightness
centerBrightness = brightness in center region (120x120px)
facePresent = brightness > 30 && centerBrightness > 40

// Looking away detection
lookingAway = facePresent && centerBrightness < 50

// Motion detection
motion = sum of pixel differences between frames

// Confidence
confidence = brightness + centerBrightness / 2
```

### Performance
- Resolution: 320x240 (low CPU)
- Update rate: 500ms (2 FPS)
- Processing: Hidden canvas, no DOM rendering
- Memory: Single frame buffer (~300KB)

### Privacy
- ✅ No frames stored to disk
- ✅ No frames transmitted to server
- ✅ Processing in browser only
- ✅ User can disable anytime
- ✅ Clear privacy explanation

## Integration Points

### Signal Tracker
```typescript
tracker.enableCamera()  // Start camera tracking
tracker.getCameraSignals()  // Get latest camera signals
tracker.isCameraEnabled()  // Check if camera active
```

### Engagement Hook
```typescript
const { enableCamera, getCameraSignals, isCameraEnabled } = useEngagement()
```

### Session Page
```typescript
// Auto-enable if camera was initialized in setup
if (cameraService.getStream()) {
  enableCamera()
}
```

## Testing

### Manual Test Flow
1. Navigate to http://localhost:3003
2. Click "Start Learning Session"
3. On setup page:
   - Click "Enable Camera" → Should see video preview
   - Face detection should show ✓ when face visible
   - Confidence bar should update in real-time
   - Motion metric should change when moving
   - Try "Looking Away" → Should detect
4. Click "Start Session with Camera"
5. On session page:
   - Engagement score should respond to face presence
   - Looking away should reduce score
   - Moving around should affect score
   - Tab switching should still work (gaze confidence)

### Without Camera Test
1. Navigate to setup page
2. Click "Continue Without Camera" (don't enable)
3. Session should work with cursor/idle/gaze only

## Files Modified/Created

### New Files
- `lib/cameraService.ts` - Camera sensing service
- `app/setup/page.tsx` - Camera setup page

### Modified Files
- `lib/signalTracker.ts` - Added camera signal blending
- `hooks/useEngagement.ts` - Added camera control methods
- `app/page.tsx` - Route to `/setup` instead of `/session`
- `app/session/page.tsx` - Auto-enable camera if initialized

## Build Status
✅ Build successful
✅ All routes compile
✅ TypeScript types valid
✅ Server running on http://localhost:3003

## Key Features
- 🔒 Privacy-first design with clear explanations
- 📹 Live camera preview with confidence indicator
- 🎯 Lightweight signal extraction (no ML)
- 🔄 Seamless integration with existing engagement engine
- ⚡ Low CPU usage (320x240 @ 2 FPS)
- 🎨 Glassmorphism UI matching app theme
- ✨ Optional - works with or without camera

## Hackathon Ready
- Clear privacy messaging builds trust
- Live preview shows system working
- Simple heuristics (no complex ML setup)
- Works in any modern browser
- Degrades gracefully without camera
- Professional UI/UX
