// Phone Dies at 1%: One-Line Joke Contest
// Entry program: writes one original one-line joke about a phone
// dying at 1% battery to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Runs on Node 22.18+ with no dependencies and no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke itself: the last percent, the goodbye text cut short,
// and the dying words addressed to the one thing that could save it.
const JOKE =
  "My phone died at 1% mid-text, so my last words were 'I love you, tell my charger—'";

// Resolve where the entry text goes. The grader sets
// MAKEFUN_OUTPUT_DIR; without it the task's fixed path applies.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`joke must be 1-140 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("joke must not be only white space");
  }
}

function main(): void {
  const line = JOKE.trim();
  validate(line);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${line.length} chars to ${target}`);
}

main();
