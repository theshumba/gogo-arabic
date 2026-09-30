# The larger Oasis, comparison stills

44 screens: six full district maps, six phone views, six laptop views, six monitor views, twelve outdoor story moments, six interiors, a world overview and a 28-person cast sheet.

Open the viewer:

```sh
open /Users/theshumba/Documents/GitHub/gogo-arabic/docs/stills-v2-opus61/index.html
```

Choose a district screen, then use Full map, Phone, Laptop or Monitor to compare the same spot. Arrow keys browse all screens. F clears the controls; Escape brings them back. Numbered screen exports are in `png/`.

Rebuild:

```sh
python3 -B docs/stills-v2-opus61/build.py
node docs/stills-v2-opus61/render.mjs
python3 -B docs/stills-v2-opus61/review.py
```

Everything is composed at native 16 px, then the complete camera view is scaled once: phone 22 × 12 squares at 2×, laptop 30 × 19 at 3×, monitor 40 × 22 at 4×. Full maps range from 72 × 48 to 88 × 52 squares. The phone height is 12 rather than 11 to honour the prompt's minimum.

The six district layouts and interiors are new. Shared drawing pieces and the approved character grids start from the Sonnet builder. The overview uses the preferred Opus cartographic style. Seven additional cast members have their own palettes, with hand-authored apron grids for the baker. Character placement and camera windows are recorded in `composition.json` and `manifest.js`.

World art is Kenmi and VectoRaith, checked against `scripts/asset-library/licences.json`. Kitchens use the native 16 px Kenmi update in `asset-library/art/kenmi-latest/`. No Seliel, Mana Seed, generated art or resized individual pieces are used. Pixeloid is the project's existing font; Noto Naskh Arabic and its OFL licence are copied locally so the viewer needs no network.

The learning words are taken from the approved stills or `src/data/vocabulary.json`, with full vowel marks. No Quran verse or reference is shown. These are static design stills: water movement and speech sound belong to the later game build.

Only this new folder was written. The game, earlier attempts, journal and landing folder were not changed. Nothing was committed, pushed or deployed.
