// Canvas helpers: the drawing verbs every scene shares. The stamp twist lives
// here — perforated edges, round postmarks and cancellation waves — so the
// whole world reads as postage, not as flat shapes.
import { PALETTE as P } from './palette.js';

/** Rounded-rect path (does not fill or stroke). */
export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/** Fill a rounded rect. */
export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

/** Stroke a rounded rect. */
export function strokeRR(ctx, x, y, w, h, r, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  rr(ctx, x, y, w, h, r);
  ctx.stroke();
}

/**
 * A postage stamp: a filled rounded rect with perforation holes punched along
 * its border (paper-coloured dots), so the shape reads as a stamp at a glance.
 * `hole` is the paper colour showing through (the page behind the stamp).
 */
export function stamp(ctx, x, y, w, h, r, fill, hole = P.paper) {
  fillRR(ctx, x, y, w, h, r, fill);
  const gap = 11;
  ctx.fillStyle = hole;
  for (let px = x + gap; px < x + w - 4; px += gap) {
    ctx.beginPath(); ctx.arc(px, y + 2.5, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px, y + h - 2.5, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  for (let py = y + gap; py < y + h - 4; py += gap) {
    ctx.beginPath(); ctx.arc(x + 2.5, py, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + w - 2.5, py, 2.6, 0, Math.PI * 2); ctx.fill();
  }
}

/** A round postmark: a double ring with a short word across it. */
export function postmark(ctx, x, y, r, word, color = P.red) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(x, y, r - 5, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = `bold ${Math.max(7, r * 0.34)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(word, x, y);
}

/** Cancellation waves: three wavy lines, the way a post office cancels a stamp. */
export function cancel(ctx, x, y, w, color = P.navy) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.55;
  for (let row = 0; row < 3; row += 1) {
    ctx.beginPath();
    for (let px = 0; px <= w; px += 6) {
      const py = y + row * 7 + Math.sin(px / 9) * 3;
      if (px === 0) ctx.moveTo(x + px, py);
      else ctx.lineTo(x + px, py);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** Text with one call: font, colour, alignment, optional max width. */
export function text(ctx, str, x, y, { font = '16px Georgia, serif', color = P.ink, align = 'left', baseline = 'alphabetic', maxWidth = undefined } = {}) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if (maxWidth === undefined) ctx.fillText(str, x, y);
  else ctx.fillText(str, x, y, maxWidth);
}

/** A small pill label: coloured capsule with white bold text. */
export function pill(ctx, str, x, y, bg, fg = P.white, font = 'bold 11px Verdana, sans-serif') {
  ctx.font = font;
  const w = ctx.measureText(str).width + 16;
  const h = 20;
  ctx.fillStyle = bg;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x + w / 2, y + h / 2 + 0.5);
  return w;
}

/** A glowing hotspot ring: a bright yellow outline with a soft halo. */
export function hotspotRing(ctx, x, y, w, h, pulse = 0) {
  const glow = 0.55 + 0.35 * Math.sin(pulse);
  ctx.save();
  ctx.globalAlpha = glow * 0.35;
  ctx.fillStyle = P.yellow;
  rr(ctx, x - 6, y - 6, w + 12, h + 12, 12);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = P.yellow;
  ctx.lineWidth = 3;
  rr(ctx, x, y, w, h, 10);
  ctx.stroke();
  ctx.strokeStyle = P.navy;
  ctx.lineWidth = 1;
  rr(ctx, x + 2, y + 2, w - 4, h - 4, 8);
  ctx.stroke();
  ctx.restore();
}

/** A solid shadow ellipse under a character or object. */
export function shadow(ctx, cx, y, rx, color = 'rgba(30,42,74,0.18)') {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx, y, rx, rx * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();
}
