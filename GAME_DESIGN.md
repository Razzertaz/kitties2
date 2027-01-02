# Kitties — current game design

This describes implemented gameplay, not a roadmap. Use it for brainstorming and design discussions; verify exact behavior against the source before implementing changes.

## Experience and goals

A cozy English-language, single-player harbor café with original SVG cats and scenery. The core loop is care → breed → discover coats → find homes → reinvest in upgrades. Start with 30 coins, Pip (male), Poppy (female), one 15-seat room and two album photos. Complete the 500-photo album to win. Collecting all 82 achievements is a separate goal. Guest stories, room expansion and cosmetic projects provide additional progression.

## Genetics and breeding

Eight inherited loci, in order B D A L S O P C. B, D, A, L, S, P and C are diploid autosomal loci. O is X-linked: females have OO, Oo or oo; males have O– or o– (one allele plus a blank second position). Sons inherit O/o only from their mother; daughters inherit one allele from each parent. Only female Oo cats are tortoiseshell.

| Locus | Expression |
| --- | --- |
| B | B dominant black base; bb chocolate |
| D | D normal intensity; dd dilute (blue/lilac/cream) |
| A | A tabby; aa solid |
| L | L short hair; ll long hair |
| S | Ss no white, ss socks, SS blaze |
| O | Female oo non-orange, OO red/cream (masks B), Oo tortoiseshell mix; male o– non-orange or O– red/cream |
| P | PP marbled, Pp striped, pp spotted |
| C | CC and Cc non-colorpoint; cc colorpoint (Siamese pattern) |

Ten color groups × four visible coats (solid or one of three tabby patterns) × two lengths × three white markings × two colorpoint states = 480 visible phenotypes. There are 6,561 female and 4,374 male genotypes. The O draw has four equally likely outcomes, combining either maternal allele with the paternal X or Y. P has three distinct outcomes: PP marbled, Pp striped, and pp spotted. C has two visible outcomes: CC/Cc are non-colorpoint and cc is colorpoint. The album has separate Standard and Colorpoint collections of 240 each. Colorpoints have blue eyes and tinted body fur with darker ears, mask, paws and tail. The mask and tail retain tabby and tortoiseshell markings. AA and Aa show the pattern. With aa the P pair is inherited but hidden, including on red and patched cats. All P pairs then count as one photo, with their odds combined. Pattern requests only accept tabbies. Tortoiseshell pattern names include torbie and calico. Five base cats cost 12 coins each with selectable sex. Each new game selects two different genotypes from the non-orange Miso shop line using the new-game seed, so their genotypes are repeatable within a save but vary between new games. Both starters follow shop rules: Ss and Pp are fixed; B, D, A, L and C use only the shop's available pairs; and neither starter carries the orange allele (o– for Pip, oo for Poppy). The shop sells black, chocolate and red cats. Each base purchase advances all five offers. Each line cycles through all 72 combinations of BB/Bb/bb, DD/Dd, AA/Aa/aa, LL/Ll and CC/Cc; shop cats always have Ss and Pp. Both LL and Ll are always available. Saffron always has OO (O– for males), the other four oo (o– for males). Both D states and both C states are always available. Buying Saffron followed by Mist of the opposite sex always allows fully mixed offspring. Long hair, dilution, marbled and spotted tabbies, white socks and blazes, and colorpoints require breeding before album repurchase. Cards show visible traits including absence of colorpoint. Select the genes for carrier and hidden trait details. The Six Base Colors achievement requires at least one collected coat in each of the six base color groups: Black, Blue, Chocolate, Lilac, Red and Cream. The original reference genotypes used to define the five shop lines follow.

| Base | Genotype |
| --- | --- |
| Miso | BB DD aa Ll ss oo Pp Cc |
| Cinnamon | bb DD AA Ll Ss oo Pp Cc |
| Truffle | bb DD aa Ll ss oo Pp Cc |
| Mist | BB Dd AA Ll Ss oo Pp Cc |
| Saffron | bb DD aa Ll ss OO Pp Cc |

### Special coats

