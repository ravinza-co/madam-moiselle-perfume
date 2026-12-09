// Madam Moiselle perfume — DIY recipe entry for the make.fun mini
// "How to Make Madam Moiselle Perfume" (v2, after Round 1).
// Writes one short recipe text to /output/entry.txt (UTF-8, 1-280 chars).
// The recipe recreates the scent from its public notes: a citrus top
// (bergamot, orange, mandarin, orange blossom), a floral heart (Turkish
// rose, jasmine, ylang ylang, mimosa) and a warm base (patchouli, white
// musk, vanilla, vetiver, tonka, opoponax), in drops for a 10 ml batch.
// v2 keeps v1's proportions but writes drops per note (no positional
// ratios to decode), lists the making order base -> heart -> top, adds
// a vivid scent arc and shake-daily maceration.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Sparkling citrus>rose>patchouli-musk. 10ml drops/8ml alcohol: " +
  "patchouli6 white musk5 vanilla3 vetiver2 tonka2 opoponax1; " +
  "Turkish rose6 jasmine4 ylang ylang2 mimosa1; " +
  "bergamot4 orange3 mandarin2 orange blossom2. " +
  "Shake daily, macerate 4wk dark, filter. Patch-test; avoid eyes/flame.";

// The harness mounts a writable /output; MAKEFUN_OUTPUT_DIR lets the same
// entry run locally (mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
