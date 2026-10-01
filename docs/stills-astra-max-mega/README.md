# Astra Max: 44 Oasis stills

Open [the local viewer](index.html). It works directly from disk, with local art and fonts, district filters, arrow-key navigation, a collection view, fit mode and 1x to 4x native-pixel views. Keep this folder together when copying it.

The collection contains exactly **44 PNGs** in `png/`: one symbolic overview, seven pictures for each of six districts, and one sheet of the 18 approved people used. `contact-sheet.jpg` is outside the final PNG folder. Nothing here is animated or playable; the three learning overlays explicitly show that audio does not play.

From the repository root:

```sh
open docs/stills-astra-max-mega/index.html
python3 -B docs/stills-astra-max-mega/build.py
python3 -B docs/stills-astra-max-mega/validate.py
node docs/stills-astra-max-mega/browser-check.mjs
node docs/stills-astra-max-mega/stillroom-check.mjs
```

Rebuilding uses the existing Python/Pillow installation, repository Playwright package and installed Chrome. No new dependencies were installed. `build.py` composes native scenes, uses Chrome to shape the Arabic overlays, then enlarges each entire picture once with nearest-neighbour scaling. `--native-only` stops before overlays; `--finalize` requires the existing native renders and overlay captures in the ignored `inspection/` folder.

The six camera comparisons use identical player positions and camera centres within each district. Phone exports are 704 × 384 at 2x, laptop 1440 × 912 at 3x, and monitor 2560 × 1408 at 4x. Full districts use 1x: Village, Groves, Souk and Scholars are 72 × 48 squares, Spring 64 × 48, Caravan Road 88 × 48. The overview is symbolic, not a walkable-scale scene.

`scenes.py` and `interiors.py` hold the compositions. `art.py` holds source crops, native sizes and small original drawings. `renderer.py` derives visible bounds, ground footprints, supports, drawing order and object records from each placement. `placements.json` preserves those records; `things.json` supplies the existing Stillroom reader with square coordinates and native-pixel camera offsets. `manifest.json` records every export and the exact vocabulary source used by each learning overlay.

## Sources used in the pictures

| Source | Use and provenance |
|---|---|
| `public/assets/kenmi/` and existing Kenmi crops in `docs/mockups/assets/` | Native scenery, plants, rooms, water, furniture and existing camel, hen and sheep frames. Only the animals' facial marks were patched, inside this folder. |
| `public/assets/vectoraith/` | Native buildings, mosque exterior, minaret, fountain, carts and work props from the owned Arabian pack. |
| `docs/stills/sprites.py` | The approved faceless cast, reused with their existing names and silhouettes. |
| `docs/stills-living-world/out/original-assets/` | Existing approved oven, loom and laundry samples, one native frame each. |
| New native drawings | Small loaves, books, trays, baskets, sacks, tables, tools, supported lamps, sluice and ruin gate. Sources and measured supports are in `art.py`; selected derived pieces are in `derived/`. |
| Existing local fonts and vocabulary | Pixeloid Sans, Noto Naskh Arabic, and the exact `water_1`, `bread_1` and `small_1` entries in `src/data/vocabulary.json`. Noto's OFL notice is included. No scripture or audio was used. |

`art-provenance.json` records registry sources, crop rectangles, source dimensions, hashes, native dimensions and animal patches. It includes some registered assets that a particular scene does not use. The source library remains unchanged.

The local licence register records Kenmi as purchased 16px art and retains its existing note that web-game use needs confirmation. This local comparison does not resolve that release question. VectoRaith's included manual permits project use and modification, forbids asset redistribution and AI training, and the register records the full pack purchase. This collection is a project design deliverable, not a redistributable asset pack. No Mana Seed, Seliel, non-commercial library art or image-generation output is used.

## Research applied

The preferred Sonnet studies informed compact activity centres; the original Opus overview informed readable district connections; the selected fresh-Opus Spring, Scholars and cave compositions informed the cliff, quiet court and interior water relationship. Romestead, Eastward and the local visual research informed depth, useful clusters and open routes. Their screenshots were inspected as references, never extracted into production art. Other comparison sets, catalogue pages, handoffs and the read-only research vault were context, not blanket art approval.

`inspection-log.md` records the individual-picture review and corrections. `validation.json` records exact output sizes, uniform pixel enlargement, matching cameras and players, placement/support results, sampled dry-route reachability and metadata transforms. `browser-results.json` records all 44 images loading from disk, navigation, district filtering, native-pixel panning and a 390px window without page overflow or network requests. `stillroom-results.json` records all 44 pictures and their metadata resolving through the existing reader, without writing review records.

The route check samples 8px cells and the placement checks use declared footprints; these are useful static checks, not playable collision or artistic approval. Interior cutaways and the owned mosque exterior do not claim a commissioned mosque interior. Game tests were not run because game code, dependencies, saves and deployment are outside this stills task.
