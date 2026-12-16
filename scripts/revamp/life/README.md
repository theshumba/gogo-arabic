# Homestead furniture counts

| In the catalogue | Count | What the player gets |
| --- | ---: | --- |
| Standalone furniture | 156 | One piece per plot, including the original 26 starter designs. |
| Room sets | 5,120 | A centre and two independently usable fittings occupy one plot. |
| Parts used to build the sets | 80 centres and 80 fittings | Ten families each have eight centres. Each family uses two compatible groups of eight fittings. Several families share the same fittings. |
| Surface choices | 10 patterns and 20 finishes | Appearance choices. These contribute zero to the furniture counts. |

There are 156 standalone designs and 5,120 modular arrangements. The latter count is 10 × 8 × 8 × 8. Each arrangement has its own name, material bill and stored identity. Actions such as switching a light or opening the pantry are shared across compatible objects. Rotations, ornaments and copied plans contribute zero to both counts.

Run the following from the repository root with Node 24. Output pictures belong outside the repository.

```sh
nice -n 15 node scripts/revamp/life/study.mjs /tmp/gogo-furniture-comparison.png
nice -n 15 node scripts/revamp/life/suites.mjs /tmp/gogo-room-sets.png --turns
nice -n 15 node scripts/revamp/life/suites.mjs /tmp/gogo-standalone.png --singles --turns
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/life --maxWorkers=1
```

The first image compares four standalone pieces with related room sets. The second samples each centre with a pair of fittings. The third shows every standalone design. The shape check uses the same 48-pixel painters as the game with one fixed pattern and finish. It reduces every front view to a binary mask of fully opaque pixels and checks for duplicates across both lists. The turns option also checks that opaque rectangles stay inside each sprite in every supported direction.

To try a set, open Homestead, choose Home, tap an empty plot and choose Room sets. Pick a bed alcove and change either fitting. Use Save in My sets to remember a plan without spending materials. Craft the set, enter Walk and tap the lamp. Hold arrows or WASD to move, use E at furniture and doors, or Q and R at a set for its two fittings. Follow me zooms in.

To try a visit in a fresh household, open Visitors and choose The first page. The desk and stool are ready. Walk to the front room and offer a date. Cook a dish, return to the front room and serve it at the tea table. The visitor joins you. Their page remembers your furniture and opens that recipe again, even after the visitor has left.
