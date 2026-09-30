You are drawing design stills for Gogo Arabic, a pixel-art Arabic learning game. This is a model comparison: your output sits next to earlier attempts by other models and the owner will pick what he likes. Build it as well as you can, from the real assets, and do not copy earlier attempts.

## Read first, in this order
1. `AGENTS.md`
2. The `gogo-world-look` skill (`~/.codex/skills/gogo-world-look/SKILL.md`). Follow its method and every rule in it.
3. `docs/handoffs/2026-09-29-big-districts-and-screen-sizes.md`
4. `docs/WORLD-STRUCTURE.md` and `docs/FEEL-GAPS.md`
5. The approved look: `docs/stills/index.html`, `docs/stills/scenes.py`, `docs/stills/sprites.py` (the cast, `G_CAST`)
6. The builder to start from: `docs/stills-sonnet-test/` (`lib.py`, `build.py`, one file per district, `sprites.py`)
7. The world overview map style to keep: `docs/stills-opus-test/world.py`, function `overview()`

Look at the rendered PNGs in `docs/stills-sonnet-test/out/` and `docs/stills-opus-test/out/` so you know what was liked and why (the skill explains it).

## What to make
Put everything in a new folder, `docs/stills-v2-opus61/`. Do not edit or overwrite any other folder.

1. **The six Oasis districts** (Palm Village, Palm Groves, the Spring, the Souk, the Scholars' Quarter, the Caravan Road), each as a full, big map of about 60x40 to 100x60 squares, shown zoomed out. Each one needs:
   - one strong focal idea you read at a glance
   - many small story details, grouped where work happens, each person with a reason to be there
   - varied ground (paving, sand drifts, road lines), fences and rock lines framing the edges
   - no dead empty areas
2. **The same spot at three screen sizes** for every district: phone sideways (2x, about 22x11 squares visible), laptop (3x, about 30x19), big monitor (4x, about 40x22). Never under 20x12 or over about 40x24 squares.
3. **A few laptop-size moments** per district (interiors and story spots).
4. **The world overview map** in the Opus overview style, updated to match the bigger districts.
5. **A cast sheet**: every person different (head covering, clothing, skin tone, age), hand-authored pixel grids, no faces.
6. **A viewer**, `docs/stills-v2-opus61/index.html`, that fills the whole browser window with no dark frame shrinking the picture. Use semantic colour tokens, Pixeloid plus Noto Naskh Arabic, as the approved viewer does. Also render every screen to `docs/stills-v2-opus61/png/` with clear numbered filenames.

## Hard rules
- One pixel size for ground, buildings, props and characters. Compose at native 16 px and scale the whole scene once. Never resize single pieces.
- Real assets only (Kenmi and VectoRaith, both native 16 px; check `scripts/asset-library/licences.json`). No Mana Seed or Seliel art. No AI-generated art.
- No music, no faces, no deity characters, no romance. Fusha only, never dialect.
- Any Arabic shown must have full harakat and be correct. Never invent a Quran reference or quotation; if you show a verse, copy it verbatim from `asset-library/data/quran/quran-uthmani.txt`.
- Review every still by eye before you finish (skill step 4): nothing standing in water that should not, nobody hidden behind a stall, no speech balloon cut off, no text box covering the subject, no tap marker on a solid object. Fix what you find.
- Work on the current local branch. Do not commit, push, or deploy. Do not touch `landing/`. Do not edit `docs/JOURNAL.md`.

## When you finish
Say in plain language what you made, how many screens, anything you could not do and why, and the exact command to open the viewer. No jargon.
