# The Spring Souk

A separate playable 3D GoGo Arabic experiment. Explore one outdoor souk, gather bread, dates and water, then deliver them to the teahouse. Recognise the Arabic word for bread to lay the table and open the upper garden bridge.

Double-click **GoGo - Play the 3D Souk.command** on the Desktop. The project also contains **Open Spring Souk.command**. Both launch the local version in Firefox. From a terminal, run `node experiments/oasis-3d/serve.mjs`, then open `http://127.0.0.1:3156/`.

Walk with WASD or arrows, hold Shift to run, and press E to talk. Click clear ground to walk there, or use the objective's walking button. Q and R turn the camera; scrolling adjusts its distance. Journal saves learned words. Overview shows the whole settlement. Photo downloads the actual rendered world. Escape pauses, with a restart option that affects only this experiment.

The buildings, canals, bridges, fountain, market stalls, books, pottery, plants and furniture are real geometry exported from the authored Blender scene. Characters walk and turn; water, fountain ripples, birds, the garden gate and waterwheel move in the browser. There are no generated-image backgrounds. The main 2D campaign is unchanged.

## Files

- `game.js`: rendering setup, input, NPCs, conversations, errand and local save.
- `movement.js`: physical surfaces, collision and pathfinding.
- `world.js`: runtime geometry, animated characters and environmental motion.
- `assets/world.glb`: 26 material batches, 523,141 source triangles, 17.9 MB.
- `assets/playable-souk.blend`: editable authored geometry.
- `export-world.py`: rebuilds the geometry from the earlier original Blender builder in `docs/stills-3d-oasis-experiment/build.py`.
- `vendor/`: Three.js 0.186.1 and its GLTF loader, locally bundled under the included MIT licence.

Run `node --test experiments/oasis-3d/movement.test.mjs` for traversal checks. F3 shows runtime position, frame rate and errors. The local server's `/__state` endpoint exposes only this prototype's latest runtime diagnostics, in memory, on the local computer.

This is an outdoor exploration experiment with one short errand, not a converted campaign. Building interiors are scenery. Arabic pronunciation uses an installed Arabic browser voice when available, otherwise the written word and transliteration remain available. Touch controls are included but have not been tested on a phone. Art direction still needs Melusi's judgement.
