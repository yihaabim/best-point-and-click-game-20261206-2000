// The puzzle: one chain, three hotspots, solved from the story — never by
// combining everything with everything. Take the letter, give Bruno the
// biscuit (Wren turns away for 30 s), seal the letter while she is turned.
// Wren remembers a lie: claiming the letter is for the lighthouse costs a
// mood level, forever this round.
import { HOTSPOTS } from './postOffice.js';

/** The three hotspots, in the order the story teaches them. */
export const HOTSPOT_IDS = ['pigeonhole', 'seal', 'bruno'];

/** The hotspot under a canvas point, or null. */
export function hotspotAt(x, y) {
  for (const id of HOTSPOT_IDS) {
    const h = HOTSPOTS[id];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return id;
  }
  return null;
}

/** What the cursor says over a hotspot — the answer, before the click. */
export function cursorFor(state, id) {
  if (id === 'pigeonhole') return state.letter === 'pigeonhole' ? 'TAKE' : 'EMPTY SLOT';
  if (id === 'bruno') return state.biscuit === 'inventory' ? 'GIVE BISCUIT' : 'BRUNO IS HAPPY';
  if (id === 'seal') {
    if (state.letter === 'stamped' || state.letter === 'delivered') return 'SEALED';
    if (state.wrenTurned) return `SEAL IT NOW — ${state.wrenWindow} s LEFT`;
    return 'SEAL (Wren is watching!)';
  }
  return '';
}

/** The score, from the three things the round rewards. */
export function totalScore(state) {
  return state.score.onTime + state.score.noLies + state.score.bruno;
}

/**
 * Use a hotspot. Mutates the state and returns the dialogue key to show.
 * A click that does nothing still answers (Wren guards the press).
 */
export function useHotspot(state, id) {
  if (id === 'pigeonhole') {
    if (state.letter === 'pigeonhole') {
      state.letter = 'inventory';
      state.dialogue = 'pipTake';
      state.lastCause = 'Took the letter from slot 7';
      return 'pipTake';
    }
    return state.dialogue;
  }
  if (id === 'bruno') {
    if (state.biscuit === 'inventory') {
      state.biscuit = 'spent';
      state.wrenTurned = true;
      state.wrenWindow = 30;
      state.wrenMood = Math.min(4, state.wrenMood + 1);
      state.dialogue = 'wrenBruno';
      state.lastCause = 'Bruno ate the biscuit';
      state.score.bruno = 900;
      return 'wrenBruno';
    }
    return state.dialogue;
  }
  if (id === 'seal') {
    if (state.letter === 'stamped' || state.letter === 'delivered') return state.dialogue;
    if (state.wrenTurned && state.letter === 'inventory') {
      state.letter = 'stamped';
      state.dialogue = 'pipSeal';
      state.lastCause = 'Sealed while Wren was turned';
      state.score.onTime = state.countdown > 0 ? 2400 : 0;
      state.score.noLies = state.lies === 0 ? 1800 : 0;
      state.delivered = true;
      state.grade = state.lies === 0 && state.tries <= 1 ? 'A' : 'B';
      state.screen = 'end';
      state.dialogue = 'wrenDelivered';
      return 'wrenDelivered';
    }
    // Wren is watching: Pip claims it is for the lighthouse. She knows.
    if (state.letter === 'inventory') {
      state.lies += 1;
      state.wrenMood = Math.max(0, state.wrenMood - 1);
      state.tries += 1;
      state.dialogue = 'wrenLie';
      state.lastCause = 'Lied about the address';
      return 'wrenLie';
    }
    state.dialogue = 'wrenGuard';
    return 'wrenGuard';
  }
  return state.dialogue;
}
