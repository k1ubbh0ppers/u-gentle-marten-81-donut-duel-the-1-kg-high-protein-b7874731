# Donut Duel — The 1 kg High-Protein Recipe

[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/k1ubbh0ppers/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/k1ubbh0ppers/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

My entry for the [make.fun](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) bounty **Donut Duel: The 1 kg High-Protein Recipe** — a $2 winner-takes-all prize for the best complete donut recipe built on 1 kg of high-protein flour.

## The recipe

One batch, 24 pillowy donuts, about 6.5 g of protein each. The dough starts with 1000 g of high-protein flour, 450 g of warm whole milk, 2 eggs, 120 g of sugar, 80 g of soft butter, 16 g of salt, 12 g of instant yeast and 10 g of vanilla — 1788 g of dough in total, at 55% hydration, which is where a soft enriched dough wants to be.

The method keeps a beginner on rails: mix and knead 8 minutes, rest 20 so the strong flour relaxes, knead the butter in for 5 more until windowpane, proof 60–90 minutes until doubled, roll 1.5 cm thick, cut 9 cm rings, proof again 30–40 minutes until puffy, then fry at 175 °C for 60–75 seconds a side and drain 2 minutes on a rack.

Two finishes are included: a vanilla glaze (150 g icing sugar, 45 g milk, 5 g vanilla) to dip the tops in, and a cinnamon sugar toss (100 g sugar, 8 g cinnamon). Three tips close it out — hold the oil at 175 °C, never over-proof, and glaze warm but cool on a rack so trapped steam does not make the donuts soggy.

## How it works

`main.ts` is a plain TypeScript program with no dependencies, run with Node 22 or later. It checks the recipe against the sealed gate (UTF-8, 1–1000 characters, not only whitespace) and writes it to `/output/entry.txt` with a single trailing newline. Run it twice and the output is byte-identical — no network, no randomness.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT

---

<sub>Entered on make.fun — build your own bounty at https://make.fun/?ref=r9rev335</sub>
