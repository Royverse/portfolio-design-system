// Copied unchanged from portfolio-v1, src/components/WorkShowcase.js (drawWonderwave).
import { field } from './cardArt.js';

export function drawWonderwave(ctx, w, h, t) {
  field(ctx, w, h, '#97FEED', w * 0.5, h * 0.5);

  const tx = w * 0.72 + Math.sin(t * 1.2) * 6;
  const ty = h * 0.45 + Math.cos(t * 1.5) * 12;
  const tr = h * 0.16 + Math.sin(t * 2) * 3;

  const wx = w * 0.22 + Math.sin(t * 1.1) * 8;
  const wy = h * 0.65 + Math.cos(t * 0.9) * 6;

  const palmBaseX = wx + w * 0.06;
  const palmBaseY = wy - h * 0.08;

  const thumbBaseX = wx + w * 0.02;
  const thumbBaseY = wy - h * 0.05;
  const thumbMidX = thumbBaseX + w * 0.03;
  const thumbMidY = thumbBaseY - h * 0.03;
  const thumbTipX = thumbMidX + w * 0.02;
  const thumbTipY = thumbMidY + h * 0.01;

  const indexBaseX = palmBaseX + w * 0.02;
  const indexBaseY = palmBaseY - h * 0.06;
  const indexMidX = indexBaseX + w * 0.07;
  const indexMidY = indexBaseY - h * 0.08;
  const indexTipX = indexMidX + w * 0.08 + Math.sin(t * 5) * 2;
  const indexTipY = indexMidY - h * 0.08 + Math.cos(t * 5) * 2;

  const middleBaseX = palmBaseX + w * 0.005;
  const middleBaseY = palmBaseY - h * 0.065;
  const middleMidX = middleBaseX + w * 0.03;
  const middleMidY = middleBaseY - h * 0.02;
  const middleTipX = middleMidX + w * 0.02;
  const middleTipY = middleMidY + h * 0.02;

  const ringBaseX = palmBaseX - w * 0.01;
  const ringBaseY = palmBaseY - h * 0.06;
  const ringMidX = ringBaseX + w * 0.025;
  const ringMidY = ringBaseY - h * 0.01;
  const ringTipX = ringMidX + w * 0.015;
  const ringTipY = ringMidY + h * 0.03;

  const pinkyBaseX = palmBaseX - w * 0.022;
  const pinkyBaseY = palmBaseY - h * 0.05;
  const pinkyMidX = pinkyBaseX + w * 0.02;
  const pinkyMidY = pinkyBaseY - h * 0.005;
  const pinkyTipX = pinkyMidX + w * 0.01;
  const pinkyTipY = pinkyMidY + h * 0.035;

  ctx.strokeStyle = 'rgba(151, 254, 237, 0.4)';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(wx, wy);
  ctx.lineTo(thumbBaseX, thumbBaseY);
  ctx.moveTo(wx, wy);
  ctx.lineTo(palmBaseX - w * 0.025, palmBaseY);
  ctx.lineTo(palmBaseX + w * 0.02, palmBaseY);
  ctx.lineTo(wx, wy);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(thumbBaseX, thumbBaseY);
  ctx.lineTo(thumbMidX, thumbMidY);
  ctx.lineTo(thumbTipX, thumbTipY);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(151, 254, 237, 0.75)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(indexBaseX, indexBaseY);
  ctx.lineTo(indexMidX, indexMidY);
  ctx.lineTo(indexTipX, indexTipY);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(151, 254, 237, 0.3)';
  ctx.lineWidth = 1.5;
  [[middleBaseX, middleBaseY, middleMidX, middleMidY, middleTipX, middleTipY],
   [ringBaseX, ringBaseY, ringMidX, ringMidY, ringTipX, ringTipY],
   [pinkyBaseX, pinkyBaseY, pinkyMidX, pinkyMidY, pinkyTipX, pinkyTipY]].forEach(([bx, by, mx, my, tx, ty]) => {
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(mx, my);
    ctx.lineTo(tx, ty);
    ctx.stroke();
  });

  const joints = [
    [wx, wy], [thumbBaseX, thumbBaseY], [thumbMidX, thumbMidY], [thumbTipX, thumbTipY],
    [indexBaseX, indexBaseY], [indexMidX, indexMidY], [indexTipX, indexTipY],
    [middleBaseX, middleBaseY], [middleMidX, middleMidY], [middleTipX, middleTipY],
    [ringBaseX, ringBaseY], [ringMidX, ringMidY], [ringTipX, ringTipY],
    [pinkyBaseX, pinkyBaseY], [pinkyMidX, pinkyMidY], [pinkyTipX, pinkyTipY]
  ];
  joints.forEach(([jx, jy], idx) => {
    ctx.beginPath();
    ctx.arc(jx, jy, idx === 6 ? 4 : 2.5, 0, Math.PI * 2);
    ctx.fillStyle = idx === 6 ? '#ffffff' : '#97FEED';
    ctx.shadowColor = '#97FEED';
    ctx.shadowBlur = idx === 6 ? 10 : 0;
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  ctx.strokeStyle = 'rgba(151, 254, 237, 0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(tx, ty, tr, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(tx, ty, tr * (0.4 + Math.abs(Math.sin(t * 2.5)) * 0.25), 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(151, 254, 237, 0.08)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(151, 254, 237, 0.25)';
  ctx.stroke();

  ctx.strokeStyle = 'rgba(151, 254, 237, 0.2)';
  ctx.beginPath();
  ctx.moveTo(tx - tr * 1.3, ty); ctx.lineTo(tx - tr * 0.7, ty);
  ctx.moveTo(tx + tr * 0.7, ty); ctx.lineTo(tx + tr * 1.3, ty);
  ctx.moveTo(tx, ty - tr * 1.3); ctx.lineTo(tx, ty - tr * 0.7);
  ctx.moveTo(tx, ty + tr * 0.7); ctx.lineTo(tx, ty + tr * 1.3);
  ctx.stroke();

  const dx = tx - indexTipX;
  const dy = ty - indexTipY;

  const waveColors = ['rgba(151, 254, 237, 0.85)', 'rgba(53, 162, 159, 0.6)', 'rgba(224, 64, 251, 0.45)'];
  const waveWidths = [1.8, 3.2, 0.8];
  const waveFreqs = [4.5, 3.0, 6.0];
  const waveAmps = [15, 22, 10];

  waveColors.forEach((color, idx) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = waveWidths[idx];
    ctx.beginPath();
    ctx.moveTo(indexTipX, indexTipY);

    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const p = i / steps;
      const cx = indexTipX + dx * p;
      const cy = indexTipY + dy * p;

      const angle = Math.atan2(dy, dx);
      const px = -Math.sin(angle);
      const py = Math.cos(angle);

      const env = Math.sin(p * Math.PI);
      const waveVal = Math.sin(p * Math.PI * waveFreqs[idx] - t * 12 + idx * 2) * waveAmps[idx] * env;

      ctx.lineTo(cx + px * waveVal, cy + py * waveVal);
    }
    ctx.stroke();
  });

  ctx.fillStyle = 'rgba(151, 254, 237, 0.8)';
  for (let i = 0; i < 4; i++) {
    const angle = t * 3 + i * (Math.PI / 2);
    const px = tx + Math.cos(angle) * (tr + Math.sin(t * 10 + i) * 6);
    const py = ty + Math.sin(angle) * (tr + Math.sin(t * 10 + i) * 6);
    ctx.beginPath();
    ctx.arc(px, py, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}
