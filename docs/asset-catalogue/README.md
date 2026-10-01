# The whole library

Open `~/Desktop/Go-Go Arabic - The Whole Library.html`. It redirects to the local viewer, which works offline without a server. Keep the repository and its asset folders at their current location. The approved fuller-world viewer remains intact.

The first expansion contains **448 retained original designs, including 98 animated designs**, across 18 drawing families. There are 1,526 frame records, counted separately. The exporter rejects identical drawings and colour-only duplicates by comparing both pixel hashes and colour-independent pixel topology. This is a guard against inflated counts, not a substitute for judging the drawings.

`build.py` runs everything without network access or paid services:

```sh
python3 docs/asset-catalogue/build.py
```

It needs Pillow and the existing asset folders. Builders and briefs are tracked; generated media, the complete local manifest and the Desktop launcher are not committed. The original PNG sheets, stills, lossless WebP previews, frame JSON and original-only ZIP are in `out/`. Regeneration overwrites only this builder's named outputs.

Melusi rejected the new animals on 1 October: "the animals are awful" and "i thought they weould look like the kenmi art ones". All 52 new animal designs, including aquatic creatures and insect effects, were deleted from the active sources, exports, catalogue and scenes. Existing Kenmi animals remain. His verdict on the rest was mixed; retention is not approval. Do not regenerate these rejected animals. Kenmi is the expected visual quality and style reference.

## What is in the catalogue

The inventory scans every image and audio file under `public/assets/`, `asset-library/`, `docs/mockups/assets/` and `docs/stills-living-world/out/`. The result is 42,556 media files: 12,284 images and 30,272 audio files. SHA-256 deduplication keeps 38,714 unique files and records all 3,842 duplicate paths with their own source and licence notes. Source files are not modified. Non-media data collections and archive contents are not decoded into sound or image cards; their extensions are reported separately.

There are 40,048 browsable entries after adding individual previews and the 448 retained new designs. Every entry is reachable through search and pages of 60 cards. Filters cover category, source, existing/new, animation/audio, readiness, licence status and undocumented sheets.

886 individual crop/clip entries use reviewed layouts or authored metadata. 3,170 remaining sheets are explicitly labelled as having unknown object boundaries. They remain accessible as complete source files, not guessed crops or claimed individual-object completion. `layouts.md` records the reviewed Kenmi layouts and the metadata rules.

Ten files cannot be decoded as images: five pre-existing invalid PNG files and five macOS `._` sidecars. They remain listed with an unreadable-file label. See `out/inventory-report.json` for the exact paths. No files were deleted or silently repaired.

## Scale and exports

New art is rasterised directly at native pixel size, using the approved 16px world grid and 16x24 cast. Large objects occupy multiple squares. Small kitchen implements are drawn with reduced construction coordinates before rasterisation, retaining single native pixels. No filtered resizing or inconsistent pixel enlargement enters the exports. Viewer zoom uses nearest-neighbour display only.

`designs.py` is the current design ledger. `art.py`, `trees.py` and `refinements.py` contain the authored geometry and palettes. Plant roots and machine supports stay fixed during animation. PNG sheets retain RGBA transparency. Per-design JSON holds frame rectangles, duration, playback type, anchor, source and design count. Brief one-shots are labelled; the rest loop. The ZIP contains only these originals, never existing bought or downloaded art.

Six scenes show pottery, irrigation, fishing, baking, study and a caravan yard. `scenes.py` derives both drawing and Stillroom metadata from the placement list. Copies appear under `docs/stills-library-corners/`. People avoid water and work surfaces. These are new art studies, not replacements for the approved village or playable integration. The approved pond colour is retained.

## Rights and external tools

Existing licence labels come from `scripts/asset-library/licences.json`, with category defaults distinguished from verified original authorship. Unverified and non-commercial material remains reference-only. Mana Seed / Seliel is prohibited for this project. Bought Kenmi notes still require receipt/web-use confirmation; existing faces and unsuitable content need review. “Ready as art” does not certify gameplay, collision or commercial-release clearance.

Higgsfield connection and a one-image cost preflight were exercised. The account had zero credits and no active unlimited allowance. No generation, purchase or upload was submitted. `higgsfield-brief.md` records the concrete 1.25-credit image test and how composition or motion references could inform native art. Account setup is owner-gated.

## Evidence

`validate.py` checks the complete original batch, alpha, unique drawings, metadata, frame changes, archive contents and source-file coverage. `browser-check.mjs` exercises the actual file-based viewer in an isolated installed Chrome session, including search, filters, animation, pause, pagination, the restricted collection, phone width and sound decoding. Browser screenshots and the inventory report are generated under `out/`.

```sh
python3 docs/asset-catalogue/validate.py
node docs/asset-catalogue/browser-check.mjs
```

The playable game and its saved data are outside this change; its full test suite is not run for this standalone asset library.
