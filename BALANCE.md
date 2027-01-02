# Harbor Café balance

## What counts as complete

Winning requires 240 Standard, 240 Colorpoint and 20 Special photos. A repeat adds nothing. The purchase goal covers all 35 permanent shop items (62,859 coins) and the nine extra rooms (3,960 coins), for **66,819 coins**. Rose Garden and its upgrades account for 52,000 of that total. The simulation also pays for two opening cats. Repeatable cat purchases and collecting all 82 achievements are separate from these two goals.

## Historical results for the 500-photo album

These runs predate the special-coat adoption bonus and revised coffee menu. The simulator now pays 100 coins for sending a special cat to a standard home and adds 150 coins to guest offers for special cats. It serves 10 random Basic orders for 8 coins each. New runs can therefore reach purchases at different times.

All **216 runs** reached both goals before the 80-hour cutoff. Each pace used the same 72 seeds, 77 through 148, covering a full rotation of the starting shop offers. Times are median active hours with the 10th and 90th percentiles in parentheses. The last column counts players who had already made every permanent purchase when the win screen appeared.

| Pace | Album | Purchases | Both goals | All bought by victory |
| --- | ---: | ---: | ---: | ---: |
| Focused | 7.99 (7.03–9.12) | 9.22 (8.74–10.07) | 9.26 (8.75–10.07) | 4/72 |
| Steady | 15.80 (13.51–18.57) | 16.12 (15.07–17.35) | 16.31 (15.35–18.57) | 28/72 |
| Relaxed | 32.45 (26.24–36.71) | 27.88 (26.25–29.08) | 32.45 (27.25–36.71) | 60/72 |

Each run reaches both goals at the later of its two timestamps. The ranges measure variation across seeds for a particular strategy. Player decisions and time spent in menus could produce a wider range.

## How closely do the two collections finish?

| Pace | 480 regular | 20 special | Special minus regular (hours) | Within 2 hours | Special last |
| --- | ---: | ---: | ---: | ---: | ---: |
| Focused | 7.40 | 7.99 | 0.64 (0.28–1.25) | 72/72 | 71/72 |
| Steady | 15.04 | 15.78 | 0.56 (-0.11–1.48) | 71/72 | 63/72 |
| Relaxed | 32.07 | 27.82 | -2.65 (-10.67–0.57) | 33/72 | 19/72 |

The gap is measured within each run before taking the median. A negative gap means the specials finished first. At a steady pace the median extra wait for a special was 34 minutes. In the relaxed profile the two collections were more spread out. In 53 of 72 runs a regular coat was last.

The 20 variants share a base chance of 1.68% per kitten. At 475 regular photos, half of repeat specials in the café are redirected to missing variants. At 480, all repeats there are redirected until the album is complete. In the garden, only Star Roses (3.36%) and Wishing Well (25% or 50% redirection) change the odds. See [special coat probabilities](GAME_DESIGN.md) for individual weights.

### Where time goes at the steady pace

| Milestone | Median active hours |
| --- | ---: |
| 120 photos | 1.66 |
| Rose Garden purchased | 2.75 |
| Wishing Well I purchased | 8.63 |
| Star Roses and Wishing Well II both purchased | 9.93 |
| All 480 regular coats found | 15.04 |
| All 20 specials found | 15.78 |
| All 500 photos found | 15.80 |
| Last permanent purchase | 16.12 |

The median number of kittens bred by victory was about 4,827. The median remaining funding gap was about 1,788 coins at the winning birth, before rehoming that litter or claiming any final rewards. The median time spent finishing purchases after victory was 0.34 hours, including runs with no extra time. The 90th percentile was 2.08 hours.

### Saving for Wishing Well

The player buys Star Roses, Wishing Well I (4,000 coins) and Wishing Well II (6,000 more) in succession. The table shows median active minutes between purchases, with the 10th and 90th percentiles in parentheses.

| Pace | Star Roses to Well I | Well I to Well II |
| --- | ---: | ---: |
| Focused | 30.82 (24.36–36.32) | 49.76 (41.94–58.93) |
| Steady | 57.06 (49.87–68.91) | 84.96 (75.12–99.08) |
| Relaxed | 98.31 (89.13–110.80) | 146.18 (133.21–162.81) |

With a single 10,000-coin purchase, the steady player waited about 143 minutes after Star Roses. The split gives the first benefit after about 57 minutes. The median time to complete the album at that pace changed from 15.79 to 15.80 hours.

## Running the current simulation

Run `npm run balance -- 72` for the full comparison, or `npm run balance -- 5 steady` for a shorter check. The default is five runs at each pace. Use `node balance.cjs 72 steady --json` for individual seeds, purchase times and income by source. Individual timestamps are elapsed seconds. The summary reports hours. A run stops at both goals or at 80 active hours. The output lists any unfinished runs and the sample size for each milestone.

The simulator starts a new café with Pip, Poppy and 30 coins. It uses the game's own shop, inheritance, special rolls, garden rounds, adoption prices and mission rules. Each run checks the final save with the game's decoder and reconciles every coin spent or earned. It never uses preview grants or loads player saves.

| Assumed pace | Manual cycle | Time in café or garden per cycle | Use an available guest offer | Choose a pair using breeding advice |
| --- | ---: | ---: | ---: | ---: |
| Focused | 20 s | 6 s | 100% | 100% |
| Steady | 35 s | 14 s | 75% | 80% |
| Relaxed | 60 s | 25 s | 50% | 60% |

These are modeled play styles. The game has no timing data from real players in this study. A cycle includes care, selecting parents, breeding and handling the litter. The simulation adds time for early manual care, purchases, inviting garden guests, choosing a new target and managing promising kittens. Garden rounds accrue only during the stated portion outside menus. Real players may pause to read, decorate, explore or choose names. Only active play is estimated.

All three players start by buying a female Saffron and male Mist to cover the required alleles. They build a varied roster, buy Large Basket and Coat Finder early, and use three-kitten litters when possible. Guided turns favor pairs with the best odds of a missing regular coat. Once those odds fall below 5%, the player picks a gap, keeps useful offspring and returns to the shop pair for missing genes. Other turns use a random eligible pair. This assumes familiarity with breeding and the willingness to rehome most kittens.

The player claims eligible mission rewards, serves 10 Basic orders and uses ordinary homes for nursery kittens. The garden is expanded before buying Star Roses and Wishing Well. The two special upgrades work only on garden births. The player continues after the first goal until both are reached.
