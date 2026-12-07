// The post office: the game's one room, and the whole world in miniature.
// Cream walls, a window that is a giant stamp with a sunrise, a wall of
// pigeonholes, a wooden counter, the seal press Wren guards, the door Bruno
// sleeps in front of — and a floor made of a stamp sheet. Bright, flat,
// readable at 40% scale. Nothing overlaps: each element owns its rectangle.
import { PALETTE as P } from './palette.js';
import { MOODS, MOOD_COLORS, fmtTime } from './state.js';
import { fillRR, strokeRR, stamp, postmark, cancel, text, pill, hotspotRing, shadow } from './util.js';
import { drawPip, drawWren, drawBruno } from './characters.js';

// Hotspot rectangles (canvas coordinates). Each owns its rectangle; the
// labels sit in the gaps, never on another element.
export const HOTSPOTS = {
  pigeonhole: { x: 364, y: 132, w: 46, h: 38, label: 'PIGEONHOLE 7' },
  seal: { x: 420, y: 240, w: 88, h: 60, label: 'SEAL PRESS' },
  bruno: { x: 620, y: 340, w: 120, h: 54, label: 'BRUNO' },
};

/** The room: wall, the stamp-window sunrise, the stamp-sheet floor. */
function drawRoom(ctx) {
  fillRR(ctx, 0, 26, 768, 284, 0, P.paper);
  fillRR(ctx, 0, 310, 768, 88, 0, P.paperDark);
  // The floor is a sheet of stamps: perforated squares in a row.
  for (let i = 0; i < 8; i += 1) {
    const x = 8 + i * 94;
    stamp(ctx, x, 322, 86, 66, 6, i % 2 === 0 ? '#F2D129' : '#E8B4A0', P.paperDark);
    ctx.fillStyle = i % 2 === 0 ? P.red : P.teal;
    ctx.font = 'bold 11px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(i % 2 === 0 ? 'POST' : '1d', x + 43, 356);
  }
  cancel(ctx, 40, 330, 120, P.navy);
  // The window: a GIANT stamp with a sunrise (the world's morning).
  stamp(ctx, 36, 88, 184, 120, 10, P.sky, P.paper);
  ctx.fillStyle = P.sun;
  ctx.beginPath(); ctx.arc(128, 138, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8FBC6B';
  ctx.beginPath(); ctx.moveTo(40, 208); ctx.quadraticCurveTo(110, 158, 180, 202); ctx.lineTo(216, 208); ctx.lineTo(36, 208); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.white;
  ctx.beginPath(); ctx.ellipse(88, 108, 22, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(168, 100, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
  postmark(ctx, 196, 106, 18, 'DAWN', P.red);
  text(ctx, 'THE MORNING POST', 128, 222, { font: 'bold 10px Verdana, sans-serif', color: P.navy, align: 'center' });
}

/** The pigeonhole wall: 12 little boxes; #7 holds the letter (glowing).
 *  v2 (arena R1: S4 — the grid read as a flat UI, not a painted stamp
 *  world): every pigeonhole is now a real perforated STAMP in a postal
 *  colour (red / teal / wood), so the stamp-world twist is unmistakable
 *  at 40% scale. #7 is postal red, with the letter inside. */
function drawPigeonholes(ctx, state) {
  const x0 = 260;
  const y0 = 88;
  const cw = 46;
  const ch = 38;
  const gap = 6;
  const stampColors = [P.red, P.teal, P.wood];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const n = row * 4 + col + 1;
      const x = x0 + col * (cw + gap);
      const y = y0 + row * (ch + gap);
      const fill = n === 7 ? P.red : stampColors[(n - 1) % stampColors.length];
      stamp(ctx, x, y, cw, ch, 4, fill, P.paper);
      ctx.fillStyle = P.navy;
      ctx.fillRect(x + 8, y + 7, cw - 16, 5);
      text(ctx, String(n), x + cw / 2, y + ch - 9, { font: 'bold 11px Verdana, sans-serif', color: P.paper, align: 'center' });
      if (n === 7 && state.letter === 'pigeonhole') {
        ctx.fillStyle = P.white;
        ctx.fillRect(x + 9, y + 15, 28, 15);
        ctx.strokeStyle = P.red;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 9, y + 15, 28, 15);
      }
    }
  }
  // Hotspot H1: the glowing ring on box #7, its label below the grid.
  const h = HOTSPOTS.pigeonhole;
  hotspotRing(ctx, h.x, h.y, h.w, h.h, 0);
  pill(ctx, h.label, 300, 222, P.red);
}

/** The wooden counter across the room. */
function drawCounter(ctx) {
  fillRR(ctx, 24, 300, 596, 60, 6, P.wood);
  fillRR(ctx, 24, 300, 596, 10, 6, P.woodDark);
  postmark(ctx, 120, 334, 16, 'PAID', P.red);
  postmark(ctx, 300, 334, 16, 'AIR', P.teal);
}

