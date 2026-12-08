// Late Again: The One-Line Excuse-Off — entry program (program/v1).
// Writes the single excuse sentence to /output/entry.txt for the judge.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'Sorry I\'m late — my GPS rerouted me past a duck crossing, and the ducks had right of way, so I just sat there and watched.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${out}`);
