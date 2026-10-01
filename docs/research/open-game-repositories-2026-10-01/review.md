# Gogo: every entry in the supplied game list

Reviewed 1 October 2026. 107 entries: 101 game/project entries plus six discovery resources. GearHead and GearHead 2 are separate entries.

Selected implementation or content was inspected for 98 projects. The evidence manifest contains 197 selected source/document files in addition to cached README, licence and host metadata. Farmulty no longer exposes its game source, Hortica Botanica could not be recovered, and Kaetram gameplay source was deliberately excluded after reading its AI-use restriction. No games were built or run, dependencies installed, assets imported or purchases made. This is source-based research, not a complete code, asset-rights, security or visual-quality audit.

The useful result

Nine sources are worth applying to the current stills as design references. Many others are useful later or duplicate systems Gogo already has. Public source can reveal how a world works; it does not guarantee compatible art, commercial permission or visual quality. No additional purchase is required to apply these findings with Gogo’s existing approved assets.

| Source | Apply to Gogo |
|---|---|
| [Exult](https://github.com/exult/exult) | Place flour, preparation surface, oven and display in a reachable sequence. |
| [Stendhal](https://github.com/arianne/stendhal) | Give each worker specific stations and an understandable route. |
| [Widelands](https://github.com/widelands/widelands) | Show ingredients, the working pose and the finished output together. |
| [Mindustry](https://github.com/Anuken/Mindustry) | Align visible supplies, progress and output space; idle work should look idle. |
| [CorsixTH](https://github.com/CorsixTH/CorsixTH) | Reserve customer spots, service access and a clear through-route. |
| [Paradise Isle](https://github.com/appleweiping/paradise-isle) | Keep footprints, growth stages and depth anchors in one model. |
| [TinyFarm](https://github.com/WispSnow/TinyFarm) | Use consistent native frames, per-stage pivots and ground-based drawing order. |
| [Shattered Pixel Dungeon](https://github.com/00-Evan/shattered-pixel-dungeon) | Make the cave or garden threshold, route and focal area legible. |
| [Fazenda Inteligente](https://github.com/Soturine/fazenda-inteligente-cbr) | Show the actual crop/tool before a contextual hint; no new AI service needed. |

Use the existing 44-still scope. Keep React/Phaser and the approved native 16-pixel art. Learn behaviour and spatial relationships from these projects, then express them using original Gogo layouts and logic. Direct code copying and asset imports require separate file-level clearance; none is proposed here.

Reading the evidence

Each entry separates observed source behaviour from a suggested Gogo use. Links target inspected files, usually a fixed source revision. GitLab branch snapshots and CVS HEAD were fetched on the review date and have local SHA-256 records, but their URLs can change. Host activity timestamps do not establish maturity, build health or current upstream status. Archived mirrors are explicitly distinguished where found. Generic names without owner URLs remain best-match identifications.

## 001. Farmhand [Later]

[jeremyckahn/farmhand](https://github.com/jeremyckahn/farmhand) · React / TypeScript

Observed: Crop definitions separate growth timing, sale value and recipes; the flour recipe explicitly consumes wheat. Day processing and persistence are separate concerns.

For Gogo: Useful for crop-stage and ingredient planning. Its management-screen presentation will not supply our walkable world or pixel look.

Rights: GPL-2.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [src/data/crop.ts](https://github.com/jeremyckahn/farmhand/blob/e63ad3b798f38116b65ca175f82a1308ecbb3bd1/src/data/crop.ts)
- [src/data/recipes.ts](https://github.com/jeremyckahn/farmhand/blob/e63ad3b798f38116b65ca175f82a1308ecbb3bd1/src/data/recipes.ts)
- [src/components/Farmhand/hooks/useFarmhandDayAdvancement.ts](https://github.com/jeremyckahn/farmhand/blob/e63ad3b798f38116b65ca175f82a1308ecbb3bd1/src/components/Farmhand/hooks/useFarmhandDayAdvancement.ts)
- [src/data/crops/wheat.ts](https://github.com/jeremyckahn/farmhand/blob/e63ad3b798f38116b65ca175f82a1308ecbb3bd1/src/data/crops/wheat.ts)

Project notices: [LICENSE](https://github.com/jeremyckahn/farmhand/blob/e63ad3b798f38116b65ca175f82a1308ecbb3bd1/LICENSE), [README.md](https://github.com/jeremyckahn/farmhand/blob/e63ad3b798f38116b65ca175f82a1308ecbb3bd1/README.md).

## 002. AgriSim [Later]

[ArshVermaGit/AgriSim](https://github.com/ArshVermaGit/AgriSim) · Unity / C#

Observed: Crop.cs defines growth stages, repeat harvests and dry-death timing; the day-light interpolator changes colour and intensity across keyframes.

For Gogo: Study watered ground and time-of-day states. Do not import Unity or assume the MIT licence clears every bundled tile.

Rights: MIT code; bundled Unity sample art has separate terms. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-04-08.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended.

- [Assets/AgriSim/Scripts/Crop.cs](https://github.com/ArshVermaGit/AgriSim/blob/684dca3e90a33a93fd7322fc8a8f661516f6438a/Assets/AgriSim/Scripts/Crop.cs)
- [Assets/AgriSim/Scripts/WeatherSystem.cs](https://github.com/ArshVermaGit/AgriSim/blob/684dca3e90a33a93fd7322fc8a8f661516f6438a/Assets/AgriSim/Scripts/WeatherSystem.cs)
- [Assets/AgriSim/Scripts/Effects/LightInterpolator.cs](https://github.com/ArshVermaGit/AgriSim/blob/684dca3e90a33a93fd7322fc8a8f661516f6438a/Assets/AgriSim/Scripts/Effects/LightInterpolator.cs)

Project notices: [LICENSE](https://github.com/ArshVermaGit/AgriSim/blob/684dca3e90a33a93fd7322fc8a8f661516f6438a/LICENSE), [README.md](https://github.com/ArshVermaGit/AgriSim/blob/684dca3e90a33a93fd7322fc8a8f661516f6438a/README.md).

## 003. Farmulty [Unavailable]

[Farmulty/Farmulty](https://github.com/Farmulty/Farmulty) · Godot / GDScript, claimed

Observed: The surviving repository is a README: it says the source was closed after the first 100 commits and names purchased SunnySide art.

For Gogo: Remove it from the usable-source shortlist. A public repository page is not proof that a public implementation remains available.

Rights: No public game-source grant established. Asset clearance is separate.

Evidence: Project identity, README and licence only. Archived snapshot; GitHub pushed_at: 2021-05-30.

Project notices: [README.md](https://github.com/Farmulty/Farmulty/blob/4d90254de496c879563190728f8333aaa61c8bc1/README.md).

## 004. Paradise Isle [Now]

[appleweiping/paradise-isle](https://github.com/appleweiping/paradise-isle) · TypeScript / Canvas

Observed: Crop states derive from time and watering; building data carries width and height; rendering sorts world objects by ground anchors. Animal motion sampled here is a sine-wave bounce.

For Gogo: Strong browser-scale reference for coherent footprints, crop stages and depth. Independently implement these ideas in our renderer; do not mistake bouncing animals for a complete activity system.

Rights: MIT code; art clearance remains separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-07-17.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended.

- [src/core/crops.ts](https://github.com/appleweiping/paradise-isle/blob/6f1a0d96acb6293426c42f1a85e8ae8691fb4157/src/core/crops.ts)
- [src/data/buildings.data.ts](https://github.com/appleweiping/paradise-isle/blob/6f1a0d96acb6293426c42f1a85e8ae8691fb4157/src/data/buildings.data.ts)
- [src/render/renderer.ts](https://github.com/appleweiping/paradise-isle/blob/6f1a0d96acb6293426c42f1a85e8ae8691fb4157/src/render/renderer.ts)

Project notices: [LICENSE](https://github.com/appleweiping/paradise-isle/blob/6f1a0d96acb6293426c42f1a85e8ae8691fb4157/LICENSE), [README.md](https://github.com/appleweiping/paradise-isle/blob/6f1a0d96acb6293426c42f1a85e8ae8691fb4157/README.md).

## 005. Otherworld God Farmer [Low fit]

[ChanMeng666/otherworld-god-farmer](https://github.com/ChanMeng666/otherworld-god-farmer) · Angular / Pixi.js

Observed: The NPC service moves NPCs randomly every five seconds. Its scheduled-activity routine logs text rather than moving each person to the named job.

For Gogo: A useful warning against judging feature lists as working behaviour. Emoji art, deity framing and a framework replacement do not suit Gogo.

Rights: MIT code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Archived snapshot; GitHub pushed_at: 2026-06-17.

- [src/app/services/crop.service.ts](https://github.com/ChanMeng666/otherworld-god-farmer/blob/6022b99f18fe4e96e0cd9fc171c6c1c5fe848520/src/app/services/crop.service.ts)
- [src/app/services/npc.service.ts](https://github.com/ChanMeng666/otherworld-god-farmer/blob/6022b99f18fe4e96e0cd9fc171c6c1c5fe848520/src/app/services/npc.service.ts)

Project notices: [LICENSE](https://github.com/ChanMeng666/otherworld-god-farmer/blob/6022b99f18fe4e96e0cd9fc171c6c1c5fe848520/LICENSE), [README.md](https://github.com/ChanMeng666/otherworld-god-farmer/blob/6022b99f18fe4e96e0cd9fc171c6c1c5fe848520/README.md).

## 006. Rainbow Cats Farming Simulator [Low fit]

[UxxHans/Rainbow-Cats-Farming-Simulator](https://github.com/UxxHans/Rainbow-Cats-Farming-Simulator) · Unity / C#

Observed: GridManager checks bounds and occupied cells; seed data binds name, image, growth time and sale profit.

For Gogo: The occupied-cell check is applicable in principle. No need for VR or Unity; copying code or art is not cleared by this review.

Rights: No project-wide reuse licence located. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2022-05-31.

- [Seed Manager/SeedManager.cs](https://github.com/UxxHans/Rainbow-Cats-Farming-Simulator/blob/524063533c797162eceec181924feca5813e96d3/Seed%20Manager/SeedManager.cs)
- [Grid Manager/GridManager.cs](https://github.com/UxxHans/Rainbow-Cats-Farming-Simulator/blob/524063533c797162eceec181924feca5813e96d3/Grid%20Manager/GridManager.cs)

Project notices: [README.md](https://github.com/UxxHans/Rainbow-Cats-Farming-Simulator/blob/524063533c797162eceec181924feca5813e96d3/README.md).

## 007. Pentafarm [Low fit]

[u1974750/Pentafarm](https://github.com/u1974750/Pentafarm) · Unity / C#

Observed: PlowController consumes the watered state when advancing crop growth; furniture placement checks a candidate location before creating the object.

For Gogo: Useful visual cause and effect: watered soil should differ from dry soil. The furniture-growing premise and 3D pipeline add little to the current test.

Rights: No project-wide reuse licence located. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2024-11-19.

- [Assets/Scripts/farmingSystem/PlowController.cs](https://github.com/u1974750/Pentafarm/blob/99483692b06704bf29cece7817bbd36cbe8ce8d0/Assets/Scripts/farmingSystem/PlowController.cs)
- [Assets/Scripts/buildingSystem/PlaceObject.cs](https://github.com/u1974750/Pentafarm/blob/99483692b06704bf29cece7817bbd36cbe8ce8d0/Assets/Scripts/buildingSystem/PlaceObject.cs)

Project notices: [README.md](https://github.com/u1974750/Pentafarm/blob/99483692b06704bf29cece7817bbd36cbe8ce8d0/README.md).

## 008. FarmSimulator [Later]

[devhitp/FarmSimulator](https://github.com/devhitp/FarmSimulator) · JavaScript / HTML Canvas

Observed: The crop registry uses stage-specific asset IDs and tile dimensions. The farm generator explicitly reshapes terrain around the farm and spawn.

For Gogo: A compact source for crop variants and a planned usable clearing. It is not evidence that every generated map is visually good or walkable.

Rights: MIT code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-07-19.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended.

- [js/cropRegistry.js](https://github.com/devhitp/FarmSimulator/blob/29ec1c256c3eabc4d6f1bb5b145bee00f5faba69/js/cropRegistry.js)
- [js/farmGenerator.js](https://github.com/devhitp/FarmSimulator/blob/29ec1c256c3eabc4d6f1bb5b145bee00f5faba69/js/farmGenerator.js)

Project notices: [LICENSE](https://github.com/devhitp/FarmSimulator/blob/29ec1c256c3eabc4d6f1bb5b145bee00f5faba69/LICENSE), [README.md](https://github.com/devhitp/FarmSimulator/blob/29ec1c256c3eabc4d6f1bb5b145bee00f5faba69/README.md).

## 009. Leaf [Low fit]

[jerobado/Leaf](https://github.com/jerobado/Leaf) · Python terminal game

Observed: Command processing checks the seed inventory before planting and updates inventory counters after item removal.

For Gogo: The planting loop is understandable but supplies no world art, scene composition or browser advantage over systems Gogo already has.

Rights: GPL-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2020-06-01.

- [src/main.py](https://github.com/jerobado/Leaf/blob/e128c537468798f2c4cfec9e931486994192fa3a/src/main.py)
- [src/errors.py](https://github.com/jerobado/Leaf/blob/e128c537468798f2c4cfec9e931486994192fa3a/src/errors.py)
- [src/mechanics.py](https://raw.githubusercontent.com/jerobado/Leaf/e128c537468798f2c4cfec9e931486994192fa3a/src/mechanics.py)

Project notices: [LICENSE.md](https://github.com/jerobado/Leaf/blob/e128c537468798f2c4cfec9e931486994192fa3a/LICENSE.md), [README.md](https://github.com/jerobado/Leaf/blob/e128c537468798f2c4cfec9e931486994192fa3a/README.md).

## 010. Cow Farm Simulation [Later]

[miloszkrawczyk/Cow-Farm-Simulation](https://github.com/miloszkrawczyk/Cow-Farm-Simulation) · Python terminal simulation

Observed: Weather affects grass across days. Pasture movement chooses free grass cells for living animals and avoids handing the same cell to multiple animals.

For Gogo: Useful as a written behaviour specification for believable grazing and rain aftermath. Do not treat this terminal simulation as an animation or sprite source.

Rights: No project-wide reuse licence located. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-07-17.

- [src/weather.py](https://github.com/miloszkrawczyk/Cow-Farm-Simulation/blob/8564f471a31a815abf0a6f6e2e509c8a83e9b2de/src/weather.py)
- [src/pasture/pasture.py](https://github.com/miloszkrawczyk/Cow-Farm-Simulation/blob/8564f471a31a815abf0a6f6e2e509c8a83e9b2de/src/pasture/pasture.py)

Project notices: [README.md](https://github.com/miloszkrawczyk/Cow-Farm-Simulation/blob/8564f471a31a815abf0a6f6e2e509c8a83e9b2de/README.md).

## 011. Fazenda Inteligente [Now]

[Soturine/fazenda-inteligente-cbr](https://github.com/Soturine/fazenda-inteligente-cbr) · TypeScript / Phaser

Observed: The case-based reasoning system retrieves, reuses and revises examples; validation rejects planting occupied ground and watering already waterlogged ground. Crop data specifies weather preferences.

For Gogo: A close-stack reference for context-aware hints without paying for an LLM call. Show the relevant crop and tool before a teaching cue; a full helper system belongs after still approval.

Rights: MIT code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-05-12.

- [src/systems/CBRSystem.ts](https://github.com/Soturine/fazenda-inteligente-cbr/blob/370676e3036001d16256c539efdba4fe2002ee69/src/systems/CBRSystem.ts)
- [src/data/cropTypes.ts](https://github.com/Soturine/fazenda-inteligente-cbr/blob/370676e3036001d16256c539efdba4fe2002ee69/src/data/cropTypes.ts)

Project notices: [LICENSE](https://github.com/Soturine/fazenda-inteligente-cbr/blob/370676e3036001d16256c539efdba4fe2002ee69/LICENSE), [README.md](https://github.com/Soturine/fazenda-inteligente-cbr/blob/370676e3036001d16256c539efdba4fe2002ee69/README.md).

## 012. Web3 Farming Game [Low fit]

[pranay123-stack/web3-farming-game](https://github.com/pranay123-stack/web3-farming-game) · Next.js / Phaser / Solidity

Observed: The sampled scene represents crops with growing text glyphs, while the player is procedurally drawn with eyes.

For Gogo: The list overstates its visual relevance. Do not import blockchain, NFTs, wallet flows or this character style into the Arabic-learning test.

Rights: MIT code; asset rights independent. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-08-27.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended.

- [frontend/game/scenes/MainScene.ts](https://github.com/pranay123-stack/web3-farming-game/blob/16b8bc172b6b7a9b666fbeeb007d5e035b586c3c/frontend/game/scenes/MainScene.ts)
- [frontend/game/sprites/Player.ts](https://github.com/pranay123-stack/web3-farming-game/blob/16b8bc172b6b7a9b666fbeeb007d5e035b586c3c/frontend/game/sprites/Player.ts)

Project notices: [LICENSE](https://github.com/pranay123-stack/web3-farming-game/blob/16b8bc172b6b7a9b666fbeeb007d5e035b586c3c/LICENSE), [README.md](https://github.com/pranay123-stack/web3-farming-game/blob/16b8bc172b6b7a9b666fbeeb007d5e035b586c3c/README.md).

## 013. Veloren [Later]

[veloren/veloren](https://github.com/veloren/veloren) · Rust voxel RPG

Observed: Farm-field generation uses spaced rows and weighted plant/empty selections. A quest transaction verifies required inventory before consuming it.

For Gogo: Study row rhythm, empty working space and reliable handovers. Voxel terrain, networking and Rust rendering are not a route to our native 16-pixel scenes.

Rights: GPL-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [world/src/site/plot/farm_field.rs](https://github.com/veloren/veloren/blob/585a91b4a76fcf5df7a4851127cf5907a3ce34df/world/src/site/plot/farm_field.rs)
- [rtsim/src/rule/npc_ai/quest.rs](https://github.com/veloren/veloren/blob/585a91b4a76fcf5df7a4851127cf5907a3ce34df/rtsim/src/rule/npc_ai/quest.rs)

Project notices: [LICENSE](https://github.com/veloren/veloren/blob/585a91b4a76fcf5df7a4851127cf5907a3ce34df/LICENSE), [README.md](https://github.com/veloren/veloren/blob/585a91b4a76fcf5df7a4851127cf5907a3ce34df/README.md).

## 014. Biomes [Later]

[ill-inc/biomes-game](https://github.com/ill-inc/biomes-game) · TypeScript / WebAssembly voxel MMO

Observed: Farming updates are divided into faster and slower work with per-shard limits; the client resolves terrain occupancy before farming actions.

For Gogo: Helpful later if many off-screen crops need cheap updates. A complete MMO backend is disproportionate to six design districts.

Rights: MIT code; content separately assessed. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-05-16.

- [src/server/gaia_v2/simulations/farming.ts](https://github.com/ill-inc/biomes-game/blob/669da235acbc5ec19720b047889c4aaa1c013ce2/src/server/gaia_v2/simulations/farming.ts)
- [src/client/game/helpers/farming.ts](https://github.com/ill-inc/biomes-game/blob/669da235acbc5ec19720b047889c4aaa1c013ce2/src/client/game/helpers/farming.ts)

Project notices: [LICENSE](https://github.com/ill-inc/biomes-game/blob/669da235acbc5ec19720b047889c4aaa1c013ce2/LICENSE), [README.md](https://github.com/ill-inc/biomes-game/blob/669da235acbc5ec19720b047889c4aaa1c013ce2/README.md).

## 015. Minetest / Luanti [Low fit]

[luanti-org/luanti](https://github.com/luanti-org/luanti) · Luanti, C++ / Lua voxel engine

Observed: The falling-node system and gamma-based light code are engine-level systems. Minetest is now named Luanti.

For Gogo: Useful engine research, not a Terraria-style 2D kit. Its games and mods have their own licences; the engine licence does not clear all of them.

Rights: LGPL-2.1-or-later code; root media notice CC-BY-SA-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-29.

- [builtin/game/falling.lua](https://github.com/luanti-org/luanti/blob/6c4c384dad062a44a31a6d67a498731d4bf8207c/builtin/game/falling.lua)
- [src/light.cpp](https://github.com/luanti-org/luanti/blob/6c4c384dad062a44a31a6d67a498731d4bf8207c/src/light.cpp)

Project notices: [COPYING.LESSER](https://github.com/luanti-org/luanti/blob/6c4c384dad062a44a31a6d67a498731d4bf8207c/COPYING.LESSER), [LICENSE.txt](https://github.com/luanti-org/luanti/blob/6c4c384dad062a44a31a6d67a498731d4bf8207c/LICENSE.txt), [README.md](https://github.com/luanti-org/luanti/blob/6c4c384dad062a44a31a6d67a498731d4bf8207c/README.md).

## 016. MineClone 5 [Low fit]

[kay27/MineClone5](https://github.com/kay27/MineClone5) · Lua game for Luanti

Observed: The GitHub copy points to a separate MineClone5 host and contains farming and world-generation code. The mirror snapshot is old.

For Gogo: Do not confuse it with MineClone2 or automatically substitute another Minecraft-like game. Neither voxel assets nor survival scope helps this stills test.

Rights: GPL-3.0 repository; media and mods need individual checks. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Historical/mirror source; GitHub pushed_at: 2022-07-13.

GitHub mirror; README names git.minetest.land/MineClone5/MineClone5 as upstream.

- [mods/ITEMS/mcl_farming/melon.lua](https://github.com/kay27/MineClone5/blob/b679fd8a13b52d73e6720d5ecde50ee3ec1367a5/mods/ITEMS/mcl_farming/melon.lua)
- [mods/ITEMS/mcl_farming/init.lua](https://github.com/kay27/MineClone5/blob/b679fd8a13b52d73e6720d5ecde50ee3ec1367a5/mods/ITEMS/mcl_farming/init.lua)

Project notices: [LICENSE.txt](https://github.com/kay27/MineClone5/blob/b679fd8a13b52d73e6720d5ecde50ee3ec1367a5/LICENSE.txt), [README.md](https://github.com/kay27/MineClone5/blob/b679fd8a13b52d73e6720d5ecde50ee3ec1367a5/README.md).

## 017. Terasology [Low fit]

[MovingBlocks/Terasology](https://github.com/MovingBlocks/Terasology) · Java voxel engine

Observed: InteractionSystem is an engine event handler for player interaction; this is the Terasology core, not a ready-made collection of 2D town scenes.

For Gogo: Reference only if an interaction design question arises. Its modules, build stack and visuals would create a separate project.

Rights: Apache-2.0 code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [engine/src/main/java/org/terasology/engine/logic/characters/interactions/InteractionSystem.java](https://github.com/MovingBlocks/Terasology/blob/e93629b4e71f77c78f35d82c4c9dd9e975ca062c/engine/src/main/java/org/terasology/engine/logic/characters/interactions/InteractionSystem.java)

Project notices: [LICENSE](https://github.com/MovingBlocks/Terasology/blob/e93629b4e71f77c78f35d82c4c9dd9e975ca062c/LICENSE), [LICENSE_ARTWORK](https://github.com/MovingBlocks/Terasology/blob/e93629b4e71f77c78f35d82c4c9dd9e975ca062c/LICENSE_ARTWORK), [README.md](https://github.com/MovingBlocks/Terasology/blob/e93629b4e71f77c78f35d82c4c9dd9e975ca062c/README.md).

## 018. Blackvoxel [Low fit]

[Blackvoxel/Blackvoxel](https://github.com/Blackvoxel/Blackvoxel) · C++ voxel sandbox

Observed: The blast-furnace type creates a per-block extension, and that extension saves its carbon quantity with a versioned format.

For Gogo: Evidence of persistent machine state, not a complete production chain in the inspected files. Mindustry and Widelands show the relevant work loop more clearly.

Rights: GPL-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2024-05-30.

- [src/ZVoxelType_BlastFurnace.cpp](https://github.com/Blackvoxel/Blackvoxel/blob/37697e13aab6b717cc2cd9f48f5223f0861a6d6c/src/ZVoxelType_BlastFurnace.cpp)
- [src/ZVoxelExtension_BlastFurnace.h](https://raw.githubusercontent.com/Blackvoxel/Blackvoxel/37697e13aab6b717cc2cd9f48f5223f0861a6d6c/src/ZVoxelExtension_BlastFurnace.h)

Project notices: [Copyright.txt](https://github.com/Blackvoxel/Blackvoxel/blob/37697e13aab6b717cc2cd9f48f5223f0861a6d6c/Copyright.txt), [LICENSE](https://github.com/Blackvoxel/Blackvoxel/blob/37697e13aab6b717cc2cd9f48f5223f0861a6d6c/LICENSE), [README.md](https://github.com/Blackvoxel/Blackvoxel/blob/37697e13aab6b717cc2cd9f48f5223f0861a6d6c/README.md).

## 019. Craft [Low fit]

[fogleman/Craft](https://github.com/fogleman/Craft) · C / OpenGL

Observed: World generation combines noise with chunk-edge padding; the renderer is a compact Minecraft-like example.

For Gogo: Useful for someone learning voxel rendering. It supplies neither our 2D scene language nor purposeful town life.

Rights: MIT code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2024-04-03.

- [src/world.c](https://github.com/fogleman/Craft/blob/d6888a6e1e54340358ce25b1220f410541360b6b/src/world.c)
- [src/main.c](https://github.com/fogleman/Craft/blob/d6888a6e1e54340358ce25b1220f410541360b6b/src/main.c)

Project notices: [LICENSE.md](https://github.com/fogleman/Craft/blob/d6888a6e1e54340358ce25b1220f410541360b6b/LICENSE.md), [README.md](https://github.com/fogleman/Craft/blob/d6888a6e1e54340358ce25b1220f410541360b6b/README.md).

## 020. ClassiCube [Low fit]

[ClassiCube/ClassiCube](https://github.com/ClassiCube/ClassiCube) · C / OpenGL voxel client

Observed: Lighting uses a heightmap and the environment renderer controls viewpoint-dependent fog.

For Gogo: A rendering reference with little transfer to native pixel stills. Minecraft-like branding and textures are not cleared simply because client code is public.

Rights: Custom repository licence; inspect its exact terms. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-28.

- [src/Lighting.c](https://github.com/ClassiCube/ClassiCube/blob/bb0c45e890ae963b1d5e43ebd3a90e6d69a086c5/src/Lighting.c)
- [src/EnvRenderer.c](https://github.com/ClassiCube/ClassiCube/blob/bb0c45e890ae963b1d5e43ebd3a90e6d69a086c5/src/EnvRenderer.c)

Project notices: [license.txt](https://github.com/ClassiCube/ClassiCube/blob/bb0c45e890ae963b1d5e43ebd3a90e6d69a086c5/license.txt), [readme.md](https://github.com/ClassiCube/ClassiCube/blob/bb0c45e890ae963b1d5e43ebd3a90e6d69a086c5/readme.md).

## 021. Farlands [Low fit]

[D00Med/farlands](https://github.com/D00Med/farlands) · Lua game for Luanti

Observed: The D00Med repository is a Minetest/Luanti game, with Lua farming code. It is not the 2D farming game implied by the supplied description.

For Gogo: Identity corrected. Do not confuse this with the separate commercial game also named Farlands.

Rights: Per-mod terms; no blanket art clearance. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2018-06-01.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended. Luanti voxel subgame, not a 2D game and not the commercial space farming game of the same name.

- [mods/farming/init.lua](https://github.com/D00Med/farlands/blob/180f9ecf3c1166a775443b4c895ffa6d98a27228/mods/farming/init.lua)

Project notices: [README.txt](https://github.com/D00Med/farlands/blob/180f9ecf3c1166a775443b4c895ffa6d98a27228/README.txt).

## 022. Asuna [Later]

[asuna-mt/asuna](https://github.com/asuna-mt/asuna) · Lua game assembled from Luanti mods

Observed: The root is mainly a composition of submodules. Asuna's own biome module gathers and adjusts biome definitions rather than providing one self-contained world engine.

For Gogo: Useful for defining district plant families and terrain identities. Inspect the actual submodule before borrowing; music, fantasy content and voxel art are outside Gogo's direction.

Rights: Root and many submodule licences; check each source. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2025-06-25.

- [.gitmodules](https://github.com/asuna-mt/asuna/blob/0cb527a96cf744bb012be33a7759f84ff45d6be1/.gitmodules)
- [README.md](https://github.com/asuna-mt/asuna/blob/0cb527a96cf744bb012be33a7759f84ff45d6be1/README.md)
- [asuna_core/biomes.lua](https://raw.githubusercontent.com/asuna-mt/asuna_game_mods/1179ae67f505335a268f3a56788f472d1e43dd24/asuna_core/biomes.lua)

Project notices: [LICENSE](https://github.com/asuna-mt/asuna/blob/0cb527a96cf744bb012be33a7759f84ff45d6be1/LICENSE), [README.md](https://github.com/asuna-mt/asuna/blob/0cb527a96cf744bb012be33a7759f84ff45d6be1/README.md), [README.md](https://github.com/asuna-mt/asuna/blob/0cb527a96cf744bb012be33a7759f84ff45d6be1/README.md).

## 023. Novora [Low fit]

[https://codeberg.org/Hacknique/Novora](https://codeberg.org/Hacknique/Novora) · Godot / GDScript voxel prototype

Observed: The inspected voxel script exposes a shader highlight on a StaticBody3D. VERSION reports 0.0.2.

For Gogo: The public files inspected do not substantiate a mature procedural-survival toolkit. Low immediate value; do not equate a prototype description with delivered scope.

Rights: AGPL-3.0 code; CC-BY-SA-4.0 media notice. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; Host updated_at: 2024-12-03.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended.

- [scripts/Global/Game.gd](https://codeberg.org/Hacknique/Novora/src/commit/aeba35c5883328bd37dbba753f64176a7e9eff6c/scripts/Global/Game.gd)
- [scripts/Objects/Voxel.gd](https://codeberg.org/Hacknique/Novora/src/commit/aeba35c5883328bd37dbba753f64176a7e9eff6c/scripts/Objects/Voxel.gd)

Project notices: [LICENSE](https://codeberg.org/Hacknique/Novora/src/commit/aeba35c5883328bd37dbba753f64176a7e9eff6c/LICENSE), [README.md](https://codeberg.org/Hacknique/Novora/src/commit/aeba35c5883328bd37dbba753f64176a7e9eff6c/README.md).

## 024. Exile [Later]

[https://codeberg.org/Mantar/Exile](https://codeberg.org/Mantar/Exile) · Lua game for Luanti

Observed: Crafting checks station type, station level, recipe unlocks and missing ingredients. Climate code includes altitude and heat effects.

For Gogo: Strong reference for placing the right work at the right station and showing resources. Its detailed survival pressures are not appropriate defaults for Gogo.

Rights: Mixed component terms; sampled crafting LGPL-2.1-or-later. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; Host updated_at: 2026-10-01.

- [mods/crafting/api.lua](https://codeberg.org/Mantar/Exile/src/commit/6ce6adfc9667aa764bc693e32b3a06caa70f070b/mods/crafting/api.lua)
- [mods/climate/temperature.lua](https://codeberg.org/Mantar/Exile/src/commit/6ce6adfc9667aa764bc693e32b3a06caa70f070b/mods/climate/temperature.lua)

Project notices: [LICENSE.txt](https://codeberg.org/Mantar/Exile/src/commit/6ce6adfc9667aa764bc693e32b3a06caa70f070b/LICENSE.txt), [README.md](https://codeberg.org/Mantar/Exile/src/commit/6ce6adfc9667aa764bc693e32b3a06caa70f070b/README.md).

## 025. Repixture [Later]

[https://codeberg.org/Wuzzy/Repixture](https://codeberg.org/Wuzzy/Repixture) · Lua game for Luanti

Observed: Farming checks suitable ground. Mob tasks detect lack of positional or path progress and can stop a stuck action.

For Gogo: Useful after stills for animals that recover when blocked. The general idea can be implemented in Phaser without importing the Luanti mob stack.

Rights: Component licences apply; sampled source inspected. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; Host updated_at: 2026-09-29.

- [mods/rp_farming/api.lua](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/mods/rp_farming/api.lua)
- [mods/rp_mobs/task_templates.lua](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/mods/rp_mobs/task_templates.lua)

Project notices: [LICENSE.txt](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/LICENSE.txt), [LICENSE_AGPLv3.txt](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/LICENSE_AGPLv3.txt), [LICENSE_CC0.txt](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/LICENSE_CC0.txt), [LICENSE_CC_BY_SA_4_0.txt](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/LICENSE_CC_BY_SA_4_0.txt), [LICENSE_LGPLv2_1.txt](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/LICENSE_LGPLv2_1.txt), [LICENSE_MIT.txt](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/LICENSE_MIT.txt), [README.md](https://codeberg.org/Wuzzy/Repixture/src/commit/8254c8e0064ebb1efdadef2573a7928cad7340e9/README.md).

## 026. Hades Revisited [Low fit]

[https://codeberg.org/Wuzzy/Hades_Revisited](https://codeberg.org/Wuzzy/Hades_Revisited) · Lua game for Luanti

Observed: Fertiliser performs real growth operations, but the sampled atmosphere API returns fixed clean/hot/dry values.

For Gogo: Do not describe this snapshot as a working dynamic atmosphere simulation. Limited useful growth reference, otherwise low fit.

Rights: Component licences apply; no blanket asset clearance. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; Host updated_at: 2026-09-18.

- [mods/hades_atmos/init.lua](https://codeberg.org/Wuzzy/Hades_Revisited/src/commit/8efb24f00421acf9114f43ae61e8c76d5d009d8a/mods/hades_atmos/init.lua)
- [mods/hades_fertilizer/init.lua](https://codeberg.org/Wuzzy/Hades_Revisited/src/commit/8efb24f00421acf9114f43ae61e8c76d5d009d8a/mods/hades_fertilizer/init.lua)

Project notices: [LICENSE.txt](https://codeberg.org/Wuzzy/Hades_Revisited/src/commit/8efb24f00421acf9114f43ae61e8c76d5d009d8a/LICENSE.txt), [LICENSE_CC_BY_SA_3_0.txt](https://codeberg.org/Wuzzy/Hades_Revisited/src/commit/8efb24f00421acf9114f43ae61e8c76d5d009d8a/LICENSE_CC_BY_SA_3_0.txt), [LICENSE_LGPLv2_1.txt](https://codeberg.org/Wuzzy/Hades_Revisited/src/commit/8efb24f00421acf9114f43ae61e8c76d5d009d8a/LICENSE_LGPLv2_1.txt), [README.md](https://codeberg.org/Wuzzy/Hades_Revisited/src/commit/8efb24f00421acf9114f43ae61e8c76d5d009d8a/README.md).

## 027. Cubyz [Low fit]

[PixelGuys/Cubyz](https://github.com/PixelGuys/Cubyz) · Zig voxel game

Observed: Current source is Zig. Biome generation uses seeded selection, and structure blueprints have registration and rotation logic.

For Gogo: Useful concepts for repeatable layouts. This is not a 2D browser toolkit, and older descriptions of its implementation language can mislead.

Rights: GPL-3.0 code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [src/server/terrain/biomes.zig](https://github.com/PixelGuys/Cubyz/blob/c14af70bba10afd2a3ae3dc9f91624c8a7af48ea/src/server/terrain/biomes.zig)
- [src/server/terrain/sbb.zig](https://github.com/PixelGuys/Cubyz/blob/c14af70bba10afd2a3ae3dc9f91624c8a7af48ea/src/server/terrain/sbb.zig)

Project notices: [LICENSE](https://github.com/PixelGuys/Cubyz/blob/c14af70bba10afd2a3ae3dc9f91624c8a7af48ea/LICENSE), [README.md](https://github.com/PixelGuys/Cubyz/blob/c14af70bba10afd2a3ae3dc9f91624c8a7af48ea/README.md).

## 028. LucKey Park [Low fit]

[https://gitlab.com/LucKeyProductions/games/Park](https://gitlab.com/luckeyproductions/games/park) · C++ / Dry engine

Observed: Orthogonal pathfinding builds routes or returns no route; people data includes saved state and employment.

For Gogo: A theme-park project rather than a ready transport-and-crafting system. CorsixTH and Stendhal are clearer sources for the human activity Gogo needs.

Rights: GPL-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitLab last activity: 2026-09-12.

- [src/people/person.cpp](https://gitlab.com/luckeyproductions/games/park/-/blob/main/src/people/person.cpp)
- [src/pathfinder.cpp](https://gitlab.com/luckeyproductions/games/park/-/blob/main/src/pathfinder.cpp)

Project notices: [LICENSE](https://gitlab.com/luckeyproductions/games/park/-/blob/main/LICENSE), [LICENSE_ASSETS.md](https://gitlab.com/luckeyproductions/games/park/-/blob/main/LICENSE_ASSETS.md), [README.md](https://gitlab.com/luckeyproductions/games/park/-/blob/main/README.md).

## 029. Flare: Empyrean Campaign [Later]

[flareteam/flare-game](https://github.com/flareteam/flare-game) · FLARE campaign data

Observed: Campaign quest definitions use required and excluded conditions; NPC dialogue changes quest state. The repository is campaign content, not the FLARE engine itself.

For Gogo: Good for a market request with visible before/after stages. Do not import combat themes or assume its isometric art fits our pixel scale.

Rights: Mostly CC-BY-SA-3.0 content; engine separately GPL. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-08-08.

- [mods/empyrean_campaign/quests/0010_krolan.txt](https://github.com/flareteam/flare-game/blob/af6eee6d339ac98011864bfe89da837fe7769c28/mods/empyrean_campaign/quests/0010_krolan.txt)
- [mods/empyrean_campaign/npcs/base/abasi/quest_intro1.txt](https://github.com/flareteam/flare-game/blob/af6eee6d339ac98011864bfe89da837fe7769c28/mods/empyrean_campaign/npcs/base/abasi/quest_intro1.txt)

Project notices: [LICENSE.txt](https://github.com/flareteam/flare-game/blob/af6eee6d339ac98011864bfe89da837fe7769c28/LICENSE.txt), [README](https://github.com/flareteam/flare-game/blob/af6eee6d339ac98011864bfe89da837fe7769c28/README), [README.md](https://github.com/flareteam/flare-game/blob/af6eee6d339ac98011864bfe89da837fe7769c28/README.md).

## 030. Endless Sky [Later]

[endless-sky/endless-sky](https://github.com/endless-sky/endless-sky) · C++ space RPG

Observed: Mission code handles acceptance, completion and failure; conversations support conditional branches.

For Gogo: A useful reference for contextual delivery requests later. Space visuals offer almost no benefit for the Oasis stills.

Rights: GPL-3.0 code; individual media exceptions. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [source/Mission.cpp](https://github.com/endless-sky/endless-sky/blob/bcd9bbdd4194b3f905e83d51fc8f431662301720/source/Mission.cpp)
- [source/Conversation.cpp](https://github.com/endless-sky/endless-sky/blob/bcd9bbdd4194b3f905e83d51fc8f431662301720/source/Conversation.cpp)

Project notices: [README.md](https://github.com/endless-sky/endless-sky/blob/bcd9bbdd4194b3f905e83d51fc8f431662301720/README.md), [copyright](https://github.com/endless-sky/endless-sky/blob/bcd9bbdd4194b3f905e83d51fc8f431662301720/copyright), [license.txt](https://github.com/endless-sky/endless-sky/blob/bcd9bbdd4194b3f905e83d51fc8f431662301720/license.txt).

## 031. Naev [Later]

[naev/naev](https://github.com/naev/naev) · C / Lua space RPG

Observed: The sampled mineral delivery mission specifies prerequisites, commodity and destination. The project identifies Codeberg as its current home.

For Gogo: Adapt the structure of a delivery story, not its science-fiction content. Respect the project's contribution policy if ever proposing upstream changes.

Rights: GPL-3.0 code with media exceptions. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-28.

- [dat/missions/trader/mineral_request.lua](https://github.com/naev/naev/blob/bb03eaa47328b181bee2099cb1aee58d149c2f4e/dat/missions/trader/mineral_request.lua)
- [src/dialogue.c](https://github.com/naev/naev/blob/bb03eaa47328b181bee2099cb1aee58d149c2f4e/src/dialogue.c)

Project notices: [LICENSE](https://github.com/naev/naev/blob/bb03eaa47328b181bee2099cb1aee58d149c2f4e/LICENSE), [Readme.md](https://github.com/naev/naev/blob/bb03eaa47328b181bee2099cb1aee58d149c2f4e/Readme.md).

[Additional primary source / current home](https://codeberg.org/naev/naev).

## 032. Oolite [Low fit]

[OoliteProject/oolite](https://github.com/OoliteProject/oolite) · Objective-C / JavaScript, 3D space game

Observed: The population script assigns traffic roles and frequencies. Oolite is 3D, despite its placement under 2D adventures in the list.

For Gogo: A distant reference for purposeful traffic. Root licence and file notices matter more than a package-manager label.

Rights: GPL-2.0 repository, not the package.json ISC label. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-24.

- [Resources/Scripts/oolite-populator.js](https://github.com/OoliteProject/oolite/blob/8ffe02de840f983e3e5e7b707afa3c7b60bae917/Resources/Scripts/oolite-populator.js)

Project notices: [LICENSE.md](https://github.com/OoliteProject/oolite/blob/8ffe02de840f983e3e5e7b707afa3c7b60bae917/LICENSE.md), [README.md](https://github.com/OoliteProject/oolite/blob/8ffe02de840f983e3e5e7b707afa3c7b60bae917/README.md).

## 033. Hero of Allacrost [Later]

[rootslinux/allacrost](https://github.com/rootslinux/allacrost) · C++ / Lua RPG

Observed: The map-event supervisor supports delayed events and map context; dialogue progresses through lines and choices.

For Gogo: Reference for small authored sequences. Old code and letter-based presentation should not become Gogo's Arabic text system.

Rights: GPL notices in source; assets require separate review. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2018-06-23.

- [src/modes/map/map_events.cpp](https://github.com/rootslinux/allacrost/blob/4ebaf650a79a5033e52c9ab3778a4e2c49df8292/src/modes/map/map_events.cpp)
- [src/common/dialogue.cpp](https://github.com/rootslinux/allacrost/blob/4ebaf650a79a5033e52c9ab3778a4e2c49df8292/src/common/dialogue.cpp)

Project notices: [README.md](https://github.com/rootslinux/allacrost/blob/4ebaf650a79a5033e52c9ab3778a4e2c49df8292/README.md), [licenses.txt](https://github.com/rootslinux/allacrost/blob/4ebaf650a79a5033e52c9ab3778a4e2c49df8292/licenses.txt).

## 034. GalaxyMage [Low fit]

[jemofthewest/GalaxyMage](https://github.com/jemofthewest/GalaxyMage) · Python tactical RPG, historical repair fork

Observed: Scenario generation builds terrain primitives; the sampled Python contains Python-2-era syntax.

For Gogo: A historical tactical-map reference, not an easy modern starter. Its height and battle systems do not solve the current look.

Rights: GPL-2.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Historical/mirror source; GitHub pushed_at: 2012-07-29.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended. Historical source/revival mirror; do not assume current official upstream.

- [src/engine/Scenario.py](https://github.com/jemofthewest/GalaxyMage/blob/2037a23d411fcf90064eb314011519bdd48ef28a/src/engine/Scenario.py)
- [src/engine/MapGenerator.py](https://github.com/jemofthewest/GalaxyMage/blob/2037a23d411fcf90064eb314011519bdd48ef28a/src/engine/MapGenerator.py)

Project notices: [COPYRIGHT.txt](https://github.com/jemofthewest/GalaxyMage/blob/2037a23d411fcf90064eb314011519bdd48ef28a/COPYRIGHT.txt), [README.txt](https://github.com/jemofthewest/GalaxyMage/blob/2037a23d411fcf90064eb314011519bdd48ef28a/README.txt).

## 035. SilverTree [Low fit]

[LibreGamesArchive/silvertree](https://github.com/LibreGamesArchive/silvertree) · C++ 3D RPG, historical archive

Observed: Terrain definitions combine textures, movement costs and cliff treatments; the map implements line of sight. This is the old SilverTree archive.

For Gogo: Correct the 2D label. It offers general terrain reasoning but no fitting world-art pipeline; archival availability is not proof of maintenance.

Rights: GPL-3.0 code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Historical/mirror source; GitHub pushed_at: 2015-07-20.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended. Archived Google Code export, not an active 2D RPG project.

- [data/terrain.cfg](https://github.com/LibreGamesArchive/silvertree/blob/57e5d06ba3c0c2f43cd9ae0633d661459be4d83e/data/terrain.cfg)
- [src/gamemap.cpp](https://github.com/LibreGamesArchive/silvertree/blob/57e5d06ba3c0c2f43cd9ae0633d661459be4d83e/src/gamemap.cpp)

Project notices: [LICENSE](https://github.com/LibreGamesArchive/silvertree/blob/57e5d06ba3c0c2f43cd9ae0633d661459be4d83e/LICENSE), [README.md](https://github.com/LibreGamesArchive/silvertree/blob/57e5d06ba3c0c2f43cd9ae0633d661459be4d83e/README.md).

## 036. Egoboo [Low fit]

[egoboo/egoboo](https://github.com/egoboo/egoboo) · C++ 3D dungeon RPG

Observed: Quest-log code distinguishes active and completed quests.

For Gogo: Too little distinctive value for this stage. Its 3D dungeon presentation and combat systems are distant from Gogo's needs.

Rights: GPL-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2025-03-02.

- [egolib/library/src/egolib/game/Logic/QuestLog.cpp](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/egolib/library/src/egolib/game/Logic/QuestLog.cpp)

Project notices: [COPYING](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/COPYING), [LICENSE](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/LICENSE), [README](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/README), [README.Linux](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/README.Linux), [README.MinGW](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/README.MinGW), [README.OSX](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/README.OSX), [README.VisualStudio](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/README.VisualStudio), [README.Windows](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/README.Windows), [README.md](https://github.com/egoboo/egoboo/blob/401393e1341ef766a70dbbe54efcf75d2b8384cd/README.md).

## 037. Daggerfall Unity [Later]

[Interkarma/daggerfall-unity](https://github.com/Interkarma/daggerfall-unity) · Unity / C# engine recreation

Observed: NPC clicks can trigger quest tasks, while weather state reacts to interior/exterior changes.

For Gogo: Study contextual triggers later. This is not an MIT-licensed supply of all Daggerfall characters, buildings and textures.

Rights: MIT code; original Daggerfall data separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-14.

- [Assets/Scripts/Game/Questing/Actions/ClickedNpc.cs](https://github.com/Interkarma/daggerfall-unity/blob/2343305d1d83ccc0de57a81e3b1e61188a997e34/Assets/Scripts/Game/Questing/Actions/ClickedNpc.cs)
- [Assets/Scripts/Game/PlayerWeather.cs](https://github.com/Interkarma/daggerfall-unity/blob/2343305d1d83ccc0de57a81e3b1e61188a997e34/Assets/Scripts/Game/PlayerWeather.cs)

Project notices: [LICENSE](https://github.com/Interkarma/daggerfall-unity/blob/2343305d1d83ccc0de57a81e3b1e61188a997e34/LICENSE), [README.md](https://github.com/Interkarma/daggerfall-unity/blob/2343305d1d83ccc0de57a81e3b1e61188a997e34/README.md).

## 038. OpenMW [Later]

[OpenMW/openmw](https://github.com/OpenMW/openmw) · C++ Morrowind engine recreation

Observed: Wander AI and quest records are present in the sampled source; it is an engine recreation, not an original free Morrowind asset pack.

For Gogo: Potential reference for NPC activity states, but Exult is much more directly useful. Do not import original game data.

Rights: GPL-3.0 engine; original game assets separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [apps/openmw/mwmechanics/aiwander.cpp](https://github.com/OpenMW/openmw/blob/ed200b9e630020550abd612b035b73f289e8c24e/apps/openmw/mwmechanics/aiwander.cpp)
- [apps/openmw/mwdialogue/quest.cpp](https://github.com/OpenMW/openmw/blob/ed200b9e630020550abd612b035b73f289e8c24e/apps/openmw/mwdialogue/quest.cpp)

Project notices: [LICENSE](https://github.com/OpenMW/openmw/blob/ed200b9e630020550abd612b035b73f289e8c24e/LICENSE), [README.md](https://github.com/OpenMW/openmw/blob/ed200b9e630020550abd612b035b73f289e8c24e/README.md).

[Additional primary source / current home](https://gitlab.com/OpenMW/openmw).

## 039. GemRB [Later]

[gemrb/gemrb](https://github.com/gemrb/gemrb) · C++ Infinity Engine recreation

Observed: Door handling maintains different open/closed collision areas. Ambient-sound code varies gain, timing and pitch.

For Gogo: Good later references for a doorway that changes reachability and non-musical ambience. Our stills need visible door clearance now, not this engine.

Rights: GPL-2.0 code; original game data separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-26.

- [gemrb/core/Scriptable/Door.cpp](https://github.com/gemrb/gemrb/blob/5552ade1d360fc487be0450eb2a4044fc969439b/gemrb/core/Scriptable/Door.cpp)
- [gemrb/core/Audio/Ambient.cpp](https://github.com/gemrb/gemrb/blob/5552ade1d360fc487be0450eb2a4044fc969439b/gemrb/core/Audio/Ambient.cpp)

Project notices: [COPYING](https://github.com/gemrb/gemrb/blob/5552ade1d360fc487be0450eb2a4044fc969439b/COPYING), [README.md](https://github.com/gemrb/gemrb/blob/5552ade1d360fc487be0450eb2a4044fc969439b/README.md).

## 040. Exult [Now]

[exult/exult](https://github.com/exult/exult) · C++ Ultima VII engine recreation

Observed: Bake_schedule is a real sequence: obtain flour, reach a table, make dough, use the oven and find display space. It checks reachable work surfaces and occupied spots.

For Gogo: The strongest living-work reference here. Arrange the bakery and other workshops so every stage has a place and a path. Write original Gogo logic; do not copy GPL code or extract Ultima art into the product.

Rights: GPL-2.0 code; original Ultima VII art separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-16.

- [schedule.cc](https://github.com/exult/exult/blob/8b6ab6b43edee47e93238b37aab3f8bde2553a5f/schedule.cc)

Project notices: [COPYING](https://github.com/exult/exult/blob/8b6ab6b43edee47e93238b37aab3f8bde2553a5f/COPYING), [README](https://github.com/exult/exult/blob/8b6ab6b43edee47e93238b37aab3f8bde2553a5f/README), [README.macOS](https://github.com/exult/exult/blob/8b6ab6b43edee47e93238b37aab3f8bde2553a5f/README.macOS), [README.md](https://github.com/exult/exult/blob/8b6ab6b43edee47e93238b37aab3f8bde2553a5f/README.md), [README.windows](https://github.com/exult/exult/blob/8b6ab6b43edee47e93238b37aab3f8bde2553a5f/README.windows).

## 041. Freeablo [Low fit]

[wheybags/freeablo](https://github.com/wheybags/freeablo) · C++ Diablo recreation

Observed: NPC setup loads original executable-derived data and sprite paths; actor code handles map removal and death.

For Gogo: An engine reimplementation, not a clean original art donor. Its most prominent systems are not the calm social world being tested.

Rights: GPL-3.0 code; Diablo data separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2023-04-13.

- [components/diabloexe/npc.cpp](https://github.com/wheybags/freeablo/blob/7e0844e0887634cb7f0d61eed8a9a573e8806f2d/components/diabloexe/npc.cpp)
- [apps/freeablo/faworld/actor.cpp](https://github.com/wheybags/freeablo/blob/7e0844e0887634cb7f0d61eed8a9a573e8806f2d/apps/freeablo/faworld/actor.cpp)

Project notices: [LICENSE.TXT](https://github.com/wheybags/freeablo/blob/7e0844e0887634cb7f0d61eed8a9a573e8806f2d/LICENSE.TXT), [readme.md](https://github.com/wheybags/freeablo/blob/7e0844e0887634cb7f0d61eed8a9a573e8806f2d/readme.md).

## 042. DevilutionX [Excluded]

[diasurgical/devilutionX](https://github.com/diasurgical/DevilutionX) · C++ Diablo / Hellfire port

Observed: The current licence is not ordinary permissive open source. The sampled lighting code is tied to tile properties; original Diablo files are a separate requirement.

For Gogo: Keep out of the commercial source/art donor set unless separately cleared. No need to resolve this for our stills when suitable alternatives exist.

Rights: Current Sustainable Use License; commercial-product reuse not cleared. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-28.

- [Source/lighting.cpp](https://github.com/diasurgical/DevilutionX/blob/452eeccc7460d5bd427ca21c9e47f89b953d9e28/Source/lighting.cpp)

Project notices: [LICENSE.md](https://github.com/diasurgical/DevilutionX/blob/452eeccc7460d5bd427ca21c9e47f89b953d9e28/LICENSE.md), [README.md](https://github.com/diasurgical/DevilutionX/blob/452eeccc7460d5bd427ca21c9e47f89b953d9e28/README.md).

## 043. OpenEnroth [Low fit]

[OpenEnroth/OpenEnroth](https://github.com/OpenEnroth/OpenEnroth) · C++ Might and Magic recreation

Observed: Actor interaction checks action state and friendliness. The README says only Might and Magic VII is playable at this stage.

For Gogo: The VI-VIII description overstates current playable coverage. No compelling advantage for the Gogo visual test.

Rights: LGPL-3.0 code; original data separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [src/Engine/Interaction.cpp](https://github.com/OpenEnroth/OpenEnroth/blob/fff3bbc9fad29c10dbef137e2ea6e9b8a86ffe61/src/Engine/Interaction.cpp)
- [src/Engine/Graphics/Weather.cpp](https://github.com/OpenEnroth/OpenEnroth/blob/fff3bbc9fad29c10dbef137e2ea6e9b8a86ffe61/src/Engine/Graphics/Weather.cpp)

Project notices: [LICENSE](https://github.com/OpenEnroth/OpenEnroth/blob/fff3bbc9fad29c10dbef137e2ea6e9b8a86ffe61/LICENSE), [README.md](https://github.com/OpenEnroth/OpenEnroth/blob/fff3bbc9fad29c10dbef137e2ea6e9b8a86ffe61/README.md).

## 044. reone [Low fit]

[seedhartha/reone](https://github.com/seedhartha/reone) · C++ KOTOR engine recreation

Observed: The sampled interact-object action still contains a TODO and returns complete immediately.

For Gogo: A concrete example of a feature-shaped file that is not a finished feature. Do not cite this action as working interaction design.

Rights: GPL-3.0 code; original game data separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2025-04-06.

- [src/libs/game/action/interactobject.cpp](https://github.com/seedhartha/reone/blob/9417f636f2d13c7b2f359308525009f286d765c0/src/libs/game/action/interactobject.cpp)

Project notices: [COPYING](https://github.com/seedhartha/reone/blob/9417f636f2d13c7b2f359308525009f286d765c0/COPYING), [README.md](https://github.com/seedhartha/reone/blob/9417f636f2d13c7b2f359308525009f286d765c0/README.md).

## 045. Kandria [Later]

[Shirakumo/kandria](https://github.com/Shirakumo/kandria) · Common Lisp action RPG

Observed: Quest/task code distinguishes inactive, unresolved and completed states and checks activation conditions. The archived GitHub repository points to Codeberg.

For Gogo: Useful event-state reference, not permission to take the commercial game's art. Historical mirror status alone does not mean the project has no current home.

Rights: Zlib code; commercial game assets not blanket-cleared. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Archived snapshot; GitHub pushed_at: 2026-05-17.

- [quest/task.lisp](https://github.com/Shirakumo/kandria/blob/4e10f3b503371145c4dfa3e7a626667763c6da22/quest/task.lisp)
- [quest/trigger.lisp](https://github.com/Shirakumo/kandria/blob/4e10f3b503371145c4dfa3e7a626667763c6da22/quest/trigger.lisp)

Project notices: [LICENSE](https://github.com/Shirakumo/kandria/blob/4e10f3b503371145c4dfa3e7a626667763c6da22/LICENSE), [README.md](https://github.com/Shirakumo/kandria/blob/4e10f3b503371145c4dfa3e7a626667763c6da22/README.md), [README.mess](https://github.com/Shirakumo/kandria/blob/4e10f3b503371145c4dfa3e7a626667763c6da22/README.mess).

[Additional primary source / current home](https://codeberg.org/shirakumo/kandria).

## 046. Space Station 14 [Later]

[space-wizards/space-station-14](https://github.com/space-wizards/space-station-14) · C# multiplayer simulation

Observed: Plant trays update water and nutrients with status warnings; construction code treats anchored objects explicitly.

For Gogo: Useful world-state cues and placement rules. Do not import the adult-content setting, network complexity or assume every sprite shares the code licence.

Rights: MIT code; per-asset metadata, many CC-BY-SA and some NC. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [Content.Shared/Botany/Systems/PlantTraySystem.cs](https://github.com/space-wizards/space-station-14/blob/9619bc377085a87f6634f59698f86e3f490097a3/Content.Shared/Botany/Systems/PlantTraySystem.cs)
- [Content.Shared/Construction/SharedConstructionSystem.cs](https://github.com/space-wizards/space-station-14/blob/9619bc377085a87f6634f59698f86e3f490097a3/Content.Shared/Construction/SharedConstructionSystem.cs)

Project notices: [LICENSE.TXT](https://github.com/space-wizards/space-station-14/blob/9619bc377085a87f6634f59698f86e3f490097a3/LICENSE.TXT), [README.md](https://github.com/space-wizards/space-station-14/blob/9619bc377085a87f6634f59698f86e3f490097a3/README.md).

## 047. Isleward [Later]

[https://gitlab.com/Isleward/isleward](https://gitlab.com/Isleward/isleward) · JavaScript browser MMO

Observed: Gather-resource quests validate resource type/quality and quantity; quest completion checks readiness before firing completion events.

For Gogo: A browser-native reference for honest task completion. A whole MMO server and its art are not needed to show a clear trade interaction in stills.

Rights: AGPL-3.0 repository; assets need separate clearance. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitLab last activity: 2026-09-24.

- [src/server/config/quests/templates/questGatherResource.js](https://gitlab.com/Isleward/isleward/-/blob/master/src/server/config/quests/templates/questGatherResource.js)
- [src/server/components/quests.js](https://gitlab.com/Isleward/isleward/-/blob/master/src/server/components/quests.js)

Project notices: [LICENSE](https://gitlab.com/Isleward/isleward/-/blob/master/LICENSE), [README.md](https://gitlab.com/Isleward/isleward/-/blob/master/README.md).

## 048. Stendhal [Now]

[arianne/stendhal](https://github.com/arianne/stendhal) · Java / web MMORPG

Observed: ChefNPC defines a route past a well, barrel, table, sink, pot and oven. Its production request connects ingredients and work time.

For Gogo: Very strong reference for purposeful townspeople. Map Gogo's own chores onto real reachable stations, and keep its own culture, dialogue and art.

Rights: GPL-2.0-or-later server; AGPL web client; varied art. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-07-12.

- [src/games/stendhal/server/maps/semos/bakery/ChefNPC.java](https://github.com/arianne/stendhal/blob/fcd8330db06034098f9b164aa67fed82f261ae59/src/games/stendhal/server/maps/semos/bakery/ChefNPC.java)
- [src/games/stendhal/server/maps/semos/bakery/ItemsOnTable.java](https://github.com/arianne/stendhal/blob/fcd8330db06034098f9b164aa67fed82f261ae59/src/games/stendhal/server/maps/semos/bakery/ItemsOnTable.java)

Project notices: [LICENSE.txt](https://github.com/arianne/stendhal/blob/fcd8330db06034098f9b164aa67fed82f261ae59/LICENSE.txt), [README.md](https://github.com/arianne/stendhal/blob/fcd8330db06034098f9b164aa67fed82f261ae59/README.md).

## 049. Children of Ur [Low fit]

[ChildrenOfUr/coUclient](https://github.com/ChildrenOfUr/coUclient) · Dart browser MMO client

Observed: The archived coUclient contains plant and NPC entity code. Only the client was inspected, not its whole backend ecosystem.

For Gogo: Historical browser-world reference. It is not evidence of a maintained complete MMO or a ready pixel-art library.

Rights: MIT client; server and media separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Archived snapshot; GitHub pushed_at: 2019-02-22.

- [lib/src/game/entities/plant.dart](https://github.com/ChildrenOfUr/coUclient/blob/10362e96cf306499aaa9342d3b79928e5359ee7d/lib/src/game/entities/plant.dart)
- [lib/src/game/entities/npc.dart](https://github.com/ChildrenOfUr/coUclient/blob/10362e96cf306499aaa9342d3b79928e5359ee7d/lib/src/game/entities/npc.dart)

Project notices: [LICENSE](https://github.com/ChildrenOfUr/coUclient/blob/10362e96cf306499aaa9342d3b79928e5359ee7d/LICENSE), [README.md](https://github.com/ChildrenOfUr/coUclient/blob/10362e96cf306499aaa9342d3b79928e5359ee7d/README.md).

## 050. Illarion [Later]

[Illarion-eV/Illarion-Content](https://github.com/Illarion-eV/Illarion-Content) · Lua MMORPG content

Observed: The inspected repository contains scripted world/crafting content rather than the entire client and server.

For Gogo: Useful for how local world actions are authored. Do not treat one content repository as an end-to-end game framework or a rights-cleared art pack.

Rights: AGPL-3.0 content repository. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-23.

- [craft/final/baking.lua](https://github.com/Illarion-eV/Illarion-Content/blob/69eba0dca3457732916f7fecc7941f80028454de/craft/final/baking.lua)
- [craft/gathering/farming.lua](https://github.com/Illarion-eV/Illarion-Content/blob/69eba0dca3457732916f7fecc7941f80028454de/craft/gathering/farming.lua)

Project notices: [COPYING](https://github.com/Illarion-eV/Illarion-Content/blob/69eba0dca3457732916f7fecc7941f80028454de/COPYING).

## 051. Crossfire [Later]

[TitusCF/crossfire-server](https://github.com/TitusCF/crossfire-server) · C server, SourceForge mirror

Observed: Recipe parsing and skill handling are substantive server systems. The selected GitHub repository is a mirror of Crossfire's older hosting ecosystem.

For Gogo: Possible crafting reference later. Its fantasy content, server architecture and legacy client art do not improve the stills directly.

Rights: GPL-2.0 source notices. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Historical/mirror source; GitHub pushed_at: 2026-03-23.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended. SourceForge source mirror, not claimed as canonical upstream.

- [common/recipe.c](https://github.com/TitusCF/crossfire-server/blob/f34aa0d0ff28b8309fb7eb4b75ce81a36a9546f2/common/recipe.c)
- [server/skills.c](https://github.com/TitusCF/crossfire-server/blob/f34aa0d0ff28b8309fb7eb4b75ce81a36a9546f2/server/skills.c)

Project notices: [COPYING](https://github.com/TitusCF/crossfire-server/blob/f34aa0d0ff28b8309fb7eb4b75ce81a36a9546f2/COPYING), [README.rst](https://github.com/TitusCF/crossfire-server/blob/f34aa0d0ff28b8309fb7eb4b75ce81a36a9546f2/README.rst).

## 052. Deliantra [Later]

[https://cvs.schmorp.de/deliantra/](https://cvs.schmorp.de/deliantra/) · C / C++ / Perl MMORPG, CVS hosting

Observed: The project is available through public CVS rather than a convenient modern GitHub repository. Recipe/skill source and multiple licence files can be inspected there.

For Gogo: A historical crafting/server reference. Do not infer one blanket licence from COPYING alone; limited additional value beyond the stronger town references.

Rights: GPL repository COPYING; other licence files also present. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; Activity timestamp not established.

- [COPYING](https://cvs.schmorp.de/deliantra/server/COPYING?view=co)
- [common/recipe.C](https://cvs.schmorp.de/deliantra/server/common/recipe.C?view=co)
- [common/recipe.c](https://cvs.schmorp.de/deliantra/server/common/recipe.c?view=co)
- [server/skills.C](https://cvs.schmorp.de/deliantra/server/server/skills.C?view=co)
- [server/skills.c](https://cvs.schmorp.de/deliantra/server/server/skills.c?view=co)

Project notices: [COPYING](https://cvs.schmorp.de/deliantra/server/COPYING?view=co).

## 053. The Mana World [Low fit]

[themanaworld/tmwa](https://github.com/themanaworld/tmwa) · C++ TMWA server

Observed: The sampled quest database maps quest identifiers and names. This is the TMWA server, not the complete Mana World client or art collection.

For Gogo: Useful identity correction. Gogo already has quest foundations; this source does not bring the desired new visual quality.

Rights: GPL-3.0 source notices. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [src/map/quest.cpp](https://github.com/themanaworld/tmwa/blob/f9356d349c5fe14760fac7bb5297fad0aff456c0/src/map/quest.cpp)

Project notices: [COPYING](https://github.com/themanaworld/tmwa/blob/f9356d349c5fe14760fac7bb5297fad0aff456c0/COPYING), [README.md](https://github.com/themanaworld/tmwa/blob/f9356d349c5fe14760fac7bb5297fad0aff456c0/README.md).

## 054. OpenKore [Excluded]

[OpenKore/openkore](https://github.com/OpenKore/openkore) · Perl Ragnarok automation client

Observed: OpenKore's AI loop schedules automated tasks and routing. It is a Ragnarok automation bot, not an original MMORPG world framework.

For Gogo: Exclude from the creative source shortlist. There is no reason to bring bot automation or Ragnarok assets into this project.

Rights: GPL notices, root documentation inconsistent on version. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-08-09.

- [src/AI/CoreLogic.pm](https://github.com/OpenKore/openkore/blob/51de1ddfc4449ae5217f6886de702f87ca934030/src/AI/CoreLogic.pm)
- [src/Task/Route.pm](https://github.com/OpenKore/openkore/blob/51de1ddfc4449ae5217f6886de702f87ca934030/src/Task/Route.pm)

Project notices: [LICENSE](https://github.com/OpenKore/openkore/blob/51de1ddfc4449ae5217f6886de702f87ca934030/LICENSE), [README.md](https://github.com/OpenKore/openkore/blob/51de1ddfc4449ae5217f6886de702f87ca934030/README.md).

## 055. OpenKO [Low fit]

[Open-KO/KnightOnline](https://github.com/Open-KO/KnightOnline) · C++ Knight Online recreation

Observed: The README describes an early project missing important systems; the sampled source provides pathfinding.

For Gogo: Neither a mature ready-made game nor a clean asset donor. Its rights framing and proprietary-game dependency need clarification before reuse.

Rights: MIT root with academic-use README framing; original assets separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-08-07.

- [src/Server/AIServer/PathFind.cpp](https://github.com/Open-KO/KnightOnline/blob/7d6cf81093e142c928c2ac9510512b2b182178b5/src/Server/AIServer/PathFind.cpp)

Project notices: [LICENSE](https://github.com/Open-KO/KnightOnline/blob/7d6cf81093e142c928c2ac9510512b2b182178b5/LICENSE), [README.md](https://github.com/Open-KO/KnightOnline/blob/7d6cf81093e142c928c2ac9510512b2b182178b5/README.md).

## 056. Cataclysm: Dark Days Ahead [Later]

[CleverRaven/Cataclysm-DDA](https://github.com/CleverRaven/Cataclysm-DDA) · C++ survival roguelike

Observed: Craft reservations prevent competing actions from claiming the same items. Recipe data carries tools, qualities, time and alternative ingredients.

For Gogo: Useful for reserving a workbench, sack or material pile later. Avoid importing survival punishment, huge item scope or assuming the code is GPL.

Rights: CC-BY-SA-3.0 repository, with exceptions. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [src/craft_reservation.cpp](https://github.com/CleverRaven/Cataclysm-DDA/blob/c19e95bc96d27d8bef8e2e246a63cd4cd6f89974/src/craft_reservation.cpp)
- [data/json/recipes/food/bread.json](https://github.com/CleverRaven/Cataclysm-DDA/blob/c19e95bc96d27d8bef8e2e246a63cd4cd6f89974/data/json/recipes/food/bread.json)

Project notices: [LICENSE-Apache-Robot-Font.txt](https://github.com/CleverRaven/Cataclysm-DDA/blob/c19e95bc96d27d8bef8e2e246a63cd4cd6f89974/LICENSE-Apache-Robot-Font.txt), [LICENSE-OFL-Terminus-Font.txt](https://github.com/CleverRaven/Cataclysm-DDA/blob/c19e95bc96d27d8bef8e2e246a63cd4cd6f89974/LICENSE-OFL-Terminus-Font.txt), [LICENSE.txt](https://github.com/CleverRaven/Cataclysm-DDA/blob/c19e95bc96d27d8bef8e2e246a63cd4cd6f89974/LICENSE.txt), [README.md](https://github.com/CleverRaven/Cataclysm-DDA/blob/c19e95bc96d27d8bef8e2e246a63cd4cd6f89974/README.md).

## 057. Dungeon Crawl Stone Soup [Later]

[crawl/crawl](https://github.com/crawl/crawl) · C++ / Lua roguelike

Observed: Room generation uses explicit floor/wall geometry; pathfinding takes movement constraints into account.

For Gogo: Useful for connected cave and garden layouts. Original deterministic scenes are enough for the test; a full procedural dungeon system is unnecessary.

Rights: GPL-2.0-or-later. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [crawl-ref/source/dat/dlua/layout/rooms_primitive.lua](https://github.com/crawl/crawl/blob/af110e8490ad62e4ab56e11f52bf2e2707a2a1ba/crawl-ref/source/dat/dlua/layout/rooms_primitive.lua)
- [crawl-ref/source/mon-pathfind.cc](https://github.com/crawl/crawl/blob/af110e8490ad62e4ab56e11f52bf2e2707a2a1ba/crawl-ref/source/mon-pathfind.cc)

Project notices: [LICENSE](https://github.com/crawl/crawl/blob/af110e8490ad62e4ab56e11f52bf2e2707a2a1ba/LICENSE), [README.md](https://github.com/crawl/crawl/blob/af110e8490ad62e4ab56e11f52bf2e2707a2a1ba/README.md).

## 058. NetHack [Low fit]

[NetHack/NetHack](https://github.com/NetHack/NetHack) · C roguelike

Observed: Shop generation checks room geometry and doors; locks use ongoing occupation/action state.

For Gogo: Historical spatial and action reference. Custom licence terms and fantasy systems make direct reuse unattractive compared with a small original Gogo implementation.

Rights: NetHack General Public License, custom terms. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [src/mkroom.c](https://github.com/NetHack/NetHack/blob/193d5396a2dfd8012800aa492f9d4df0b1a0a54f/src/mkroom.c)
- [src/lock.c](https://github.com/NetHack/NetHack/blob/193d5396a2dfd8012800aa492f9d4df0b1a0a54f/src/lock.c)
- [dat/license](https://raw.githubusercontent.com/NetHack/NetHack/193d5396a2dfd8012800aa492f9d4df0b1a0a54f/dat/license)

Project notices: [README](https://github.com/NetHack/NetHack/blob/193d5396a2dfd8012800aa492f9d4df0b1a0a54f/README).

## 059. Shattered Pixel Dungeon [Now]

[00-Evan/shattered-pixel-dungeon](https://github.com/00-Evan/shattered-pixel-dungeon) · Java roguelike

Observed: GardenRoom keeps vegetation placement consistent with room geometry and entrance state. TunnelRoom connects door positions through room space.

For Gogo: Strong reference for a cave or secret garden with a readable threshold, focal area and clear path. Study the room logic, not its combat, pixels or Java engine.

Rights: GPL-3.0 code; assets separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-09.

- [core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/levels/rooms/special/GardenRoom.java](https://github.com/00-Evan/shattered-pixel-dungeon/blob/2bb34a4e91d29c8785a9363cad6ddfe5122b1d4f/core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/levels/rooms/special/GardenRoom.java)
- [core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/levels/rooms/connection/TunnelRoom.java](https://github.com/00-Evan/shattered-pixel-dungeon/blob/2bb34a4e91d29c8785a9363cad6ddfe5122b1d4f/core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/levels/rooms/connection/TunnelRoom.java)

Project notices: [LICENSE.txt](https://github.com/00-Evan/shattered-pixel-dungeon/blob/2bb34a4e91d29c8785a9363cad6ddfe5122b1d4f/LICENSE.txt), [README.md](https://github.com/00-Evan/shattered-pixel-dungeon/blob/2bb34a4e91d29c8785a9363cad6ddfe5122b1d4f/README.md).

## 060. Brogue CE [Later]

[tmewett/BrogueCE](https://github.com/tmewett/BrogueCE) · C roguelike

Observed: Terrain layers distinguish dungeon, liquid, surface and gas; light/visibility logic is separate from those layers.

For Gogo: Useful for keeping decorative water, walking ground and overlays distinct. The ASCII aesthetic and roguelike danger are not the visual target.

Rights: AGPL-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-27.

- [src/brogue/Architect.c](https://github.com/tmewett/BrogueCE/blob/104a20fedbe7d9360d2dfc8ff665571694212ad8/src/brogue/Architect.c)
- [src/brogue/Light.c](https://github.com/tmewett/BrogueCE/blob/104a20fedbe7d9360d2dfc8ff665571694212ad8/src/brogue/Light.c)

Project notices: [README.md](https://github.com/tmewett/BrogueCE/blob/104a20fedbe7d9360d2dfc8ff665571694212ad8/README.md).

## 061. Meritous [Low fit]

[Patashu/Meritous](https://github.com/Patashu/Meritous) · C action roguelike

Observed: Map generation represents rooms through positions, dimensions and connections.

For Gogo: A compact room-graph reference, but largely redundant with Shattered Pixel Dungeon for the present need.

Rights: GPL-3.0-or-later source header. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2018-07-21.

- [src/mapgen.c](https://github.com/Patashu/Meritous/blob/2b86412346ed8cd31e3baf191843a4de720d18bc/src/mapgen.c)

Project notices: [readme.txt](https://github.com/Patashu/Meritous/blob/2b86412346ed8cd31e3baf191843a4de720d18bc/readme.txt).

## 062. OpenNefia [Later]

[OpenNefia/OpenNefia](https://github.com/OpenNefia/OpenNefia) · C# roguelike engine

Observed: Dialogue code branches on conditions such as busy or unwilling and resolves localised nodes. Current inspected source is C#, not an assumed Lua project.

For Gogo: Useful later for contextual NPC replies. Its full engine and imported-looking content require separate consideration; no engine migration for this test.

Rights: MIT code; individual asset rights unverified. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2024-06-27.

- [OpenNefia.Content/Dialog/DialogNodes.cs](https://github.com/OpenNefia/OpenNefia/blob/d8410b3e59845312d557c321d3752531519e14f6/OpenNefia.Content/Dialog/DialogNodes.cs)
- [OpenNefia.Content/Dialog/DialogSystem.Engine.cs](https://github.com/OpenNefia/OpenNefia/blob/d8410b3e59845312d557c321d3752531519e14f6/OpenNefia.Content/Dialog/DialogSystem.Engine.cs)

Project notices: [LICENSE](https://github.com/OpenNefia/OpenNefia/blob/d8410b3e59845312d557c321d3752531519e14f6/LICENSE), [README.md](https://github.com/OpenNefia/OpenNefia/blob/d8410b3e59845312d557c321d3752531519e14f6/README.md).

## 063. GearHead [Later]

[jwvhewitt/gearhead-1](https://github.com/jwvhewitt/gearhead-1) · Pascal roguelike

Observed: The playwright matches plot requirements to available actors and locations before inserting a plot into an adventure.

For Gogo: Useful concept for language tasks that fit the people and places present. Do not turn the stills task into an automatic narrative generator.

Rights: LGPL-3.0 in GearHead Arena licence. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2024-09-29.

- [playwright.pp](https://github.com/jwvhewitt/gearhead-1/blob/df7b6036ea15779eed929f2de698d82df1727fca/playwright.pp)
- [doc/xranplot.txt](https://github.com/jwvhewitt/gearhead-1/blob/df7b6036ea15779eed929f2de698d82df1727fca/doc/xranplot.txt)

Project notices: [license.txt](https://github.com/jwvhewitt/gearhead-1/blob/df7b6036ea15779eed929f2de698d82df1727fca/license.txt), [readme.md](https://github.com/jwvhewitt/gearhead-1/blob/df7b6036ea15779eed929f2de698d82df1727fca/readme.md).

## 064. GearHead 2 [Later]

[jwvhewitt/gearhead-2](https://github.com/jwvhewitt/gearhead-2) · Pascal roguelike

Observed: Its plot grammar adds optional flavour traits, faction relationships and structured episode states.

For Gogo: A deeper later reference for varied contextual requests. GearHead and GearHead 2 are separately checked entries with different licence texts.

Rights: LGPL-2.1 in GearHead 2 licence. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2024-11-10.

- [playwright.pp](https://github.com/jwvhewitt/gearhead-2/blob/2f1f38b20dd2e7a508c2a788ededdc5288990e11/playwright.pp)
- [doc/xxranplotgen.txt](https://github.com/jwvhewitt/gearhead-2/blob/2f1f38b20dd2e7a508c2a788ededdc5288990e11/doc/xxranplotgen.txt)

Project notices: [license.txt](https://github.com/jwvhewitt/gearhead-2/blob/2f1f38b20dd2e7a508c2a788ededdc5288990e11/license.txt), [readme.txt](https://github.com/jwvhewitt/gearhead-2/blob/2f1f38b20dd2e7a508c2a788ededdc5288990e11/readme.txt).

## 065. RogueBox Adventures [Low fit]

[themightyglider/RogueBox-Adventures](https://github.com/themightyglider/RogueBox-Adventures) · Python roguelike, historical snapshot

Observed: Tile data includes movement, growth and resource connections; countdowns bind delayed events to map coordinates.

For Gogo: Understandable state-driven plants, but old source and unclear package-wide rights make it a poor first donor.

Rights: Project-wide reuse terms not established in this review. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Historical/mirror source; GitHub pushed_at: 2017-06-04.

- [LIB/tilelist.py](https://github.com/themightyglider/RogueBox-Adventures/blob/3b0e3c6491106afbe892b7d84295046cba9c262e/LIB/tilelist.py)
- [LIB/countdown.py](https://github.com/themightyglider/RogueBox-Adventures/blob/3b0e3c6491106afbe892b7d84295046cba9c262e/LIB/countdown.py)

Project notices: [README.md](https://github.com/themightyglider/RogueBox-Adventures/blob/3b0e3c6491106afbe892b7d84295046cba9c262e/README.md).

## 066. SLASH'EM [Low fit]

[osgamearchive/slashem](https://github.com/osgamearchive/slashem) · C NetHack variant, historical archive

Observed: The room generator includes specialised rooms and placement checks. This is SLASH'EM, not the separate SLASH'EM Extended project.

For Gogo: Useful historical coverage, little extra value over NetHack and Shattered Pixel Dungeon for Gogo.

Rights: NetHack-family terms; exact notices govern. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Archived snapshot; GitHub pushed_at: 2019-09-09.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended. SourceForge CVS import of original SLASH'EM, not Extended.

- [src/mkroom.c](https://github.com/osgamearchive/slashem/blob/02bc22b87666b21bef53db435a682cd89ac3fb5e/src/mkroom.c)

Project notices: [README.34](https://github.com/osgamearchive/slashem/blob/02bc22b87666b21bef53db435a682cd89ac3fb5e/README.34), [readme.s6](https://github.com/osgamearchive/slashem/blob/02bc22b87666b21bef53db435a682cd89ac3fb5e/readme.s6), [readme.txt](https://github.com/osgamearchive/slashem/blob/02bc22b87666b21bef53db435a682cd89ac3fb5e/readme.txt).

## 067. Avanor [Low fit]

[jaydg/avanor](https://github.com/jaydg/avanor) · C++ / Lua roguelike fork

Observed: Quest-log code preserves completed-but-unreported quests. The hero script contains fantasy character and deity setup.

For Gogo: The reporting distinction is useful; the game's themes are outside Gogo. Recent repository activity does not establish that all legacy systems are production-ready.

Rights: GPL-2.0 source notices. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

Historical source/revival mirror; do not assume current official upstream.

- [game/quest.cpp](https://github.com/jaydg/avanor/blob/94a85e4b7db7987aecc2f1bd9e17875991bc08dc/game/quest.cpp)
- [world/hero.lua](https://github.com/jaydg/avanor/blob/94a85e4b7db7987aecc2f1bd9e17875991bc08dc/world/hero.lua)

Project notices: [COPYING](https://github.com/jaydg/avanor/blob/94a85e4b7db7987aecc2f1bd9e17875991bc08dc/COPYING), [README.md](https://github.com/jaydg/avanor/blob/94a85e4b7db7987aecc2f1bd9e17875991bc08dc/README.md).

## 068. Allure of the Stars [Later]

[AllureOfTheStars/Allure](https://github.com/AllureOfTheStars/Allure) · Haskell game content / LambdaHack

Observed: Place and tile definitions separate room roles, terrain symbols and properties. Much engine behaviour lives in the separate LambdaHack project.

For Gogo: Useful vocabulary for residential, workshop and garden space. No need to adopt the Haskell engine or combat content.

Rights: AGPL-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2023-11-17.

- [GameDefinition/Content/PlaceKind.hs](https://github.com/AllureOfTheStars/Allure/blob/59caa9401739f41bb865579b3747d22bd5717e64/GameDefinition/Content/PlaceKind.hs)
- [GameDefinition/Content/TileKind.hs](https://github.com/AllureOfTheStars/Allure/blob/59caa9401739f41bb865579b3747d22bd5717e64/GameDefinition/Content/TileKind.hs)

Project notices: [LICENSE](https://github.com/AllureOfTheStars/Allure/blob/59caa9401739f41bb865579b3747d22bd5717e64/LICENSE), [README.md](https://github.com/AllureOfTheStars/Allure/blob/59caa9401739f41bb865579b3747d22bd5717e64/README.md).

## 069. Iter Vehemens ad Necem [Low fit]

[Attnam/ivan](https://github.com/Attnam/ivan) · C++ roguelike

Observed: Shop code checks active ownership and item-taking rules; crafting has suspended work state.

For Gogo: Potential state-handling reference, but its simulation depth and violence add no immediate visual value.

Rights: GPL-2.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-09.

- [Main/Source/rooms.cpp](https://github.com/Attnam/ivan/blob/625767d1675073a7ecebf884a1ab0fd1d9c53baf/Main/Source/rooms.cpp)
- [Main/Source/cmdcraft.cpp](https://github.com/Attnam/ivan/blob/625767d1675073a7ecebf884a1ab0fd1d9c53baf/Main/Source/cmdcraft.cpp)

Project notices: [COPYING](https://github.com/Attnam/ivan/blob/625767d1675073a7ecebf884a1ab0fd1d9c53baf/COPYING), [README.md](https://github.com/Attnam/ivan/blob/625767d1675073a7ecebf884a1ab0fd1d9c53baf/README.md).

## 070. Harmonist [Later]

[anaseto/harmonist](https://github.com/anaseto/harmonist) · Go stealth roguelike

Observed: Dungeon code models terrain independently of how it is displayed. The inspected source is the historical GitHub snapshot.

For Gogo: A small permissive example of traversable terrain. Verify the current upstream before any actual dependency decision.

Rights: ISC code; GitHub snapshot archived. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Archived snapshot; GitHub pushed_at: 2023-08-23.

- [dungeon.go](https://github.com/anaseto/harmonist/blob/c626d6f968a815f23129b9dc63f35aab360bcba6/dungeon.go)

Project notices: [LICENSE](https://github.com/anaseto/harmonist/blob/c626d6f968a815f23129b9dc63f35aab360bcba6/LICENSE), [README.md](https://github.com/anaseto/harmonist/blob/c626d6f968a815f23129b9dc63f35aab360bcba6/README.md).

## 071. Shamogu [Low fit]

[https://codeberg.org/anaseto/shamogu](https://codeberg.org/anaseto/shamogu) · Go stealth roguelike on Codeberg

Observed: Map generation combines layouts and vault-like room patterns.

For Gogo: A small map-design reference. Spirit-related themes and stealth mechanics do not belong in the Gogo test.

Rights: ISC code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; Host updated_at: 2026-09-24.

- [mapgen.go](https://codeberg.org/anaseto/shamogu/src/commit/0c1e2d4a4e50ff4cc10cd922b4e82004b9659e5a/mapgen.go)

Project notices: [LICENSE](https://codeberg.org/anaseto/shamogu/src/commit/0c1e2d4a4e50ff4cc10cd922b4e82004b9659e5a/LICENSE), [README.md](https://codeberg.org/anaseto/shamogu/src/commit/0c1e2d4a4e50ff4cc10cd922b4e82004b9659e5a/README.md).

## 072. Fear of View [Low fit]

[https://mbays.sdf.org/fov/](https://mbays.sdf.org/fov/) · Haskell roguelike, released source archive

Observed: The homepage's source link failed, but version 0.2.0.0 was recovered from Hackage. Board and visibility modules show its tightly limited field-of-view design.

For Gogo: Interesting conceal/reveal study, not a useful replacement for readable open town scenes. It was inspected as a release archive, not a live repository checkout.

Rights: AGPL-3.0-or-later. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; Activity timestamp not established.

- [Board.hs](https://hackage.haskell.org/package/fearOfView-0.2.0.0/src/Board.hs)
- [Fov.hs](https://hackage.haskell.org/package/fearOfView-0.2.0.0/src/Fov.hs)
- [COPYING](https://hackage.haskell.org/package/fearOfView-0.2.0.0/src/COPYING)
- [fearOfView.cabal](https://hackage.haskell.org/package/fearOfView-0.2.0.0/src/fearOfView.cabal)

Project notices: [COPYING](https://hackage.haskell.org/package/fearOfView-0.2.0.0/src/COPYING).

[Additional primary source / current home](https://hackage.haskell.org/package/fearOfView-0.2.0.0).

## 073. Decent Magician of The Moldy Dungeon [Low fit]

[https://codeberg.org/EverChange000/dmomd](https://codeberg.org/EverChange000/dmomd) · Common Lisp roguelike / JRPG prototype

Observed: The old links failed; a Codeberg mirror contains dungeon and rogue-mode code. This is a small project, not a town-life engine.

For Gogo: Historical dungeon-layout reference only. The mirror's presence does not establish that it is the author's current maintained upstream.

Rights: GPL-3.0 code in located mirror; README gives incomplete CC-SA art label. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Archived snapshot; Host updated_at: 2025-11-20.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended. Codeberg mirror located after the old GitLab and GitHub links failed; provenance not fully established.

- [LICENSE](https://codeberg.org/EverChange000/dmomd/raw/commit/801a244240d87017a88117ac0ede2970c2a23f60/LICENSE)
- [README.org](https://codeberg.org/EverChange000/dmomd/raw/commit/801a244240d87017a88117ac0ede2970c2a23f60/README.org)
- [src/dungeon-utils.lisp](https://codeberg.org/EverChange000/dmomd/raw/commit/801a244240d87017a88117ac0ede2970c2a23f60/src/dungeon-utils.lisp)
- [src/modes/rogue-mode-utils.lisp](https://codeberg.org/EverChange000/dmomd/raw/commit/801a244240d87017a88117ac0ede2970c2a23f60/src/modes/rogue-mode-utils.lisp)

Project notices: [LICENSE](https://codeberg.org/EverChange000/dmomd/raw/commit/801a244240d87017a88117ac0ede2970c2a23f60/LICENSE), [README.org](https://codeberg.org/EverChange000/dmomd/raw/commit/801a244240d87017a88117ac0ede2970c2a23f60/README.org).

## 074. Goblin Hack [Low fit]

[goblinhack/goblinhack-game](https://github.com/goblinhack/goblinhack-game) · C++ graphical roguelike

Observed: Level code chooses distinct generators; rendering handles scrolling and scale changes. The implementation is goblinhack-game, not the author's profile repository.

For Gogo: Correct identity recovered. Little immediate advantage over more relevant 2D room and town references.

Rights: GPL-2.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2021-09-26.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended.

- [src/map/gfx.cpp](https://github.com/goblinhack/goblinhack-game/blob/c3c1567defd00bb6e23623ba06f855942c6e3e59/src/map/gfx.cpp)
- [src/levels/level.cpp](https://github.com/goblinhack/goblinhack-game/blob/c3c1567defd00bb6e23623ba06f855942c6e3e59/src/levels/level.cpp)

Project notices: [LICENSE](https://github.com/goblinhack/goblinhack-game/blob/c3c1567defd00bb6e23623ba06f855942c6e3e59/LICENSE), [README.md](https://github.com/goblinhack/goblinhack-game/blob/c3c1567defd00bb6e23623ba06f855942c6e3e59/README.md).

## 075. Falcon's Eye [Low fit]

[zirkoni/Nethack_Falcons_Eye](https://github.com/zirkoni/Nethack_Falcons_Eye) · C graphical NetHack frontend, historical mirror

Observed: The JTP frontend contains palette drawing, tooltips and inventory-window code.

For Gogo: A historical example of adding presentation to an older engine. It is not a separate modern adventure framework or source of Gogo-sized sprites.

Rights: NetHack-family and frontend notices. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Historical/mirror source; GitHub pushed_at: 2023-02-26.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended. Historical source/revival mirror; do not assume current official upstream.

- [win/jtp/jtp_gra.c](https://github.com/zirkoni/Nethack_Falcons_Eye/blob/d0527dbcf2bbb3f424428b82886fde58d1226c9e/win/jtp/jtp_gra.c)
- [win/jtp/jtp_win.c](https://github.com/zirkoni/Nethack_Falcons_Eye/blob/d0527dbcf2bbb3f424428b82886fde58d1226c9e/win/jtp/jtp_win.c)

Project notices: [README](https://github.com/zirkoni/Nethack_Falcons_Eye/blob/d0527dbcf2bbb3f424428b82886fde58d1226c9e/README).

## 076. Omega-rpg [Low fit]

[cwc/OmegaRPG](https://github.com/cwc/OmegaRPG) · C / C++ Omega roguelike port

Observed: Village/environment loaders map symbols to food bins, doors, shops and special locations. This is cwc/OmegaRPG, not the unrelated Ruby space project movitto/omega.

For Gogo: The named-place mapping is conceptually useful. Old and unusual licence wording prevents calling it an uncomplicated reusable base.

Rights: Library GPL v2 wording with legacy/revocation caveats. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Historical/mirror source; GitHub pushed_at: 2023-12-24.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended. C++ port of the roguelike Omega. The similarly named movitto/omega linked by one catalogue is a different game and is excluded.

- [Tools/src/bwt.c](https://github.com/cwc/OmegaRPG/blob/77eebb6e3dda736414f58414dc4cb4e940294168/Tools/src/bwt.c)
- [Omega/src/env.cpp](https://github.com/cwc/OmegaRPG/blob/77eebb6e3dda736414f58414dc4cb4e940294168/Omega/src/env.cpp)
- [data/license.txt](https://raw.githubusercontent.com/cwc/OmegaRPG/77eebb6e3dda736414f58414dc4cb4e940294168/data/license.txt)
- [Omega/src/village.cpp](https://raw.githubusercontent.com/cwc/OmegaRPG/77eebb6e3dda736414f58414dc4cb4e940294168/Omega/src/village.cpp)

Project notices: [README.md](https://github.com/cwc/OmegaRPG/blob/77eebb6e3dda736414f58414dc4cb4e940294168/README.md).

## 077. Mindustry [Now]

[Anuken/Mindustry](https://github.com/Anuken/Mindustry) · Java / Arc

Observed: GenericCrafter checks whether outputs fit before consuming work inputs; progress and warmup have explicit state.

For Gogo: Make workshops visually honest: input piles, active work and finished output must agree. The visual test can show a coherent paused instant without building factory automation.

Rights: GPL-3.0 code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [core/src/mindustry/world/blocks/production/GenericCrafter.java](https://github.com/Anuken/Mindustry/blob/69ed90bb9d130c5f8d06046e940cb7062992a0b7/core/src/mindustry/world/blocks/production/GenericCrafter.java)
- [core/src/mindustry/world/consumers/ConsumeItems.java](https://github.com/Anuken/Mindustry/blob/69ed90bb9d130c5f8d06046e940cb7062992a0b7/core/src/mindustry/world/consumers/ConsumeItems.java)

Project notices: [LICENSE](https://github.com/Anuken/Mindustry/blob/69ed90bb9d130c5f8d06046e940cb7062992a0b7/LICENSE), [README.md](https://github.com/Anuken/Mindustry/blob/69ed90bb9d130c5f8d06046e940cb7062992a0b7/README.md).

## 078. Widelands [Now]

[widelands/widelands](https://github.com/widelands/widelands) · C++ / Lua settlement game

Observed: Bakery data consumes flour and water, waits, plays work animation and produces bread; production can be skipped when there is no demand.

For Gogo: Excellent reference for readable workspaces and work/carry poses. Study causes and sequence, then use Gogo's own art and original code.

Rights: GPL-2.0 code; media require notice checks. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [data/tribes/buildings/productionsites/empire/bakery/init.lua](https://github.com/widelands/widelands/blob/19671c11f4a36e9f020de5c5098f699512dc0271/data/tribes/buildings/productionsites/empire/bakery/init.lua)
- [data/tribes/workers/empire/baker/init.lua](https://github.com/widelands/widelands/blob/19671c11f4a36e9f020de5c5098f699512dc0271/data/tribes/workers/empire/baker/init.lua)

Project notices: [COPYING](https://github.com/widelands/widelands/blob/19671c11f4a36e9f020de5c5098f699512dc0271/COPYING), [README.md](https://github.com/widelands/widelands/blob/19671c11f4a36e9f020de5c5098f699512dc0271/README.md).

## 079. Cytopia [Later]

[CytopiaTeam/Cytopia](https://github.com/CytopiaTeam/Cytopia) · C++ isometric city builder

Observed: Map nodes maintain separate terrain, water and road layers and neighbour masks. Some shoreline handling is still marked TODO.

For Gogo: Useful for classifying terrain seams and layering rules. It does not automatically solve every shoreline or fit our top-down pixel perspective.

Rights: GPL-3.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-04.

- [src/engine/GameObjects/MapNode.cxx](https://github.com/CytopiaTeam/Cytopia/blob/c70bbce3ba8b0ba23b8dcce9ff8bc8df0af971f8/src/engine/GameObjects/MapNode.cxx)
- [src/engine/map/MapFunctions.cxx](https://github.com/CytopiaTeam/Cytopia/blob/c70bbce3ba8b0ba23b8dcce9ff8bc8df0af971f8/src/engine/map/MapFunctions.cxx)

Project notices: [README.md](https://github.com/CytopiaTeam/Cytopia/blob/c70bbce3ba8b0ba23b8dcce9ff8bc8df0af971f8/README.md), [license.txt](https://github.com/CytopiaTeam/Cytopia/blob/c70bbce3ba8b0ba23b8dcce9ff8bc8df0af971f8/license.txt).

## 080. Unknown Horizons [Later]

[unknown-horizons/unknown-horizons](https://github.com/unknown-horizons/unknown-horizons) · Python / FIFE settlement game

Observed: Production and producer code connect inventory, scheduled work and production-line data.

For Gogo: Good workshop/economy reference after visual approval. The inspected original project should not be confused with separate Godot-port work.

Rights: GPL-2.0-or-later code; media separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [horizons/world/production/production.py](https://github.com/unknown-horizons/unknown-horizons/blob/702203736ef3bcf1884a2256a11152b2f372366c/horizons/world/production/production.py)
- [horizons/world/production/producer.py](https://github.com/unknown-horizons/unknown-horizons/blob/702203736ef3bcf1884a2256a11152b2f372366c/horizons/world/production/producer.py)

Project notices: [README.md](https://github.com/unknown-horizons/unknown-horizons/blob/702203736ef3bcf1884a2256a11152b2f372366c/README.md).

## 081. Micropolis (JavaScript port) [Later]

[graememcc/micropolisJS](https://github.com/graememcc/micropolisJS) · JavaScript city simulation

Observed: Residential suitability and traffic depend on nearby road connections; disconnected housing can degrade.

For Gogo: A useful reminder that a pretty building needs an actual route. Do not import urban-density economics or assume JavaScript makes it a permissive library.

Rights: GPL-3.0 plus additional notices and naming terms. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2025-07-13.

- [src/residential.js](https://github.com/graememcc/micropolisJS/blob/f13a1624d111d235e804bd80f48ba7c9f66a8e0f/src/residential.js)
- [src/traffic.js](https://github.com/graememcc/micropolisJS/blob/f13a1624d111d235e804bd80f48ba7c9f66a8e0f/src/traffic.js)

Project notices: [COPYING](https://github.com/graememcc/micropolisJS/blob/f13a1624d111d235e804bd80f48ba7c9f66a8e0f/COPYING), [LICENSE](https://github.com/graememcc/micropolisJS/blob/f13a1624d111d235e804bd80f48ba7c9f66a8e0f/LICENSE), [README.md](https://github.com/graememcc/micropolisJS/blob/f13a1624d111d235e804bd80f48ba7c9f66a8e0f/README.md).

## 082. OpenRCT2 [Later]

[OpenRCT2/OpenRCT2](https://github.com/OpenRCT2/OpenRCT2) · C++ theme-park recreation

Observed: GuestPathfinding differentiates path widths, obstacles and destinations rather than treating all open tiles identically.

For Gogo: Useful later for busy paths and queues. For stills, reserve believable customer positions and a through-route; original game assets are not included in code permission.

Rights: GPL-3.0 code; original RCT assets separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [src/openrct2/peep/GuestPathfinding.cpp](https://github.com/OpenRCT2/OpenRCT2/blob/2b91ae8641e1d866d23f89c3c999bb6dfd251de3/src/openrct2/peep/GuestPathfinding.cpp)

Project notices: [licence.txt](https://github.com/OpenRCT2/OpenRCT2/blob/2b91ae8641e1d866d23f89c3c999bb6dfd251de3/licence.txt), [readme.md](https://github.com/OpenRCT2/OpenRCT2/blob/2b91ae8641e1d866d23f89c3c999bb6dfd251de3/readme.md).

## 083. OpenTTD [Later]

[OpenTTD/OpenTTD](https://github.com/OpenTTD/OpenTTD) · C++ transport simulation

Observed: Orders validate destination types, and industries have state-related animation logic.

For Gogo: Use the idea of a visible delivery destination and understandable load/unload space. OpenTTD has free replacement bases; it should not be lumped with engines that always require buying original art.

Rights: GPL-2.0; bases and add-ons separately licensed. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [src/order_cmd.cpp](https://github.com/OpenTTD/OpenTTD/blob/9e5832e65f496c0374da845c182c17fbdbaec061/src/order_cmd.cpp)
- [src/industry_cmd.cpp](https://github.com/OpenTTD/OpenTTD/blob/9e5832e65f496c0374da845c182c17fbdbaec061/src/industry_cmd.cpp)

Project notices: [COPYING.md](https://github.com/OpenTTD/OpenTTD/blob/9e5832e65f496c0374da845c182c17fbdbaec061/COPYING.md), [README.md](https://github.com/OpenTTD/OpenTTD/blob/9e5832e65f496c0374da845c182c17fbdbaec061/README.md).

## 084. CorsixTH [Now]

[CorsixTH/CorsixTH](https://github.com/CorsixTH/CorsixTH) · Lua / C++ Theme Hospital recreation

Observed: Queues exist per object, and room code distinguishes entry, exit and staff needs.

For Gogo: A strong reference for the souk, healer and library counter: customers need individual standing places and an unobstructed service route. The hospital art is not MIT merely because the engine is.

Rights: MIT code; original Theme Hospital data separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [CorsixTH/Lua/queue.lua](https://github.com/CorsixTH/CorsixTH/blob/debb0f4c1157956f5ca8481878e92e3e0a2bce77/CorsixTH/Lua/queue.lua)
- [CorsixTH/Lua/room.lua](https://github.com/CorsixTH/CorsixTH/blob/debb0f4c1157956f5ca8481878e92e3e0a2bce77/CorsixTH/Lua/room.lua)

Project notices: [LICENSE.txt](https://github.com/CorsixTH/CorsixTH/blob/debb0f4c1157956f5ca8481878e92e3e0a2bce77/LICENSE.txt), [README.md](https://github.com/CorsixTH/CorsixTH/blob/debb0f4c1157956f5ca8481878e92e3e0a2bce77/README.md), [README.txt](https://github.com/CorsixTH/CorsixTH/blob/debb0f4c1157956f5ca8481878e92e3e0a2bce77/README.txt).

## 085. FreeCol [Later]

[FreeCol/freecol](https://github.com/FreeCol/freecol) · Java strategy game

Observed: Production calculations consider workers, input availability, outputs and storage capacity.

For Gogo: Useful to reason about busy versus blocked work. Colony management and its historical setting do not belong in the stills test.

Rights: GPL-2.0 code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-28.

- [src/net/sf/freecol/common/model/production/BuildingProductionCalculator.java](https://github.com/FreeCol/freecol/blob/83521a6d3a1bf600d5acbc61104d672dd0a19b68/src/net/sf/freecol/common/model/production/BuildingProductionCalculator.java)

Project notices: [LICENSE](https://github.com/FreeCol/freecol/blob/83521a6d3a1bf600d5acbc61104d672dd0a19b68/LICENSE), [README.md](https://github.com/FreeCol/freecol/blob/83521a6d3a1bf600d5acbc61104d672dd0a19b68/README.md).

## 086. Freeciv [Low fit]

[freeciv/freeciv](https://github.com/freeciv/freeciv) · C strategy game

Observed: The requirements system expresses typed conditions for actions and availability.

For Gogo: A general gating-system reference. Gogo has no need for empire simulation or another rules engine to compose the Oasis.

Rights: GPL-2.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [common/requirements.c](https://github.com/freeciv/freeciv/blob/1761d21d68cfc5ffd2c42c57c02d0ebadc98ecf9/common/requirements.c)

Project notices: [COPYING](https://github.com/freeciv/freeciv/blob/1761d21d68cfc5ffd2c42c57c02d0ebadc98ecf9/COPYING), [README](https://github.com/freeciv/freeciv/blob/1761d21d68cfc5ffd2c42c57c02d0ebadc98ecf9/README), [README.md](https://github.com/freeciv/freeciv/blob/1761d21d68cfc5ffd2c42c57c02d0ebadc98ecf9/README.md).

## 087. FreeOrion [Low fit]

[freeorion/freeorion](https://github.com/freeorion/freeorion) · C++ space strategy game

Observed: The production queue allocates available resources and tests completion against item/block costs.

For Gogo: Detailed scheduling, little visual value for this project. Keep space strategy and large economic simulations out of scope.

Rights: GPL-2.0 code; media and content terms differ. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [Empire/ProductionQueue.cpp](https://github.com/freeorion/freeorion/blob/e5af0bc6d37500ee4d63cdf83f127ef0f402ec00/Empire/ProductionQueue.cpp)

Project notices: [README.md](https://github.com/freeorion/freeorion/blob/e5af0bc6d37500ee4d63cdf83f127ef0f402ec00/README.md).

## 088. The Battle for Wesnoth [Later]

[wesnoth/wesnoth](https://github.com/wesnoth/wesnoth) · C++ / WML strategy game

Observed: Terrain rules use direction and exclusion flags for transitions; vacancy search respects terrain constraints.

For Gogo: Useful principles for clean transitions and legal standing places. Hex-grid geometry and fantasy factions should not be transplanted into our square-grid world.

Rights: GPL-2.0 code; content has its own notices. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [data/core/terrain-graphics.cfg](https://github.com/wesnoth/wesnoth/blob/8754dd36573953eb7fcb65fbc7aa72eb721fe05f/data/core/terrain-graphics.cfg)
- [src/pathfind/pathfind.cpp](https://github.com/wesnoth/wesnoth/blob/8754dd36573953eb7fcb65fbc7aa72eb721fe05f/src/pathfind/pathfind.cpp)

Project notices: [COPYING](https://github.com/wesnoth/wesnoth/blob/8754dd36573953eb7fcb65fbc7aa72eb721fe05f/COPYING), [README.md](https://github.com/wesnoth/wesnoth/blob/8754dd36573953eb7fcb65fbc7aa72eb721fe05f/README.md), [copyright](https://github.com/wesnoth/wesnoth/blob/8754dd36573953eb7fcb65fbc7aa72eb721fe05f/copyright), [copyrights.csv](https://github.com/wesnoth/wesnoth/blob/8754dd36573953eb7fcb65fbc7aa72eb721fe05f/copyrights.csv).

## 089. Unciv [Low fit]

[yairm210/Unciv](https://github.com/yairm210/Unciv) · Kotlin strategy game

Observed: City construction keeps the current item and a bounded queue, with a maximum of ten items in the inspected code.

For Gogo: A clear queue example, but no distinctive contribution to this stills task. MPL terms are file-level conditions, not an asset clearance.

Rights: MPL-2.0. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-10-01.

- [core/src/com/unciv/logic/city/CityConstructions.kt](https://github.com/yairm210/Unciv/blob/e91261f6dacabb5aa3881ae31cd3b2c7bd4ba1fe/core/src/com/unciv/logic/city/CityConstructions.kt)

Project notices: [LICENSE](https://github.com/yairm210/Unciv/blob/e91261f6dacabb5aa3881ae31cd3b2c7bd4ba1fe/LICENSE), [README.md](https://github.com/yairm210/Unciv/blob/e91261f6dacabb5aa3881ae31cd3b2c7bd4ba1fe/README.md).

## 090. 0 A.D. [Later]

[0ad/0ad](https://github.com/0ad/0ad) · C++ / JavaScript RTS

Observed: The sampled production queue advances on timed updates; resource gatherers track carrying type and capacity. The GitHub mirror is archived and points to Wildfire Games' Gitea.

For Gogo: Useful carrying and work-state concepts from a historical snapshot. Do not interpret archived GitHub metadata as the status of the live project.

Rights: GPL-2.0-or-later code; art separately licensed. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Archived snapshot; GitHub pushed_at: 2024-08-17.

- [binaries/data/mods/public/simulation/components/ProductionQueue.js](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/ProductionQueue.js)
- [binaries/data/mods/public/simulation/components/ResourceGatherer.js](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/simulation/components/ResourceGatherer.js)

Project notices: [LICENSE.txt](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/LICENSE.txt), [README.txt](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/README.txt), [license_dbghelp.txt](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/license_dbghelp.txt), [license_gpl-2.0.txt](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/license_gpl-2.0.txt), [license_lgpl-2.1.txt](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/license_lgpl-2.1.txt), [license_mit.txt](https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/license_mit.txt).

[Additional primary source / current home](https://gitea.wildfiregames.com/0ad/0ad).

## 091. OpenRA [Later]

[OpenRA/OpenRA](https://github.com/OpenRA/OpenRA) · C# RTS engine

Observed: Production can be conditional or paused; overlays attach to actors with offsets and depth information.

For Gogo: Useful for state-dependent smoke, flags or work effects. An overlay should indicate real work, not decorate an idle building arbitrarily.

Rights: GPL-3.0 code; original franchise media separate. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [OpenRA.Mods.Common/Traits/Production.cs](https://github.com/OpenRA/OpenRA/blob/7d57605bca2cbe963068d42505e00072afe19868/OpenRA.Mods.Common/Traits/Production.cs)
- [OpenRA.Mods.Common/Traits/Render/WithIdleOverlay.cs](https://github.com/OpenRA/OpenRA/blob/7d57605bca2cbe963068d42505e00072afe19868/OpenRA.Mods.Common/Traits/Render/WithIdleOverlay.cs)

Project notices: [COPYING](https://github.com/OpenRA/OpenRA/blob/7d57605bca2cbe963068d42505e00072afe19868/COPYING), [README.md](https://github.com/OpenRA/OpenRA/blob/7d57605bca2cbe963068d42505e00072afe19868/README.md).

## 092. Beyond Nations [Excluded]

[Preponderous-Software/beyond-nations](https://github.com/Preponderous-Software/beyond-nations) · Unity / C# nation simulation

Observed: Pawn behaviour selects gathering, supplying market stalls and collecting proceeds. The current custom licence restricts commercial use.

For Gogo: The list's open-source label is misleading for a commercial donor. Exclude its code and assets from the Gogo build; the generic idea of purposeful trading is not unique to it.

Rights: Preponderous Non-Commercial License. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-30.

- [Assets/Scripts/behavior/PawnBehaviorCalculator.cs](https://github.com/Preponderous-Software/beyond-nations/blob/4359091b556a33ee4dceeab14bec1941202e89cf/Assets/Scripts/behavior/PawnBehaviorCalculator.cs)
- [Assets/Scripts/command/settlement/BuildStallCommand.cs](https://github.com/Preponderous-Software/beyond-nations/blob/4359091b556a33ee4dceeab14bec1941202e89cf/Assets/Scripts/command/settlement/BuildStallCommand.cs)

Project notices: [LICENSE](https://github.com/Preponderous-Software/beyond-nations/blob/4359091b556a33ee4dceeab14bec1941202e89cf/LICENSE), [README.md](https://github.com/Preponderous-Software/beyond-nations/blob/4359091b556a33ee4dceeab14bec1941202e89cf/README.md).

## 093. 2D Farming Game [Low fit]

[wkoziel/2D-Farming-Game](https://github.com/wkoziel/2D-Farming-Game) · Unity / C# student farming game

Observed: CropData tracks planting/collection and Corn.cs advances explicit tile stages on a timer.

For Gogo: A basic crop example, largely duplicated by better documented choices. No reason to take its Unity project or uncertain-rights assets.

Rights: No project-wide reuse licence located. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2021-09-12.

Named without an owner or URL in the supplied list; this is the matching project located, not proof that an unspecified different repository was intended.

- [Assets/Scripts/CropData.cs](https://github.com/wkoziel/2D-Farming-Game/blob/a46247b7dbf7269bfb4d307f2ff674785c08f8b0/Assets/Scripts/CropData.cs)
- [Assets/Scripts/Plants/Corn.cs](https://github.com/wkoziel/2D-Farming-Game/blob/a46247b7dbf7269bfb4d307f2ff674785c08f8b0/Assets/Scripts/Plants/Corn.cs)

Project notices: [README.md](https://github.com/wkoziel/2D-Farming-Game/blob/a46247b7dbf7269bfb4d307f2ff674785c08f8b0/README.md).

## 094. Encyclopedia Hortica Botanica [Unavailable]

[samuncle/hortica-botanica](https://github.com/samuncle/hortica-botanica) · Godot project, historical reference

Observed: The author's OpenGameArt discussion points to samuncle/hortica-botanica, which was unavailable when checked; the catalogue also records the lost link.

For Gogo: No implementation claim is made. Do not place it in the usable-source inventory until an authentic accessible archive is found.

Rights: Source and asset licence not verified. Asset clearance is separate.

Evidence: Historical references and unavailable source link. Source snapshot; Activity timestamp not established.

Author-linked historical URL; catalogue reports removal. Verify availability.

## 095. FarmSim2800 [Later]

[UQdeco2800/farmsim](https://github.com/UQdeco2800/farmsim) · Java student farm simulation

Observed: WorkingAgentState completes tasks, accounts for tools and role experience, then requests another task. BuildingPlacer previews placements.

For Gogo: A useful work-state reference if a later character needs a queue of chores. It is old student work, not a maintained plug-in or licence-cleared art pack.

Rights: MIT code; artwork requires separate check. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2016-03-26.

- [farmsim/src/main/java/farmsim/entities/agents/WorkingAgentState.java](https://github.com/UQdeco2800/farmsim/blob/d89ea5a7d424ff4e60ce8739f91a7735c09aeea4/farmsim/src/main/java/farmsim/entities/agents/WorkingAgentState.java)
- [farmsim/src/main/java/farmsim/buildings/BuildingPlacer.java](https://github.com/UQdeco2800/farmsim/blob/d89ea5a7d424ff4e60ce8739f91a7735c09aeea4/farmsim/src/main/java/farmsim/buildings/BuildingPlacer.java)

Project notices: [LICENSE](https://github.com/UQdeco2800/farmsim/blob/d89ea5a7d424ff4e60ce8739f91a7735c09aeea4/LICENSE), [README.md](https://github.com/UQdeco2800/farmsim/blob/d89ea5a7d424ff4e60ce8739f91a7735c09aeea4/README.md).

## 096. TinyFarm [Now]

[WispSnow/TinyFarm](https://github.com/WispSnow/TinyFarm) · C++ / SDL3

Observed: Crop JSON specifies 16-pixel frames and different pivots per stage; YSortSystem orders by world Y; collision resolution separates static and dynamic obstacles.

For Gogo: Directly useful concepts for grounding crops, feet and props consistently. Reimplement in Gogo's placement model; do not copy the bundled farm art based on MIT alone.

Rights: MIT code; bundled farm-art terms not cleared. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-08-14.

- [assets/data/crop_config.json](https://github.com/WispSnow/TinyFarm/blob/6bf835a7d33bb410c392238e7b0db34a09162ca8/assets/data/crop_config.json)
- [src/engine/system/ysort_system.cpp](https://github.com/WispSnow/TinyFarm/blob/6bf835a7d33bb410c392238e7b0db34a09162ca8/src/engine/system/ysort_system.cpp)
- [src/engine/spatial/collision_resolver.cpp](https://github.com/WispSnow/TinyFarm/blob/6bf835a7d33bb410c392238e7b0db34a09162ca8/src/engine/spatial/collision_resolver.cpp)

Project notices: [LICENSE](https://github.com/WispSnow/TinyFarm/blob/6bf835a7d33bb410c392238e7b0db34a09162ca8/LICENSE), [README-ZN.md](https://github.com/WispSnow/TinyFarm/blob/6bf835a7d33bb410c392238e7b0db34a09162ca8/README-ZN.md), [README.md](https://github.com/WispSnow/TinyFarm/blob/6bf835a7d33bb410c392238e7b0db34a09162ca8/README.md).

## 097. ErenElagz / Farm-Simulator-Game [Low fit]

[ErenElagz/Farm-Simulator-Game](https://github.com/ErenElagz/Farm-Simulator-Game) · JavaScript browser management game

Observed: Data objects define animal and crop prices, weekly production and price history; UI connects forms to those objects.

For Gogo: Simple economic arithmetic, not a rich rendered farm world. Farmhand and our existing systems cover the relevant need more fully.

Rights: MIT code. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2025-01-22.

- [src/js/ui.js](https://github.com/ErenElagz/Farm-Simulator-Game/blob/1b1964ddc642e28941fcfa5d2b8ab1f22d0eaf01/src/js/ui.js)
- [src/js/objects.js](https://github.com/ErenElagz/Farm-Simulator-Game/blob/1b1964ddc642e28941fcfa5d2b8ab1f22d0eaf01/src/js/objects.js)

Project notices: [LICENSE](https://github.com/ErenElagz/Farm-Simulator-Game/blob/1b1964ddc642e28941fcfa5d2b8ab1f22d0eaf01/LICENSE), [README.md](https://github.com/ErenElagz/Farm-Simulator-Game/blob/1b1964ddc642e28941fcfa5d2b8ab1f22d0eaf01/README.md).

## 098. Kaetram [Excluded]

[Kaetram/Kaetram-Open](https://github.com/Kaetram/Kaetram-Open) · TypeScript browser MMORPG

Observed: The additional licence explicitly restricts AI-related use without direct permission. Only metadata, README and licence material were inspected; gameplay source was not ingested.

For Gogo: Exclude from Astra's source/art inputs unless permission is obtained. Do not treat the familiar BrowserQuest ancestry or MPL label as sufficient clearance.

Rights: MPL-2.0 plus additional OPL restrictions. Asset clearance is separate.

Evidence: Project identity, README and licence only. Source snapshot; GitHub pushed_at: 2026-09-29.

Project notices: [LICENSE](https://github.com/Kaetram/Kaetram-Open/blob/f5b6665ef035ba79816458b92cbe77204042a318/LICENSE), [LICENSE_OPL](https://github.com/Kaetram/Kaetram-Open/blob/f5b6665ef035ba79816458b92cbe77204042a318/LICENSE_OPL), [README.md](https://github.com/Kaetram/Kaetram-Open/blob/f5b6665ef035ba79816458b92cbe77204042a318/README.md).

[Additional primary source / current home](https://github.com/Kaetram/Kaetram-Open/blob/develop/LICENSE_OPL).

## 099. Solarus [Later]

[solarus-games/solarus](https://github.com/solarus-games/solarus) · C++ / Lua adventure engine

Observed: Door code switches collision behaviour with open state and checks required saved conditions/items. Custom entities expose traversal and collision behaviour.

For Gogo: Good reference for legible entrances and world interactions. Inspected code is the old GitHub mirror; current Solarus hosting and docs are separate. No engine switch.

Rights: GPL-3.0 engine; quest art separately licensed. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Archived snapshot; GitHub pushed_at: 2018-06-07.

- [src/entities/Door.cpp](https://github.com/solarus-games/solarus/blob/6c3c64c02087951c27c0ae6ab4c78cd8265fce80/src/entities/Door.cpp)
- [src/entities/CustomEntity.cpp](https://github.com/solarus-games/solarus/blob/6c3c64c02087951c27c0ae6ab4c78cd8265fce80/src/entities/CustomEntity.cpp)

Project notices: [license.txt](https://github.com/solarus-games/solarus/blob/6c3c64c02087951c27c0ae6ab4c78cd8265fce80/license.txt), [license_gpl.txt](https://github.com/solarus-games/solarus/blob/6c3c64c02087951c27c0ae6ab4c78cd8265fce80/license_gpl.txt), [readme.md](https://github.com/solarus-games/solarus/blob/6c3c64c02087951c27c0ae6ab4c78cd8265fce80/readme.md).

[Additional primary source / current home](https://gitlab.com/solarus-games/solarus/).

## 100. Godot Open RPG [Low fit]

[gdquest-demos/godot-open-rpg](https://github.com/gdquest-demos/godot-open-rpg) · Godot / GDScript demo

Observed: Combat code sequences actions, transitions and cleanup; battlers expose selection and hit state.

For Gogo: A turn-based combat demo, not a complete farming or living-town foundation. Relevant only if a later approved interaction actually needs this sequencing.

Rights: MIT code; assets separately reviewed. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-05-01.

- [src/combat/combat.gd](https://github.com/gdquest-demos/godot-open-rpg/blob/19bd328fae9e4b534d3bb6db380a3d871d6ea58f/src/combat/combat.gd)
- [src/combat/battlers/battler.gd](https://github.com/gdquest-demos/godot-open-rpg/blob/19bd328fae9e4b534d3bb6db380a3d871d6ea58f/src/combat/battlers/battler.gd)

Project notices: [LICENSE](https://github.com/gdquest-demos/godot-open-rpg/blob/19bd328fae9e4b534d3bb6db380a3d871d6ea58f/LICENSE), [README.md](https://github.com/gdquest-demos/godot-open-rpg/blob/19bd328fae9e4b534d3bb6db380a3d871d6ea58f/README.md).

## 101. RPG-JS [Later]

[RSamaium/RPG-JS](https://github.com/RSamaium/RPG-JS) · TypeScript RPG framework

Observed: Current docs explain initial and changing event states, persistent player variables and movement routes with stuck handling. A farm-themed hotbar example demonstrates actions, not a complete farm simulation.

For Gogo: A close-language reference for contextual interactions later. Check the actual installed version if using any API; do not introduce a second RPG framework beside Phaser for the stills.

Rights: MIT code; example assets separately reviewed. Asset clearance is separate.

Evidence: Selected implementation/content files and project documentation. Source snapshot; GitHub pushed_at: 2026-09-28.

- [docs/guide/create-event.md](https://github.com/RSamaium/RPG-JS/blob/2560a72fa9ca8b33ef9b61e69003e58872e4f344/docs/guide/create-event.md)
- [docs/guide/move-routes.md](https://github.com/RSamaium/RPG-JS/blob/2560a72fa9ca8b33ef9b61e69003e58872e4f344/docs/guide/move-routes.md)
- [docs/guide/interactions.md](https://github.com/RSamaium/RPG-JS/blob/2560a72fa9ca8b33ef9b61e69003e58872e4f344/docs/guide/interactions.md)
- [playground/games/hotbar/src/modules/farm/server.ts](https://github.com/RSamaium/RPG-JS/blob/2560a72fa9ca8b33ef9b61e69003e58872e4f344/playground/games/hotbar/src/modules/farm/server.ts)

Project notices: [LICENSE](https://github.com/RSamaium/RPG-JS/blob/2560a72fa9ca8b33ef9b61e69003e58872e4f344/LICENSE), [readme.md](https://github.com/RSamaium/RPG-JS/blob/2560a72fa9ca8b33ef9b61e69003e58872e4f344/readme.md).

## 102. bobeff/open-source-games [Discovery]

[bobeff/open-source-games](https://github.com/bobeff/open-source-games) · Curated GitHub list

Observed: The list groups many projects by genre and points outward to their sources.

For Gogo: Keep as discovery, not a tested collection. Inclusion does not prove maintenance, correct identity, commercial permission or suitable art.

Rights: CC0 list; entries keep their own terms. Asset clearance is separate.

Evidence: Discovery page/list, not a game source review. Source snapshot; GitHub pushed_at: 2026-02-25.

Project notices: [LICENSE](https://github.com/bobeff/open-source-games/blob/3a9ab8fc892a2cdadf8989a72ba7624a11e39cec/LICENSE), [README.md](https://github.com/bobeff/open-source-games/blob/3a9ab8fc892a2cdadf8989a72ba7624a11e39cec/README.md).

## 103. LibreGameWiki List of Games [Discovery]

[https://libregamewiki.org/List_of_games](https://libregamewiki.org/List_of_games) · LibreGameWiki catalogue

Observed: The alphabetical list was accessible and useful for disambiguating historical projects and old hosts.

For Gogo: A discovery trail rather than implementation evidence. Follow through to the actual source and author notices.

Rights: Wiki and linked projects have separate terms. Asset clearance is separate.

Evidence: Discovery page/list, not a game source review. Source snapshot; Activity timestamp not established.

## 104. Open Source Game Clones [Discovery]

[opengaming/osgameclones](https://github.com/opengaming/osgameclones) · Open Source Game Clones directory

Observed: The source directory classifies recreations and clones of commercial games.

For Gogo: Especially useful for identifying engines that need original game data. It does not clear the commercial game's name, music, maps or sprites.

Rights: Directory licence does not govern listed games. Asset clearance is separate.

Evidence: Discovery page/list, not a game source review. Source snapshot; GitHub pushed_at: 2026-10-01.

Project notices: [LICENSE](https://github.com/opengaming/osgameclones/blob/03ab62dc010e5d191a48156e1bbfc7d6b9f4413e/LICENSE), [README.md](https://github.com/opengaming/osgameclones/blob/03ab62dc010e5d191a48156e1bbfc7d6b9f4413e/README.md).

## 105. GitHub Topics: farming-game [Discovery]

[https://github.com/topics/farming-game](https://github.com/topics/farming-game) · GitHub topic: farming-game

Observed: The live topic page is a discovery view, not a stable fixed-size set of projects.

For Gogo: Do not repeat the unverified 47+ count or assume every tagged project is a game, open source or relevant.

Rights: No shared licence. Asset clearance is separate.

Evidence: Discovery page/list, not a game source review. Source snapshot; Activity timestamp not established.

## 106. GitHub Topics: survival-game [Discovery]

[https://github.com/topics/survival-game](https://github.com/topics/survival-game) · GitHub topic: survival-game

Observed: The topic page aggregates independent repositories with different languages, maturity and rights.

For Gogo: Search only when a concrete missing capability exists. We already have more survival mechanics than this test needs.

Rights: No shared licence. Asset clearance is separate.

Evidence: Discovery page/list, not a game source review. Source snapshot; Activity timestamp not established.

## 107. GitHub Topics: open-source-game [Discovery]

[https://github.com/topics/open-source-game](https://github.com/topics/open-source-game) · GitHub topic: open-source-game

Observed: A broad topic page exposes candidates, including projects whose own terms need checking.

For Gogo: Treat the label as a starting point. Farmulty, restricted licences and engine-only recreations demonstrate why the label alone is insufficient.

Rights: No shared licence. Asset clearance is separate.

Evidence: Discovery page/list, not a game source review. Source snapshot; Activity timestamp not established.
