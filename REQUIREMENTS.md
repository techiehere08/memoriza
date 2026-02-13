# Memora - Requirements Document

## Project Overview

**Project Name:** Memora  
**Type:** Mobile Memory Game (Flutter)  
**Platform:** Android, iOS  
**Version:** 1.0.0

### Purpose
Memora is a memory training game that challenges players to memorize and recall increasingly complex patterns on a grid. The game features progressive difficulty, user-friendly feedback, and a polished visual experience.

---

## Functional Requirements

### 1. Core Gameplay

#### 1.1 Pattern Presentation
- **FR-1.1.1:** Display a grid of tiles (initially 3×3, scaling up to 7×7)
- **FR-1.1.2:** Highlight a pattern of tiles for the player to memorize
- **FR-1.1.3:** Pattern size increases with level (level + 2 tiles)
- **FR-1.1.4:** Display countdown timer during memorization phase
- **FR-1.1.5:** Automatic transition from memorization to recall phase

#### 1.2 User Interaction
- **FR-1.2.1:** Allow players to tap tiles to select their recalled pattern
- **FR-1.2.2:** Provide visual feedback for tile selections (color change)
- **FR-1.2.3:** Track correct and incorrect selections in real-time
- **FR-1.2.4:** Display heart icons representing remaining lives (3 maximum)

#### 1.3 Pattern Validation
- **FR-1.3.1:** Validate user selection against original pattern
- **FR-1.3.2:** Allow up to 2 incorrect selections before failure
- **FR-1.3.3:** Display 5-second analysis window showing correct/incorrect tiles
- **FR-1.3.4:** Provide visual feedback (green for correct, coral for incorrect)

### 2. Progression System

#### 2.1 Level Advancement
- **FR-2.1.1:** Start at Level 1 (3×3 grid, 3 highlighted tiles)
- **FR-2.1.2:** Alternate grid expansion: rows and columns increase separately
  - Level 1: 3×3
  - Level 2: 3×4
  - Level 3: 4×4
  - Level 4: 4×5
  - And so on...
- **FR-2.1.3:** Grid plateaus at 6×6 until level ~18
- **FR-2.1.4:** Maximum grid size: 7×7
- **FR-2.1.5:** Increase pattern complexity (more tiles) with each level

#### 2.2 Level Transitions
- **FR-2.2.1:** Display animated overlay on level completion
- **FR-2.2.2:** Show "Level X" message with slide transitions
- **FR-2.2.3:** Random entry/exit directions for level announcements
- **FR-2.2.4:** Smooth fade and slide animations (3-second duration)

#### 2.3 Grace Period
- **FR-2.3.1:** At Level 10+, provide "Another Chance" on first failure
- **FR-2.3.2:** Display "Retrying..." message for grace period
- **FR-2.3.3:** Maintain current level during retry
- **FR-2.3.4:** Demote to previous level only after grace period failure

### 3. Scoring & Statistics

#### 3.1 Score Tracking
- **FR-3.1.1:** Track current score during gameplay
- **FR-3.1.2:** Maintain high score across sessions
- **FR-3.1.3:** Display score in header (top-right)

#### 3.2 Data Persistence
- **FR-3.2.1:** Save current level to device storage
- **FR-3.2.2:** Save high score to device storage
- **FR-3.2.3:** Load saved data on app launch
- **FR-3.2.4:** Use SharedPreferences for data storage

### 4. User Feedback

#### 4.1 Visual Feedback
- **FR-4.1.1:** Hearts display remaining lives (filled/unfilled)
- **FR-4.1.2:** Tile color changes for selection states
- **FR-4.1.3:** 5-second mistake analysis overlay
- **FR-4.1.4:** Level transition overlays with encouraging messages
- **FR-4.1.5:** Grid stabilization during analysis (no dimension changes)

#### 4.2 Messages
- **FR-4.2.1:** Encouraging messages: "Keep it up!", "You've got this!"
- **FR-4.2.2:** Grace period message: "Retrying..."
- **FR-4.2.3:** Success message: "Level X" (next level number)

### 5. Audio (Optional)

#### 5.1 Background Music
- **FR-5.1.1:** Auto-play soothing background music on app start
- **FR-5.1.2:** Loop music continuously
- **FR-5.1.3:** Set default volume to 0.3 (30%)
- **FR-5.1.4:** Gracefully handle missing audio files

#### 5.2 Audio Controls
- **FR-5.2.1:** Mute/unmute toggle button in header
- **FR-5.2.2:** Visual indicator for mute state (volume icon)
- **FR-5.2.3:** Persist audio state during gameplay

---

## Non-Functional Requirements

### 6. Performance

- **NFR-6.1:** App launch time: < 3 seconds
- **NFR-6.2:** Smooth animations at 60 FPS
- **NFR-6.3:** Instant tile tap response (< 100ms)
- **NFR-6.4:** Memory usage: < 100MB on average devices

### 7. User Experience

#### 7.1 Visual Design
- **NFR-7.1.1:** Production-ready aesthetic with premium feel
- **NFR-7.1.2:** Sophisticated gradient background (Deep Space theme)
- **NFR-7.1.3:** Curated color palette:
  - Accent Cyan: `#00D9FF`
  - Success Green: `#00FFA3`
  - Gold: `#FFD700`
  - Alert Coral: `#FF6B9D`
  - Neutral Gray: `#6B7280`
- **NFR-7.1.4:** Enhanced typography with proper letter spacing
- **NFR-7.1.5:** Multi-layer shadows for depth
- **NFR-7.1.6:** Glow effects on interactive elements

#### 7.2 Responsiveness
- **NFR-7.2.1:** Support screen widths from 320px to 1024px
- **NFR-7.2.2:** No UI overflow or clipping
- **NFR-7.2.3:** Stable layout (no shifting during gameplay)
- **NFR-7.2.4:** Responsive header: padding and font sizes adapt to screen

#### 7.3 Accessibility
- **NFR-7.3.1:** Clear visual contrast (WCAG AA minimum)
- **NFR-7.3.2:** Touch targets: minimum 40×40 logical pixels
- **NFR-7.3.3:** Color-blind friendly palette

### 8. Technical Constraints

- **NFR-8.1:** Flutter SDK: 3.11.0 or higher
- **NFR-8.2:** Dart language version: ^3.11.0
- **NFR-8.3:** Target platforms: Android 21+, iOS 12+
- **NFR-8.4:** Dependencies:
  - `cupertino_icons: ^1.0.8`
  - `shared_preferences: ^2.5.4`
  - `audioplayers: ^6.1.0`

---

## User Stories

### Player Stories

**US-1:** As a player, I want to see a grid of tiles with highlighted patterns so I can memorize them.

**US-2:** As a player, I want a countdown timer so I know how much time I have to memorize.

**US-3:** As a player, I want to tap tiles to recall the pattern I memorized.

**US-4:** As a player, I want visual feedback (color changes) so I know which tiles I've selected.

**US-5:** As a player, I want to see my remaining lives so I know how many mistakes I can make.

**US-6:** As a player, I want a grace period at higher levels so I don't lose progress immediately.

**US-7:** As a player, I want to see my score and high score so I can track my progress.

**US-8:** As a player, I want smooth level transitions with encouraging messages so I stay motivated.

**US-9:** As a player, I want my progress saved so I can continue where I left off.

**US-10:** As a player, I want soothing background music to enhance my experience.

**US-11:** As a player, I want a mute button so I can control audio playback.

**US-12:** As a player, I want a clean, stable UI that doesn't shift around during gameplay.

---

## Out of Scope

The following features are **not** included in version 1.0:

- Multiplayer or competitive modes
- In-app purchases or monetization
- User accounts or cloud sync
- Leaderboards or social features
- Multiple game modes (only pattern memory)
- Customizable themes or grid sizes
- Tutorial or onboarding flow
- Settings page (beyond mute toggle)
- Sound effects (only background music)
- Haptic feedback

---

## Success Criteria

1. **Gameplay:** All core mechanics function correctly without bugs
2. **Progression:** Level advancement and grace period work as specified
3. **Persistence:** Score and level persist across app restarts
4. **Visual Polish:** Production-ready appearance with premium aesthetic
5. **Performance:** Smooth 60 FPS animations, instant touch response
6. **Stability:** No layout shifting or UI overflow on any screen size
7. **Audio:** Background music plays and mute toggle works (graceful degradation if file missing)

---

## Future Enhancements (Backlog)

- Tutorial mode for new players
- Daily challenges
- Achievement system
- Multiple difficulty modes
- Customizable themes
- Sound effects for interactions
- Analytics and user insights
- Time attack mode
- Zen mode (unlimited lives, no pressure)
