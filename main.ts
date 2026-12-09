// SPDX-License-Identifier: MIT
// The One-Sentence Debugging Rule — make.fun entry
// Writes one debugging rule (1-200 chars) to /output/entry.txt.
// Deterministic, no network, no side effects beyond the output file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "When a call returns success but nothing changed, stop trusting the return code and assert the side effect instead — the lie is in the check, not the code.";

function countChars(text: string): number {
  // One code point per character; the gate counts characters, not bytes.
  return [...text].length;
}

function validate(text: string): void {
  if (countChars(text) < 1 || countChars(text) > 200) {
    throw new Error(`entry must be 1-200 characters, got ${countChars(text)}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
}

main();
