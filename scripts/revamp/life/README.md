# Homestead furniture counts

| In the catalogue | Count | What the player gets |
| --- | ---: | --- |
| Earlier standalone pieces | 156 | One piece per plot, including the original 26 starter designs. |
| Joinery studio | 5,184 | 36 models, each with 12 profiles and 12 structural bases. Each joins into one independently selectable piece in one plot. |
| Room sets | 5,120 | A centre and two independently usable fittings occupy one plot. |
| Parts used to build the sets | 80 centres and 80 fittings | Ten families each have eight centres. Each family uses two compatible groups of eight fittings. Several families share the same fittings. |
| Surface choices | 10 patterns and 20 finishes | Appearance choices. These contribute zero to the furniture counts. |

There are 5,340 standalone designs and 5,120 modular arrangements. The latter count is 10 × 8 × 8 × 8. Each arrangement has its own name, material bill and stored identity. Actions such as switching a light or opening the pantry are shared across compatible objects. Rotations, ornaments and copied plans contribute zero to both counts.

Run the following from the repository root with Node 24. Output pictures belong outside the repository.

```sh
nice -n 15 node scripts/revamp/life/study.mjs /tmp/gogo-furniture-comparison.png
nice -n 15 node scripts/revamp/life/suites.mjs /tmp/gogo-room-sets.png --turns
nice -n 15 node scripts/revamp/life/suites.mjs /tmp/gogo-standalone.png --singles --turns
nice -n 15 node scripts/revamp/life/joinery-proof.mjs --all
nice -n 15 node scripts/revamp/life/joinery-study.mjs
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/life --maxWorkers=1
```

The first image compares four standalone pieces with related room sets. The second samples each centre with a pair of fittings. The third shows all 156 earlier single pieces. The shape check uses the same 48-pixel painters as the game with one fixed pattern and finish. It reduces every front view to a binary mask of fully opaque pixels and checks for duplicates across both lists. The turns option also checks that opaque rectangles stay inside each sprite in every supported direction.

The fourth compares all 5,184 new front outlines against each other and all 5,276 earlier outlines. It also exercises the turned, loaded and open states for clipping. The fifth draws the studio catalogue and sample interiors to `/tmp/houseproof/joinery`. The new pieces use procedural geometry with shared functions. They are not 5,184 hand-painted illustrations or unique behaviours. The model sets the main use. The base affects storage, movement or resting. Profile changes affect geometry, detailing and sometimes materials.

In Home, select an empty plot and choose Joinery. Choose a model, shape and base to see the new furniture in the room. Compare holds the current frame while you try another. Save plan remembers a finish and direction. The Find tab searches the collection, including materials. Try a Library chair with a drawer chest, put timber in it and use Refit in studio to switch to two lockers. Reusing the old materials only charges the difference. Supplies stay with the piece in transport and return to the workshop if it is salvaged. A smaller locker requires room for those supplies. In Workshop, Joinery builds directly to storage.

For a disposable phone and desktop playthrough, serve the local project using `scripts/revamp/vite.play.config.mjs` on port 3153. Run `nice -n 15 node scripts/revamp/life/studio.mjs` with that server. The muted Firefox script opens a fresh story at the errand and uses the game controls after that.

To try a set, open Homestead, choose Home, tap an empty plot and choose Room sets. Pick a bed alcove and change either fitting. Use Save in My sets to remember a plan without spending materials. Craft the set, enter Walk and tap the lamp. Hold arrows or WASD to move, use E at furniture and doors, or Q and R at a set for its two fittings. Follow me zooms in.

To try a visit in a fresh household, open Visitors and choose The first page. The desk and stool are ready. Walk to the front room and offer a date. Cook a dish, return to the front room and serve it at the tea table. The visitor joins you. Their page remembers your furniture and opens that recipe again, even after the visitor has left.

# Village and town

The village has 12 plots and the town has 20. They keep the old household addresses and use the same 20 existing building, tree and water sites. An open plot becomes one of four shared gardens until it is built on. Walk by tapping a place, holding an arrow, or choosing a destination. Tap a second time during a route to hurry, then tap the door or press E. The canal is passable only at bridges. The 16px walking step takes 267ms, with a shorter step when hurrying. Reduced motion skips travel between doors.

Choose Design for the awning, trim, paving, porch side, moving and replacing a site. To move the building, choose an empty plot on the same street. A porch takes one starter piece or one packed piece, including its locker contents and decorations. Clear a plot to recover porch furniture in storage. A planted border grows after a shared household rest. The same type of border can be collected once per street each day. Rain waters the soil. The light setting and the weather preview in Relax leave the day unchanged.

The rota draws from the same 500 people as Town square. A greeting uses the same daily friendship action. Invite a regular to look after a particular spot every day. Each of the 20 sites can ask for three different errands, depending on which other sites are open. The destination offers a choice of existing Arabic words with a reveal and matching English and transliteration. Parcel contents are borrowed, so they never reduce the pantry. The material reward is limited to one per site type each day. An unfinished loan goes home at the next rest. These activities never advance the main language record.

Use the following commands from the repository root for the offline studies. The script reads only the local cast and existing places. The decoder uses the installed Playwright dependency without launching a browser.

```sh
GOGO_ESTATE_PROOF=/tmp/houseproof/blocks nice -n 15 node scripts/revamp/life/streets-study.mjs
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/life/streets.test.js --maxWorkers=1
```

A separate, disposable Firefox run uses the same preview server as the studio. Run `nice -n 15 node scripts/revamp/life/streets-play.mjs` only when it is free.
