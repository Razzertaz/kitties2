# Kitties 2 · Harbor Café

[Play Kitties 2 in your browser](https://razzertaz.github.io/kitties2/)

![A family of cats in the harbor café](Harbor.png)

For offline play, open **index.html** directly in Edge, Chrome or Firefox. No network, server or installation is required. The 3D café uses WebGL 2. A browser without WebGL 2 uses the illustrated café. The cards and collection keep the illustrated portraits in both modes.

Select Pip, click **Feed**, then hold the pet button until all three hearts fill. Repeat with Poppy and choose **Breeding → Have a Kitten** using the heart in the bottom bar.

- Tap the name in the bottom bar to manage a cat. Use the arrows to switch cats.
- Open the top-left menu for the album, shop, room controls, music and settings. Tap the coin balance to jump straight to the shop.
- In **Settings → Graphics**, Balanced targets 60 FPS. Performance caps the scene at 30 FPS, lowers resolution and keeps only simple contact shadows. High follows the display refresh rate and uses sharper shadows. This preference stays in your browser. After 15 seconds without input the scene drops to 30 FPS until you interact again.
- Buy Harbor Bunting, Brass Bell, Golden Guardian and Lantern Night in **Shop → Décor**. Select **Lantern Night** in **Cosmetics** to switch on the paper lanterns and evening sky together.
- Unlock **Coat Finder** in **Shop → Café Helpers** for 300 coins after collecting 20 coat photos. In Breeding, turn on hints and clear any goal to use **Find best pair for new coats**.
- Find coffee and the Café Care Kit in **Shop → Café Helpers**. The kit adds **Care for All** beside the coin balance and still counts toward Harbor Projects. Buy the Window Bench and additional rooms in **Shop → Rooms**.
- Choose **My Cats → Best offers first** to see top prices. Tap **Sell** on a cat, choose a guest or a standard home and confirm. Protected cats and the last adult of each sex stay in the café.
- Use **My Cats** to sort by name, arrival, care needs or special coat. Open a cat’s profile to edit its name tag.
- In **Breeding**, use the arrows to cycle through eligible parents or pick a name from each list. Expand **Compare parent genes** to see how each trait passes to a kitten. Enable hints to see the odds.
- Browse the **Album** by color and tap a missing photo to set a breeding goal.
- In the 3D room, tap the floor to call a cat, hold any cat to select and pet it, or drag to look closer on a narrow screen. Tap **Fit** to see the whole room again.
- Open **Portrait** to rotate the camera and save a 1920 × 1140 PNG. The corner button hides the controls. Tap it again or press Escape to bring them back.

Progress belongs to this browser and location. Use **Settings → Export Save** before moving the folder, changing browsers or clearing site data. Use **Import Save** to continue from a Kitties JSON export. The new save key is separate from the original game.

## Living Cats

Tap a cat’s name to see its personality and special tricks. Each cat gets one of seven random personalities. This works for existing saves too. Personalities stay the same after renaming, moving and reloading. Kittens never inherit them. Each special coat adds its own signature gesture.

Nearby cats greet each other on their own. You can still pet or call a cat during a greeting.

Turn on **Settings → Cat sounds** to hear meows and purrs without music. The music button also enables cat sounds unless you have set them separately for this session.

## Trophy cabinet

Tap the cup in an achievement banner to place it in the wooden cabinet on the right wall. Pending trophies stay in your save. Tap the cabinet to see trophies in shelf order. Each collection has its own shape and color on the shelves and tabs. Choose a tab to check progress and see how to earn missing trophies. Special cats stay hidden until discovered. Six crowned cups stand on top for completing the album, claiming all missions, welcoming 500 kittens, housing 150 cats at once and breeding the two fully dominant or recessive genotypes.

## Café toys

Café Regulars take turns. Each cat walks to the guest caring for it, eats and receives pets at that seat, then returns home. Three regulars take turns every 20 seconds, every 10 seconds with coffee or about every 3.3 seconds with espresso. Freshly Brewed Coffee opens the coffee bar and adds cups to the table and Double Espresso upgrades them to teal cups. The teaspoon is available as soon as the first regular arrives.

Tap the **Yarn Ball** on the floor or the **teaspoon** on the Café Regulars’ table. Awake cats play right in the room. One cat can knock the spoon down, a second can bat it away and a third can return it.

With **Breeding Hints** on, the café menu checks current shop cats for alleles missing from your entire café after the first litter or when you set a goal. A goal narrows suggestions to required alleles. Tap the shop shortcut to see the highlighted cat before buying.

## Guest missions and coffee

Unlock **Café Regulars** in **Shop → Café Helpers** to meet your first guide. Tap the speech bubble above a seated guest or open **☰ → Guest missions**. A check mark means you can collect coins. A new guest taking the same seat continues the trail.

Each mission shows the guest’s current adoption wish. The tabs count eligible matches. Compare up to three top offers, or choose **View adoption wishes** to see the full list. **Sell** opens a confirmation with that guest selected and the rarity bonus included.

Each of the three seats offers eight missions. The first covers breeding and the Rose Garden, the second covers the café and adoptions, and the third helps you complete the album. Progress counts even before you open a mission.

Tap the espresso machine or choose **Coffee bar** to fill a guest’s cup from the bottom up. Two completed orders unlock the **Secret menu**, a series of four-layer logic puzzles.


## Rose Garden

Open **Shop → Rose Garden** to visit the locked gate. The garden costs 5,000 coins and requires 120 coat photos. Once purchased it appears in the café menu. Choose **Guests**, invite at least one adult of each sex and fill their bowls and hearts. Close the guest list to start the clock.

Every 30 seconds in the garden or café, each ready pair gets a 15% chance until one succeeds. The fountain boosts that chance to 25%. Upgrades expand the garden from four to eight to twelve adults. Matchmaker prioritises pairs with good odds of discovering a new coat.

Tap a name in the garden to care for a guest. Adult guests keep their café seats. Garden kittens stay in the nursery, even after growing up. They appear in the café, My Cats and the breeding roster only after **Take home**. Breeding also requires adulthood.

The nursery starts with **4 beds**. In **Rose Garden → Upgrades**, buy **Nursery Expansion** for 2,000 coins to reach 8 beds, then **Nursery Loft** for 4,000 coins to reach 12. A full nursery pauses garden births. A full café only blocks **Take home**. You can still choose **Find a home** to arrange an adoption directly from the nursery.

<details>
<summary>Spoiler · See the fully upgraded garden</summary>

![Three pairs greeting each other at sunset](RoseGarden.png)

</details>

## Development

The runtime bundle and fonts are included under assets. Use Node.js 24 and `npm ci` for development. Run `npm run build` after editing harbor.js, framing.mjs, coats.mjs, garden-pose.mjs or pose.mjs. Use `node preview.cjs` with Edge for the sample render. The separate tests.html page includes the illustrated coat catalog.

### Tests

| Command | Coverage |
| --- | --- |
| `npm test` | Game rules, motion and framing in Node, without a browser |
| `npm run smoke:2d` | Quick browser check of illustrated trophies, guest missions and toys with WebGL disabled |
| `npm run smoke` | All integration checks, including 3D, the 2D cases above and the full-size PNG export |
| `npm run test:layout` | Café and garden hit targets at nine viewport sizes |

Playwright runs headless with one browser and a fresh context per case. Windows uses installed Edge. Other platforms use Playwright's Chromium headless shell. To install it on a supported Linux host after `npm ci`, run `npx playwright-core install --with-deps --only-shell chromium`. Installing system dependencies may require administrator access. Set `CAFE_TEST_BROWSER=chromium` to use the shell on Windows too, after running `npx playwright-core install --only-shell chromium`.

The 3D checks use [SwiftShader](https://chromium.googlesource.com/chromium/src/+/main/docs/gpu/swiftshader.md) on the CPU and need no dedicated GPU. By default they halve the scene's rendering width and height, disable WebGL antialiasing and pace the continuous scene loop to about three frames per second. CSS viewport sizes and explicit scene updates are unchanged. Windows also tries to restrict the test browser's GPU process to three logical processors. On Linux you can restrict the entire run with `taskset -c 0-2 npm run smoke` if CPUs 0–2 are available.

Set `CAFE_TEST_FULL=1` for the original rendering quality and frame rate without the Windows processor limit. Set `CAFE_TEST_URL` only for a trusted build. The default is the local index.html.

### Publishing

GitHub Pages publishes the checked-in runtime from main after tests pass. Include the rebuilt assets/harbor.js when editing harbor.js, framing.mjs, coats.mjs, garden-pose.mjs or pose.mjs.

Open **Play preview → Details** in a pull request’s checks to try the game. Passing branches from this repository targeting main get a preview at `https://razzertaz.github.io/kitties2/previews/pr-N/` (replace N with the PR number). Each PR uses a separate save. Closing the PR removes its preview at the next deployment. Forks run tests only.

The publisher runs from main after the test workflow finishes. It copies checked-in runtime files from passing commits and never executes preview code. Update the runtime file list in `.github/assemble.sh` when adding new assets. Only the PR preview package includes `preview-tools.js`. Production omits the tools and the local launcher.

### Developer tools

Open **dev.html** directly in the project folder for a local preview. No server is required. If you already serve the project on localhost, open `/index.html?dev=1`. Open **index.html** without the query to return to your regular save.

In a local or PR preview, open **☰ → Developer tools · Preview**. Pick a feature to unlock it with its prerequisites and the minimum number of photos, or unlock all shop items and rooms together. To test purchases yourself, add 50,000 coins or bring the album up to 120 photos. **Complete album** fills every remaining coat photo.

Shortcuts apply to the current preview save and persist after reload. Export a clean copy before using them if you want to restore your progress later. The regular game rejects saves marked as preview-only. **Settings → New Game** resets the current preview.

Based on [Kitties](https://github.com/Razzertaz/kitties/tree/2e571ed). See LICENSE and the three license files under assets. Harbor.png shows a staged café with unlocked cosmetics. No progress from this demo is written to your game.

![Miso sleeping while Cinnamon walks across the rug](Poses.png)
