# Gemini 4 Argon: 44 Oasis Stills (Look Bible + Romestead Edition)

Open [the local viewer](index.html) directly in Firefox or any browser:

```sh
open -a Firefox /Users/theshumba/Documents/GitHub/gogo-arabic/docs/stills-v2-argon/index.html
```

It works offline from disk with local Pixeloid Sans and Noto Naskh Arabic fonts, district filters, arrow-key navigation, a 44-still collection grid, fit mode, and 1× to 4× native-pixel inspection.

## Rebuild and validate

From `/Users/theshumba/Documents/GitHub/gogo-arabic`:

```sh
python3 -B docs/stills-v2-argon/build.py
python3 -B docs/stills-v2-argon/validate.py
```

## What is in this collection (44 PNGs in `png/`)

1. **`01-oasis-overview.png`:** Opus-style symbolic cartography of the six Oasis districts, showing their road network and the headwater channel from the Spring to the Palm Groves.
2. **42 district screens (`02` through `43`, seven per district across Palm Village, Palm Groves, The Spring, The Souk, Scholars’ Quarter, and Caravan Road):**
   - **Full district map** at 1× (`72 × 48` squares, `88 × 48` for Caravan Road).
   - **Same spot at three screen sizes:** Landscape phone (`22 × 12` squares at 2×, `704 × 384` px), Laptop (`30 × 19` squares at 3×, `1440 × 912` px), and Monitor (`40 × 22` squares at 4×, `2560 × 1408` px), sharing the exact same player position and camera centre.
   - **Two outdoor story and learning moments** at laptop size (`1440 × 912` px), including a sound-first beginner moment at the village well (`مَاءٌ`, with verified Quran 21:30 root tag), a bread exchange in the Souk (`خُبْزٌ`), a dusk lighting study in the Souk with warm pools around the clay oven and crossbar lanterns, and a vowelled sentence reading moment (`هٰذَا كِتَابٌ صَغِيرٌ`) in the Scholars’ Quarter.
   - **Connected interior** for every district, built to the **13 Oct 2026 Look Bible**: 3-row patterned plaster wall with 8-point stars, ceiling beam, teal-and-gold tiled frieze, wooden wainscot with recessed panels and skirting, staggered plank floor with ambient wall shade, arched windows casting slanted floor light, and furniture proportioned to the `16 × 24` person (`26 × 40` bed, `38 × 26` writing desk, `16 × 18` bedside drawers, `48 × 20` counters, `34 × 24` oasis painting, `36 × 22` calligraphy board, and `30 × 26` stairwell).
3. **`44-oasis-cast.png`:** All 24 hand-authored `16 × 24` faceless cast members in front, side, and back views.

## What was applied from the Look Bible, taste record, and references

- **True-scale proportions (13 Oct Look Bible):** Kenmi’s short beds are replaced across all interiors by `26 × 40` beds that fit a `16 × 24` person lying down. Small items (`book`, `ink`, `candle`, `jug`, `cup`, `bread`, `dough`, `dates`, `dallah`) are drawn at 4 to 18 native pixels with 1 px dark outlines and placed strictly inside tabletop, counter, or drawer bounds.
- **Tall date palms (`palm-royal` `38 × 62` px and `palm-date` `34 × 56` px):** Drawn at native 16 px in Kenmi’s 1 px dark outline style so date palms stand ~2.5 people tall with curved ringed trunks, golden date bunches, shaded lower fronds, and lit upper fronds.
- **Romestead-inspired courtyards and 3D depth:** Walled compounds (`courtyard_wall` with lit stone top, shaded front face, mortar joints, and gate pillars), raised stone terraces (`terrace` with visible front rock face), stone-curbed avenues with stepping-stone centre dashes, lush green water banks, and top-left directional shadows plus contact shadows under every standing object.
- **No floor clutter (`fix-list.md` circle 1):** Sacks, jars, crates, and tools sit flush against walls or beside work stations, never scattered on open floors.
- **Stillroom integration:** `things.json` records 3,944 visible object bounds in map squares, native camera offsets, and export zoom levels across all 44 screens. `contact-sheet.jpg` sits outside `png/` so Stillroom lists only the 44 stills.
