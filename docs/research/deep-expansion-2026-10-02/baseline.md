# Baseline, inspected 2 October 2026

Research only. This folder preserves new work without replacing earlier research. No game changes, dependency installation, purchases, accounts, asset batches, push or deployment are part of this investigation.

## Direction and evidence

The newest courtyard handoff, `AGENTS.md`, `GAME-QUALITY-AND-HIRING.md`, `LIVING-WORLD-BUILD.md` and journal chapters 26 to 38 take precedence over older plans. The goal is eight distinct worlds with connected districts, interiors, purposeful activity and Arabic progression. The approved native pixel direction stays. Romestead supplies density and life references; DS Pokemon supplies legibility and journey references. Neither supplies reusable game assets.

The 29 September stills have direction approval. Later corrections and the mixed expansion verdict still apply. The current Stillroom fix list contains one open circle on `docs/stills/png/03-downstairs-with-mum.png`: random jars on the floor. That picture was opened during this investigation. Its large open room, isolated table and wall-side jars make the placement criticism understandable. `docs/reference-library/media/1805320-000.jpg` was also opened: the Romestead scene groups storage, displays and work structures around clear walking areas, with building and tree overlap. These are visual observations, not measurements of source pixel scale or proof of animated behaviour. The reference-library taste file is absent. No owner choices were changed.

The 448 retained original designs are not individually approved. The 52 rejected animals stay excluded. Existing Kenmi animals remain the quality reference. No Mana Seed/Seliel, Blender village revival, music, faces, deity characters, romance, paid chests or dialect teaching.

## What exists now

| Evidence | Current conclusion | Limit |
|---|---|---|
| Installed package files | Phaser 3.90.0, React 19.2.4, Redux Toolkit 2.11.2, InkJS 2.4.0, ts-fsrs 5.2.3, Howler 2.2.4, Rex 1.80.20, Zod 4.3.6 | These are installed versions, not just package ranges. |
| `/Applications/Tiled.app/Contents/Info.plist` | Tiled 1.12.0 is installed | Aseprite was not found in `/Applications`; this does not prove it is absent everywhere or unowned. |
| `src/game/living/simulation.js` | Pure serializable production state, supplies, consumption, daily delivery, repair, rest, contextual memories and a `heard` list | Bread/water chapter only. No wall-clock catch-up. A word entering `heard` is not evidence that audio played. |
| `src/game/living/navigation.js`, `CourtyardScene.js` | Four-direction grid paths and moving workers; a custom pathfinder and current/reserved actor handling exist | No evidence here of complete multi-map NPC journeys or congestion fairness. |
| `src/game/living/persistence.js` | Versioned separate `gogo-living-courtyard-v1` save, unreadable originals preserved | It is separate from campaign progression. |
| `src/game/living/main.js` | Standalone shell displays vocabulary text | No speech playback is connected here. |
| `src/game/systems/TiledMapLoader.js`, `WorldScene.js` | Campaign loads Tiled JSON, collision layers, objects and exits; scene and interior transition machinery exists | Current loader does not establish support for every Tiled feature. Ground uses 16px tiles scaled to a 64px runtime grid. |
| `ScheduleEvaluator.js`, `NPCManager.js` | Time/zone/story eligibility is connected; schedule changes affect visibility and behaviour | Code explicitly avoids consuming schedule coordinates. Availability is not a daily commute. |
| `src/store/store.js`, `saveManager.js`, `loadSave.js` | Campaign has Redux state, IndexedDB/localStorage persistence, migration, save import/export | Current session inspected source, not a fresh end-to-end save or offline run. Prior handoff records passing journeys. |
| `src/store/selectors/selectQuestVocabMet.js`, `TeacherWordCard.jsx` | Some existing learned/known checks mean an FSRS card exists | Trial readiness needs stronger evidence than card creation. |
| `src/services/audio.js` | Music is explicitly disabled by `BGM_ENABLED = false` | Calls named playBGM do not mean music is audible. Ambient and speech integration must be inspected separately. |
| `docs/asset-catalogue/README.md`, licence catalogue | Large owned/downloaded collection and buildable native original library already exist | Category-default licence labels are not item-level release clearance. |

## Search baseline

`prior-inventory.json` indexes 1,279 accessible text/document records, 4,120 URL entries and 510 repository identities predating the new findings. An initial 1,208-record index was expanded with 71 additional records under `docs/`, including world-design research, historical plans, still collections and current review records. It includes the research vault, newer open-game reports and addendum, prior Perplexity prompts, exclusion JSON, project planning research, asset/reference catalogues, handoffs, project documents, accessible project memories and saved Word documents. Files were text-scanned for prior references, not individually endorsed. Every record has a checksum. URL checks combine protocol, www, fragments and query variants; GitHub/raw links are also grouped by repository. Candidate-specific aliases and exact capability checks are recorded separately.

The vault was read only. Initial sandboxed shell network lookup was unavailable. Primary sources were subsequently read through the browsing tool and approved public read-only network requests. No installed project API is recommended solely from current online documentation when local pinned source is available.

## Additional source findings

- `src/services/fsrs.js` returns retrievability 1.0 for a new card or missing stability. A numerical threshold alone would incorrectly admit untaught words to a trial.
- `WritingCanvas.jsx` already captures pointer strokes and computes an 8-by-8 grid overlap score. `CalligraphyTracing.jsx` computes pixel coverage with a tolerance and a timer. These are real drawing components; neither inspected score proves stroke order. A separate self-assessment activity does not establish that writing is absent from the game.
- The current pronunciation service uses speech recognition and text similarity, stripping tashkeel. It is not a verified assessment of Arabic phonetics or vowel length.
- `BootScene.js` loads all eight core world JSON files and iterates the entire `KENMI_CATALOG`. Comments about deferring assets do not establish that this loop is lazy.
- `ZoneTransition.js` emits the destination zone before asset loading completes and continues after a caught asset error. This is a source-grounded risk for expansion, not a failure reproduced in a running game here.
- `scripts/generate-precache.mjs` broadly includes build files. Larger world libraries need a deliberate offline content policy, separate from progress persistence.
- `InkDialogueEngine.js` already reads and writes campaign facts, including private-global enumeration. Keep the runtime and make the declared state boundary explicit in future integration.
- `src/store/loadSave.js` is the actual load helper. Exported saves and Redux storage migrations use separate version mechanisms.

Additional pictures opened: `docs/stills-v2-astra/png/26-souk-monitor.png` and `36-scholars-interior.png`. The first has a large open plaza and widely separated stalls; the second has a broad empty centre and repeated desks. These are observations on unreviewed work, not owner approval or rejection. No taste record was changed.
