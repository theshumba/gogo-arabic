# Courtyard quality correction, 1 October 2026

Read the newest verdict in `AGENTS.md`, chapter 26 of `docs/JOURNAL.md`, and `docs/GAME-QUALITY-AND-HIRING.md` first. Melusi rejected the playable courtyard. Do not continue the older supply-chain expansion queue as though he approved it.

He wants the coherent feel and depth of Romestead, Eastward, Core Keeper and the seven-game research collection, alongside DS Pokémon. His bread, lantern, jug, tea and rock examples describe systemic failure. He should not need to supply another defect list.

Implemented locally:
- Native world bread and small carried water vessel replace oversized carried assets. Table attachments share the supporting object's placement and drawing order, with bounds checks.
- Small tea set on a normal table and rug; supplies clustered by work; lamps attached to walls; cut stones clustered at grove edges.
- Per-object local ground boxes derive grid collision. Tea table blocked from all eight reachable keyboard approaches.
- Carried objects update every frame, turn with the person and draw behind them when facing away. Blocked movement still turns the person.
- Portrait camera fills the viewport instead of a tiny landscape view with blank bands.

Source: `scripts/build-living-courtyard.py`, `src/game/living/CourtyardScene.js`, `src/game/living/main.js`.

Evidence: ten focused tests, full bakery browser journey, physical-world browser checks, changed-file lint and full build pass. Existing bundle-size warning remains. Full legacy campaign tests and remote CI were not run. Screenshots are in `/tmp/courtyard-physical-*.png` and `/tmp/courtyard-carry-*.png`. These are implementation evidence, not owner approval.

The preview remains `http://127.0.0.1:3141/courtyard.html`; use the existing Desktop living-courtyard launcher. Saves remain separate and preserved. All changes stay local; do not push or deploy. Preserve owner review data and untracked Astra stills.

Next: continue judging this place against the reference scenes and actual moving play, especially character animation, purposeful architecture and environmental detail. Do not describe this patch as reference-game parity, perfection, or a finished game. No new animals or bulk art generation. The single-hire profile and production standard are saved in the quality-and-hiring document.
