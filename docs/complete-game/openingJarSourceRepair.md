# Mum's circled floor containers

The private candidate removes the exact jar, pot and sack from the old downstairs still. The original room, screenshot, current game and owner circle are unchanged.

The reviewed screenshot is `docs/stills/png/03-downstairs-with-mum.png`, with the open circle at pixels 805,238 to 1025,380. Its circled region exactly matches the actual `docs/stills/scenes.py:downstairs` renderer at 4× native pixel zoom. The complete reproduced world also matches `docs/stills/out/02-downstairs-g.png` byte for byte in RGBA.

| Circled source prop | Native top-left | Existing art |
|---|---|---|
| Jar | 215,66 | `docs/mockups/assets/jar.png` |
| Pot | 224,66 | `docs/mockups/assets/pot.png` |
| Sack | 232,66 | `docs/mockups/assets/sack.png` |

Those three placements stand directly on the floor without a support. The source candidate removes only their loop and sack call. The floor, counter, table, plant, people, windows, rug, stairs and doorway remain exact. Its 6,240 changed screenshot pixels lie entirely within 864,264 to 988,328, inside the owner's circle.

The actual current campaign has a different downstairs layout. Its four household containers already have named dresser or water-stand supports in `public/assets/opening/placements.json`; the frozen post-story graph retains that same layout. This historical fix does not require a runtime patch.

Run `python3 scripts/openingJarSourceRepair.py` to reproduce the source candidate and bounded geometry evidence. It uses the responsible existing renderer and local art, writes only `.local/openingJarSourceRepair/`, and preserves the 1.5GiB shared build reserve.

The pinned companion overlay is `.local/openingJarSourceRepair/overlay.json`. It names exact before/after source and image hashes, with the replacement source under `source/docs/stills/scenes.py`. It is explicitly separate from the post-story runtime overlay.

The actual circled before/candidate pair is `.local/openingJarSourceRepair/before-vs-candidate-circle.png`, with the original on the left. Full source worlds, placement metadata, the tool receipt and exact private inventory sit beside it.

No owner screenshot was replaced and no review circle was closed. Local static inspection is distinct from owner appearance feedback or a later on-screen capture. There was no browser, game build, play, saving, deployment or acceptance claim.

This assignment owns only `scripts/openingJarSourceRepair.py`, this document and `.local/openingJarSourceRepair/`. The sealed 84-character source and all six existing mixed owner files remain exact.
