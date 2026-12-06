// Hot Take — the hand-in program for the make.fun "Hot Take" bounty.
// https://make.fun/bounty/u-pucuys-hot-take-adf310bb
//
// The bounty asks for one line, 1 to 199 characters: a single unhedged
// sentence stating the entrant's most controversial but true take on AI
// coding agents. This program writes exactly that one line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The line itself: code review has quietly collapsed under agent-written
// diffs. Nobody opens a 500-line diff their agent just produced and reads
// it the way they used to read a colleague's pull request — they skim the
// shape of it, hit approve, and lean on the test suite to catch whatever
// they missed. That is the controversial claim, and it is also what
// actually happens on real teams every day: the review step survives as
// a button, not as a reading. The take names the practice (approving
// unread agent diffs) instead of a vague mood about the technology, and
// it fits in one tight sentence with no hedging and no setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, no hedging, 1-199 characters.
const LINE =
  "Nobody actually reads the 500-line diff their coding agent just wrote — they approve it and hope the tests were paying attention.";

// The gate the house scorer enforces: UTF-8 text of 1 to 199 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(
      `entry must be 1-199 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: ends with a full stop, and no sentence boundary
  // (a full stop followed by a space) anywhere before the end. A dot
  // inside a filename such as "main.ts" is not a boundary.
  if (!text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (text.slice(0, -1).includes(". ")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
