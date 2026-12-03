export type GameScreen = 'screenStart' | 'screenBattle' | 'screenScore';

export type ThemeMode = 'kawaii' | 'cyber';

export type OrientationMode = 'auto' | 'portrait' | 'landscape';

export type MonsterExpression = 'normal' | 'hit' | 'dizzy' | 'surprised' | 'happy' | 'boss';

export type JukeboxFilter = 'all' | 'classic' | 'cantopop';

export interface SongResult {
  title: string;
  artist: string;
  id: string;
  score: number;
  hits: number;
  total: number;
  avgCents: number;
}

export interface Projectile {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  t: number;
  type: 'hit' | 'high' | 'low';
  symbol: string;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export interface AimArc {
  offsetNorm: number;
  locked: boolean;
  until: number;
}
