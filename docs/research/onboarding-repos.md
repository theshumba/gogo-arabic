# Pokémon-Feeling Onboarding, World Design, and Repository Mega-Report

**Prepared for:** Melusi Ndoro  
**Project context:** Gogo Arabic — a top-down, tile-based, story-led Arabic-learning RPG for the web  
**Primary stack:** React, Phaser, Node.js, MongoDB  
**Research date:** 29 September 2026  
**Format:** One self-contained Markdown file  

> This edition preserves every substantive finding, recommendation, measurement, implementation rule, and source category from the earlier answer, then expands it with a much larger repository atlas, more technical implementation guidance, legal/licensing cautions, and a practical build sequence.

---

## Executive answer

The game should open as a **controlled sequence of small, explorable spaces**, not as an open dashboard. The strongest model is Platinum’s bedroom → home → tiny town → rival → route → starter → battle → home → running shoes → lab structure, while Portal, Celeste, Stardew Valley and Undertale provide better techniques for teaching through action and rewarding curiosity.

For Gogo Arabic, the first 20–30 minutes should begin with almost no interface, provide one immediate physical action, let the player inspect a handful of meaningful objects, introduce one human relationship, lead through a tiny readable settlement, and make the first Arabic-learning interaction part of a concrete story action. The journal, map, lesson index, inventory, streaks, progress statistics and broader navigation should appear only when each has a reason to exist.

The most valuable repository stack is:

