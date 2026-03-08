# Focus Forward 🎯

**Learning that adapts to attention.**

An adaptive AI tutor that detects when students lose focus and gently intervenes before failure happens.

---

## 🚀 Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open: **http://localhost:3000**

---

## 🎬 Demo Flow (3 minutes)

1. **Landing** → Click "Start Learning Session"
2. **Camera Setup** → Enable camera (optional) or skip
3. **Session** → Watch real-time engagement tracking
4. **Summary** → View analytics and insights

---

## ✨ Core Features

### Real-Time Engagement Detection
- Multi-signal fusion (cursor, idle, gaze, camera)
- Smooth scoring with 5-sample rolling average
- 4 engagement states: engaged/distracted/struggling/bored

### Adaptive Mode Switching
- TEXT → HINT → QUIZ → GAME progression
- Sustained threshold detection (15s)
- Recovery detection (10s)
- Clear explanations for every switch

### Privacy-First Camera Tracking
- Face presence detection
- Motion tracking
- Looking away detection
- **No frames stored** - browser-only processing
- Optional - works without camera

### Voice Feedback
- Browser TTS integration
- Tone modulation (calm/gentle/encouraging)
- User controls (toggle, volume, test)

### Session Analytics
- Engagement timeline graph
- Mode effectiveness analysis
- Personalized insights

---

## 🏗️ Architecture

```
SignalTracker → EngagementEngine → AdaptationEngine → UI
     ↓                ↓                   ↓            ↓
  Signals         Scoring            Mode Logic    Feedback
```

### Tech Stack
- **Frontend**: Next.js 14, React, TypeScript
- **State**: Zustand
- **Styling**: TailwindCSS + Glassmorphism
- **Camera**: MediaStream API
- **Voice**: Web Speech API

---

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js pages
│   ├── page.tsx           # Landing
│   ├── setup/             # Camera setup
│   ├── session/           # Learning session
│   └── summary/           # Analytics
├── components/            # React components
├── lib/                   # Core engines
│   ├── cameraService.ts
│   ├── signalTracker.ts
│   ├── engagementEngine.ts
│   └── adaptationEngine.ts
├── hooks/                 # React hooks
├── stores/                # Zustand stores
├── services/              # AI & voice services
└── types/                 # TypeScript types
```

---

## 🎯 How It Works

### 1. Sense
User activity + camera feed → Signal collection

### 2. Interpret
Signals → Engagement score (0-100) + State

### 3. Intervene
Low engagement (15s) → Mode switch + Explanation

### 4. Verify
Recovery (10s) → Return to TEXT mode

### 5. Adapt
Continuous loop with learning

---

## 🔐 Privacy

✅ No frame storage - processed in-memory only  
✅ No transmission - all processing in browser  
✅ Lightweight signals - only face presence, motion, gaze  
✅ User control - optional, disable anytime  

---

## 📊 Engagement Scoring

```
Cursor Movement:  0-25 points (25%)
Idle Time:        0-30 points (30%)
Gaze Confidence:  0-30 points (30%) ← Enhanced by camera
Head Movement:    0-15 points (15%) ← Enhanced by camera
Total:            0-100 points
```

**State Thresholds:**
- Engaged: ≥70
- Distracted: 50-69
- Struggling: 30-49
- Bored: <30

---

## 🎨 Design Philosophy

- **Calming & supportive** - Never judgmental
- **Transparent** - Clear reasons for every adaptation
- **Helpful** - Feels like a study partner, not a monitor
- **Smooth** - Only fades and slides, no sudden swaps

---

## 📚 Documentation

- **README.md** (this file) - Project overview
- **QUICK_START.md** - Demo guide and talking points
- **ARCHITECTURE.md** - System architecture diagrams
- **CAMERA_INTEGRATION.md** - Camera setup details
- **TEST_CHECKLIST.md** - Complete test scenarios
- **COMPLETE_SUMMARY.md** - Full implementation summary

---

## 🏆 Hackathon Strengths

- ✅ **AI/ML**: Real-time multi-signal fusion, adaptive mode switching
- ✅ **UI/UX**: Professional glassmorphism design, smooth animations
- ✅ **Accessibility**: Works with/without camera, voice feedback
- ✅ **Voice**: Browser TTS with tone modulation
- ✅ **Innovation**: Privacy-first camera tracking, closed-loop learning

---

## 🚀 Status

**Build**: ✅ Successful  
**Routes**: ✅ All working (/, /setup, /session, /summary)  
**Demo**: ✅ Ready (3 minutes)  

---

**Built with hackathon speed, production-ready architecture.**
