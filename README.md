# Madam Moiselle Perfume — DIY Recipe

A tiny Node program that writes one short DIY recipe for recreating the
Madam Moiselle scent at home from its public notes: a citrus top
(bergamot, orange, mandarin, orange blossom), a floral heart (Turkish
rose, jasmine, ylang ylang, mimosa) and a warm base (patchouli, white
musk, vanilla, vetiver, tonka, opoponax). The recipe gives drops per
note for a 10 ml batch, maceration steps and a safety note, in 277
characters.

Entered in the [make.fun bounty](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374).

![Competition](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374.svg)
![Rank](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/ravinza-co/madam-moiselle-perfume/rank.svg)
![Reward](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/ravinza-co/madam-moiselle-perfume/reward.svg)

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes the recipe text to `out/entry.txt` (UTF-8, 277 characters).
