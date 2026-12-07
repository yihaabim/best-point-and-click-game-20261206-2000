// The characters, drawn from shapes alone — no images. Each one reads by
// silhouette at 40% scale: Pip's pointed ears and big RED bag, Wren's round
// glasses and wide round body, Bruno's floppy ears and curled sleep.
// (x, y) is the centre of the feet; s scales the whole figure.
import { PALETTE as P } from './palette.js';
import { fillRR, text } from './util.js';

/** Pip, the young cat courier: orange tabby, tilted postal cap, big RED bag. */
export function drawPip(ctx, x, y, s = 1) {
  const u = s; // unit
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(u, u);
  // Tail (behind the body).
  ctx.strokeStyle = P.cat;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -18);
  ctx.quadraticCurveTo(-34, -34, -26, -58);
  ctx.stroke();
  // Legs.
  ctx.fillStyle = P.catDark;
  fillRR(ctx, -14, -14, 9, 14, 4, P.catDark);
  fillRR(ctx, 5, -14, 9, 14, 4, P.catDark);
  // Body.
  ctx.fillStyle = P.cat;
  ctx.beginPath(); ctx.ellipse(0, -34, 20, 24, 0, 0, Math.PI * 2); ctx.fill();
  // Belly patch.
  ctx.fillStyle = P.paper;
  ctx.beginPath(); ctx.ellipse(0, -28, 11, 15, 0, 0, Math.PI * 2); ctx.fill();
  // Head.
  ctx.fillStyle = P.cat;
  ctx.beginPath(); ctx.arc(0, -66, 20, 0, Math.PI * 2); ctx.fill();
  // Pointed ears.
  ctx.fillStyle = P.cat;
  ctx.beginPath(); ctx.moveTo(-16, -78); ctx.lineTo(-20, -98); ctx.lineTo(-4, -84); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(16, -78); ctx.lineTo(20, -98); ctx.lineTo(4, -84); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E8A0A0';
  ctx.beginPath(); ctx.moveTo(-15, -80); ctx.lineTo(-17, -92); ctx.lineTo(-8, -83); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(15, -80); ctx.lineTo(17, -92); ctx.lineTo(8, -83); ctx.closePath(); ctx.fill();
  // Eyes (big, forward).
  ctx.fillStyle = P.white;
  ctx.beginPath(); ctx.arc(-8, -68, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(8, -68, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.navy;
  ctx.beginPath(); ctx.arc(-8, -68, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(8, -68, 2.6, 0, Math.PI * 2); ctx.fill();
  // Nose + whiskers.
  ctx.fillStyle = '#D96A6A';
  ctx.beginPath(); ctx.moveTo(-3, -60); ctx.lineTo(3, -60); ctx.lineTo(0, -56); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = P.navy;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-14, -60); ctx.lineTo(-26, -62); ctx.moveTo(-14, -57); ctx.lineTo(-26, -55); ctx.moveTo(14, -60); ctx.lineTo(26, -62); ctx.moveTo(14, -57); ctx.lineTo(26, -55); ctx.stroke();
  // Tilted postal cap (navy, with a gold band).
  ctx.save();
  ctx.translate(2, -84);
  ctx.rotate(-0.22);
  ctx.fillStyle = P.navy;
  ctx.beginPath(); ctx.ellipse(0, 0, 17, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.yellow;
  fillRR(ctx, -17, -3, 34, 4, 2, P.yellow);
  ctx.restore();
  // The big RED mail bag, slung over the shoulder.
  ctx.save();
  ctx.translate(-2, -30);
  ctx.rotate(0.06);
  ctx.strokeStyle = P.yellowDark;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-16, -22); ctx.lineTo(14, -34); ctx.stroke();
  ctx.fillStyle = P.red;
  fillRR(ctx, -20, -14, 40, 30, 5, P.red);
  ctx.fillStyle = P.redDark;
  fillRR(ctx, -20, -14, 40, 7, 5, P.redDark);
  // A white envelope peeking out of the bag.
  ctx.fillStyle = P.white;
  ctx.save();
  ctx.translate(6, -16);
  ctx.rotate(0.12);
  ctx.fillRect(-9, -5, 18, 12);
  ctx.strokeStyle = P.navy;
  ctx.lineWidth = 1;
  ctx.strokeRect(-9, -5, 18, 12);
  ctx.beginPath(); ctx.moveTo(-9, -5); ctx.lineTo(0, 2); ctx.lineTo(9, -5); ctx.stroke();
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

/** Madam Wren, the old owl postmistress: wide round body, round glasses,
 *  feather tufts. `facing` is 'front' (guarding) or 'away' (turned to Bruno). */
export function drawWren(ctx, x, y, s = 1, facing = 'front') {
  const u = s;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(u, u);
  // Feet.
  ctx.fillStyle = '#E8A13C';
  ctx.beginPath(); ctx.ellipse(-16, -4, 9, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(16, -4, 9, 4, 0, 0, Math.PI * 2); ctx.fill();
  // Wide round body.
  ctx.fillStyle = P.owl;
  ctx.beginPath(); ctx.ellipse(0, -58, 46, 58, 0, 0, Math.PI * 2); ctx.fill();
  // Belly feathers (lighter scallops).
  ctx.fillStyle = '#8A7A66';
  for (let row = 0; row < 3; row += 1) {
    for (let col = -1; col <= 1; col += 1) {
      ctx.beginPath();
      ctx.ellipse(col * 16, -34 - row * 18, 10, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Wings.
  ctx.fillStyle = P.owlDark;
  ctx.beginPath(); ctx.ellipse(-42, -52, 12, 34, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(42, -52, 12, 34, -0.35, 0, Math.PI * 2); ctx.fill();
  if (facing === 'away') {
    // Turned away: the back of the head, tufts, no face — she is watching Bruno.
    ctx.fillStyle = P.owlDark;
    ctx.beginPath(); ctx.moveTo(-14, -108); ctx.lineTo(-18, -128); ctx.lineTo(-2, -114); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(14, -108); ctx.lineTo(18, -128); ctx.lineTo(2, -114); ctx.closePath(); ctx.fill();
    ctx.fillStyle = P.owl;
    ctx.beginPath(); ctx.arc(0, -104, 26, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }
  // Feather tufts.
  ctx.fillStyle = P.owlDark;
  ctx.beginPath(); ctx.moveTo(-14, -108); ctx.lineTo(-18, -128); ctx.lineTo(-2, -114); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(14, -108); ctx.lineTo(18, -128); ctx.lineTo(2, -114); ctx.closePath(); ctx.fill();
  // Big round eyes.
  ctx.fillStyle = P.white;
  ctx.beginPath(); ctx.arc(-15, -88, 12, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(15, -88, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.navy;
  ctx.beginPath(); ctx.arc(-15, -88, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(15, -88, 5, 0, Math.PI * 2); ctx.fill();
  // Round glasses (the thing that makes her Wren).
  ctx.strokeStyle = P.navy;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(-15, -88, 14.5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(15, -88, 14.5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-1, -88); ctx.lineTo(1, -88); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-29, -88); ctx.lineTo(-38, -84); ctx.moveTo(29, -88); ctx.lineTo(38, -84); ctx.stroke();
  // Beak.
  ctx.fillStyle = '#E8A13C';
  ctx.beginPath(); ctx.moveTo(-5, -74); ctx.lineTo(5, -74); ctx.lineTo(0, -64); ctx.closePath(); ctx.fill();
  // A small red scarf — the postmistress's badge of office.
  ctx.fillStyle = P.red;
  fillRR(ctx, -24, -52, 48, 10, 5, P.red);
  ctx.restore();
}

/** Bruno, the guard dog asleep in front of the door. `barking` opens his
 *  mouth and lifts his tail; asleep, he snores a soft "Zzz". */
export function drawBruno(ctx, x, y, s = 1, barking = false) {
  const u = s;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(u, u);
  // Curled body (lying down).
  ctx.fillStyle = P.dog;
  ctx.beginPath(); ctx.ellipse(0, -16, 42, 18, 0, 0, Math.PI * 2); ctx.fill();
  // Back leg + tail.
  ctx.fillStyle = P.dogDark;
  ctx.beginPath(); ctx.ellipse(-34, -14, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = P.dog;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (barking) { ctx.moveTo(38, -18); ctx.quadraticCurveTo(52, -34, 48, -48); }
  else { ctx.moveTo(38, -14); ctx.quadraticCurveTo(50, -10, 54, -18); }
  ctx.stroke();
  // Head.
  ctx.fillStyle = P.dog;
  ctx.beginPath(); ctx.arc(38, -34, 17, 0, Math.PI * 2); ctx.fill();
  // Floppy ears.
  ctx.fillStyle = P.dogDark;
  ctx.beginPath(); ctx.ellipse(26, -40, 6, 12, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(50, -40, 6, 12, -0.4, 0, Math.PI * 2); ctx.fill();
  // Snout.
  ctx.fillStyle = '#C49A6C';
  ctx.beginPath(); ctx.ellipse(48, -28, 10, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.navy;
  ctx.beginPath(); ctx.arc(54, -31, 3, 0, Math.PI * 2); ctx.fill();
  if (barking) {
    // Eyes open, mouth open, sound marks.
    ctx.fillStyle = P.white;
    ctx.beginPath(); ctx.arc(34, -38, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(44, -38, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.navy;
    ctx.beginPath(); ctx.arc(34, -38, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(44, -38, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.redDark;
    ctx.beginPath(); ctx.ellipse(48, -22, 6, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = P.navy;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(60, -52); ctx.lineTo(66, -58); ctx.moveTo(64, -44); ctx.lineTo(72, -48); ctx.stroke();
    text(ctx, 'WOOF!', 18, -66, { font: 'bold 13px Verdana, sans-serif', color: P.red, align: 'center' });
  } else {
    // Eyes closed (asleep), a soft Zzz.
    ctx.strokeStyle = P.navy;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(34, -38, 4, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(44, -38, 4, Math.PI, Math.PI * 2); ctx.stroke();
    text(ctx, 'Z', 58, -58, { font: 'bold 12px Verdana, sans-serif', color: P.inkSoft });
    text(ctx, 'z', 66, -68, { font: 'bold 10px Verdana, sans-serif', color: P.inkSoft });
    text(ctx, 'z', 72, -76, { font: 'bold 8px Verdana, sans-serif', color: P.inkSoft });
  }
  ctx.restore();
}
