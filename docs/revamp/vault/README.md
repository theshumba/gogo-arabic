# Underways

In the pause menu, open Cisterns, Crew operations, Underways. The first journey is The well ran clear. Each of the ten houses has three bridge plans and a machine whose moving parts reflect the puzzle. Tap a walkable square or use the direction buttons. A gold triangle points to an efficient next plate. The blue envelope pauses the tide and opens a request from shore. The 30 Arabic notes are original drafts. They include English help and a word from the existing course, with audio only when the game has a recording. They do not set course mastery.

Walk onto a plate and use it, or call a ready bench. Support gives a trade order without moving the mechanism. At the east gate, charge the benches before calling them in the displayed order. Missing the relay drops the hold. The machine stays set. Each company includes the player. The two workers visible per bench represent a larger simulated shift. Teammates from the town work on individual cycles, with veterans recognised across jobs. No network or other player is involved.

After either of the first two rooms, Launch rescue ferry takes an optional detour. Row alongside a stranded neighbour, collect one passenger and land them at the striped dock. The numbered shifts open the lock. The second tide reverses the channels. Finishing a crossing powers the next room. The two extra bolts are paid only when the journey ends.

## Authored and generated

- The ten mechanisms, 30 layouts, 30 letters, ten channels, 16 order rules and eight site conditions are authored. The 160 orders combine one house and one rule. They reuse the matching Headworks identifiers. The landing list uses the existing 120 sites.
- The order, landing and phase determine the machine setting. A bridge survey changes deck foundations, station locations and extra shortcuts. A compact search finds a way from a changed setting. It never awards or executes a solution.
- The crew office adds an optional underways field inside the existing vault save. Only one crew activity is active at a time. An input trace rebuilds a suspended watch. Invalid traces leave the lodge, prior medals and workshop inventory available. Awards are applied on the original transition to the final receipt. A house can keep apprentices or a crossing for the next visit.
- The ordinary cistern, Crew missions, Headworks and races remain available. Underways grants workshop bolts and shared staff experience. It does not grant a Headworks completion or a course word.

## Local proofs

From the project root, run these commands separately.

```sh
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/vault --maxWorkers=1
nice -n 15 node scripts/revamp/vault/underways.mjs --audit
nice -n 15 node node_modules/vite/bin/vite.js --config scripts/revamp/vite.play.config.mjs --port 3187
```

Use the last command for the browser run. With the private server running, run `nice -n 15 node scripts/revamp/vault/underways-play.mjs` in another terminal. It launches a silent disposable Firefox profile, sets the errand fact, completes the original gate, plays a watch through a rescue and three requests, reopens a suspended job, and checks the receipt. It uses keyboard, touch and simulated controller input.

The browser-free drawing script writes to `/tmp/gogo-underways` and the browser script to its `play` folder. The drawings use the local cast at 16 by 24 pixels, original procedural scenery and a single zoom for the whole still. The placement file is `things.json`.
