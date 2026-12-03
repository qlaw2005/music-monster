export type SpeciesId = 'usagi' | 'hachiware' | 'chiikawa' | 'momonga';

export interface EyePosition {
  x: number;
  y: number;
}

export interface AnimalPalette {
  id: SpeciesId;
  name: string;
  furBase: string;
  furLight: string;
  furShadow: string;
  earOuter: string;
  earInner: string;
  partedColor?: string;
  scarf: string;
}

export interface AvatarConfig {
  species: SpeciesId;
  likeness: number;
  zoom: number;
  panX: number;
  panY: number;
  leftEye: EyePosition;
  rightEye: EyePosition;
  isWinking: boolean;
  winkSide: 'left' | 'right';
  headTiltRad: number;
  headDataUrl: string | null;
}

export interface StudioDraft {
  species: SpeciesId;
  likeness: number;
  zoom: number;
  panX: number;
  panY: number;
  rotation: number;
  flipH: boolean;
  eyeAdjustMode: boolean;
  leftEye: EyePosition;
  rightEye: EyePosition;
  sourceImg: HTMLImageElement | null;
  processedCanvas: HTMLCanvasElement | null;
}
