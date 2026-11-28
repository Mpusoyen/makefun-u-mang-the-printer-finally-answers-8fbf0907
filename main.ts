// Write one line, in the office printer's own voice, to /output/entry.txt.
// Stdlib only, no network. Gate: 1-240 characters, a single line.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "47,000 pages printed without complaint. Eleven jams cleared from tray 2 this week alone. Thump me once more and I will require Form JAM-2 in triplicate before printing again.";

function main(): void {
  if (!(TEXT.length >= 1 && TEXT.length <= 240 && TEXT.trim().length > 0)) {
    throw new Error(`text out of gate: ${TEXT.length} chars`);
  }
  if (TEXT.includes("\n")) {
    throw new Error("must be one line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
}

main();
