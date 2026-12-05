// Entry for make.fun's "One Line to Your Past Self Before That Trade"
// (u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966),
// Node 22, standard library only.
//
// The task: exactly one line addressed to your past self, moments
// before that one trade — the warning, the fact, or the joke that
// would have saved you.
//
// The warning below works because it names the three things that
// were actually true in the moment and invisible to the trader: the
// chart was a trap, the "insider tip" was a group chat of strangers,
// and in three hours the money would be gone. The last beat — "you'll
// wish you'd bought groceries instead" — is the comedown: not a
// fortune lost, just dinner. It is the warning every trader wishes
// they had heard, written in the voice of the person who paid for
// not hearing it.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of it.
const LINE =
  "Don't buy it. The chart you're staring at is a trap, the 'insider tip' is a group chat of strangers, and in three hours you'll wish you'd bought dinner instead.";

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the entry contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
