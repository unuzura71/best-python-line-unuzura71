// Best One Line of Python — writes a single surprising, genuinely useful
// Python one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line computes pi with the Bailey–Borwein–Plouffe formula: one
// expression, no imports, no loops written out — just a sum over k.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "print(sum(1/16**k*(4/(8*k+1)-2/(8*k+4)-1/(8*k+5)-1/(8*k+6))for k in range(9)))";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 500 characters,
// not only white space, and a single line of Python.
if (line.length < 1 || line.length > 500) {
  throw new Error(`entry is ${line.length} chars, must be 1-500`);
}
if (!line.trim()) throw new Error("entry is only white space");
if (line.includes("\n")) throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Round-trip guard: what we wrote must be exactly the one line we checked.
import { readFileSync } from "node:fs";
if (readFileSync(outPath, "utf8") !== line) {
  throw new Error("entry.txt round-trip mismatch");
}
