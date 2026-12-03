import type { Song } from "../types/song";

export const CLASSIC_ORIGINAL_SONGS: Song[] = [
  {
    id: 'theme-de-la-sonate',
    category: 'classic',
    title: 'Theme de la sonate',
    artist: 'W.A. Mozart (K.331 原調)',
    timeSig: '6/4',
    bpm: 92,
    lyric: '「6拍4原調：B4(1拍半) C5(半拍) B4(1拍) D5(2拍) D5(1拍) ｜ A4(1拍半) B4(半拍) A4(1拍) C5(2拍) C5(1拍)」',
    notes: [
      { note: 'B4', label: 'B4', dur: 1.5, restBefore: 0 },
      { note: 'C5', label: 'C5', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B4', dur: 1.0, restBefore: 0 },
      { note: 'D5', label: 'D5', dur: 2.0, restBefore: 0 },
      { note: 'D5', label: 'D5', dur: 1.0, restBefore: 0 },
      { note: 'A4', label: 'A4', dur: 1.5, restBefore: 0.25 },
      { note: 'B4', label: 'B4', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A4', dur: 1.0, restBefore: 0 },
      { note: 'C5', label: 'C5', dur: 2.0, restBefore: 0 },
      { note: 'C5', label: 'C5', dur: 1.0, restBefore: 0 }
    ]
  },
  {
    id: 'always-with-me',
    category: 'classic',
    title: 'Always with me (永遠同在)',
    artist: '木村弓 / 久石讓 (原調)',
    timeSig: '3/4',
    bpm: 96,
    lyric: '「3拍4原調：F5(半拍) G5(半拍) ｜ A5(半拍) F5(半拍) C6(1拍半) A5(半拍) ｜ G5(1拍) C6(1拍) G5(1拍)」',
    notes: [
      { note: 'F5', label: 'F5', dur: 0.5, restBefore: 0 },
      { note: 'G5', label: 'G5', dur: 0.5, restBefore: 0 },
      { note: 'A5', label: 'A5', dur: 0.5, restBefore: 0.25 },
      { note: 'F5', label: 'F5', dur: 0.5, restBefore: 0 },
      { note: 'C6', label: 'C6', dur: 1.5, restBefore: 0 },
      { note: 'A5', label: 'A5', dur: 0.5, restBefore: 0 },
      { note: 'G5', label: 'G5', dur: 1.0, restBefore: 0.25 },
      { note: 'C6', label: 'C6', dur: 1.0, restBefore: 0 },
      { note: 'G5', label: 'G5', dur: 1.0, restBefore: 0 }
    ]
  },
  {
    id: 'country-dance',
    category: 'classic',
    title: 'Country Dance',
    artist: 'Traditional Folk (原調)',
    timeSig: '2/4',
    bpm: 104,
    lyric: '「2拍4原調：D5(16分) C5(16分) | B4 D5 G5 D5 ｜ E5 C5 A4 A4(16分) G4(16分) ｜ F#4 A4 D5 A4 | B4(1拍半)」',
    notes: [
      { note: 'D5', label: 'D5', dur: 0.25, restBefore: 0 },
      { note: 'C5', label: 'C5', dur: 0.25, restBefore: 0 },
      { note: 'B4', label: 'B4', dur: 0.5, restBefore: 0.15 },
      { note: 'D5', label: 'D5', dur: 0.5, restBefore: 0 },
      { note: 'G5', label: 'G5', dur: 0.5, restBefore: 0 },
      { note: 'D5', label: 'D5', dur: 0.5, restBefore: 0 },
      { note: 'E5', label: 'E5', dur: 0.5, restBefore: 0.2 },
      { note: 'C5', label: 'C5', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A4', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A4', dur: 0.25, restBefore: 0 },
      { note: 'G4', label: 'G4', dur: 0.25, restBefore: 0 },
      { note: 'F#4', label: 'F#4', dur: 0.5, restBefore: 0.2 },
      { note: 'A4', label: 'A4', dur: 0.5, restBefore: 0 },
      { note: 'D5', label: 'D5', dur: 0.5, restBefore: 0 },
      { note: 'A4', label: 'A4', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B4', dur: 1.5, restBefore: 0.15 }
    ]
  },
  {
    id: 'do-re-mi',
    category: 'classic',
    title: 'Do Re Mi',
    artist: 'Richard Rodgers (原調)',
    timeSig: '4/4',
    bpm: 112,
    lyric: '「4/4原調：C4(1拍半) D4(半拍) E4(1拍半) C4(半拍) ｜ E4(1拍) C4(1拍) E4(2拍)」',
    notes: [
      { note: 'C4', label: 'C4', dur: 1.5, restBefore: 0 },
      { note: 'D4', label: 'D4', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E4', dur: 1.5, restBefore: 0 },
      { note: 'C4', label: 'C4', dur: 0.5, restBefore: 0 },
      { note: 'E4', label: 'E4', dur: 1.0, restBefore: 0.25 },
      { note: 'C4', label: 'C4', dur: 1.0, restBefore: 0 },
      { note: 'E4', label: 'E4', dur: 2.0, restBefore: 0 }
    ]
  },
  {
    id: 'a-whole-new-world',
    category: 'classic',
    title: 'A whole new world',
    artist: 'Alan Menken (原調)',
    timeSig: '4/4',
    bpm: 84,
    lyric: '「4/4原調：B4(半拍) C5(1拍) E5(1拍) | D5(4拍) ｜ (休1拍半) B4(半拍) C5(1拍) E5(1拍) ｜ D5(半拍) A4(1拍) C5(1拍) B4(半拍) B4(半拍)」',
    notes: [
      { note: 'B4', label: 'B4', dur: 0.5, restBefore: 0 },
      { note: 'C5', label: 'C5', dur: 1.0, restBefore: 0 },
      { note: 'E5', label: 'E5', dur: 1.0, restBefore: 0 },
      { note: 'D5', label: 'D5', dur: 4.0, restBefore: 0.15 },
      { note: 'B4', label: 'B4', dur: 0.5, restBefore: 1.5 },
      { note: 'C5', label: 'C5', dur: 1.0, restBefore: 0 },
      { note: 'E5', label: 'E5', dur: 1.0, restBefore: 0 },
      { note: 'D5', label: 'D5', dur: 0.5, restBefore: 0.2 },
      { note: 'A4', label: 'A4', dur: 1.0, restBefore: 0 },
      { note: 'C5', label: 'C5', dur: 1.0, restBefore: 0 },
      { note: 'B4', label: 'B4', dur: 0.5, restBefore: 0 },
      { note: 'B4', label: 'B4', dur: 0.5, restBefore: 0 }
    ]
  }
];
