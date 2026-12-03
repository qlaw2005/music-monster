import type { MonsterExpression } from '../types/game';

export function renderMonsterCharacter(
  canvas: HTMLCanvasElement | null,
  expr: MonsterExpression = 'normal',
  isBoss = false
): void {
  try {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const ink = '#4a3728';
    const lineW = Math.max(2.8, w * 0.022);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const cx = w * 0.5;
    const cy = h * 0.56;
    const r = w * 0.32;

    ctx.fillStyle = isBoss ? '#facc15' : '#fda4af';
    ctx.strokeStyle = ink;
    ctx.lineWidth = lineW;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(cx + dir * r * 0.45, cy - r * 0.72);
      ctx.lineTo(cx + dir * r * 0.72, cy - r * 1.18);
      ctx.lineTo(cx + dir * r * 0.85, cy - r * 0.58);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    ctx.fillStyle = isBoss ? '#c084fc' : '#93c5fd';
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.05, r * 0.96, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.25, r * 0.62, r * 0.46, 0, 0, Math.PI * 2);
    ctx.fill();

    const eyeY = cy - r * 0.14;
    const eyeX = r * 0.36;

    if (expr === 'dizzy') {
      [-1, 1].forEach((dir) => {
        const ex = cx + dir * eyeX;
        ctx.beginPath();
        ctx.moveTo(ex - dir * 8, eyeY - 7);
        ctx.lineTo(ex + dir * 6, eyeY);
        ctx.lineTo(ex - dir * 8, eyeY + 7);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.22, r * 0.16, 0, Math.PI, true);
      ctx.stroke();
    } else if (expr === 'surprised') {
      [-1, 1].forEach((dir) => {
        const ex = cx + dir * eyeX;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(ex, eyeY, r * 0.17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(ex, eyeY, r * 0.06, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.beginPath();
      ctx.ellipse(cx, cy + r * 0.22, r * 0.1, r * 0.15, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      [-1, 1].forEach((dir) => {
        const ex = cx + dir * eyeX;
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(ex, eyeY, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(ex - 3, eyeY - 3, r * 0.045, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.14, r * 0.22, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
  } catch {
    // ignore
  }
}