Each kitten in the café or Rose Garden independently rolls for a non-inherited special coat after normal inheritance. The base chance is 1.68% per kitten. Each variant in a pair has the same initial probability. Rainbow and Lagoon each have 0.30%, Golden and Honeycomb 0.22%, Cosmic and Clover 0.16%, Aurora and Strawberry 0.10%, Frost and Amethyst 0.03%, Sakura and Koi 0.01%. Ember, Moonlight, Prism, Stardust, Firefly, Monarch, Eclipse and Phoenix each have 0.005%. Duplicate discoveries keep the first portrait. In 3D special coats have a subtle emissive texture with no separate halo. Long-haired cats have tufted ears, fuller cheeks, a ruff and a tapered plume. Cosmic wears a pair of tilted rings and a small planet.

At 475 regular photos, a duplicate café special has a 50% chance of becoming a missing variant. At 480, every café special is new until all 20 have been found. Missing variants are drawn in proportion to their original weights. This leaves the overall chance of a special unchanged. Garden kittens use the garden upgrades below instead.

Breeding requires two distinct adults of opposite sex, both fed and petted, a rested mother and available capacity. Parents lose both care flags after breeding. Mother rests 20 seconds; kittens mature in 60 seconds. One manual feeding can subtract 30 seconds from a born kitten's remaining growth time, even if its bowl was already filled automatically. Large Basket enables litters of up to three, constrained by capacity. Breeding selectors are alphabetical. Arrows cycle through adults of the corresponding sex and wrap at either end. Target hints rank available pairs by phenotype probability, compatible loci and missing care. Any Standard or Colorpoint coat can be selected as a breeding goal, including collected photos via their detail dialog. A missing coat clears the goal when discovered; a collected coat becomes a persistent repeat goal until cleared or replaced and survives saving/reloading. Clicking an active missing goal again, using Clear Breeding Goal in the Album, photo detail or Breeding dialog clears either type. Each matching kitten for a repeat goal receives a Breeding Goal Met stamp on its birth photo; genuinely new discoveries retain the New in Album stamp. Goals match phenotypes, not exact genotypes. The breeding forecast shows the colorpoint chance and 12 coats per page, putting a reachable goal first. Exact single-kitten odds average male and female offspring probabilities using their sex-specific X-linked inheritance paths; chance of at least one match in n kittens is 1−(1−p)^n.

## Care and room life

Care flags are binary. Petting is a hold gesture until the brush upgrade allows one-tap completion. Feeding takes two seconds; petting has a short finish phase. A per-cat activity lock prevents overlapping eating, petting and playing, including guest and bulk care. Other cats remain available. Pair and café care grant benefits immediately and animate care sequentially. Room/dialog changes do not cancel care. Activity labels must not shift the profile layout. Once Café Care Kit is owned, Care for All beside the coin balance activates café-wide care, just like the button in Café Helpers. Food bowls appear only during meals. Both controls are unavailable when all cats are cared for or a cat needing care is busy.

Café Regulars adds up to three seated guests. Each guest has a 60-second timer during café or Breeding view while the tab is visible. Turns are evenly spaced, prioritizing the current room and skipping busy cats. Freshly Brewed Coffee (150 coins) reduces each timer to 30 seconds. Double Espresso (300 coins, after the first upgrade) reduces it to 10 seconds. The cat walks to the assigned seat for both petting and food, then returns home. Automatic care does not consume the kitten feeding boost.

Tapping either toy starts play in the room with no scoring. Yarn rallies involve up to five awake cats. Manual spoon play allows one to three cats of any age. A kitten can knock the teaspoon off the guests' table, prompting two other available awake cats to play; this can also occur spontaneously after a litter. Cats also rest and move around room furniture. Room changes shift the harbor view.

## Collection, adoption and guests

Special cats have their own album photos, #481–#500. The first kitten of each variant unlocks its photo. A special kitten leaves the ordinary photo for its genes and any corresponding breeding goal unchanged. Each special counts once toward photo milestones. Completing the album requires all 240 Standard, 240 Colorpoint and 20 Special photos. Players who previously completed the 240-, 480- or 490-photo album retain their medal and can complete the expanded album once. The Special tab hides genetic descriptions. Special cats pass on their ordinary genes, and each kitten rolls independently for a special coat. The forecast accounts for that roll when showing the chance of an ordinary photo.

