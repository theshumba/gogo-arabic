# From discoveries to eight connected worlds

2 October 2026 · Proposed work, not an implemented feature list

Build the whole game around one chain: **a place has a purpose; people do work there; the player helps through Arabic; the world remembers the result**. The discoveries improve that chain without replacing the approved pixel look or installed engine.

Start with six contrasting visual comparisons, not another bakery-only experiment. Use the existing art and reference library. Then prove motion and a connected playable route before multiplying content. The same definitions should drive stills, gameplay and review records.

## One coherent tool combination

| Responsibility | Keep or adopt | Boundary |
|---|---|---|
| Visual reference | Existing 500-picture library and Stillroom records; Ludomotion and Cyangmou lessons | References explain relationships. They are not output art, training data or owner approval of new GoGo scenes. |
| Native art and animation | Current approved direction, owned scenery, original faceless cast, existing Kenmi animals; Saint11 teaching | Draw at the native scale. Aseprite slices are optional authoring input for shared anchors, not a requirement to purchase before starting. |
| World authoring | Installed Tiled 1.12.0, object templates/classes, plain exported JSON | One editor owns placement. Flatten unsupported template references before the current loader consumes them. |
| Preparation | Small placement/export validator; TilePipe only for missing edge combinations | Reuse existing complete terrain first. Do not introduce LDtk or a second world editor. |
| Ambient effects | Existing loops first; optional Pixel Composer comparison | Export small image sequences. No Pixel Composer graph or second fluid simulation runs inside the game. |
| Movement and rendering | Phaser 3.90 and current grid movement | Add bounded cooperative reservations where crowds need them; no engine or pathfinding-library replacement by default. |
| Daily life | Adapt the current pure courtyard simulation | One world clock and persistent job state. Visible sprites act out that state. |
| Story | Redux facts, eligibility/priority selection, existing InkJS 2.4.0 | Wildermyth informs who can appear; Emily Short informs which eligible line matters most. Ink executes the authored conversation. |
| Learning | Existing vocabulary IDs, reviewed fusha content and ts-fsrs 5.2.3 | Scheduling and evidence of learning have different jobs. Never infer mastery from card existence. |
| Sound | Howler 2.2.4 and individually cleared existing recordings | Position ambience, protect speech audibility, keep music disabled. Recitation is never a reward cue. |
| Continuity | Existing Redux/persistence/save tools, versioned content packs | Saves outlive scenes and downloaded textures. A partial download does not become an available district. |

AI sprite generation, normal maps and automated stroke assessment remain optional later experiments. They have not earned a production dependency. No new database, account system or engine migration follows from the inspected evidence.

## Shared definitions that make the combination work

These are proposed contracts, not existing APIs. Start with a small schema and a few authored examples, then extend only for real scenes. Preserve established `zone`, NPC, item, vocabulary and exit IDs. In player-facing language, a zone is a world; `districtId` and `mapId` distinguish its neighbourhoods and walkable spaces.

| Definition | Minimum information | Why it matters |
|---|---|---|
| Art definition | Asset ID, native dimensions, foot/contact point, ground footprint, visible bounds, named surfaces/grips, foreground parts, animation tags, rights record | One source for grounding, collision, held props, shadow location and drawing order. |
| Placement | Stable instance ID, asset ID, map ID, native position, support instance/socket, interaction/service slots | A bowl cannot silently become floor clutter; the player's standing position belongs to the same object as the click target. |
| Route | Source/target map and entry IDs, travel condition, safe arrival tile, asset-pack version | Doors, edge travel, NPC journeys and return visits use the same topology. |
| Job | Worker ID, inputs, output, station/service slot, stages, duration, route, repeat policy, consequence ID | Supplies and work produce a visible result, with no duplicated output after reload. |
| Story event | Required facts/roles, exclusions, priority, cooldown/once policy, Ink entry, outcome command IDs, fallback | Relevant dialogue appears once and remains possible when an optional NPC is absent. |
| Learning activity | Reviewed word/phrase IDs, audio IDs, supported modalities, prerequisite evidence, prompt, demonstration, help and consequence | An activity can teach and help the world without pretending that assisted success proves recall. |
| Learning evidence | Event ID, content ID, task/context ID, modality, assistance, result, actual playback status, timestamp | Seen, played aloud, practised with help and recalled are distinguishable. FSRS can schedule without becoming the sole trial gate. |
| Content pack | World/district/map IDs, asset/audio/font files, version/hash, required base pack | Downloads are finite, verifiable and separate from saved progress. |

