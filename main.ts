// One Sentence, One Unpopular Truth — make.fun bounty
// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Writes exactly one sentence (1-200 chars, no newline) to /output/entry.txt.
// Node 22 stdlib only. OUTPUT_DIR overrides the output directory for local tests.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Most people don't want feedback, they want applause with the word feedback on it.";

// Consolidated gate: one sentence, 1-200 chars, no newline/CR, not blank.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1-200 chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must not contain a newline or carriage return");
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

validateEntry(ENTRY);
writeFileSync(outPath, ENTRY, "utf8");

// Read-back assertion: what landed on disk must be byte-identical to ENTRY.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