The album retains the first discovered genotype and breeding depth for each phenotype even after the cat leaves. Collected cats can be purchased again with selectable sex except that Oo coats are female only. Other coats retain their appearance when the O genotype is adapted to the selected sex. For album pricing the single male allele counts like a matching homozygous pair. Cost = 80 + 60 × min(depth,16) + 25 × minimum number of differing gene pairs from any base genotype. Offspring depth is one plus the greater parental depth.

Find a Home pays 10 coins for a regular cat and 100 for a special cat. Protected cats cannot be adopted, and at least one adult of each sex must remain. Three active guests offer requests for cats born in the café. Each story has three steps, paying 18/26/36 coins plus a rarity bonus. Bonus = round(4 × log2(1/p)), where p is the probability of the underlying regular phenotype from its parents. A special coat adds 150 coins to any guest offer. Matching offers appear alongside ordinary adoption. Completing a story replaces that guest. Six initial scripted stories lead into seeded generated stories. Yarn colors unlock after 5, 15 and 30 completed stories.

Each fulfilled request creates a postcard. Special cats always send foil cards, including after a standard adoption. These extra cards leave guest progress unchanged. Each note combines a story update with a moment inspired by the cat’s temperament or its special coat. The archive keeps unique messages and replaces duplicate notes from older saves. The Postcard Rail displays up to three portraits. Tapping one opens the full card.

## Economy and progression

One room holds 15 cats; ten rooms hold 150. Window Bench unlocks additional rooms. Room 2 costs 300 coins and requires 20 photos; each subsequent room adds 35 coins and five required photos. Cats can move between rooms with vacant seats, individually from their profile or together from My Cats. Bulk moves are all-or-nothing if the destination lacks space; selected cats already in the destination stay in their seats.

| Purchase | Coins | Photos | Prerequisite / effect |
| --- | ---: | ---: | --- |
| Base cat | 12 | 0 | Free seat |
| Grooming Brush | 44 | 0 | One-tap petting |
| Yarn Ball | 48 | 0 | Ambient cat play |
| Café Regulars | 150 | 8 | One guest |
| Second Guest | 250 | 8 | Café Regulars |
| Third Guest | 400 | 8 | Second Guest |
| Freshly Brewed Coffee | 150 | 0 | Café Regulars; guest care every 30 seconds |
| Double Espresso | 300 | 0 | Freshly Brewed Coffee; guest care every 10 seconds |
| Pair Care Tray | 200 | 8 | Brush; care for both parents |
| Window Bench | 270 | 16 | Unlock room purchases |
| Large Basket | 750 | 24 | Larger litters |
| Red Bow / Mint Scarf | 6 each | 0 | Wearable, one cat per accessory |
| Sun Rug / Hanging Plant | 10 each | 0 | Decoration |
| Coat Finder | 300 | 20 | Find the best pair for missing coats in Breeding |
| Harbor Bunting | 80 | 0 | Window pennants |
| Brass Bell | 160 | 0 | Counter decoration |
| Lantern Night | 950 | 0 | Evening sky and lanterns together |
| Golden Guardian | 1200 | 0 | Golden cat statue |
| Pair Journal | 180 | 12 | Save three breeding pairs |
| Postcard Rail | 345 | 24 | Display three postcards |
| Café Care Kit | 1000 | 40 | Tray and Care for All across rooms |
| Golden Hour | 900 | 60 | Sunset |
| Cozy Corner | 1350 | 80 | Bed and optional blanket |
| Starlit Harbor | 1800 | 100 | Night scenery |

## Achievements

