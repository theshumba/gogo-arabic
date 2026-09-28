# How Handheld-Quality Top-Down RPG Worlds Are Built

## Executive answer

The strongest way to reproduce a DS-era Pokémon or lived-in Animal Crossing feel in Phaser is to reproduce the underlying production model rather than copy finished maps: logical grid cells, independent collision and behavior metadata, explicit warps and events, deterministic movement, data-driven NPC schedules, layered rendering, and rapid map-editor iteration.

The most valuable technical sources are the Pokémon decompilation projects from [pret](https://github.com/pret), [Porymap](https://github.com/huderlem/porymap), [DSPRE](https://github.com/DS-Pokemon-Rom-Editor/DSPRE), [Pokémon DS Map Studio](https://github.com/Trifindo/Pokemon-DS-Map-Studio), [pmd-sky](https://github.com/pret/pmd-sky), [SkyTemple](https://github.com/SkyTemple), [ac-decomp](https://github.com/ACreTeam/ac-decomp), [zeldaret](https://github.com/zeldaret), and the official [Phaser](https://phaser.io/) and [Tiled](https://www.mapeditor.org/) documentation.

This report excludes ROM/ISO downloads and leaked internal material. Measurements are included only where they can be tied to public code, official hardware specifications, format documentation, or reproducible community research.

# Part A — Master source table

## Decompilations

| Name and link | Games covered | Topics | Type / format | Status | Why it matters |
|---|---|---:|---|---|---|
| [pret](https://github.com/pret) | Pokémon GB, GBC, GBA, DS and spin-offs | 1–11 | Decompilation/disassembly; C and assembly | Major active hub | Canonical source for readable Pokémon engine, map, script, movement and UI code. |
| [pokered](https://github.com/pret/pokered) | Red/Blue | 1, 3–5, 7–11 | Disassembly; assembly | Mature/buildable | Compact implementation of block maps, collision, NPCs, warps and text. |
| [pokecrystal](https://github.com/pret/pokecrystal) | Crystal; many Gold/Silver systems | 1, 3–11 | Disassembly; assembly | Mature/buildable | Excellent for time of day, map events, phone systems and classic overworld logic. |
| [pokeemerald](https://github.com/pret/pokeemerald) | Emerald / Gen III | 1–11 | Matching decompilation; C | Mature/buildable | Best all-round readable reference for maps, metatile behavior, movement, scripts, weather and UI. |
| [pokefirered](https://github.com/pret/pokefirered) | FireRed/LeafGreen | 1–11 | Matching decompilation; C | Mature/buildable | Useful comparison with Emerald and Kanto map composition. |
| [pokediamond](https://github.com/pret/pokediamond) | Diamond/Pearl | 1, 3–9, 11 | DS decompilation; C/assembly | Work in progress | Direct route into DS field-map architecture. |
| [pokeplatinum](https://github.com/pret/pokeplatinum) | Platinum | 1, 3–9, 11 | DS decompilation; C/assembly | Work in progress | Useful for map matrices, field systems, scripts and DS refinements. |
| [pokeheartgold](https://github.com/pret/pokeheartgold) | HeartGold/SoulSilver | 1, 3–11 | DS decompilation; C/assembly | Work in progress | Strong source for matrices, headers, follower permissions and field systems. |
| [pmd-sky](https://github.com/pret/pmd-sky) | Mystery Dungeon: Explorers of Sky | 1, 3, 5–11 | Disassembly/decompilation | Work in progress | Direct source for PMD movement, dungeon generation, scripts and UI. |
| [zeldaret](https://github.com/zeldaret) | Minish Cap, Phantom Hourglass, Spirit Tracks and others | 1–5, 7, 9–11 | Decompilation; C/C++/assembly | Multiple active projects | Broadens the study to action-readable spaces, surfaces and map metadata. |
| [Minish Cap generated docs](https://zeldaret.github.io/tmc/) | The Minish Cap | 1–5, 7, 9–11 | Searchable source docs | Work in progress | Exposes files including `areaMetadata.c`, `caveBorderMapData.c` and surface tables. |
| [ac-decomp](https://github.com/ACreTeam/ac-decomp) | Animal Crossing GameCube | 1, 2, 5–11 | Decompilation; C | Highly complete | Best code-level source for acres, villagers, events, furniture and ambience. |
| [ACNLWA-Decomp](https://github.com/andrigamerita/ACNLWA-Decomp) | New Leaf: Welcome amiibo | 6, 8–11 | Experimental decompilation | Early/partial | Rare public code-oriented New Leaf reverse-engineering effort. |

## Editors and tools

| Name and link | Games covered | Topics | Type / format | Status | Why it matters |
|---|---|---:|---|---|---|
| [Porymap](https://github.com/huderlem/porymap) | Pokémon R/S/E/FRLG decomp projects | 1–4, 6, 7, 9, 11 | Map editor; C++/Qt | Mature | Shows the full production pipeline for maps, collision, events, connections and tilesets. |
| [Porymap manual](https://huderlem.github.io/porymap/manual/introduction.html) | Gen III | 1–4, 6, 7, 9, 11 | Documentation | Maintained | Practical explanation of map authoring and project structure. |
| [DSPRE](https://github.com/DS-Pokemon-Rom-Editor/DSPRE) | D/P/Pt/HGSS | 1, 3–9, 11 | DS editor; C# | Active | Edits 3D maps, collision, permissions, matrices, events, scripts, cameras, textures and headers. |
| [Pokémon DS Map Studio](https://github.com/Trifindo/Pokemon-DS-Map-Studio) | Pokémon Gen IV/V | 1–3, 7, 11 | Map authoring; Java | Niche/usable | Converts approachable tile-like authoring into DS 3D map models. |
| [SwissArmyKnife](https://github.com/PlatinumMaster/SwissArmyKnife) | Black/White and B2/W2 | 1, 3, 4, 6, 9, 11 | Gen V editor; C# | B2/W2 stronger than B/W | Exposes map containers, scripts, zone headers, entities, triggers and warps. |
| [CTRMap-CE](https://github.com/ds-pokemon-hacking/CTRMap-CE) | Black/White/B2/W2 | 1, 3, 4, 6, 9, 11 | Extensible editor; Java | Community project | Strong Gen V route for zones, maps, field objects and scripts. |
| [Frost’s BW2 Editor](https://github.com/FrostFalcon/FrostsBW2Editor) | Black 2/White 2 | 4, 6, 8, 9, 11 | General editor | Specialist | Adds overworld, NPC, script and text inspection/editing. |
| [RanseiLink](https://github.com/Deijin27/RanseiLink) | Pokémon Conquest | 6, 9, 11 | Editor; .NET/Lua | Working niche tool | Best verified public starting point for Conquest data and automation. |
| [WildEdit](https://github.com/Universal-Team/WildEdit) | Animal Crossing: Wild World | 1, 2, 6, 11 | Save editor | Discontinued WIP | Thin but concrete public Wild World structure work. |
| [ACNL Research](https://github.com/Slattz/ACNL_Research) | Animal Crossing: New Leaf | 1, 6, 9, 11 | Reverse-engineering notes | Archived | Documents inner workings derived from code and save-file research. |
| [ACNL REditor](https://github.com/Slattz/ACNL_REditor) | New Leaf | 1, 6, 9, 11 | ROM editor; C++ | Archived WIP | Helps locate patchable data and understand game structure. |
| [Tiled](https://github.com/mapeditor/tiled) | Engine-agnostic | 1–4, 6, 7, 9, 11 | Map editor; C++/Qt, JSON/TMX | Mature | Best practical editor front end for a new Phaser pipeline. |

## Documentation and engines

| Name and link | Games covered | Topics | Type / format | Why it matters |
|---|---|---:|---|---|
| [Data Crystal: Pokémon Gen III](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_3rd_Generation) | R/S/E/FRLG | 1, 3, 7, 11 | Binary-format wiki | Documents layouts, tile/attribute packing and border behavior. |
| [Data Crystal: Pokémon R/B RAM map](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_Red_and_Blue/RAM_map) | Red/Blue | 1, 3, 6, 7, 11 | RAM/data map | Gives map dimensions, block data, collision pointers and sprite scale. |
| [DS Pokémon Hacking docs](https://ds-pokemon-hacking.github.io/docs/) | Gen IV/V | 1, 3, 4, 6, 9, 11 | Community documentation | Specialist guide to DS formats and tools. |
| [ExplorerScript](https://github.com/SkyTemple/ExplorerScript) | Explorers of Sky | 9, 11 | Language/compiler | Readable script pipeline for PMD events and cutscenes. |
| [SkyTemple](https://github.com/SkyTemple) | Pokémon Mystery Dungeon | 1, 3–9, 11 | Tool ecosystem | Central hub for PMD reverse engineering and editing. |
| [Dungeon Mystery](https://epicyoshimaster.github.io/dungeon-mystery/) | Explorers of Sky | 1, 3, 11 | TypeScript recreation | Concrete implementation of PMD dungeon-generation ideas. |
| [Stardew schedule data](https://stardewvalleywiki.com/Modding:Schedule_data) | Stardew Valley | 6, 9, 11 | Data-format docs | Excellent explicit schedule grammar using time, map, coordinates, facing, animation and dialogue. |
| [Phaser cameras](https://docs.phaser.io/phaser/concepts/cameras) | New implementation | 5, 7 | Official docs | Camera bounds, follow lerp, offsets and pixel rounding. |
| [Phaser Tilemap API](https://docs.phaser.io/api-documentation/class/tilemaps-tilemap) | New implementation | 1, 3, 11 | Official docs | Collision by index or imported tile properties. |
| [Phaser](https://github.com/phaserjs/phaser) | New implementation | 1–11 | JavaScript framework | Production web runtime for the proposed architecture. |
| [VGMaps DS atlas](https://vgmaps.com/Atlas/DS/index.htm) | DS games | 1, 2, 7 | Map reference | Useful for layout measurement and route-rhythm study. |
| [The Spriters Resource](https://www.spriters-resource.com/) | Many listed games | 1, 2, 7 | Visual reference | Useful for studying sprite scale and composition without copying assets. |

# Part B — Topic-by-topic guide

## 1. World scale and structure

Start with these Gen III files:

- `data/maps/<MapName>/map.json`
- `data/maps/<MapName>/header.inc`
- `data/maps/<MapName>/events.inc`
- `data/maps/<MapName>/scripts.pory`
- `data/maps/<MapName>/connections.inc`
- `data/layouts/`
- `include/global.fieldmap.h`
- `src/fieldmap.c`
- `src/overworld.c`

For HGSS, inspect `include/map_header.h`, `src/map_header.c`, `src/data/map_headers.h`, and `fielddata/mapmatrix/`. For Gen V, follow matrix, zone and map-container handling in CTRMap-CE, SwissArmyKnife and the DS Pokémon Hacking documentation.

Verified scale anchors:

- Game Boy/GBC resolution: 160×144 pixels.
- At 8×8 hardware tiles, that is 20×18 visible hardware tiles.
- GBA resolution: 240×160 pixels.
- Gen III uses 16×16 logical movement cells built from 8×8 hardware tiles.
- A raw GBA view is therefore 15×10 logical cells before considering scroll margins and UI.
- Nintendo DS screens are 256×192 pixels each.
- At 8×8 hardware tiles, that is 32×24 tiles; at a 16×16 logical scale it is 16×12 cells.

Do not compare towns only by map width and height. Measure:

- Walkable-cell count.
- Critical-path length in player steps.
- Number of path junctions.
- Number of exits and warps.
- Number of optional loops.
- Interactables per 100 walkable cells.
- NPCs per 100 walkable cells.
- Average uninterrupted walk between decisions.

## 2. Layout and placement

Study complete maps in VGMaps and The Spriters Resource, then inspect their underlying data in a decompilation or editor. Record dimensions yourself; do not copy art.

A useful greybox sequence is:

1. Critical path.
2. Entrances and exits.
3. Blockers, gates and elevation changes.
4. Building footprints and door positions.
5. NPC anchors and wander boxes.
6. Optional loops and dead ends.
7. Landmarks and sightlines.
8. Decoration.

A practical settlement template is one primary landmark, one obvious main path, one secondary loop, one future or blocked route, two or three quiet pockets, and entrances that visually align with paths. Treat this as a design synthesis, not a claimed universal Pokémon rule.

Useful density metrics:

- Decorations per 100 visible cells.
- Interactables per 100 walkable cells.
- Buildings per 1,000 cells.
- Average building gap.
- Entrance-to-path distance.
- Number of landmarks visible from each entrance.

## 3. Walkable areas and collision

The central principle is to separate appearance from behavior. A grass-looking tile should not automatically determine whether it blocks movement, causes encounters or plays a rustle.

Recommended behavior record:

```text
CellBehavior
- blocked: boolean
- elevation: integer
- surface: floor | grass | water | sand | ice | bridge | ledge | stairs
- enterDirectionMask: N/E/S/W
- exitDirectionMask: N/E/S/W
- forcedDirection: optional
- encounterTable: optional ID
- footstepSet: optional ID
- transition: optional warp ID
- interaction: optional script ID
```

In Gen III, inspect `src/fieldmap.c`, `include/global.fieldmap.h`, metatile-behavior constants and `src/event_object_movement.c`. In DSPRE, study the separate collision and permission editors. Gen V map containers pair visible map data with permission information. In Phaser, import Tiled properties such as `collides`, `surface`, `elevation`, `ledgeDirection` and `warpId`.

Anti-stuck validation should confirm:

- Every required spawn reaches the main path.
- Every entrance has a valid return tile.
- Every story-state variant preserves required connectivity.
- A destination cell is reserved before a movement tween starts.
- Pushable-object puzzles are resettable or provably solvable.

## 4. Doors and warps

Gen III map events separate object events, warp events, coordinate events and background interactions. DSPRE similarly exposes warps, triggers, NPCs and spawnables as different editor objects.

Recommended contract:

```json
{
  "id": "harbor_mart_in",
  "from": { "map": "harbor", "x": 12, "y": 8, "facing": "north" },
  "to": { "map": "mart_01", "x": 4, "y": 7, "facing": "north" },
  "returnWarp": "harbor_mart_out",
  "transition": "doorFade",
  "condition": "flags.martOpen"
}
```

Separate the visible door, activation cell, destination, facing direction, condition and transition. Decorative buildings simply omit a warp. Locked buildings keep a warp-like interaction but fail the condition and run a message script. Story progression can redirect or enable the same entrance.

## 5. Movement and camera

For Gen III, inspect `src/field_player_avatar.c`, `src/event_object_movement.c` and the movement action function tables. The clean implementation pattern is an authoritative integer grid plus a visual tween between cell centers.

Recommended behavior:

- Store logical position as integer `gridX` and `gridY`.
- Reserve the target cell before starting a step.
- Allow one queued direction, not an unlimited input buffer.
- On a new directional press, turn first; begin moving after a short hold or repeated press.
- Give blocked movement a short bump animation without changing the logical position.
- Keep animation, collision and camera independent from frame rate.
- Use integer camera zoom and `roundPixels` for crisp output.

Prototype values to test—not historical claims:

- Walk step: 12–16 frames at 60 FPS.
- Run step: 6–8 frames.
- Blocked bump: 2–4 frames.
- Turn-only delay: approximately 3–6 frames.
- Camera follow lerp: begin with fully locked movement, then test very mild smoothing only if it does not blur the grid.

## 6. NPCs and life

Gen III object events store a graphic, coordinates, elevation, movement type, movement range, trainer-related fields, a script and an event flag. Stardew schedules encode time, destination map, tile coordinates, facing, animation and dialogue. Animal Crossing adds persistent identity, routines, events and changing town participation.

Recommended NPC record:

```json
{
  "id": "fisher_ina",
  "sprite": "ina",
  "homeMap": "harbor_house",
  "spawn": { "map": "harbor", "x": 18, "y": 11, "facing": "west" },
  "behavior": {
    "type": "wanderBox",
    "radiusX": 3,
    "radiusY": 2,
    "pauseRangeMs": [900, 2600]
  },
  "schedule": "ina_weekday",
  "interactionScript": "npc.ina.default",
  "condition": "!flags.inaMoved"
}
```

Use layers of simple behavior rather than one complicated AI:

- Stable home and work anchors.
- Two to four major schedule stops.
- Day, weather, season and event overrides.
- Small idle animations.
- Location-aware dialogue.
- Occasional absence.
- Persistent relationship and story flags.
- A short memory of the player's latest interaction.

## 7. Visual systems

A useful web translation is:

1. Ground layer.
2. Lower decoration layer.
3. Y-sorted actors and props.
4. Foreground/occluder layer.
5. Hidden collision layer.
6. Hidden elevation layer.
7. Hidden trigger and warp layers.

For a DS-like presentation, test a 256×192 internal canvas. For modern widescreen, test 320×180. Use 16×16 logical cells rendered at 2×, 3× or 4× integer scale, nearest-neighbor sampling, integer camera positions and consistent foot anchors.

Gen IV/V Pokémon tools demonstrate that a grid-like map editor can feed 3D geometry, texture, camera, building, collision and permission data. You can reproduce the visual feel in Phaser either with layered 2D tiles or lightweight 2.5D objects; the data separation matters more than the rendering method.

## 8. Text and interface

The text system should be driven by elapsed time, not by one character per browser frame. Recommended behavior:

- Fixed bottom panel with two or three lines.
- Separate speaker-name area.
- Confirm once to reveal the current page instantly.
- Confirm again to advance.
- Continue marker only when advancement is possible.
- Inline commands for pause, speed, sound, variables, emphasis and portraits.
- Accessibility settings for text speed and instant text.

Prototype values:

- Normal: 25–35 milliseconds per visible character.
- Fast: 12–18 milliseconds.
- Short punctuation pause: 80–140 milliseconds.
- Sentence pause: 160–260 milliseconds.

## 9. Scripting and events

Use a small command interpreter driven by flags and variables. A useful command set is:

```text
say, choice, setFlag, clearFlag, setVar, addVar, if, goto,
lockPlayer, unlockPlayer, face, move, waitMovement, wait,
playSfx, playMusic, fade, warp, giveItem, removeObject,
setTile, setNpcSchedule, cameraPan, cameraShake, end
```

Store pickups and one-time events as stable IDs plus save flags. Do not delete definitions from map files; load them conditionally. Validate missing maps, scripts, labels, objects and return warps before launch.

Keep these event categories distinct:

- On-map-load setup that must finish immediately.
- Autorun cutscenes.
- Interaction scripts.
- Coordinate triggers.
- Background/sign interactions.
- Persistent world-state patches.

## 10. Sound and feel

Bind sound to accepted state transitions:

- Footstep at the committed phase of a step.
- Grass rustle on entering grass.
- Bump sound only when movement is rejected.
- Door sound before or during fade.
- UI sound only when an input is accepted.
- Water ring or sand puff at a precise animation frame.

Use surface-specific footstep sets selected from cell behavior metadata. Add occasional ambient events by map, time and weather. Small synchronized feedback—two-pixel squash, grass movement, water rings, brief camera impulse—usually improves feel more than many unrelated particles.

## 11. Engine architecture

Recommended Phaser structure:

```text
src/
  world/MapLoader.js
  world/CollisionGrid.js
  world/WarpSystem.js
  world/InteractionSystem.js
  actors/GridMover.js
  actors/NpcController.js
  actors/ScheduleSystem.js
  scripts/ScriptRunner.js
  camera/FieldCamera.js
  ui/DialogueBox.js
  save/WorldState.js
assets/
  maps/*.json
  tilesets/*.png
  sprites/*.png
  audio/
data/
  maps.json
  warps.json
  npcs.json
  schedules.json
  scripts.json
  encounters.json
  surfaces.json
schemas/
  *.schema.json
```

Recommended authoring loop:

1. Greybox in Tiled with 16×16 logical cells.
2. Use explicit `Ground`, `Lower`, `Upper`, `Collision`, `Elevation`, `Objects`, `Warps` and `Triggers` layers.
3. Export JSON.
4. Run a validator for schema errors, map references, duplicate IDs, missing scripts, unreachable spawns and unpaired warps.
5. Launch directly into the edited map.
6. Toggle debug overlays for collision, elevation, warps, wander bounds and event IDs.
7. Record playtest routes, pauses, collisions, backtracking and interaction attempts.
8. Revise geometry before producing final art.

# Part C — Numbers sheet

## Verified measurements

| Game/system | Measurement | Value | Unit | Source |
|---|---|---:|---|---|
| Game Boy / Game Boy Color | Screen resolution | 160×144 | pixels | [Nintendo technical data](https://www.nintendo.com/en-gb/Support/Legacy-system/Technical-data-619585.html) |
| Game Boy / Game Boy Color | Visible 8×8 grid | 20×18 | hardware tiles | Derived from the official resolution and 8×8 tile scale. |
| Pokémon Red/Blue | Player graphic footprint | 16×16 | pixels | [Data Crystal R/B RAM map](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_Red_and_Blue/RAM_map) |
| Pokémon Red/Blue | Player footprint | 2×2 | 8px tiles | Data Crystal describes a four-tile sprite. |
| Game Boy Advance | Screen resolution | 240×160 | pixels | [Nintendo GBA hardware page](https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html) |
| Pokémon Gen III | Hardware background tile | 8×8 | pixels | `pokeemerald` technical documentation and source. |
| Pokémon Gen III | Logical overworld cell | 16×16 | pixels | `pokeemerald` map and rendering structure. |
| Pokémon Gen III | Raw logical viewport | 15×10 | 16px cells | Derived from 240×160 and 16×16 logical cells. |
| Gen III documented example | Map dimensions | 24×20 | cells | [Data Crystal Gen III](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_3rd_Generation) |
| Pokémon R/S/E | Border dimensions | 2×2 | cells | Data Crystal format documentation. |
| Nintendo DS | Screen resolution, each display | 256×192 | pixels | Public Nintendo DS hardware documentation. |
| Nintendo DS | Visible 8×8 grid | 32×24 | hardware tiles | Derived from 256×192 and 8×8 tiles. |
| Nintendo DS | Equivalent 16×16 grid | 16×12 | logical cells | Derived viewport; not proof every game uses that grid. |
| Pokémon Emerald scripting | `{PAUSE 60}` | about 1 | second | `pokeemerald` scripting documentation at approximately 60 FPS. |
| Stardew schedule | Common first schedule entry | `610` | 6:10 AM game time | [Custom NPC tutorial](https://stardewmodding.wiki.gg/wiki/Tutorial:_Making_a_Custom_NPC) |

## Prototype measurements

These are starting points for testing, not claims about Nintendo's original values.

| System | Suggested starting value |
|---|---:|
| Logical cell | 16×16 pixels |
| Internal canvas | 256×192 or 320×180 pixels |
| Walk step | 12–16 frames at 60 FPS |
| Run step | 6–8 frames |
| Blocked bump | 2–4 frames |
| Normal text | 25–35 ms per character |
| Fast text | 12–18 ms per character |
| NPC wander pause | 0.9–2.6 seconds |
| Ordinary NPC schedule | 2–4 major stops per day |

# Part D — Hidden gems

1. [Pokeemerald build tools](https://github.com/pret/pokeemerald/tree/master/tools) — shows how authored data is converted for the engine.
2. [Pokeemerald map macros](https://github.com/pret/pokeemerald/blob/master/asm/macros/map.inc) — exact object, warp and connection fields.
3. [Pokeemerald field map code](https://github.com/pret/pokeemerald/blob/master/src/fieldmap.c) — map loading, borders and connected-map behavior.
4. [Pokeemerald player avatar](https://github.com/pret/pokeemerald/blob/master/src/field_player_avatar.c) — player movement state.
5. [Pokeemerald object movement](https://github.com/pret/pokeemerald/blob/master/src/event_object_movement.c) — NPC and atomic movement actions.
6. [Pokeemerald scripting basics](https://github.com/pret/pokeemerald/wiki/The-Basics-of-Scripting) — concrete event command flow.
7. [Pokeemerald menu guide Part 1](https://github.com/pret/pokeemerald/wiki/How-Menus-Work-%E2%80%90-Part-1) — useful explanation of hardware tiles and windows.
8. [Pokeemerald menu guide Part 2](https://github.com/pret/pokeemerald/wiki/How-Menus-Work-%E2%80%90-Part-2) — text-printer timing and UI implementation.
9. [DSPRE script command database](https://github.com/DS-Pokemon-Rom-Editor/scrcmd-database) — command semantics for DS scripts.
10. [Pokémon DS Map Studio](https://github.com/Trifindo/Pokemon-DS-Map-Studio) — grid-like 3D DS map authoring.
11. [SwissArmyKnife](https://github.com/PlatinumMaster/SwissArmyKnife) — lesser-known Gen V editor.
12. [CTRMap-CE](https://github.com/ds-pokemon-hacking/CTRMap-CE) — extensible Gen V map and zone editor.
13. [Frost's BW2 Editor](https://github.com/FrostFalcon/FrostsBW2Editor) — NPC, script and text inspection.
14. [DS Pokémon Hacking map guides](https://ds-pokemon-hacking.github.io/docs/generation-v/guides/getting_started/) — task-to-tool documentation.
15. [RanseiLink](https://github.com/Deijin27/RanseiLink) — Pokémon Conquest data editing and Lua automation.
16. [ExplorerScript](https://github.com/SkyTemple/ExplorerScript) — readable PMD cutscene scripting.
17. [Dungeon Mystery](https://epicyoshimaster.github.io/dungeon-mystery/) — TypeScript dungeon algorithm recreation.
18. [Minish Cap docs](https://zeldaret.github.io/tmc/) — searchable maps, surfaces and area metadata.
19. [ACNL Research](https://github.com/Slattz/ACNL_Research) — archived New Leaf internals research.
20. [ACNLWA-Decomp](https://github.com/andrigamerita/ACNLWA-Decomp) — experimental New Leaf decompilation.
21. [WildEdit](https://github.com/Universal-Team/WildEdit) — discontinued but useful Wild World format lead.
22. [ACSE](https://github.com/Cuyler36/ACSE) — Animal Crossing GameCube save/town editor lineage.
23. [Stardew schedule specification](https://stardewvalleywiki.com/Modding:Schedule_data) — clear schedule grammar.
24. [Stardew custom NPC guide](https://stardewmodding.wiki.gg/wiki/Tutorial:_Making_a_Custom_NPC) — coordinate and schedule workflow.
25. [PokeCommunity tile animation tutorial](https://www.pokecommunity.com/threads/tile-inserting-animating-tutorial.422362/) — practical animation/palette work.
26. [Data Crystal R/B RAM map](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_Red_and_Blue/RAM_map) — compact classic-map structure source.
27. [Phaser modular worlds article](https://phaser.io/news/2018/07/modular-game-worlds-in-phaser-3) — practical Tiled-to-Phaser bridge.
28. [Japanese Pokémon developer-interview index](https://note.com/anacon11/n/nf81add1aa7a1) — archived and poorly indexed first-hand interviews.
29. [CEDEC Pokémon audio report](https://www.4gamer.net/games/256/G025650/20230825014/) — environmental audio and immersion.
30. [VGMaps DS atlas](https://vgmaps.com/Atlas/DS/index.htm) — true-scale visual map comparisons.

# Part E — Gaps

| Game/topic | Current gap | Where to look next |
|---|---|---|
| Town/route size distributions | No normalized cross-game dataset | Parse legal decomp map data; manually trace DS maps; separate inaccessible scenery from walkable area. |
| Walk/run/turn frames | Online claims are fragmented | Instrument decomp movement functions and perform frame-step measurement. |
| Animal Crossing villager AI | GameCube is inspectable; later titles are thinner | Trace `ac-decomp`; inspect public New Leaf research histories and forks. |
| Wild World routines and map generation | Mostly save-editor evidence | Search `おいでよ どうぶつの森 解析`, `ACWW acre format`, and archived DS forums. |
| Black/White decompilation | Editors are stronger than a verified complete decomp | Inspect CTRMap-CE, SwissArmyKnife and Frost’s editor. |
| Pokémon Conquest engine behavior | Editor exists, full engine reconstruction does not appear mature | Inspect RanseiLink data classes/Lua API; search Japanese subtitle plus `解析`. |
| Pokémon Ranger field systems | Public code-level sources remain thin | Search TCRF, Data Crystal, DS modding communities and Japanese reverse-engineering terms. |
| Harvest Moon / Rune Factory internals | Fragmented public documentation | Search `牧場物語 解析` and `ルーンファクトリー 解析`; inspect archived fan-tool forums. |
| Decoration-density rules | Rarely documented by developers | Measure maps using a consistent manual or scripted methodology. |
| DS camera angle per game/map | Tools expose data, but no normalized table | Export and compare camera/header data through DSPRE. |

# Part F — Search trail

## English

```text
GitHub pret pokeemerald map format movement collision
pokeemerald MapHeader MapEvents warp object event
pokeemerald movement action frames walk run
pokeemerald text speed frames per character
Porymap collision metatile behavior manual
DSPRE map collision permissions matrix events scripts
Pokemon DS Map Studio NSBMD tiles map
Pokemon Black White map editor zone entities scripts
CTRMap Gen V map editor source
SwissArmyKnife Black White 2 map script editor
Pokemon Conquest RanseiLink source
Pokemon Mystery Dungeon Explorers of Sky decomp dungeon algorithm
SkyTemple ExplorerScript documentation
Animal Crossing GameCube decomp villager schedule actor
Animal Crossing Wild World save structure acre map editor
Animal Crossing New Leaf reverse engineering villager AI
Stardew Valley NPC schedule data tile coordinates
Minish Cap decomp surface type map data
Phaser Tiled tilemap collision custom properties roundPixels
VGMaps Pokemon Diamond Pearl full maps
GDC top down RPG level design town layout
```

## Japanese

```text
ポケモン マップ デザイン 開発 インタビュー
ポケモン マップ エディタ 開発
ポケモン ダイヤモンド パール マップ 設計
ポケモン ハートゴールド マップ 解析
ポケモンBW マップ 解析 NARC
ポケモン 不思議のダンジョン 解析 マップ
ポケモン＋ノブナガの野望 解析
ポケモンレンジャー 解析
どうぶつの森 住民 AI 行動 解析
おいでよ どうぶつの森 セーブデータ 解析
とびだせ どうぶつの森 内部仕様 解析
牧場物語 NPC スケジュール 解析
ルーンファクトリー マップ 解析
CEDEC レベルデザイン 見下ろし マップ 誘導
```

## Spanish

```text
ingeniería inversa Pokémon mapas colisiones scripts
editor mapas Pokémon Nintendo DS código fuente
diseño niveles RPG vista cenital pueblos rutas
Animal Crossing IA vecinos rutinas análisis
```

## French

```text
rétro-ingénierie Pokémon cartes collisions scripts
éditeur de cartes Pokémon DS code source
level design RPG vue du dessus villes routes
Animal Crossing IA villageois routines analyse
```

## German

```text
Pokémon Reverse Engineering Karten Kollision Skripte
Pokémon DS Karteneditor Quellcode
Top-Down RPG Leveldesign Städte Routen
Animal Crossing Bewohner KI Tagesablauf Analyse
```

## Portuguese

```text
engenharia reversa Pokémon mapas colisão scripts
editor de mapas Pokémon DS código fonte
level design RPG visão de cima cidades rotas
Animal Crossing IA moradores rotina análise
```

## Chinese

```text
宝可梦 地图 逆向 碰撞 脚本
宝可梦 黑白 地图 编辑器 源码
俯视角 RPG 关卡设计 城镇 路线
动物森友会 村民 AI 日程 解析
```

## Korean

```text
포켓몬 맵 역공학 충돌 스크립트
포켓몬 블랙 화이트 맵 에디터 소스
탑다운 RPG 레벨 디자인 마을 루트
동물의 숲 주민 AI 일정 분석
```

# Recommended first vertical slice

Build one village, one route and two interiors before expanding the world. A useful test slice is:

- One 24×20-cell village.
- One route with 60–100 critical-path steps.
- Two interiors.
- Four NPCs.
- One weekday/weekend or weather schedule override.
- One locked or conditional door.
- One short scripted event.
- One grass encounter zone.
- One elevation or one-way ledge mechanic.

These are scope-control recommendations, not measurements of an original game.

Completion criteria:

- The player ends every movement on an integer logical cell.
- Every warp has a validated destination, return path and facing direction.
- Collision, elevation, events and warps can be debug-rendered separately.
- NPC schedules keep characters findable.
- The camera never samples at fractional output pixels.
- Dialogue is skippable, deterministic and script-driven.
- Story state can alter NPCs, access and tiles without duplicating entire maps.
- A non-programmer can edit a map in Tiled and see the result after one export/reload cycle.

The key lesson is that these worlds are data-authored systems rather than paintings. Pokémon editors separate geometry, behavior, events and scripts; Animal Crossing layers persistent actors and time-based routines over spatial chunks; Stardew makes schedules explicit data; Phaser and Tiled can reproduce that separation cleanly.
