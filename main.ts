// Boost X Daily hand-in program (Node 22, standard library only).
//
// The entry for this bounty is the set of X posts listed in POSTS.json at the
// repository root; make.fun reads that file from the repository and scores
// the posts themselves on X. This program's whole job is to hand the file in:
// copy POSTS.json into the output directory and exit 0.
//
// The grader mounts the repository at /bot and the output at /output; outside
// the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for those:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(repoDir, 'POSTS.json');
const target = join(outDir, 'POSTS.json');

if (!existsSync(source)) {
  console.error(`main.ts: POSTS.json not found at ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`main.ts: handed in ${source} -> ${target}`);
