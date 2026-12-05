import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gold or Bitcoin: one line, one year out.
//
// Pick: gold. Over a twelve-month horizon a store of value is judged
// first by whether it survives a bad year, not by how far it can run
// in a good one. Two forces point the same way for gold: real yields
// are falling, which cuts the opportunity cost of holding an asset
// that pays no yield, and central banks keep absorbing mine supply
// with record buying. Bitcoin's scarcity is real, but it can lose
// half its value in weeks, and that volatility is exactly what a
// store of value must not do. Gold's own trade-off is admitted in
// the line itself: it just lags in a risk-on rally. The line is kept
// tight on purpose: one pick, two concrete drivers, the rival's
// weakness, and the pick's own cost, in a single line.

const ENTRY =
  "Gold wins: central banks buy tonnage as real yields fall, while " +
  "Bitcoin can lose half its value in weeks — gold just lags a " +
  "risk-on rally.";

const MAX_CHARS = 140;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}

if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single non-blank line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
