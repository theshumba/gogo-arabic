# Complete Research File: Building Handheld-Quality Top-Down RPG Worlds

**Prepared for:** Melusi Ndoro  
**Target platform:** JavaScript + Phaser, web  
**Research focus:** Pokémon-style top-down exploration, Pokémon Mystery Dungeon, Pokémon Conquest, Animal Crossing-style lived-in worlds, and transferable lessons from adjacent RPGs and life simulations  
**Format:** One self-contained Markdown file  
**Research date:** 28 September 2026

---

## What is inside this file

This document consolidates the entire requested deliverable into one Markdown file:

- **Part A:** A grouped master source table covering decompilations, tools, documentation, engines, articles, talks, map references and communities.
- **Part B:** A topic-by-topic guide for all 11 requested topics, including specific files, folders, pages, data formats and practical implementation guidance.
- **Part C:** A numbers sheet containing sourced measurements and clearly separated prototype recommendations.
- **Part D:** More than 25 hidden or easily missed sources.
- **Part E:** Gaps, uncertainties and concrete next research routes.
- **Part F:** A multilingual search trail.
- A game-by-game coverage matrix for every title or series named in the request.
- A complete Phaser/Tiled technical blueprint, data schemas, validation rules and a staged implementation plan.

## Legal and evidence rules

No ROM, ISO, game-download or leaked internal-material links are included. Decompilation projects listed here generally require the user to supply a legally obtained copy of the relevant game when building or extracting assets. A repository or editor is not treated as proof of a design intention; code shows implementation, while developer interviews and talks are used for intention. Values marked **derived** are arithmetic consequences of sourced specifications. Values marked **prototype** are recommendations for the new game, not claims about the original titles.

---

# Executive findings

The most useful conclusion is that a convincing handheld-style world is not primarily a collection of attractive map images. It is a **data-authored simulation** with five distinct layers:

1. **Spatial data:** map cells, chunks, connections, interiors and warps.
2. **Behavior data:** collision, surface type, directional permissions, elevation and special movement.
3. **Actor data:** spawn state, facing, movement type, interaction script, schedule and persistence.
4. **Event data:** flags, variables, triggers, cutscenes, one-time items and map-state changes.
5. **Presentation data:** tiles, models, sprites, text, camera, sound and effects.

The strongest directly inspectable Pokémon reference stack is `pokeemerald` + Porymap for a complete 2D map pipeline, `pokeplatinum`/`pokeheartgold` + DSPRE/Pokémon DS Map Studio for DS field systems, CTRMap-CE/SwissArmyKnife for Gen V, and `pmd-sky` + SkyTemple for Mystery Dungeon. The strongest public Animal Crossing code source is the GameCube `ac-decomp`; public Wild World and New Leaf work is much thinner. Stardew Valley provides the clearest documented data grammar for schedules.

For the Phaser project, the practical architecture is: **Tiled for authoring, JSON for interchange, custom validation before loading, integer logical grid coordinates, visual tweens for movement, an independent behavior grid, a command-based event interpreter, deterministic warp pairs, and schedule-driven NPCs.**

---

# Game-by-game coverage matrix

Topic numbers: **1** world scale; **2** layout; **3** collision; **4** doors/warps; **5** movement/camera; **6** NPC life; **7** visuals; **8** text/UI; **9** scripting; **10** sound/feel; **11** architecture/pipeline.

