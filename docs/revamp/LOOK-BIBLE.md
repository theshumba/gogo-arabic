# Gogo Arabic Look Bible (first version, 13 Oct 2026)

Every still, map and screen is built and checked against this. It comes from the three reports in `research/`: your verdicts (1), the art we own (2) and measured reference games (3). Where a rule is my choice rather than a measurement, it says so.

## Why the game looks wrong today

- **The art is mostly fine; the drawing is not.** Kenmi, VectoRaith and the cast are all genuine 16 px art. The old engine drew tiles at 4x, big objects at 2x and VectoRaith at 3x, so the same world mixed three pixel sizes. The new opening engine uses one scale, which is right, but its outdoor places were never actually dressed (report 2, section 1).
- **Outdoors uses one flat sand tile.** Pokémon towns use 8 to 15 kinds of ground per screen. Ours use 1 or 2 (report 3, 2.1).
- **The bedroom picture is 14x11 pixels with a 4 px word on it.** No amount of polish makes that readable (report 2, section 5).

## 0. The target

A combination of **Romestead and DS Pokémon (Platinum)**, in our approved pixel look and with our own Arabic world. The other seven references from the 1 Oct Romestead research page are approved too (Eastward, Core Keeper, Necesse, Kynseed, Fields of Mistria, Sea of Stars, Stardew Valley), for what each does best. **Never** use Mosslight, Rain Harbor or Amberfall as a reference: you dislike them.

**The sense of 3D, as Romestead and Pokémon do it** (from the official Romestead images in `docs/research/romestead-and-pixel-worlds-2026-10-01/reference-media/`):
- Buildings in three-quarter view: you see the front wall and the roof, with the roof's thickness and overhang drawn, plus deep dark doorways and window recesses.
- One light direction for the whole world (from the top left), so every object, person and tree casts a soft shadow to the same side, and objects sit on the ground through a dark contact shadow.
- Ground in soft organic patches (sand, packed earth, grass, stone) with lighter or darker rims, never one flat sheet. Raised ground such as rock shelves, cliffs and dunes has a visible face and a lit top.
- Trees and hedges are big rounded masses with a lit top and a dark underside. Hedges and walls show a top face and a front face.
- Things are layered: roofs and tree canopies draw over the player when they walk behind.
- Warm local light (fires, ovens, doorways, lanterns) against cooler surroundings at dusk and night.
- Work clusters: materials stacked next to the place that uses them, as in Romestead's blacksmith (anvil, barrels, stone, cart).

## 1. Pixels and camera

- One pixel size: everything is native 16 px art, and the whole picture is scaled together. No piece is ever scaled on its own.
- Art families: Kenmi (dark outline, soft shadow) is the main family. VectoRaith has no outline, so it looks like a different game and is only used for large building walls, as in the approved stills. Never use 32 px packs (Pipoya, Phantasm, LPC, northsoft, acxaon), the enlarged folders (`public/assets/objects`, `tilesets/world.png`, `coast.png`, Pixel Wanderer) or Mana Seed.
- Camera: a whole-number zoom chosen so the view is about 30x19 squares on a laptop, 22x11 on a phone and 40x22 on a big monitor, never below 20x12. The world fills the window. Rooms smaller than the screen sit centred on a dark surround, as in Pokémon, but the screen furniture (text box, menus) stays at the window's edges.

## 2. Size table (squares of 16 px; a person is 1 wide, 1.5 tall)

| Thing | Drawn size | Solid part | Notes |
|---|---|---|---|
| Person | 1 x 1.5 | 1 x 1 | Our own cast, 16x24, every person different, no faces |
| Child | 1 x 1.25 | 1 x 1 | Shorter, same pixel size |
| Door | 1 x 1.5 | walk-through | A person plus a head |
| Small house | 4 x 4 to 5 x 5 | bottom 3 rows | Platinum Twinleaf houses are 4x4 to 5x5 |
| Large house, inn, shop | 6 x 5 to 7 x 7 | bottom 4 rows | One per screen at most |
| Landmark (mosque, palace gate, temple) | 7 x 7 and up | bottom rows | Exactly one per district: the centrepiece |
| Market stall | 3 x 3 | bottom row | Goods drawn on it |
| Tent | 3 x 4 | bottom 2 rows | Bedouin camp |
| Palm | 2 x 4 | trunk only (1x1) | **New art needed.** Today's palms are 2.2 to 3 squares tall and read as shrubs. A date palm should stand about 2.5 people tall |
| Acacia, broad tree | 4 x 3 | trunk only | Kenmi acacia fits |
| Bush, plant pot | 1 x 1 | 1 x 1 | |
| Well | 2 x 2.5 | 2 x 1 | Kenmi well fits |
| Fountain | 3 x 3 (plaza 4 x 4) | all | |
| Rock | 1 x 1 (large 2 x 2) | all | |
| Cart | 3 x 2 | all | |
| Camel | 2 x 2 | 2 x 1 | About as tall as a person at the hump |
| Sheep, goat | 1 x 1 | 1 x 1 | |
| Boat | 4 x 2 | all | Dhow for the harbour is **new art** |
| Table, desk | about 2.4 x 1.6 (38x26 px) | all | Top surface deep enough to hold its items with room to spare |
| Chair, stool, cushion | 1 x 1 | 1 x 1 | |
| Bed | about 1.6 x 2.5 (26x40 px) | all | **A person must fit in it**: mattress longer than the person is tall, about 1.6 people wide, as in Pokémon. Kenmi's beds (mattress about 16 px long) fail this and are not used |
| Bookshelf | 1 x 2 or 2 x 2 | bottom row | |
| Counter | 1 deep, 3 to 6 long | all | |
| Rug | 3 x 2 to 4 x 3 | walk-on | |
| Barrel, crate, sack, jar | 1 x 1 or smaller | 1 x 1 | Grouped where work happens |
| Lamp or lantern | 1 x 2 standing; hanging ones on a bracket | 1 x 1 | |
| Small things (book, cup, jug, candle, bread) | 3 to 9 px, about true scale (1 px is about 7 cm) | none | Outlined so they read. Never bigger than a person's head. |
| Food (bread, fruit, cups) | quarter to half a square | none | **Always on a table, tray, basket or shelf**, never on the floor |
| Sign with a word | at least 1.5 x 1 (24x16 px) | 1 x 1 post | Letters at least 7 to 8 px tall, or the sign shows a picture and the word appears in the text box |
| Wall picture | at least 1.5 x 1 (24x16 px) | none | **My choice, bigger than Pokémon's 12x9 px**, because you must be able to read it. It shows one clear image (palm, camel, sun, the house) or one short word in large letters |
| Window | 1 x 1 | none | In the wall band |

