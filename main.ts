/**
 * make.fun · "Funniest Error Message for Real Life Wins"
 *
 * Writes the single-sentence entry to disk, then prints its character length.
 * Plain TypeScript, no build step — run with `node main.ts` (Node 22+).
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "ERR_SOCK_DISCONTINUITY (0x534F434B): laundry completed with an odd sock count; the dryer has retained counsel and declined to comment.";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

const length = ENTRY.length;
if (length < 1 || length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

console.log(length);