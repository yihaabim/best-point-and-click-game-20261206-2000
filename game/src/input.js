// Input: the mouse (click + hover) and the keyboard (Space to start,
// Tab for the next round). The canvas reports CSS pixels; the game is
// 768 x 480, so a click is scaled into game coordinates.
import { W, H } from './render.js';

/** Create the input for a canvas. `onClick(x, y)` gets game coordinates. */
export function createInput(canvas, onClick) {
  const mouse = { x: -1, y: -1, inside: false };
  const keys = new Set();

  function toGame(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * W,
      y: ((event.clientY - rect.top) / rect.height) * H,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    const p = toGame(event);
    mouse.x = p.x;
    mouse.y = p.y;
    mouse.inside = true;
  });
  canvas.addEventListener('mouseleave', () => { mouse.inside = false; });
  canvas.addEventListener('click', (event) => {
    const p = toGame(event);
    mouse.x = p.x;
    mouse.y = p.y;
    onClick(p.x, p.y);
  });
  window.addEventListener('keydown', (event) => {
    keys.add(event.code);
    if (event.code === 'Tab') event.preventDefault();
  });
  window.addEventListener('keyup', (event) => { keys.delete(event.code); });

  return {
    mouse,
    /** True once for a key pressed since the last call. */
    pressed(code) {
      if (keys.has(code)) { keys.delete(code); return true; }
      return false;
    },
  };
}
