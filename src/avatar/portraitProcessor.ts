import { getPalette } from '../data/animalPalettes';
import type { EyePosition, SpeciesId } from '../types/avatar';

export interface ProcessedPortraitResult {
  canvas: HTMLCanvasElement;
  leftEye: EyePosition;
  rightEye: EyePosition;
  isWinking: boolean;
  winkSide: 'left' | 'right';
  speciesName: string;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

export function rebuildAnimalFurPortrait(
  img: HTMLImageElement,
  species: SpeciesId,
  rotation: number,
  flipH: boolean
): ProcessedPortraitResult {
  const SIZE = 220;
  const work = document.createElement('canvas');
  work.width = SIZE;
  work.height = SIZE;
  const wctx = work.getContext('2d')!;

  const isRotatedSideways = rotation === 90 || rotation === 270;
  const srcW = isRotatedSideways ? img.height : img.width;
  const srcH = isRotatedSideways ? img.width : img.height;
  const coverScale = Math.max(SIZE / srcW, SIZE / srcH);

  wctx.save();
  wctx.translate(SIZE / 2, SIZE / 2);
  wctx.rotate((rotation * Math.PI) / 180);
  if (flipH) wctx.scale(-1, 1);
  wctx.drawImage(
    img,
    (-img.width * coverScale) / 2,
    (-img.height * coverScale) / 2,
    img.width * coverScale,
    img.height * coverScale
  );
  wctx.restore();

  const imgData = wctx.getImageData(0, 0, SIZE, SIZE);
  const src = imgData.data;

  const lumArr = new Float32Array(SIZE * SIZE);
  let minLum = 255;
  let maxLum = 0;
  for (let i = 0; i < SIZE * SIZE; i++) {
    const p = i * 4;
    const l = 0.299 * src[p] + 0.587 * src[p + 1] + 0.114 * src[p + 2];
    lumArr[i] = l;
    if (l < minLum) minLum = l;
    if (l > maxLum) maxLum = l;
  }
  const lumRange = Math.max(40, maxLum - minLum);

  const findEyeCentroid = (xStart: number, xEnd: number, yStart: number, yEnd: number) => {
    let sumX = 0;
    let sumY = 0;
    let sumW = 0;
    for (let y = yStart; y < yEnd; y++) {
      for (let x = xStart; x < xEnd; x++) {
        const normL = (lumArr[y * SIZE + x] - minLum) / lumRange;
        if (normL < 0.34) {
          const w = Math.pow(0.38 - normL, 2);
          sumX += x * w;
          sumY += y * w;
          sumW += w;
        }
      }
    }
    return {
      x: sumW > 0 ? sumX / sumW / SIZE : (xStart + xEnd) / (2 * SIZE),
      y: sumW > 0 ? sumY / sumW / SIZE : (yStart + yEnd) / (2 * SIZE),
      darkMass: sumW,
    };
  };

  const yEyeTop = Math.floor(SIZE * 0.32);
  const yEyeBot = Math.floor(SIZE * 0.54);
  const leftScan = findEyeCentroid(Math.floor(SIZE * 0.22), Math.floor(SIZE * 0.46), yEyeTop, yEyeBot);
  const rightScan = findEyeCentroid(Math.floor(SIZE * 0.54), Math.floor(SIZE * 0.78), yEyeTop, yEyeBot);

  const leftEye: EyePosition = {
    x: Math.max(0.24, Math.min(0.45, leftScan.x)),
    y: Math.max(0.34, Math.min(0.54, leftScan.y)),
  };
  const rightEye: EyePosition = {
    x: Math.max(0.55, Math.min(0.76, rightScan.x)),
    y: Math.max(0.34, Math.min(0.54, rightScan.y)),
  };

  const ratio = (leftScan.darkMass + 0.01) / (rightScan.darkMass + 0.01);
  let isWinking = false;
  let winkSide: 'left' | 'right' = 'right';
  if (ratio > 2.35) {
    isWinking = true;
    winkSide = 'left';
  } else if (ratio < 0.42) {
    isWinking = true;
    winkSide = 'right';
  }

  const pal = getPalette(species);
  const furBaseRgb = hexToRgb(pal.furBase);
  const furLightRgb = hexToRgb(pal.furLight);
  const furShadowRgb = hexToRgb(pal.furShadow);
  const inkRgb = { r: 74, g: 55, b: 40 };

  const dst = new Uint8ClampedArray(src.length);

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const idx = y * SIZE + x;
      const p = idx * 4;

      let normL = Math.max(0, Math.min(1, (lumArr[idx] - minLum) / lumRange));
      normL = normL * normL * (3 - 2 * normL);

      let fr: number;
      let fg: number;
      let fb: number;
      if (normL < 0.5) {
        const t = normL * 2;
        fr = furShadowRgb.r * (1 - t) + furBaseRgb.r * t;
        fg = furShadowRgb.g * (1 - t) + furBaseRgb.g * t;
        fb = furShadowRgb.b * (1 - t) + furBaseRgb.b * t;
      } else {
        const t = (normL - 0.5) * 2;
        fr = furBaseRgb.r * (1 - t) + furLightRgb.r * t;
        fg = furBaseRgb.g * (1 - t) + furLightRgb.g * t;
        fb = furBaseRgb.b * (1 - t) + furLightRgb.b * t;
      }

      let contourStrength = 0;
      if (x > 1 && x < SIZE - 2 && y > 1 && y < SIZE - 2) {
        const gx =
          -lumArr[(y - 1) * SIZE + (x - 1)] +
          lumArr[(y - 1) * SIZE + (x + 1)] -
          2 * lumArr[y * SIZE + (x - 1)] +
          2 * lumArr[y * SIZE + (x + 1)] -
          lumArr[(y + 1) * SIZE + (x - 1)] +
          lumArr[(y + 1) * SIZE + (x + 1)];
        const gy =
          -lumArr[(y - 1) * SIZE + (x - 1)] -
          2 * lumArr[(y - 1) * SIZE + x] -
          lumArr[(y - 1) * SIZE + (x + 1)] +
          lumArr[(y + 1) * SIZE + (x - 1)] +
          2 * lumArr[(y + 1) * SIZE + x] +
          lumArr[(y + 1) * SIZE + (x + 1)];
        const grad = Math.sqrt(gx * gx + gy * gy);
        if (grad > 110) {
          contourStrength = Math.min(0.82, (grad - 110) / 360);
        }
      }

      dst[p] = Math.round(fr * (1 - contourStrength) + inkRgb.r * contourStrength);
      dst[p + 1] = Math.round(fg * (1 - contourStrength) + inkRgb.g * contourStrength);
      dst[p + 2] = Math.round(fb * (1 - contourStrength) + inkRgb.b * contourStrength);
      dst[p + 3] = 255;
    }
  }

  wctx.putImageData(new ImageData(dst, SIZE, SIZE), 0, 0);

  return {
    canvas: work,
    leftEye,
    rightEye,
    isWinking,
    winkSide,
    speciesName: pal.name,
  };
}
