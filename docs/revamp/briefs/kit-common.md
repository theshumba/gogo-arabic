# Look kit: rules every builder follows

You are building part of the look kit for Gogo Arabic, a pixel-art Arabic-learning RPG whose target look is **Romestead plus DS Pokémon Platinum, with a sense of 3D**. The owner judges by eye and has rejected work many times for being flat, sparse, wrongly sized or messy. Your job is art that would make him say "exactly what I wanted".

Read these first, fully:
- `docs/revamp/LOOK-BIBLE.md` (size table, placement, fullness, the 3D cues). It is law.
- `scripts/revamp/placekit.py` (how places are composed; `cast_frame()` gives you a 16x24 person).
- `docs/stills-look-bible/build.py` (the approved bedroom pieces: `bed_big`, `desk_big`, `drawers_small`, `small()`, `room_shell`, `arch_window`). This is the standard of hand-drawn piece to match.
- Look at `docs/stills/png/03-downstairs-with-mum.png`, `09-fatima-shows-you-the-bread.png`, `04-stepping-outside.png` and `docs/stills-sonnet-test/` (the owner preferred Sonnet's maps every time: one strong centrepiece per screen, many small story details, varied ground).
- Reference images of Romestead: `docs/research/romestead-and-pixel-worlds-2026-10-01/reference-media/` (look at them; that depth is the target).

## Hard rules

1. **Native 16 px, one pixel size.** Draw everything at native size with PIL. Never resize a piece. The whole sheet is scaled 4x at the very end with `Image.NEAREST`.
2. **Kenmi style:** dark outline `(44, 24, 21)`, soft shading, warm palette. Kenmi pieces in `public/assets/kenmi/` may be used when they pass the size check; otherwise hand-draw in the same style. Never use VectoRaith except for large building walls, and never use 32 px packs, `public/assets/objects`, Mana Seed / Seliel, Pipoya, LPC.
3. **Light from the top left.** Every standing thing gets a soft contact shadow and a cast shadow falling to the bottom right. Tops are lit, undersides dark.
4. **Body check against the 16x24 person** (`cast_frame('amal')`). Beds about 26x40, desks about 38x26, small items 3 to 9 px, food a quarter to half a square, signs and wall pictures at least 24x16 with one readable image. If a piece fails, redraw it.
5. **No faces on any living thing.** No music. No alcohol, no tobacco, no pigs, no idols or deity imagery. Nothing in Arabic script inside the art unless it is large and correct; prefer pictures.
6. Every object is a function returning an RGBA `PIL.Image` at native size, plus a dict of metadata: `{'name', 'size': (w, h) px, 'solid': list of (sx, sy) squares relative to the piece's top-left, 'anchor': base line y, 'notes'}`.
7. **No git commands at all.** Do not commit, stage, stash, branch or reset. Do not edit files outside the ones your brief names. Never touch `public/assets/opening/*`, `docs/stills-complete-opening/*` or `src/data/opening/audioModels.json`.
8. Do not start helpers or subagents of your own.

## The kit sheet

Write a sheet script that lays every object out in labelled groups, each beside the 16x24 person standing at the same base line, at native size, then scales the whole sheet 4x. Labels go on after scaling, in `public/assets/fonts/PixeloidSans.ttf` at about 18 px, light text `(251, 238, 210)` on a dark background `(22, 18, 28)`. Also write `things.json` next to the PNGs in the Stillroom format:
`{"screens": {"<file.png>": {"label": "...", "squarePx": 16, "zoom": 4, "camera": [0, 0], "things": [{"name", "kind", "x", "y", "w", "h", "note"}]}}}` with x, y, w, h in squares of the native sheet.

## The composed still

Also compose **one laptop view (30x19 squares)** that uses your kit together, to prove the pieces work as a place, at the fullness targets in the Look Bible section 4. Use `scripts/revamp/placekit.py`'s `Place` class (paint, obj with solid squares, person) so the still is real game data; call `export()` with a place id given in your brief. People come from the cast via `Place.person(id, cast, x, y, facing, name)` using cast keys from `docs/stills/sprites.py` `G_CAST` (for example `umm`, `fatima`, `noor`, `hassan`, `bilal`, `layla`, `jaddah`, `khalid`, `zahra`, `omar`). Every person must be different and doing something with a reason.

Before you finish, look at every PNG you made (open it and inspect it as an image) and check for: props in water, people hidden or overlapping, two identical people, things floating, food on the floor, pieces at the wrong size next to the person, flat areas with nothing in them, and mixed pixel sizes. Fix what you find and look again.

## Your report

Reply with: the files you created, a list of every object with its size, which pieces came from Kenmi and which you drew, anything that failed a body check and what you did, and your honest view of the weakest three pieces. Keep it short.
