---
date: 2026-10-01
branch: feat/oasis-visual-direction
status: ready-to-resume
---

# Handoff: the full asset catalogue and hundreds of new pixel assets

## Resume protocol

1. Work in `/Users/theshumba/Documents/GitHub/gogo-arabic`. Read this file and `AGENTS.md`, then run `git status --short` and `git log --oneline -5`.
2. Read `docs/stills-living-world/README.md`, `build.py`, `viewer.html` and `research.html`. Open `/Users/theshumba/Desktop/Go-Go Arabic - A Fuller World.html`: this is the approved direction and presentation to extend.
3. Read the gogo-world-look skill, the Stillroom taste/fix records and the asset licence register before drawing. The latest verbal approval below supersedes their older wording that the samples are awaiting a verdict. Do not edit Stillroom's review.json or invent individual circle verdicts.
4. Begin the authorised work directly. Do not ask whether to proceed or make Melusi repeat the brief. No subagents or parallel agent workflows.

Scope note: existing code, research and original sample builders are committed. Desktop viewers, renders and downloads are local generated outputs. Untracked `docs/review-tool/data/` and `docs/stills-v2-astra/` are unrelated pre-existing work and must be preserved. This handoff records a requested terminal change; the larger catalogue and asset batch have not been built yet.

## Task state

**Latest owner verdict:** Melusi says the new assets are "really good", he loves the HTML viewer, and the extra depth feels closer to a Pokemon DS game. He wants much more of this same work. The ten original animation samples and the gallery direction now have his approval. This is not approval of every future design or permission to replace the playable game wholesale.

**Authorised next work:**

- Build an HTML catalogue showing **everything already available**, not just homes or a few selected previews: animals, people, items, food, clothing, tools, furniture, plants, scenery, buildings, interiors, terrain, animation and effects. Include sound previews where relevant. Inventory all existing sources before buying or downloading duplicates.
- Expand the original pixel library by **hundreds and hundreds of useful new assets**, correctly scaled and in the approved look. The user said "as many as possible, the more the merrier". Working first-batch target: **500 new distinct designs**, with at least **100 animated designs included in that total**. These are execution defaults chosen to make the request concrete, not a number quoted by the user or a ceiling on future work. Do not stop after another ten examples.
- Cover the breadth of the worlds: animals and wildlife, food and market goods, household items, trades and working equipment, clothing and textiles, plants and crops, water and coastal life, transport, street details, interiors, architectural pieces and environmental effects. Preserve the same art direction rather than bulk-producing unrelated styles.
- Include Higgsfield **alongside** the pixel work. Melusi explicitly brought it back into scope. Investigate the actual available connection and current skill, then show where image/video generation can help us develop richer scene ideas or asset references which become clean native-pixel art. Do not quietly replace this with PixelLab, restrict it to trailers by default, or repeat the old claim that it cannot help inside the game.

**Exact next step:** Inventory image/audio files and existing manifests under `public/assets/`, `asset-library/`, `docs/mockups/assets/` and the original sample output. Build a reusable catalogue manifest with provenance, category, native size, animation frames, licence status and source paths. Then extend the approved HTML presentation into the full browsable library before filling it with the large original batch. Update AGENTS.md and the journal to record the latest approval while implementing; they still say the samples are awaiting judgement.

**Catalogue requirements:** Keep the warm, clean presentation of the approved HTML. Search and filter by category, source, existing/new, static/animated and usable/reference-only. Show individual objects and real animation clips, not just enormous sprite sheets. Keep whole-sheet access as a fallback when frame boundaries are genuinely unknown, label that uncertainty, and do not count guessed crops as catalogue completion. Include a native-scale comparison with the approved character. Make the entire inventory accessible with lazy loading or pagination, not a permanent sampled subset. A Desktop launcher that opens a local viewer is fine if embedding the whole library would be too large; it must remain one easy thing to open.

**Asset acceptance rules:**

- Use the existing native 16px world grid and the 16×24 faceless cast as the scale reference. A camel or tree can occupy multiple grid squares; "correct scale" does not mean every object must fit in a 16×16 box. No enlarging individual pieces with mismatched pixels.
- Count distinct designs honestly. Frames, rotations, recolours and file formats are not hundreds of different assets. Track those separately in the manifest and gallery counts. Variants can exist, but cannot substitute for the promised breadth.
- Give animated families clean loops or correctly labelled one-shot sequences, consistent anchors, full alpha, PNG sheets and frame metadata. GIF/WebP previews are for browsing. Export originals separately from licensed existing assets.
- Every new asset should be identifiable, useful in a plausible place and proportionate to the cast. Large-scale procedural drawing is acceptable only if it produces deliberate, varied designs rather than superficial rectangle/recolour combinations. Judge batches visually while making them.
- No faces on people or animals, no music, no deity figures, no romance. Preserve the approved pond colour. Continue to use shadows, overlapping layers, motion and meaningful groups of objects to create depth.
- Show examples placed in believable world corners as well as isolated cards. Do not pack everything into the small village: the previous loom was removed from that scene because it overlapped a palm, and remains a gallery asset awaiting a proper workshop.
- Keep prohibited, non-commercial and unverified assets visibly labelled and separate from ready-to-use material. Never silently call the whole downloaded library commercially cleared. Mana Seed/Seliel remains excluded from production, including AI-assisted work. Do not upload purchased packs as AI references without checking their terms.

