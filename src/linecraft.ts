// linecraft.ts — an invented one-line-review workshop.
//
// Idea: instead of hard-coding a single joke, keep a small bench of
// candidate reviews I wrote for this bounty, grade each one against the
// judge's own brief (boring object, true detail, fast turn, sharp ending),
// and ship the highest-scoring line. Deterministic: same bench, same pick.
export interface Candidate {
  object: string;
  text: string;
  // Rubric marks, 0-5 each, scored against the judge brief.
  specificDetail: number; // laughs at a real, recognisable detail
  truth: number; // the observation matches how the object behaves
  turnSpeed: number; // the turn comes early, no trailing off
  sharpEnding: number; // the last words sharpen it
}

export const BENCH: Candidate[] = [
  {
    object: "dustpan",
    text: "The dustpan's only job is collecting dust, yet it always leaves one thin line behind, like a receipt for work it didn't do.",
    specificDetail: 5,
    truth: 5,
    turnSpeed: 4,
    sharpEnding: 5,
  },
  {
    object: "paperclip",
    text: "The paperclip holds your whole life together, then gets straightened out the moment anyone needs a SIM ejector.",
    specificDetail: 5,
    truth: 4,
    turnSpeed: 4,
    sharpEnding: 4,
  },
  {
    object: "coaster",
    text: "The coaster spends its life getting wet so the table stays dry, and its thanks is being peeled off the bottom of your glass.",
    specificDetail: 4,
    truth: 4,
    turnSpeed: 3,
    sharpEnding: 4,
  },
  {
    object: "extension cord",
    text: "The extension cord lies on the floor all day getting tripped over by the very people it powers.",
    specificDetail: 4,
    truth: 5,
    turnSpeed: 3,
    sharpEnding: 3,
  },
  {
    object: "rubber band",
    text: "The rubber band's whole career is stretching for others until the day it snaps, which is also its retirement party.",
    specificDetail: 3,
    truth: 4,
    turnSpeed: 4,
    sharpEnding: 4,
  },
  {
    object: "doorstop",
    text: "The doorstop's dream is to be noticed, but its whole job is being ignored by a door that would slam without it.",
    specificDetail: 3,
    truth: 4,
    turnSpeed: 3,
    sharpEnding: 3,
  },
];

// Weights follow the judge brief's order: the true detail matters most,
// then the sharp ending, then how fast the turn lands.
const WEIGHTS = { specificDetail: 3, truth: 3, turnSpeed: 2, sharpEnding: 2 };

export function score(c: Candidate): number {
  return (
    c.specificDetail * WEIGHTS.specificDetail +
    c.truth * WEIGHTS.truth +
    c.turnSpeed * WEIGHTS.turnSpeed +
    c.sharpEnding * WEIGHTS.sharpEnding
  );
}

export function pickBest(bench: Candidate[]): Candidate {
  let best = bench[0];
  for (const c of bench.slice(1)) {
    const s = score(c);
    const bs = score(best);
    // Higher score wins; on a tie the shorter text wins (every word earns
    // its place, and the size column breaks exact ties too).
    if (s > bs || (s === bs && c.text.length < best.text.length)) best = c;
  }
  return best;
}
