# Pokémon's complete project as a reference for GoGo Arabic

Prepared 3 October 2026. Hypothetical implementation plan, not an import or a game change.

Yes: code, editable artwork, content, tools and build instructions are the kinds of materials a development team uses to build its game. They work together. A complete archive would let us inspect how a finished result was assembled and reproduce its behaviour. It would not remove the design and integration work needed for a different game.

Use **original Nintendo DS Pokémon Diamond** as the main reference for this plan. The version placeholder was unspecified, so this is a working choice, not an owner decision. Black, White, HeartGold and SoulSilver would each need their own asset, behaviour and format audit. Do not mix their measurements into a supposed Diamond specification.

Assume unrestricted access and permission as requested. Keep GoGo's Arabic, characters, story, approved pixel-art identity, ambient sound and existing learning records. The goal is comparable composition, clarity and behaviour. This plan does not replace the approved mockups or the current courtyard work automatically.

## What access would actually give us

Extract three connected reference packages:

1. **Editable content:** world layouts, object placements, collision, events, sprites, scenery, panels and animation tracks.
2. **Behaviour specifications:** movement states, camera behaviour, interaction rules, screen transitions, menu navigation and reward sequences, traced from source and demonstrated in the running game.
3. **Authoring rules:** how artists and designers assemble those pieces, their scale conventions, asset export settings, reusable templates and validation tools.