Use native pixel coordinates for art/placement metadata and one explicit conversion into the campaign's current 64px grid. Do not mix a 16px authoring footprint, a 32px inventory icon and an independently scaled actor. Support surfaces have height/position in the drawing, while collision represents what blocks the ground. A canopy can overlap a person without its whole rectangle becoming a wall. Split foreground art when one sprite cannot express correct depth; a single Y-sort value cannot solve every roof or tall shelf.

For carrying, the prop grip follows the actor's named grip for the current direction and frame. Account for trimmed-frame offsets and flips. A prop's ownership changes once, on the action command, while its visible pose changes through the animation. Cancelling or leaving a scene must resolve the item to a defined owner or safe resting place.

For reference retrieval, extend the existing scene tags with a short relationship note: what rests on what, what overlaps, where the open path is, which object gives the place its purpose. Keep source IDs and owner choices. Retrieve a few relevant examples for the place being built; do not force the owner to rate all 500 before work can continue.

## Where state belongs

| Existing location | Role to retain | Necessary connection |
|---|---|---|
| `src/game/living/simulation.js` | Pure, serializable production and time logic | Generalise job stages and district stock without coupling them to live sprites. Save logical locations and journeys across maps. |
| `src/game/living/persistence.js` | Preserves an unreadable original courtyard save | Keep its separate key intact. Add an explicit, versioned import into the campaign when the courtyard is integrated; never silently merge two inventories or overwrite the original. |
| `src/store/slices/worldStateSlice.js`, `src/data/worldStateKeys.js` | Named persistent story facts and counters | Record promise/outcome facts through declared keys. Keep detailed job simulation in a dedicated persisted slice rather than a forest of unrelated flags. |
| Existing inventory, quest and vocabulary slices | Player possessions, quest progress and review cards | A single domain command updates the appropriate reducers together. Use command IDs for replay/reload safety and write a coherent save checkpoint. |
| `src/game/systems/InkDialogueEngine.js` | Authored dialogue and game hooks | Read declared Redux facts at entry, validate explicit outcomes at exit, avoid relying on private `_globalVariables` enumeration. Save conversation continuation only if resuming mid-conversation is part of the promised behaviour. |
| `src/game/systems/NPCManager.js`, `ScheduleEvaluator.js` | Actor presentation and time/story eligibility | Availability is currently not a commute. Add job destinations and short local routes; offscreen actors retain logical journeys without consuming rendering resources. |
| `src/game/living/navigation.js` | Four-direction grid pathfinding | Reuse it behind a movement interface; add station reservations, waiting, swap prevention and finite recovery. Shared movement rules should serve campaign actors too. |
| `src/game/systems/TiledMapLoader.js`, `WorldScene.js` | Load and render authored spaces | Consume resolved placement metadata. Runtime objects are projections of persistent state, not another copy of inventory or learning progress. |
| `src/game/systems/ZoneTransition.js`, `src/data/zoneAssetManifests.js` | Existing travel and asset loading | Prepare assets and validate arrival first, then commit the destination. Failed preparation leaves the player at the previous safe place. Destroy users before releasing their textures. |
| `src/services/fsrs.js`, vocabulary selectors | Review timing | Record assistance and modality separately; change trial readiness checks. New-card retrievability 1.0 must not mean ready. |
| `src/services/saveManager.js`, `src/store/loadSave.js`, `src/store/store.js` | Save envelopes, imports and persisted state | Add migrations in the existing mechanisms. Verify both exported-save versioning and Redux storage migrations; they are not the same version counter. |
| `scripts/generate-precache.mjs` | Offline build inventory | Evolve broad whole-build caching into a base pack plus validated district packs when content size justifies it. Preserve the current usable version during failed downloads. |

The simulation clock uses game time; FSRS uses real review dates. Pause teaching conversations and define background/offline catch-up explicitly. Default to no unattended spoilage or missed mandatory events. Advance offscreen work through bounded logical events rather than running invisible actors every frame. A queue failure produces a wait, retry or authored alternate approach, never a teleport through visible furniture.

On integration, retain already earned pages and access. Legacy learning data remains labelled legacy evidence, with no invented listening or recall history. Offer supportive practice before new trials rather than removing old achievements. Do not dual-write a new campaign state and the old standalone courtyard forever.

## Six contrasting moments

All six are proposed scenes. Their content comes from reviewed GoGo records and owned art. They are not generated output or claims about current playability.

### Busy souk

The player enters along a readable lane, sees a shaded work counter and recognises the next destination beyond it. Goods sit on the counter; reserves sit beside the worker's route. A customer waits at the service side while a carrier uses a passing space. Cloth moves gently, footsteps change by surface and nearby work is audible without covering speech.

The player hears a previously introduced object request, identifies the item and hands it over. Help remains available. The worker consumes stock and changes the display; a later visit acknowledges the delivery. Use Ludomotion for arrival and return, Tiled/Aseprite for support, Silver for the doorway, Crystallize for the request and Ink for the response. Reuse current inventory, vocabulary and NPC systems. Connect item ownership, service reservations and one outcome command before adding crowds.

