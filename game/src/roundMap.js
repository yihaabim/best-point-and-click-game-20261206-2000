// The round map: the scope-proof screen. Twelve doors, each a stamp with a
// resident and a STAMPED/UNSTAMPED mark; the big scope numbers; the stamp
// album; the three routes. One glance proves the game's size.
import { PALETTE as P } from './palette.js';
import { fillRR, strokeRR, stamp, text, pill } from './util.js';

const DOORS = [
  { n: 1, name: 'LIGHTHOUSE', who: 'The Keeper', stamped: true },
  { n: 2, name: 'BAKERY', who: 'The Baker', stamped: false },
  { n: 3, name: 'FISHMONGER', who: 'The Fisher', stamped: false },
  { n: 4, name: 'CLOCKMAKER', who: 'The Tinker', stamped: true },
  { n: 5, name: 'GARDEN', who: 'The Gardener', stamped: false },
  { n: 6, name: 'SCHOOL', who: 'The Teacher', stamped: false },
  { n: 7, name: 'HARBOUR', who: 'The Sailor', stamped: true },
  { n: 8, name: 'WEAVER', who: 'The Weaver', stamped: false },
  { n: 9, name: 'BEEHIVES', who: 'The Beekeeper', stamped: false },
  { n: 10, name: 'MAP ROOM', who: 'The Cartographer', stamped: false },
  { n: 11, name: 'COTTAGE', who: 'The Midwife', stamped: false },
  { n: 12, name: 'FERRY', who: 'The Ferryman', stamped: false },
];

/** One door, drawn as a postage stamp. */
function drawDoor(ctx, x, y, w, h, door) {
  stamp(ctx, x, y, w, h, 6, door.stamped ? '#F2D129' : P.paper, P.paperDark);
  strokeRR(ctx, x, y, w, h, 6, P.navy, 1.5);
  text(ctx, String(door.n), x + 12, y + 20, { font: 'bold 16px Georgia, serif', color: P.navy });
  text(ctx, door.name, x + 34, y + 16, { font: 'bold 11px Verdana, sans-serif', color: P.navy });
  text(ctx, door.who, x + 34, y + 31, { font: 'italic 10px Georgia, serif', color: P.inkSoft });
  if (door.stamped) pill(ctx, 'STAMPED', x + w - 78, y + h - 24, P.teal, P.white, 'bold 9px Verdana, sans-serif');
  else pill(ctx, 'UNSTAMPED', x + w - 88, y + h - 24, P.red, P.white, 'bold 9px Verdana, sans-serif');
}

/** The round map screen. */
export function drawRoundMap(ctx, state) {
  fillRR(ctx, 0, 26, 768, 372, 0, P.paper);
  text(ctx, 'THE ROUND — 12 DOORS', 384, 56, { font: 'bold 26px Georgia, serif', color: P.navy, align: 'center' });
  // The scope numbers, as three big tiles.
  const tiles = [
    { big: '12', small: 'DOORS' },
    { big: '9', small: 'STAMPS' },
    { big: '1', small: 'DAWN' },
  ];
  tiles.forEach((t, i) => {
    const x = 144 + i * 170;
    stamp(ctx, x, 66, 150, 46, 8, i === 1 ? P.red : P.navy, P.paper);
    text(ctx, t.big, x + 26, 96, { font: 'bold 26px Georgia, serif', color: P.white });
    text(ctx, t.small, x + 62, 96, { font: 'bold 15px Verdana, sans-serif', color: P.white });
  });
  // The twelve doors (4 across, 3 down).
  const dw = 176;
  const dh = 56;
  const gx = 20;
  const gy = 122;
  DOORS.forEach((door, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    drawDoor(ctx, gx + col * (dw + 8), gy + row * (dh + 8), dw, dh, door);
  });
  // The stamp album: 9 slots, 3 filled.
  const ay = 306;
  fillRR(ctx, 20, ay, 728, 34, 8, P.navy);
  text(ctx, 'STAMP ALBUM', 34, ay + 22, { font: 'bold 11px Verdana, sans-serif', color: P.white });
  text(ctx, '3/9 STAMPS COLLECTED', 150, ay + 22, { font: 'bold 11px Verdana, sans-serif', color: P.yellow });
  for (let i = 0; i < 9; i += 1) {
    const x = 330 + i * 44;
    if (i < 3) {
      stamp(ctx, x, ay + 6, 36, 22, 3, P.yellow, P.navy);
      text(ctx, '★', x + 18, ay + 21, { font: 'bold 12px Georgia, serif', color: P.red, align: 'center' });
    } else {
      strokeRR(ctx, x, ay + 6, 36, 22, 3, 'rgba(255,255,255,0.5)', 1.5);
    }
  }
  // The three routes.
  const routes = [
    { name: 'FAST', desc: 'Ring every bell. Risky.' },
    { name: 'SNEAKY', desc: 'Biscuits over bells.' },
    { name: 'SCENIC', desc: 'Every door, every view.' },
  ];
  routes.forEach((r, i) => {
    const x = 20 + i * 248;
    const y = 348;
    fillRR(ctx, x, y, 232, 44, 8, i === 1 ? P.teal : P.paper);
    strokeRR(ctx, x, y, 232, 44, 8, P.navy, 1.5);
    text(ctx, r.name, x + 14, y + 19, { font: 'bold 13px Verdana, sans-serif', color: i === 1 ? P.white : P.navy });
    text(ctx, r.desc, x + 14, y + 35, { font: 'italic 11px Georgia, serif', color: i === 1 ? P.white : P.inkSoft });
    if (i === 1) pill(ctx, 'PIP’S PICK', x + 150, y + 12, P.yellow, P.navy, 'bold 9px Verdana, sans-serif');
  });
}
