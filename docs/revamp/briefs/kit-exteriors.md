# Brief: the exterior kit (the Oasis village outdoors)

Follow `docs/revamp/briefs/kit-common.md` first. This kit carries most of the "sense of 3D": it is the most important part of the look.

## Files you own (create these, touch nothing else)

- `scripts/revamp/art/exterior_kit.py`: one function per object and per ground piece.
- `scripts/revamp/art/exterior_sheet.py`: builds the sheet into `docs/stills-revamp-kit-exteriors/png/kit-exteriors.png` (split into several sheets if one gets crowded: buildings, nature, ground, props) and `docs/stills-revamp-kit-exteriors/things.json`.
- `scripts/revamp/places/village_corner.py`: the composed still, place id `village-corner`, calling `Place.export()`.

## Objects to make

**Buildings, three-quarter view (the Romestead/Pokémon depth):** mudbrick houses with a visible front wall AND a visible roof top with thickness and overhang, a parapet lip, deep dark door recesses and window recesses, wooden beam ends sticking out of the wall, a lit top and a shaded front, a cast shadow to the bottom right. Make: a small home 4x4, a home 5x5 with an upstairs room and roof terrace, Fatima's bakery 6x5 with an awning and a chimney with smoke (2 or 3 frames), and a wall-and-gate piece. Doors are 1 wide, 1.5 tall, walkable; mark the door square in the metadata. Kenmi `desert/houses` may be studied or reused only if the result has real roof thickness; otherwise draw your own.

**Nature:** a tall date palm (2x4, about 2.5 people tall, curved trunk, fronds with a lit top and dark underside, date clusters), a young palm, an acacia (4x3), bushes, tufts of grass, desert flowers, small and large rocks with a lit top, a raised sand or rock ledge with a visible front face (an autotile or a few edge pieces), and an oasis pond edge with a stone or reed rim (water pieces with 3 or 4 ripple frames).

**Ground:** at least three sand tones that blend in soft organic patches with lighter or darker rims (not square tiles), a packed earth path with a lighter edge, paving for a small square, footprints near doors, scattered pebbles. Provide a helper that paints a natural patch of any ground onto a ground image given a list of squares, so places never look like one flat sheet.

**Props, grouped by job:** a well (2x2.5) with a bucket and rope and a water jar beside it, a market stall (3x3) with an awning and goods on it, a cart (3x2), sacks, crates, baskets, clay jars, a lantern on a post, a laundry line with cloth (2 frames of movement), a banner or shade cloth, a bench, a low mud wall with a top face and front face, a palm-frond fence, a trough, chickens or a goat from Kenmi animals if they pass the size check.

## The composed still

Place id `village-corner`, 30x19 squares, one laptop view: the corner of the home village outside Amal's house. Centrepiece: the well in a small paved square. Amal's house (5x5) at the top left with its door at a square you record; Fatima's bakery to the right with bread on the stall outside it; palms and a low wall framing the edges; one clear way out at the bottom right blocked by someone with a reason (a man with a cart loading sacks). 3 to 6 people, all different, each doing something (drawing water at the well, sweeping, a child chasing chickens, Fatima at her stall). At least 8 small story details and 8 or more ground kinds. Doors: Amal's house door goes to `downstairs` arriving at the mat square inside (use (5, 7) facing up; the interior builder is making that room at the same time). Start the player one square below Amal's door, facing down.