**Body check:** before any piece of furniture is used, it's placed next to the 16x24 person and checked: could she lie in the bed, sit at the desk, reach the shelf? Pieces that fail are redrawn, not used.

## 3. Placement rules

1. Everything sits on, against or beside something that explains it. Bread on a table, lamps on posts or brackets, pots by doors or on shelves, sacks beside a stall, tools at a work table. Nothing floats and nothing sits on open floor without a reason.
2. Groups show a job: a baker's oven with dough, a tray, sacks of flour and the baker; a well with a bucket, a jar and someone drawing water.
3. One placement record drives drawing, solid squares, depth order and Stillroom's `things.json`. You never walk through something that looks solid, and never get blocked by something that looks open.
4. Never: props in water, people hidden behind stalls or wells, two identical people, a person standing on another person, speech balloons cut by the screen edge, a text box covering what the moment is about, or a tap target on a solid object.
5. An inventory icon is never reused as a world object.

## 4. Fullness (maximalist but readable)

Per laptop view of about 30x19 squares (report 3, 5.2):

| | Town | Route | Room |
|---|---|---|---|
| Centrepiece | exactly 1 | 1 landmark | 1 (bed, hearth, counter) |
| Open walking ground | about half | 55 to 80% | 65 to 75% |
| Dressed squares | 210 to 300 | 180 to 330 | 25 to 40 per room |
| Ground kinds | 8 to 14 | 4 to 8 | 3 to 6 |
| People | 3 to 6, each doing something | 0 to 2 | 1 to 3 |
| Things to look at | 6 to 12 | 1 to 3 | 3 to 8 |
| Small story details | at least 8 | at least 4 | at least 4 |

"Maximalist" means many small, purposeful details around a clear centrepiece and clear paths, layered in five layers: ground, ground patches and path edges, objects and buildings, front layer, light. It never means scattering props to fill space.

Ground for desert places: at least three sand tones, drifts, a packed path with a lighter edge, paving in plazas, tufts, flowers, small stones, footprints near doors, and shadows. Every outdoor edge is framed by palms, rocks, walls, water or cliffs, with one clear way out.

Life: water and fire animate, people wander with pauses of half a second to two seconds, animals idle, banners and laundry move, and lamps glow warmly at night. Sound effects by place, never music.

## 5. Rooms (report 3, 5.3)

The wall band is the top 3 rows. Furniture hugs the walls, a rug sits in the middle, and the way out is a mat or stairs at the bottom. There is a clear 2-square route from the door to everything you can inspect.

- **Bedroom, 10 x 8:** bed in a top corner, a shelf and a desk with one thing on it, a readable wall picture, a window, a rug, a plant, stairs. Five things to look at.
- **Family room or kitchen, 11 x 9:** cooking area, shelf with jars, a basin, a low table with cushions, Mum at work, door with a mat. Up to eight things to look at.
- **Shop, 11 x 8:** counter, keeper behind it, two wall shelves of goods, crates in a corner, one or two customers.
- **Mosque courtyard, about 20 x 16:** gate at the bottom, a paved path to the prayer hall, an ablution fountain at the centre, colonnades, benches, shade trees. This one is my proposal, not a measurement.
- **Library room, 13 x 11:** a wall of shelves, reading tables with stools, a lectern, the keeper's desk, a ladder.

## 6. Screens and text

Rebuilt from the 37 approved mockups (report 1, section d): Pixeloid Sans for English, Noto Naskh Arabic for Arabic (Amiri for display), parchment panels with a gold border and a hard wood shadow, bevelled wood buttons, and the text box at the bottom with a name tab, Arabic on the right revealed word by word, English below and a bobbing arrow. Place names appear in a small wood plate that fades. Nothing shows until it is needed, and no panel covers the player. No system fonts, default links, debug lists or "development" notes on screen. Every colour is a named token.

## 7. Movement and feel

Square by square, matched to Platinum: a step takes 16 frames (about a quarter of a second), turning in place 8 frames, bumping a wall plays a walk on the spot, and doors fade over 16 frames. Choppiness is still unexplained. Suspects to measure in play are how many walk frames show per step, a camera that snaps rather than follows, and hard cuts between places.

## 8. New art needed before the worlds can be full

Taller date palms, readable wall pictures and signs, a dhow, majlis pieces (cushions, low tables, coffee pots), a goat-hair tent, rich desert ground scatter, and 16 px palace and library interiors. All are hand-drawn at native 16 px in Kenmi's outlined style.

## 9. Still open

- Kenmi's licence for a web game is unconfirmed, and several packs have no licence text in the repo.
