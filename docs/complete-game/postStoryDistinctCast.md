# Original post-story cast source

The 84 reused study looks now have original native bitmap candidates and an executable source builder. They remain separate from the current game and are not owner-reviewed, played or release-ready.

The builder is `scripts/postStoryDistinctCast.py`. Its explicit 84-role drawing choices use eighteen hand-authored covering outlines and twelve independently drawn front/profile garment pairs. The full person designs have different uncoloured silhouettes; none is counted as a palette swap. Every character has sixteen 16×24 frames, in down, left, right, up order, with four ordinary frames per direction.

The source roles and visible names come from the actual 382-row post-story placement graph and each destination's `Places.js`, `Lines.js` and state source. No complete biographies were supplied. Role descriptions follow their existing work scenes; clothes and postures are authored teaching fiction, without a historical costume or reconstruction claim.

The approved style G palette, blank skin fields and proportions are reused. No finished whole person, new animal, inventory icon, downloaded art, Mana Seed or Seliel artwork is copied into the new atlas. Existing world cargo is reused exactly.

Drawing preparation used Stillroom's open jar mistake as a placement constraint. The builder creates cast and grip samples only, with no random floor props, and leaves that circle open. Stillroom has no liked/binned/green entries in its current taste file; the reference library has no taste file. The actual approved cast sheet, route still and circled jar crop were inspected before drawing.

| Output | Purpose |
|---|---|
| `.local/postStoryDistinctCast/people-distinct-84.png` | 256×2016 native atlas containing only the 84 new character rows |
| `.local/postStoryDistinctCast/source-cast.json` | Exact stable IDs, visible names, occupations, source files, native pixel grids, palettes and frame hands |
| `.local/postStoryDistinctCast/cast-overlay.json` | Pinned 84-row optional intake for the separately declared materializer |
| `.local/postStoryDistinctCast/carry-anchors.json` | Hiba's actual supplied dates/cloth cargo, eight assets and 32 direction/frame attachments |
| `.local/postStoryDistinctCast/postStoryDistinctCastGrips.js` | Pinned per-frame `postStoryDistinctCastGrip(role, goods, dir, frame)` source adapter |
| `.local/postStoryDistinctCast/old-vs-new.png` | Actual old reused study looks above the corresponding new candidates |
| `.local/postStoryDistinctCast/contact-sheet.png` | All 84 front/profile/back source samples at one whole-number pixel zoom |
| `.local/postStoryDistinctCast/cargo-frames.png` | Hiba carrying the supplied world cargo in every direction and frame |
| `.local/postStoryDistinctCast/things.json` | Sample placement data, with no owner verdict edits |
| `.local/postStoryDistinctCast/receipt.json` | Art, provenance, preserved-cohort and bounded resource receipts |
| `.local/postStoryDistinctCast/tool-receipt.json` | Actual builder command, exit and output |
| `.local/postStoryDistinctCast/check-receipt.json` | Actual source/art contract checks |

Run `node --max-old-space-size=128 scripts/postStoryDistinctCastCheck.mjs` to reproduce the bounded source art and checks. The builder requires the actual post-story source inventory, placement graph and supplied world props. It preserves a 1.5GiB disk reserve and enforces a 4MiB source/art budget.

The checks observe 1,344 correctly sized frames, continuous blank face fields, hands in all frames, 336 walking directions, 84 distinct uncoloured silhouettes, the exact allowed role mapping and 32 cargo attachments. Both front and back cuffs remain visible. Cargo sits below the head, its opaque rim contacts the lower grip, and the upper hand remains visible in the actual source composite. Invalid cargo IDs, directions and frames fail closed.

The existing base 286 and the twelve Sea of Ink/Garden rows are pinned and unchanged. The separate producer determines the actual target row from the 382-row graph, so the new sheet cannot reorder earlier people. The cast manifest also pins the separate grip adapter.

The original graph and default materializer retain their honest placeholder record. A separately declared `postStoryCompletePreviewDistinctMaterialize.mjs` may consume this candidate manifest and source adapter into a new private descendant. Producing these pictures does not claim that consumption, a full media or product build, commuting, a played work routine, human review or owner acceptance occurred.

Only `scripts/postStoryDistinctCast*`, this document and `.local/postStoryDistinctCast/` are owned by this assignment. No production files, browser, owner saves, review verdicts, Git history, remote, deployment or full game build were changed here.
