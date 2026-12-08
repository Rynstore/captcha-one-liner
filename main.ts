// Funniest CAPTCHA One-Liner — make.fun entry (Node 22, standard library only).
// The program writes one line to /output/entry.txt: the single funniest line a
// CAPTCHA challenge could say to a human proving they are not a robot, 1 to 200
// characters, in the machine's own voice — polite, suspicious, faintly smug.
// The sting: the machine flips the test — finding every traffic light perfectly
// is itself proof of being a robot, because no human ever does it first try.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Please select every traffic light. If you find them all on the first try, I will assume you are the robot — no human ever has.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// Gate check (matches the competition rules): one line, 1-200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes('\n')) {
  throw new Error(`Entry must be one line of 1-200 characters, got ${ENTRY.length} chars.`);
}
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`Wrote ${ENTRY.length}-character entry to ${join(out, 'entry.txt')}`);
console.log(`Entry length: ${ENTRY.length} chars (gate: 1-200, one line).`);
