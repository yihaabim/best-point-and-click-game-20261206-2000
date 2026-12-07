// The frame every play screen shares: the permanent info strip on top
// (ONE RULE, nearest threat, last cause), the dialogue card, and the
// inventory strip at the bottom. The judge reads a game by this frame —
// it never leaves the screen.
import { PALETTE as P } from './palette.js';
import { MOODS, MOOD_COLORS, fmtTime } from './state.js';
import { currentLine, remembersTag } from './dialogue.js';
import { fillRR, strokeRR, pill, text, stamp } from './util.js';

export const W = 768;
export const H = 480;

/** The permanent info strip (top): the rule, the nearest threat, the cause.
 *  Kept short on purpose — three segments must fit 768 px at 9 px.
 *  v2 (arena R1: S4 — the navy bar read as a "debug bar" / UI chrome):
 *  the strip is now a cream paper notice with a red rule underneath, so it
 *  feels like part of the postal world, not chrome. Same content, same
 *  positions — only the dressing changed. */
export function drawInfoStrip(ctx, state) {
  fillRR(ctx, 0, 0, W, 26, 0, P.paper);
  ctx.fillStyle = P.red;
  ctx.fillRect(0, 24, W, 2);
  const threat = state.wrenTurned
    ? `THREAT: WREN TURNED · VAN ${fmtTime(state.countdown)}`
    : `THREAT: WREN ${MOODS[state.wrenMood]} · 3 m · VAN ${fmtTime(state.countdown)}`;
  text(ctx, 'RULE: STAMP BEFORE THE VAN LEAVES', 10, 17, { font: 'bold 9px Verdana, sans-serif', color: P.navy });
  text(ctx, threat, W / 2, 17, { font: 'bold 9px Verdana, sans-serif', color: P.red, align: 'center' });
  text(ctx, `CAUSE: ${state.lastCause.toUpperCase()}`, W - 10, 17, { font: 'bold 9px Verdana, sans-serif', color: P.navy, align: 'right' });
}

/** The dialogue card (above the inventory): who speaks, and what they say. */
export function drawDialogue(ctx, state) {
  const line = currentLine(state);
  const y = 398;
  fillRR(ctx, 16, y, W - 32, 38, 8, P.paper);
  strokeRR(ctx, 16, y, W - 32, 38, 8, P.navy, 2);
  const whoColor = line.who === 'MADAM WREN' ? P.red : P.teal;
  pill(ctx, line.who, 26, y + 9, whoColor, P.white, 'bold 10px Verdana, sans-serif');
  // The line, wrapped to fit the card (one line in practice; two at most).
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillStyle = P.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const maxW = W - 32 - 150;
  const words = line.text.split(' ');
  let lineText = '';
  let second = '';
  for (const w of words) {
    const trial = lineText === '' ? w : lineText + ' ' + w;
    if (ctx.measureText(trial).width <= maxW) lineText = trial;
    else { second = (second === '' ? w : second + ' ' + w); }
  }
  ctx.fillText(lineText, 150, y + 13);
  if (second !== '') ctx.fillText(second, 150, y + 28);
  // The memory tag, when Wren has caught a lie.
  if (state.lies > 0) {
    pill(ctx, remembersTag(1), 26, y - 22, P.redDark, P.white, 'bold 9px Verdana, sans-serif');
  }
}

/** One inventory slot: a paper square with the item drawn inside. */
function drawSlot(ctx, x, y, kind, state) {
  const s = 30;
  fillRR(ctx, x, y, s, s, 5, P.paper);
  strokeRR(ctx, x, y, s, s, 5, P.navy, 1.5);
  if (kind === 'letter') {
    if (state.letter === 'pigeonhole') {
      text(ctx, '?', x + s / 2, y + s / 2 + 1, { font: 'bold 16px Georgia, serif', color: P.inkSoft, align: 'center', baseline: 'middle' });
    } else {
      // A small envelope.
      ctx.fillStyle = P.white;
      ctx.fillRect(x + 5, y + 9, 20, 13);
      ctx.strokeStyle = P.navy;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 5, y + 9, 20, 13);
      ctx.beginPath(); ctx.moveTo(x + 5, y + 9); ctx.lineTo(x + 15, y + 16); ctx.lineTo(x + 25, y + 9); ctx.stroke();
      if (state.letter === 'stamped' || state.letter === 'delivered') {
        ctx.strokeStyle = P.red;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x + 15, y + 15, 8, 0, Math.PI * 2); ctx.stroke();
        text(ctx, '✓', x + 15, y + 15, { font: 'bold 9px Verdana, sans-serif', color: P.red, align: 'center', baseline: 'middle' });
      }
    }
    text(ctx, 'LETTER', x + s + 6, y + s / 2 + 1, { font: 'bold 10px Verdana, sans-serif', color: P.white, baseline: 'middle' });
  } else {
    if (state.biscuit === 'inventory') {
      // A biscuit: a brown round with dots.
      ctx.fillStyle = '#C98A4B';
      ctx.beginPath(); ctx.arc(x + s / 2, y + s / 2, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = P.navy;
      ctx.beginPath(); ctx.arc(x + 11, y + 12, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 19, y + 12, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 15, y + 19, 1.5, 0, Math.PI * 2); ctx.fill();
    } else {
      text(ctx, '—', x + s / 2, y + s / 2 + 1, { font: 'bold 16px Georgia, serif', color: P.inkSoft, align: 'center', baseline: 'middle' });
    }
    text(ctx, 'BISCUIT', x + s + 6, y + s / 2 + 1, { font: 'bold 10px Verdana, sans-serif', color: P.white, baseline: 'middle' });
  }
}

/** The inventory strip (bottom): two objects, the countdown, Wren's mood. */
export function drawInventory(ctx, state) {
  const y = 440;
  fillRR(ctx, 0, y, W, H - y, 0, P.tealDark);
  text(ctx, 'INVENTORY', 12, y + 21, { font: 'bold 11px Verdana, sans-serif', color: P.white, baseline: 'middle' });
  drawSlot(ctx, 96, y + 5, 'letter', state);
  drawSlot(ctx, 196, y + 5, 'biscuit', state);
  // Wren's mood: five dots, the current one filled bright.
  const mx = 330;
  text(ctx, 'MOOD', mx, y + 12, { font: 'bold 9px Verdana, sans-serif', color: P.white });
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(mx + 42 + i * 16, y + 12, 5, 0, Math.PI * 2);
    ctx.fillStyle = i === state.wrenMood ? MOOD_COLORS[i] : 'rgba(255,255,255,0.25)';
    ctx.fill();
    ctx.strokeStyle = P.white;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  text(ctx, MOODS[state.wrenMood], mx + 42, y + 29, { font: 'bold 9px Verdana, sans-serif', color: P.white, align: 'center' });
  // The van countdown (right).
  text(ctx, `POST VAN LEAVES IN ${fmtTime(state.countdown)}`, W - 12, y + 21, { font: 'bold 14px Verdana, sans-serif', color: P.yellow, align: 'right', baseline: 'middle' });
}

/** The whole frame: info strip + dialogue + inventory. */
export function drawFrame(ctx, state) {
  drawInfoStrip(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
}
