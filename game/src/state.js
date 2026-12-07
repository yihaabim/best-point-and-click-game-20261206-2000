// The game's state: one object, plain data, no DOM. Every screen reads it;
// every click writes it. The shots build their state here, so a screenshot
// is always the same frame for the same shot name.
export const MOODS = ['FURIOUS', 'SUSPICIOUS', 'WATCHING', 'CURIOUS', 'TRUSTING'];
export const MOOD_COLORS = ['#96281B', '#C0392B', '#D9A91F', '#1F7A6B', '#2E7D32'];

/** A fresh Round 1: the letter is in the wrong pigeonhole, Wren is watching. */
export function createState() {
  return {
    screen: 'postOffice', // postOffice | roundMap | end
    letter: 'pigeonhole', // pigeonhole | inventory | stamped | delivered
    biscuit: 'inventory', // inventory | spent
    wrenMood: 2, // 0 FURIOUS .. 4 TRUSTING — starts WATCHING
    wrenTurned: false, // Wren looking away (the 30 s window)
    wrenWindow: 0, // seconds left of the window
    countdown: 581, // 09:41 — the post van leaves
    lies: 0, // lies Wren caught
    tries: 0, // attempts at the round
    stamps: 0, // stamps collected this round (of 9)
    doorsLeft: 12,
    dialogue: 'wrenFirst',
    lastCause: '—',
    cursorLabel: 'TAKE',
    hover: 'pigeonhole', // the hotspot under the cursor
    delivered: false,
    grade: '—',
    score: { onTime: 0, noLies: 0, bruno: 0 },
    closest: 0.4, // metres — how close the van came
  };
}

/**
 * The deterministic state behind each screenshot. No randomness, no clock:
 * the same shot name always builds the same state, so the same shot is the
 * same frame every render.
 */
export function stateForShot(name) {
  const s = createState();
  if (name === 'cover') {
    s.screen = 'postOffice';
    s.letter = 'pigeonhole';
    s.biscuit = 'inventory';
    // v2 (arena R1: S2 decides most duels): the lie already happened — Wren
    // caught Pip, so her memory is VISIBLE in the cover itself: the
    // SHE REMEMBERS tag + the wrenLie line + mood dropped to SUSPICIOUS.
    s.wrenMood = 1; // SUSPICIOUS — one level down for the caught lie
    s.wrenTurned = false;
    s.countdown = 581; // 09:41
    s.lies = 1;
    s.dialogue = 'wrenLie';
    s.lastCause = 'You lied';
    s.cursorLabel = 'TAKE';
    s.hover = 'pigeonhole';
    return s;
  }
  if (name === 'puzzle') {
    s.screen = 'postOffice';
    s.letter = 'stamped';
    s.biscuit = 'spent';
    s.wrenMood = 3; // CURIOUS — the biscuit worked
    s.wrenTurned = true; // looking at Bruno, not the press
    s.wrenWindow = 18;
    s.countdown = 372; // 06:12
    s.tries = 1;
    s.dialogue = 'wrenBruno';
    s.lastCause = 'Bruno ate the biscuit';
    s.cursorLabel = 'SEAL IT NOW — 18 s LEFT';
    s.hover = 'seal';
    return s;
  }
  if (name === 'round') {
    s.screen = 'roundMap';
    s.stamps = 3; // 3 of 9 collected
    s.doorsLeft = 12;
    s.countdown = 581;
    s.dialogue = 'pipRound';
    return s;
  }
  // 'end' (and anything else) is the end screen.
  s.screen = 'end';
  s.letter = 'delivered';
  s.biscuit = 'spent';
  s.wrenMood = 4; // TRUSTING — it worked
  s.wrenTurned = false;
  s.countdown = 552; // 09:12 to spare
  s.tries = 3;
  s.lies = 0;
  s.stamps = 9;
  s.doorsLeft = 11;
  s.delivered = true;
  s.grade = 'A';
  s.score = { onTime: 2400, noLies: 1800, bruno: 900 };
  s.closest = 0.4;
  s.dialogue = 'wrenDelivered';
  s.lastCause = 'You rang the bell twice';
  return s;
}

/** "MM:SS" for the countdown. */
export function fmtTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
