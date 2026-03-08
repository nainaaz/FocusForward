# Focus Forward - System Architecture

## 🏗️ Complete System Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  Landing (/)          Setup (/setup)       Session (/session)        │
│  ┌──────────┐        ┌──────────────┐     ┌────────────────────┐   │
│  │  Hero    │   →    │  Camera      │  →  │  Learning Content  │   │
│  │  Start   │        │  Privacy     │     │  Mode Badge        │   │
│  └──────────┘        │  Preview     │     │  Adaptation Reason │   │
│                      │  Confidence  │     └────────────────────┘   │
│                      └──────────────┘     ┌────────────────────┐   │
│                                           │  Engagement Panel  │   │
│                                           │  - Score Display   │   │
│                                           │  - Signal Bars     │   │
│                      Summary (/summary)   │  - Voice Control   │   │
│                      ┌──────────────┐     │  - Mode Control    │   │
│                   ←  │  Timeline    │     │  - Simulator       │   │
│                      │  Metrics     │     └────────────────────┘   │
│                      │  Insights    │                               │
│                      └──────────────┘                               │
└─────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────┐
│                         REACT HOOKS                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  useEngagement()          useAdaptation()       useVoiceFeedback()  │
│  ┌──────────────┐        ┌──────────────┐      ┌──────────────┐    │
│  │ Start/Stop   │        │ Mode Logic   │      │ Voice Queue  │    │
│  │ Camera Ctrl  │        │ Thresholds   │      │ Tone Mod     │    │
│  │ Signals      │        │ Cooldowns    │      │ Interrupts   │    │
│  └──────────────┘        └──────────────┘      └──────────────┘    │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────┐
│                         CORE ENGINES                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  SignalTracker           EngagementEngine      AdaptationEngine     │
│  ┌──────────────┐        ┌──────────────┐      ┌──────────────┐    │
│  │ Mouse        │   →    │ Score Calc   │  →   │ Mode Switch  │    │
│  │ Keyboard     │        │ Smoothing    │      │ Recovery     │    │
│  │ Tab Focus    │        │ State Detect │      │ Explanations │    │
│  │ Camera Blend │        │ Thresholds   │      │ Cooldowns    │    │
│  └──────────────┘        └──────────────┘      └──────────────┘    │
│         ↑                                                             │
│         │                                                             │
│  CameraService                                                       │
│  ┌──────────────┐                                                    │
│  │ Face Detect  │                                                    │
│  │ Motion Track │                                                    │
│  │ Looking Away │                                                    │
│  │ Confidence   │                                                    │
│  └──────────────┘                                                    │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────┐
│                         STATE MANAGEMENT                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  sessionStore         engagementStore      interventionStore        │
│  ┌──────────────┐    ┌──────────────┐     ┌──────────────┐         │
│  │ Session ID   │    │ Score        │     │ Toasts       │         │
│  │ User ID      │    │ State        │     │ Interventions│         │
│  │ Content      │    │ Focus Time   │     │ Messages     │         │
│  │ Progress     │    │ Interactions │     └──────────────┘         │
│  └──────────────┘    └──────────────┘                               │
│                                                                       │
│  sessionAnalyticsStore                                               │
│  ┌──────────────────────────────────┐                               │
│  │ Engagement History               │                               │
│  │ Mode Statistics                  │                               │
│  │ Summary Calculations             │                               │
│  └──────────────────────────────────┘                               │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────┐
│                         SERVICES                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  AI Services              Voice Services                             │
│  ┌──────────────┐        ┌──────────────┐                           │
│  │ MockAI       │        │ Browser TTS  │                           │
│  │ (Active)     │        │ (Active)     │                           │
│  └──────────────┘        └──────────────┘                           │
│  ┌──────────────┐        ┌──────────────┐                           │
│  │ Gemini       │        │ ElevenLabs   │                           │
│  │ (Ready)      │        │ (Ready)      │                           │
│  └──────────────┘        └──────────────┘                           │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

### 1. Signal Collection
```
User Activity → Browser Events → SignalTracker
Camera Feed → CameraService → SignalTracker (blended)
```

### 2. Engagement Scoring
```
SignalTracker → EngagementEngine → Score (0-100)
                                 → State (4 states)
                                 → Can Adapt (boolean)
```

### 3. Adaptation Decision
```
EngagementEngine → AdaptationEngine → Mode Switch
                                    → Reason
                                    → Voice Message
```

### 4. UI Update
```
State Stores → React Components → Visual Feedback
                                → Toast Notifications
                                → Voice Playback
```

### 5. Analytics Recording
```
Every Second → sessionAnalyticsStore → Engagement History
Mode Switch → sessionAnalyticsStore → Mode Statistics
Session End → Calculate Summary → Display Timeline
```

---

## 🎯 Signal Flow Detail

