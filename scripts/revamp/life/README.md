# Homestead furniture counts

| In the catalogue             |                       Count | What the player gets                                                                                                                      |
| ---------------------------- | --------------------------: | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Earlier standalone pieces    |                         156 | One piece per plot, including the original 26 starter designs.                                                                            |
| Joinery studio               |                       5,184 | 36 models, each with 12 profiles and 12 structural bases. Each joins into one independently selectable piece in one plot.                 |
| Room sets                    |                       5,120 | A centre and two independently usable fittings occupy one plot.                                                                           |
| Parts used to build the sets |  80 centres and 80 fittings | Ten families each have eight centres. Each family uses two compatible groups of eight fittings. Several families share the same fittings. |
| Surface choices              | 10 patterns and 20 finishes | Appearance choices. These contribute zero to the furniture counts.                                                                        |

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

# Inside a street address

Go to Homestead, Village, Enter house. Read the note, walk to the letter desk and pick the matching tag. Show the word reveals the existing Arabic, transliteration and English. Each of the 20 site types has its own 24-plot layout, three work stops and one supply reward per household day. Two bakeries have individual furniture and share one bakery shift. A tree or fountain opens its nearby shelter. Rest begins a new shift. The work diary on the street keeps the words found in earlier shifts, even if a building is later replaced. It can find a supply, an address or an earlier word.

Enter a building to meet the same host as on its doorstep. The centre door returns to that plot. A side door leads to a related household activity. There is a shortcut back after visiting the kitchen or home. Position within a room is remembered while Homestead is open. A table can take a dish from the household pantry. The host then walks over to join you.

Choose Edit layout to rearrange a room. Runners, wall colours, floors and furnishings belong to that one address. On foot, adjacent original fittings can form a single counter or a group of seats. The counters are scenic connections and do not count as extra furniture designs. Moving one side breaks the connection. Put it back to relink it, or choose Separate counters to keep an aisle open. Packing an original fitting puts it in the local cupboard. A job will point you to that fitting even if it was moved.

Moving a building preserves its whole room. Replacing the site, clearing it or restoring the original room returns your own pieces to storage with their contents and returns any materials stored in borrowed fittings to the workshop. Restoring the layout preserves the work diary. The household's undo restores both the room and the stock.

From the repository root, generate the offline studies and run the layout and save checks with the following commands.

```sh
GOGO_ESTATE_PROOF=/tmp/houseproof/annex-groups nice -n 15 node scripts/revamp/life/annex-study.mjs
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/life/annex.test.js --maxWorkers=1
```

For the disposable playthrough, run `nice -n 15 node scripts/revamp/life/addresses-play.mjs` with the muted Firefox slot and the studio preview server on port 3153.

# A morning on the farm

Homestead opens on Kitchen beds. Morning round lists the plots that need attention on all four fields. Press any job to go to it. Harvest basket follows the latest 120 lots left in this household's pantry. Each label belongs to a real picked quantity and disappears as the pantry runs down. Buying more at a shop does not add a picking.

Start a named tomato on plot 9. It sits in reach of the channel and glasshouse. On the next rainy day, fit the night blanket for faster growth and let a rain barrel fill. Use stored rain to run a channel in two directions for a single rest. Compost travels along the selected line. It never goes onto a bed twice on the same day through the channels. Uncut lavender and herb borders protect adjacent crops from new pests. A crop can earn a seasonal soil improvement once. Spring favours pulses, summer favours mulch, autumn favours a compost station next door and winter favours glass.

In the grove, choose between thinning and letting all the fruit set. One selected fruit stays on the tree until picked. The surplus from that first rest becomes compost. In the bee garden, leave the chosen flower uncut, choose a matching seasonal nectar for an extra comb and jar different flowers separately. Wax is based on the change in remaining combs so splitting a harvest cannot multiply the wax. At the ranch, cut grass for stored hay or leave it for grazing. Grain and carrot make a mix. Groom animals at a shelter and feed the mix for an extra yield if a trough is available. All timings and feed portions are game rules.

Take one tomato from Harvest basket to the named buyer. The label help uses the existing word records. An incorrect label keeps your food. The matching label sells one portion at the price shown. Each type of shop buys one sample each household day. A market is a fallback for any produce. These visits leave story and language scores alone.

The original plant drawings, the licensed crop atlas, and the existing ranch animal sprites all use the 16px grid. Crop families and varieties share art. Only the named crop records, never colours or growth frames, count as crops. The seasonal comparisons show the previous and new boards with the same plantings. Summer examples add staged output, tending and a resting patch.

```sh
GOGO_ESTATE_PROOF=/tmp/houseproof/working nice -n 15 node scripts/revamp/life/working-study.mjs
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/life/seasons.test.js --maxWorkers=1
```

