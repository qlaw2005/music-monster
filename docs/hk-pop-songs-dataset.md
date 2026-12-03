---
name: songs
description: Verified 15-song 2000-2024 Hong Kong Cantopop melody phrase dataset (E3 to F5 white-key phrases with BPM, beat durations, rests, lyrics, and octave notation) ready to import into Pitch Monster Slayer or other pitch-training games. Use when importing, loading, inspecting, or extending the HK_POP_SONGS library. Do not use for non-Cantopop classical tracks unless merging libraries.
---

# Songs (2000–2024 Hong Kong Cantopop Library)

## Goal
Provide the verified 15-song 2000 to 2024 Hong Kong Cantopop melody library (`HK_POP_SONGS`) calibrated to C Major / A Minor (100% white keys, spanning `E3` to `F5`) with exact beat durations (`dur`), breath pauses (`restBefore`), BPMs, and lyrics for direct import into pitch-matching games.

## Instructions

### 1. Octave and Rhythm Notation Rules
- **Low octave (Octave 3, below `C4`):** Trailing comma in `label` (`E,` for `E3`, `G,` for `G3`, `A,` for `A3`, `B,` for `B3`).
- **Middle octave (Octave 4):** Plain note letter (`C` for `C4` through `B` for `B4`).
- **High octave (Octave 5, `C5` and above):** Trailing apostrophe (`C’` for `C5`, `D’` for `D5`, `E’` for `E5`, `F’` for `F5`).
- **Beat timing:** Each note object defines `dur` (beats) and `restBefore` (breath pause in beats before the note), scaled at runtime by `60 / song.bpm`.
- **Playlist rules:** Default session length is 10 phrases (Round 10 as Boss). Keep all 15 songs intact and exclude 《無盡》 unless explicitly requested.

### 2. Import the Complete `HK_POP_SONGS` Array

