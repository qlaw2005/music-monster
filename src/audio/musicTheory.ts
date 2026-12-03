import type { ParsedNote, SongNoteInput } from '../types/song';

export const NOTE_SEMITONES: Record<string, number> = {
  C: 0,
  'C#': 1,
  D: 2,
  'D#': 3,
  E: 4,
  F: 5,
  'F#': 6,
  G: 7,
  'G#': 8,
  A: 9,
  'A#': 10,
  B: 11,
};

export const SOLFEGE_MAP: Record<string, string> = {
  C: 'Do',
  'C#': 'Di',
  D: 'Re',
  'D#': 'Ri',
  E: 'Mi',
  F: 'Fa',
  'F#': 'Fi',
  G: 'Sol',
  'G#': 'Si',
  A: 'La',
  'A#': 'Li',
  B: 'Si',
};

export const NOTE_NAMES_12 = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
] as const;

export function scientificToMidi(sci: string): number {
  const m = String(sci).match(/^([A-G]#?)(\d)$/);
  if (!m) return 60;
  return (Number(m[2]) + 1) * 12 + NOTE_SEMITONES[m[1]];
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function freqToMidiFloat(freq: number): number {
  return 69 + 12 * Math.log2(freq / 440);
}

export function midiToName(midi: number): string {
  const m = Math.round(midi);
  const name = NOTE_NAMES_12[((m % 12) + 12) % 12];
  const oct = Math.floor(m / 12) - 1;
  return `${name}${oct}`;
}

export function parseSongNotesArray(notesArr: SongNoteInput[]): ParsedNote[] {
  let phraseIdx = 0;
  return notesArr.map((item, idx) => {
    if (idx > 0 && (item.restBefore || 0) > 0) phraseIdx++;
    const m = String(item.note).match(/^([A-G])(#?)(\d)$/);
    const letter = m ? m[1] : 'C';
    const sharp = m ? m[2] === '#' : false;
    const octave = m ? Number(m[3]) : 4;
    const pitchClass = letter + (sharp ? '#' : '');
    return {
      note: item.note,
      raw: item.label || item.note,
      letter,
      sharp,
      octave,
      midi: scientificToMidi(item.note),
      dur: item.dur || 0.5,
      restBefore: item.restBefore || 0,
      solfege: SOLFEGE_MAP[pitchClass] || 'Do',
      phrase: phraseIdx,
    };
  });
}

export function formatBeatLabel(dur: number): string {
  if (dur <= 0.25) return '16分';
  if (dur === 0.5) return '半拍';
  if (dur === 0.75) return '¾拍';
  if (dur === 1) return '1拍';
  if (dur === 1.5) return '1拍半';
  if (dur === 2) return '2拍';
  if (dur >= 3) return `${dur}拍`;
  return `${dur}拍`;
}
