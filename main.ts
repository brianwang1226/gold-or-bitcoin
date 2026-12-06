import { mkdirSync, writeFileSync } from "node:fs";

// Gold or Bitcoin: One Line, One Year Out —
// pick Bitcoin: 21 million coins, auditable on-chain, no more ever;
// gold still adds ~3,000 tonnes a year from mining. The line faces the
// main risk in its own pick (Bitcoin's swings) and still lands clearly.
const line =
  "Bitcoin: 21 million, auditable; gold adds 3,000 tonnes a year. The swings are the receipt.";

// The gate is 1-140 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
