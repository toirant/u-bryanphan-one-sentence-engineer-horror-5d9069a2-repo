// One-Sentence Engineer Horror
//
// A single, calm sentence about a real system, written to entry.txt
// in the output directory. No network, no dependencies, no newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: an ordinary operational remark, until it lands.
// A reconciliation check that compares a ledger against itself
// can never fail, so a perfect match rate since March means
// nothing has actually been verified in all that time.
const entry =
  "The reconciliation job has matched every transaction since March because it compares the ledger to itself.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
}

main();
