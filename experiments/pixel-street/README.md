# Lantern Lane

A playable GoGo Arabic street inspired by the approved pixel-like, third-person concept. Walk through the village, enter the bakery, learn the word for bread, carry a loaf to Amina at the fountain, then explore the garden beyond the arch.

Double-click **GoGo - Play Lantern Lane.command** on the Desktop, or run `node experiments/pixel-street/serve.mjs` and open `http://127.0.0.1:3166/` in Firefox.

WASD or arrows walk. Shift runs. Drag or Q/R turns the camera. Scroll changes camera distance. E interacts, Escape pauses and P downloads a screenshot of the actual world. Click clear ground to walk there. The small objective button also walks you towards the next destination. Progress saves separately from all other GoGo versions; Pause has a restart button. `?test=1` uses separate test progress.

The street, characters, props, pixel textures and bakery are original authored geometry. No generated image is used as scenery. Three.js 0.186.1 and its MIT licence are reused from `../oasis-3d/vendor/`. The prototype runs locally without external network dependencies.

Arabic comes from `src/data/vocabulary.json`, entry `bread_1`: خُبْزٌ, bread, khubz. Pronunciation uses an installed Arabic browser voice. If unavailable, the player gets a plain explanation and transliteration. There is no music. Bird and water recordings are inherited from the previous experiment; their provenance limitation is documented in `../oasis-3d/PROVENANCE.md`. No paid asset service was used.

The main campaign and previous souk are independent. This is one short playable scene, with one interior and a small errand, not a full game or an exact reproduction of the concept illustration. Touch controls are included but have not been tested on a phone. No publishing or engine migration is implied.

Checks: `node --test experiments/pixel-street/movement.test.mjs` and, with the local server running, `node experiments/pixel-street/verify-assets.mjs`. Runtime diagnostics are at `/__state` on the loopback-only local server and contain only this prototype's in-memory game state, performance and errors.
