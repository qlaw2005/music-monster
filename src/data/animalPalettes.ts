import type { AnimalPalette, SpeciesId } from '../types/avatar';

export const ANIMAL_PALETTES: Record<SpeciesId, AnimalPalette> = {
  usagi: {
    id: 'usagi',
    name: '🐰 兔仔 (Usagi)',
    furBase: '#ffe066',
    furLight: '#fff0a5',
    furShadow: '#ebb83a',
    earOuter: '#ffe066',
    earInner: '#ffb8c6',
    scarf: '#ff7aa2',
  },
  hachiware: {
    id: 'hachiware',
    name: '🐱 貓咪 (Hachiware)',
    furBase: '#fffdf8',
    furLight: '#ffffff',
    furShadow: '#f0ece1',
    earOuter: '#7496b8',
    earInner: '#ffb8c6',
    partedColor: '#7496b8',
    scarf: '#60a5fa',
  },
  chiikawa: {
    id: 'chiikawa',
    name: '🐹 吉伊卡哇 (Chiikawa)',
    furBase: '#fcf6ec',
    furLight: '#ffffff',
    furShadow: '#efe4d4',
    earOuter: '#fcf6ec',
    earInner: '#ffb5c8',
    scarf: '#ff7aa2',
  },
  momonga: {
    id: 'momonga',
    name: '🐿️ 飛鼠小桃 (Momonga)',
    furBase: '#f8fbff',
    furLight: '#ffffff',
    furShadow: '#e2e8f0',
    earOuter: '#f8fbff',
    earInner: '#93c5fd',
    scarf: '#a78bfa',
  },
};

export function getPalette(speciesId: SpeciesId): AnimalPalette {
  return ANIMAL_PALETTES[speciesId] || ANIMAL_PALETTES.chiikawa;
}
