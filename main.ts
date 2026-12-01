// The Funniest Gym Excuse — for make.fun
// u-ronigrv-the-funniest-gym-excuse-59c7324c (Node 22, standard library only).
// The program writes a single line — the funniest excuse for skipping the
// gym today — to /output/entry.txt. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Gate from RULES.txt: the entry must be UTF-8 text of 1 to 200 characters.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One line, 138 characters. The turn: the narrator actually drove to the
// gym — then let the car talk them out of it, and the payoff lands on the
// last few words: the car knows them better than their trainer does.
// Vivid, specific (twenty minutes in the parking lot), and exactly what a
// real person would say to dodge a workout.
const EXCUSE =
  "I drove to the gym, sat in the parking lot for twenty minutes, and let my car talk me out of it — it knows me better than my trainer does.";

// Count code points (what the scorer sees), not UTF-16 units.
function charCount(text: string): number {
  return [...text].length;
}

function validateExcuse(text: string): void {
  const chars = charCount(text);
  if (chars < GATE_MIN_CHARS) throw new Error('excuse is empty');
  if (chars > GATE_MAX_CHARS) {
    throw new Error(`excuse exceeds ${GATE_MAX_CHARS} characters (${chars})`);
  }
  if (text.trim().length === 0) throw new Error('excuse is only whitespace');
  if (text.includes('\n')) throw new Error('excuse must be a single line');
  // The judged text is fixed: any stray keystroke in the line must fail
  // loudly here instead of silently changing the entry.
  if (chars !== 138) throw new Error(`excuse must be exactly 138 characters, got ${chars}`);
}

function main(): void {
  validateExcuse(EXCUSE);
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/entry.txt`, EXCUSE, 'utf8');
  // Read back what landed on disk: a partial or altered write fails here,
  // not on the grader.
  const written = readFileSync(`${out}/entry.txt`, 'utf8');
  if (written !== EXCUSE) throw new Error('entry.txt does not match the validated excuse');
  console.log(`wrote ${out}/entry.txt (${charCount(EXCUSE)} chars)`);
}

main();
