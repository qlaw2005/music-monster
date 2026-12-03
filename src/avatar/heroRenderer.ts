import { getPalette } from '../data/animalPalettes';
import type { AvatarConfig } from '../types/avatar';
import type { SoundMode } from '../types/song';

export interface HeroRenderConfig extends AvatarConfig {
  furColorizedPortrait: CanvasImageSource | null;
  soundMode: SoundMode;
}

export function drawSeamlessChibiHero(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cfg: HeroRenderConfig,
  showEyeHandles = false
): void {
  ctx.clearRect(0, 0, w, h);

  const pal = getPalette(cfg.species);
  const ink = '#4a3728';
  const lineW = Math.max(2.6, w * 0.019);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const cx = w * 0.48;
  const bodyY = h * 0.78;
  const headCenterY = h * 0.44;
  const headR = w * 0.275;

  // 1. Plush Animal Body & Tail
  ctx.save();
  ctx.fillStyle = pal.furBase;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineW;

  if (cfg.species === 'momonga') {
    ctx.beginPath();
    ctx.ellipse(cx - w * 0.22, bodyY - h * 0.04, w * 0.14, h * 0.22, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  [-1, 1].forEach((dir) => {
    ctx.beginPath();
    ctx.ellipse(cx + dir * w * 0.1, h * 0.91, w * 0.075, h * 0.045, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  ctx.beginPath();
  ctx.ellipse(cx, bodyY, w * 0.19, h * 0.145, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = pal.scarf;
  ctx.beginPath();
  ctx.ellipse(cx, bodyY - h * 0.075, w * 0.145, h * 0.042, 0, 0, Math.PI);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 2. Chibi Animal Head (Strictly 0° upright alignment, NO square box)
  ctx.save();
  ctx.translate(cx, headCenterY);

  ctx.fillStyle = pal.earOuter;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineW;

  if (cfg.species === 'usagi') {
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.translate(dir * headR * 0.42, -headR * 0.72);
      ctx.rotate(dir * 0.13);
      ctx.beginPath();
      ctx.ellipse(0, -headR * 0.56, headR * 0.22, headR * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.earInner;
      ctx.beginPath();
      ctx.ellipse(0, -headR * 0.54, headR * 0.11, headR * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  } else if (cfg.species === 'hachiware') {
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.translate(dir * headR * 0.62, -headR * 0.68);
      ctx.rotate(dir * 0.3);
      ctx.beginPath();
      ctx.moveTo(-headR * 0.3, headR * 0.18);
      ctx.lineTo(0, -headR * 0.54);
      ctx.lineTo(headR * 0.3, headR * 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.earInner;
      ctx.beginPath();
      ctx.moveTo(-headR * 0.16, headR * 0.1);
      ctx.lineTo(0, -headR * 0.34);
      ctx.lineTo(headR * 0.16, headR * 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  } else if (cfg.species === 'momonga') {
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.translate(dir * headR * 0.76, -headR * 0.6);
      ctx.rotate(dir * 0.4);
      ctx.beginPath();
      ctx.ellipse(0, 0, headR * 0.36, headR * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.earInner;
      ctx.beginPath();
      ctx.ellipse(0, 0, headR * 0.2, headR * 0.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  } else {
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.arc(dir * headR * 0.68, -headR * 0.68, headR * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.earInner;
      ctx.beginPath();
      ctx.arc(dir * headR * 0.68, -headR * 0.68, headR * 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.earOuter;
    });
  }

  const headGrad = ctx.createRadialGradient(
    -headR * 0.25,
    -headR * 0.32,
    headR * 0.08,
    0,
    0,
    headR * 1.15
  );
  headGrad.addColorStop(0, pal.furLight);
  headGrad.addColorStop(0.75, pal.furBase);
  headGrad.addColorStop(1, pal.furShadow);
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, headR * 1.1, headR * 0.94, 0, 0, Math.PI * 2);
  ctx.fill();

  if (cfg.species === 'usagi' || cfg.species === 'momonga') {
    ctx.fillStyle = pal.furBase;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.arc(dir * headR * 1.04, headR * 0.14, headR * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(dir * headR * 0.98, headR * 0.3, headR * 0.18, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  if (cfg.furColorizedPortrait && cfg.likeness > 0) {
    const faceLayer = document.createElement('canvas');
    const boxD = Math.ceil(headR * 2.4);
    faceLayer.width = boxD;
    faceLayer.height = boxD;
    const fctx = faceLayer.getContext('2d')!;
    const mid = boxD / 2;

    fctx.save();
    fctx.beginPath();
    fctx.ellipse(mid, mid, headR * 1.04, headR * 0.89, 0, 0, Math.PI * 2);
    fctx.clip();

    const drawD = headR * 2.15 * (cfg.zoom || 1);
    const dx = mid + ((cfg.panX || 0) / 50) * headR * 0.65 - drawD / 2;
    const dy = mid + ((cfg.panY || 0) / 50) * headR * 0.65 - drawD / 2;
    fctx.drawImage(cfg.furColorizedPortrait, dx, dy, drawD, drawD);

    fctx.globalCompositeOperation = 'destination-in';
    const feather = fctx.createRadialGradient(mid, mid, headR * 0.42, mid, mid, headR * 0.98);
    feather.addColorStop(0, 'rgba(0,0,0,1)');
    feather.addColorStop(0.75, 'rgba(0,0,0,0.88)');
    feather.addColorStop(1, 'rgba(0,0,0,0)');
    fctx.fillStyle = feather;
    fctx.fillRect(0, 0, boxD, boxD);
    fctx.restore();

    ctx.save();
    ctx.globalAlpha = cfg.likeness;
    ctx.drawImage(faceLayer, -mid, -mid);
    ctx.restore();
  }

  if (cfg.species === 'hachiware' && pal.partedColor) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, headR * 1.09, headR * 0.93, 0, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = pal.partedColor;
    ctx.beginPath();
    ctx.moveTo(-headR * 1.15, -headR * 0.98);
    ctx.lineTo(0, -headR * 0.98);
    ctx.lineTo(-headR * 0.03, -headR * 0.34);
    ctx.quadraticCurveTo(-headR * 0.56, -headR * 0.22, -headR * 1.15, -headR * 0.05);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(headR * 1.15, -headR * 0.98);
    ctx.lineTo(0, -headR * 0.98);
    ctx.lineTo(headR * 0.03, -headR * 0.34);
    ctx.quadraticCurveTo(headR * 0.56, -headR * 0.22, headR * 1.15, -headR * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.strokeStyle = ink;
  ctx.lineWidth = lineW;
  ctx.beginPath();
  ctx.ellipse(0, 0, headR * 1.1, headR * 0.94, 0, 0, Math.PI * 2);
  ctx.stroke();

  const lx = ((cfg.leftEye ? cfg.leftEye.x : 0.36) - 0.5) * headR * 2.05;
  const ly = ((cfg.leftEye ? cfg.leftEye.y : 0.45) - 0.5) * headR * 1.85;
  const rx = ((cfg.rightEye ? cfg.rightEye.x : 0.64) - 0.5) * headR * 2.05;
  const ry = ((cfg.rightEye ? cfg.rightEye.y : 0.45) - 0.5) * headR * 1.85;

  ctx.fillStyle = 'rgba(255, 130, 165, 0.58)';
  ctx.beginPath();
  ctx.ellipse(lx - headR * 0.16, ly + headR * 0.22, headR * 0.17, headR * 0.095, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(rx + headR * 0.16, ry + headR * 0.22, headR * 0.17, headR * 0.095, 0, 0, Math.PI * 2);
  ctx.fill();

  const drawOneChibiEye = (ex: number, ey: number, isWink: boolean) => {
    if (isWink) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(2.6, w * 0.022);
      ctx.beginPath();
      ctx.moveTo(ex - headR * 0.12, ey + headR * 0.04);
      ctx.lineTo(ex, ey - headR * 0.07);
      ctx.lineTo(ex + headR * 0.12, ey + headR * 0.04);
      ctx.stroke();
    } else {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.ellipse(ex, ey, headR * 0.115, headR * 0.145, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - headR * 0.032, ey - headR * 0.052, headR * 0.048, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex + headR * 0.035, ey + headR * 0.048, headR * 0.022, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawOneChibiEye(lx, ly, cfg.isWinking && cfg.winkSide === 'left');
  drawOneChibiEye(rx, ry, cfg.isWinking && cfg.winkSide === 'right');

  const eyeMidX = (lx + rx) / 2;
  const eyeMidY = (ly + ry) / 2;

  if (cfg.species === 'usagi') {
    ctx.fillStyle = '#ff7aa2';
    ctx.beginPath();
    ctx.moveTo(eyeMidX - headR * 0.06, eyeMidY + headR * 0.12);
    ctx.lineTo(eyeMidX + headR * 0.06, eyeMidY + headR * 0.12);
    ctx.lineTo(eyeMidX, eyeMidY + headR * 0.19);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = cfg.species === 'hachiware' ? '#ff7aa2' : ink;
    ctx.beginPath();
    ctx.ellipse(eyeMidX, eyeMidY + headR * 0.14, headR * 0.06, headR * 0.042, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(2.1, w * 0.017);
  ctx.beginPath();
  ctx.arc(eyeMidX - headR * 0.072, eyeMidY + headR * 0.23, headR * 0.072, 0.1 * Math.PI, 0.95 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(eyeMidX + headR * 0.072, eyeMidY + headR * 0.23, headR * 0.072, 0.05 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();

  if (cfg.species === 'hachiware') {
    [-1, 1].forEach((dir) => {
      [-1, 1].forEach((row) => {
        ctx.beginPath();
        ctx.moveTo(dir * headR * 0.72, eyeMidY + headR * (0.1 + row * 0.09));
        ctx.lineTo(dir * headR * 1.05, eyeMidY + headR * (0.06 + row * 0.11));
        ctx.stroke();
      });
    });
  }

  if (showEyeHandles) {
    [
      { label: 'L', x: lx, y: ly },
      { label: 'R', x: rx, y: ry },
    ].forEach((hnd) => {
      ctx.fillStyle = 'rgba(255, 207, 86, 0.92)';
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hnd.x, hnd.y, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1f2937';
      ctx.font = '900 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(hnd.label, hnd.x, hnd.y + 0.5);
    });
  }

  ctx.restore();

  // 3. Plush Paws & Species Signature Weapon
  ctx.save();
  ctx.fillStyle = pal.furBase;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineW;

  ctx.beginPath();
  ctx.arc(cx - w * 0.19, bodyY - h * 0.01, w * 0.055, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const px = cx + w * 0.22;
  const py = bodyY - h * 0.02;
  ctx.beginPath();
  ctx.arc(px, py, w * 0.055, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (cfg.soundMode === 'harp') {
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = lineW * 1.2;
    ctx.beginPath();
    ctx.moveTo(px + w * 0.04, py + h * 0.08);
    ctx.lineTo(px + w * 0.04, py - h * 0.16);
    ctx.quadraticCurveTo(px + w * 0.19, py - h * 0.12, px + w * 0.15, py + h * 0.05);
    ctx.closePath();
    ctx.stroke();
  } else if (cfg.species === 'usagi') {
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = lineW * 1.25;
    ctx.beginPath();
    ctx.moveTo(px + w * 0.02, py + h * 0.11);
    ctx.lineTo(px + w * 0.14, py - h * 0.22);
    ctx.stroke();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(px + w * 0.14, py - h * 0.23, w * 0.045, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (cfg.species === 'hachiware' || cfg.species === 'chiikawa') {
    const forkColor = cfg.species === 'hachiware' ? '#3b82f6' : '#ec4899';
    ctx.strokeStyle = forkColor;
    ctx.lineWidth = lineW * 1.15;
    ctx.beginPath();
    ctx.moveTo(px + w * 0.03, py + h * 0.1);
    ctx.lineTo(px + w * 0.13, py - h * 0.17);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px + w * 0.14, py - h * 0.21, w * 0.055, 0.15 * Math.PI, 1.15 * Math.PI);
    ctx.stroke();
  } else {
    ctx.strokeStyle = ink;
    ctx.lineWidth = lineW;
    ctx.beginPath();
    ctx.moveTo(px + w * 0.03, py + h * 0.08);
    ctx.lineTo(px + w * 0.13, py - h * 0.16);
    ctx.stroke();
    ctx.fillStyle = '#ffcf56';
    ctx.beginPath();
    ctx.arc(px + w * 0.14, py - h * 0.18, w * 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
