# A fuller pixel world

Melusi's direction, 1 October 2026: preserve the approved pixel look; add detail, movement, purposeful places and eventually more things to do. The Blender village style was declined.

Open `index.html`, or `Go-Go Arabic - A Fuller World.html` on the Desktop. Both are self-contained and work offline. There are ten original animations, two labelled existing Kenmi previews, a same-layout village comparison, a sourced research section, three CC0 sound previews and an original-pack ZIP download.

```sh
python3 docs/stills-living-world/fetch_free.py
python3 docs/stills-living-world/build.py
```

`fetch_free.py` needs network access; it downloads only three researched CC0 files and preserves source URLs, authors, licences and SHA-256 hashes in `downloads.json`. It extracts Kenney's sound archive into the ignored asset library. The two water samples are reference candidates, not additions to the current art set. Their rights are recorded in `scripts/asset-library/licences.json`. Research previews are kept here rather than regenerating the existing scope catalogue.

`build.py` uses installed Pillow, the existing approved village PNG and two existing Kenmi sheets. All ten new drawings are authored in this script. Each is exported as a 16-frame horizontal RGBA PNG sheet, JSON frame metadata, animated WebP and a GIF preview. Native frame canvases vary with object size; individual art pixels are not resized before composition. GIF previews have a sand background; PNG sheets retain transparency. The original ZIP excludes purchased art, the village background and downloaded samples.

The composed scene adds an oven, tea table, laundry, banner, lantern, two reed clusters, ripples and a faceless fish. Water effects are masked to the existing pond pixels, retaining its colour. The loom stays in the gallery until there is a clear workshop space. `things.json` describes placed details for Stillroom. Generated output is ignored by Git; builders, viewer template, research and download provenance are committed.

This is an art study, not gameplay integration. The character positions remain static. Collision, interactions, depth ordering during movement, sound placement and runtime animation hooks have not been implemented. Paid tools are researched, not installed or exercised; no subscription or credentials were used.
