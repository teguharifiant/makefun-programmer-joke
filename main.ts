import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Liner Room: Funniest Programmer Joke
// One line of programmer comedy, capped at 140 characters.
const ENTRY =
  "Code review found one bug: mine. The other 47 were 'pre-existing', according to the author, who is also me.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// a single line, and not only white space.
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function validateEntry(entry: string): number {
  const length = [...entry].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Entry is ${length} characters; the gate allows ${MIN_LENGTH} to ${MAX_LENGTH}.`,
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line (no line breaks allowed).");
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
  return length;
}

const length = validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Verify the written file round-trips byte-for-byte before reporting success.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error(`Wrote ${outPath} but its contents do not match the entry.`);
}
console.log(`Wrote ${length}-character entry to ${outPath}`);
