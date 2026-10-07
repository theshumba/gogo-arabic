# Complete game progress

Execution started from `docs/COMPLETE-GAME-EXECUTION-PROMPT.md`. The full promise remains the target: eight campaign worlds, about 48 districts and 240 to 360 campaign maps; 16 substantial post-story destinations with 64 to 96 maps; the ending, continuing life, reviewed learning and isolated owner demo. Nothing below reduces that scope.

## Current checkpoint

Owner demo now opens the eight legacy exteriors and 15 connected interiors, keeps travel separate from story presets, and provides reveal/skip controls in vocabulary, dialogue checks, all 30 letter lessons, handwriting, 50 grammar lessons, eight legacy word duels, Phaser encounters and six craft activities. Craft completions consume supplies and produce a real demo item/material once. Demo supplies can be replenished. Learning rewards, handwriting records, grammar mastery, battle accuracy/history and review cards remain unchanged. This is a working addition to the existing campaign; neither the complete demo nor the full game is finished.

The alphabet's empty groups and hook-order fault, recipe selection's missing profession ID and duel restart/result lifecycle were corrected. New or unreviewed FSRS cards now have zero estimated retention rather than appearing fully retained. Retention alone still does not establish independent recall, modality practice or trial readiness.

`coverage.json` comes from actual definitions, regenerated with `node scripts/audit-complete-game.mjs`. It distinguishes the 133 runtime quests from the 20 newer main-story quests that have no runtime import. The interior registry has 125 entries, but only 15 have campaign doors. The remaining generated rooms do not prove connected authored content. All 16 expansion exteriors still use the placeholder builder.

| Requirement | Current evidence | Remaining work |
|---|---|---|
| Durable coverage and resource ledger | This file, coverage.json, resource-use.md | Keep source, runtime and review evidence separate as each addition lands |
| Owner demo first | Campaign foundation implemented | Approved opening access, remaining reading/writing/conversation/poetry and mini-game checks, reviewed chapter presets, district resets |
| Full route/story dependency graph | Existing exits and both quest graphs in coverage.json; route-plan.json authors 48 districts, 296 campaign maps and 80 post-story maps | Individual character, companion, profession and focus-path dependencies; per-map vocabulary and reviewed presets |
| Oasis and six contrasting scene studies | Approved stills and existing source records | Shared placements, new actual-data stills, inspect them, build the connected Oasis |
| Eight worlds in learning order | Eight legacy exteriors, 15 connected interiors | All six districts, 30 to 45 purposeful maps and 25 to 40 people per world |
| 48 trials, eight scholars/pages, ending | Legacy quizzes and battles, newer written main questline | Approved trials and scholars wired to coherent regional stories; normal/demo ending journeys |
| 16 substantial post-story destinations | Stable IDs preserved; placeholders disabled in demo travel | Four to six purposeful maps and distinct arcs each; sourced historical periods |
| Conversation and 800 to 1,200 reviewed campaign words | Approved first-hour experiment, legacy curriculum source | Multi-turn listening/production, profile adaptation, modality evidence, native audio and qualified review |
| Activities, focus paths and continuing life | Six demo craft activities; 104 actual recipes split 50/50/1/1/1/1; numerous separate source systems, courtyard production | Connected profession depth, all promised activities, five focus stories, home/collections/seasonal consequences |
| Shared placement, daily work and sound | Courtyard uses shared placement/simulation; older campaign uses separate definitions | Correct rejected visual relationships, integrate clocks/jobs/anchors/collision; cleared positional ambience |
| Offline, touch/controller, performance and recovery | Existing save/offline/accessibility source, demo recovery | Exercise world downloads, interrupted updates, failed assets, touch/controller; complete release journeys |
| Real duration and conversational outcome | Design budgets only | Learner playtests, measured duration, qualified unscripted assessment and later retention check |
| Cloud/companion sync | Source present, no configured service proven | Real configured service and age/account flow before claiming completion |

## Save reconciliation

| Playable piece | Existing format | Integration rule |
|---|---|---|
| Campaign | `persist:gogo-arabic` plus nine heavy slices in `gogo-arabic-idb/redux-state`; `gogo_save_1..3` and JSON backups | Normal keys stay unchanged. Demo root/secondary local keys use `gogo-demo:`; heavy demo state uses `gogo-arabic-demo-idb`. Backup mode tags prevent cross-mode loading. |
| Courtyard | `gogo-living-courtyard-v1`, validated simulation JSON | The courtyard study now opens in demo with `gogo-demo:gogo-living-courtyard-v1`, and returns to the campaign. Original saves remain unchanged; simulation/placement integration still pending. |
| Five approved openings | `gogo-five-learning-<variant>`, words/letters/strength/modality and story state | Preserve all variant saves. Migrate the approved opening into shared campaign definitions, with an explicit import choice. |

## Resume here

Continue hardening and completing the owner demo. Wire equivalent reveal/skip/consequence controls into the remaining reading, writing, conversation, poetry and mini-games. Audit their evidence reducers and activity access. The existing word duels are not the new eight master scholars. Integrate the approved opening and connect the courtyard simulation without copying their save records into learning evidence. Complete district reset and reviewed chapter supplies/facts. Complete the route/story/curriculum graph and scene studies before adding another gated district.

Language review, learner assessment, configured online services and any paid art/audio remain outstanding release requirements. No purchase, subagent, engine replacement, push or deployment is authorised by this execution prompt.

Local evidence: `demo-evidence.json` and `demo-learning-evidence.json`. The latter records a Firefox journey through all 30 letter lessons, three grammar lessons, all eight legacy duels, all six crafts and two consecutive Phaser encounters, with normal localStorage/IndexedDB unchanged and no page errors. The current checkpoint passes 215 focused tests across 12 files and the production build. Four starter craft recipes reuse existing Arabic resource/item labels and await language/activity review; they do not complete the profession paths.

The interrupted-download unit exercise rejects incomplete content. All current world asset manifests are empty, so real per-world streaming and a Firefox interrupted-pack journey remain outstanding. The full regression suite, learner playtests, controller/device runs, normal/demo ending and native-language review have not been completed.

Open `~/Desktop/GoGo - Complete Game.command` in Firefox and choose Explore everything. The build stays local on `feat/oasis-visual-direction`; no push or deployment.
