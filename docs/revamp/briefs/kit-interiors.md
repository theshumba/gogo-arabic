# Brief: the interior kit (homes and shops of the Oasis)

Follow `docs/revamp/briefs/kit-common.md` first.

## Files you own (create these, touch nothing else)

- `scripts/revamp/art/interior_kit.py`: one function per object, plus `ROOM_SHELL` helpers if you need variants of the approved `room_shell` (for example a kitchen wall with tiles, a shop wall with shelves built in).
- `scripts/revamp/art/interior_sheet.py`: builds the sheet into `docs/stills-revamp-kit-interiors/png/kit-interiors.png` and `docs/stills-revamp-kit-interiors/things.json`.
- `scripts/revamp/places/downstairs.py`: the composed still, place id `downstairs`, calling `Place.export()`.

## Objects to make

**Family room and kitchen (downstairs, 11x9, Mum at work):**
- Cooking hearth or a clay stove with a pot on it and a small fire (2 or 3 animation frames for the flame), a kettle or dallah beside it.
- A wall shelf with jars, bowls and a stack of plates (items on the shelf, true scale).
- A water basin or large water jar with a ladle.
- A low table (majlis style) with cushions around it, and a tray with cups and dates on the table.
- Floor cushions and a long majlis seat against a wall.
- A door with a mat at the bottom wall (the way out to the village).
- The stairs coming down from the bedroom (match `stair_well` in the Look Bible builder, arriving at the top wall).
- A wall picture or a calligraphy-free decorative plate, a hanging lantern on a bracket, a window with light.
- A basket of bread on a table or counter (never the floor), a sack of flour, a broom leaning on the wall.

**Bakery shop (Fatima's, 11x8):**
- A long counter (1 deep, 4 to 5 long) with bread on trays, a bread oven (tannour or domed oven) with a warm glow (2 or 3 frames), wooden peel leaning beside it.
- Wall shelves of bread and goods, flour sacks, crates, a water jar.
- A small sign or picture board at least 24x16 showing a loaf.

**Shared:** a different floor (packed earth or tiles) and wall treatment for each room, so the kitchen and the shop do not look like the bedroom.

## The composed still

Place id `downstairs`, 11x9 squares: Mum (`umm`) at the hearth, the low table with the tray in the middle, the shelf, basin, the stairs from the bedroom at the top (arriving square must be open and must be (7, 3), the first floor square below the stairs, because the bedroom's door sends the player to (7, 3) facing down), the door and mat at the bottom centre leading out (add a `door` to `village-corner` at the mat square, arriving at (4, 6) facing down; Opus wires the exact square once the village is built). The player starts at (7, 3). Look Bible room rules apply: wall band the top 3 rows (stairs arrive through it), furniture against the walls, rug in the middle, up to eight things to look at. Give the looks words where a matching word exists in `src/data/oasis/roadCurriculum.js` `NATIVE_WORDS` (check the id exists; for example `khubz` bread if present). Do not invent word ids.