With the muted Firefox slot and dedicated preview on 3153, run `nice -n 15 node scripts/revamp/life/season-play.mjs`.

# A plate for a neighbour

Open Kitchen and choose Fit a tray or Measure a drink. The existing recipe steps and stove games remain available in the recipe card. These new games use 619 bakery and 294 drinks recipes from the same book. They share 12 pastry layouts and eight sets of vessel sizes. Turning, mirroring and shuffling the shapes or changing a target volume do not add more recipes.

On a floured tray the dark square on the right marks the first part of the stamp. Turn the stamp and tap a spot on the paper. Fill every clear square. The oven uses the real recipe quantities once for one serving, irrespective of the number of spaces in the puzzle.

For a drink, match the three dotted marks. The left number below each vessel is the amount inside and the right number is its capacity. Tap a source, then a destination. The pour ends when one empties or the other fills. Both boards support arrows and Enter. Press R on the tray to turn a stamp. Show hints finds a route from your current arrangement. Undo a move if there is no room left.

There is no timer. Each played move is stored under its recipe in the household. Resume a board from Kitchen, even after leaving the game. Start again clears just that board. No ingredients are reserved. Costs are checked on the final step. A recipe keeps its own station record and its own board record.

From Harvest basket, choose a lot and Cook with it. If the recipe uses several labelled ingredients you can choose the one to feature. A serving can carry the crop, variety or nectar, its grade, plot and day to a table. The shelf keeps the latest 100 serving notes still in stock. Losing an old label never removes a dish. Serving takes the latest matching portion first.

A prepared dish can go to the table at home or a neighbour's own room. Pick a neighbour and visit the room. The pantry retains the food until you actually share it. Read the place cards to reveal their existing Arabic, transliteration and English. The host remembers the last dish. A handmade dish or labelled harvest matching the day's menu or a favourite food earns a pantry gift once per host per day. A premium picking earns two units. There is no change to language scores.

Use these commands for offline studies and play rules.

```sh
GOGO_ESTATE_PROOF=/tmp/houseproof/trays nice -n 15 node scripts/revamp/life/tray-study.mjs
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/life/prep.test.js --maxWorkers=1
```

With the muted Firefox slot and dedicated preview on 3153, run `nice -n 15 node scripts/revamp/life/tray-play.mjs`.

# The shop under the awning

Harvest the carrots at Homestead, make a bowl of soup in Kitchen and take the rest to Town square. Choose My shop. Pick one lot from Stock from home. Fill tray moves actual food onto the numbered shelf. Front lot chooses which portion to sell, pack or take back. A sale consumes one portion. The other portions stay on the tray through the seasons. Check the latest 18 receipts in Account book.

A tray holds up to 128 distinct lots of the same product. At home the latest 120 picking labels and 100 serving notes fit in the book. An older portion without a label still earns its base price. Groceries bought after this update keep a separate count. Selling them unchanged cannot earn more than their purchase cost. Cooking and cooperative processing make new goods. The price details show which work, freshness, demand, order and transport amounts actually apply.

Five new neighbours visit the counter each morning. Over 100 days that gives all 500 residents a turn. On the second day, yesterday's first visitor also returns and can remember a sale. A guest can ask again for the dish they tasted in their room. A neighbour price, a matching order or a fitting choice earns a service mark on your own food. Choose a free fitting after 2, 5, 9 and 14 marks. The bench changes the order of the queue, the cart carries a second parcel, the scales move up to three units of one lot and the cupboard preserves a second day of freshness pay.

On Local orders, visit the produce and kitchen stalls. Each sells three kinds of ingredients, up to three of each per day. A customer order follows a route of two or three stops and opens once per day. Show readings reveals the place names. Following English signs pays the same. A wrong turn keeps the parcel safe. Cancel to take the portion home or continue after a reload. Resting sends unfinished parcels home before the next round.

In Exchange each share holds its original contribution. A share from an earlier save without a recorded cost uses the amount displayed on the first load. Each share lets the member send one ingredient for processing per day. Cancel the last batch to recover that same ingredient. Completed batches bring two transformed goods each the next morning. Once there are no pending batches, redeem the most recent share at the amount paid for it.

```sh
GOGO_ESTATE_PROOF=/tmp/houseproof/shop-front nice -n 15 node scripts/revamp/life/shop-study.mjs
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/household/ledger.test.js --maxWorkers=1
```

With the muted Firefox slot and the dedicated preview on 3153, run `nice -n 15 node scripts/revamp/life/shop-play.mjs`. The preview starts a fresh profile just after the errand unlock and uses on-screen controls for stock, sales, routes and membership.