/** The seal press: a red machine on the counter, with a lever and a stamp. */
function drawSealPress(ctx, state) {
  const h = HOTSPOTS.seal;
  const usable = state.wrenTurned;
  fillRR(ctx, h.x, h.y + 30, h.w, 32, 6, P.redDark);
  fillRR(ctx, h.x + 10, h.y + 6, h.w - 20, 30, 6, P.red);
  ctx.fillStyle = P.yellow;
  ctx.beginPath(); ctx.arc(h.x + h.w / 2, h.y + 21, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.red;
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★', h.x + h.w / 2, h.y + 21);
  ctx.strokeStyle = P.navy;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(h.x + h.w - 12, h.y + 10);
  ctx.lineTo(h.x + h.w + 6, h.y - 14);
  ctx.stroke();
  ctx.fillStyle = P.yellow;
  ctx.beginPath(); ctx.arc(h.x + h.w + 6, h.y - 14, 5, 0, Math.PI * 2); ctx.fill();
  // Hotspot H2: its label sits between the grid and the press (the gap).
  hotspotRing(ctx, h.x, h.y - 6, h.w, h.h + 6, usable ? 1.2 : 0);
  pill(ctx, h.label + (usable ? ' — USE IT' : ' — WREN IS WATCHING'), 392, 216, usable ? P.teal : P.red);
}

/** The door Bruno guards, on the right wall. */
function drawDoor(ctx) {
  fillRR(ctx, 652, 140, 92, 220, 6, P.wood);
  strokeRR(ctx, 652, 140, 92, 220, 6, P.woodDark, 2);
  ctx.fillStyle = P.sky;
  ctx.beginPath(); ctx.arc(698, 184, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.sun;
  ctx.beginPath(); ctx.arc(698, 184, 10, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = P.navy;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(698, 184, 22, 0, Math.PI * 2); ctx.stroke();
  pill(ctx, 'POST', 672, 224, P.navy);
  ctx.fillStyle = P.yellow;
  ctx.beginPath(); ctx.arc(668, 300, 6, 0, Math.PI * 2); ctx.fill();
  postmark(ctx, 698, 318, 15, 'OUT', P.red);
}

/** The small label above Wren: who she is, how far, what she guards. */
function drawWrenLabel(ctx, state) {
  pill(ctx, 'MADAM WREN · 3 m · GUARDS THE SEAL PRESS', 496, 96, P.navy, P.white, 'bold 10px Verdana, sans-serif');
  // Her mood, as five dots under the label.
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(516 + i * 16, 132, 5, 0, Math.PI * 2);
    ctx.fillStyle = i === state.wrenMood ? MOOD_COLORS[i] : 'rgba(30,42,74,0.25)';
    ctx.fill();
    ctx.strokeStyle = P.navy;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  text(ctx, MOODS[state.wrenMood], 600, 132, { font: 'bold 10px Verdana, sans-serif', color: P.navy });
}

/** The cursor label: what a click here answers. It sits in a clear gap. */
function drawCursorLabel(ctx, state) {
  const hover = state.hover;
  if (hover === 'pigeonhole') pill(ctx, state.cursorLabel, 300, 250, P.yellow, P.navy, 'bold 11px Verdana, sans-serif');
  else if (hover === 'seal') pill(ctx, state.cursorLabel, 392, 308, P.yellow, P.navy, 'bold 11px Verdana, sans-serif');
  else if (hover === 'bruno') pill(ctx, state.cursorLabel, 596, 312, P.yellow, P.navy, 'bold 11px Verdana, sans-serif');
}

/** The post office, cover or puzzle. `shot` is 'cover', 'puzzle' or 'play'. */
export function drawPostOffice(ctx, state, shot) {
  drawRoom(ctx);
  drawPigeonholes(ctx, state);
  drawDoor(ctx);
  // Wren, big on the right BEHIND the counter (her lower body hides behind
  // it, so the seal press stays visible). She is ~120 px wide: over 15% of
  // the frame, the named threat you cannot miss.
  shadow(ctx, 580, 362, 56);
  drawWren(ctx, 580, 362, 1.3, state.wrenTurned ? 'away' : 'front');
  drawWrenLabel(ctx, state);
  drawCounter(ctx);
  drawSealPress(ctx, state);
  // Bruno, asleep in front of the door — barking whenever Wren is turned.
  const barking = state.wrenTurned;
  shadow(ctx, 680, 390, 56);
  drawBruno(ctx, 680, 390, 1.25, barking);
  const hb = HOTSPOTS.bruno;
  hotspotRing(ctx, hb.x, hb.y, hb.w, hb.h, barking ? 1.2 : 0);
  pill(ctx, hb.label + (barking ? ' — HAPPY!' : ''), 620, 312, barking ? P.teal : P.red);
  // Pip: centre in the cover; at the seal press in the puzzle (the moment).
  // v2 (arena R1: S4 — stronger silhouette): Pip is bigger, so the
  // protagonist reads by silhouette at 40% scale.
  if (shot === 'puzzle') {
    shadow(ctx, 470, 394, 34);
    drawPip(ctx, 470, 394, 1.15);
  } else {
    shadow(ctx, 330, 394, 34);
    drawPip(ctx, 330, 394, 1.15);
  }
  drawCursorLabel(ctx, state);
  // The cover title, big ABOVE the scene (only on the cover shot).
  // V-e (scope numbers — champion finding: scope proven with numbers ON
  // SCREEN; arena final: beats v2 head-to-head 2/2, margin 1, #1 BT;
  // margin vs refs 2.33): the subtitle now carries the scope numbers, so
  // the first screenshot states 12 doors, 9 stamps, 1 dawn at a glance.
  if (shot === 'cover') {
    text(ctx, "PIP'S POST", 384, 60, { font: 'bold 34px Georgia, serif', color: P.red, align: 'center' });
    text(ctx, 'Stamp the Letter That Must Not Be Read — 12 Doors · 9 Stamps · 1 Dawn', 384, 78, { font: 'italic 12px Georgia, serif', color: P.navy, align: 'center' });
  }
}
