# Why the Oasis doesn't feel like DS-era Pokémon yet

Melusi's verdict on the rebuilt Oasis (27 Sep 2026): much better, but not complete, and jarring next to Pokémon Diamond/Pearl/Platinum, HeartGold/SoulSilver, Black/White (and 2), Mystery Dungeon: Explorers of Sky and Conquest. He asked for these to be kept in mind and fixed later, not now. Items 1 to 3 were checked against the code.

1. **Mixed pixel sizes.** Ground tiles are drawn at 4x, buildings and palms at 3x, tufts at 2x. The player and NPCs are 128px drawings shrunk to 64px (`src/game/sprites/Player.js`, `NPC.js` TARGET_DISPLAY), so their pixels are far finer than the world's. The fix is one pixel size for everything, which means redrawing the characters at the world's pixel size. Show the old look and the new look side by side before switching.
2. **Free gliding movement.** The player moves by velocity (`Player.js`, speed 200) in any direction. Pokémon moves one tile per step, in four directions, with a bump when blocked.
3. **Floating camera.** `PlayerController.js` follows with lerp 0.09, so the camera drifts after the player. The DS games lock it to the player; the Brilliant Diamond remake trails very slightly but catches up about twice as fast as ours (see measurements below).
4. **Flat, open ground.** One sheet of sand with pieces on it, and too much empty space. Pokémon towns are compact and enclosed by trees, cliffs, fences and ledges, with height changes, flowers, tall grass and paths leading out.
5. **Cluttered screen.** Floating name tags over characters, "PRESS SPACE" prompts and several HUD panels. Pokémon shows only the world until you talk, then a text box opens at the bottom.
6. **Nothing moves or reacts.** NPCs stand still. Pokémon NPCs wander, turn to face you and react, and something happens every few steps. This is already step 2 of Phase 2.

## Measurements from reference code (28 Sep 2026)

Source: `opendpr` (TeamLumi), a hand-made recreation of Brilliant Diamond's code, cloned to `~/Documents/reference/opendpr` (outside this repo). `Dialga` (CraftyBoss) turned out to be an evolution randomizer and has nothing on feel. Brilliant Diamond is the 3D Switch remake, so its rules transfer but its distances are in 3D squares, not pixels. The repo ships code only: the game's tuning table (`FieldCommonParam`, walk speed and similar) is deliberately left out, so those values are marked not found.

**Movement (gap 2)**, `FieldPlayerEntity.cs`
- The world is a grid of 1-unit squares. With the stick you move freely; with the D-pad (the mode that matches our keyboard) movement is square-based.
- D-pad tap shorter than a set time (`CrossInputMinTime`): you turn to face that way and do not move. Hold longer: you walk, and when you let go you keep walking until you land exactly on the next square. You never stop between squares.
- Only one of the four directions counts at a time; diagonals are reduced to the stronger direction.
- Walking into a wall: a separate "pushing against the wall" walk animation plays and you slow down. If you hit it nearly head-on (within 30 degrees), a bump sound plays, then repeats on a timer while you keep pushing.
- Not found: walk speed, run speed, the tap time, the bump sound interval.

**Camera (gap 3)**, `FieldCamera.cs`
- Default camera: tilted 45 degrees down, 30 degree view, 30 squares from the player. That frames roughly 16 squares top to bottom and 28 side to side on a 16:9 screen. Areas can override these, and those overrides are in the missing data.
- Follow: closes the gap to the player at rate 10 per second. At 60 frames a second that halves the gap in about 0.06 s. Ours (0.09 per frame) takes about 0.12 s, so ours lags about twice as long. The DS originals, not in this repo, lock with no lag at all.

**Talking and the text box (gap 5)**, `EvDataManager.cs`, `MsgWindow/`
- You can only talk to someone you are facing, within an angle limit (value not found).
- Text appears one letter at a time, with the delay per letter set by a Slow, Normal or Fast option. The speaker's name sits in its own small frame, separate from the text. When a line finishes, the game waits a set number of frames before accepting the next press.
- Not found: the actual letter delays and the open and close animation timing. For comparison, ours (`DialogueBox.js`) uses 30 for English and 80 for Arabic.

