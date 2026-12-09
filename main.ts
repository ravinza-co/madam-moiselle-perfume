// Madam Moiselle perfume — DIY recipe entry for the make.fun mini
// "How to Make Madam Moiselle Perfume".
// Writes one short recipe text to /output/entry.txt (UTF-8, 1-280 chars).
// The recipe recreates the scent from its public notes: a citrus top
// (bergamot, orange, mandarin, orange blossom), a floral heart (Turkish
// rose, jasmine, ylang ylang, mimosa) and a warm base (patchouli, white
// musk, vanilla, vetiver, tonka, opoponax), in drops for a 10 ml batch.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Moiselle drops/10ml: Top: bergamot:orange:mandarin:orange blossom 4:3:2:2; " +
  "Heart: Turkish rose:jasmine:ylang ylang:mimosa 6:4:2:1; " +
  "Base: patchouli:white musk:vanilla:vetiver:tonka:opoponax 6:5:3:2:2:1. " +
  "8ml alcohol; macerate 3-4 weeks dark, filter. Patch-test; avoid eyes/flame.";

// The harness mounts a writable /output; MAKEFUN_OUTPUT_DIR lets the same
// entry run locally (mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