82 persistent achievements cover first litter, care counts (10/100/500), all six base colors, recessive long hair and dilution, all eight heterozygous loci, Lilac, Blue and Cream kittens, all three tabby patterns, Colorpoint, Spotted and Marbled kittens from two Pp parents, Colorpoint from two Cc parents, Tortoiseshell and Tortoiseshell Colorpoint kittens, all-uppercase and all-lowercase offspring genotypes, and a three-kitten litter (A Full House), all white markings, guest requests and stories (3/10/30), four core upgrades, decoration/accessory combination, album milestones (12/30/60/90/500), births (25/100/500), adoptions (25/100), rooms (5/10), simultaneous cats (15/150), regulars, all six Harbor Projects, two dressed cats, three journal pairs, three displayed postcards, album purchase, manual kitten boost, protection, the coffee bar, nine distinct Basic drinks, a secret recipe, each of the three complete coffee books, 100 served drinks, all 24 mission rewards and 1 or 50 births in Rose Garden. Breeding-specific goals count offspring, not shop cats or album purchases; the game stores discovered bred coat phenotypes, exact offspring genotypes and special parent-to-kitten combinations. Older saves recover evidence from offspring still present in the café. The achievements screen groups goals into Getting Started, Breeding & Genetics, Coat Collection, Care & Growth, Café & Community, Expansion & Style, and Special Discoveries. The twenty special-cat achievements remain anonymous until each matching variant is discovered. The achievements button becomes gold with a medal when all are earned. Existing IDs remain stable, and new achievements can be backfilled when save evidence supports them. A chime and persistent banner announce earned trophies. Each tap places one cup in its fixed spot. Six crowned cups flank two animated maneki-neko above the eight shelves. The white cat rewards all 480 regular coats, and the golden cat rewards all 20 shiny coats. Players can inspect and rotate these eight 3D trophies. Pending award IDs are saved in order. Existing awards without a pending entry are already on display.

## Interface and persistence

My Cats supports searching and filtering by room, sex, age and genes. Move cats mode supports selecting individual cards or all matches across pages, and choosing a destination with a live free-space check. Cosmetics in the café menu manages owned decorations (rug, plant, cozy corner and blanket), unlocked harbor skies including Lantern Night, festival décor, yarn ball visibility and colors, and opens the postcard rail controls without visiting the Shop. It uses the same saved choices as the Shop across all rooms; it lists accessories and links to the selected cat’s profile for dressing. Breeding includes probability guidance and optional hints. Settings offers graphics profiles, hints and JSON save export/import. Saves use version 6 and localStorage. V3/V4 saves migrate to sex-linked O genotypes for cats and ancestors; male OO/Oo becomes O– and male oo becomes o–. Existing photos and progress are retained. Historical litters keep their original O values for validation and guest rewards. Future litters use the new inheritance rules. Original winners keep their medal and can complete the expanded album. Previews use isolated keys. Existing room assignments are migrated from older capacity layouts. Invalid imports must not overwrite the current café; damaged or blocked storage is handled with warnings and export/recovery options.

## Design guardrails

Preserve the cozy collection loop, meaningful breeding choices, visible genetic diversity, responsive stable layouts, local/offline play and existing saves. Treat these as design guidance, not a prohibition on new ideas. Avoid introducing dependencies or changing established rules accidentally. For exact implementation consult genetics.js, game.js, scene.js and ui.js; acceptance coverage is in tests.js.

## Kitties 2 additions

Kitties 2 renders the room and cats with Three.js, retaining illustrated album cards. Each cat has an articulated face, ears, tail and paws. While walking, the cat faces its direction of travel and steps with all four legs. Stride length scales with body size. Sleeping cats curl up with closed eyes, a still head and gentle breathing. Only Curious cats turn their heads to follow the pointer while awake and idle. The selected cat can be followed in Portrait mode, with an adjustable camera and a PNG export. The music control plays a synthesized waltz and short care and birth cues for this session.

After buying Coat Finder in Café Helpers, with hints enabled and no specific goal, Find best pair for new coats sums exact probabilities for all missing photos per kitten. It considers adult pairs across the café, excluding resting mothers. Ties prefer less outstanding care. The button changes the selection only. Care, busy checks, space, and the explicit breeding action still apply. The first litter prompt tracks four care steps for the selected pair.

Kitties 2 uses the separate .harbor3d storage suffix. V6 reindexes older photos and goals to follow the saved genes under the updated P and S rules. Historical postcards retain their original request checks. Transfer an original café manually via JSON.

### Room controls

The room fills the viewport. The top-left menu contains secondary actions and progress. The bottom bar switches cats, opens the selected profile, handles care and highlights Breeding when the current pair is ready. Breeding links back to each parent needing care. The top-right corner button toggles an unobstructed view.

In 3D, tapping a free patch of floor calls the selected cat over for 2.6 seconds before it walks home. Idle cats occasionally explore in rooms with up to seven cats. Petting stops a walking cat at its current position. It stays there throughout petting and pauses for another 2.6 seconds before walking home. Feeding can still interrupt a walk. Holding any cat selects it and starts the same petting interaction as the button. Holding the portrait view pets the selected cat. A ripple marks accepted floor calls. The coin balance opens the shop directly. Dragging pans a narrow view or rotates a portrait. These interactions do not change the save schema or rewards.