**People (gap 6)**, `FieldObjectMoveCode.cs`, `Dpr/Field/Walking/`
- Each person is given one movement type: stand still, turn to random directions, wander randomly (optionally only up/down or left/right), always face one way, spin, walk a fixed loop, or (trainers) look around. Each has a limited wander box so they never drift away from their spot.
- The actual wander and turn logic is empty in opendpr, so timings are not found.
- The one concrete idle found (Pokémon following you): stop, turn 40 to 90 degrees over 1 to 3 seconds, then do it again.

**Not covered by these repos:** gap 1 (pixel size, the remake is 3D) and gap 4 (town layout, the map data is not included). Those need the DS originals or Melusi's own notes.

## Verified against Pokémon Emerald's code (28 Sep 2026)

Checked directly in `pret/pokeemerald` (files named per line). Emerald runs at 59.73 frames a second (confirmed by TASVideos submission 6616), so 60 frames is about one second. These are the Game Boy Advance numbers; the DS games are built on the same system.

| What | Value | Source file |
|---|---|---|
| Tile the player steps across | 16×16 px | `event_object_movement.c` |
| Walk one tile | 16 frames (0.27 s), 1 px per frame | `sStep1Funcs` |
| Run one tile | 8 frames (0.13 s), 2 px per frame | `sStep2Funcs` |
| Acro Bike, water currents | 6 frames per tile | `sStep3Funcs` |
| Mach Bike top speed | 4 frames per tile | `sStep4Funcs` |
| Turning to a new direction while standing | Plays an 8-frame turn (0.13 s) and does not move. Keep holding and the walk starts after it. | `field_player_avatar.c` `PlayerTurnInPlace` |
| Walking into a wall | Wall-hit sound, then a slow walk on the spot lasting 32 frames (0.53 s). No sound if the thing in front is a door. | `PlayerNotOnBikeCollide` |
| Door opening | 4 frames × 4 steps = 16 frames (0.27 s); closing the same | `field_door.c` |
| Entering a door | Controls lock, old music fades, exit sound plays, screen fades to black (white for some map pairs), map loads, fades back in | `field_screen_effect.c` |
| Text speed, frames per letter | Slow 8 (7.5 letters/s), Mid 4 (15/s), Fast 1 (60/s) | `menu.c` `sTextSpeedFrameDelays` |
| "More text" arrow | Bobs 0, 1, 2, 1 px | `text.c` |
| People wandering: pause between moves | Random pick of 32, 64, 96 or 128 frames (0.5 to 2.1 s); some types use 32, 48, 64 or 80 | `sMovementDelaysMedium`, `sMovementDelaysShort` |
| Camera | A hidden camera object moves with the player; no smoothing found | `field_camera.c` |

For comparison, Gogo Arabic now: glides at 200 px/s in any direction, camera lerp 0.09, text at 30 (English) and 80 (Arabic).

**Gemini report (`docs/research/Top Down RPG World Design.md`) checked:** walk 16 and run 8 frames, door 12 to 16 frames, and text 8 / 3-4 / 1-2 frames are right. Wrong: Acro Bike (says 4, is 6), Mach Bike top speed (says 2, is 4), the "5 to 7 frame" turn window (the code plays a fixed 8-frame turn instead), wander timer (says 60 to 180 frames, is 32 to 128), and Castelia City listed as a HeartGold town. Its "Mother 3 decompilation" does not exist, and its town sizes and Animal Crossing acre sizes remain unverified. The Perplexity report (`docs/research/top-down-rpg-world-building.md`) links only to sources that exist (16 checked) and is the one to trust.

## Town and route sizes, measured from Emerald's map files (29 Sep 2026)

From `pret/pokeemerald` `data/layouts/*/map.bin` and `data/maps/*/map.json`. Size includes the tree and cliff border. "Walkable" counts squares with no collision (it includes some water that needs Surf). "Objects" includes people and visible items.

| Place | Size (squares) | Walkable | Objects | Doors | Signs |
|---|---|---|---|---|---|
| Littleroot Town (start) | 20×20 | 268 (67%) | 8 | 3 | 4 |
| Oldale Town | 20×20 | 239 (60%) | 4 | 4 | 5 |
| Dewford Town | 20×20 | 247 (62%) | 5 | 5 | 5 |
| Verdanturf / Fallarbor | 20×20 | 231 / 232 | 4 | 7 / 5 | 8 |
| Lavaridge Town | 20×20 | 183 (46%) | 9 | 6 | 8 |
| Petalburg City | 30×30 | 471 (52%) | 9 | 6 | 8 |
| Mauville / Fortree City | 40×20 | 477 / 254 | 11 / 7 | 7 / 9 | 8 / 6 |
| Rustboro / Slateport City | 40×60 | 1,304 / 1,499 | 16 / 35 | 12 / 11 | 10 / 13 |
| Lilycove / Mossdeep City | 80×40 | about 2,100 | 22 / 17 | 14 / 10 | 13 / 8 |
| Route 101 (first route) | 20×20 | 237 | 6 | 0 | 1 |
| Route 102 / 103 | 50×20 / 80×22 | 515 / 818 | 9 / 20 | 0 / 1 | 2 / 1 |