The original production archive is hypothetical. The technical names below are verified against the public [pret Diamond reconstruction](https://github.com/pret/pokediamond), which is a decompilation project, not Game Freak's original production repository. Original editor filenames, working art formats and exact tuning values remain to be inspected. No claim is made that Game Freak used Figma, Tiled or GoGo's proposed JSON structures.

Diamond's resource manifest includes building-model and terrain archives as well as sprite/UI resources. Treat its scenery as a mixture of models, textures and sprites, not one flat PNG tileset. For GoGo's 2D renderer, translate that composition into layered pixel art. Fixed-view renders can be reference material; any shipping conversion must fit the approved pixel style. Moving-camera perspective and parallax cannot be reproduced exactly by one flat image. See the [Diamond resource manifest](https://github.com/pret/pokediamond/blob/master/filesystem.mk) and [Nitro model format documentation](https://github.com/scurest/apicula).

## Prioritized checklist: what to take and where it goes

P0 establishes the visual and movement foundation. P1 produces a complete short adventure. P2 expands proven patterns.

| Priority | Take from the reference | Implement in GoGo |
|---|---|---|
| P0 | Camera framing, character-to-door scale, path widths and object footprints | A measured scene specification; one native pixel scale and consistent placement metadata. |
| P0 | Connected layouts, entrances, exits and area boundaries | Editable outdoor and interior maps with explicit connections, spawn positions and return points. |
| P0 | Collision, terrain behaviour, height and one-way restrictions | Separate visible artwork from walkability, elevation and directional traversal rules. |
| P0 | Walking, turning, running and blocked movement | One deterministic grid controller; input buffering and animations synchronized with each step. |
| P0 | Ground, buildings, vegetation and foreground overlap | Layered atlases and reusable object definitions with foot anchors, solid bases and canopy overlap. |
| P1 | Menu focus, back behaviour, item lists and dialogue states | Shared React components, consistent controls and Arabic-readable layouts. |
| P1 | Event triggers, conditions, flags and command sequences | Extend the existing dialogue/event systems with commands that wait for actual completion. |
| P1 | NPC movement types and reactions | Bounded wandering, patrols, turning and facing the player; reserve occupied tiles. |
| P1 | Encounter entry, challenge, result and return sequence | Arabic challenges that restore the exact world state and award rewards once. |
| P1 | Milestone prerequisites, rewards and return routes | District trials, master scholars, manuscript pages and useful shortcuts. |
| P2 | Alternate conditions, optional discoveries and repeat visits | New conversations and activities in familiar places, informed by learning progress. |
| P2 | Editors, reusable templates and validation | Repeatable exports and checks for entrances, asset IDs, event references and reachability. |

## Exact content and data to inspect

The paths in this table are Diamond reference paths, not browser formats. NARC is an archive container: its members still need their own readers. Export resolved data with stable names rather than passing console binaries to Phaser.

| Source piece | Reference representation | GoGo output and adaptation |
|---|---|---|
| Area settings and dependencies | `include/map_header.h`: area, matrix, scripts, messages, encounters, events, camera and weather references | `area.json` containing named asset bundles, map connections, ambient sound and encounter profile. |
| Arrangement of terrain chunks | `fielddata/mapmatrix/map_matrix.narc` | `world-layout.json`: cells/chunks, connections and height information, then a 2D authored layout. |
| Terrain, buildings and materials | `fielddata/land_data/land_data_release.narc`, `fielddata/build_model/build_model.narc`, area texture archives | Layered map data, scenery atlases and object templates; inspect the original terrain parser before interpreting collision bytes. |
| Placed events | `fielddata/eventdata/zone_event_release.narc` | Named NPCs, doors/warps, interaction positions, step triggers and hidden objects. Confirm each record layout in the supplied reader. |
| Event programs | `fielddata/script/scr_seq_release.narc` | Readable JSON commands and conditions, mapped to GoGo handlers. Do not run raw script opcodes in the browser. |
| Dialogue | `msgdata/msg.narc` and `msgdata/scenario/scr_msg.narc` | UTF-8 Arabic/English strings, speaker IDs, choices and audio references. Preserve GoGo dialogue content. |
| Items | `itemtool/itemdata/item_data.narc`, `itemtool/itemdata/item_icon.narc` | Item definitions with IDs, category, icon, Arabic name, description and effect; retain GoGo's existing inventory IDs. |
| Encounter selection | `fielddata/encountdata/d_enc_data.narc` | Profiles linking place and conditions to eligible GoGo activities; use learning needs to select content. |
| Screen graphics | `graphic/menu_gra.narc`, `graphic/bag_gra.narc`, `graphic/tmap_gra.narc`, `graphic/winframe.narc` | Reference sheets plus original GoGo panel borders, icons, selection states and screen layouts. |

Archive locations are recorded in the [resource manifest](https://github.com/pret/pokediamond/blob/master/filesystem.mk). Header relationships are explicit in the [map header definition](https://github.com/pret/pokediamond/blob/master/include/map_header.h).

One concrete format example: Diamond's map-matrix reader loads byte-sized width and height, flags indicating optional header and altitude sections, a length-prefixed name, optional 16-bit header IDs and byte altitudes, then 16-bit map-data IDs. This describes its chunk matrix, not a complete painted world or its collision. Adapt the relationships to readable data. See [the matrix reader](https://github.com/pret/pokediamond/blob/master/arm9/src/map_matrix.c).

## Asset types and their conversion

| Extract or measure | Deliver for GoGo |
|---|---|
| Ground texture families and their edge combinations | Ground atlas containing sand, paths, shorelines, corners, inner corners, cliffs and transitions. Preserve a consistent pixel size. |
| Building geometry, textures and placements | GoGo building sprites or layered pieces, each with footprint, door position, foreground roof and support points. |
| Character sprite frames and animation definitions | Faceless GoGo sprites with consistent facing directions, frame durations, feet anchors and action attachment points. Do not assume every animation uses the same frame grid. |
| Trees, bushes, signs and furniture | Object templates with visible base, collision, drawing order and interaction position. A tree canopy can overlap the player while its trunk blocks movement. |
| Water, doors, smoke and environmental effects | Looping atlases with duration, phase and layer metadata. Shared water timing prevents mismatched seams. |
| Panel frames, cursors, tabs and icons | Border pieces or nine-slice panels, semantic colour tokens, focus states and icons matched to their screen purpose. Inventory art stays separate from carried world props. |
| Fonts and text layout rules | Measure hierarchy and spacing; use a proper Arabic font with shaping, diacritics and right-to-left layout. Do not substitute a Latin pixel font for Arabic. |
| Transition effects and sound cues | Short door, selection, discovery and reward responses, adapted to GoGo's no-music rule. |

Nitro 3D resources can include `.nsbmd` models, `.nsbtx` textures, `.nsbca` joint animations and `.nsbtp` pattern animations. Their conversion support varies; export the required frames if an animation cannot transfer intact. These meanings and limits are documented by the [apicula developers](https://github.com/scurest/apicula). With the hypothetical original tools available, prefer their source-asset exports.

For every exported asset record `sourceId`, `outputId`, native dimensions, anchor, animation timing, collision footprint and usage. Keep that conversion manifest separate from customer-facing screens.

## Which places should inspire GoGo

These are proposed references to extract and measure, not claims that their complete original layouts have been inspected here. Twinleaf and Jubilife are described in Pokémon's [official Sinnoh retrospective](https://www.pokemon.com/us/pokemon-news/celebrate-25-years-of-pokemon-with-memorable-moments-from-the-sinnoh-region). Exact dimensions, prop counts and distances must come from the selected game's data.

| GoGo place | Diamond reference to inspect | Concrete adaptation |
|---|---|---|
| Oasis arrival and home | Twinleaf Town and its home interiors | A small readable arrival space: home, mentor, water landmark and one obvious outward path. The whole Oasis remains a larger world of connected districts. |
| Oasis grove routes | Routes 201 and 202 | Study the outbound journey and returns. Author a palm-lined route with clear bends, an optional discovery pocket, a visible learner challenge and a shorter return route. Avoid treating long straight corridors as the defining pattern. |
| Souk | Jubilife City for connections and destinations; shop interiors for interaction | Convert urban connections into three market lanes around a square. Put each trader's stock beside their counter, keep a passing lane clear and give a side alley an optional errand. This is a GoGo souk, not a claim that Jubilife contains one. |
| Coastal port | Canalave City, its waterfront and related interiors | Inspect water crossings and destination placement. Compose GoGo's quay, bridge, warehouse, captain and manuscript archive around a legible harbour journey. |
| Scholar challenge | A Diamond gym's entrance, approach, challenge and exit sequence | A preparation space, short Arabic trial and scholar encounter; the reward changes a route or service in the world. Copy the spatial progression, not its characters or battle content. |

Measure relationships: player height to doorway, road width to building frontage, clear walking space to decoration, how early the next destination becomes visible, and how the return trip differs. Arrange props in purposeful groups. Pots belong to a seller or household; lanterns need visible supports; doors need accessible approaches.

## UI screens and interaction patterns

Diamond's manual documents the field menu, categorized Bag, Pokédex, trainer card, settings and encounter controls. Mirror their organization and consistency, adapting them to a single responsive screen. Do not assume the prompt's “Diamond menu grid” describes its field menu; inspect that exact screen before specifying its geometry. A GoGo quest log is our addition, not an assumed Diamond screen. See [Nintendo's original manual, printed pages 10–19](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/DS_Pokemon_Diamond).

| Screen | Pattern to carry over | GoGo implementation |
|---|---|---|
| Title/continue | A clear primary way back into play | Keep the approved koi opening; make Continue, save choice and a new journey clear. |
| Field/pause menu | Stable option order and predictable confirmation/back | Journal, Bag, World, Journey, Save and Settings. Restore focus to the item that opened a child screen. |
| Dialogue | Bounded text area, explicit advance and choices | Arabic-first bottom panel; optional translation and pronunciation. Advancing reveals the current line before moving on. |
| Bag | Categories, item list and selected-item detail | Food, materials, tools and quest items; selection controls description and available actions. Preserve category and scroll position. |
| Word journal | Browse an index, then inspect an entry | Word, audio, meaning, example and demonstrated recall. Clearly distinguish discovered from learned. |
| World overview | Current location, named destinations and connection clarity | A geographic overview of districts, discovered paths and the next useful destination. |
| Quest log | Apply the same list/detail language | One clear next action, followed by optional tasks; avoid revealing every future activity at once. |
| Encounter | Separate situation, choices, feedback and result | A prompt area and large action area; Arabic answer, listening and typing layouts share a common frame. |
| Scholar record | Milestone collection with inspectable details | Eight manuscript pages, each tied to a completed scholar and what it unlocked. |

Build shared `Panel`, `OptionList`, `ChoiceRow`, `ItemDetail`, `DialoguePanel` and `ResultPanel` concepts within existing components. Proposed token names include `panelPadding`, `rowGap`, `bodyLineHeight`, `focusBorder` and `textMuted`; values come from measurement and Arabic readability trials.

Arabic changes the geometry. Keep enough height for diacritics, isolate Latin names and numbers within mixed text, and use real text layout. Reveal whole shaped words or grapheme-aware text without broken joining. On phones, reflow panels and enlarge touch targets instead of shrinking a DS screenshot. Do not duplicate the two-screen hardware arrangement literally.

## Movement, collision and events

Use the reference controller as a state specification. The public project exposes [player-avatar code](https://github.com/pret/pokediamond/blob/master/arm9/src/player_avatar.c), but exact Diamond walking, turning and animation timings have not been established in this report. Earlier GoGo notes contain Emerald and Switch-remake measurements; those are not verified Diamond values.

| Pattern | GoGo rule |
|---|---|
| Four-direction walking | Commit one grid step at a time; finish at the next cell. Buffer at most the next intended direction. |
| Diagonal input | Select one cardinal direction deterministically. For touch input, use an axis threshold to prevent jitter. No diagonal corner-cutting. |
| Walking/run speed | Measure frames per step in the supplied project. Store milliseconds per tile independently of display scale and frame rate. |
| Turning | Separate facing from moving. Measure the turn delay, then reproduce it without blocking quick interaction. |
| Collision | Check the target cell, elevation, directional restrictions and temporary occupancy before starting. Avoid competing velocity physics and grid movement. |
| Ledges | Author allowed direction, landing cell and jump animation; reserve and validate the landing cell. Provide a readable way back. |
| Doors and transitions | Lock input, complete approach, play transition, load destination, restore position/facing, release input. Cancel safely on load failure. |
| Camera | Measure offset, following and edge clamping. Translate to crisp pixel-aligned 2D framing, without GoGo's current drifting follow if the measured reference does not use it. |
| NPCs | Copy bounded idle/patrol/facing patterns. Full workday schedules are a GoGo extension, not something to assume every Pokémon NPC has. |
| Interaction | Choose the faced adjacent target; turn the NPC toward the player, pause relevant movement and resume afterwards. Keep touch interaction equally predictable. |
| Encounters | Trigger on committed steps or explicit interaction, once per event. Use optional practice areas and visible challengers; mandatory teaching encounters belong at deliberate story moments. |

For initial GoGo tuning only, try 250 ms per walking tile and 125 ms running, then replace or adjust after reference measurement and learner play. These are proposed starting values, not Pokémon measurements. They must not force rushed reading or listening.

The useful encounter sequence is world pause → transition → challenge → result → world restore. Diamond's [encounter code](https://github.com/pret/pokediamond/blob/master/arm9/src/encounter.c) explicitly separates those tasks. Keep the sequence; substitute GoGo's learning and reward rules.

## Browser-side data contract

Keep Tiled-compatible JSON for painted layers and placements, and separate JSON/JS records for dialogue, event programs, items and learning profiles. These are proposed GoGo formats, not Pokémon's original files.

| Output | Required fields |
|---|---|
| World layout | `schemaVersion`, `worldId`, `mapIds`, connections, entry/return positions and required progression flags. |
| Painted map | Dimensions, tilesets, `Ground`, `GroundDetail`, `AbovePlayer` and hidden `Collision` layers; object groups for buildings, NPCs, triggers, doors and spawn points. |
| Object template | Asset key, anchor, footprint, elevation, occlusion parts, interaction cell and optional attachment points. |
| Event | Stable ID, trigger type/area, conditions, command list, re-entry policy, completion flag and reward ID. |
| Dialogue | Stable ID, speaker, Arabic, optional English, audio ID, choices and conditions. |
| Item | Stable ID, category, name/description keys, icon, stack/use rules and effect ID. |
| Encounter profile | Place/topic, eligible skill band, review/new-content policy, repeat cooldown and reward policy. |

Illustrative event JSON, requiring the Step 4 runner extensions:

```json
{
  "id": "oasis.first_delivery",
  "trigger": { "type": "interact", "objectId": "baker" },
  "conditions": [{ "flag": "oasis.delivery_done", "equals": false }],
  "commands": [
    { "type": "facePlayer", "npcId": "baker" },
    { "type": "dialogue", "id": "baker.delivery_intro", "wait": "closed" },
    { "type": "challenge", "profileId": "oasis.food", "resultKey": "deliveryResult" },
    { "type": "rewardOnce", "rewardId": "oasis.first_delivery", "when": "deliveryResult.passed" },
    { "type": "setFlag", "key": "oasis.delivery_done", "value": true, "when": "deliveryResult.passed" }
  ]
}
```

The runner owns input locking and always releases it on completion, cancellation or failure. Reward and completion updates must be saved together so refreshing cannot duplicate payment or remove progress.

## Five implementation steps

### 1. Import or replicate the world and asset pipeline

Start by building the supplied Pokémon project once, recording its revision, and capturing a town, route, shop, port, menu and encounter. Read each source map together with its collision, objects and scripts. Export one small reference area before generalizing an importer.

Create a source-to-GoGo ID manifest and the browser data contract above. Extend `src/game/systems/TiledMapLoader.js`, which already reads Tiled layers, collisions and exits. Use `src/data/oasisComposition.js` and `scripts/build-oasis-map.mjs` as the current placement/build integration points; choose one editable source of truth so generated JSON and hand-edited layout cannot drift apart.

Produce a measured still of the same small GoGo area before changing the playable world. Read the current reference favourites and open correction notes first. Establish one art scale; render footprints and supports from the same placement metadata as the pictures. Preserve the approved Kenmi animal standard.

Acceptance: every referenced asset resolves; doors have reachable approach cells; ground, contact and collision align; the scene communicates where to walk. Automated reachability is evidence of function, not artistic approval.

### 2. Recreate the shared UI patterns

Adapt existing `MainMenu`, `DialogueOverlay`, `InventoryUI`, `WorldMap` and `QuestJournal` components. Trace the active pause-menu route first because the repository has more than one pause-menu implementation. Put spacing, fonts, borders and colours into shared semantic tokens.

Make one complete journey through dialogue → choices → inventory → back to world. Include long Arabic, diacritics, empty/full bags, disabled actions, keyboard focus and narrow screens. React owns the panels, Phaser owns the world, and one input owner decides which receives controls.

Acceptance: nothing moves behind an active modal; closing restores the correct focus; all text fits and remains readable; no input press accidentally selects the next screen's first action.

### 3. Port the movement and interaction behaviour

Adapt `src/game/sprites/Player.js` and `src/game/systems/PlayerController.js`. The inspected campaign controller currently uses free velocity movement and a camera follow factor of `0.09`; replace behaviour deliberately rather than layering a second controller over it. Extend `SceneStackManager.js` for safe return positions and cancellation.

Implement idle, turn, walk, run, blocked, jump, interact and transition states. Measure against the chosen reference, then play the same GoGo corridor, tree, narrow doorway, NPC crossing and ledge in both directions. Check holding two keys, releasing mid-step, resuming after a menu and changing browser tabs.

Acceptance: no overlaps, diagonal shortcuts, half-cell stops, repeated triggers or stuck input locks. Animation feet and carried objects stay attached throughout movement.

### 4. Adapt events, dialogue and rewards

Reuse `DialogueEngine.js`, existing quest/narrative state and stable event constants. Extend `EventScriptRunner.js`: its inspected implementation emits a command and waits only for a timer, so it does not itself know when dialogue or movement has actually finished.

Add completion acknowledgements, conditions, branching, cancellation, single-active-event ownership and persistent one-time rewards. Translate only the Pokémon command patterns needed by the chapter. The [Diamond script-command implementation](https://github.com/pret/pokediamond/blob/master/arm9/src/scrcmd.c) is a reference for flags, messages and scripted actions, not a requirement to recreate every opcode.

Connect the bakery errand to a short route, a trader, a discovery and a district trial. Select already-taught or appropriately introduced Arabic from GoGo's learning records. Record assisted answers separately from unaided recall; seeing a word or receiving a reward does not establish mastery.

Acceptance: dialogue genuinely completes before the next action; rewards survive reload exactly once; unfinished events recover safely; old saves still load. Use a disposable profile and migrate stored data rather than resetting it.

### 5. Tune milestones, pacing and return journeys

Author a dependency graph for each district: introduction → useful activity → practice → trial → reward → new access. Each world ends at its master scholar and manuscript page. Give each milestone a visible consequence, such as a ferry service or a newly opened route, with shorter paths back to familiar places.

First connect a small complete chapter: home/bakery → oasis path → souk errand → district trial → shortcut home. This is a proving chapter within the larger world, not a reduction of the full game. Add the coastal chapter after the foundation works.

Use exploration and conversation between challenges. Revisit weak vocabulary through varied actions, not an identical quiz on every path. Failed trials provide relevant practice and a clear retry without taking away learned progress. Intermediate learners retain their placement and receive suitable language tasks.

Acceptance: a new player can explain their next action, discover an optional reward, complete a trial, return home and resume from a save. Test the first-time path as well as an established save. Judge visual consistency, movement and learning experience separately from mechanical completion.

## Scope and integration boundaries

The campaign systems above were inspected for planning. The newer bakery prototype in `src/game/living/` has its own scene, navigation and persistence; changes to the campaign controller will not automatically change that prototype. Reuse shared placement/behaviour specifications and integrate explicitly, without silently replacing either save format.

Before implementation, consult the installed Phaser and React documentation for the actual APIs used. Use Firefox for browser work under the owner's current instruction, adapting older Chrome-only scripts if needed. This report changes no game code and runs no gameplay tests.

The complete Pokémon archive would make accurate measurement and adaptation much easier. Comparable quality still requires authored scenes, coherent art, careful Arabic layout and repeated play of the complete journey. The first proof is one convincing chapter, followed by the same standards across the remaining worlds.
