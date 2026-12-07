// Boot and the one loop: the game moves between three screens (the post
// office, the round map, the end screen). Clicks answer hotspots; the van's
// countdown ticks once a second; Wren's 30 s window ticks with it.
//
// ?shot=cover|puzzle|round|end stages that scene instead of running the loop,
// paints it twice and sets window.__shotReady for a screenshot.
import { createState } from './state.js';
import { createInput } from './input.js';
import { drawFrame, W, H } from './render.js';
import { drawPostOffice } from './postOffice.js';
import { drawRoundMap } from './roundMap.js';
import { drawEndScreen } from './endScreen.js';
import { stageShot } from './shots.js';
import { hotspotAt, cursorFor, useHotspot } from './puzzles.js';

const STEP = 1 / 60;
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
canvas.width = W;
canvas.height = H;
const ctx = canvas.getContext('2d');

/** Paint the current state (and the shot name, for the cover/puzzle variants). */
function draw(state, shotName) {
  if (state.screen === 'roundMap') drawRoundMap(ctx, state);
  else if (state.screen === 'end') drawEndScreen(ctx, state);
  else drawPostOffice(ctx, state, shotName || 'play');
  drawFrame(ctx, state);
}

function runShot(name) {
  const { shot: shotName, state } = stageShot(name);
  let painted = 0;
  function paint() {
    draw(state, shotName);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const state = createState();
  let accumulator = 0;
  let last = performance.now();
  let secondAcc = 0;

  const input = createInput(canvas, (x, y) => {
    if (state.screen !== 'postOffice') return;
    const id = hotspotAt(x, y);
    if (id) useHotspot(state, id);
  });

  function tickSecond() {
    if (state.countdown > 0) state.countdown -= 1;
    if (state.wrenWindow > 0) {
      state.wrenWindow -= 1;
      if (state.wrenWindow === 0) {
        state.wrenTurned = false;
        state.wrenMood = Math.max(0, state.wrenMood - 1);
        state.dialogue = 'wrenGuard';
        state.lastCause = 'The window closed';
      }
    }
    if (state.countdown === 0 && !state.delivered) {
      state.screen = 'end';
      state.grade = 'C';
      state.dialogue = 'wrenGuard';
      state.lastCause = 'The van left without the letter';
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    // Hover: the cursor label follows the hotspot under the mouse.
    if (state.screen === 'postOffice' && input.mouse.inside) {
      const id = hotspotAt(input.mouse.x, input.mouse.y);
      state.hover = id;
      state.cursorLabel = id ? cursorFor(state, id) : '';
    }
    // Tab: from the end screen, to the round map (the next round).
    if (input.pressed('Tab') && state.screen === 'end') {
      state.screen = 'roundMap';
      state.dialogue = 'pipRound';
    }
    if (input.pressed('Tab') && state.screen === 'roundMap') {
      state.screen = 'postOffice';
    }
    while (accumulator >= STEP) {
      accumulator -= STEP;
      secondAcc += STEP;
      if (secondAcc >= 1) {
        secondAcc -= 1;
        tickSecond();
      }
    }
    draw(state, 'play');
  }

  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