## Guest missions and coffee

The Guests screen shows three adoption wishes and a postcard archive from the start. Each guest tab counts available matches and lists only eligible cats in descending price order. Each regular adds an independent trail of eight objectives to that seat’s tab. Seat 1 guides breeding through 50 Rose Garden births. Seat 2 covers coffee, homes, guest stories, rooms, projects and 25 garden births. Seat 3 guides collection through the full album. Progress is cumulative. Speech bubbles show an ellipsis for advice and a check for a claimable reward. The Guests menu entry opens the first claimable reward if one is ready. Progress follows the seat when the guest changes.

Each claim verifies the current seat, step and goal before paying once. The first seven milestones in row order pay 12, 22, 32, 44, 55, 80 and 125 coins. Later goals pay up to 500 coins. Existing campaign payouts count toward these steps.

The counter has three tickets. Basic shows the steps and pays 8 coins. Two Basic drinks unlock Medium (three different ingredients for 21 coins) and Hard (four for 36 coins). Each puzzle has exactly one solution. Each ticket keeps its own cup while the bar is open. A success redraws just that ticket from 10 equally likely named recipes. Repeats pay the full amount. The current orders and solved recipes persist in the save. Each book reveals solved recipes first, then unsolved names, alphabetically within each group. Both puzzle levels count toward Secret Ingredient. Older saves keep their serving totals and unlock entries whose solutions match earlier puzzles. Undo and retries are free.

Version 6 saves keep completed orders, secret puzzles and mission progress. Loading an older campaign grants previously earned decorations and combines paper lanterns and the evening sky into Lantern Night.

## Rose Garden

The optional Rose Garden unlocks at 120 coat photos for 5,000 coins. Garden Expansion costs 3,000 and raises the limit from four to eight adults. The 6,000-coin Butterfly Pavilion requires the expansion and allows twelve. The Fountain of Love costs 4,500 and raises the per-pair probability from 15% to 25%. Matchmaker costs 10,000 and ranks eligible pairs by the summed probability of all uncollected coat outcomes.

Star Roses (7,500 coins) doubles each special variant’s initial probability for garden births, bringing the combined rate to 3.36%. Wishing Well I (4,000 coins) redirects 25% of repeat specials to missing variants, in proportion to their original weights. Wishing Well II requires level I and raises the chance to 50% for another 6,000 coins. Owners of the original Wishing Well receive both levels on load. Once all twenty are collected, repeats keep their original distribution. Star Roses and Wishing Well can be purchased in either order. Both apply only to garden kittens and leave pair success, inheritance and manual breeding unchanged.

An active round lasts 30 seconds. Time advances in the visible café or garden, including the nursery, while the roster has at least two cats and the nursery has a free bed. The timer stops during menus, petting gestures, manual pause and background time. Reloading starts a new round. Each ready adult can participate once per round. Eligible pairs rotate and roll in order until the first success. A success uses the same inheritance, care costs, rest, album and achievement rules as a single manual birth. A large basket cannot increase an automatic litter.

Invited adults keep their café seats. The nursery starts with four beds. Nursery Expansion costs 2,000 coins and raises the limit to eight. Nursery Loft requires the expansion and costs 4,000 coins for a total of twelve. These upgrades are independent of adult guest capacity.

Nursery residents retain their IDs and have no café seat, even as adults. Take home requires one free seat and prefers the current room. Find a home allows direct adoption with confirmation. Both actions free a bed and preserve the garden birth count. Existing saves release the old reserved seats on load. If the nursery already exceeds its limit, all residents stay and births wait for a free bed.

The guest list, nursery, birth count and pause switch persist in the save. The locked gate shows photo progress and cost without loading the garden. Buying the garden opens the gate once. Players can skip the animation, and the system preference for reduced motion bypasses it.


## Living Cats

A seeded draw from the café seed and cat ID selects a stable personality for every cat. It is independent of family, coat, name and breeding odds. Shiny cats also have a coat-specific gesture.

The room animation clock drives greetings, grooming, napping, tag and solo gestures. Care and calls can interrupt the choreography. Cat voices and purring are synthesized locally and can be enabled separately from the music for the current session.
