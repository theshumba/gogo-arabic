# Resource use

The ledger links implemented work to the evidence actually used. Catalogued, downloaded, source-present, playable and human-reviewed are separate states.

| Addition | Local evidence used | What it contributes |
|---|---|---|
| Isolated owner demo | `src/store/store.js`, `src/services/storage/indexedDBAdapter.js`, `src/services/storage/migrations.js`, `src/services/saveManager.js`, `src/store/loadSave.js` | Reuse the installed Redux/persistence foundation and atomic backup path; namespace saves instead of copying normal progress. |
| Full route and curriculum draft | `docs/WORLD-STRUCTURE.md`, `docs/LEARNING-JOURNEY.md`, stable IDs in `src/data/zones.js` | `route-plan.json` keeps all 24 worlds, 48 trials and eight scholars in scope. New English place/arc designs are planned content, with language/history/scene work still required. |
| Save-mode and evidence boundaries | `docs/COMPLETE-GAME-EXECUTION-PROMPT.md`, `docs/LEARNING-JOURNEY.md`, `src/store/slices/vocabularySlice.js`, existing evidence reducers | Demo completion has its own ledger; revealing or skipping never produces FSRS/mastery/achievement/certificate records. |
| Travel and safe arrivals | `src/data/zones.js`, `src/data/interiors/registry.js`, actual door definitions, `TiledMapLoader.js`, `PlayerController.js` | Travel only to built campaign places; find a free standing square from real collision, retain collision, disable placeholder destinations. |
| Separate story presets | `src/data/quests.json`, `src/game/systems/ZoneTransition.js`, `worldStateMiddleware.js` | Use the existing quest dependencies and completion flags without silently completing story during travel. New mainQuestline source is tracked as disconnected. |
| Courtyard demo access | `src/game/living/main.js`, `persistence.js`, `simulation.js` | Reuse the same courtyard and validated state in a separate demo namespace, with a return button. No silent save merge or new visual approval. |
| Scheduling and local clock | `timeSlice.js`, `NPCManager.js`, `ScheduleEvaluator.js` | Make scheduled campaign people available in the demo; preserve the normal schedule and offer time controls. Shared clock integration with the courtyard still remains. |
| Failed destination loading | Installed Phaser 3.90 source: `node_modules/phaser/src/loader/LoaderPlugin.js`, existing `loadZoneAssets` and `ZoneTransition` | Observe scoped loader errors; do not replace the previous world with missing assets. |
| Owner constraints and composition rules | Stillroom `data/taste.md` and `fix-list.md`, `docs/GAME-QUALITY-AND-HIRING.md`, `gogo-world-look` skill | Preserve the open jar-placement complaint and courtyard rejection. No review records edited; no new art claimed approved. |

## Resource inventory read before expansion

Inspected `docs/asset-catalogue/README.md`, `out/catalogue.json`, `out/inventory-report.json`, `layouts.md`, `scripts/asset-library/licences.json`, `docs/scope/packs.json`, the 500-image reference catalogue, the October game-source review/evidence, both October deep-expansion integration plans/evidence and the research vault's five main resource/backlog/permission/coverage records. The vault currently contains 233 master records and 26 download-manifest records; those are records, not proof of usable or cleared game content. No download was needed for this demo addition.

The October integration studies support reusing Phaser, Tiled exports, Ink, Howler, FSRS and the pure courtyard simulation. They propose shared art/placement/story/job contracts, not implemented APIs. The catalogue's 3,170 unknown-boundary sheets and retained original designs remain subject to actual layout, rights and visual review. Kenmi is the animal standard; the rejected 52 animals and Mana Seed/Seliel stay excluded.

`docs/FEEL-GAPS.md` and `docs/POKEMON-TO-GOGO-IMPLEMENTATION-PLAN.md` supply previously sourced measurements. This checkpoint has not used or verified a runnable local Tuxemon or Platinum checkout. No code or media from a commercial game was copied. Before scene expansion, confirm checkouts and use the specific reference/source/teaching reports for the feature being built.

## Production review

No newly written educational Arabic or generated audio enters this checkpoint. Existing Arabic/audio in the legacy campaign is not thereby certified. Native language/recording/acceptable-answer review, Quran text checks, historical sourcing and per-asset commercial clearance remain required before any release claim. No conversational or duration claim has been made.