1. [`pret/pokeplatinum`](https://github.com/pret/pokeplatinum) for exact DS-era field, camera, map-header, event, text and movement behaviour.[cite:15]
2. [`Annoraaq/grid-engine`](https://github.com/Annoraaq/grid-engine) for production-friendly grid movement in Phaser; its package identifies it as an Apache-2.0 Phaser 3 grid-movement plugin.[cite:440]
3. [`mapeditor/tiled`](https://github.com/mapeditor/tiled) for editable world maps and structured object/property layers.[cite:419]
4. [`rexrainbow/phaser3-rex-notes`](https://github.com/rexrainbow/phaser3-rex-notes) for dialogue UI, virtual joysticks, gestures and many Phaser building blocks.[cite:432][cite:544]
5. [`YarnSpinnerTool/YarnSpinner`](https://github.com/YarnSpinnerTool/YarnSpinner) or [`inkle/ink`](https://github.com/inkle/ink) for data-driven story dialogue rather than hard-coded conversation trees.[cite:435][cite:500]
6. [`ACreTeam/ac-decomp`](https://github.com/ACreTeam/ac-decomp) and Stardew schedule tools for studying lived-in character routines.[cite:62][cite:408]
7. [`Tuxemon/Tuxemon`](https://github.com/Tuxemon/Tuxemon) as a complete, open monster-RPG reference with JSON data, Tiled maps, scripting, dialogue and localization.[cite:425]

---

# Part A — Master source and repository atlas

## How to read this atlas

The repositories fall into four legal/usefulness classes:

- **Directly reusable dependency:** A clearly licensed library or tool that can be installed or integrated into Gogo Arabic.
- **Architecture reference:** Valuable source to study, but not necessarily appropriate to copy.
- **Editor or pipeline tool:** Used to inspect or author maps, scripts, data or assets.
- **Copyright-sensitive research source:** Decompiled or fan-game code may require an original game dump and may have no conventional open-source licence. Treat these as behavioural references unless a licence expressly permits reuse.

A missing SPDX licence is not permission. Several reverse-engineering repositories intentionally provide source reconstruction without granting ordinary reuse rights. Keep Pokémon names, characters, art, maps, music, dialogue and proprietary assets out of a commercial original game.

## Highest-priority repositories

| Repository | Category | What it contains | Best use for Gogo Arabic | Reuse posture |
|---|---|---|---|---|
| [pret/pokeplatinum](https://github.com/pret/pokeplatinum) | DS decompilation | Platinum C/assembly, map headers, events, scripts, cameras, text and field systems | Exact behavioural study of the DS feel | Reference only unless licence permits; original dump needed to build.[cite:15] |
| [pret/pokeheartgold](https://github.com/pret/pokeheartgold) | DS decompilation | HeartGold/SoulSilver source reconstruction | Followers, opening errand, Johto field systems and menu flow | Reference/copyright-sensitive.[cite:11] |
| [pret/pokediamond](https://github.com/pret/pokediamond) | DS decompilation | Diamond/Pearl source reconstruction | Compare earlier Sinnoh implementation with Platinum | Reference/copyright-sensitive.[cite:384] |
| [Annoraaq/grid-engine](https://github.com/Annoraaq/grid-engine) | Phaser plugin | Grid movement, characters and board movement | Core movement engine | Apache-2.0 shown in package metadata.[cite:440] |
| [mapeditor/tiled](https://github.com/mapeditor/tiled) | Editor | Flexible tile-map editor | Main authoring environment for maps, warps, triggers and interactables | Direct tool use.[cite:419] |
| [rexrainbow/phaser3-rex-notes](https://github.com/rexrainbow/phaser3-rex-notes) | Phaser plugin collection | UI, text boxes, input, gestures, FSMs and effects | Dialogue box, choices, touch controls and utility systems | Verify each plugin/package licence before shipping.[cite:432][cite:443] |
| [YarnSpinnerTool/YarnSpinner](https://github.com/YarnSpinnerTool/YarnSpinner) | Narrative system | Dialogue compiler and engine-independent narrative concepts | Branching conversations, conditions and commands | Strong architecture candidate.[cite:435] |
| [inkle/ink](https://github.com/inkle/ink) | Narrative language | Branching and recombining interactive narrative | Story-heavy quests and reactive dialogue | Strong architecture candidate.[cite:500][cite:514] |
| [Tuxemon/Tuxemon](https://github.com/Tuxemon/Tuxemon) | Open monster RPG | JSON game data, Tiled maps, scripts, dialogue and localization | Whole-game architecture reference | Check current repository licence and asset licences.[cite:425] |
| [ACreTeam/ac-decomp](https://github.com/ACreTeam/ac-decomp) | GameCube decompilation | Animal Crossing actor, world and event systems | Study persistent town life and actors | Reference/copyright-sensitive; game assets excluded.[cite:62] |
| [huderlem/porymap](https://github.com/huderlem/porymap) | Map editor | Gen III map editing | Study a mature map-authoring UX | Tool/reference.[cite:486] |
| [huderlem/poryscript](https://github.com/huderlem/poryscript) | Script compiler | High-level language compiling to Pokémon event scripts | Design inspiration for readable event scripting | Tool/reference; verify licence.[cite:487][cite:490] |

## Nintendo DS Pokémon source

The pret organisation maintains public reverse-engineering projects for Diamond/Pearl, Platinum, HeartGold/SoulSilver and Mystery Dungeon: Explorers of Sky, alongside older Pokémon projects and DS tooling.[cite:12][cite:2]

| Repository | Status/type | Why it matters |
|---|---|---|
| [pret/pokeplatinum](https://github.com/pret/pokeplatinum) | WIP Platinum decompilation that builds a US ROM from a legally obtained matching dump | Best single source for the requested Sinnoh movement, camera, map, text, event and opening research.[cite:15] |
| [pret/pokediamond](https://github.com/pret/pokediamond) | WIP Diamond/Pearl decompilation | Lets you compare the original Sinnoh engine and data arrangement with Platinum.[cite:384] |
| [pret/pokeheartgold](https://github.com/pret/pokeheartgold) | WIP HGSS reconstruction | Useful for follower logic, New Bark/Route 29 onboarding and Johto world behaviour.[cite:11] |
| [pret/pmd-sky](https://github.com/pret/pmd-sky) | WIP Explorers of Sky disassembly/decompilation | Different Pokémon exploration model: dungeon generation, partner dialogue, mission flow and compact story onboarding.[cite:458] |
| [pret/ds_disassembly_tools](https://github.com/pret/ds_disassembly_tools) | DS reverse-engineering helper scripts | Useful for understanding how DS binaries and overlays are organised; not a game engine.[cite:461] |
| [pokemodding/pokeblack](https://github.com/pokemodding/pokeblack) | English Pokémon Black decompilation project | Potential source for Generation V field/camera investigation; verify current completeness before relying on it.[cite:477] |
| [pret/pret.github.io](https://github.com/pret/pret.github.io) | pret project index | Canonical jumping-off point for the wider decompilation ecosystem.[cite:12] |

### Exact Platinum files to inspect

| System | File or directory | What to extract |
|---|---|---|
| Camera presets | [`src/overlay005/field_camera.c`](https://github.com/pret/pokeplatinum/blob/main/src/overlay005/field_camera.c) | Exterior perspective, interior orthographic and special-area camera constants |
| Player movement | [`src/player_move.c`](https://github.com/pret/pokeplatinum/blob/main/src/player_move.c) | Input decisions, running checks, terrain handling and collisions |
| Movement durations | [`src/unk_020655F4.c`](https://github.com/pret/pokeplatinum/blob/main/src/unk_020655F4.c) | Per-step update counts for walking, running and scripted movement |
| Map rules | [`include/data/map_headers.h`](https://github.com/pret/pokeplatinum/blob/main/include/data/map_headers.h) | Camera type, music, map matrix, encounters, running/bike/fly permissions and labels |
| Dialogue window | [`src/field_message.c`](https://github.com/pret/pokeplatinum/blob/main/src/field_message.c) | Message-window dimensions and position |
| Text speed | [`src/game_options.c`](https://github.com/pret/pokeplatinum/blob/main/src/game_options.c) | Slow/normal/fast option mapping |
| Font metrics | [`src/font.c`](https://github.com/pret/pokeplatinum/blob/main/src/font.c) | Glyph dimensions and spacing |
| Bedroom events | [`res/field/events/events_twinleaf_town_player_house_2f.json`](https://github.com/pret/pokeplatinum/blob/main/res/field/events/events_twinleaf_town_player_house_2f.json) | Interactables, rival event, exit and coordinate triggers |
| Home ground floor | [`res/field/events/events_twinleaf_town_player_house_1f.json`](https://github.com/pret/pokeplatinum/blob/main/res/field/events/events_twinleaf_town_player_house_1f.json) | NPCs, triggers, background interactions and warps |
| Twinleaf exterior | [`res/field/events/events_twinleaf_town.json`](https://github.com/pret/pokeplatinum/blob/main/res/field/events/events_twinleaf_town.json) | Object density, entrances, signs and progression triggers |
| Route 201 | [`res/field/events/events_route_201.json`](https://github.com/pret/pokeplatinum/blob/main/res/field/events/events_route_201.json) | First-route object/event structure |
| Map matrices | [`res/field/matrices`](https://github.com/pret/pokeplatinum/tree/main/res/field/matrices) | Region assembly, map-header grids and block composition |
| Field scripts | [`res/field/scripts`](https://github.com/pret/pokeplatinum/tree/main/res/field/scripts) | Story flags, dialogue calls, movement commands and gating |

The pokediamond contribution documentation is also useful for understanding DS layout: separate ARM7/ARM9 binaries, overlays and filesystem assets, with assembly gradually replaced by matching C/C++.[cite:466]

## DS map and ROM research tools

| Repository | Games | Capabilities | Why useful |
|---|---|---|---|
| [DS-Pokemon-Rom-Editor/DSPRE](https://github.com/DS-Pokemon-Rom-Editor/DSPRE) | Gen IV | Maps, scripts, events, Pokémon data, trainers, collisions, permissions and buildings | The most directly useful GUI for inspecting how Gen IV spaces are assembled.[cite:152] |
| [Trifindo/Pokemon-DS-Map-Studio](https://github.com/Trifindo/Pokemon-DS-Map-Studio) | Gen IV and V | Tilemap-like authoring converted into DS 3D map models | Excellent reference for a user-friendly hybrid 2D/3D map workflow.[cite:388] |
| [ds-pokemon-hacking/CTRMap-CE](https://github.com/ds-pokemon-hacking/CTRMap-CE) | Gen V | Extensible Black/White/B2W2 editor core | Gen V level and format investigation; extensions provide much functionality.[cite:382] |
| [ds-pokemon-hacking/CTRMapV](https://github.com/ds-pokemon-hacking/CTRMapV) | Gen V | CTRMap Generation V plug-in | Use with CTRMap-CE for world editing research.[cite:469] |
| [PlatinumMaster/SwissArmyKnife](https://github.com/PlatinumMaster/SwissArmyKnife) | Gen V | Map containers, text, scripts, headers, entities and encounters | Strong all-round Gen V data inspection tool; BW2 support is fuller than BW.[cite:467] |
| [FrostFalcon/FrostsGen5Editor](https://github.com/FrostFalcon/FrostsGen5Editor) | Gen V | Stats, moves, trainers, encounters, overworld objects/NPCs and more | Broad and comparatively modern Gen V editing interface.[cite:468] |
| [ds-pokemon-hacking/PokeScript](https://github.com/ds-pokemon-hacking/PokeScript) | Gen V-oriented | High-level scripting language | Inspiration for readable designer-authored events.[cite:469] |
| [ds-pokemon-hacking/PMC](https://github.com/ds-pokemon-hacking/PMC) | B2W2 | Code-injection system | Advanced research into extending DS game code, not needed for normal Phaser work.[cite:469] |
| [ds-pokemon-hacking/swan](https://github.com/ds-pokemon-hacking/swan) | White 2 | C/C++ include headers | Format and code-injection research.[cite:469] |
| [IAL32/PokemonNDSTools](https://github.com/IAL32/PokemonNDSTools) | Gen IV/V | Versionable extraction/editing experiment | Interesting model for collaborative, source-controlled ROM-data workflows.[cite:476] |
| [javierhimura/ANDT](https://github.com/javierhimura/ANDT) | Gen IV–VI | Older specialised data editors | Archived/deprecated, but useful for format archaeology.[cite:475] |
| [ds-pokemon-hacking guides](https://ds-pokemon-hacking.github.io/) | Gen V | Tutorials and tool guidance | Provides a legal workflow based on dumping an owned cartridge rather than downloading ROMs.[cite:480][cite:481] |

## Generation III source ecosystem

Although the target feeling is DS-era, Generation III has the most mature editable Pokémon decompilation ecosystem. It is often easier to understand and adapt conceptually than the DS projects.

| Repository | Purpose | Best lesson |
|---|---|---|
| [pret/pokeemerald](https://github.com/pret/pokeemerald) | Emerald decompilation | Readable field, event, battle and data architecture |
| [pret/pokefirered](https://github.com/pret/pokefirered) | FireRed/LeafGreen decompilation | Alternative region structure and tutorial flow |
| [pret/pokeruby](https://github.com/pret/pokeruby) | Ruby/Sapphire decompilation | Earlier code organisation and region logic |
| [rh-hideout/pokeemerald-expansion](https://github.com/rh-hideout/pokeemerald-expansion) | Feature-rich hack base | Mature community architecture and modern battle/content expansion; its install guide recommends Porymap, Porytiles and Poryscript.[cite:445] |
| [huderlem/porymap](https://github.com/huderlem/porymap) | Map editor | Map connections, events, layouts, tilesets and visual authoring.[cite:486] |
| [grunt-lucas/porytiles](https://github.com/grunt-lucas/porytiles) | Tileset compiler | Build Porymap-ready assets from RGBA or indexed inputs.[cite:387] |
| [huderlem/poryscript](https://github.com/huderlem/poryscript) | Event-script language | Higher-level scripts compile to Gen III event commands.[cite:487] |
| [huderlem/poryscript-pls](https://github.com/huderlem/poryscript-pls) | Language server | IDE tooling model for a custom event language.[cite:493] |
| [TeamAquasHideout/Team-Aquas-Asset-Repo](https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo) | Community asset collection | Useful for studying how asset contribution and attribution can be organised; do not assume every asset has one uniform licence.[cite:522] |

## Pokémon and monster-RPG references

| Repository | Technology | Useful systems | Recommendation |
|---|---|---|---|
| [Tuxemon/Tuxemon](https://github.com/Tuxemon/Tuxemon) | Python | JSON data, Tiled maps, scripts, dialogue, interactions and localization | **Study deeply.** Closest clean whole-game reference.[cite:425] |
| [SheerSt/pokewilds](https://github.com/SheerSt/pokewilds) | Java/libGDX | Procedural worlds, biomes and native desktop builds | Study exploration scale and procedural encounter distribution.[cite:381] |
| [Maruno17/pokemon-essentials](https://github.com/Maruno17/pokemon-essentials) | RPG Maker XP/Ruby | Large fan-game battle/world ecosystem | Useful architecture reference but requires the separate Essentials project and carries Pokémon IP concerns.[cite:391] |
| [pokemon-essentials/pokemon-essentials](https://github.com/pokemon-essentials/pokemon-essentials) | RPG Maker MV | WIP Pokémon-style framework | Alternative implementation; repository states MIT for its code, but external assets are separate.[cite:390] |
| [pokemon-essentials/PokemonGodotEssentials](https://github.com/pokemon-essentials/PokemonGodotEssentials) | Godot | Pokémon-like game experiment | Lower-priority architecture reference.[cite:402] |
| [minenice55/Snowdon-Engine](https://github.com/minenice55/Snowdon-Engine) | Godot | Pokémon-style RPG framework | Small reference; verify activity and licence before use.[cite:400] |
| [xeuorux/Pokemon-Tectonic](https://github.com/xeuorux/Pokemon-Tectonic) | Pokémon Essentials | Open-source fangame code and battle/QoL ideas | Study usability and battle-system changes, not copyrighted content.[cite:397] |
| [smogon/pokemon-showdown](https://github.com/smogon/pokemon-showdown) | TypeScript/JavaScript | Battle simulator, data library, server and CLI | Best battle-logic reference if Gogo Arabic ever adds tactical creature combat; server code is MIT.[cite:446] |
| [PokeAPI/pokeapi](https://github.com/PokeAPI/pokeapi) | Python/API | Structured Pokémon game data | Data/API architecture reference; not needed for an original non-Pokémon game.[cite:516] |
| [PokeAPI/api-data](https://github.com/PokeAPI/api-data) | JSON | Static API data and schema | Example of versioned game data distribution.[cite:527] |
| [PokeAPI/sprites](https://github.com/PokeAPI/sprites) | Asset repository | Pokémon sprites | Research/prototyping only; copyrighted Pokémon imagery is unsuitable for the shipped original game.[cite:515] |

## Phaser foundations

| Repository | Function | Why it matters |
|---|---|---|
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | Main web game framework | The project’s rendering, scene, camera, animation, input and audio foundation.[cite:401] |
| [phaserjs/examples](https://github.com/phaserjs/examples) | Official examples | Search for tilemaps, cameras, text, input, animation and scaling patterns |
| [phaserjs/template-vite](https://github.com/phaserjs/template-vite) | Vite starter | Cleaner current starting point than old Webpack templates |
| [Annoraaq/grid-engine](https://github.com/Annoraaq/grid-engine) | Grid movement | Character movement, occupancy and route logic; strongest direct fit.[cite:440] |
| [rexrainbow/phaser3-rex-notes](https://github.com/rexrainbow/phaser3-rex-notes) | Plugin and technique library | Dialogue box, choices, gestures, joystick, FSM, layout, typing and many utilities.[cite:432][cite:443] |
| [mapeditor/tiled](https://github.com/mapeditor/tiled) | Map editor | Author collision, regions, warps, NPC spawn points, triggers and metadata.[cite:419] |
| [prettymuchbryce/easystarjs](https://github.com/prettymuchbryce/easystarjs) | Asynchronous A* | Simple tile-grid pathfinding with acceptable-tile definitions.[cite:417] |
| [qiao/PathFinding.js](https://github.com/qiao/PathFinding.js) | Grid pathfinding algorithms | Broader selection of A*, Dijkstra and other algorithms; MIT shown in package metadata.[cite:485][cite:494] |
| [sporadic-labs/phaser-navmesh](https://github.com/sporadic-labs/phaser-navmesh) | Navmesh pathfinding | Useful for non-grid characters; probably unnecessary for strict Pokémon-style movement.[cite:430] |
| [goldfire/howler.js](https://github.com/goldfire/howler.js) | Web audio | Robust sound/music layer if Phaser audio is insufficient |
| [i18next/i18next](https://github.com/i18next/i18next) | JavaScript localization | Plurals, context, variables, nesting and extensible loading.[cite:504] |
| [i18next/react-i18next](https://github.com/i18next/react-i18next) | React binding | Use for the React shell, menus and non-Phaser learning UI.[cite:508] |
| [i18next/i18next-cli](https://github.com/i18next/i18next-cli) | Localization CLI | Extract, validate and maintain translation keys.[cite:511] |

## Phaser RPG templates

These should be treated as **reference implementations**, not automatically adopted wholesale. Several are old or small.

| Repository | Included ideas | Assessment |
|---|---|---|
| [danielart/phaser-rpg-template](https://github.com/danielart/phaser-rpg-template) | Tiled layers, NPCs, doors, GridEngine, music and interactions | Very relevant integration reference; update dependencies before copying.[cite:421] |
| [gecko0307/phaser-rpg](https://github.com/gecko0307/phaser-rpg) | Point-and-click grid movement, Tiled maps, GUI and unfinished dialogue | Good small code-reading example.[cite:423] |
| [jgordon510/16px-rpg-engine](https://github.com/jgordon510/16px-rpg-engine) | Custom editor, 16px tiles, JSON dialogue, quests, events and shop concepts | Old, but directly relevant to data-driven interactions.[cite:398] |
| [devshareacademy/monster-tamer](https://github.com/devshareacademy/monster-tamer) | Phaser 3 Pokémon-like tutorial code | Useful for learning scene and battle basics; do not treat tutorial architecture as production-ready.[cite:403] |
| [pierpo/phaser3-simple-rpg](https://github.com/pierpo/phaser3-simple-rpg) | Small TypeScript RPG exercise | Useful as a compact example, low priority.[cite:426] |
| [Techbot/JiGS-RPG-engine](https://github.com/Techbot/JiGS-RPG-engine) | Phaser front end, Node/PHP/Drupal, maps, portals and dialogue | Interesting online-world architecture, but too different and heavy for the core client.[cite:428] |
| [jojoee/phaser-examples](https://github.com/jojoee/phaser-examples) | A* pathfinding and miscellaneous examples | Good discovery index, not a unified engine.[cite:422] |

## Dialogue and narrative repositories

| Repository | Best use | Notes |
|---|---|---|
| [YarnSpinnerTool/YarnSpinner](https://github.com/YarnSpinnerTool/YarnSpinner) | Character dialogue with lines, player choices and commands | Strong writer-friendly model; use an appropriate JavaScript runtime/integration.[cite:435] |
| [YarnSpinnerTool/YarnEditor](https://github.com/YarnSpinnerTool/YarnEditor) | Visual/web dialogue authoring | Includes links to JavaScript Yarn runtimes such as BondageJS.[cite:434] |
| [YarnSpinnerTool/YSDocs](https://github.com/YarnSpinnerTool/YSDocs) | Syntax and workflow docs | Plain-text nodes, lines, options and jumps are easy to source-control.[cite:442] |
| [inkle/ink](https://github.com/inkle/ink) | Complex branching and recombining narrative | Excellent for story-heavy quests.[cite:500][cite:514] |
| [inkle/inky](https://github.com/inkle/inky) | Ink editor and live testing | Lets writers play and debug while writing.[cite:505] |
| [inkle/inkjs](https://github.com/inkle/inkjs) | JavaScript Ink runtime | Natural bridge into Phaser/React; verify current upstream details.[cite:501] |
| [inkle/ink-library](https://github.com/inkle/ink-library) | Samples and tools | Useful patterns and example stories.[cite:506] |
| [Twine/Twee ecosystem](https://github.com/tmedwards/tweego) | Lightweight branching prototypes | Useful for rapid narrative prototyping, less integrated than Ink/Yarn |

### Recommendation for Gogo Arabic

Use a **thin dialogue adapter** so the game does not depend directly on any one narrative language:

```ts
export interface DialogueRuntime {
  start(nodeId: string, context: DialogueContext): Promise<void>;
  next(): DialogueEvent;
  choose(optionId: string): void;
  setVariable(key: string, value: unknown): void;
  snapshot(): unknown;
  restore(snapshot: unknown): void;
}
```

The Phaser scene should only understand events such as `line`, `choice`, `command`, `lesson`, `wait`, `portrait`, `camera`, `flag` and `end`. This makes it possible to begin with JSON and migrate to Ink or Yarn later.

## Village-life repositories

| Repository | What to inspect | Relevance |
|---|---|---|
| [ACreTeam/ac-decomp](https://github.com/ACreTeam/ac-decomp) | Actor systems, town persistence, events and daily behaviour | Deepest technical Animal Crossing source lead; assets are intentionally excluded.[cite:62] |
| [flyngmt/ACGC-PC-Port](https://github.com/flyngmt/ACGC-PC-Port) | Native PC adaptation built on ac-decomp | Easier runtime experimentation after supplying a legal disc image.[cite:75] |
| [imcynic/ACGC-Deluxe-PC-Port](https://github.com/imcynic/ACGC-Deluxe-PC-Port) | Alternate PC-port work | Secondary technical lead.[cite:407] |
| [BinaryLip/ScheduleViewer](https://github.com/BinaryLip/ScheduleViewer) | Previous/current/next NPC schedule entries, tile, direction and animation | Excellent UI/data reference for schedule debugging.[cite:408] |
| [djtanner/stardew-schedules](https://github.com/djtanner/stardew-schedules) | React schedule lookup | Relevant because Gogo Arabic already uses React.[cite:410] |
| [cookandy/stardew-mods](https://github.com/cookandy/stardew-mods) | Custom NPC spawning, pathing and schedules | Practical edge cases for modded locations.[cite:413] |
| [atravita-mods/Ginger-Island-Mainland-Adjustments](https://github.com/atravita-mods/Ginger-Island-Mainland-Adjustments) | Schedule injection and route debugging | Useful for understanding real schedule failure modes.[cite:416] |

## Art and asset pipeline repositories

| Repository | Purpose | Usefulness |
|---|---|---|
| [aseprite/aseprite](https://github.com/aseprite/aseprite) | Pixel-art editor source | Industry-standard workflow reference; review its EULA/source licence carefully |
| [LibreSprite/LibreSprite](https://github.com/LibreSprite/LibreSprite) | Open pixel-art editor | Free/open alternative |
| [Orama-Interactive/Pixelorama](https://github.com/Orama-Interactive/Pixelorama) | Godot-based pixel editor | Open-source pixel-art creation and animation |
| [OpenGameArt/LiberatedPixelCup](https://github.com/OpenGameArt/LiberatedPixelCup) | Compatible tiles/sprites | Original repository says assets are dual CC-BY-SA-3.0/GPL-3.0.[cite:530] |
| [LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator](https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator) | Layered character generation | Broad character combinations, but every generated result requires correct per-asset attribution/licence compliance.[cite:531] |
| [ElizaWy/LPC](https://github.com/ElizaWy/LPC) | Curated LPC revision | Fantasy/modern asset source with stated CC attribution licensing.[cite:532] |
| [tylerlong/liberated-pixel-cup](https://github.com/tylerlong/liberated-pixel-cup) | Programmatic character generation | Interesting asset-generation pipeline for Node.[cite:533] |
| [Solarus-Games/solarus](https://github.com/Solarus-Games/solarus) | 2D action-RPG engine | Study map, entity and quest architecture |

Do not use Pokémon sprite repositories as shipped art. PokeAPI’s sprite repository is convenient for prototyping and research, but the depicted characters remain Pokémon intellectual property.[cite:515]

## Touch and input repositories

| Repository | Function | Recommendation |
|---|---|---|
| [rexrainbow/phaser3-rex-notes virtual joystick](https://rexrainbow.github.io/phaser3-rex-notes/docs/site/virtualjoystick/) | Cursor-key simulation from touch | Best first joystick prototype.[cite:544] |
| [florianvazelle/phaser3-vjoy-plugin](https://github.com/florianvazelle/phaser3-vjoy-plugin) | Phaser 3 virtual joystick | Older but usable reference with npm package and demo.[cite:546] |
| [Acquati/touchscreen-joystick-for-phaser-3](https://github.com/Acquati/touchscreen-joystick-for-phaser-3) | Rex-based mobile controller example | Useful integration example.[cite:552] |
| [InformalPenguins/phaser-vjoy-plugin](https://github.com/InformalPenguins/phaser-vjoy-plugin) | Dynamic joystick appearing at touch origin | Good idea for an optional invisible joystick, but it targets older Phaser.[cite:553] |
| [ShawnHymel/phaser-plugin-virtual-gamepad](https://github.com/ShawnHymel/phaser-plugin-virtual-gamepad) | Joystick/button overlay | Phaser 2 only; reference rather than direct dependency.[cite:548] |

## Repositories that are useful but not foundations

- [`PokeAPI/pokeapi`](https://github.com/PokeAPI/pokeapi): use its clean data concepts, not Pokémon data in the original game.[cite:516]
- [`PokeAPI/sprites`](https://github.com/PokeAPI/sprites): prototype/reference only.[cite:515]
- [`Pokemon-Essentials`](https://github.com/Maruno17/pokemon-essentials): enormous community knowledge base, but it does not fit the React/Phaser architecture directly.[cite:391]
- [`pokewilds`](https://github.com/SheerSt/pokewilds): excellent procedural-world reference, but a different technology and pacing model.[cite:381]
- [`phaser-navmesh`](https://github.com/sporadic-labs/phaser-navmesh): impressive free-movement pathfinding, but unnecessary complexity for strict four-direction tile movement.[cite:430]
- Gen IV/V ROM editors: valuable for measurement and inspection, not dependencies for the shipping web game.

---

# Part B — The opening, step by step

## Recommended 20–30 minute funnel

Replace the large opening area with this funnel:

| Time | Space | Player experience | Systems revealed |
|---|---|---|---|
| 0–2 min | Bedroom or cabin | Walk, inspect 4–6 personal objects, discover one optional secret | Movement and interact button only |
| 2–5 min | Downstairs/home | Meet a familiar character who gives one clear destination | First dialogue; no quest panel |
| 5–8 min | Tiny village | Explore 3–4 buildings, talk to 3–6 NPCs, see the exit landmark | Location name and minimal menu |
| 8–12 min | Friend’s home | Short character scene that creates urgency or curiosity | Optional objective reminder |
| 12–16 min | Narrow route | Walk through one safe environmental interaction | Running or faster movement |
| 16–21 min | Destination scene | Make the first meaningful choice: companion, tool, class or ability | Choice UI appears only here |
| 21–24 min | Safe challenge | Use the chosen ability immediately | Relevant gameplay HUD |
| 24–27 min | Return shortcut | Revisit familiar space faster and notice changed dialogue | Shortcut and world reactivity |
| 27–30 min | Lab, guild or harbour | Receive the long-term purpose and freedom to continue | Map, journal and full menu |

The objective should be communicated three ways: spoken by a character, reinforced visually by the map layout and repeated by an NPC near the exit. Do not show a permanent marker unless the player wanders or remains inactive.

## Gogo Arabic adaptation

A strong story conversion would be:

| Time | Space | Story action | Arabic function |
|---|---|---|---|
| 0–2 | Bedroom | Find a missing notebook or voice message | First word recognition from personally relevant objects |
| 2–5 | Family room | A parent/guardian asks the player to deliver something | Hear one greeting and one destination phrase |
| 5–8 | Small neighbourhood | Identify the correct red/blue/green landmark | Learn a colour or location word through navigation |
| 8–12 | Friend’s home | Friend is absent; inspect a note | Match a short written phrase to an icon/context |
| 12–16 | Market lane | Ask one person where the friend went | Choose from two dialogue responses |
| 16–21 | Harbour/classroom | Choose a companion/topic/tool | First meaningful learning preference |
| 21–24 | Safe challenge | Use the selected phrase to solve a real problem | Recall, not passive explanation |
| 24–27 | Return path | NPCs repeat known vocabulary with one variation | Spaced repetition inside changed world state |
| 27–30 | Home/guild | Receive journal/map because there is now content to record | Unlock learning dashboard after emotional context |

## Pokémon Platinum

Platinum’s opening works because it alternates **control, dialogue, exploration and payoff**, rather than delivering all instructions consecutively.

| Step | Space | Interaction | Lesson | Direction |
|---|---|---|---|---|
| 1 | Rowan introduction | Choose appearance and names; optionally request basic advice | Basic configuration | Rowan advances the sequence |
| 2 | Player’s bedroom | Inspect the TV, PC and bedroom objects | Movement and interaction | Rival arrives and announces the next destination |
| 3 | Downstairs | Speak with the player’s mother | Tall grass is dangerous | Rival is looking for the player |
| 4 | Twinleaf Town | Explore a compact town with four houses and flavour NPCs | Doors, signs and outdoor navigation | Rival’s house is northwest |
| 5 | Rival’s doorway | Rival collides with the player and runs inside | Characters and locations change dynamically | Follow him upstairs |
| 6 | Rival’s bedroom | Inspect objects and speak to the rival | Optional poking around remains possible during story progression | Meet at Route 201 |
| 7 | Route 201 junction | Rival proposes running through the grass; Rowan interrupts | Grass danger and route structure | Rowan controls the next event |
| 8 | Starter selection | Choose Turtwig, Chimchar or Piplup | First permanent choice | Rival immediately tests it |
| 9 | Rival battle | Use a damaging and status move | Fundamental battle loop | The story continues despite early uncertainty |
| 10 | Home revisit | Mother gives the Running Shoes | Faster movement arrives after the player understands walking | Travel east to Sandgem |
| 11 | Route 201 revisit | Explore grass, battle wild Pokémon and receive a Potion | Wild encounters, items and optional NPC rewards | Route leads east |
| 12 | Sandgem Town | Dawn or Lucas meets the player | Important NPCs can act as moving guides | Follow to the laboratory |
| 13 | Rowan’s lab | Receive the Pokédex and long-term collection purpose | Main progression system | Return home, then begin the broader journey |

The critical design pattern is that running is withheld until the player has walked through familiar spaces. The upgrade therefore feels useful rather than becoming one more unexplained control.

### Source-data findings

The public Platinum decompilation is designed to reconstruct the original game while exposing readable C, event, map and script data.[cite:15]

- The bedroom event file contains five background interactions, one rival object, one exit and four coordinate-trigger events.
- The downstairs floor contains eight background interactions, two character objects, two warps and one story trigger.
- Twinleaf’s exterior data contains eight object events, four building warps and two coordinate triggers.
- Route 201 contains 13 object-event definitions and six coordinate triggers, although flags determine which are visible.

These numbers suggest a practical opening density: **4–8 inspectable objects indoors, 5–8 visible characters or landmarks in the first village, and one primary trigger per short journey segment**.

## HeartGold and SoulSilver

HeartGold and SoulSilver introduce the starter sooner than Platinum, then use the first journey as an errand that becomes a mystery and rival storyline.

| Step | Space | Interaction | Lesson | Direction |
|---|---|---|---|---|
| 1 | Bedroom/home | Go downstairs; mother unlocks the Bag, Trainer Card, Save and Options interfaces | Basic menu systems | Visit Elm’s laboratory |
| 2 | New Bark Town | See Lyra/Ethan and the suspicious red-haired boy | Important characters exist before their roles are explained | Elm’s lab is the largest nearby building |
| 3 | Laboratory | Choose one of three Pokémon | Starter choice and party ownership | Elm gives a simple delivery errand |
| 4 | Lab exit | Receive five Potions | Basic recovery resource | Show the Pokémon to Mom |
| 5 | Home | Receive the Pokégear | Phone and navigation system | Leave town to the west |
| 6 | Route 29 | Fight wild Pokémon and collect a visible Potion | Encounters and field items | Geography funnels westward |
| 7 | Cherrygrove | Elderly guide tours the Pokémon Center, Mart, sea and exit | Facilities taught in-world | Guide gives Running Shoes and Map Card |
| 8 | Route 30 | Collect items and receive the Apricorn Box | Routes contain optional rewards | Continue to Mr. Pokémon’s house |
| 9 | Mr. Pokémon’s home | Receive the Mystery Egg; meet Oak and receive the Pokédex | Story mystery and collection goal | Elm calls in a panic |
| 10 | Return journey | Use ledges to travel back more quickly | One-way shortcuts reduce backtracking | Rival blocks the eastern exit |
| 11 | Rival battle | Fight the previously observed stranger | Foreshadowed character becomes a challenge | Return to Elm |
| 12 | Laboratory | Name the rival and deliver the Egg | Player participates in identifying the antagonist | Journey becomes open-ended |
| 13 | Route 29 revisit | Catching demonstration and Poké Balls | Capturing appears when it becomes usable | Proceed toward first Gym |

HeartGold and SoulSilver do one thing better than Platinum: the first journey has a **clear errand, midpoint reward, interruption and changed return route**. Initial geography is reused, but the narrative context changes.

## Black and White

Black and White compress starter selection, character establishment and two battles into the player’s bedroom, making the opening energetic but more dialogue-heavy.

| Step | Space | Interaction | Lesson | Direction |
|---|---|---|---|---|
| 1 | Intro cutscene | Juniper delivers a package | Professor is active in the world | Package becomes immediate focus |
| 2 | Bedroom | Open package with Cheren and Bianca | Objects can initiate permanent choices | Choose a starter |
| 3 | Bedroom battle one | Fight Bianca | Basic attacks and turns | Cheren heals the party |
| 4 | Bedroom battle two | Fight Cheren | Repetition reinforces combat; personalities differ | Go downstairs |
| 5 | Downstairs | Friends apologize; mother gives Xtransceiver | Story consequences and communication | Follow Bianca |
| 6 | Bianca’s home | Witness conflict with her father | Optional detour adds character depth | Continue to lab |
| 7 | Laboratory | Receive Pokédex | Long-term objective | Meet Juniper on Route 1 |
| 8 | Route 1 | Catching demonstration and Poké Balls | Capture taught immediately before free use | Travel toward Accumula |
| 9 | Route exploration | Catch Patrat/Lillipup; receive Potion | Optional collection challenge and reward | Friends gather north |
| 10 | Accumula | Juniper introduces Pokémon Center | Healing, PC and shop services | Town exit remains controlled |
| 11 | Town square | Team Plasma speech | Central conflict begins publicly | N approaches afterward |
| 12 | First N battle | N explains worldview during/around combat | Story thesis expressed through core mechanic | Route 2 opens |

Black and White is effective for rapid character attachment. It is less suitable if the present problem is screen overload because it introduces companions, choice, battles, communication, Pokédex and catching in quick succession.

## Portal

Portal is the strongest example of introducing **one object and one rule at a time**. The first chamber introduces the portal, cube, floor button, door and elevator; following chambers isolate portal observation and then player-controlled placement.

| Chamber | New concept | Existing concepts reused |
|---|---|---|
| Relaxation Vault | Walk through a portal before fully understanding it | Movement and looking |
| Test 00 | Pick up cube and place it on button | Portal traversal |
| Test 01 | Observe a portal whose destination changes | Cube and button |
| Test 02 | Acquire portal gun | Portal observation |
| Test 03 | Place portal to cross gap | Player-controlled placement |

**Use in Gogo Arabic:** never introduce movement, map, inventory, journal, dialogue, lesson interface, crafting and combat in one space. Build a chain of tiny spaces where each new mechanic solves the immediate problem.

## Undertale

Undertale begins with movement, an apparently friendly encounter, a trap, rescue by Toriel, a save point, labelled switches, a training dummy, a guided spike path and a simplified first monster encounter.

| Beat | What it teaches |
|---|---|
| Flower patch and doorway | Movement and directional composition |
| Flowey encounter | Battle interface and mistrust of instructions |
| Toriel rescue | Character relationship and safety |
| Save star | Saving through an in-world object |
| Labelled switches | Puzzles with almost no failure cost |
| Training dummy | Fight, Act and Mercy options |
| Spike room | Following an NPC |
| Froggit | Real encounter softened by protection |

Undertale beats Pokémon at making flavour text and alternative interactions express personality immediately. Even tutorial objects react differently to different player behaviour.

## Stardew Valley

Stardew Valley gives the player a home, tools, a messy farm and starter seeds, then provides broad goals rather than forcing an exact sequence.

The lesson is not to copy its openness without context. Its farm is safe, owned, bounded and filled with understandable resources. The first task converts open space into a short loop: clear, till, plant and water.

**Use in Gogo Arabic:** if the first area is open, make it a private, consequence-free home area and provide one four-action loop. Do not begin in a public region filled with strangers, labels, quests and competing panels.

## Celeste

Celeste’s first chapter uses short self-contained screens, placing strawberries, springs, walls and hazards so each mechanic can be attempted repeatedly with a fast reset.

**Use in Gogo Arabic:** divide onboarding into compact rooms with obvious completion states. If failure is possible, restart in one or two seconds and do not replay dialogue.

## Super Mario Bros.

World 1-1 teaches movement, enemies, blocks, mushrooms, variable jumping and pits through arrangement rather than explanation. Its broader lesson aligns with a four-part structure often described as introduction, development, twist and conclusion.

For an exploration game:

1. **Introduce:** An NPC turns toward the player when approached.
2. **Develop:** The player must approach and speak to an NPC blocking a doorway.
3. **Twist:** Another NPC reacts without being directly spoken to.
4. **Payoff:** Several characters respond differently after the story event.

## Animal Crossing

Animal Crossing opens with low-pressure identity and destination questions, then uses arrival, housing and work to make interface learning part of becoming a resident. The stronger lesson is that chores teach geography: delivering objects or meeting villagers makes the player visit the town’s major nodes without presenting a sterile tutorial checklist.

**Use in Gogo Arabic:** make language tasks socially motivated. “Meet three people and learn how each greets you” feels more like belonging than “complete greeting lesson 1.”

## The Legend of Zelda structure

Many Zelda openings use a home or safe village, one urgent human request, a small traversal test, a first tool and a nearby obstacle that immediately justifies it. The useful pattern is **need before explanation**: the player sees the blocked route before receiving the capability.

**Use in Gogo Arabic:** show a communication problem first. Then teach the word or phrase that solves it.

## Shared opening principles

- Begin with control, not a dashboard.
- Use a private safe space before a public complex space.
- Make the first objective emotionally/socially meaningful.
- Add one system at a time.
- Put the lesson after the need becomes visible.
- Allow optional object inspection between mandatory beats.
- Use the same small geography in a changed context.
- Place the first meaningful choice before the first challenge that uses it.
- Make failure cheap and recovery immediate.
- Unlock persistent UI only after there is something worth persisting.

---

# Part C — Gap-by-gap guide

## Gap 2: Guiding the player

Pokémon commonly directs with dialogue, blocked exits, NPC interception, route geometry and returning characters instead of relying entirely on floating objective markers. Landmarks are particularly useful when they appear along routes and near turning decisions.

Apply this hierarchy:

1. **World geometry:** Paths, fences, water, cliffs and building fronts establish the routes.
2. **Visual landmark:** A tower, ship mast, glowing tree or unusual roof shows the destination.
3. **Character direction:** “Meet me at the red-roofed guild north of the fountain.”
4. **Exit NPC:** A nearby person confirms the destination when spoken to.
5. **Temporary reminder:** Display only after hesitation or wrong-way travel.
6. **Marker:** Accessibility option or late fallback.

A blocked route should explain itself in the fiction: guard, livestock, unfinished bridge, rough water, locked gate or a person needing help.

### Return reminder

Add a compact `Previously` entry:

- “Mara asked you to bring the tide chart to the harbour laboratory.”
- “Harbour Laboratory — north pier.”
- One optional hint button.
- No automatically expanded quest panel.

### Adaptive assistance algorithm

```ts
interface GuidanceState {
  secondsSinceProgress: number;
  wrongExitAttempts: number;
  repeatedNpcTalks: number;
  openedJournal: boolean;
}

function guidanceLevel(s: GuidanceState): 0 | 1 | 2 | 3 {
  if (s.secondsSinceProgress < 45 && s.wrongExitAttempts === 0) return 0;
  if (s.secondsSinceProgress < 90 && s.wrongExitAttempts < 2) return 1;
  if (s.secondsSinceProgress < 180) return 2;
  return 3;
}
```

- Level 0: no prompt.
- Level 1: nearby NPC turns toward the route.
- Level 2: short text reminder names the landmark.
- Level 3: optional soft marker appears until the next transition.

## Gap 3: Town size, layout and density

The most defensible lesson is controlled density rather than one universal tile count. Platinum’s Twinleaf exterior exposes four building warps and eight object definitions; the opening bedroom has five background interactions.

| Element | Recommended opening village |
|---|---:|
| Accessible footprint | 24×20 to 32×28 movement tiles |
| Main path | 3–5 tiles wide |
| Secondary paths | 2–3 tiles wide |
| Enterable buildings | 2–4 |
| Visible but locked buildings | 0–2 |
| Outdoor NPCs | 4–7 |
| Indoor NPCs | 2–6 |
| Signs | 1–3 |
| Inspectable environmental objects | 8–15 |
| Main exits | 1 initially, 2 later |
| Major landmark | 1 |
| Small secrets | 1–2 |

Avoid making the first village physically huge. Make it feel larger through visible inaccessible paths, background structures, water, elevation, distant movement and NPC references.

### Density metric

Track:

```text
interaction density = meaningful interactables / reachable walkable tiles
```

Do not optimize this number blindly. Use it to compare rooms. A bedroom can have high interaction density; a route needs breathing room. Track dead walking time separately:

```text
dead travel ratio = seconds without choice, information, anticipation or visual change / total traversal seconds
```

## Gap 4: DS Pokémon numbers

### Movement timing

The Platinum movement source defines normal walking over **8 update ticks** and running over **4 update ticks**; slower scripted walking uses 16 or 32 and faster scripted movement can use 2 or 1. Treat these as engine updates, not automatically milliseconds.

Use the ratio even if absolute Phaser timing changes:

| State | Suggested web duration | Relative speed |
|---|---:|---:|
| Turn in place | 4–6 frames | — |
| Walk one tile | 10–12 frames | 1× |
| Run one tile | 6–8 frames | 1.5–2× |
| Slow scripted walk | 16–24 frames | 0.5–0.75× |
| Wall bump | 4–6 frames | No displacement |

Do not allow partial-tile stopping. Accept continuous input but commit to the next tile centre before state changes.

### Camera

Platinum’s default field camera uses perspective, while its interior preset uses orthographic projection. Map headers assign exterior Twinleaf, Route 201 and Sandgem to the default style, and house interiors to the interior orthographic style.

The DS 2.5D feeling comes from:

- Exterior perspective making buildings and terrain feel deeper.
- Orthographic interiors prioritising readability.
- Sprite-like characters in a 3D map environment.
- Special locations changing camera presets instead of using one universal view.

For Phaser, imitate this with layered elevation, occlusion, y-sorting, building foregrounds, shadows, small vertical offsets and camera zones—not arbitrary per-sprite scaling.

### Text box

The Platinum field-message window is positioned at tile coordinates 2,19 and measures 27×4 background tiles. With 8-pixel UI tiles on a 256×192 DS screen, that corresponds to a 216×32-pixel window beginning around 16 pixels from the left and 152 pixels from the top.

The source maps Slow, Normal and Fast text options to delays of 8, 4 and 1. The message font exposes maximum glyph dimensions around 11×16 pixels.

Recommended web adaptation:

- Two visible lines for normal dialogue.
- Box width around 75–85% of logical viewport.
- Approximately 2–4 frames per character by default.
- First confirm press finishes the line.
- Second press advances.
- Portraits only for important scenes.
- Arabic shaping and right-to-left layout must be tested in the actual bitmap/UI font pipeline.

### Pixel-perfect logical resolution

```js
const config = {
  type: Phaser.AUTO,
  width: 320,
  height: 240,
  pixelArt: true,
  antialias: false,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};
```

## Gap 5: Village life

Separate **schedule**, **state** and **dialogue**.

```json
{
  "npc": "mara",
  "default": [
    { "time": "08:00", "place": "home", "tile": [6, 8], "action": "breakfast" },
    { "time": "09:00", "place": "dock", "tile": [18, 11], "action": "work" },
    { "time": "13:00", "place": "market", "tile": [9, 5], "action": "lunch" },
    { "time": "18:00", "place": "inn", "tile": [12, 7], "action": "socialise" }
  ],
  "rain": [
    { "time": "08:00", "place": "workshop", "tile": [4, 6], "action": "repair_nets" }
  ]
}
```

Then resolve dialogue separately:

```ts
getDialogue({ npcId, storyFlags, relationship, weather, time, lastSeenEvent })
```

Characters feel alive when they:

- Turn toward the player within two tiles.
- Give a short greeting when passed after an event.
- Refer to weather and time.
- Mention another character’s location.
- Change at least one line after major story beats.
- Perform visible work.
- Move among meaningful destinations rather than wandering randomly.
- Remember a recent player action.
- Sometimes initiate interaction rather than waiting forever.

### Minimum viable “alive” NPC

Each important opening NPC needs:

- Default location and facing.
- One daily movement.
- One work animation.
- One weather variation.
- One story-state dialogue variation.
- One reaction to the player’s approach.
- One relationship variable.

That is enough to feel authored without building a full life simulator.

## Gap 6: One consistent pixel size

Phaser’s pixel-art configuration is designed to preserve crisp scaled graphics, and `roundPixels` keeps texture-based objects on whole pixel positions.[cite:401] Browser CSS can also use `image-rendering: pixelated`.

Rules:

- Choose one logical source-pixel grid.
- Use one movement tile size, such as 16×16 or 24×24.
- Keep characters at a consistent relation, such as 16×24 or 16×32 for 16px tiles.
- Draw props, portraits and effects at the same source-pixel density.
- Render to a fixed low-resolution canvas and scale the complete canvas.
- Snap camera and sprites to logical pixels.
- Letterbox instead of stretching fractionally.
- Do not mix tiny hard pixels with smooth high-resolution gradients unless the contrast is a deliberate style rule.

### Asset acceptance checklist

- Does the outline thickness match neighbouring assets?
- Is the apparent camera angle consistent?
- Is one world pixel the same size?
- Are shadows cast in the same direction?
- Do door, character and furniture scales agree?
- Are animation frame counts and foot placement consistent?
- Does the palette belong to the same value/saturation range?

## Gap 7: Touch controls

Use a hybrid control model:

| Input | Behaviour |
|---|---|
| Tap accessible tile | Pathfind, then stop exactly on grid |
| Tap NPC/object | Walk to interaction tile, face target, interact |
| Short swipe | Move exactly one tile |
| Hold-drag | Reveal optional invisible four-direction control |
| Tap while moving | Cancel at next tile centre |
| Dialogue tap | Finish text; second tap advances |
| Long press | Inspect without walking |
| Keyboard/gamepad | Immediate four-direction grid movement |

Do not show a permanent large D-pad unless selected in settings. RexRainbow’s virtual-joystick material can simulate cursor keys from touch and includes joystick/button configurations.[cite:544]

### Touch implementation rule

Every input source should produce the same action object:

```ts
type GameAction =
  | { type: 'move'; direction: 'up' | 'down' | 'left' | 'right' }
  | { type: 'pathTo'; tileX: number; tileY: number }
  | { type: 'interact' }
  | { type: 'cancel' }
  | { type: 'menu' };
```

The movement system must not know whether the action came from keyboard, touch, gamepad or accessibility switch input.

## Gap 8: Why designers make these choices

The recurring reasoning across strong openings is:

- A mechanic is understood faster after a visible need.
- Safe practice lowers the emotional cost of experimentation.
- Small spaces let players form reliable mental maps.
- Returning through changed spaces converts repetition into narrative progress.
- Character-led direction feels less mechanical than markers.
- Optional inspection allows agency without risking progression.
- A new interface is easier to remember when it appears at the exact moment it becomes useful.

Developer interviews are often less numerically precise than source code. Use interviews to understand intent and decompilations/tools to verify implementation.

---

# Part D — Better-than-Pokémon techniques

| Game/system | What it does better | Why it works | Gogo Arabic application |
|---|---|---|---|
| Portal | One new rule per chamber | Cognitive load remains low | One language interaction and one UI addition per micro-space |
| Undertale | Tutorial choices express personality and ethics | Interface learning also builds tone | Let different answers reveal the player’s personality |
| Stardew Valley | Immediate freedom in a safe owned space | Broad choice is anchored by one simple loop | Bedroom/home exploration before public village |
| Celeste | Near-instant retry | Failure encourages experimentation | Reattempt pronunciation/puzzle without dialogue replay |
| Super Mario Bros. | Spatial teaching instead of explanation | The level itself becomes the tutorial | Place examples before instructions |
| HeartGold/SoulSilver | Turns tutorial travel into mystery and return | Reused geography gains new meaning | Return with changed dialogue and shortcut |
| Black/White | Establishes companions and conflict quickly | Mechanics communicate personality | First language challenge tied to relationships |
| Animal Crossing | Chores teach geography and belonging | Learning the town is socially motivated | Deliveries introduce locations and characters |
| Ink/Yarn narrative model | Content is separate from scene code | Writers can iterate without changing engine logic | Put dialogue, conditions and commands in source-controlled scripts |
| Stardew schedules | Characters occupy places for reasons | Time and routine create implied life | Small authored schedules, not random wandering |

---

# Part E — Numbers sheet

| Game/system | Measurement | Value | Unit/source |
|---|---|---:|---|
| Platinum | Normal walk movement duration | 8 | Engine update ticks per tile; `unk_020655F4.c` |
| Platinum | Run movement duration | 4 | Engine update ticks per tile; `unk_020655F4.c` |
| Platinum | Slow scripted movement | 16 or 32 | Engine update ticks |
| Platinum | Fast scripted movement | 2 or 1 | Engine update ticks |
| Platinum | Dialogue window origin | 2,19 | Background-tile coordinates; `field_message.c` |
| Platinum | Dialogue window size | 27×4 | Background tiles |
| Platinum/DS | Screen | 256×192 | Pixels |
| Derived dialogue box | Approximate size | 216×32 | Pixels at 8px UI tiles |
| Platinum | Text delays | 8, 4, 1 | Slow/normal/fast delay constants |
| Platinum | Maximum glyph dimensions | About 11×16 | Pixels; `font.c` |
| Twinleaf bedroom | Background interactions | 5 | Event-data entries |
| Twinleaf bedroom | Rival objects | 1 | Event-data object |
| Twinleaf bedroom | Coordinate triggers | 4 | Event-data triggers |
| Player home 1F | Background interactions | 8 | Event-data entries |
| Player home 1F | Character objects | 2 | Event-data objects |
| Twinleaf exterior | Object definitions | 8 | Event-data objects |
| Twinleaf exterior | Building warps | 4 | Event-data warps |
| Route 201 | Object-event definitions | 13 | Event-data objects before flag filtering |
| Route 201 | Coordinate triggers | 6 | Event-data triggers |
| Recommended first bedroom | Footprint | About 10×8 | Movement tiles |
| Recommended first village | Accessible footprint | 24×20 to 32×28 | Movement tiles |
| Recommended main path | Width | 3–5 | Movement tiles |
| Recommended secondary path | Width | 2–3 | Movement tiles |
| Recommended opening village | Outdoor NPCs | 4–7 | Visible characters |
| Recommended opening village | Enterable buildings | 2–4 | Buildings |
| Recommended dialogue | Visible lines | 2 | Lines |
| Recommended web walk | Duration | 10–12 | Render frames per tile at target cadence |
| Recommended web run | Duration | 6–8 | Render frames per tile |

The recommended values are design starting points, not claims about original Pokémon data. Prototype them at the project’s actual frame/update cadence and test on desktop and mobile.

---

# Part F — Repository implementation architecture

## Recommended package boundaries

```text
apps/
  web-shell/                 React application and account/learning UI
  game-client/               Phaser game
packages/
  world-schema/              Map, object, warp, trigger and schedule types
  game-state/                Flags, inventory, progression and save migrations
  dialogue-runtime/          Adapter for JSON/Ink/Yarn
  learning-engine/           Arabic content, review scheduling and mastery
  input-actions/             Keyboard, gamepad and touch normalization
  localization/              i18next config and message catalogues
  content-validator/         CI validation for maps, scripts and references
content/
  maps/
  dialogue/
  npcs/
  schedules/
  lessons/
  items/
  quests/
  localization/
```

## Tiled map conventions

Each map should use named layers:

```text
Ground
GroundDetails
BelowCharacters
Collision
TerrainBehavior
NPCSpawns
Interactables
Triggers
Warps
Characters
AboveCharacters
Roofs
Foreground
Lighting
Debug
```

Recommended custom properties:

| Object | Properties |
|---|---|
| Warp | `targetMap`, `targetX`, `targetY`, `targetFacing`, `transition` |
| Trigger | `triggerId`, `once`, `condition`, `script` |
| NPC spawn | `npcId`, `scheduleAnchor`, `facing`, `spawnCondition` |
| Interactable | `interactionId`, `facingRequired`, `reach`, `highlightMode` |
| Region | `regionId`, `footstep`, `encounterTable`, `cameraZone` |
| Door | `doorId`, `lockedFlag`, `openSound`, `animation` |

## Event scripting model

Poryscript demonstrates why high-level event scripting is preferable to raw command arrays: readable constructs can compile into lower-level commands.[cite:487] Gogo Arabic should use the same principle even if the output is plain JSON.

```yaml
id: intro.mara_delivery
when:
  all:
    - flag: intro.woke_up
    - not_flag: intro.received_parcel
steps:
  - face: { actor: mara, target: player }
  - say: intro.mara.greeting
  - lessonPrompt: greetings.hello
  - choice:
      options:
        - text: dialogue.reply.hello
          set: { intro.greeted_mara: true }
        - text: dialogue.reply.wave
          animation: player.wave
  - giveItem: sealed_parcel
  - setFlag: intro.received_parcel
  - objective: intro.deliver_to_harbour
```

## NPC schema

```json
{
  "id": "fisher_ina",
  "sprite": "ina",
  "homeMap": "harbour_house",
  "defaultSpawn": {
    "map": "harbour",
    "x": 18,
    "y": 11,
    "facing": "west"
  },
  "movement": {
    "type": "wanderBox",
    "radiusX": 3,
    "radiusY": 2,
    "pauseRangeMs": [900, 2600]
  },
  "schedule": "schedules/fisher_ina.json",
  "dialogue": "dialogue/fisher_ina.yarn",
  "reactions": {
    "playerApproach": "turn",
    "storyEvent": "wave",
    "rain": "seekShelter"
  }
}
```

## Save-game schema

```json
{
  "schemaVersion": 4,
  "player": {
    "map": "home_bedroom",
    "x": 5,
    "y": 6,
    "facing": "down"
  },
  "flags": {},
  "variables": {},
  "inventory": [],
  "relationships": {},
  "lessonProgress": {},
  "dialogueSnapshots": {},
  "worldClock": {},
  "visitedMaps": [],
  "seenInteractions": [],
  "settings": {
    "textSpeed": "normal",
    "controlMode": "auto",
    "guidance": "adaptive"
  }
}
```

Always migrate saves by schema version. Never let content scripts write arbitrary MongoDB documents directly.

## Progressive UI state machine

```ts
type OnboardingStage =
  | 'bedroom'
  | 'home'
  | 'village'
  | 'route'
  | 'firstChoice'
  | 'firstChallenge'
  | 'return'
  | 'fullGame';

const visibleSystems: Record<OnboardingStage, string[]> = {
  bedroom: [],
  home: ['dialogue'],
  village: ['dialogue', 'locationLabel'],
  route: ['dialogue', 'locationLabel', 'temporaryObjective'],
  firstChoice: ['dialogue', 'choice'],
  firstChallenge: ['dialogue', 'choice', 'challengeHud'],
  return: ['dialogue', 'choice', 'temporaryObjective'],
  fullGame: ['dialogue', 'map', 'journal', 'inventory', 'learningProgress']
};
```

## Arabic-learning integration

Do not place the entire lesson system over the world. Divide learning interactions into:

- **World recognition:** Identify a sign, object, colour, person or place.
- **Dialogue comprehension:** Choose the response matching the situation.
- **Production:** Arrange or type a short phrase.
- **Listening:** Hear a phrase attached to a character action.
- **Recall:** Reuse a learned phrase after a delay.
- **Social consequence:** NPC reacts meaningfully to comprehension.

Each scene should have a language objective and a story objective, but they should usually be the same action.

---

# Part G — Build specification

## First playable prototype

- Create a 10×8-tile bedroom with five interactions.
- Add one NPC-triggered interruption after movement.
- Build a 14×10 ground floor with one character and 6–8 inspectable objects.
- Build a village no larger than about 30×24 reachable tiles.
- Include four buildings, initially making two enterable.
- Place one dominant destination north or northwest.
- Introduce no more than one new interface system every 2–4 minutes.
- Hide the map until the player navigates at least one route unaided.
- Give the first major choice immediate consequences.
- Reuse the first route in reverse with a shortcut and changed dialogue.
- Unlock the journal only when information is worth recording.
- Track time to first movement, first voluntary interaction and first meaningful choice.

## Eight-sprint sequence

### Sprint 1 — Movement room

- GridEngine or equivalent deterministic movement.
- Tile-centre commitment.
- Facing, turn-in-place and wall bump.
- Keyboard and gamepad action normalization.
- One pixel-consistent test room.

### Sprint 2 — Interaction room

- Facing-based interaction ray.
- Five object responses.
- Two-line dialogue box.
- Finish-line/advance separation.
- Text-speed options.

### Sprint 3 — Home sequence

- Trigger zones.
- NPC movement command queue.
- Story flags.
- Door transitions.
- Save/load and schema migration.

### Sprint 4 — Village

- Tiled layer conventions.
- Building warps.
- NPC spawn definitions.
- Landmark-led composition.
- Adaptive guidance levels 0–2.

### Sprint 5 — Route and touch

- Tap-to-path.
- Exact tile-stop behaviour.
- One-tile swipe.
- Optional invisible joystick.
- Mobile viewport and safe-area testing.

### Sprint 6 — Dialogue content

- JSON/Yarn/Ink adapter.
- Conditions, commands and choices.
- Localization keys.
- Right-to-left UI tests.
- Content validation in CI.

### Sprint 7 — Living NPCs

- Schedule resolver.
- Weather/time overrides.
- Approach reactions.
- Changed post-event lines.
- Schedule debug overlay inspired by ScheduleViewer.[cite:408]

### Sprint 8 — First complete 30 minutes

- First choice.
- Immediate challenge.
- Return shortcut.
- Full journal/map unlock.
- Analytics and playtest instrumentation.

## Analytics events

```text
onboarding_started
first_movement
first_interaction
first_optional_interaction
first_dialogue_completed
home_exited
village_wrong_exit
adaptive_hint_shown
first_choice_opened
first_choice_completed
first_challenge_started
first_challenge_completed
route_return_started
journal_unlocked
onboarding_completed
```

Measure:

- Median time to each event.
- Percentage using optional interactions.
- Wrong exits before destination.
- Dialogue skip/advance errors.
- Hint escalation rate.
- Touch path cancellations.
- Drop-off room.
- Language-answer accuracy without treating wrong answers as failure.

---

# Part H — Repository adoption ranking

## Start now

1. **GridEngine** — likely the fastest route to correct-feeling tile movement in Phaser.[cite:440]
2. **Tiled** — make map/event metadata visible and editable instead of embedding coordinates in code.[cite:419]
3. **RexRainbow Phaser plugins** — dialogue, choices, virtual joystick and UI primitives.[cite:432][cite:544]
4. **i18next + react-i18next** — essential for Arabic/English separation and the React shell.[cite:504][cite:508]
5. **Ink or Yarn Spinner** — choose after a two-day integration spike; do not build a large custom branching-language system first.[cite:435][cite:500]

## Study deeply

1. **pokeplatinum** — field feel and opening event structure.[cite:15]
2. **Tuxemon** — whole open monster-RPG data architecture.[cite:425]
3. **ac-decomp** — persistent-town and actor ideas.[cite:62]
4. **pokeemerald-expansion + Porymap + Poryscript** — mature content pipeline.[cite:445][cite:486][cite:487]
5. **Pokémon Showdown** — only if tactical battle systems become important.[cite:446]

## Prototype only

- Small Phaser RPG templates.
- Old virtual joystick plug-ins.
- Pokémon sprite/data repositories.
- Experimental Godot Pokémon engines.
- ROM editors that do not fit the production pipeline.

## Avoid as foundations

- Unmaintained tutorials with no tests or licence.
- Projects that bundle copyrighted assets without clear permission.
- Any leaked proprietary Nintendo/Game Freak source.
- Any architecture that forces React to update on every Phaser frame.
- Huge UI component systems before the world interaction loop feels good.

---

# Part I — More hidden gems

1. [`pret/ds_disassembly_tools`](https://github.com/pret/ds_disassembly_tools) — explains setup patterns for DS reverse engineering.[cite:461]
2. [`poryscript-pls`](https://github.com/huderlem/poryscript-pls) — language-server pattern for event scripts.[cite:493]
3. [`BinaryLip/ScheduleViewer`](https://github.com/BinaryLip/ScheduleViewer) — exact schedule debugging ideas: previous/current/next, tile, facing and animation.[cite:408]
4. [`djtanner/stardew-schedules`](https://github.com/djtanner/stardew-schedules) — React-based schedule lookup.[cite:410]
5. [`IAL32/PokemonNDSTools`](https://github.com/IAL32/PokemonNDSTools) — source-control-oriented extraction concept.[cite:476]
6. [`PokeScript`](https://github.com/ds-pokemon-hacking/PokeScript) — high-level event language concept.[cite:469]
7. [`swan`](https://github.com/ds-pokemon-hacking/swan) — White 2 include headers.[cite:469]
8. [`PMC`](https://github.com/ds-pokemon-hacking/PMC) — B2W2 injection research.[cite:469]
9. [`PathFinding.js`](https://github.com/qiao/PathFinding.js) — broad grid algorithm library and visualizer.[cite:485]
10. [`phaser-navmesh`](https://github.com/sporadic-labs/phaser-navmesh) — contrast with strict grid pathfinding.[cite:430]
11. [`16px-rpg-engine`](https://github.com/jgordon510/16px-rpg-engine) — JSON dialogue/quest/event concepts in a small Phaser RPG.[cite:398]
12. [`phaser-rpg-template`](https://github.com/danielart/phaser-rpg-template) — prewired Tiled + GridEngine example.[cite:421]
13. [`YarnEditor`](https://github.com/YarnSpinnerTool/YarnEditor) — browser/Electron narrative authoring.[cite:434]
14. [`ink-library`](https://github.com/inkle/ink-library) — catalogued narrative samples/tools.[cite:506]
15. [`OpenGameArt/LiberatedPixelCup`](https://github.com/OpenGameArt/LiberatedPixelCup) — compatible open asset ecosystem.[cite:530]
16. [`Universal-LPC-Spritesheet-Character-Generator`](https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator) — character variation at scale with attribution obligations.[cite:531]
17. [`tylerlong/liberated-pixel-cup`](https://github.com/tylerlong/liberated-pixel-cup) — asset generation from code.[cite:533]
18. [`i18next-cli`](https://github.com/i18next/i18next-cli) — extraction and localisation CI.[cite:511]
19. [`PokeAPI/api-data`](https://github.com/PokeAPI/api-data) — game-data JSON/schema distribution model.[cite:527]
20. [`Team-Aquas-Asset-Repo`](https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo) — community asset governance pattern.[cite:522]
21. [`Pokemon-DS-Map-Studio`](https://github.com/Trifindo/Pokemon-DS-Map-Studio) — tile-like authoring of 3D DS maps.[cite:388]
22. [`SwissArmyKnife`](https://github.com/PlatinumMaster/SwissArmyKnife) — inspect Gen V zone entities and scripts.[cite:467]
23. [`FrostsGen5Editor`](https://github.com/FrostFalcon/FrostsGen5Editor) — modern broad Gen V editor.[cite:468]
24. [`pokeblack`](https://github.com/pokemodding/pokeblack) — emerging Black source research.[cite:477]
25. [`pmd-sky`](https://github.com/pret/pmd-sky) — compact story/dungeon onboarding reference.[cite:458]
26. [`ACGC-PC-Port`](https://github.com/flyngmt/ACGC-PC-Port) — practical way to inspect decompiled Animal Crossing behaviour with a legal image.[cite:75]
27. [`touchscreen-joystick-for-phaser-3`](https://github.com/Acquati/touchscreen-joystick-for-phaser-3) — concrete Rex joystick integration.[cite:552]
28. [`phaser3-vjoy-plugin`](https://github.com/florianvazelle/phaser3-vjoy-plugin) — alternative virtual joystick.[cite:546]
29. [`Tuxemon`](https://github.com/Tuxemon/Tuxemon) — often overlooked whole open monster RPG.[cite:425]
30. [`PokeWilds`](https://github.com/SheerSt/pokewilds) — procedural Pokémon-like world and biome implementation.[cite:381]

---

# Part J — What remains uncertain

- A single authoritative dataset measuring tile dimensions, NPC density, prop density and path widths across every Pokémon generation was not found.
- Exact first-30-minute timings vary with player speed, optional exploration and text settings; event order is more reliable than stopwatch timing.
- Generation V public source reconstruction is less mature and less centralised than Platinum’s current decompilation ecosystem.
- Some GitHub projects have unclear, missing or changing licences. Verify the repository’s current `LICENSE`, asset licences and dependency licences before adoption.
- Decompiled code can reveal behaviour, but it is not automatically reusable in a commercial original game.
- Camera constants from DS source use game-specific units and projection assumptions; direct copying into Phaser would be meaningless without conversion and playtesting.
- “Frames” in old game logic may mean simulation updates rather than display frames. Profile the full update/render loop.
- Arabic bitmap-font shaping, diacritics, ligatures, line breaking and right-to-left choices need dedicated implementation tests; standard Latin pixel-font assumptions are insufficient.

## Next research trail

Search and inspect:

```text
site:github.com/pret/pokeplatinum field camera player movement map headers
site:github.com/pret/pokeplatinum twinleaf events route 201 scripts
site:github.com/pret/pokeheartgold follow pokemon field movement
site:github.com/pokemodding/pokeblack camera field map scripts
site:github.com "NPC schedule" Phaser
site:github.com "grid movement" Phaser 3 NPC
site:github.com "Arabic" bitmap font Phaser RTL
site:github.com Tiled dialogue quest engine TypeScript
site:github.com Yarn Spinner JavaScript Phaser
site:github.com inkjs Phaser
site:github.com Animal Crossing actor schedule decomp
site:github.com Stardew schedule parser
```

Japanese searches worth continuing:

```text
ポケモン プラチナ 開発 インタビュー マップ デザイン
ゲームフリーク フィールド デザイン 導線
ポケモン ダイヤモンド パール 街 マップ 制作
ポケモン ブラック ホワイト カメラ 演出 開発
ゲーム チュートリアル 導線 設計 CEDEC
どうぶつの森 住民 AI スケジュール 開発
ゲーム UI 段階的 開示 チュートリアル
```

---

# Final decision

Do **not** rewrite Gogo Arabic around a giant open starting area with permanent overlays. Build one polished vertical slice with four maps: bedroom, home, tiny village and narrow route. Use GridEngine, Tiled, a thin dialogue adapter, progressive UI unlocks and data-driven events. Study Platinum for field feel, HeartGold/SoulSilver for the journey-and-return arc, Animal Crossing/Stardew for social routines, Portal for mechanic sequencing, Undertale for personality-rich interactions and Celeste for fast recovery.

The target is not “copy Pokémon.” The target is to reproduce the qualities underneath it—small readable spaces, deterministic movement, memorable landmarks, optional curiosity, character-led direction and gradual mechanical revelation—then surpass it with adaptive guidance, better return reminders, richer NPC reactivity, stronger touch controls, accessible settings and language learning that exists inside the story rather than above it.

---

# Appendix A — Preserved original high-value source map

This appendix retains the complete earlier source-map layer, including non-repository walkthroughs, interviews, academic work, map references and UX documentation.

| Source | Gap | Type | Why it matters |
|---|---:|---|---|
| [pret/pokeplatinum](https://github.com/pret/pokeplatinum) | 1–4, 6 | Code/data | Public readable Platinum engine, event and map source.[cite:277][cite:283] |
| [`field_camera.c`](https://github.com/pret/pokeplatinum/blob/main/src/overlay005/field_camera.c) | 4 | Code | Camera presets, projection, distance, angle and field of view.[cite:277] |
| [`unk_020655F4.c`](https://github.com/pret/pokeplatinum/blob/main/src/unk_020655F4.c) | 4 | Code | Low-level walk and run movement durations.[cite:277] |
| [`player_move.c`](https://github.com/pret/pokeplatinum/blob/main/src/player_move.c) | 4 | Code | Input, running-shoe checks, collisions and terrain movement.[cite:277] |
| [`field_message.c`](https://github.com/pret/pokeplatinum/blob/main/src/field_message.c) | 4 | Code | Message-window size, position and printer call.[cite:277] |
| [`game_options.c`](https://github.com/pret/pokeplatinum/blob/main/src/game_options.c) | 4 | Code | Text-speed option mapping.[cite:277] |
| [`font.c`](https://github.com/pret/pokeplatinum/blob/main/src/font.c) | 4, 6 | Code | Glyph dimensions, spacing and colour defaults.[cite:277] |
| [`map_headers.h`](https://github.com/pret/pokeplatinum/blob/main/include/data/map_headers.h) | 3, 4 | Data | Assigns map, camera, weather and movement rules by location.[cite:277] |
| [Twinleaf bedroom events](https://github.com/pret/pokeplatinum/blob/main/res/field/events/events_twinleaf_town_player_house_2f.json) | 1, 3 | Data | Exact interaction, trigger, character and warp counts.[cite:277] |
| [Twinleaf exterior events](https://github.com/pret/pokeplatinum/blob/main/res/field/events/events_twinleaf_town.json) | 1–3 | Data | NPC placement, buildings, signs and story triggers.[cite:277] |
| [Route 201 events](https://github.com/pret/pokeplatinum/blob/main/res/field/events/events_route_201.json) | 1–3 | Data | First-route characters and coordinate triggers.[cite:277] |
| [Platinum Part 1](https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Platinum/Part_1) | 1 | Walkthrough | Detailed opening chronology.[cite:235] |
| [HGSS opening walkthrough](https://pokedream.com/games/heartgoldsoulsilver/walkthrough/02-cherrygrove.php) | 1 | Walkthrough | Errand, tour, return and rival sequence.[cite:336] |
| [Black/White Nuvema](https://strategywiki.org/wiki/Pok%C3%A9mon_Black_and_White/Nuvema_Town) | 1 | Walkthrough | Starter, two battles and laboratory sequence.[cite:346] |
| [Iwata Asks Black/White](https://pocketmonsters.net/content/Iwata_Asks_BW) | 8 | Interview | Masuda discusses Unova’s hexagonal structure and Manhattan-inspired centre.[cite:328] |
| [Iwata Asks HGSS](https://pocketmonsters.net/index.php/content/Iwata_Asks_HGSS) | 8 | Interview | Official interview transcription with Morimoto and Ishihara.[cite:327] |
| [Portal Test Chamber 00](https://theportalwiki.com/wiki/Portal_Test_Chamber_00) | 1 | Level reference | First chamber’s exact teaching sequence.[cite:360] |
| [Undertale Ruins guide](https://steamcommunity.com/sharedfiles/filedetails/?id=901100978) | 1 | Walkthrough | Switches, dummy, spikes and first encounters.[cite:219] |
| [Stardew Getting Started](https://stardewvalleywiki.com/Getting_Started) | 1, 5 | Documentation | Initial farming loop and starter resources.[cite:353] |
| [Landmarks review](https://link.springer.com/content/pdf/10.1007/s10339-021-01012-x.pdf) | 2 | Academic review | Evidence for placing landmarks on routes and decision points.[cite:297] |
| [Pokémon town tile analysis](https://chrisfrew.in/blog/data-analysis-and-pixel-art-of-towns-and-cities-in-pokemon/) | 3, 6 | Code/article | 16×16 map segmentation and repeated-tile analysis.[cite:369] |
| [Nuzzling Platinum maps](https://nuzzling.github.io/platinum/map.html) | 3 | Map reference | Browsable Platinum location index.[cite:367] |
| [Phaser pixel configuration](https://github.com/phaserjs/phaser/blob/master/changelog/3.11/CHANGELOG-v3.11.md) | 6 | Documentation | Explains antialiasing, nearest-neighbour filtering and whole-pixel rendering.[cite:304] |
| [MDN image rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-rendering) | 6 | Documentation | Browser scaling behaviour for pixel art.[cite:303] |
| [Stardew mobile controls](https://www.cultofmac.com/news/stardew-valley-ios-new-control-options) | 7 | Control reference | Seven touch-control combinations.[cite:320] |
| [Animal Crossing decompilation tracker](https://decomp.dev/projects) | 5, 8 | Code index | Points to an advanced Animal Crossing decompilation.[cite:300] |
| [Nielsen response limits](https://www.nngroup.com/articles/response-times-3-important-limits/) | 1, 7 | UX research | Approximately 0.1-second, 1-second and 10-second attention thresholds.[cite:261] |
| [Nintendo four-step design analysis](https://gigazine.net/gsc_news/en/20160920-super-mario-3d-world-4-step-level-design/) | 1, 8 | Design analysis | Introduction, development, transformation and conclusion structure.[cite:294] |

For responsiveness, movement and object reactions should feel immediate. UX guidance places approximately 0.1 seconds at the threshold for an action feeling directly caused by the user and one second around the limit for uninterrupted navigation flow.[cite:261][cite:263]

# Appendix B — More repository directories

These organisation pages and curated collections are useful because one strong repository often reveals a full family of related tools.

| Directory | What to browse |
|---|---|
| [pret](https://github.com/pret) | Main-series Pokémon and Mystery Dungeon decompilations, plus reverse-engineering tools.[cite:12] |
| [DS Pokémon Hacking](https://github.com/ds-pokemon-hacking) | CTRMap, Gen V scripting, headers, injection tools and format research.[cite:469] |
| [PokéAPI](https://github.com/PokeAPI) | API server, static JSON, schema, sprites, wrappers and tooling.[cite:527] |
| [i18next](https://github.com/i18next) | Core localization, React binding, CLI, loaders and format plugins.[cite:502] |
| [inkle](https://github.com/inkle) | Ink, Inky, inkjs, integrations and samples.[cite:501] |
| [Liberated Pixel Cup](https://github.com/LiberatedPixelCup) | Character generator and related open-asset indexes.[cite:535] |
| [OpenGameArt LPC](https://github.com/OpenGameArt/LiberatedPixelCup) | Original and derivative compatible sprites and tilesets.[cite:530] |
| [Phaser](https://github.com/phaserjs) | Framework, examples, templates and tooling |
| [RexRainbow](https://github.com/rexrainbow) | Extensive Phaser UI, input, behaviour and effect ecosystem |
| [Tuxemon](https://github.com/Tuxemon) | Open monster-RPG game, content and development ecosystem |
| [pokeemerald-expansion](https://github.com/rh-hideout/pokeemerald-expansion) | Mature community expansion and linked tooling.[cite:445] |

# Appendix C — Clone shortlist

Use this only for repositories whose licences and use fit the project. Do not automatically clone copyright-sensitive game decompilations into the production codebase.

```bash
mkdir -p research-repos && cd research-repos

git clone https://github.com/Annoraaq/grid-engine.git
git clone https://github.com/mapeditor/tiled.git
git clone https://github.com/rexrainbow/phaser3-rex-notes.git
git clone https://github.com/YarnSpinnerTool/YarnSpinner.git
git clone https://github.com/inkle/ink.git
git clone https://github.com/inkle/inkjs.git
git clone https://github.com/Tuxemon/Tuxemon.git
git clone https://github.com/qiao/PathFinding.js.git
git clone https://github.com/prettymuchbryce/easystarjs.git
git clone https://github.com/huderlem/porymap.git
git clone https://github.com/huderlem/poryscript.git
git clone https://github.com/grunt-lucas/porytiles.git
git clone https://github.com/BinaryLip/ScheduleViewer.git
git clone https://github.com/djtanner/stardew-schedules.git
git clone https://github.com/OpenGameArt/LiberatedPixelCup.git
git clone https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator.git
```

Research-only checkout area:

```bash
mkdir -p reverse-engineering-research && cd reverse-engineering-research

git clone https://github.com/pret/pokeplatinum.git
git clone https://github.com/pret/pokeheartgold.git
git clone https://github.com/pret/pokediamond.git
git clone https://github.com/pret/pmd-sky.git
git clone https://github.com/ACreTeam/ac-decomp.git
git clone https://github.com/DS-Pokemon-Rom-Editor/DSPRE.git
git clone https://github.com/Trifindo/Pokemon-DS-Map-Studio.git
git clone https://github.com/PlatinumMaster/SwissArmyKnife.git
git clone https://github.com/FrostFalcon/FrostsGen5Editor.git
```

Read every repository’s licence and setup instructions before cloning large data or building anything. Several reverse-engineering projects require a legally obtained game dump and intentionally do not distribute copyrighted game assets.[cite:15][cite:62][cite:480]