| Game or series | Best lessons | Topics | Best public route | Evidence strength |
|---|---|---:|---|---|
| Pokémon Red/Blue | Block maps, collision lists, warps, object events, text economy | 1,3,4,5,6,7,8,9,11 | [pokered](https://github.com/pret/pokered), [Data Crystal R/B](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_Red_and_Blue) | Strong code/data |
| Pokémon Yellow | Gen I refinements, follower/event behavior | 3–9,11 | [pokeyellow](https://github.com/pret/pokeyellow) | Strong code |
| Pokémon Gold/Silver | Time systems, map events, daily variation | 1,3–11 | [pokegold](https://github.com/pret/pokegold), pokecrystal ecosystem | Strong code |
| Pokémon Crystal | Time-of-day presentation, phone/events, map scripts | 1,3–11 | [pokecrystal](https://github.com/pret/pokecrystal) | Strong code |
| Pokémon Ruby/Sapphire | Gen III map headers, layouts, weather, events | 1–11 | [pokeruby](https://github.com/pret/pokeruby), Porymap | Strong code/tools |
| Pokémon Emerald | Best readable full 2D Pokémon field system | 1–11 | [pokeemerald](https://github.com/pret/pokeemerald), Porymap | Very strong |
| FireRed/LeafGreen | Gen III Kanto layout and border differences | 1–11 | [pokefirered](https://github.com/pret/pokefirered), Porymap | Very strong |
| Diamond/Pearl | DS matrix-based field structure and 3D-on-2D rendering | 1,3–9,11 | [pokediamond](https://github.com/pret/pokediamond), DSPRE | Medium/strong |
| Platinum | DS field refinements, map matrix, scripts | 1,3–9,11 | [pokeplatinum](https://github.com/pret/pokeplatinum), DSPRE | Strong and improving |
| HeartGold/SoulSilver | Dense remake world, followers, schedules/time, DS maps | 1–11 | [pokeheartgold](https://github.com/pret/pokeheartgold), DSPRE | Strong and improving |
| Black/White | Gen V zones, map containers, dynamic presentation | 1,3–9,11 | CTRMap-CE, SwissArmyKnife, DS Pokémon Hacking docs | Medium; no comparable complete decomp verified |
| Black 2/White 2 | Gen V entities, warps, scripts, seasonal assets | 1,3–9,11 | SwissArmyKnife, Frost’s BW2 Editor, CTRMap-CE | Medium/strong tools |
| X/Y | 3D town readability, camera staging, modern field transitions | 1–8,10,11 | Public modding research; no complete public decomp verified | Thin |
| Brilliant Diamond/Shining Pearl | Unity-era recreation of Sinnoh, modern data/mod pipeline | 1–9,11 | Public modding communities and Unity asset research | Thin/fragmented |
| PMD Red/Blue Rescue Team | Grid dungeon movement and procedural floors | 1,3,5,6,7–11 | [pmd-red](https://github.com/pret/pmd-red), SkyTemple-related research | Strong for Red; mixed for Blue |
| PMD Explorers Time/Darkness/Sky | Procedural generation, dungeon rhythm, scripts and UI | 1,3,5–11 | [pmd-sky](https://github.com/pret/pmd-sky), SkyTemple, ExplorerScript | Very strong |
| PMD Gates to Infinity | 3D PMD presentation and town/dungeon split | 1,5–11 | Community research; no equivalent mature decomp verified | Thin |
| Pokémon Conquest | Tile tactics, kingdom screens, event scripting | 2,3,5–9,11 | [RanseiLink](https://github.com/Deijin27/RanseiLink) | Medium data, thin engine detail |
| Pokémon Ranger | Stylus UI, field interaction, event-driven maps | 3–10,11 | pret lists Shadows of Almia project; manuals and DS research | Partial |
| Pokémon Colosseum/XD | Hub/interior staging, 3D RPG transitions | 1,2,4–10,11 | pret Colosseum multiboot only; broader code work unverified | Thin |
| Animal Crossing GameCube | Acre towns, persistent actors, events, routines and ambience | 1,2,5–11 | [ac-decomp](https://github.com/ACreTeam/ac-decomp) | Very strong public code |
| Animal Crossing Wild World | Compact DS village, schedules and social routines | 1,2,5–11 | WildEdit, save research, community archives | Thin |
| Animal Crossing City Folk | Larger social spaces and city hub | 1,2,5–11 | Save/mod research and community documentation | Thin |
| Animal Crossing New Leaf | Mayor-driven town changes, villager persistence | 1,2,5–11 | ACNL Research, ACNL REditor, ACNLWA-Decomp | Partial/experimental |
| Animal Crossing New Horizons | Outdoor editing, island zoning, modern ambience | 1,2,5–11 | Modding/data tools and talks; proprietary engine | Fragmented |
| Harvest Moon / Story of Seasons | Daily schedules, festivals, farm/town rhythm | 1,2,4–11 | Wikis, fan tools, Japanese guides and community research | Fragmented |
| Rune Factory | Schedules plus combat/dungeon integration | 1–11 | Fan wikis, modding research, Japanese searches | Fragmented |
| Stardew Valley | Explicit schedule grammar, events, Tiled-like maps | 1–11 | Official/community modding wiki, SMAPI ecosystem | Strong documentation |
| Fantasy Life | Role-linked hubs, NPC routine and quest density | 1,2,4–11 | Community wikis and 3DS research | Thin |
| Dokapon | Board-like spatial pacing and event tiles | 1,2,3,5,9–11 | Fan documentation and video/map study | Thin |
| My Time at Portia | 3D schedules and town simulation | 1,2,5–11 | Developer/community docs and modding | Medium, less transferable technically |
| Zelda: A Link to the Past | Screen composition, gating, secrets, layered collision | 1–5,7,9–11 | Zelda reverse engineering and map archives | Strong |
| Link’s Awakening / Oracle | Compact screen-scale composition, overworld gating | 1–5,7–11 | Disassemblies/community docs/map archives | Strong/medium |
| The Minish Cap | Surface behavior, action-readable space, area metadata | 1–5,7,9–11 | [zeldaret/tmc](https://github.com/zeldaret/tmc), generated docs | Strong and improving |
| Phantom Hourglass | DS 3D field, touch movement, island/dungeon structure | 1–5,7–11 | [zeldaret/ph](https://github.com/zeldaret/ph) | WIP |
| Spirit Tracks | Rail-world pacing, DS field and interior structure | 1,2,4–11 | Community research; no equally mature public project verified | Thin |
| EarthBound | Town scale, encounter staging, text and humor | 1,2,5–11 | Data documentation, maps and disassemblies | Medium |
| Mother 3 | Dense event scripting, animation and town change | 1,2,5–11 | Fan translation technical history and data research | Medium |
| Golden Sun | Layered towns, puzzles, camera and field abilities | 1–5,7–11 | Map/data research and fan tools | Fragmented |
| Mario & Luigi | Isometric readability, movement verbs and responsive animation | 2,3,5,7–11 | Reverse engineering, maps and animation study | Fragmented |
| Dragon Quest DS / IX | Town/interior rhythm, NPC dialogue-state changes | 1,2,4–11 | Modding tools, maps and wikis | Fragmented |
| Final Fantasy GBA/DS | Tile maps, event scripts and remake pipelines | 1–5,7–11 | Disassemblies/tools vary by title | Mixed |
| Chrono Trigger | Era-based world changes, compact event-rich maps | 1,2,4–11 | Data docs, editors and map references | Strong community research |
| Secret of Mana | Connected field zones, action collision and layering | 1–5,7,9–11 | Editors, maps and reverse engineering | Medium |
| Temtem | Modern creature-RPG route/town flow | 1,2,4–10 | Developer communications and observation | Proprietary/thin code |
| Coromon | Modern pixel creature-RPG presentation and QoL | 1–11 | Interviews, modding and direct measurement | Medium design, thin code |
| Cassette Beasts | Open-zone navigation and modern pixel/3D mix | 1–11 | Developer talks/interviews and Godot community | Medium design |
| Monster Sanctuary | Metroidvania gating in monster RPG | 1–5,7–11 | Developer interviews and Unity community | Medium design |
| Nexomon | Mobile/web-friendly creature-RPG maps and UI | 1,2,4–10 | Observation and community data | Thin code |
| Undertale / Deltarune | Event density, collision simplicity, text timing | 2–5,7–11 | GameMaker data/modding research | Strong community research |
| Eastward | Dense environmental composition and cinematic scripting | 1,2,4–11 | Interviews and map observation | Medium design |
| Octopath Traveler | HD-2D layering, lighting and camera | 2,5,7,8,10,11 | Unreal/Acquire interviews and talks | Strong visual design, proprietary code |
| Sea of Stars | Modern pixel scale, traversal readability, lighting | 1–5,7–11 | Developer blogs/interviews | Medium design |
| Chained Echoes | Compact JRPG world structure and route density | 1,2,4–11 | Developer interviews and observation | Medium design |
| Pokémon Uranium / Insurgence | Fan production pipelines and RPG Maker constraints | 1–11 | Public fan-engine/community docs where legal | Medium |

---

# Part A — Master source table

## A1. Decompilations and disassemblies

| Name and link | Games | Topics | Type | Language/format | Completeness/activity | Visibility | Why it is worth your time |
|---|---|---:|---|---|---|---|---|
| [pret organisation](https://github.com/pret) | Pokémon GB–DS and selected spin-offs | 1–11 | Decomp hub | C, C++, assembly, Python | Active in 2026 | Famous | Canonical index for readable Pokémon code projects. |
| [pokered](https://github.com/pret/pokered) | Red/Blue | 1,3–9,11 | Disassembly | SM83 assembly | Mature/buildable | Very popular | Small enough to understand complete classic map/event flow. |
| [pokeyellow](https://github.com/pret/pokeyellow) | Yellow | 3–9,11 | Disassembly | SM83 assembly | Mature/active | Popular | Adds follower and event refinements to Gen I. |
| [pokegold](https://github.com/pret/pokegold) | Gold/Silver | 1,3–11 | Disassembly | SM83 assembly | Mature | Popular | Useful bridge into Crystal’s time-aware systems. |
| [pokecrystal](https://github.com/pret/pokecrystal) | Crystal | 1,3–11 | Disassembly | SM83 assembly | Mature/active | Very popular | Best classic source for time, phone, maps and events. |
| [pokeruby](https://github.com/pret/pokeruby) | Ruby/Sapphire | 1–11 | Decompilation | C/ARM assembly | Mature | Popular | Documents the first Gen III field architecture. |
| [pokeemerald](https://github.com/pret/pokeemerald) | Emerald | 1–11 | Decompilation | C/ARM assembly | Mature/active | Very popular | Best complete readable 2D Pokémon overworld. |
| [pokefirered](https://github.com/pret/pokefirered) | FRLG | 1–11 | Decompilation | C/ARM assembly | Mature/active | Very popular | Kanto layouts plus Gen III systems and border differences. |
| [pokediamond](https://github.com/pret/pokediamond) | Diamond/Pearl | 1,3–9,11 | Decompilation | C/ARM assembly | WIP/active | Specialist | Direct DS field-system source. |
| [pokeplatinum](https://github.com/pret/pokeplatinum) | Platinum | 1,3–9,11 | Decompilation | C/ARM assembly | WIP/active | Specialist/popular | Strong DS map, field, script and data reference. |
| [pokeheartgold](https://github.com/pret/pokeheartgold) | HGSS | 1–11 | Decompilation | C/ARM assembly | WIP/active | Specialist/popular | Important for followers, matrix maps and remade world density. |
| [pmd-red](https://github.com/pret/pmd-red) | PMD Red Rescue Team | 1,3,5–11 | Decompilation | C/ARM assembly | Public WIP | Specialist | Procedural dungeon and PMD movement source. |
| [pmd-sky](https://github.com/pret/pmd-sky) | Explorers of Sky | 1,3,5–11 | Decompilation | C/ARM assembly | Public WIP | Specialist | PMD dungeon, script and UI systems. |
| [pokeranger2](https://github.com/pret) | Ranger: Shadows of Almia | 3–11 | Decomp project listed by pret | DS C/C++/assembly | WIP | Obscure | Rare public route into Ranger systems; use pret index to locate current repo/channel. |
| [zeldaret/tmc](https://github.com/zeldaret/tmc) | The Minish Cap | 1–5,7,9–11 | Decompilation | C/assembly | WIP/active | Popular specialist | Action-readable surfaces, map metadata and area systems. |
| [zeldaret/ph](https://github.com/zeldaret/ph) | Phantom Hourglass | 1–5,7–11 | Decompilation | C++/assembly | Early WIP | Obscure | Rare clean-room DS Zelda field research. |
| [ac-decomp](https://github.com/ACreTeam/ac-decomp) | Animal Crossing GCN | 1,2,5–11 | Decompilation | C/C++ | Highly developed/active | Specialist | Best code source for acres, villagers, events and town persistence. |
| [ACNLWA-Decomp](https://github.com/andrigamerita/ACNLWA-Decomp) | New Leaf WA | 6,8–11 | Experimental decomp | C/C++ research | Early/partial | Very obscure | Rare code-oriented New Leaf work. |

## A2. Map, data and script tools

| Name and link | Games | Topics | Type | Language/format | Completeness/activity | Visibility | Why it is worth your time |
|---|---|---:|---|---|---|---|---|
| [Porymap](https://github.com/huderlem/porymap) | Gen III decomp projects | 1–4,6,7,9,11 | Map editor | C++/Qt | Mature | Popular | Real production-style maps, events, connections, collision and tilesets. |
| [Porymap manual](https://huderlem.github.io/porymap/manual/introduction.html) | Gen III | 1–4,6,7,9,11 | Documentation | Web manual | Maintained | Specialist | Explains editor concepts and file interaction. |
| [DSPRE](https://github.com/DS-Pokemon-Rom-Editor/DSPRE) | D/P/Pt/HGSS | 1,3–9,11 | DS editor | C# | Active | Popular specialist | Maps, collision, permissions, matrices, events, scripts, camera and headers. |
| [Pokémon DS Map Studio](https://github.com/Trifindo/Pokemon-DS-Map-Studio) | Gen IV/V | 1–3,7,11 | Map modeller/editor | Java | Usable, less active | Niche | Grid-like authoring that exports DS 3D map models. |
| [CTRMap-CE](https://github.com/ds-pokemon-hacking/CTRMap-CE) | Gen V | 1,3,4,6,7,9,11 | Level editor | Java | Community WIP | Niche | Zones, maps, entities and plug-in architecture. |
| [SwissArmyKnife](https://github.com/PlatinumMaster/SwissArmyKnife) | B/W/B2/W2 | 1,3,4,6,9,11 | Data editor | C# | B2/W2 strongest | Obscure | Map containers, scripts, headers, entities, triggers and warps. |
| [Frost’s BW2 Editor](https://github.com/FrostFalcon/FrostsBW2Editor) | B2/W2 | 4,6,8,9,11 | General editor | C# | Specialist | Obscure | Overworld, NPC, script and text work. |
| [SkyTemple](https://github.com/SkyTemple/skytemple) | Explorers of Sky | 1,3–9,11 | ROM/editor framework | Python/Rust | Active/mature | Popular specialist | GUI map/script tools plus debugger integration. |
| [skytemple-files](https://github.com/SkyTemple/skytemple-files) | Explorers of Sky | 1,3–9,11 | Format library | Python | Active | Niche | Programmatic access to PMD formats. |
| [ExplorerScript](https://github.com/SkyTemple/ExplorerScript) | Explorers of Sky | 9,11 | Script language/compiler | Python/toolchain | Active | Niche | Human-readable cutscene scripting and decompilation. |
| [SkyTemple SSB debugger](https://github.com/SkyTemple/skytemple-ssb-debugger) | Explorers of Sky | 6,9,11 | Script debugger | Python | Public | Obscure | Runtime inspection of event scripts. |
| [RanseiLink](https://github.com/Deijin27/RanseiLink) | Pokémon Conquest | 6,9,11 | Editor/automation | .NET/Lua | Working niche tool | Very obscure | Best public Conquest data and automation entry point. |
| [WildEdit](https://github.com/Universal-Team/WildEdit) | Wild World | 1,2,6,11 | Save editor | C++ | Discontinued WIP | Very obscure | Concrete Wild World save/map structure lead. |
| [ACNL Research](https://github.com/Slattz/ACNL_Research) | New Leaf | 1,6,9,11 | Research notes | Markdown/code | Archived | Obscure | Reverse-engineered save and internal behavior notes. |
| [ACNL REditor](https://github.com/Slattz/ACNL_REditor) | New Leaf | 1,6,9,11 | ROM editor | C++ | Archived WIP | Obscure | Locates patchable New Leaf data. |
| [Tiled](https://github.com/mapeditor/tiled) | Engine-neutral | 1–4,6,7,9,11 | Map editor | C++/Qt, JSON/TMX | Mature/active | Very popular | Best authoring front end for the Phaser implementation. |

## A3. Data documentation and format references

| Name and link | Games | Topics | Type | Format | Status | Visibility | Why it matters |
|---|---|---:|---|---|---|---|---|
| [Data Crystal: Pokémon R/B](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_Red_and_Blue) | R/B | 1,3–9,11 | Data docs | Wiki | Long-lived | Niche | Map, RAM and object-data starting point. |
| [R/B RAM map](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_Red_and_Blue/RAM_map) | R/B | 1,3,6,7,11 | Data docs | Wiki | Maintained | Obscure | Dimensions, block data, collision pointers and sprite footprint. |
| [Data Crystal: Gen III](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_3rd_Generation) | R/S/E/FRLG | 1,3,7,11 | Format docs | Wiki | Long-lived | Niche | Layout fields, metatile/attribute packing and borders. |
| [pret project index](https://pret.github.io/) | Pokémon projects | 1–11 | Project index | Website | Current | Specialist | Lists current clean-room projects and public channels. |
| [DS Pokémon Hacking docs](https://ds-pokemon-hacking.github.io/docs/) | Gen IV/V | 1,3,4,6,7,9,11 | Format/tool docs | Website | Active | Niche | Strong Gen V workflow and data-format route. |
| [Stardew schedule data](https://stardewvalleywiki.com/Modding:Schedule_data) | Stardew | 6,9,11 | Data specification | Wiki | Detailed | Popular niche | Explicit schedule selection and route grammar. |
| [Stardew NPC data](https://stardewvalleywiki.com/Modding:NPC_data) | Stardew | 6,8,9,11 | Data specification | Wiki | Detailed | Popular niche | NPC identity, social data, appearance and schedules. |
| [Minish Cap generated docs](https://zeldaret.github.io/tmc/) | Minish Cap | 1–5,7,9–11 | Generated docs | Doxygen/site | Active | Obscure | Searchable symbols, map metadata and surfaces. |
| [Phaser Tilemap docs](https://docs.phaser.io/api-documentation/class/tilemaps-tilemap) | New game | 1,3,7,11 | API docs | Website | Current | Popular | Tiled JSON, layers, properties and collision. |
| [Phaser Tile docs](https://docs.phaser.io/api-documentation/class/tilemaps-tile) | New game | 3,7,11 | API docs | Website | Current | Niche | Directional faces, callbacks and custom properties. |

## A4. Engine recreations and production frameworks

| Name and link | Coverage | Topics | Type | Language | Status | Why it matters |
|---|---|---:|---|---|---|---|
| [pokeemerald-expansion](https://github.com/rh-hideout/pokeemerald-expansion) | Modern Gen III projects | 1–11 | Development base | C | Very active | Shows how a readable decomp becomes a practical content-production base. |
| [Phaser](https://github.com/phaserjs/phaser) | Browser games | 1–11 | Engine | JavaScript/TypeScript | Active | Target runtime for the new game. |
| [Tiled](https://github.com/mapeditor/tiled) | Tile worlds | 1–4,6,7,9,11 | Editor | C++/Qt | Active | Open authoring pipeline and JSON/TMX formats. |
| [Dungeon Mystery](https://epicyoshimaster.github.io/dungeon-mystery/) | PMD dungeon generation | 1,3,11 | Algorithm recreation | TypeScript | Small public project | Directly transferable procedural-generation study. |
| [SkyTemple c-of-time](https://github.com/SkyTemple/c-of-time) | Explorers of Sky | 9,11 | Code injection/dev environment | C/tooling | Specialist | Shows how PMD behavior can be extended and tested. |

## A5. Visual references, talks and communities

| Name and link | Coverage | Topics | Type | Format/language | Visibility | Why it matters |
|---|---|---:|---|---|---|---|
| [VGMaps](https://vgmaps.com/) | Many listed games | 1,2,7 | Map archive | Images/site | Known but underused analytically | True-scale layout measurement and route comparison. |
| [VGMaps DS Atlas](https://vgmaps.com/Atlas/DS/index.htm) | DS games | 1,2,7 | Map archive | Images/site | Niche | DS-era map reference. |
| [The Spriters Resource](https://www.spriters-resource.com/) | Many games | 2,7,8 | Visual archive | Images/site | Popular | Sprite, tile and UI scale study. |
| [PokéCommunity](https://www.pokecommunity.com/) | Pokémon hacking | 1–11 | Forum/community | Forum | Popular | Decomp tutorials, tool archaeology and practical workflows. |
| [Project Pokémon](https://projectpokemon.org/) | Pokémon research | 1,3,4,6,7,9,11 | Forum/community | Forum/wiki | Popular specialist | DS/3DS data formats and tool discussions. |
| [TCRF](https://tcrf.net/) | Many games | 7–11 | Research wiki | Wiki | Popular specialist | Unused/debug content that can reveal data structures and development changes. |
| [CEDEC Pokémon audio report](https://www.4gamer.net/games/256/G025650/20230825014/) | Pokémon | 6,10,11 | Conference report | Japanese | Niche internationally | Environmental sound and immersion. |
| [Pokémon interview index](https://note.com/anacon11/n/nf81add1aa7a1) | Pokémon series | 2,7,10,11 | Curated index | Japanese | Obscure outside Japan | Route into archived first-hand developer interviews. |
| [zeldaret](https://github.com/zeldaret) | Zelda series | 1–11 | Community hub | GitHub/Discord links | Specialist | Clean-room Zelda engine research. |
| [SkyTemple](https://skytemple.org/) | PMD | 1,3–11 | Community hub | Website/GitHub | Specialist | Tools, docs, blog and public development community. |

---
# Part B — Topic-by-topic guide

## Topic 1 — World scale and structure

### Best sources

1. [`pokeemerald`](https://github.com/pret/pokeemerald): complete Gen III map/runtime structure.
2. [Porymap](https://github.com/huderlem/porymap): visual editing of layouts, events and connections.
3. [`pokeheartgold`](https://github.com/pret/pokeheartgold): DS headers, matrices and field structure.
4. [DSPRE](https://github.com/DS-Pokemon-Rom-Editor/DSPRE): visual inspection of DS matrices, maps and headers.
5. [CTRMap-CE](https://github.com/ds-pokemon-hacking/CTRMap-CE) and [SwissArmyKnife](https://github.com/PlatinumMaster/SwissArmyKnife): Gen V zone/container architecture.
6. [VGMaps](https://vgmaps.com/): true-scale visual references for measurement.
7. [`ac-decomp`](https://github.com/ACreTeam/ac-decomp): Animal Crossing acre/chunk world organization.
8. [`pmd-sky`](https://github.com/pret/pmd-sky) and SkyTemple: dungeon floor and hub structure.

### Exact places to inspect

**Gen III Pokémon**

```text
data/maps/<MapName>/map.json
data/maps/<MapName>/header.inc
data/maps/<MapName>/events.inc
data/maps/<MapName>/scripts.pory
data/maps/<MapName>/connections.inc
data/layouts/
include/global.fieldmap.h
src/fieldmap.c
src/overworld.c
asm/macros/map.inc
```

The per-map files show authored content; `MapHeader`, `MapLayout`, `MapEvents` and map-connection structures show the runtime contract. `src/fieldmap.c` is the key place for virtual-map initialization, border handling and connected edges.

**DS Pokémon**

```text
pokeheartgold/include/map_header.h
pokeheartgold/src/map_header.c
pokeheartgold/src/data/map_headers.h
pokeheartgold/fielddata/mapmatrix/
```

Use DSPRE beside the code to understand which archive or record corresponds to map models, permissions, collision, events, scripts and matrix placement.

**Gen V**

Inspect the zone and map-container classes in SwissArmyKnife and CTRMap-CE. Use the DS Pokémon Hacking Gen V guides to trace matrices, map containers, permission data, building placement, models and seasonal textures. Gen V public tooling is currently more mature than a verified, complete, `pokeemerald`-quality public decompilation.

### Concrete scale facts

- Game Boy and Game Boy Color output is **160×144 pixels**. With 8×8 hardware tiles, the visible field is **20×18 hardware tiles**.
- Game Boy Advance output is **240×160 pixels**. With a 16×16 logical overworld cell, the raw view is **15×10 logical cells**.
- Nintendo DS screens are **256×192 pixels** each. That equals **32×24 8×8 hardware tiles** or a derived **16×12 16×16-cell frame**.
- Gen III movement uses 16×16 logical map cells composed from smaller 8×8 hardware tiles.
- Data Crystal documents an example Gen III layout of **24×20 map cells** and a **2×2-cell border** for R/S/E.

### How to measure a world correctly

Map width and height are not enough. For every map, compute:

```text
width_cells
height_cells
total_cells
walkable_cells
walkable_ratio
critical_path_steps
shortest_exit_to_exit_steps
branch_count
dead_end_count
warp_count
NPC_count
interactable_count
encounter_cells
visible_landmark_count
```

For a town, also measure building frontage, door-to-path distance, average building gap and steps from entrance to landmark. For a route, measure corridor width, encounter percentage, rest pockets, optional loops and steps between meaningful decisions.

### Transferable rule

Use **travel time and decisions**, not square area, as the principal scale. A narrow 50-step route with three turns, one optional item loop and a landmark reveal can feel larger than a visually wide but empty map.

## Topic 2 — Layout and placement

### Best sources

- Full-map references from VGMaps and The Spriters Resource.
- Porymap plus `pokeemerald/data/maps/` for editable and source representations.
- `ac-decomp` for acre-based town composition.
- Minish Cap decompilation and map references for action-readable enclosure.
- Stardew Valley maps and schedules for the relationship between space and daily routines.
- Pokémon developer interviews and CEDEC/GDC-level design material for intent.

### Practical town anatomy

A strong small settlement normally needs:

- One dominant landmark or civic function.
- One primary path joining the major entrances.
- One secondary loop or shortcut.
- A readable edge made from water, cliffs, trees, fences or buildings.
- A quieter residential pocket.
- A service cluster or commercial node.
- At least one optional interaction away from the critical path.
- One visible but inaccessible or future-facing element when gating is useful.

This is a synthesis for production, not a claim that every reference game follows the same formula.

### Building placement checklist

- Put the door on the side that faces the player's natural approach.
- Align important doors with path widening, signs, lamps or contrasting ground.
- Leave enough foreground space for the full player sprite and an NPC to stand without occlusion.
- Use tighter gaps for residential intimacy and wider gaps around civic landmarks.
- Avoid placing several visually identical façades at equal spacing unless uniformity is intentional.
- Give each enterable building at least one distinguishing cue: door treatment, sign, path spur, window lighting, NPC use or unique silhouette.

### Guidance through enclosure

| Element | Guidance function |
|---|---|
| Trees/hedges | Soft organic wall; can hide secrets or imply wilderness. |
| Fences | Permeable visual boundary; indicates ownership and controlled access. |
| Water | Strong barrier and landmark; creates bridges as natural funnels. |
| Cliffs | Elevation boundary; supports ledges, stairs and overlooks. |
| Buildings | Hard edge plus destination; can form streets and plazas. |
| Flowers/lamps/signs | Low-cost path reinforcement without blocking movement. |
| Tall grass | Marks risk/reward territory and creates texture distinct from roads. |

### Decoration-density method

For each reference map, divide the map into 10×10-cell samples and count:

- Decorative nonblocking props.
- Interactive props.
- Animated tiles.
- Signs and lamps.
- Flowers and plants.
- Empty traversable cells.

Report decorations per 100 visible cells and interactables per 100 walkable cells. This normalizes differently sized maps.

### Sightlines and landmarks

At each entrance, capture what the player can see without moving. The first frame should communicate at least one of:

- The main route.
- A destination silhouette.
- An NPC or moving element.
- A contrasting terrain feature.
- An unreachable reward or future path.

If all important destinations are hidden behind foreground objects or orthogonal turns, the player receives no immediate spatial promise.

### Interiors

Interiors commonly use a larger functional scale than their exterior footprint. Treat that as a deliberate abstraction. Use the extra space for navigation clarity, furniture interaction and NPC blocking margins. A practical small interior starts around 8×6 to 12×10 logical cells, but these are prototype ranges, not sourced universal values.

## Topic 3 — Walkable areas and collision

### Best sources

- `pokeemerald/src/fieldmap.c`
- `pokeemerald/src/event_object_movement.c`
- Gen III metatile-behavior constants and Data Crystal format pages.
- DSPRE collision and permission editors.
- Gen V permission files and map-container documentation.
- Minish Cap surface mappings.
- Phaser Tilemap and Tile APIs.

### Required separation

Never use the visible tile image as the sole source of collision. Keep a dedicated logical behavior grid.

```ts
interface CellBehavior {
  blocked: boolean;
  elevation: number;
  surface: 'floor'|'grass'|'water'|'sand'|'ice'|'bridge'|'ledge'|'stairs';
  enterMask: number;       // N=1, E=2, S=4, W=8
  exitMask: number;
  forcedDirection?: 'N'|'E'|'S'|'W';
  encounterTable?: string;
  footstepSet?: string;
  warpId?: string;
  scriptId?: string;
  flags?: string[];
}
```

Phaser parses Tiled JSON, including layers, object layers, tilesets and custom tile properties. Its collision API can enable collision based on a property such as `{ collides: true }`; imported tile objects can also carry directional faces, callbacks and other custom properties.

### Special-tile logic

| Tile behavior | Minimum data |
|---|---|
| Ledge | Allowed exit direction; landing cell; jump animation/SFX. |
| Tall grass | Walkable; encounter table; rustle effect; surface sound. |
| Water | Movement-mode requirement; shore transition rules. |
| Ice | Forced continuation direction until blocker/normal cell. |
| Sand | Surface sound/particles; optional speed modifier. |
| Stairs | Elevation change, facing constraint, optional camera adjustment. |
| Bridge | Elevation/channel identity so over- and under-paths do not collide. |
| Doorway | Activation direction, warp ID, transition profile. |
| Slope | Directional permissions plus visual/elevation interpolation. |

### Elevation model

For simple multi-level maps, each cell has an integer elevation. Actors interact only with blockers and actors on the same elevation unless a special connector says otherwise. Bridges need an additional traversal channel because two paths may occupy the same x/y location at different heights.

```text
position = (mapId, x, y, elevation, channel)
```

### Anti-stuck rules

- Reserve the destination before visual movement begins.
- Ensure every spawn and return warp lands on a valid, reachable cell.
- Run flood fill for every required story-state configuration.
- Ensure one-way ledges never trap the player away from all exits.
- Provide reset behavior for movable-object puzzles.
- Prevent NPC wander regions from blocking a sole doorway.
- Keep at least one-cell clearance around essential interactables unless facing interaction is explicitly supported.

## Topic 4 — Doors, warps and enterable buildings

### Best sources

- Gen III `events.inc`, `map.json`, `asm/macros/map.inc`.
- Porymap event editor.
- DSPRE event and warp editor.
- SwissArmyKnife zone entities.
- Stardew map coordinates and schedule destinations.

### Warp data contract

```json
{
  "id": "harbor.mart.enter",
  "source": {
    "map": "harbor",
    "x": 12,
    "y": 8,
    "activation": "step",
    "requiredFacing": "north"
  },
  "destination": {
    "map": "mart.small.01",
    "x": 4,
    "y": 7,
    "facing": "north"
  },
  "returnWarp": "harbor.mart.exit",
  "transition": "doorFade",
  "condition": "flags.martOpen",
  "onFail": "scripts.harbor.martLocked"
}
```

### Door sequence

1. Reject movement into the closed-door cell.
2. Confirm the player's facing and activation condition.
3. Lock input.
4. Play door-open animation and sound.
5. Advance the player into or under the doorway.
6. Fade or mask the screen.
7. Load destination map and actors.
8. Place player on the destination spawn with exact facing.
9. Fade in.
10. Unlock input.

### Enterable versus decorative buildings

Use data and visual language together:

- Enterable: valid warp, distinct door, reachable path, sign or NPC usage, optionally lit windows.
- Decorative: no warp; subdued or blocked doorway; no path spur; background-oriented placement.
- Locked now: normal entrance treatment plus interaction response explaining the state.
- Opens later: stable warp ID with a condition, not a duplicate building.

### Validation

Every warp should pass these checks:

```text
source map exists
destination map exists
source coordinate in bounds
destination coordinate in bounds
destination cell walkable
return warp exists when required
return destination points near original entrance
condition and failure script resolve
transition profile exists
```

## Topic 5 — Movement and camera

### Best sources

- `pokeemerald/src/field_player_avatar.c`
- `pokeemerald/src/event_object_movement.c`
- movement action function tables.
- `pmd-sky` and SkyTemple for dungeon movement.
- Phaser camera documentation.
- TAS frame-step communities for measured timing, used cautiously.

### Movement state machine

```text
IDLE
  -> TURNING
  -> STEPPING
  -> ARRIVING
  -> IDLE

IDLE
  -> BLOCKED_BUMP
  -> IDLE

STEPPING
  -> SPECIAL_MOVE (ledge, slide, surf transition)
  -> ARRIVING
```

Logical state should use integer cells. Rendering interpolates between cell centers, but collision and events commit at explicit phases.

### Input rules

- Fresh perpendicular press: face the direction first.
- Continued hold: start a step after a short turning threshold.
- Same-direction press while idle: begin immediately if permitted.
- During a step: store at most one next direction.
- Opposite-direction press: do not reverse halfway through a committed step.
- Interaction checks the cell in front at the actor’s current elevation/channel.

### Prototype timings

These are recommended starting points, not original-game measurements:

| Action | Prototype at 60 FPS |
|---|---:|
| Walk one cell | 12–16 frames |
| Run one cell | 6–8 frames |
| Turn in place | 3–6 frames before hold-to-move |
| Blocked bump | 2–4 frames |
| Ledge hop | 14–22 frames |
| Door transition | 250–450 ms total excluding load |

### Camera rules

- Use an internal low-resolution canvas and integer scale.
- Round camera output positions to whole pixels.
- Begin with camera locked to the player’s center.
- Clamp the camera to map bounds; small maps can center inside the viewport.
- During a connected-map transition, update bounds without a visible snap.
- Use scripted camera pans only for landmarks, events or reveals.
- Avoid soft smoothing if it produces fractional sampling or weakens grid responsiveness.

### Movement modes

Treat walking, running, biking, surfing and sliding as movement profiles sharing the same grid authority:

```ts
interface MovementProfile {
  stepDurationMs: number;
  canEnter: string[];
  acceleration?: number;
  forcedContinuation?: boolean;
  animationSet: string;
  footstepSet?: string;
}
```

## Topic 6 — Characters and life in the world

### Best sources

- Gen III object-event macros and movement code.
- `pokeheartgold` object/follower systems.
- `ac-decomp` actor, event and schedule-related code.
- Stardew schedule and NPC data documentation.
- ACNL Research and ACNLWA-Decomp.
- WildEdit as a Wild World data lead.

### NPC placement schema

```json
{
  "id": "fisher.ina",
  "sprite": "ina",
  "defaultSpawn": {
    "map": "harbor",
    "x": 18,
    "y": 11,
    "elevation": 0,
    "facing": "west"
  },
  "movement": {
    "type": "wanderBox",
    "radiusX": 3,
    "radiusY": 2,
    "pauseRangeMs": [900, 2600],
    "turnChance": 0.35
  },
  "schedule": "schedules.ina.default",
  "script": "npc.ina.default",
  "condition": "!flags.inaMoved",
  "solid": true
}
```

### Movement types

- Static and facing one direction.
- Static with random turns.
- Wander in a rectangle.
- Wander in a connected-region mask.
- Fixed patrol route.
- Schedule route between anchors.
- Look-at-player within radius.
- Follow actor/player.
- Trainer-like line-of-sight approach.
- Script-controlled cutscene movement.

### Trainer reaction sequence

1. Scan a direction across permitted line-of-sight cells.
2. Stop if terrain or actor blocks vision.
3. On detecting player, lock both actors.
4. Display reaction icon.
5. Wait for icon timing.
6. Walk trainer to the interaction cell.
7. Face player.
8. Launch dialogue/battle/event.
9. Persist resolved state if one-time.

### Schedule model

Stardew’s documented classic schedule records route entries as:

```text
<time> [location] <tileX> <tileY> [facing] [animation] [dialogue]
```

A schedule selector may consider exact date, season, weekday, relationship state, festival, weather and other conditions. That is a highly transferable approach.

```json
{
  "id": "ina.weekday.clear",
  "condition": "weekday && weather == 'clear'",
  "stops": [
    {"time":"07:20", "map":"harbor_house", "x":5, "y":6, "facing":"south"},
    {"time":"09:10", "map":"harbor", "x":18, "y":11, "facing":"west", "activity":"fish"},
    {"time":"16:40", "map":"market", "x":9, "y":7, "facing":"north"},
    {"time":"20:30", "map":"harbor_house", "x":5, "y":6, "activity":"sleep"}
  ]
}
```

### How to make a place feel alive

- Give each recurring NPC a stable identity and two or three recognizable anchors.
- Keep ordinary schedules simple enough that players can find people.
- Add weather and event overrides before adding more random wandering.
- Use short location-aware dialogue pools rather than a huge global pool.
- Let actors occasionally use doors, seats, stalls and tools.
- Preserve consequences: relationship state, recent events, moving in/out, shop state and festival state.
- Vary sound and animation even when pathfinding is simple.

### Animal Crossing-specific lessons

The GameCube decompilation is the strongest direct code route. Study town/field segmentation, actor spawning, event scheduling, house/furniture state, weather, time and dialogue actors. For Wild World and New Leaf, use save editors and research repositories to identify structures, but label behavioral interpretations as partial until verified in code.

## Topic 7 — Visual systems

### Best sources

- Official console specifications.
- Gen III rendering and tileset code.
- DSPRE and Pokémon DS Map Studio.
- Gen V map tools and permission/model formats.
- Full-map and sprite archives.
- HD-2D developer interviews and CEDEC/GDC reports.

### Pixel and tile scales

- GB/GBC: 160×144 output, 8×8 hardware tiles.
- GBA: 240×160 output, 8×8 hardware tiles; Pokémon Gen III uses 16×16 logical overworld cells.
- DS: 256×192 per screen; 8×8 2D hardware tile units plus hardware 3D.

### Rendering layers for Phaser

```text
0 Ground
1 Ground decoration / animated terrain
2 Lower objects
3 Y-sorted actors and props
4 Upper walls / roof edges
5 Foreground occluders / tree crowns
6 Weather and world effects
7 Lighting/tint
8 UI
```

Hidden data layers:

```text
Collision
Elevation
Surface
Warps
Triggers
NPC spawns
Camera regions
Audio regions
```

### Sprite anchoring

A character may be taller than the logical cell. Collision should attach to the feet, not the full image rectangle.

```text
logical cell center -> foot point
sprite origin -> bottom center
Y-sort key -> foot point Y, then elevation
interaction cell -> one cell in facing direction
```

### DS 3D-on-2D approach

Gen IV/V field editors separate models, textures, buildings, collision/permissions, matrices, cameras and 2D actor sprites. The practical lesson is not that the new game must use 3D; it is that world geometry, gameplay permissions and actors should remain independent. A 2D Phaser game can reproduce the visual hierarchy with layered tilemaps, pre-rendered props, shadows and Y sorting.

### Day/night and weather

Use a layered system:

- Global color matrix or multiply tint.
- Local light sprites for windows/lamps.
- Weather particle layer.
- Surface response layer for puddles, ripples or snow footprints.
- Audio snapshot by weather and time.
- Optional palette swaps for area-specific identity.

Avoid applying a single dark blue rectangle as the entire night system; preserve readable values and use warm local lights to maintain landmarks.

## Topic 8 — Screens, text and interface

### Best sources

- `pokeemerald` window/text code and wiki articles.
- `pokecrystal` text engine.
- DS Pokémon UI code as decompilation progresses.
- PMD/SkyTemple script and message systems.
- Phaser bitmap-font and text APIs.

### Dialogue box contract

```ts
interface DialoguePage {
  speaker?: string;
  portrait?: string;
  text: string;
  speed?: number;
  voiceSet?: string;
  choices?: DialogueChoice[];
  autoAdvanceMs?: number;
}
```

### Required behavior

- Two or three readable lines.
- Speaker name visually separate from body copy.
- Text revealed by elapsed time.
- Confirm completes the page; a second confirm advances.
- Continue arrow appears only when input can advance.
- Inline tags for pause, speed, variables, sound and emphasis.
- Word wrapping performed before reveal to avoid reflow.
- Instant-text and speed options for accessibility.

### Prototype timing

| Setting | Recommended starting value |
|---|---:|
| Slow | 45–60 ms per visible character |
| Normal | 25–35 ms |
| Fast | 12–18 ms |
| Comma pause | 70–120 ms |
| Sentence pause | 160–260 ms |
| Continue-arrow cycle | 500–800 ms |

These values are product recommendations, not extracted Nintendo constants.

### Minimal exploration UI

Show only what the player needs now. Keep health, quest arrows and prompts hidden unless the game design requires them. Use signs, path language, animation and NPC placement before adding permanent HUD guidance.

## Topic 9 — Scripting and events

### Best sources

- `pokeemerald/asm/macros/event.inc`
- `pokeemerald` scripting tutorials and map scripts.
- DSPRE script editor and command database.
- ExplorerScript and SkyTemple debugger.
- SwissArmyKnife/CTRMap script structures.
- Stardew event and schedule data.

### Command set for the new engine

```text
say
choice
setFlag / clearFlag
setVar / addVar
if / else / goto / call / return
lockPlayer / unlockPlayer
lockActor / unlockActor
face
move
waitMovement
wait
playSfx / playMusic / fadeMusic
fadeIn / fadeOut
warp
giveItem / takeItem
spawnActor / removeActor
setTile / patchMap
setSchedule
cameraPan / cameraFollow / cameraShake
startBattle
end
```

### Event categories

- **Load hooks:** immediate state setup; no long animation.
- **Autorun events:** story cutscenes when conditions become true.
- **Coordinate triggers:** entering a tile or region.
- **Action interactions:** talking, reading, inspecting.
- **Background interactions:** signs, hidden items, scenery.
- **Actor scripts:** NPC-specific dialogue and reactions.
- **Persistent patches:** map/object changes derived from save flags.

### Save-state model

```json
{
  "flags": {
    "story.bridgeRepaired": true,
    "items.harborPotionTaken": true
  },
  "vars": {
    "story.chapter": 3,
    "relationships.ina": 42
  },
  "world": {
    "npcs.ina.home": "market_flat",
    "shops.harbor.state": "open"
  }
}
```

Keep event definitions immutable. Apply save flags when instantiating the map rather than deleting source objects.

## Topic 10 — Sound and feel

### Best sources

- Pokémon field-effect and sound code in decompilations.
- `ac-decomp` for ambient town systems.
- CEDEC Pokémon sound presentations/reports.
- PMD movement and UI sound behavior.
- Phaser audio and camera effects.

### State-synchronized audio

| State change | Feedback |
|---|---|
| Step commits | Footstep selected by surface. |
| Enter tall grass | Rustle sound and visual displacement. |
| Movement rejected | Short bump sound and animation. |
| Door opens | Door SFX before fade/load. |
| Dialogue advances | Quiet accepted-input tick. |
| Item received | Distinct fanfare plus UI pause. |
| Ledge landing | Landing SFX, shadow squash and optional camera impulse. |
| Water entry | Splash, ring and movement-profile change. |

### Music geography

Use music at the same hierarchy as the world:

```text
region theme
  -> town arrangement
  -> route arrangement
  -> landmark/interior cue
  -> event override
```

Crossfade at deliberate boundaries. Do not restart a shared track on every tiny interior if continuity is more important.

### Micro-effects

- One- or two-pixel landing compression.
- Grass or flower displacement.
- Sand puff at the back foot.
- Water rings positioned at the foot point.
- Tiny camera impulse for heavy events, never routine walking.
- Brief sprite shadow change during hops.
- UI sound only on accepted actions.

## Topic 11 — Architecture and production pipeline

### Best sources

- `pokeemerald` repository organization and tools.
- Porymap.
- DSPRE and Pokémon DS Map Studio.
- SkyTemple and ExplorerScript.
- Tiled and Phaser documentation.
- `ac-decomp` for a large actor-driven simulation.

### Proposed project structure

```text
src/
  core/
    GameClock.ts
    EventBus.ts
    SaveStore.ts
  world/
    MapLoader.ts
    MapRegistry.ts
    BehaviorGrid.ts
    CollisionSystem.ts
    ElevationSystem.ts
    WarpSystem.ts
    MapPatchSystem.ts
  actors/
    Actor.ts
    GridMover.ts
    PlayerController.ts
    NpcController.ts
    ScheduleSystem.ts
    Pathfinding.ts
  scripts/
    ScriptRunner.ts
    CommandRegistry.ts
    ExpressionEvaluator.ts
  presentation/
    FieldCamera.ts
    LayerManager.ts
    WeatherSystem.ts
    AudioDirector.ts
  ui/
    DialogueBox.ts
    ChoiceMenu.ts
    TransitionMask.ts
  debug/
    WorldDebugOverlay.ts
    EventInspector.ts
assets/
  maps/
  tilesets/
  sprites/
  portraits/
  audio/
data/
  map-index.json
  warps.json
  npcs.json
  schedules.json
  scripts.json
  encounters.json
  surfaces.json
schemas/
  map.schema.json
  warp.schema.json
  npc.schema.json
  schedule.schema.json
  script.schema.json
```

### Tiled layer convention

```text
Ground
GroundAnim
LowerDecor
Props
Upper
Foreground
Collision [hidden]
Elevation [hidden]
Surface [hidden]
Warps [object layer]
Triggers [object layer]
NPCs [object layer]
AudioRegions [object layer]
CameraRegions [object layer]
```

### Build pipeline

1. Designers edit `.tmx` or `.tmj` maps in Tiled.
2. Export or copy JSON into the project.
3. A validator normalizes custom properties and checks references.
4. The build creates a compact runtime map package.
5. Development mode can launch directly into any map/spawn.
6. Debug overlays reveal behaviors, elevations, triggers, warps and NPC bounds.
7. Automated tests run reachability and warp-pair checks.
8. Playtest telemetry records paths, pauses, collisions and backtracking.

### Validator rules

```text
No duplicate map, actor, warp, trigger or script IDs.
All referenced maps and scripts exist.
All coordinates are inside map bounds.
Required spawns are walkable.
Warp destinations are walkable and have valid facing.
Every required return warp resolves.
NPC schedules reference valid maps and cells.
Wander rectangles do not include invalid cells unless filtered.
Story-required points are reachable in each tested flag state.
Tile behavior values are from an approved enum.
No object occupies an incompatible elevation/channel.
```

### Development tools worth building early

- Map/spawn selector.
- Collision, surface and elevation overlay.
- Warp arrows and linked-warp inspector.
- NPC schedule timeline.
- Script stepper with current command and variables.
- Flag editor.
- Path reachability heat map.
- Movement frame/timing display.
- Screenshot capture at logical resolution.
- Automated map metrics exporter.

---
# Part C — Numbers sheet

## C1. Sourced and derived measurements

| Game/system | Measurement | Value | Unit | Type | Source |
|---|---|---:|---|---|---|
| Game Boy / Game Boy Color | Screen resolution | 160×144 | pixels | Hardware specification | [Nintendo legacy technical data](https://www.nintendo.com/en-gb/Support/Legacy-system/Technical-data-619585.html) |
| Game Boy / Game Boy Color | Visible grid at 8×8 | 20×18 | hardware tiles | Derived | Resolution divided by 8×8. |
| Pokémon Red/Blue | Player graphic footprint | 16×16 | pixels | Documented | [Data Crystal R/B RAM map](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_Red_and_Blue/RAM_map) |
| Pokémon Red/Blue | Player footprint at 8×8 | 2×2 | tiles | Derived/documented | Four 8×8 tiles form the player image. |
| Game Boy Advance | Screen resolution | 240×160 | pixels | Official | [Nintendo GBA specification](https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html) |
| Game Boy Advance | Displayable colors | 32,768 | colors | Official | Nintendo specification. |
| Game Boy Advance character mode | Simultaneous colors | 511 | colors | Official | Nintendo specification. |
| Pokémon Gen III | Hardware background tile | 8×8 | pixels | Code/docs | `pokeemerald` rendering documentation. |
| Pokémon Gen III | Logical movement cell/metatile | 16×16 | pixels | Code/docs | `pokeemerald` map/rendering structure. |
| Pokémon Gen III on GBA | Raw visible logical grid | 15×10 | 16px cells | Derived | 240×160 divided by 16×16. |
| Pokémon Gen III on GBA | Raw visible hardware-tile grid | 30×20 | 8px tiles | Derived | 240×160 divided by 8×8. |
| Gen III example layout | Example dimensions | 24×20 | map cells | Documented example | [Data Crystal Gen III](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_3rd_Generation) |
| Pokémon R/S/E | Border dimensions | 2×2 | map cells | Documented | Data Crystal Gen III. |
| Nintendo DS | Upper-screen resolution | 256×192 | pixels | Official | [Nintendo DS product data](https://www.nintendo.com/en-za/Support/Nintendo-DS/Product-Information/Technical-data/Product-Information-619794.html) |
| Nintendo DS | Visible grid at 8×8 | 32×24 | tiles | Derived | 256×192 divided by 8×8. |
| Nintendo DS | Equivalent grid at 16×16 | 16×12 | cells | Derived | 256×192 divided by 16×16; not proof of a title’s exact logical grid. |
| Stardew schedule syntax | Time field | 24-hour integer | game time | Documented | [Schedule data](https://stardewvalleywiki.com/Modding:Schedule_data) |
| Stardew custom NPC tutorial | Common first route entry | 610 | 6:10 AM | Community recommendation | [Custom NPC tutorial](https://stardewmodding.wiki.gg/wiki/Tutorial:_Making_a_Custom_NPC) |
| Stardew custom NPC tutorial | Suggested ordinary stops | 2–3 | stops/day | Author recommendation | Same tutorial; not an engine hard limit. |
| Stardew custom NPC tutorial | Suggested time at stop | at least 3 | game hours | Author recommendation | Same tutorial. |

## C2. Prototype values for the new Phaser game

The following are recommendations to test, not historical facts.

| System | Initial target | Reason |
|---|---:|---|
| Logical world cell | 16×16 px | Compatible with the desired handheld visual scale. |
| Internal DS-like canvas | 256×192 px | Reproduces one DS screen’s geometry. |
| Widescreen alternative | 320×180 px | Modern 16:9 while retaining low-resolution pixel discipline. |
| Walk step | 12–16 frames at 60 FPS | Deliberate but responsive. |
| Run step | 6–8 frames | Clear speed contrast. |
| Turn threshold | 3–6 frames | Allows turning without accidental movement. |
| Blocked bump | 2–4 frames | Immediate feedback with no grid displacement. |
| Ledge hop | 14–22 frames | Gives a readable arc and landing. |
| Door transition | 250–450 ms plus load | Fast but legible. |
| Normal text | 25–35 ms/character | Modern readable baseline. |
| Fast text | 12–18 ms/character | Accessibility and repeat-play option. |
| Wander pause | 0.9–2.6 seconds | Prevents mechanical constant movement. |
| Ordinary schedule | 2–4 major stops/day | Life without making NPCs impossible to find. |
| Small exterior greybox | 24×20 cells | Manageable complete-system test. |
| Test route | 60–100 critical-path steps | Enough room to test pacing, encounters and landmarks. |

## C3. Measurements still requiring direct extraction

The prompt asked for smallest/largest towns, typical route dimensions, exact step frames, wander timings, decoration density and text-box dimensions across many games. A responsible answer cannot invent these. They require a reproducible extraction project:

1. Clone the public source or tool.
2. Parse every relevant map’s dimensions and event data.
3. Separate inaccessible scenery from traversable cells.
4. Compute shortest paths with collision and story gates.
5. Frame-step movement and text in legally owned game copies where constants are not yet understood.
6. Publish the scripts and raw CSV so every number can be audited.

---

# Part D — Hidden gems

The following are sources or source categories many people miss. Each entry states how it was surfaced and why it matters.

1. **[`pokeemerald/tools`](https://github.com/pret/pokeemerald/tree/master/tools)** — found by tracing the build rather than only browsing `src`; shows how authored data becomes engine-ready assets.
2. **[`pokeemerald/asm/macros/map.inc`](https://github.com/pret/pokeemerald/blob/master/asm/macros/map.inc)** — found through event serialization; gives exact object, warp and connection fields.
3. **[`pokeemerald/src/fieldmap.c`](https://github.com/pret/pokeemerald/blob/master/src/fieldmap.c)** — found by following `MapHeader`; central to map loading, borders and connections.
4. **[`pokeemerald/src/field_player_avatar.c`](https://github.com/pret/pokeemerald/blob/master/src/field_player_avatar.c)** — surfaced by movement-state search; useful for input-to-step flow.
5. **[`pokeemerald/src/event_object_movement.c`](https://github.com/pret/pokeemerald/blob/master/src/event_object_movement.c)** — found through NPC movement types; implements reusable movement actions.
6. **[Pokeemerald scripting basics](https://github.com/pret/pokeemerald/wiki/The-Basics-of-Scripting)** — found through the repository wiki; unusually practical explanation of event command sequencing.
7. **[Pokeemerald menus Part 1](https://github.com/pret/pokeemerald/wiki/How-Menus-Work-%E2%80%90-Part-1)** — found while researching UI; also clarifies hardware-tile versus logical-world scale.
8. **[Pokeemerald menus Part 2](https://github.com/pret/pokeemerald/wiki/How-Menus-Work-%E2%80%90-Part-2)** — useful for text-printer and window details.
9. **[DSPRE script command database](https://github.com/DS-Pokemon-Rom-Editor/scrcmd-database)** — found through DSPRE’s script architecture; helps define a clean command interpreter.
10. **[Pokémon DS Map Studio](https://github.com/Trifindo/Pokemon-DS-Map-Studio)** — surfaced through DS map-model searches; shows tile-like authoring of 3D field models.
11. **[SwissArmyKnife](https://github.com/PlatinumMaster/SwissArmyKnife)** — found via Gen V format searches; exposes map containers, zone entities, triggers and warps.
12. **[CTRMap-CE](https://github.com/ds-pokemon-hacking/CTRMap-CE)** — found through DS Pokémon Hacking docs; a plug-in-oriented Gen V editor.
13. **[Frost’s BW2 Editor](https://github.com/FrostFalcon/FrostsBW2Editor)** — found by searching B2/W2 overworld editing; useful complementary tool.
14. **[DS Pokémon Hacking Gen V guides](https://ds-pokemon-hacking.github.io/docs/generation-v/guides/getting_started/)** — found through specialist community links; task-to-tool guidance often absent from GitHub READMEs.
15. **[RanseiLink](https://github.com/Deijin27/RanseiLink)** — found by searching both “Pokémon Conquest” and “Ransei”; rare public Conquest editor with automation.
16. **[ExplorerScript](https://github.com/SkyTemple/ExplorerScript)** — found through SkyTemple’s organization; human-readable PMD cutscene language.
17. **[SkyTemple SSB debugger](https://github.com/SkyTemple/skytemple-ssb-debugger)** — found by following script tooling; offers runtime event inspection.
18. **[SkyTemple c-of-time](https://github.com/SkyTemple/c-of-time)** — found in the organization repository list; development environment for injected PMD code.
19. **[Dungeon Mystery](https://epicyoshimaster.github.io/dungeon-mystery/)** — found through algorithm-specific searches; small TypeScript recreation of dungeon generation.
20. **[Minish Cap generated source docs](https://zeldaret.github.io/tmc/)** — found from the decomp README; much faster than blind repository browsing for map/surface symbols.
21. **[Phantom Hourglass decomp](https://github.com/zeldaret/ph)** — found through the zeldaret organization rather than ordinary game searches; rare clean-room DS Zelda project.
22. **[ACNL Research](https://github.com/Slattz/ACNL_Research)** — found through archived user repositories; reverse-engineering notes are easy to miss.
23. **[ACNLWA-Decomp](https://github.com/andrigamerita/ACNLWA-Decomp)** — found with “Welcome amiibo decompilation,” not generic New Leaf searches.
24. **[WildEdit](https://github.com/Universal-Team/WildEdit)** — found through discontinued Universal-Team projects; thin but concrete Wild World structure work.
25. **[ACSE](https://github.com/Cuyler36/ACSE)** — found through older Animal Crossing save-editor lineage; helps with acre/town-data archaeology.
26. **[Stardew schedule specification](https://stardewvalleywiki.com/Modding:Schedule_data)** — found through modding rather than design searches; one of the clearest schedule grammars available.
27. **[Stardew custom NPC tutorial](https://stardewmodding.wiki.gg/wiki/Tutorial:_Making_a_Custom_NPC)** — practical advice on findable NPCs, route times and coordinate authoring.
28. **[Phaser collision-by-property example](https://phaser.io/examples/v3.85.0/tilemap/view/set-colliding-by-property)** — found through API method search; directly demonstrates importing behavior from Tiled properties.
29. **[Phaser Tiled parser docs](https://docs.phaser.io/api-documentation/namespace/tilemaps-parsers-tiled)** — found by following parser internals; confirms layer and custom-property handling.
30. **[Japanese Pokémon interview index](https://note.com/anacon11/n/nf81add1aa7a1)** — found through Japanese interview searches; launchpad for archived first-hand material.
31. **[CEDEC Pokémon sound report](https://www.4gamer.net/games/256/G025650/20230825014/)** — found with Japanese CEDEC terms; environmental sound is often omitted from map studies.
32. **[pret project webpage](https://pret.github.io/)** — more useful than GitHub topic search for finding obscure current projects such as Ranger work.
33. **[Data Crystal R/B RAM map](https://datacrystal.tcrf.net/wiki/Pok%C3%A9mon_Red_and_Blue/RAM_map)** — hidden behind a technical wiki hierarchy; compact source for classic scale and memory layout.
34. **[VGMaps DS atlas](https://vgmaps.com/Atlas/DS/index.htm)** — found by platform atlas rather than game query; useful for comparative measurement.
35. **[TCRF](https://tcrf.net/)** — debug maps, unused events and development leftovers can reveal data boundaries and pipeline changes.

---

# Part E — Gaps and where to look next

| Gap | Current position | Next action |
|---|---|---|
| Complete town/route dimension table | Not responsibly available from the current pass | Write parsers for decomp map data and manually annotate DS 3D maps; publish raw CSV. |
| Exact movement frames across all titles | Only fragmented code/TAS claims | Instrument movement functions and frame-step legally owned copies. |
| Exact wander timing/ranges across series | Gen III fields are inspectable; cross-game values incomplete | Trace movement-type handlers and timer constants per decomp. |
| Text-box sizes and letter speeds across every platform | Some engines are inspectable, no normalized corpus | Capture UI rectangles and trace printer delay constants; distinguish language/version. |
| Decoration density | Rarely documented | Develop image/map-data counting methodology and sample 10×10-cell windows. |
| Animal Crossing Wild World AI | Save/tool work exists, code reconstruction remains thin | Search Japanese and Korean reverse-engineering communities; inspect WildEdit forks/issues. |
| New Leaf routines | Experimental and archived projects only | Search forks/commit history of ACNLWA-Decomp, ACNL Research and public modding forums. |
| City Folk/New Horizons internal scheduling | Public source is limited | Use public modding data and developer talks; label observations separately from code facts. |
| Black/White full code reconstruction | Tooling stronger than public decompilation | Deep-read CTRMap-CE, SwissArmyKnife, Frost’s editor and DS hacking docs. |
| X/Y and BDSP overworld internals | Public research fragmented | Search Project Pokémon, GitHub 3DS/Unity tooling, and public modding docs; avoid leaked material. |
| Conquest engine flow | RanseiLink exposes data, not full engine | Inspect source and Lua API; search Japanese title plus `解析`, `イベント`, `マップ`. |
| Ranger movement/field systems | pret lists Shadows of Almia project, maturity unclear | Follow pret project channel/repo, DS format forums and Japanese searches. |
| Colosseum/XD field code | Only limited related pret project surfaced | Search clean-room GameCube decomp communities, public symbol research and map format tools. |
| Harvest Moon/Story of Seasons | Schedule/map evidence fragmented by title | Search `牧場物語 解析`, game-specific save editors and archive old fan forums. |
| Rune Factory | Similar fragmentation | Search `ルーンファクトリー 解析`, 3DS/DS modding tools and Japanese wikis. |
| Fantasy Life/Dokapon | Limited code-level public research | Focus on map measurement and event observation; seek fan editors and save structures. |
| Modern indie engine internals | Proprietary | Prioritize GDC talks, developer blogs, postmortems and modding APIs. |
| DS camera angles | Editors expose camera data but no normalized table | Export cameras from DSPRE and compare by title/map class. |

## People and communities to ask

- Maintainers and issue trackers of pret, DSPRE, Porymap, SkyTemple, CTRMap-CE, zeldaret and ac-decomp.
- PokéCommunity decomp and ROM-hacking sections.
- Project Pokémon technical forums.
- SkyTemple public community channels.
- zeldaret public community links.
- The VG Resource and VGMaps contributors for map-rip methodology.
- TCRF contributors for game-specific technical leads.
- Stardew Valley modding community for schedule and map-authoring practice.

## Archive targets

- Wayback snapshots of older ROM-hacking forums and personal technical blogs.
- GitHub forks of archived editors.
- Old SourceForge/Bitbucket projects referenced by forum posts.
- CEDEC slide mirrors and Japanese session reports.
- GDC Vault session pages and speaker decks.
- Defunct fan-wiki pages via Internet Archive.

---

# Part F — Search trail

## English searches

```text
GitHub pret pokeemerald map format movement collision
pokeemerald MapHeader MapEvents warp object event
pokeemerald fieldmap connected maps border
pokeemerald movement action frames walk run
pokeemerald NPC movement radius timer
pokeemerald text speed frames per character
pokecrystal map object time of day schedule
Porymap collision metatile behavior manual
DSPRE map collision permissions matrix events scripts camera
Pokemon DS Map Studio NSBMD tiles map
Pokemon Platinum map matrix format decomp
Pokemon HeartGold map header matrix follower permission
Pokemon Black White map editor zone entities scripts
CTRMap Gen V map editor source
SwissArmyKnife Black White 2 map container script editor
Frost BW2 Editor NPC overworld source
Pokemon Conquest editor RanseiLink Lua
Pokemon Mystery Dungeon Explorers Sky decomp dungeon generation
SkyTemple ExplorerScript SSB debugger
Animal Crossing GameCube decomp villager schedule actor acre
Animal Crossing Wild World save structure acre map editor
Animal Crossing New Leaf reverse engineering villager AI
Animal Crossing City Folk map format villager schedule
Stardew Valley NPC schedule data tile coordinates
Harvest Moon NPC schedule data reverse engineering
Rune Factory map format NPC schedule
Minish Cap decomp surface type map data
Phantom Hourglass decomp map collision
Phaser Tiled tilemap collision custom properties camera roundPixels
Game Boy Advance official resolution colors
Nintendo DS official screen resolution
VGMaps Pokemon Diamond Pearl full maps
The Spriters Resource Pokemon route town map
GDC top down RPG level design town layout
HD-2D development interview camera lighting tiles
```

## Japanese searches

```text
ポケモン マップ デザイン 開発 インタビュー
ポケモン マップ エディタ 開発
ポケモン ルビー サファイア 草むら 配置 開発
ポケモン ダイヤモンド パール マップ 設計
ポケモン プラチナ フィールド マップ 解析
ポケモン ハートゴールド マップ 解析
ポケモンBW マップ 解析 NARC
ポケモン ブラック ホワイト イベント スクリプト 解析
ポケモン 不思議のダンジョン 解析 マップ 生成
ポケモン＋ノブナガの野望 解析 マップ
ポケモンレンジャー 解析 フィールド
ポケモン コロシアム マップ 解析
どうぶつの森 住民 AI 行動 解析
どうぶつの森 村 マップ 生成 解析
おいでよ どうぶつの森 セーブデータ 解析
街へいこうよ どうぶつの森 解析
とびだせ どうぶつの森 内部仕様 解析
あつまれ どうぶつの森 住民 行動 解析
牧場物語 NPC スケジュール 解析
ルーンファクトリー マップ 解析
ファンタジーライフ マップ 解析
CEDEC レベルデザイン 見下ろし マップ 誘導
CEDEC ポケモン フィールド 開発
ゲーム レベルデザイン ランドマーク 誘導
```

## Spanish searches

```text
ingeniería inversa Pokémon mapas colisiones scripts
editor mapas Pokémon Nintendo DS código fuente
diseño niveles RPG vista cenital pueblos rutas
medidas mapas Pokémon tiles
Animal Crossing IA vecinos rutinas análisis
Harvest Moon horarios NPC datos
```

## French searches

```text
rétro-ingénierie Pokémon cartes collisions scripts
éditeur de cartes Pokémon DS code source
level design RPG vue du dessus villes routes
mesure cartes Pokémon tuiles
Animal Crossing IA villageois routines analyse
Harvest Moon horaires PNJ données
```

## German searches

```text
Pokémon Reverse Engineering Karten Kollision Skripte
Pokémon DS Karteneditor Quellcode
Top-Down RPG Leveldesign Städte Routen
Pokémon Kartengröße Tiles Messung
Animal Crossing Bewohner KI Tagesablauf Analyse
Harvest Moon NPC Zeitplan Daten
```

## Portuguese searches

```text
engenharia reversa Pokémon mapas colisão scripts
editor de mapas Pokémon DS código fonte
level design RPG visão de cima cidades rotas
medidas mapas Pokémon tiles
Animal Crossing IA moradores rotina análise
Harvest Moon horários NPC dados
```

## Chinese searches

```text
宝可梦 地图 逆向 碰撞 脚本
宝可梦 黑白 地图 编辑器 源码
宝可梦 地图 尺寸 瓦片 测量
俯视角 RPG 关卡设计 城镇 路线
动物森友会 村民 AI 日程 解析
牧场物语 NPC 日程 数据
```

## Korean searches

```text
포켓몬 맵 역공학 충돌 스크립트
포켓몬 블랙 화이트 맵 에디터 소스
포켓몬 맵 크기 타일 측정
탑다운 RPG 레벨 디자인 마을 루트
동물의 숲 주민 AI 일정 분석
목장이야기 NPC 일정 데이터
```

---

# Phaser implementation blueprint

## Runtime map package

Normalize Tiled output into a compact game-owned format so the runtime is not coupled to every editor detail.

```json
{
  "id": "harbor",
  "size": {"width": 40, "height": 28, "cell": 16},
  "layers": {
    "ground": [],
    "groundAnim": [],
    "lower": [],
    "upper": [],
    "foreground": []
  },
  "behavior": [],
  "objects": [],
  "warps": [],
  "triggers": [],
  "spawns": [],
  "connections": [
    {"direction":"east", "map":"coast_route", "offset":6}
  ],
  "music": "music.harbor.day",
  "lighting": "coastal"
}
```

## Grid mover pseudocode

```ts
class GridMover {
  gridX = 0;
  gridY = 0;
  facing = 'south';
  state = 'idle';
  queuedDirection?: Direction;

  request(direction: Direction) {
    if (this.state !== 'idle') {
      this.queuedDirection = direction;
      return;
    }

    if (this.facing !== direction) {
      this.facing = direction;
      this.beginTurn(direction);
      return;
    }

    const target = this.world.neighbor(this.gridX, this.gridY, direction);
    if (!this.world.canEnter(this, target, direction)) {
      this.playBlockedBump();
      return;
    }

    this.world.reserve(target, this);
    this.beginStep(target);
  }

  commitStep(target: Cell) {
    this.gridX = target.x;
    this.gridY = target.y;
    this.world.releasePrevious(this);
    this.world.onActorEntered(this, target);
    this.state = 'idle';
    this.consumeQueuedDirection();
  }
}
```

## Schedule resolution order

Use the most specific valid schedule first:

```text
festival + exact date + relationship
exact date + weather
event/story override
weekday + season + weather
weekday + season
weekday
season
base/default
```

If a destination becomes unavailable, follow an explicit fallback schedule rather than teleporting the NPC into an invalid map.

## Script example

```json
{
  "id": "harbor.bridge.intro",
  "commands": [
    ["lockPlayer"],
    ["cameraPan", {"x":24,"y":11,"duration":600}],
    ["spawnActor", "worker.ren", {"x":22,"y":12,"facing":"east"}],
    ["say", "worker.ren", "The tide took half the bridge last night."],
    ["move", "worker.ren", ["E","E"]],
    ["waitMovement", "worker.ren"],
    ["setFlag", "story.bridgeIntroSeen"],
    ["cameraFollow", "player", {"duration":400}],
    ["unlockPlayer"],
    ["end"]
  ]
}
```

## One complete vertical slice

Build this before producing a large region:

- A 24×20-cell village.
- A route with 60–100 critical-path steps.
- Two interiors.
- Four NPCs with two schedule variants.
- One shop or service interaction.
- One conditional/locked door.
- One scripted event.
- One grass encounter zone.
- One ledge, bridge or elevation mechanic.
- One weather state.
- One day/night visual state.

## Completion criteria

- The player always finishes movement on an integer logical cell.
- Collision and presentation remain independent.
- Every warp has a valid destination and return behavior.
- Every essential story location is reachable in all tested states.
- NPCs are findable and never permanently block essential exits.
- The camera never introduces fractional-pixel shimmer at the target scale.
- Dialogue can reveal instantly and remains deterministic under frame drops.
- Scripts can be stepped, inspected and resumed in development mode.
- A map designer can change geometry, behavior or an NPC spawn without editing engine code.
- Automated validation runs before deployment.

---

# Final working principle

The original games vary enormously, but the reusable construction principle is stable: **author the world as linked data, then render it beautifully.** Geometry, collision, elevation, warps, NPC logic, story flags and presentation should be separately inspectable. That separation is what allows a world to be dense, responsive, editable and alive without becoming impossible to maintain.
