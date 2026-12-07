# PIP'S POST — Stamp the Letter That Must Not Be Read

A complete point-and-click game for make.fun's best point-and-click game
bounty. Pip, a young cat courier, must stamp one letter before the post van
leaves — while Madam Wren, the old owl postmistress, guards the seal press
and Bruno the guard dog sleeps by the door.

## The game

- **12 doors, 9 stamps, 1 dawn.** One round, one letter, one van.
- **The puzzle, solved from the story:** take the letter from Pigeonhole 7
  (it is in the wrong slot), give Bruno the biscuit (Wren turns away for
  30 seconds), seal the letter while she is turned.
- **An NPC who remembers:** Wren remembers a lie. Claim the letter is for
  the lighthouse and she will never forget it — her mood drops a level,
  and the tag stays for the round.
- **The world is made of postage stamps:** perforated edges on everything,
  round postmarks, cancellation waves, a floor that is a stamp sheet, and
  a window that is a giant stamp with a sunrise.

## Play

Open `game/index.html` in a desktop browser. Click the three hotspots
(PIGEONHOLE 7, SEAL PRESS, BRUNO). The cursor says what a click answers
before you click. Tab moves to the round map; the end screen diagnoses
every run (why it took 3 tries, and the fix).

## Shots (deterministic, 768x480)

`game/index.html?shot=cover` — the titled play shot (Pip, Wren, 3 hotspots,
inventory, the rule, the threat, the cause).
`?shot=puzzle` — the solution moment (Bruno barking, Wren turned, Pip at
the press, 18 s left).
`?shot=round` — the scope proof (12 doors, 9 stamps, 1 dawn, the album,
the three routes).
`?shot=end` — the end screen with the diagnosis (why it took 3 tries, the
fix, how close the van came).

## Files

- `game/src/palette.js` — the one palette (cream, postal red, teal, sun
  yellow, navy).
- `game/src/util.js` — the drawing verbs (stamps, postmarks, pills).
- `game/src/state.js` — the game state + the deterministic shot states.
- `game/src/dialogue.js` — every line, and Wren's memory.
- `game/src/characters.js` — Pip, Wren, Bruno, drawn from shapes alone.
- `game/src/postOffice.js` — the one room.
- `game/src/roundMap.js` — the 12 doors.
- `game/src/endScreen.js` — the delivery and the diagnosis.
- `game/src/puzzles.js` — the three-hotspot chain and the lie.
- `game/src/input.js`, `game/src/render.js`, `game/src/shots.js`,
  `game/src/main.js` — input, the shared frame, the shot hook, the loop.
- `main.ts` — the hand-in program (copies game/ + screenshots/, writes
  the dossier with the vendored make.fun library).
- `vendor/makefun-game.ts` — the kit's library, unchanged.
