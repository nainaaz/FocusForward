# Focus Forward - Complete Test Checklist

## 🧪 Test Flow: Landing → Setup → Session → Summary

### ✅ Test 1: Full Flow with Camera
**URL**: http://localhost:3003

1. **Landing Page** (`/`)
   - [ ] Page loads with "Focus Forward" title
   - [ ] "Start Learning Session" button visible
   - [ ] Click button → Routes to `/setup`

2. **Camera Setup Page** (`/setup`)
   - [ ] Privacy panel shows 4 checkmarks
   - [ ] "Enable Camera" button visible
   - [ ] Click "Enable Camera"
   - [ ] Browser prompts for camera permission
   - [ ] Grant permission
   - [ ] Video preview appears (mirrored)
   - [ ] Face detection shows ✓ when face visible
   - [ ] Confidence bar updates (should be 60-90%)
   - [ ] Motion metric changes when moving
   - [ ] "Looking Away" detects when turning head
   - [ ] Button changes to "Start Session with Camera"
   - [ ] Click "Start Session with Camera" → Routes to `/session`

3. **Session Page** (`/session`)
   - [ ] Mode badge shows "TEXT"
   - [ ] "Analyzing..." indicator visible
   - [ ] Engagement score updates every second
   - [ ] Score responds to:
     - [ ] Mouse movement (increases score)
     - [ ] Staying still (decreases score)
     - [ ] Tab switching (drops to ~30)
     - [ ] Face presence (maintains higher score)
     - [ ] Looking away (gradual drop)
   - [ ] Mode switches when engagement drops
   - [ ] Toast notifications appear on mode switch
   - [ ] Voice feedback plays (if enabled)
   - [ ] Click "End Session" → Routes to `/summary`

4. **Summary Page** (`/summary`)
   - [ ] "Session Complete!" title with 🎯 emoji
   - [ ] 4 metric cards show:
     - [ ] Average engagement (number)
     - [ ] Session duration (Xm Ys)
     - [ ] Peak engagement (number)
     - [ ] Adaptations (number)
   - [ ] Engagement timeline graph displays
   - [ ] Mode effectiveness panel shows modes used
   - [ ] Module completion shows ✓
   - [ ] Insights panel shows personalized messages
   - [ ] "Start New Session" button works
   - [ ] "Return Home" button works

---

### ✅ Test 2: Flow Without Camera
**URL**: http://localhost:3003

1. **Landing Page** (`/`)
   - [ ] Click "Start Learning Session"

2. **Camera Setup Page** (`/setup`)
   - [ ] Don't click "Enable Camera"
   - [ ] Click "Continue Without Camera"
   - [ ] Routes to `/session`

3. **Session Page** (`/session`)
   - [ ] Engagement tracking works with cursor/idle/gaze only
   - [ ] Score responds to mouse movement
   - [ ] Score responds to idle time
   - [ ] Score responds to tab switching
   - [ ] Mode switches work
   - [ ] Complete session normally

---

### ✅ Test 3: Camera Permission Denied
**URL**: http://localhost:3003/setup

1. **Camera Setup Page**
   - [ ] Click "Enable Camera"
   - [ ] Deny camera permission in browser
   - [ ] Error message appears: "Camera access denied..."
   - [ ] "Continue Without Camera" button still works
   - [ ] Can proceed to session without camera

---

### ✅ Test 4: Engagement Simulation
**URL**: http://localhost:3003/session

1. **Use Simulator Panel** (right side)
   - [ ] Click "Engaged" → Score jumps to 85-95
   - [ ] Click "Distracted" → Score drops to 55-65
   - [ ] Click "Struggling" → Score drops to 35-45
   - [ ] Click "Bored" → Score drops to 15-25
   - [ ] Gaze slider affects score
   - [ ] Head slider affects score
   - [ ] Mode switches trigger after sustained low engagement

---

### ✅ Test 5: Mode Switching
**URL**: http://localhost:3003/session

1. **Automatic Adaptation**
   - [ ] Start with TEXT mode
   - [ ] Let engagement drop below 50 for 15 seconds
   - [ ] Mode switches to HINT
   - [ ] Toast notification appears
   - [ ] Adaptation reason shows below content
   - [ ] Content changes to hint format
   - [ ] If engagement stays low → switches to QUIZ
   - [ ] If engagement stays low → switches to GAME
   - [ ] If engagement recovers (≥70 for 10s) → returns to TEXT

2. **Manual Override**
   - [ ] Use mode control panel (right side)
   - [ ] Click each mode button
   - [ ] Content updates immediately
   - [ ] Mode badge updates

---

### ✅ Test 6: Voice Feedback
**URL**: http://localhost:3003/session

1. **Voice Control Panel**
   - [ ] Toggle voice on/off
   - [ ] Adjust volume slider
   - [ ] Click "Test Voice" → Hear test message
   - [ ] Mode switches trigger voice messages
   - [ ] Recovery triggers encouraging message

---

### ✅ Test 7: Analytics Tracking
**URL**: http://localhost:3003/session → /summary

1. **During Session**
   - [ ] Engagement recorded every second
   - [ ] Mode switches recorded
   - [ ] Time spent in each mode tracked

2. **Summary Page**
   - [ ] Average engagement calculated correctly
   - [ ] Duration shows actual session time
   - [ ] Peak engagement shows highest score
   - [ ] Mode effectiveness shows accurate stats
   - [ ] Timeline graph shows score progression
   - [ ] Most effective mode highlighted

---

### ✅ Test 8: Responsive Design
**URL**: http://localhost:3003

1. **Desktop** (1920x1080)
   - [ ] All pages render correctly
   - [ ] Panels side-by-side on session page

2. **Tablet** (768x1024)
   - [ ] Layout adjusts
   - [ ] Camera preview scales

3. **Mobile** (375x667)
   - [ ] All content accessible
   - [ ] Buttons touchable

---

### ✅ Test 9: Browser Compatibility

1. **Chrome/Edge**
   - [ ] Camera works
   - [ ] Voice works
   - [ ] All features functional

2. **Firefox**
   - [ ] Camera works
   - [ ] Voice works
   - [ ] All features functional

3. **Safari**
   - [ ] Camera works
   - [ ] Voice works
   - [ ] All features functional

---

### ✅ Test 10: Performance

1. **CPU Usage**
   - [ ] Camera processing < 10% CPU
   - [ ] Engagement engine < 5% CPU
   - [ ] Total < 15% CPU

2. **Memory**
   - [ ] No memory leaks during long session
   - [ ] Memory stable after 5 minutes

3. **Smoothness**
   - [ ] Score updates smooth (no jitter)
   - [ ] Transitions smooth (400-650ms)
   - [ ] No lag in UI

---

## 🐛 Known Issues / Edge Cases

- [ ] Camera may not work in HTTP (needs HTTPS in production)
- [ ] Voice may not work in some browsers without user interaction
- [ ] Tab switching detection only works with window focus/blur
- [ ] Camera heuristics may fail in low light

---

## ✅ Build & Deploy Checklist

- [x] `npm run build` succeeds
- [x] No TypeScript errors
- [x] No console errors in browser
- [x] All routes accessible
- [x] Dev server runs on http://localhost:3003

---

## 📊 Test Results

**Date**: [Fill in]
**Tester**: [Fill in]
**Browser**: [Fill in]
**OS**: [Fill in]

**Overall Status**: [ ] PASS / [ ] FAIL

**Notes**:
