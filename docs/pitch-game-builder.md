---
name: pitch-game-builder
description: Builds, debugs, and upgrades single-file HTML/CSS/JS pitch-training and melody combat games (Pitch Monster Slayer / 音準打怪獸) with real-time microphone YIN pitch detection, Steinway grand piano and concert harp synthesis, Cantopop and original-key classic libraries, kawaii/Chiikawa themes, and 0-degree upright cartoon animal photo avatars. Use when creating, updating, or fixing singing/instrument pitch-matching web games. Do not use for static audio transcription or non-game sheet music engraving.
---

# Pitch Game Builder

## Goal
Build reliable, mobile-first, zero-dependency single-file HTML/CSS/JS pitch-training games where players sing or play real/virtual instruments (voice, piano, harp) to fire musical projectiles at illustrated monsters across 10-phrase song challenges.

## Instructions

### 1. Enforce Zero-Dependency, Mobile-First Architecture
- Build the entire game as a self-contained single HTML file with native CSS, vanilla JavaScript, inline SVG, and HTML5 Canvas. Avoid external CDNs (such as Tailwind CDN or web fonts) so mobile WebViews and sandboxed previews never break.
- Wrap startup initialization, DOM bindings, audio setup, and animation loops in defensive `try/catch` blocks so the app never fails to open.
- Use progressive viewport sizing (`height: 100%; height: 100vh; height: 100dvh; overflow: hidden;`) with `env(safe-area-inset-*)` padding, a 3-way orientation switcher (`Auto`, `Portrait`, `Landscape`), and non-collapsing minimums (`min-height: 185px` battle stage; `min-width: 84px; min-height: 84px` character wrapper).
- Display a visible version badge (e.g., `v4.2`) on the start screen, top HUD, and settings modal, incrementing on every build.

### 2. Design a Persistent, Non-Blocking Web Audio Engine
- **Instant Start & iOS Unlock:** Close the start modal and load Round 1 synchronously on click while resuming the singleton `AudioContext` and playing a 1-sample silent buffer in the same user gesture. Never call `AudioContext.close()` on replay or menu return.
- **Microphone Fallback:** Wrap `getUserMedia` in a 3.5-second timeout. If denied or unavailable, show a dismissible banner and open the virtual instrument drawer automatically.
- **Polyphony & Clipping Protection:** Route voices through a `DynamicsCompressorNode` on the master bus and cap polyphony at 8 concurrent voices.
- **Steinway Grand Piano Mode:** Synthesize each note with triple-string unison detuning (`-3.2c`, `0c`, `+3.8c`), register-scaled harmonics (`2f`–`5f`), a ~20ms filtered noise felt-hammer transient, dynamic lowpass brightness decay, 220Hz soundboard warmth EQ, stereo reverb (~22% wet), and a 2.5–2.7s decay tail.
- **Harp Mode:** Synthesize plucked strings with a crisp pluck transient, bright-to-warm lowpass sweep, and resonant soundbox tail. Render an interactive color-coded string bed (red `C`, dark blue/black `F`, natural white/gold strings) supporting tap and glissando drag-plucking plus an `F♮ / F♯` pedal toggle.

### 3. Implement Real-Time Pitch Detection & Melody Combat
- Run the YIN fundamental frequency algorithm (`130 Hz` to `1200 Hz`, covering `E3` to `C6`) over a 2048-sample buffer with 4-frame median smoothing.
- **Echo Suppression & Repeated Notes:** Pause mic hit scoring only during the initial ~0.50s reference attack window, and combine gap detection with amplitude onset-spike detection so repeated notes (e.g., `G G G G G`) advance cleanly.
- **Hit & Miss Feedback:** Fire glowing projectiles on sustained pitch lock (`±20c` strict, `±35c` standard, `±50c` relaxed, optional Octave Forgiving). Require sustained off-pitch singing (`>= 0.45s`) before firing a high (sharp) or low (flat) miss projectile to prevent false misses during vocal slides.
- **10-Phrase Session:** Run 10-phrase sessions (Round 10 as Boss) and end with a scorecard (total score out of 10,000, rank `C` to `SSS`, per-song breakdown, and average cents flat/sharp diagnosis).

### 4. Apply Song Libraries & Original-Key Classic Rules
- **Octave & Rhythm Notation:** `X,` = Octave 3 (`E3`–`B3`), `X` = Octave 4 (`C4`–`B4`), `X'` = Octave 5+ (`C5`–`C6`), `|` = breath rest (`restBefore > 0`), with beat lengths (`dur`) scaled by `60 / song.bpm`.
- **Cantopop Library:** Load the 15 verified 2000–2024 white-key songs (`E3`–`F5`) from `references/cantopop-phrases.md` (or the `songs` skill).
- **Calibrated Original-Key Classic Songs (No Transposition):**
  - `Theme de la sonate` (6/4): `B4(1.5) C5(0.5) B4(1) D5(2) D5(1) | A4(1.5) B4(0.5) A4(1) C5(2) C5(1)`
  - `Always with me` (3/4): `F5(0.5) G5(0.5) | A5(0.5) F5(0.5) C5(1.5) A5(0.5) | G5(1) C6(1) G5(1)`
  - `Country Dance` (2/4, with `F#4` / `F4` support): `D5(0.25) C5(0.25) | B4(0.5) D5(0.5) G5(0.5) D5(0.5) | E5(0.5) C5(0.5) A4(0.5) A4(0.25) G4(0.25) | F4(0.5) A4(0.5) D5(0.5) A4(0.5) | B4(1.5)`
  - `Do Re Mi` (4/4): `C4(1.5) D4(0.5) E4(1.5) C4(0.5) | E4(1) C4(1) E4(2)`
  - `A whole new world` (4/4): `B4(0.5) C5(1) E5(1) | D5(4) | [rest 1.5] B4(0.5) C5(1) E5(1) | D5(0.5) A4(1) C5(1) B4(0.5) B4(0.5)`

### 5. Kawaii Themes & 0-Degree Cartoon Animal Photo Avatar Engine
- Provide dual themes: Kawaii/Chiikawa pastel storybook (`#4a3728` outlines, blush cheeks, idle/hit/miss expressions) and Dark Cyber-Neon.
- **Borderless 3-in-1 Camera & Photo Transform (70% Cartoon Animal + 30% User Likeness):**
  - Support album upload, system camera (`capture="user"`), and live WebRTC webcam capture with an oval face guide—never draw a square box border around the avatar so it blends seamlessly into the character body.
  - Keep uploaded/captured portraits strictly upright (`headTiltRad = 0`; never apply a 6-degree head tilt).
  - Strip human skin tones completely, apply edge-preserving bilateral smoothing and Sobel line extraction, and recolor the face fur to match the chosen animal's ears:
    - **Usagi (Rabbit):** Warm yellow fur (`#fff0a5` / `#ffe066` / `#ebb83a`) matching yellow rabbit ears.
    - **Hachiware (Cat):** Cream-white fur (`#fffdf8`) with blue-grey forehead pattern (`#7496b8`) matching cat ears.
    - **Chiikawa:** Mochi cream-white (`#fcf6ec`) matching round ears.
    - **Momonga (Flying Squirrel):** Snow-white fur (`#f8fbff`) with fluffy cheeks.
  - Composite the user's softened facial contours/glasses at a default **30% likeness blend** (`0%`–`60%` slider) with draggable `L / R` eye alignment markers.

## Constraints
- Never destroy the global `AudioContext` between rounds.
- Always set `button { touch-action: manipulation; }` for responsive mobile taps.
- Never apply artificial head tilt (`0°` upright) or square framing to user photo avatars.