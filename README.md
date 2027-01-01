# Kitties 2 · Harbor Café

[Play Kitties 2 in your browser](https://razzertaz.github.io/kitties2/)

![A family of cats in the harbor café](Harbor.png)

For offline play, open **index.html** directly in Edge, Chrome or Firefox. No network, server or installation is required. The 3D café uses WebGL 2. A browser without WebGL 2 uses the illustrated café. The cards and collection keep the illustrated portraits in both modes.

Select Pip, click **Feed**, then hold the pet button until all three hearts fill. Repeat with Poppy and choose **Breeding → Have a Kitten** using the heart in the bottom bar.

- Tap the name in the bottom bar to manage a cat. Use the arrows to switch cats.
- Open the top-left menu for the album, shop, room controls, music and settings. Tap the coin balance to jump straight to the shop.
- Use **My Cats** to sort by name, arrival, care needs or special coat. Open a cat’s profile to edit its name tag.
- In **Breeding**, expand **Compare parent genes** to see how each trait passes to a kitten. Enable hints to see the odds.
- Tap a 3D preview in **Breeding** or the **Shop** to turn it around. Browse the **Album** by color and tap a missing photo to set a breeding goal.
- In the 3D room, tap the floor to call a cat, hold any cat to select and pet it, or drag to look closer on a narrow screen. Tap **Fit** to see the whole room again.
- Open **Portrait** to rotate the camera and save a 1920 × 1140 PNG. The corner button hides the controls. Tap it again or press Escape to bring them back.

Progress belongs to this browser and location. Use **Settings → Export Save** before moving the folder, changing browsers or clearing site data. Use **Import Save** to continue from a Kitties JSON export. The new save key is separate from the original game.

## Living Cats

Tap a cat’s name to see its personality, friendships and special tricks. Each cat gets one of seven random personalities. This works for existing saves too. Personalities stay the same after renaming, moving and reloading. Kittens never inherit them. Each special coat adds its own signature gesture.

Choose **Say hello** on a profile to introduce two nearby cats, or let them meet by themselves. After three successful meetings they become best friends. You can still pet or call a cat during a greeting. Reduced Motion keeps manual greetings in place.

Turn on **Settings → Cat sounds** to hear meows and purrs without music. The music button also enables cat sounds unless you have set them separately for this session.

## Café games

Choose an awake cat. Tap the toy in the café or open its game in the top-left menu.

- **Yarn Rally** unlocks when you bring out the Yarn Ball. Slide the paw with a finger, mouse or arrow keys. Catch ten returns before you miss three. Hitting the yarn off-centre changes the return angle.
- **Teaspoon Tunes** unlocks with Café Regulars. Repeat the cat’s growing pattern by tapping the cups or pressing 1, 2 and 3. Turn on ♫ to hear the notes. The cups also light up for silent play.

New personal bests pay two coins per return or five per tune, up to 20 coins per game in total. Records travel with your save. Reduced Motion slows the games.

## Lantern Bay

Choose **☰ → Lantern Bay** or tap the sailboat in the 3D café. Take a cat to Gull Pier, pick a ripple and wait for a bite. Reel when the needle reaches the striped band. Use **1 / 2 / 3** to cast, **Space** to reel and **Escape** to head back. Turn on **Calm fishing** to skip the timing challenge.

Seal the first letter back in the harbour. Seven letters connect your café to three fishing spots, fifteen fish and a lantern festival. Take the same cat along to build your bond. The **Field guide** keeps your records and letters.

Tap the espresso machine or choose **Coffee bar** to fill a guest’s cup from the bottom up. Two completed orders unlock the **Secret menu**, a series of four-layer logic puzzles.

![Apricot Sound at sunset](LanternBay.png)


## Rose Garden

Open **Shop → Rose Garden** to visit the locked gate. The garden costs 5,000 coins and requires 120 coat photos. Once purchased it appears in the café menu. Choose **Guests**, invite at least one adult of each sex and fill their bowls and hearts. Close the guest list to start the clock.

Every 30 seconds in the garden or café, each ready pair gets a 15% chance until one succeeds. The fountain boosts that chance to 25%. Upgrades expand the garden from four to eight to twelve adults. Matchmaker prioritises pairs with good odds of discovering a new coat.

Tap a name in the garden to care for a guest. The nursery keeps garden kittens separate from the breeding roster, even after they grow up. Everyone keeps a café seat. **Take home** removes a nursery listing and **Find a home** starts the usual adoption confirmation. No one is adopted automatically.

<details>
<summary>Spoiler · See the fully upgraded garden</summary>

![Three pairs greeting each other at sunset](RoseGarden.png)

</details>

## Development

The runtime bundle and fonts are included under assets. Use Node.js 24 and npm ci for development. Run npm run build after editing harbor.js, framing.mjs, coats.mjs, garden-pose.mjs or pose.mjs, npm test for game rules, npm run smoke for isolated headless Edge integration tests, npm run test:layout for viewport checks and node preview.cjs for the sample render. The separate tests.html page includes the illustrated coat catalog.

GitHub Pages publishes the checked-in runtime from main after tests pass. Include the rebuilt assets/harbor.js when editing harbor.js, framing.mjs, coats.mjs, garden-pose.mjs or pose.mjs.

Open **Play preview → Details** in a pull request’s checks to try the game. Passing branches from this repository targeting main get a preview at `https://razzertaz.github.io/kitties2/previews/pr-N/` (replace N with the PR number). Each PR uses a separate save. Closing the PR removes its preview at the next deployment. Forks run tests only.

The publisher runs from main after the test workflow finishes. It copies checked-in runtime files from passing commits and never executes preview code. Update the runtime file list in publish.yml when adding new assets.

Based on [Kitties](https://github.com/Razzertaz/kitties/tree/2e571ed). See LICENSE and the three license files under assets. Harbor.png shows a staged café with unlocked cosmetics. No progress from this demo is written to your game.

![Miso sleeping while Cinnamon walks across the rug](Poses.png)