What it means for us:
- Every town is 20×20 squares; only cities are bigger. About 40% of a town is trees, cliffs, water and building walls: that is the fence.
- A town has roughly 2 objects per 100 walkable squares, 3 to 7 doors and 4 to 8 signs.
- **The Oasis is 50×36 = 1,800 squares (`src/data/oasisComposition.js`), about 4.5 times a Pokémon starting town and bigger than Rustboro City.** This measures gap 4 directly: the first place a player lands should be closer to 20×20.

## 7. The opening: landing in, not knowing where to start (added 29 Sep 2026)

Melusi's biggest issue. Arriving in the Oasis, text, labels, prompts and panels fill the screen at once, and there is no first step, no sense of where to go and no hint of how to explore. What he remembers from Pokémon (Platinum-style opening): your small bedroom with things to touch, downstairs to mum, out into a tiny town with a couple of houses, a skill (running) taught the moment there is somewhere to use it, the choice of three starters, then the lab, with freedom to poke around at every step. Research: `docs/research/onboarding-repos.md` (Perplexity, 29 Sep).

**Platinum's opening, checked against `pret/pokeplatinum` event files:**

| Space | Things to inspect | People | Doors | Story triggers |
|---|---|---|---|---|
| Bedroom | 5 | 1 (rival) | 1 | 4 |
| Downstairs | 8 | 2 | 2 | 1 |
| Twinleaf Town | 1 sign | 8 | 4 buildings | 2 |
| Route 201 | 0 | 13 (some appear later) | 0 | 6 |

Order: bedroom → mum → tiny town → rival's house → Route 201 → starter choice → first battle → home, where mum gives the running shoes → Route 201 again → Sandgem → lab. Running is held back until you have walked the familiar spaces, so it arrives as a reward, not another control.

**Principles the research converges on:** start with control, not a dashboard. A private, safe space comes before a public, busy one. Add one system at a time, and each piece of interface appears only when it becomes useful (no map, journal or panels in the first minutes). Show the need before teaching the fix. Leave room for optional poking around between the required steps. Reuse the same small places later with changed dialogue and a shortcut. Direct the player through characters, the layout and a visible landmark before any floating marker; show a marker only if the player hesitates or goes the wrong way.

**Better than Pokémon (from the research):** HeartGold/SoulSilver turns the first trip into an errand with a mystery and a changed return route. Portal introduces one rule per room. Undertale's tutorial objects show personality. Animal Crossing uses chores to teach the town. Celeste makes retrying instant.

**Platinum numbers, checked in `pret/pokeplatinum`:**
- Walking one tile takes 8 updates, running 4, a slow scripted walk 16 or 32 (`unk_020655F4.c`). If the DS field runs at 30 updates a second, as is widely reported but not checked here, that is the same 0.27 s step as Emerald.
- Outdoors the camera is perspective but very long-lens: tilted about 59°, with a narrow 8° view from far away, so the world looks almost flat with a hint of depth. Interiors switch to a flat (orthographic) camera. Some places have their own camera. (`overlay005/field_camera.c`)
- Text box: bottom of the screen, 27×4 tiles (216×32 px on the 256×192 screen), starting 2 tiles in from the left (`field_message.c`).

**Fit with our stack:** it assumes an online database; saves are currently on the device only, and Melusi is happy for online saving to be added. It correctly assumes React plus Phaser, and `inkjs` and `phaser3-rex-plugins`, two of its top picks, are already installed. `grid-engine` (Phaser grid-movement plugin) is not.

Reference material from Melusi (repos, notes) may be used to learn measurements and behaviour (step timing, camera, tile scale, town layout, text boxes). Nothing from Nintendo, Game Freak or The Pokémon Company goes into the game itself: no sprites, tiles, sounds, text or code.