### Quiet home and school

A compact lived-in room has a clear sleeping/resting area, a useful table, storage and a writing place. A bowl belongs to a surface; a lantern has a bracket. The player can see what can be used without every object flashing. The ambience quietens indoors and a teacher's voice is easy to replay.

A beginner follows a spoken demonstration, carries one object and returns it. Later the same word appears fully vocalised, one complete word at a time, with English help available. Vienna 1480 informs purposeful optional descriptions; projection teaching and placement metadata keep the room coherent. Reuse teacher dialogue and the existing writing canvases. Handwriting feedback remains supportive: the present overlap scores are not stroke-order assessment. No timed calligraphy gate should block the main language objective.

### Irrigated groves

Water visibly travels from a source to branches and beds. A broken or closed sluice explains a dry patch. The farmer walks between tool storage and the working point, while a clear path leads to the waterworks. Moving water and restrained leaves supply motion; sound varies with distance.

The player helps open the correct branch, counts a small reviewed set of harvested items and carries produce to a destination. A repaired path becomes a shorter return route. TilePipe is useful only if existing terrain lacks coherent corners; Tiled owns the final terrain. The current simulation supplies staged work and consumption, with a new water/plot relationship. Show consequences without crop death while the player reads or leaves the game.

### Spring and cave

The visible waterfall and a partially revealed opening invite exploration. Banks meet rock consistently, foreground reeds overlap without blocking the whole route, and the cave entrance returns the player to a recognisable safe place. Water sound changes across the threshold. Reduce flashing and strong screen motion.

The player follows reviewed spatial language to find an object, first with sound and a visual demonstration, later with less assistance. Fishing can be a nearby optional job, with a hold/toggle interaction instead of compulsory rapid tapping. Reuse gathering/interior systems and owned water animations. Connect entrance identity, streaming, audio lifetime and context-specific learning evidence. Lighting remains painted/controlled until a later single-lantern comparison proves additional work is worthwhile.

### Caravan road and coastal port

A distant landmark announces the route. Packing, shelter and water make a road stop useful. At the port, cargo moves between stock, loading positions and a boat; workstations explain the density. Existing Kenmi animals rest and move coherently. Wind, rope, steps and water provide sound without music.

The player carries a message or manifest, learns directions and later delivers it to a person who remembers the promise. A service delay offers an optional local activity, not a real-time lockout. Reuse quests, Ink, schedules and zone exits. A logical journey survives leaving the screen; destination assets must be ready before travel commits. A seasonal gathering can change decoration and requests through saved game progress, with no permanently missable core lesson.

### District trial and master scholar

The district ends at a calm, readable place associated with the work just completed. The scholar responds to the actual local story. The trial asks the same kinds of actions that taught its words: listen and choose, read and locate, or respond with reviewed language. It does not suddenly substitute a difficult writing or microphone test.

Eligibility checks explicit taught/practised/recall evidence for the relevant modality. If something is missing, the scholar offers a supported practice action nearby. At a world master, several district lessons combine into a short journey or conversation. The manuscript page is a persistent accomplishment, awarded once. Reuse vocabulary/quest state and Ink; connect readiness, outcome IDs and save checkpoints. Quran-related material only appears from verified existing sources and a reviewed teaching context, never invented for the trial.

## Carry the design through all eight worlds

Preserve the existing core-world chain and code identifiers while expanding districts inside each world. September's larger world/district ambition supersedes treating July's one-screen layouts as final scope. Existing exit contracts are migration constraints, not a reason to freeze an inadequate room.

| World, existing code ID | Visual and activity identity | Arabic progression and return consequence |
|---|---|---|
| Oasis, `oasis_village` | Home, palms, spring, grove, souk, school and caravan road form the first connected everyday world. Water explains greenery. | Sound and object recognition grow into short requests, counting and directions. Restored water and kept deliveries change earlier visits. |
| Ancient Library, `ancient_library` | Courtyards, reading rooms, manuscript storage and copying workplaces; quiet spaces have different purposes. | Reading grows from known words to reviewed phrases and short passages. Returning reveals a repaired reading room or a properly returned manuscript. |
| Desert Marketplace, `desert_marketplace` | Distinct craft lanes, caravan storage and shaded service courts; each craft shows input, work and output. | Quantities, prices and polite requests build on Oasis vocabulary. A known customer's request becomes more precise, with assistance always available. |
| Farmland, `farmland` | Irrigated plots, groves, storage and animal care form visible supply chains. | Sequencing, quantities and change over time are used in farming tasks. Restored channels and organised stores remain visible. |
| Bedouin Camp, `bedouin_camp` | Shade, textiles, animal pens, water and route preparation explain a mobile settlement. | Hospitality and travel language stay fusha. A delivered message or repaired shelter changes the next gathering; no dialect-learning detour. |
| Mountain Village, `mountain_village` | Terraces, stairs, stone workshops, a spring and a pass create legible elevation and sheltered interiors. | Spatial and comparative language help navigation and practical requests. A repaired crossing improves a return route. |
| Coastal Port, `coastal_port` | Quays, loading yards, boat repair, fish handling and quieter homes make the harbour a working place. | Listening to instructions and interpreting short manifests reuse earlier vocabulary in combinations. The delivered cargo appears at its destination. |
| Royal Palace, `royal_palace` | Public approach, service courts, gardens, study rooms and formal spaces have distinct access and purposes. | Multi-step requests and an integrated scholar encounter combine earlier learning. The final earned page recognises the completed journey without turning it into a new unrelated quiz system. |

