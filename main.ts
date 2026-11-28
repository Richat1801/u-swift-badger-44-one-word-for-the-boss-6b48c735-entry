// One Word for the Boss — u-swift-badger-44-one-word-for-the-boss-6b48c735
// SPDX-License-Identifier: MIT
// Node 22, standard library only. Deterministic: two runs write byte-identical output.
//
// The entry is exactly one word describing the boss, and nothing else (gate:
// /output/entry.txt, UTF-8, 1-30 characters, a single word — no spaces, no
// sentence, no explanation). The judge weighs, in order: a single word a
// person would actually use about the boss they report to > funny on its own,
// the kind of word a colleague repeats at lunch > rings true, catching a real
// habit of bosses > fresh, not the first word anyone reaches for > travels,
// working for a boss in a kitchen, a warehouse or an office alike.
//
// Each candidate below is scored 1-5 on those five criteria and the winner is
// the highest weighted total: boss x3 + funny x3 + truth x2 + fresh x2 +
// travels x2. Freshness is its own axis so the stock boss-words everyone
// reaches for first (micromanager, tyrant, workaholic) lose even when true.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  word: string;
  note: string;
  boss: number; // a word people actually use about the one they report to
  funny: number; // funny on its own, repeatable at lunch
  truth: number; // catches a real habit of bosses
  fresh: number; // not the first word anyone reaches for
  travels: number; // works in a kitchen, a warehouse or an office
};

const candidates: Candidate[] = [
  {
    word: "Bottleneck",
    note: "Every decision, approval and answer queues up behind one person, and the whole line moves at his speed.",
    boss: 5,
    funny: 4,
    truth: 5,
    fresh: 4,
    travels: 5,
  },
  {
    word: "Ventriloquist",
    note: "The words seem to come out of the team's mouths, but the voice, the script and the credit are all his.",
    boss: 4,
    funny: 5,
    truth: 4,
    fresh: 5,
    travels: 3,
  },
  {
    word: "Weathervane",
    note: "Points with total confidence in whichever direction the wind from upstairs blew this morning.",
    boss: 4,
    funny: 4,
    truth: 4,
    fresh: 5,
    travels: 4,
  },
  {
    word: "Roadblock",
    note: "Nothing in the building moves until he has personally looked at it, slowly, sometime next week.",
    boss: 5,
    funny: 3,
    truth: 5,
    fresh: 3,
    travels: 5,
  },
  {
    word: "Echo",
    note: "Only ever repeats what his own boss said, just louder and with his name on it.",
    boss: 4,
    funny: 4,
    truth: 4,
    fresh: 4,
    travels: 4,
  },
  {
    word: "Micromanager",
    note: "The first word everyone reaches for; completely true and completely worn out.",
    boss: 5,
    funny: 2,
    truth: 5,
    fresh: 1,
    travels: 5,
  },
  {
    word: "Overtime",
    note: "Names what he demands rather than what he is, so it describes the job, not the boss.",
    boss: 3,
    funny: 3,
    truth: 4,
    fresh: 3,
    travels: 5,
  },
  {
    word: "Decibels",
    note: "Measured by volume rather than by results; the whole floor can rate his performance daily.",
    boss: 3,
    funny: 4,
    truth: 3,
    fresh: 5,
    travels: 4,
  },
];

function score(c: Candidate): number {
  return c.boss * 3 + c.funny * 3 + c.truth * 2 + c.fresh * 2 + c.travels * 2;
}

// Deterministic ranking: highest score first; ties break to the shorter word
// (the gate rewards the smaller text), then alphabetically, so the winner
// never depends on sort stability or bank order.
const ranked = [...candidates].sort(
  (a, b) =>
    score(b) - score(a) ||
    a.word.length - b.word.length ||
    a.word.localeCompare(b.word),
);
const winner = ranked[0];

// Sanity: exactly one word, inside the 1-30 character gate.
if (!/^[A-Za-z]+$/.test(winner.word) || winner.word.length > 30) {
  throw new Error(`invalid winner: ${JSON.stringify(winner.word)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, winner.word, "utf8");
