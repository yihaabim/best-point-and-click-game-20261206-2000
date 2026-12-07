// The end screen: the delivery, the grade, the score — and the diagnosis.
// Every end screen must say WHY it took as long as it did and what to FIX,
// so the next round is better than this one.
import { PALETTE as P } from './palette.js';
import { fillRR, strokeRR, stamp, postmark, text, pill } from './util.js';

/** The end screen. */
export function drawEndScreen(ctx, state) {
  fillRR(ctx, 0, 26, 768, 372, 0, P.paper);
  text(ctx, 'DELIVERED — 09:12 TO SPARE', 384, 60, { font: 'bold 28px Georgia, serif', color: P.teal, align: 'center' });
  // The GRADE A stamp (rotated, red, unmistakable).
  ctx.save();
  ctx.translate(648, 118);
  ctx.rotate(0.18);
  postmark(ctx, 0, 0, 52, 'GRADE A', P.red);
  ctx.restore();
  text(ctx, 'THE LETTER REACHED THE LIGHTHOUSE KEEPER’S DAUGHTER', 384, 80, { font: 'italic 12px Georgia, serif', color: P.navy, align: 'center' });
  // The score breakdown.
  const sx = 36;
  const sy = 96;
  fillRR(ctx, sx, sy, 330, 108, 8, P.navy);
  text(ctx, 'SCORE', sx + 16, sy + 24, { font: 'bold 12px Verdana, sans-serif', color: P.white });
  const rows = [
    ['On time', '+2,400'],
    ['No lies', '+1,800'],
    ['Bruno happy', '+900'],
  ];
  rows.forEach((r, i) => {
    text(ctx, r[0], sx + 16, sy + 48 + i * 20, { font: '13px Georgia, serif', color: P.white });
    text(ctx, r[1], sx + 314, sy + 48 + i * 20, { font: 'bold 13px Verdana, sans-serif', color: P.yellow, align: 'right' });
  });
  // The diagnosis: why it took 3 tries, and the fix.
  const dx = 36;
  const dy = 216;
  fillRR(ctx, dx, dy, 696, 84, 8, P.paperDark);
  strokeRR(ctx, dx, dy, 696, 84, 8, P.navy, 2);
  text(ctx, 'WHY IT TOOK 3 TRIES', dx + 16, dy + 22, { font: 'bold 13px Verdana, sans-serif', color: P.red });
  text(ctx, '· you rang the bell twice (+2 min each)   · Wren’s mood dropped to SUSPICIOUS   · Bruno woke up', dx + 16, dy + 44, { font: '12px Georgia, serif', color: P.ink });
  text(ctx, 'FIX → give the biscuit FIRST, then ring ONCE', dx + 16, dy + 68, { font: 'bold 13px Verdana, sans-serif', color: P.teal });
  // How close the van came: a bar with the closest approach marked.
  const bx = 36;
  const by = 312;
  text(ctx, 'HOW CLOSE THE VAN CAME', bx, by + 14, { font: 'bold 12px Verdana, sans-serif', color: P.navy });
  fillRR(ctx, bx, by + 22, 696, 18, 9, P.paperDark);
  strokeRR(ctx, bx, by + 22, 696, 18, 9, P.navy, 1.5);
  // The van got within 0.4 m of leaving without the letter — the bar fills
  // almost to the end, and the marker shows where it stopped.
  fillRR(ctx, bx, by + 22, 660, 18, 9, P.red);
  ctx.fillStyle = P.yellow;
  ctx.beginPath();
  ctx.moveTo(bx + 660, by + 14);
  ctx.lineTo(bx + 672, by + 31);
  ctx.lineTo(bx + 648, by + 31);
  ctx.closePath();
  ctx.fill();
  text(ctx, 'CLOSEST: 0.4 m', bx + 660, by + 56, { font: 'bold 11px Verdana, sans-serif', color: P.red, align: 'center' });
  text(ctx, 'NEXT ROUND: 11 DOORS LEFT — TAB TO PLAY AGAIN', 384, by + 76, { font: 'bold 13px Verdana, sans-serif', color: P.navy, align: 'center' });
}
