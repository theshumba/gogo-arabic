# The local library and first 500-design expansion

**Superseded by owner review, 1 Oct:** Melusi emphatically rejected the new animals and expected Kenmi-quality art. All 52 new animals, aquatic creatures and insect effects are deleted; 448 designs remain, 98 animated. The rest received a mixed verdict and is not blanket-approved. Existing Kenmi animals remain. Counts below describe the original delivery before that deletion. See journal chapter 23.

Open `/Users/theshumba/Desktop/Go-Go Arabic - The Whole Library.html`. The original `A Fuller World.html` is untouched. Work remains on `feat/oasis-visual-direction`; no playable integration or deployment was performed.

Delivered:

- `docs/asset-catalogue/`: reproducible Python/Pillow originals, complete media inventory and warm offline HTML viewer.
- 500 original designs in 20 families, including 150 animated designs and 2,150 separately counted frames. PNG sheets retain alpha; metadata records native dimensions, frame rectangles, timings and anchors. The ZIP has originals only.
- 42,556 existing source files indexed, 38,714 unique files, with all 3,842 duplicate paths preserved. 40,100 gallery entries include 886 reviewed/metadata-based object or clip crops and the originals. Search and pagination reach every entry.
- 3,170 undocumented sheets are visibly labelled whole-sheet fallbacks. Do not call these individually segmented. Ten source files cannot decode, including five macOS sidecars; see the inventory report. Nothing was deleted.
- Six scene studies and placement-derived `things.json` are also generated into `docs/stills-library-corners/` for Stillroom. Never edit the owner's review records.
- Higgsfield connector and cost preflight worked. Selected account: zero credits, no active unlimited allowance. One Recraft V4.1 concept image was quoted at 1.25 credits. No generation, subscription or upload occurred. See `higgsfield-brief.md`; account funding/setup is owner-gated.

`python3 docs/asset-catalogue/build.py` rebuilds originals, scenes, inventory and Desktop launcher. Outputs are ignored; source scripts and HTML template are tracked. `python3 docs/asset-catalogue/validate.py` checked quantity, colour-independent uniqueness, animation changes, alpha, frame metadata, ZIP contents and complete source-file representation. `node docs/asset-catalogue/browser-check.mjs` exercised real Chrome: search, filters, 150 animations, pause, pagination, restricted labels, sound decoding, mobile overflow and ZIP download. Chrome needs normal macOS access; the restricted shell launch aborts. It uses a disposable profile.

The 500 designs are a new authored batch in the approved direction, not an assertion that Melusi individually approved every asset. Count neither frames nor recolours as future expansion. New visual review remains his decision. Preserve unrelated `docs/review-tool/data/` and `docs/stills-v2-astra/`.
