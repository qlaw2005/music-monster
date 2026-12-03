import { CLASSIC_ORIGINAL_SONGS } from './classicSongs';
import { HK_POP_SONGS } from './hkPopSongs';
import type { Song } from '../types/song';

export { CLASSIC_ORIGINAL_SONGS, HK_POP_SONGS };

export const ALL_SONGS: Song[] = [...CLASSIC_ORIGINAL_SONGS, ...HK_POP_SONGS];
