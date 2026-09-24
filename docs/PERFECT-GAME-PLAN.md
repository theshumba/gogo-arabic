# Gogo Arabic: the plan to make it feel finished

Agreed goal (2026-09-24): a Pokemon Black/White/Platinum quality Arabic RPG. One strong story, each player's path feels their own, learning that adapts to each player's memory, and nothing on screen that looks broken or unfinished.

## What I found before starting

- **The koi fish menu and the daily phrase still exist and work.** On a fresh start they appear exactly as before (checked in a clean browser today). Melusi does not see them, so something sends him past the menu, most likely his saved game or the address he opens. Finding that path is step one.
- **The Star Wars style opening crawl still exists, but it is broken.** The text is drawn straight over the live village with no dark background. The words collide with name tags, the HUD stays on screen, and half the lines cannot be read. So it feels as if it has disappeared.
- **Labels in the world have no system.** Name tags, word labels on objects, "PRESS SPACE" prompts and tutorial banners each use a different size, box and position. They stack on top of each other and cover the characters.
- **The story is already written but players never feel it.** There are 5 chapters and 20 main quests across the 8 worlds, 6 different faction paths (30 quests), character story arcs and a boss for each world. Almost none of it comes through in play.
- **The dialogue mixes dialects.** The game promises Quranic and Classical Arabic, but Amira's lines use everyday Levantine speech ("تِحكي", "خَلّيني"). A learner would pick up a mix of the two without knowing it.
- **The world art is uneven.** The water is a flat bright block, the worlds are sparser than designed because decoration and animals are switched off, and 5 of the 8 worlds were generated automatically and never hand-placed.
- **There are too many half-finished systems.** Crafting, spells, arenas, factions, mini-games and more all exist in some form. Pokemon feels finished because every system it shows is polished.

## Added 2026-09-24

- **Level check at the start.** New players choose one of three options: start from zero, enter a level they already have, or take an adaptive placement test (reading, words, grammar, listening, about 10 minutes). Existing results that can be entered: CEFR, ACTFL, ILR/DLPT, GCSE or A-level, Quran school, or a Gogo level. Six Gogo levels named Alif to Waw. The matches to other scales shown in the mockups are approximate and need a teacher's check.
- **Focus.** Everyone learns Classical and Modern Standard Arabic. Players pick a main focus and an extra one: Quran, poetry, news and media, classical texts, or everyday life. The focus changes word order, side stories, extra mentor and route order.
- **Loot boxes are now allowed** (owner decision). This overrides the old "no loot boxes" rule in `GOGO_ARABIC_OVERVIEW.md` and `HANDOFF.md`. In the mockups, chests are earned through play.
- **Mockups of every screen:** `docs/mockups/index.html`. They must be approved before any building starts. Serve the repo root with `python3 -m http.server` and open `/docs/mockups/`.

## Stages, in order

Each stage ends with Melusi playing it for 10 minutes and saying yes or no. The next stage only starts after a yes.

1. **The first 15 minutes, perfect.** Koi menu with daily word, then a proper full-screen opening crawl, then character creation, arrival in the oasis, the first word and Amira's lesson. Every name tag and Arabic label follows one readable style, with nothing overlapping and nothing stray.
2. **The oasis looks finished.** Real water edges, decoration and animals back on, and one consistent look for buildings and props.
3. **The story spine.** Each world gets a master scholar to beat in an Arabic challenge, and each master awards a manuscript page, the way Pokemon awards badges. The existing 5 chapters are wired so the player always knows the next step.
4. **Your own path.** The existing faction choice changes which characters help you, which side stories you get and how people greet you. Your memory data (the spaced repetition) decides which words come back in conversation and in battles, so no two players get the same run.
5. **The other seven worlds.** Built two at a time to the oasis standard, each with its own identity.
6. **Cut or hide what is not ready.** Any system that is not polished gets hidden until it is.
7. **Arabic accuracy pass.** Pick one register and keep it everywhere. Every Quranic word gets its verse reference checked. Anything that cannot be verified gets flagged, never invented.

## Recommendations before starting

- **Get a native Arabic speaker to review the words and dialogue at stage 7.** I can make everything consistent and check references against the Quran text, but a human teacher should approve a learning product.
- **Put it on a private link after stage 1** so it can be played on a phone or another computer. This would use GitHub Pages; the repo already has a remote. Only with approval.
- **Art licences.** No licence files are in the repo for the Kenmi and Pipoya art packs. Confirm the purchase receipts before anything goes public.
- **No new features until stage 6 is done.** Finishing beats adding.

## Rules that do not change

No faces, no music, no deity characters, no romance, Arabic always large and right-to-left. Words, quizzes, quests, saves and spaced repetition are kept as they are. Everything stays on the local branch `feat/oasis-visual-direction` until he approves a push.
