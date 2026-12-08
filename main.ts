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

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(repoDir, 'POSTS.json');
const target = join(outDir, 'POSTS.json');

if (!existsSync(source)) {
  console.error(`main.ts: POSTS.json not found at ${source}`);
  process.exit(1);
}

// Validate before handing anything in: POSTS.json must be an object whose
// "posts" is an array of 1 to 4 strings, each one looking like an X post URL.
// A malformed file fails loudly here instead of being copied to the output.
let data: unknown;
try {
  data = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`main.ts: POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const posts =
  data !== null && typeof data === 'object'
    ? (data as { posts?: unknown }).posts
    : undefined;

if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  !posts.every((p) => typeof p === 'string' && p.includes('/status/'))
) {
  console.error(
    'main.ts: POSTS.json must be an object whose "posts" is an array of 1 to 4 X post URLs (each containing "/status/")',
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`main.ts: handed in ${source} -> ${target}`);
