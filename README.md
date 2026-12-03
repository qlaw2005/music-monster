# Music Monster (音準打怪獸) `v4.2`

A zero-dependency, mobile-first single-file HTML5 pitch-training and melody combat game. Sing into your microphone or play the built-in Steinway grand piano or concert harp to fire musical projectiles at illustrated monsters across 10-phrase song challenges.

## Features

- **Real-Time Pitch Detection (YIN):** Detects fundamental frequency from `130 Hz` to `1200 Hz` (`E3`–`C6`) with 4-frame median smoothing, echo suppression, onset-spike detection for repeated notes, and configurable tolerance (`±20c` strict, `±35c` standard, `±50c` relaxed, optional Octave Forgiving).
- **Web Audio Synthesizers:**
  - **Steinway Grand Piano:** Triple-string unison detuning, register-scaled harmonics, felt-hammer transient, dynamic lowpass decay, 220 Hz soundboard EQ, stereo reverb, and `DynamicsCompressorNode` clipping protection.
  - **Concert Harp:** Color-coded interactive string bed (red `C`, dark blue/black `F`, natural strings) supporting tap and glissando drag-plucking plus an `F♮ / F♯` pedal toggle.
- **20-Song Curated Library:**
  - **5 Original-Key Classic Songs (No Transposition):** *Theme de la sonate*, *Always with me*, *Country Dance*, *Do Re Mi*, and *A whole new world*.
  - **15 Verified 2000–2024 Hong Kong Cantopop Hits:** Calibrated to C Major / A Minor white keys (`E3`–`F5`) with BPM, beat durations, breath rests, and lyrics.
- **0° Upright Cartoon Animal Photo Avatar Engine:** Upload a photo or snap a live camera selfie to transform into a borderless 70% cartoon animal + 30% likeness hero (*Usagi*, *Hachiware*, *Chiikawa*, or *Momonga*) with draggable eye alignment markers.
- **Dual Themes & Mobile-First Layout:** Kawaii / Chiikawa pastel storybook and Dark Cyber-Neon themes, safe-area viewport sizing, and a 3-way orientation switcher (`Auto`, `Portrait`, `Landscape`).

## Quick Start

### Play Online (GitHub Pages)
Once GitHub Pages is enabled on `main` (`/`), the app is served at:
`https://qlaw2005.github.io/music-monster/`

> **Note:** Microphone and camera features require HTTPS (such as GitHub Pages) or `localhost`.

### Run Locally
Because the entire app is a self-contained single HTML file with zero external dependencies, you can open `index.html` directly or serve it locally:

```bash
python3 -m http.server 8000
# Then open http://localhost:8000
```

## Project Structure

```text
music-monster/
├── index.html                   # Complete single-file Music Monster v4.2 web app
├── README.md                    # Project overview and usage guide
└── docs/
    ├── pitch-game-builder.md    # Architecture & game design specification
    ├── cantopop-phrases.md      # 15-song Hong Kong Cantopop phrase reference table
    └── hk-pop-songs-dataset.md  # Complete HK_POP_SONGS JavaScript dataset
```
