# Music Monster (音準打怪獸) `v4.2`

A mobile-first **React 19 + TypeScript + Vite** pitch-training and melody combat game. Sing into your microphone or play the built-in Steinway grand piano or concert harp to fire musical projectiles at illustrated monsters across 10-phrase song challenges.

## Features

- **Real-Time Pitch Detection (YIN):** Detects fundamental frequency from `130 Hz` to `1200 Hz` (`E3`–`C6`) with 4-frame median smoothing, echo suppression, onset-spike detection for repeated notes, and configurable tolerance (`±20c` strict, `±35c` standard, `±50c` relaxed, optional Octave Forgiving).
- **Web Audio Synthesizers:**
  - **Steinway Grand Piano:** Triple-string unison detuning, register-scaled harmonics, felt-hammer transient, dynamic lowpass decay, 220 Hz soundboard EQ, stereo reverb, and `DynamicsCompressorNode` clipping protection.
  - **Concert Harp:** Color-coded interactive string bed (red `C`, dark blue/black `F`, natural strings) supporting tap and glissando drag-plucking.
- **20-Song Curated Library:**
  - **5 Original-Key Classic Songs (No Transposition):** *Theme de la sonate*, *Always with me*, *Country Dance*, *Do Re Mi*, and *A whole new world*.
  - **15 Verified 2000–2024 Hong Kong Cantopop Hits:** Calibrated to C Major / A Minor white keys (`E3`–`F5`) with BPM, beat durations, breath rests, and lyrics.
- **0° Upright Cartoon Animal Photo Avatar Engine:** Upload a photo or snap a live camera selfie to transform into a borderless 70% cartoon animal + 30% likeness hero (*Usagi*, *Hachiware*, *Chiikawa*, or *Momonga*) with draggable `L / R` eye alignment markers.
- **Dual Themes & Mobile-First Layout:** Kawaii / Chiikawa pastel storybook and Dark Cyber-Neon themes, safe-area viewport sizing, and a 3-way orientation switcher (`Auto`, `Portrait`, `Landscape`).

## Quick Start

### Play Online (GitHub Pages)
Automatically built and deployed via GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`:
`https://qlaw2005.github.io/music-monster/`

> **Note:** Microphone and camera features require HTTPS (such as GitHub Pages) or `localhost`.

### Run Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```text
music-monster/
├── .github/workflows/deploy.yml   # GitHub Actions auto-deploy to GitHub Pages
├── index.html                     # Vite entry HTML
├── package.json                   # React 19 + Vite + TypeScript
├── vite.config.ts                 # Vite config (base: '/music-monster/')
├── src/
│   ├── App.tsx                    # Top-level app, screen routing & 60fps FX/YIN loop
│   ├── main.tsx                   # React 19 createRoot entry
│   ├── audio/                     # Persistent Web Audio synth & YIN pitch detector
│   ├── avatar/                    # Portrait fur processor & hero/monster renderers
│   ├── components/                # Modular UI (lobby, battle, scorecard, modals)
│   ├── data/                      # 5 classic + 15 Cantopop songs & animal palettes
│   ├── styles/                    # Theme tokens & global responsive CSS
│   └── types/                     # TypeScript interfaces
└── docs/                          # Design spec & song dataset references
```
