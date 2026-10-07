# Complete game progress

Execution started from `docs/COMPLETE-GAME-EXECUTION-PROMPT.md`. The full promise remains the target: eight campaign worlds, about 48 districts and 240 to 360 campaign maps; 16 substantial post-story destinations with 64 to 96 maps; the ending, continuing life, reviewed learning and isolated owner demo. Nothing below reduces that scope.

## Current checkpoint

Owner demo now opens the eight legacy exteriors and 15 connected interiors, keeps travel separate from story presets, and provides reveal/skip controls in vocabulary, dialogue checks, all 30 letter lessons, handwriting, 50 grammar lessons, eight legacy word duels, Phaser encounters, six craft activities, reading, writing, conversation, poetry draft previews five word/number mini-games, scene tracing, first-letter listening, all 16 sound pairs and idiom checks. A place reset clears its people, objects, doors and story visits, then reopens dependent quests while preserving unrelated practice and supplies. All 180 skill descriptions can be previewed without earned unlocks. Craft completions consume supplies and produce a real demo item/material once. Demo supplies can be replenished. Learning rewards, handwriting records, grammar mastery, battle accuracy/history and review cards remain unchanged. This is a working addition to the existing campaign; neither the complete demo nor the full game is finished.

The alphabet's empty groups and hook-order fault, recipe selection's missing profession ID and duel restart/result lifecycle were corrected. The older reading route now uses the current passage format; generated word search uses the vocabulary bank; mini-games read the existing singular save field. New or unreviewed FSRS cards now have zero estimated retention rather than appearing fully retained. Retention alone still does not establish independent recall, modality practice or trial readiness.

`coverage.json` comes from actual definitions, regenerated with `node scripts/audit-complete-game.mjs`. It distinguishes the 133 runtime quests from the 20 newer main-story quests that have no runtime import. The interior registry has 125 entries, but only 15 have campaign doors. The remaining generated rooms do not prove connected authored content. All 16 expansion exteriors still use the placeholder builder.

| Requirement | Current evidence | Remaining work |
|---|---|---|
| Durable coverage and resource ledger | This file, coverage.json, resource-use.md | Keep source, runtime and review evidence separate as each addition lands |
| Owner demo first | Campaign foundation implemented | Approved opening access, remaining activity/item gates, reviewed chapter presets, smaller district scopes as new maps are built, profile adaptation in newly connected practice |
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

Continue the approved opening and shared placement integration, then audit remaining root/spell, activity and quest-item gates. Arena controllers are source-present but have no playable route; demo score protection alone does not complete them. Add equivalent demo access without inventing earned skill or profession progress. The existing word duels are not the new eight master scholars. Integrate the approved opening and connect the courtyard simulation without copying their save records into learning evidence. Provide smaller district resets when their maps are connected, and complete reviewed chapter supplies/facts. Complete the route/story/curriculum graph and scene studies before adding another gated district.

Language review, learner assessment, configured online services and any paid art/audio remain outstanding release requirements. No purchase, subagent, engine replacement, push or deployment is authorised by this execution prompt.

Local evidence: `demo-evidence.json`, `demo-learning-evidence.json` and `demo-practice-evidence.json` and `demo-tools-evidence.json`. The learning evidence records a Firefox journey through all 30 letter lessons, three grammar lessons, all eight legacy duels, all six crafts and two consecutive Phaser encounters, with normal localStorage/IndexedDB unchanged and no page errors. The second checkpoint passed 215 focused tests across 12 files. The third passes 154 focused tests across 11 files and the production build. Its phone-width Firefox journey covers two reading levels, three writing groups, eight conversations, four poetry drafts, five word/number games, all 180 skill descriptions and reload mid-conversation. Normal localStorage/IndexedDB and all learning/score records stayed unchanged. Four starter craft recipes reuse existing Arabic resource/item labels and await language/activity review; they do not complete the profession paths. The practice banks contain 60 passages, 40 conversations and 83 writing items, all still awaiting qualified review and full campaign integration. Poetry has ten unverified drafts: four neutral previews and six held for content review, including romance, wine and religious/attribution concerns. No quotation or author attribution from that bank is certified.

The interrupted-download unit exercise rejects incomplete content. All current world asset manifests are empty, so real per-world streaming and a Firefox interrupted-pack journey remain outstanding. The full regression suite, learner playtests, controller/device runs, normal/demo ending and native-language review have not been completed.

Open `~/Desktop/GoGo - Complete Game.command` in Firefox and choose Explore everything. The build stays local on `feat/oasis-visual-direction`; no push or deployment.

The fourth checkpoint adds scene tracing and its world-return fix, listening and idiom bypasses, local place reset and arena score protection. It passes 62 focused tests across seven files. Firefox completed all 28 tracing letters, five first-letter rounds, all 16 sound pairs, idiom reload and a library reset; normal localStorage/IndexedDB and language scores stayed unchanged. Listening uses device speech, with native recordings still pending. The legacy idiom bank needs source verification and native review. Full normal poetry reward/result behaviour also still needs repair: its existing overlay and middleware can both award XP, and ending clears the active result before display.
