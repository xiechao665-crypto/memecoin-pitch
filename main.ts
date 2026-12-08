// One-Line Memecoin Pitch — entry for make.fun's "One-Line Memecoin Pitch"
// bounty. The whole entry is one program that writes one line: the pitch
// for RetireCoin ($401K), a memecoin that does not exist, sold completely
// straight-faced.
//
// Run it the way the grader does:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// It writes <output dir>/entry.txt holding exactly the pitch line. The
// gate wants UTF-8 text of 1 to 160 characters, so the program refuses to
// write a line that would fail it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PITCH =
  "RetireCoin ($401K): the only memecoin that takes 40 years to vest, fines early sellers 10% for impatience, and still loses to your mattress money.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  if (PITCH.length < 1 || PITCH.length > 160) {
    throw new Error(`pitch is ${PITCH.length} characters; the gate allows 1 to 160`);
  }
  if (PITCH.includes('\n')) {
    throw new Error('the pitch must be a single line');
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), PITCH + '\n', 'utf8');
}

main();
