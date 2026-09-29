# How the game is laid out: worlds, districts, maps (29 Sep 2026)

## The three levels

- **World:** one of the eight big places already in the game (`src/data/interiors/zones/`): Oasis, Desert Marketplace, Bedouin Camp, Coastal Port, Farmland, Mountain Village, Ancient Library, Royal Palace. A world is like a Pokémon region's stretch of towns and routes, and it ends with its **master scholar**, the gym leader of the game (see `docs/GAME-VISION.md`), who awards a manuscript page.
- **District:** a neighbourhood inside a world with its own character, people, words and story thread, for example the Oasis's palm groves or its souk. Each district ends with a **district trial**, the trainer before the gym: its words, taught and strong, asked the way they were learned.
- **Map:** one walkable space: an outdoor area (a village, a grove path, a road) or an interior (a house, a shop, a cave). Maps join at edges and through doors, square by square, Pokémon style.

The code currently calls worlds "zones". Keep that name in code; "world" is the word players and Melusi see.

## Scale

A Pokémon town is 20×20 squares, a route 20 to 80 long, a city up to 80×40 (`docs/FEEL-GAPS.md`). Each Gogo Arabic world should hold about as much as the first third of a DS Pokémon game: roughly 6 districts, 30 to 45 maps, 25 to 40 people, 100 to 150 words, several hours of play before its master scholar. The more the better, as long as every map has a reason to visit and something to find.

## The Oasis world, district by district

| District | Outdoor maps | Interiors | Its story thread and words | Trial |
|---|---|---|---|---|
| **Palm Village** (the start) | village (20×12 view), pond edge, back lanes | home (2 floors), 3 neighbours' houses, Fatima's shop | Home, family, food, greetings; first letters | Shaykh Tariq at the north road |
| **The Palm Groves** | 3 grove paths, the date farm, the irrigation channels | farmer's hut, storehouse | Trees, harvest, water flowing, numbers while counting dates | Omar the farmer |
| **The Spring** | spring pool, the waterfall ledge, reed banks | cave behind the waterfall (2 rooms) | Water, animals, colours, places (up, down, behind) | Khadija the healer |
| **The Souk** | 3 market lanes, the caravanserai yard | spice stall, weaver, blacksmith, bakery, the inn | Buying and selling, prices, crafts, polite phrases | Hassan the trader |
| **The Scholars' Quarter** | mosque courtyard, school garden | the kuttab (letters school), Ibrahim's library, the scholar's house | Letters and reading, Quran words from the world (palm, water, house, well) | Ibrahim the librarian |
| **The Caravan Road** | 2 dune routes, camel pens, the old fort ruins, the edge of the next world | tents (2), fort cellar | Travel, animals, directions, weather | Captain Rashid, then the Oasis master scholar |

About 36 maps. Districts open one after another, like Pokémon routes: Palm Village first, then the Groves and the Spring, then the Souk and the Scholars' Quarter, then the Caravan Road to the master scholar. Earlier districts stay open for returning, with new people and new things to find later.

## Art we have for it

- Ground, water, cliffs, waterfalls, bridges, beaches: Kenmi base and desert tiles (16 px).
- Houses: 16 Kenmi desert houses, the mockup mud-brick houses, 41 VectoRaith buildings and props (mosque, minaret, shops, fountain, stalls, carts, jetty, boat).
- Nature and props: palms, acacias, cactus, rocks, dry grass, rugs, pots, sacks, campfires, tents, camels, sheep.
- Interiors: Kenmi floors, walls, beds, shelves, tables, doors, windows, planters.
- Missing or needing care: a mosque interior and library interior at 16 px (the LPC Arabic interiors are 32 px and would break the one-pixel-size rule unless redrawn), market crowds, and more animals. These are drawing jobs, listed before building.

## Next

Stills of the Oasis world map (all six districts on one overview) and one still per district's main outdoor map, then the same method as the opening (`gogo-world-look` skill).