```javascript
const HK_POP_SONGS = [
  {
    id: 'lonely-christmas',
    title: '《Lonely Christmas》',
    artist: '陳奕迅',
    year: 2002,
    bpm: 76,
    lyric: '「誰又騎著那鹿車飛過，忘掉投下那禮物給我」',
    notes: [
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 1.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0.25 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'king-of-karaoke',
    title: '《K歌之王》',
    artist: '陳奕迅',
    year: 2000,
    bpm: 72,
    lyric: '「我唱得不夠動人，你別皺眉」',
    notes: [
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'B3', label: 'B,', dur: 0.5, restBefore: 0 },
      { note: 'G3', label: 'G,', dur: 1.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0.5 },
      { note: 'B3', label: 'B,', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'G3', label: 'G,', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'next-year-today',
    title: '《明年今日》',
    artist: '陳奕迅',
    year: 2002,
    bpm: 74,
    lyric: '「明年今日別要再失眠，床褥都改變」',
    notes: [
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 1.0, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 1.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0.25 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A', dur: 1.0, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'next-station-diva',
    title: '《下一站天后》',
    artist: 'Twins',
    year: 2003,
    bpm: 84,
    lyric: '「最後變天后，變新娘，都是理想」',
    notes: [
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 1.5, restBefore: 0 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0.5 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 1.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0.5 },
      { note: 'A3', label: 'A,', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'my-pride',
    title: '《我的驕傲 (Proud of You)》',
    artist: '容祖兒',
    year: 2003,
    bpm: 76,
    lyric: '「See me fly, I\'m proud to fly up high」',
    notes: [
      { note: 'C5', label: 'C’', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B', dur: 0.5, restBefore: 0 },
      { note: 'C5', label: 'C’', dur: 1.5, restBefore: 0 },
      { note: 'D5', label: 'D’', dur: 0.5, restBefore: 0.5 },
      { note: 'E5', label: 'E’', dur: 0.5, restBefore: 0 },
      { note: 'D5', label: 'D’', dur: 0.5, restBefore: 0 },
      { note: 'C5', label: 'C’', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B', dur: 0.5, restBefore: 0 },
      { note: 'C5', label: 'C’', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'city-of-sadness',
    title: '《小城大事》',
    artist: '楊千嬅',
    year: 2004,
    bpm: 78,
    lyric: '「吻下來，豁出去，這吻別似覆水」',
    notes: [
      { note: 'C5', label: 'C’', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A', dur: 1.5, restBefore: 0 },
      { note: 'C5', label: 'C’', dur: 0.5, restBefore: 0.5 },
      { note: 'E5', label: 'E’', dur: 0.5, restBefore: 0 },
      { note: 'D5', label: 'D’', dur: 1.5, restBefore: 0 },
      { note: 'A4', label: 'A', dur: 0.5, restBefore: 0.5 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'under-mount-fuji',
    title: '《富士山下》',
    artist: '陳奕迅',
    year: 2006,
    bpm: 76,
    lyric: '「誰都只得那雙手，靠擁抱亦難任你擁有」',
    notes: [
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'C5', label: 'C’', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A', dur: 1.0, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0.25 },
      { note: 'A4', label: 'A', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 1.75, restBefore: 0 }
    ]
  },
  {
    id: 'under-sakura-tree',
    title: '《櫻花樹下》',
    artist: '張敬軒',
    year: 2008,
    bpm: 74,
    lyric: '「還記得櫻花正開，還未懂跟你示愛」',
    notes: [
      { note: 'G3', label: 'G,', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 1.5, restBefore: 0 },
      { note: 'E3', label: 'E,', dur: 0.5, restBefore: 0.5 },
      { note: 'B3', label: 'B,', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'B3', label: 'B,', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'wedding-card-street',
    title: '《囍帖街》',
    artist: '謝安琪',
    year: 2008,
    bpm: 76,
    lyric: '「忘掉種過的花，重新的出發，放棄理想吧」',
    notes: [
      { note: 'G3', label: 'G,', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 1.0, restBefore: 0 },
      { note: 'G3', label: 'G,', dur: 0.5, restBefore: 0.5 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 1.0, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0.5 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'A3', label: 'A,', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'forever-young',
    title: '《青春常駐》',
    artist: '張敬軒',
    year: 2014,
    bpm: 72,
    lyric: '「叮噹可否不要老，伴我長高」',
    notes: [
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 1.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0.5 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'say-i-love-you',
    title: '《蒙著嘴說愛你》',
    artist: '姜濤',
    year: 2020,
    bpm: 96,
    lyric: '「So I say I love you，只有愛恆久不枯」',
    notes: [
      { note: 'G3', label: 'G,', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 1.25, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0.25 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 1.5, restBefore: 0 }
    ]
  },
  {
    id: 'solitude',
    title: '《一人之境》',
    artist: '林家謙',
    year: 2020,
    bpm: 82,
    lyric: '「一個人原來都可以盡興，多了人卻還沒多高興」',
    notes: [
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'C5', label: 'C’', dur: 0.5, restBefore: 0 },
      { note: 'E5', label: 'E’', dur: 0.75, restBefore: 0 },
      { note: 'D5', label: 'D’', dur: 0.75, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 1.25, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0.35 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'C5', label: 'C’', dur: 0.5, restBefore: 0 },
      { note: 'E5', label: 'E’', dur: 0.5, restBefore: 0 },
      { note: 'F5', label: 'F’', dur: 0.5, restBefore: 0 },
      { note: 'E5', label: 'E’', dur: 0.5, restBefore: 0 },
      { note: 'C5', label: 'C’', dur: 1.75, restBefore: 0 }
    ]
  },
  {
    id: 'galactic-repairman',
    title: '《銀河修理員》',
    artist: 'Dear Jane',
    year: 2020,
    bpm: 86,
    lyric: '「祝你在亂流下平安，真愛是任何形狀」',
    notes: [
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'A3', label: 'A,', dur: 1.25, restBefore: 0 },
      { note: 'A3', label: 'A,', dur: 0.5, restBefore: 0.25 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 1.75, restBefore: 0 }
    ]
  },
  {
    id: 'memory-foam',
    title: '《記憶棉》',
    artist: 'MC 張天賦',
    year: 2021,
    bpm: 74,
    lyric: '「下定決心回復單身都不覺荒涼」',
    notes: [
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.75, restBefore: 0 },
      { note: 'F4', label: 'F', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'G3', label: 'G,', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'black-glass',
    title: '《黑玻璃》',
    artist: '洪嘉豪',
    year: 2024,
    bpm: 88,
    lyric: '「沿途望出窗外 是盛放的戀愛」',
    notes: [
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E', dur: 0.5, restBefore: 0 },
      { note: 'G4', label: 'G', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 1.5, restBefore: 0 },
      { note: 'B3', label: 'B,', dur: 0.5, restBefore: 0.5 },
      { note: 'B3', label: 'B,', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'D4', label: 'D', dur: 0.5, restBefore: 0 },
      { note: 'C4', label: 'C', dur: 2.0, restBefore: 0 }
    ]
  }
];