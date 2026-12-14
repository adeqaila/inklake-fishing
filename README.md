# inklake-fishing

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/adeqaila/inklake-fishing/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/adeqaila/inklake-fishing/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

**INKTIDE ATLAS — Release 60 Species · Paint 5 Layers · Bank +18,370 · 720 Lure Forms**

Every release paints its depth layer. Bank a full layer to double prices — snap
the line and that layer washes blank, the catch pays 0. Frame one is the rule
mid-flight: a legend-size Gilded Koi on a taut line to its mouth — the species
table row is SHALLOWS, base 14.2 kg, price 200/kg, ink 1,330, and the cover
specimen is 14.2 × 3.0 size multiplier = 42.6 kg, shallows painted full,
PLAN 42.6 × 200 ×2 + ink 1,330 = bank 18,370, tension 72%, NEXT surge then
dive. Content is generated in code and asserted at load: 60 species,
720 lure forms, 160 charms, 96 spots, 12 bosses, 36 baits, 8 ink rules,
51 casts a run.

## Play it

Serve `game/` with any static server, e.g. `python3 -m http.server -d game 8080`.
The default page is the live game: **C** cast → **B** bite → **R** reel
(tension climbs by the fish's surge; 100% snaps for 0) → **E** bank or
**X** release to paint, then cast again. Click advances the same loop.
Keys **1–5** play hand cards (spent on use, energy-gated): Inkdrop Lure
hook +9, Lantern Moth surge guard + ink +40, Brass Charm bank price +8%,
Calm Water tension −18, Atlas Net bank ×2. `?scene=1..4` renders the frozen
preset frames (cover, draft, atlas map, boss).

## The 8 ink rules (all implemented in `game/src/main.js`)

1. Release paints its layer (+1 paint). 2. A full layer doubles bank prices.
3. Snap washes the layer blank and pays 0. 4. Boss release paints its layer
plus the neighbouring layer. 5. SKY fish paint only at dawn. 6. DEEP ink
never fades — DEEP paint survives a snap. 7. Banking from a blank layer
halves the ink bonus. 8. All five layers full opens the Atlas: banks +25%.
`simulate()` in the same file asserts every rule, every card effect, and a
full cast→bite→reel→bank→cast→release loop with exact coin numbers.

The entry program `main.ts` (Node, standard library only) copies `game/` and
`screenshots/` to `/output` and writes `dossier.json` via `vendor/makefun-game.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>
