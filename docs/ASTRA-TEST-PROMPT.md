You are drawing design stills for Gogo Arabic, a pixel-art Arabic learning game. This is a model comparison: your output sits next to earlier attempts by other models (Sonnet, Opus, Fusion, Opus 6.1) in a review tool, and the owner will pick what he likes and circle what is wrong. Build it as well as you can, from the real assets, and do not copy earlier attempts.

## Read first, in this order
1. `AGENTS.md`
2. The `gogo-world-look` skill (`~/.codex/skills/gogo-world-look/SKILL.md`). Follow its method and every rule in it.
3. `docs/handoffs/2026-09-29-big-districts-and-screen-sizes.md` (the brief) and `docs/handoffs/2026-09-30-review-tool-and-stills.md` (what has happened since)
4. `docs/WORLD-STRUCTURE.md` and `docs/FEEL-GAPS.md`
5. The approved look: `docs/stills/index.html`, `docs/stills/scenes.py`, `docs/stills/sprites.py` (the cast, `G_CAST`)
6. The builder to start from: `docs/stills-sonnet-test/` (`lib.py`, `build.py`, one file per district, `sprites.py`)
7. The world overview map style to keep: `docs/stills-opus-test/world.py`, function `overview()`
8. **His taste record**, if these files exist: `docs/review-tool/data/taste.md` and `docs/review-tool/data/fix-list.md`. They list the screens he liked and binned, the green circles ("more of this"), and the mistakes he keeps circling. Build toward the liked and the green, away from the binned, and never repeat a mistake on the fix list. Open the PNGs they name and look at them. If the files do not exist yet, say so in your final message and carry on.

Also look at the rendered PNGs of `docs/stills-v2-fusion/png/` and `docs/stills-v2-opus61/png/` so you know the level to beat. Do not copy them.

## What to make
Put everything in a new folder, `docs/stills-v2-astra/`. Do not edit or overwrite any other folder.

1. **The six Oasis districts** (Palm Village, Palm Groves, the Spring, the Souk, the Scholars' Quarter, the Caravan Road), each as a full, big map of about 60x40 to 100x60 squares, shown zoomed out. Each one needs:
   - one strong focal idea you read at a glance
   - many small story details, grouped where work happens, each person with a reason to be there
   - varied ground (paving, sand drifts, road lines), fences and rock lines framing the edges
   - no dead empty areas
2. **The same spot at three screen sizes** for every district: phone sideways (2x, about 22x11 squares visible), laptop (3x, about 30x19), big monitor (4x, about 40x22). Never under 20x12 or over about 40x24 squares.
3. **A few laptop-size moments** per district (outdoor story spots and interiors).
4. **The world overview map** in the Opus overview style, updated to match the bigger districts.
5. **A cast sheet**: every person different (head covering, clothing, skin tone, age), hand-authored pixel grids, no faces.
6. **A viewer**, `docs/stills-v2-astra/index.html`, that fills the whole browser window with no dark frame shrinking the picture. Use semantic colour tokens, Pixeloid plus Noto Naskh Arabic, as the approved viewer does.
7. **Every screen rendered as a numbered PNG in `docs/stills-v2-astra/png/`**, for example `03-village-phone.png`. The review tool reads that folder automatically, so this is required.

## The things list (required)
The owner circles mistakes on your stills and the fix is matched to the exact thing inside the circle. So your builder must write `docs/stills-v2-astra/things.json` while it draws, from the same placement data it draws with. Do not write it by hand. Format:

```json
{ "screens": { "03-village-phone.png": {
  "label": "Palm Village",
  "squarePx": 16,
  "zoom": 2,
  "camera": [408, 296],
  "things": [ { "name": "well", "kind": "building", "x": 36, "y": 25, "w": 2, "h": 2 },
              { "name": "Fatima", "kind": "person", "x": 44, "y": 24, "note": "giving directions" } ] } } }
```

- `x`, `y`, `w`, `h` are in map squares (`w` and `h` default to 1). `kind` is one of person, animal, building, prop, plant, water, ground.
- `camera` is the top-left of the visible area in native pixels of the full district map (use `[0, 0]` for a full map). A screen pixel `px` then sits at map square `(camera + px / zoom) / squarePx`.
- Cover every person, animal, building, tree, prop and water feature on every screen, including the interiors.

## Hard rules
- One pixel size for ground, buildings, props and characters. Compose at native 16 px and scale the whole scene once. Never resize single pieces.
- Real assets only (Kenmi and VectoRaith, both native 16 px; check `scripts/asset-library/licences.json`). No Mana Seed or Seliel art. No AI-generated art.
- No music, no faces, no deity characters, no romance. Fusha only, never dialect.
- Any Arabic shown must have full harakat and be correct. Never invent a Quran reference or quotation; if you show a verse, copy it verbatim from `asset-library/data/quran/quran-uthmani.txt`.
- Review every still by eye before you finish (skill step 4): nothing standing in water that should not, no ladder or prop placed for no reason, no animal in a wrong spot, nobody hidden behind a stall, no speech balloon cut off, no text box covering the subject, no tap marker on a solid object. Fix what you find.
- Work on the current local branch. Do not push or deploy. Do not touch `landing/`. Do not edit `docs/JOURNAL.md`, the review tool, or any other stills folder. Do not edit `docs/review-tool/data/review.json`.

## When you finish
Do not commit. Say in plain language what you made, how many screens, anything you could not do and why, and whether you found and read his taste record. Give the exact command to open the viewer and remind him that the review tool will now list your stills by itself.
