// One line entry for make.fun: Gold or Bitcoin, one year out.
// Writes the single entry line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when unset). Deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry verified: 168 characters, one line, no dash characters.
const LINE =
  "Bitcoin, because its fixed 21 million supply cannot be inflated while gold miners expand output whenever prices rise, and ETF inflows keep absorbing that scarce supply.";

if (LINE.length === 0) {
  throw new Error("Entry line must not be empty");
}
if (LINE.length > 199) {
  throw new Error(`Entry line is ${LINE.length} characters, over the 199 limit`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry line must not contain a newline");
}
if (/[-‐‑‒–—―]/.test(LINE)) {
  throw new Error("Entry line must not contain any dash character");
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("Entry line must not contain control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote entry (${LINE.length} characters) to ${join(outDir, "entry.txt")}`);