These identities are design proposals grounded in the existing world names and plans, not historical-authenticity claims. Architecture and daily-life details need appropriate review. Each world expands through several distinct districts and connected interiors, rather than recolouring one settlement. Use the existing roughly six-district, 30 to 45-space ambition as a planning scale; admit a space only when it offers a destination, action, discovery or useful route.

Collections record encountered objects, places and earned manuscript pages. Optional finds can reveal a small local story or useful shortcut. Rewards remain earned, including chests; no paid chest system. Alternate active work, quiet exploration and reflection. A current destination and a nearby helpful action should be evident through the world and dialogue, without a new generic overlay project.

## Ordered route and acceptance evidence

| Stage | Concrete output and dependency | Measurable correctness | Artistic or learning judgement |
|---|---|---|---|
| 1. Six visible comparisons | Same six moments above, current versus proposed, using owned art. Depends on reference relationships and a small shared placement schema. | Native scale consistent; support IDs resolve; collision/interaction positions derive from placement; all routes reachable; phone/laptop/monitor crops preserved. | Places feel purposeful, proportions convincing, useful objects obvious. Owner verdict required to call the new art approved, but routine correction work need not pause after every scene. |
| 2. Motion in those places | Carry/turn/place, one working station, existing animal movement, water/cloth/smoke and positional ambience. Depends on accepted placement rules. | Grip remains attached every frame; one prop owner; no foot sliding caused by unequal travel/animation timing; mute and speech replay work; loops stop when their users end. | Weight, restraint, readable silhouettes and calm sound. A technically seamless loop may still look wrong. |
| 3. Connected Oasis journey | Home → groves → spring/cave → souk → school → caravan road → master, with authored district trials and return visits. Depends on state, route and learning contracts. | Save/reload at work and travel boundaries; correct return entry; no duplicate items/rewards; help does not count as unaided recall; a failed asset load leaves a safe state. | A new reader understands what to do, sees consequences and can explain useful learned words. The adventure remains interesting between checks. |
| 4. Reliable expansion foundation | Content pack manifest, bounded simulation, migration and recovery, accessible activity equivalents. Depends on the connected journey. | Interrupt downloads; simulate quota denial, unreadable/future saves and tab suspension; old usable state preserved. Repeated travel reaches a stable texture/audio count after warm-up. | Travel is comfortable, controls work one-handed and ordinary devices remain pleasant. Physical phone tests are still required. |
| 5. Eight-world expansion | Extend existing worlds in chain order, with distinct districts/interiors and recurring story consequences. Depends on reusable authoring and verified saves. | Every exit pair, quest reference, vocabulary/audio reference and master reward resolves; migrations preserve earlier progress. | Each world has its own rhythm and landmark language. Revisit earlier scenes during expansion to catch cumulative clutter or repetition. |

For future performance trials, use a named ordinary laptop and a named physical phone. Establish a measured baseline first. Suggested initial targets are 60fps on the laptop and 30fps on the phone at normal play, judged with frame-time distributions as well as visible stutter. These are proposed acceptance targets, not achieved measurements. Asset memory should plateau across repeated travel; a universal fixed megabyte budget cannot be responsibly chosen without the devices and actual pack sizes.

The first concrete trial is **six paired stills plus a shared placement overlay**, beginning with the souk counter and reusing its surface rule in the home and school. Include the grove, spring/cave, road/port and scholar setting in the same batch. Use current assets, current viewport sizes and a fixed scene brief so differences can be judged. This trial is proposed here, not generated during research.

Before implementing later stages, reuse the repo's existing save, offline and Oasis-journey harnesses, plus focused checks for the changed commands. Do not invent a new testing platform. Full game build/tests, physical device trials, paid-tool trials and language-user studies were not run for this research-only task.
