// The Microwave's Best Excuse
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — the microwave's excuse for food that comes out cold while
// the plate kept spinning — to entry.txt in the output directory, where
// the contest's sealed gate checks it is UTF-8 text of 1 to 280 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The excuse, picked from the eight candidates in CANDIDATES.md against
// the published judge brief. The brief rewards the line that hits the
// scene squarely first — food cold, plate spinning the whole time — so
// the excuse is built in two beats: the confession that the spinning was
// the whole performance ("I spun it for three minutes straight"), then
// the deadpan inversion that reframes the failure as craftsmanship
// ("so every bite would be evenly cold"), closing on the appliance's own
// smug voice ("consistency is the one thing I take seriously"). One
// sentence, no second joke bolted on.
const LINE = [
  "I spun it for three minutes straight",
  "so every bite would be evenly cold — consistency is the one thing I take seriously.",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
