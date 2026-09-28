# Why the Oasis doesn't feel like DS-era Pokémon yet

Melusi's verdict on the rebuilt Oasis (27 Sep 2026): much better, but not complete, and jarring next to Pokémon Diamond/Pearl/Platinum, HeartGold/SoulSilver, Black/White (and 2), Mystery Dungeon: Explorers of Sky and Conquest. He asked for these to be kept in mind and fixed later, not now. Items 1 to 3 were checked against the code.

1. **Mixed pixel sizes.** Ground tiles are drawn at 4x, buildings and palms at 3x, tufts at 2x. The player and NPCs are 128px drawings shrunk to 64px (`src/game/sprites/Player.js`, `NPC.js` TARGET_DISPLAY), so their pixels are far finer than the world's. The fix is one pixel size for everything, which means redrawing the characters at the world's pixel size. Show the old look and the new look side by side before switching.
2. **Free gliding movement.** The player moves by velocity (`Player.js`, speed 200) in any direction. Pokémon moves one tile per step, in four directions, with a bump when blocked.
3. **Floating camera.** `PlayerController.js` follows with lerp 0.09, so the camera drifts after the player. Pokémon locks it to the player.
4. **Flat, open ground.** One sheet of sand with pieces on it, and too much empty space. Pokémon towns are compact and enclosed by trees, cliffs, fences and ledges, with height changes, flowers, tall grass and paths leading out.
5. **Cluttered screen.** Floating name tags over characters, "PRESS SPACE" prompts and several HUD panels. Pokémon shows only the world until you talk, then a text box opens at the bottom.
6. **Nothing moves or reacts.** NPCs stand still. Pokémon NPCs wander, turn to face you and react, and something happens every few steps. This is already step 2 of Phase 2.

Reference material from Melusi (repos, notes) may be used to learn measurements and behaviour (step timing, camera, tile scale, town layout, text boxes). Nothing from Nintendo, Game Freak or The Pokémon Company goes into the game itself: no sprites, tiles, sounds, text or code.
