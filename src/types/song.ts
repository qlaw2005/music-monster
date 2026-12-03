export type SongCategory = 'classic' | 'cantopop';

export type PlaylistMode = 'classic5' | 'all20' | 'canto15' | 'classicOpener' | 'custom';

export type SoundMode = 'vocal' | 'piano' | 'harp';

export type ToneEngine = 'piano' | 'harp';

export type InstrumentLayout = 'piano16' | 'piano25' | 'harp';

export interface SongNoteInput {
  note: string;
  label?: string;
  dur?: number;
  restBefore?: number;
}

export interface Song {
  id: string;
  category: SongCategory;
  title: string;
  artist: string;
  timeSig: string;
  bpm: number;
  lyric: string;
  notes: SongNoteInput[];
}

export interface ParsedNote {
  note: string;
  raw: string;
  letter: string;
  sharp: boolean;
  octave: number;
  midi: number;
  dur: number;
  restBefore: number;
  solfege: string;
  phrase: number;
}