```
┌─────────────────────────────────────────────────────────────┐
│                    SIGNAL SOURCES                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Mouse Movement    Keyboard Activity    Tab Focus/Blur      │
│       ↓                   ↓                    ↓             │
│  ┌─────────┐        ┌─────────┐         ┌─────────┐        │
│  │ Events  │        │ Events  │         │ Events  │        │
│  │ /second │        │ /second │         │ 0/100   │        │
│  └─────────┘        └─────────┘         └─────────┘        │
│       ↓                   ↓                    ↓             │
│       └───────────────────┴────────────────────┘            │
│                           ↓                                  │
│                   SignalTracker                              │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────┐           │
│  │  Cursor Score (0-25 pts)                     │           │
│  │  Idle Score (0-30 pts)                       │           │
│  │  Gaze Score (0-30 pts) ← Enhanced by camera │           │
│  │  Head Score (0-15 pts) ← Enhanced by camera │           │
│  └──────────────────────────────────────────────┘           │
│                           ↓                                  │
│                   EngagementEngine                           │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────┐           │
│  │  Raw Score → Smoothing (5 samples)           │           │
│  │  Smoothed Score → State Detection            │           │
│  │  State → Adaptation Check                    │           │
│  └──────────────────────────────────────────────┘           │
│                           ↓                                  │
│                   AdaptationEngine                           │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────┐           │
│  │  Sustained Low (15s) → Mode Switch           │           │
│  │  Recovery (10s) → Return to TEXT             │           │
│  │  Cooldown (30s) → Prevent Rapid Switching    │           │
│  └──────────────────────────────────────────────┘           │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 📹 Camera Integration Detail

```
┌─────────────────────────────────────────────────────────────┐
│                    CAMERA PIPELINE                           │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Webcam (320x240 @ 2 FPS)                                   │
│       ↓                                                       │
│  MediaStream API                                             │
│       ↓                                                       │
│  Hidden Canvas (no DOM rendering)                           │
│       ↓                                                       │
│  Frame Processing (every 500ms)                             │
│       ↓                                                       │
│  ┌─────────────────────────────────────────┐                │
│  │  Brightness Calculation                 │                │
│  │  Center Region Analysis                 │                │
│  │  Motion Detection (frame diff)          │                │
│  │  Confidence Scoring                     │                │
│  └─────────────────────────────────────────┘                │
│       ↓                                                       │
│  Camera Signals                                              │
│  ┌─────────────────────────────────────────┐                │
│  │  facePresent: boolean                   │                │
│  │  motion: 0-100                          │                │
│  │  lookingAway: boolean                   │                │
│  │  confidence: 0-100                      │                │
│  └─────────────────────────────────────────┘                │
│       ↓                                                       │
│  Signal Blending in SignalTracker                           │
│  ┌─────────────────────────────────────────┐                │
│  │  Face missing → Gaze ≤ 20               │                │
│  │  Looking away → Gaze = 40-60%           │                │
│  │  Motion burst → Head score -5           │                │
│  │  Steady pose → Head score +2            │                │
│  └─────────────────────────────────────────┘                │
│       ↓                                                       │
│  Enhanced Engagement Score                                   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Component Hierarchy

```
App
├── Layout
│   ├── TopNav
│   └── ToastContainer
│
├── Landing (/)
│   └── Hero + Features
│
├── Setup (/setup)
│   ├── Privacy Panel
│   │   ├── Privacy Guarantees
│   │   ├── Enable Camera Button
│   │   └── Start Session Button
│   └── Camera Preview Panel
│       ├── Video Element
│       ├── Face Detection Indicator
│       ├── Confidence Bar
│       └── Motion/Looking Away Metrics
│
├── Session (/session)
│   ├── MainContent
│   │   ├── ModeBadge
│   │   ├── ModeContent
│   │   │   ├── TEXT Mode
│   │   │   ├── HINT Mode
│   │   │   ├── QUIZ Mode
│   │   │   └── GAME Mode
│   │   └── AdaptationReason
│   └── EngagementPanel
│       ├── Engagement Score Display
│       ├── Signal Visualizer
│       ├── Voice Control
│       ├── Mode Control
│       └── Engagement Demo (Simulator)
│
└── Summary (/summary)
    ├── Celebration Header
    ├── Key Metrics Cards
    │   ├── Average Engagement
    │   ├── Session Duration
    │   ├── Peak Engagement
    │   └── Adaptations Count
    ├── EngagementTimeline (Graph)
    ├── ModeEffectiveness (Stats)
    ├── Module Completion
    ├── Insights Panel
    └── Action Buttons
```

---

## 🔐 Privacy Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PRIVACY GUARANTEES                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ✓ No Frame Storage                                         │
│    - Frames processed in-memory only                        │
│    - No disk writes                                         │
│    - No localStorage/sessionStorage                         │
│                                                               │
│  ✓ No Network Transmission                                  │
│    - All processing in browser                              │
│    - No API calls with video data                           │
│    - No WebSocket streaming                                 │
│                                                               │
│  ✓ Lightweight Signals Only                                 │
│    - Face present: boolean                                  │
│    - Motion: number                                         │
│    - Looking away: boolean                                  │
│    - Confidence: number                                     │
│                                                               │
│  ✓ User Control                                             │
│    - Optional camera usage                                  │
│    - Disable anytime                                        │
│    - Clear privacy explanation                              │
│    - Works without camera                                   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## ⚡ Performance Optimization

```
┌─────────────────────────────────────────────────────────────┐
│                    OPTIMIZATION STRATEGIES                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Camera Processing                                           │
│  - Low resolution (320x240)                                 │
│  - Low frame rate (2 FPS)                                   │
│  - Simple heuristics (no ML)                                │
│  - Hidden canvas (no rendering)                             │
│                                                               │
│  Engagement Engine                                           │
│  - Efficient signal collection                              │
│  - Minimal DOM queries                                      │
│  - Passive event listeners                                  │
│  - Debounced updates                                        │
│                                                               │
│  State Management                                            │
│  - Zustand (lightweight)                                    │
│  - Selective re-renders                                     │
│  - Memoized calculations                                    │
│  - Efficient data structures                                │
│                                                               │
│  UI Rendering                                                │
│  - CSS animations (GPU)                                     │
│  - Minimal re-renders                                       │
│  - Lazy loading                                             │
│  - Optimized bundle size                                    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

**Architecture designed for hackathon speed and production quality.**
