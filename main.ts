// Entry program for the make.fun Boost X bounty (Node 22, standard library only).
// The entry itself is the four quote posts listed in POSTS.json, made from
// @hapebekas3 quoting different @makefunai posts, each target post liked.
// This program copies POSTS.json to the output directory and exits 0.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
  console.log('POSTS.json handed in: four quote posts from @hapebekas3');
} catch (err) {
  console.error(`POSTS.json could not be copied: ${(err as Error).message}`);
  process.exit(1);
}