**Open questions:** No art-direction question blocks starting. Higgsfield access, credits and a bounded test's cost need checking from current tools and its skill. Do not purchase a subscription or assume an unlimited plan covers connector/API calls. Keep building the catalogue and original art if external generation needs owner setup.

**Blockers:** None for local catalogue and asset production. No Higgsfield generation was performed in the previous session, so its readiness is not established.

## Reasoning trail

- The owner kept the original pixel look and declined the Blender-rendered village. Do not reopen a 3D style replacement. Blender can be a background construction aid only if the result actually matches the approved pixel look.
- The successful work was original native-pixel drawing plus subtle motion within the existing world. Its source is reproducible Python/Pillow, with a plain HTML/canvas viewer. Keep that simple stack unless the scale of the catalogue gives a concrete reason to change it.
- There is already a substantial owned/downloaded library. In particular, Kenmi includes animals, animated vegetation, smoke, fountains, bunting and much more. VectoRaith gives the architectural identity. Use that inventory before deciding more packs are needed.
- The research in `research.html` already covers Pixelorama, Aseprite, PixelOver, PixelLab, Piskel, Tiled, LDtk, Phaser examples, Kenney, OpenGameArt and GameDev Market. Read it rather than restarting research. PixelLab was a recommendation, not a tested integration or a substitute for the newly requested Higgsfield work.
- Existing samples passed real Chrome checks: 12 moving previews, pause/play, before/after, downloadable original-only ZIP, three decoded sound previews, mobile widths and no page errors. Each original design has a transparent 16-frame PNG sheet; its GIF and WebP actually animate. Do not re-run these unchanged just for ceremony.
- Chrome and Blender crashed under the restricted shell environment, then worked when macOS access was allowed through normal tool escalation. No sudo. Browser testing used an isolated Playwright Chrome profile, never the owner's game saves.

**Tried and rejected:** The Blender scene did not answer the owner's request for a fuller version of the old art. The first pixel sample is now positively approved; do not describe it as still awaiting a general verdict.

## Code anchors

- `docs/stills-living-world/build.py:166`: ten original designs; `:180`: reusable export format; `:210`: selected placements in the unchanged village.
- `docs/stills-living-world/viewer.html`: the HTML/canvas presentation the owner loves. Extend its approach, preserve the existing working viewer.
- `docs/stills-living-world/research.html`: sourced tool and asset findings, costs where verified, practical recommendations and limitations.
- `docs/stills-living-world/fetch_free.py` and `downloads.json`: reproducible CC0 downloads and provenance. Kenney RPG Audio contains 52 OGG files despite the page listing 50.
- `scripts/asset-library/licences.json`: source restrictions. `docs/scope/packs.json` and `scripts/asset-library/make-previews.py`: existing pack indexing to reuse, not a complete individual-object catalogue.
- `docs/stills/sprites.py`: approved faceless cast; `docs/stills/scenes.py`: native-scale composition. `docs/stills/out/06-village-palm-g.png` is the sample's unchanged base.
- `docs/review-tool/`: Stillroom and the owner's records. Every new world still needs placement-derived things.json; only Melusi closes review circles.
- `AGENTS.md:15` and the end of `docs/JOURNAL.md`: update with this latest positive verdict and expanded task. No source or journal changes were made during this compact-only turn.

## Git state snapshot

Branch: `feat/oasis-visual-direction`

Status before writing this handoff:
```text
?? docs/review-tool/data/
?? docs/stills-v2-astra/
```

Diff stat: no unstaged tracked changes.

Recent commits:
```text
a1aeac35 Add original pixel animations and researched sources for a fuller world
2a8a356a Add a reproducible Blender village art example and standalone viewer
5f263472 docs: journal the Higgsfield and Blender question
e02e846e docs: name the review tool Stillroom
9175bd24 docs: Astra prompt, handoff, taste-record rules; review tool auto-exports and reads things.json
0e757287 docs: Fusion and Opus 6.1 big-district stills, for comparison
044a5fb3 feat: review tool to like, bin and circle what is wrong in the stills
cef1e0f4 docs: retell the journal as one story from the beginning
e319c30e docs: fill the journal from February to today; journal as you go, unasked
4eaf8be4 docs: journal the review tool idea; Opus 6.1 test prompt
```

All generated samples are local and ignored by Git, but rebuildable. The first session committed its work locally and did not push or deploy. Check current owner instructions and do-not-cross before later Git operations. This compact-only handoff is intentionally uncommitted.
