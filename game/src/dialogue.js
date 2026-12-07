// Dialogue: every line the game speaks, in one place. Wren remembers what
// Pip did — the lines change with the state, and a lie is never forgotten:
// the tag stays on screen for the rest of the round.
export const LINES = {
  wrenFirst: {
    who: 'MADAM WREN',
    text: 'A letter with NO address? Pip. I stamp the lies too — I just remember them.',
  },
  wrenLie: {
    who: 'MADAM WREN',
    text: "You told me it was for the lighthouse. It was for the lighthouse keeper's DAUGHTER, wasn't it?",
  },
  wrenBruno: {
    who: 'MADAM WREN',
    text: 'Bruno! Not the biscuit drawer AGAIN—',
  },
  wrenGuard: {
    who: 'MADAM WREN',
    text: 'The seal press is MINE until the van leaves, Pip.',
  },
  wrenDelivered: {
    who: 'MADAM WREN',
    text: 'Stamped. Sealed. On the van. ...You may keep the biscuit drawer, Pip.',
  },
  pipRound: {
    who: 'PIP',
    text: 'Twelve doors. Nine stamps. One dawn. The van will not wait.',
  },
  pipTake: {
    who: 'PIP',
    text: 'Pigeonhole 7 — the letter is in the WRONG slot. Of course it is.',
  },
  pipBiscuit: {
    who: 'PIP',
    text: 'Bruno, old friend. One biscuit. Thirty seconds. Do not bark twice.',
  },
  pipSeal: {
    who: 'PIP',
    text: 'Now. While she is turned. Stamp it before the van leaves.',
  },
};

/** The permanent tag Wren pins on Pip after she catches a lie. */
export function remembersTag(round) {
  return `SHE REMEMBERS: you lied about the address (ROUND ${round})`;
}

/** The line the dialogue box shows for this state. */
export function currentLine(state) {
  return LINES[state.dialogue] ?? LINES.wrenFirst;
}
