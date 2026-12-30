# Kitties 2 · Harbor Café

[Play Kitties 2 in your browser](https://razzertaz.github.io/kitties2/)

![A family of cats in the harbor café](Harbor.png)

For offline play, open **index.html** directly in Edge, Chrome or Firefox. No network, server or installation is required. The 3D café uses WebGL 2. A browser without WebGL 2 uses the illustrated café. The cards and collection keep the illustrated portraits in both modes.

Select Miso, click **Feed**, then hold **Hold to pet** until all three hearts fill. Repeat with Cinnamon and choose **Breeding → Have a Kitten**. In the 3D café, **Portrait** follows the selected cat. Turn the camera using the arrows and choose **Save PNG** to take a 1920 × 1140 picture. The music note starts or stops the optional waltz.

Progress belongs to this browser and location. Use **Settings → Export Save** before moving the folder, changing browsers or clearing site data. Use **Import Save** to continue from a Kitties JSON export. The new save key is separate from the original game.

## Development

The runtime bundle and fonts are included under assets. Use Node.js 24 and npm ci for development. Run npm run build after editing harbor.js, npm test for game rules, npm run smoke for isolated headless Edge integration tests and node preview.cjs for the sample render. The separate tests.html page includes the illustrated coat catalog.

GitHub Pages publishes the checked-in runtime from main after tests pass. Include the rebuilt assets/harbor.js when editing harbor.js.

Based on [Kitties](https://github.com/Razzertaz/kitties/tree/2e571ed). See LICENSE and the three license files under assets. Harbor.png shows a staged café with unlocked cosmetics. No progress from this demo is written to your game.
