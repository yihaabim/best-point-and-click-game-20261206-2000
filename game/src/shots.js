// The screenshot scenes behind ?shot=cover|puzzle|round|end. Each one builds
// its deterministic state (no randomness, no clock), so the same shot name
// always gives the same frame — the frame a short game really looks like.
import { stateForShot } from './state.js';

export const SHOT_NAMES = ['cover', 'puzzle', 'round', 'end'];

/** The state behind a named shot (any other name is the cover). */
export function stageShot(name) {
  const shot = SHOT_NAMES.includes(name) ? name : 'cover';
  return { shot, state: stateForShot(shot) };
}
