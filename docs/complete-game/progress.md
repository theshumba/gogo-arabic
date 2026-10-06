# Complete game progress

Execution started from `docs/COMPLETE-GAME-EXECUTION-PROMPT.md`. The full promise remains the target: eight campaign worlds, about 48 districts and 240 to 360 campaign maps; 16 substantial post-story destinations with 64 to 96 maps; the ending, continuing life, reviewed learning and isolated owner demo. Nothing below reduces that scope.

## Current checkpoint

Owner-demo foundation implemented in the existing campaign. Title choices, isolated persistence and backups, safe travel to eight legacy exteriors and their 15 door-connected interiors, separate existing-route presets, demo-only quest completion, quiz reveal/skip, local clock controls, coins, title recovery and reset. The courtyard study is reachable with its own demo save. Firefox exercised all eight exteriors and 15 interiors, all three quiz support formats, separate travel/story, reveal/skip, reload, recovery, reset and phone-width controls. Normal campaign storage and the original courtyard save were unchanged. This is the first addition, not a finished demo or game.

`coverage.json` comes from actual definitions, regenerated with `node scripts/audit-complete-game.mjs`. It distinguishes the 133 runtime quests from the 20 newer main-story quests that have no runtime import. The interior registry has 125 entries, but only 15 have campaign doors. The remaining generated rooms do not prove connected authored content. All 16 expansion exteriors still use the placeholder builder.

| Requirement | Current evidence | Remaining work |
|---|---|---|
| Durable coverage and resource ledger | This file, coverage.json, resource-use.md | Keep source, runtime and review evidence separate as each addition lands |
| Owner demo first | Campaign foundation implemented | Approved opening access, all remaining learning checks and activity gates, reviewed chapter presets, district resets, supplies beyond coins |
| Full route/story dependency graph | Existing exits and both quest graphs in coverage.json; route-plan.json authors 48 districts, 296 campaign maps and 80 post-story maps | Individual character, companion, profession and focus-path dependencies; per-map vocabulary and reviewed presets |
| Oasis and six contrasting scene studies | Approved stills and existing source records | Shared placements, new actual-data stills, inspect them, build the connected Oasis |
| Eight worlds in learning order | Eight legacy exteriors, 15 connected interiors | All six districts, 30 to 45 purposeful maps and 25 to 40 people per world |
| 48 trials, eight scholars/pages, ending | Legacy quizzes and battles, newer written main questline | Approved trials and scholars wired to coherent regional stories; normal/demo ending journeys |
| 16 substantial post-story destinations | Stable IDs preserved; placeholders disabled in demo travel | Four to six purposeful maps and distinct arcs each; sourced historical periods |
| Conversation and 800 to 1,200 reviewed campaign words | Approved first-hour experiment, legacy curriculum source | Multi-turn listening/production, profile adaptation, modality evidence, native audio and qualified review |
| Activities, focus paths and continuing life | Numerous separate source systems, courtyard production | Connected profession depth, all promised activities, five focus stories, home/collections/seasonal consequences |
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

Continue hardening and completing the owner demo. Wire equivalent reveal/skip/consequence controls into dialogue checks, alphabet/grammar, scholar battles and activities. Integrate the approved opening and connect the courtyard simulation without copying their save records into learning evidence. Complete district reset and supplies. Complete the route/story/curriculum graph and scene studies before adding another gated district.

Language review, learner assessment, configured online services and any paid art/audio remain outstanding release requirements. No purchase, subagent, engine replacement, push or deployment is authorised by this execution prompt.

Local evidence: `demo-evidence.json`, 143 focused tests passing across 14 files, and the production build. The interrupted-download unit exercise rejects incomplete content. All current world asset manifests are empty, so real per-world streaming and a Firefox interrupted-pack journey remain outstanding. The full regression suite, learner playtests, controller/device runs, normal/demo ending and native-language review have not been completed.

Open `~/Desktop/GoGo - Complete Game.command` in Firefox and choose Explore everything. The build stays local on `feat/oasis-visual-direction`; no push or deployment.
