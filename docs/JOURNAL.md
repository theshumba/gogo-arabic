# Gogo Arabic: the build journal

How the game is being built, told as it happens. Newest entries at the top. Each AI session that changes the game's direction, design or code adds an entry here before it ends (rule in `AGENTS.md` and the `gogo-world-look` skill), so Melusi never writes it himself. The complete automatic record of every chat and every change is `docs/journal/build-log.md` (private, rebuilt by itself after every Devin session and every commit).

---

## 30 Sep 2026 · A review tool: pick, bin and circle what is wrong

Melusi looked back at the Fusion stills (`docs/stills-v2-fusion/`) and was surprised how much he liked them ("I was surprised that I could build that"). He also wanted to try Opus 6.1 on the same big-district brief in Codex, so the prompt for that test was written to `docs/OPUS-61-TEST-PROMPT.md`. Its output goes to `docs/stills-v2-opus61/` so nothing else gets overwritten.

Then he had a bigger idea. Every set of stills, even the ones he loves, has small mistakes: a camel in the wrong place, a tree that does not sit right, a ladder dropped here and there for no reason. Explaining these one prompt at a time does not scale to hundreds of stills. So the next thing to build is a review tool that runs on his own computer:

- One still at a time, filling the window, from every model's folder. Like it or bin it (binning hides it but deletes nothing).
- Press and drag to draw a circle, like the circle tool in Paint, then type or dictate a few words. Red circles mean "this is wrong", green circles mean "more of this".
- Zoom in close for mistakes that are only a few pixels wide.
- One-click labels for common problems (wrong spot, in water, floating, hidden, doesn't belong, too empty, looks broken).
- Each still saves a list of what stands on every square, so a circle can be matched to the exact thing inside it ("the camel at square 40, 22") instead of guessing from the picture.
- After a fix, every circle shows before and after, and only Melusi can mark it fixed.
- The same screen from each model side by side, with a running score of which model makes the fewest mistakes and wins most often.

Mistakes that keep coming back become rules that every new still is checked against automatically, and the rules go into the `gogo-world-look` skill so every model builds with them. His taste stops living in prompts and starts living in a record that grows.

The page itself is plain code with no art judgement in it, so Sonnet 5.5 on high can build it. Fixing the stills from his circles is art work and stays with Sonnet, as the skill already says.

**Next.** Run the Opus 6.1 test in Codex, then build the review tool and load every stills folder into it.

---

## 29 Sep 2026 (early morning) · A second Opus run, three keepers

Melusi ran Opus 5.5 again on a fresh copy of the Oasis brief, with the Sonnet and first Opus stills hidden, to check the first result was fair. It drew the world map, all six districts, the bakery, the kuttab, the cave behind the waterfall and eight new cast members (`docs/stills-opus-fresh-test/`). He kept three: the Spring, the Scholars' Quarter and the cave. For everything else he still prefers Sonnet's versions. The three he liked are each built around one centrepiece (the waterfall pool, the mosque courtyard, the cave pool), which is the same lesson Sonnet's maps taught. It is now written into the skill.

**Next.** Unchanged: the big-district stills in `docs/stills-v2/`, built from Sonnet's set, with these three as extra references.

---

## 29 Sep 2026 (night) · Opus vs Sonnet, and the small-screen problem

Sonnet 5.5 came out the day before. Melusi tested it against Opus 5.5 on the same brief, stills of the whole Oasis world, both using the `gogo-world-look` skill. He preferred Sonnet for every district and interior, and Opus only for the world overview map, and was "weirdly shocked" by it. Sonnet's maps each had one strong central idea (a fountain plaza, a grid of channels, a camel pen, a gateway to the road) and far more small story details. From now on Sonnet builds, and the lessons are written into the skill.

He also noticed that every still felt like looking through a small window. Two causes: the view was zoomed to DS size (20×12 squares) on a big screen, and each district was only one screen. The fix: a bigger screen sees more of the world rather than a bigger picture, the game fills the window, and every district becomes a big map several screens wide that the camera follows.

**Next.** A new session (Sonnet 5.5) makes the stills again: each district as a full big map, the same spot on phone, laptop and monitor, keeping Opus's overview map. Handoff: `docs/handoffs/2026-09-29-big-districts-and-screen-sizes.md`.

---

## 29 Sep 2026 (later) · A journal, the skill everywhere, and the gaps

Melusi asked for a journal of how he is building the game that he never has to update himself, and for the `gogo-world-look` skill to reach every AI tool he uses. The written journal (this file) gains an entry at the end of each session; a private full record of every chat and change rebuilds itself. The skill is now linked into Devin, Claude Code and Codex, with a Desktop copy for ChatGPT or Claude projects.

He pointed out that a world must be many districts and maps, not one village. The layout is now world (8 countries, each ending with a master scholar), district (neighbourhoods, each ending with a trial) and map (each street or room); the Oasis is planned as six districts and about 36 maps (`docs/WORLD-STRUCTURE.md`).

Five research agents then hunted the gaps (`docs/research/gaps-research-2026-09-29-part2.md`). Most of what the Oasis needs already exists at 16 px. About $23 of VectoRaith and free packs covers interiors, goats, cats and wild animals. Nothing exists for a 16 px mosque interior, so that becomes one small commission. Looms, bread ovens, donkeys, falcons and similar get drawn in-house. For the word book, accurate Quran counts need root-tagged data whose licence must be cleared first, and hadith need a sunnah.com key and a qualified reviewer.

**Next.** Melusi's purchases and emails; stills of the whole Oasis world.

---

## 29 Sep 2026 · From "it doesn't feel like Pokémon" to approved stills

**Where it started.** The rebuilt Oasis looked like a Pokémon town in a screenshot but felt jarring to play. Melusi asked why, and asked for the reasons to be kept for later rather than fixed on the spot.

**What we found.** Six reasons, saved in `docs/FEEL-GAPS.md`: ground, buildings and characters drawn at different pixel sizes; gliding instead of stepping square by square; a camera that drifts; one huge flat open space; a screen full of panels and prompts; and characters who never move. Later he added the worst one: you could walk through buildings. The cause was in the code: every object only blocked a small 40×20 box at its base, and the player glided freely.

**Turning the feeling into numbers.** Instead of guessing, we measured the real games from public reconstructions of their code. Pokémon Emerald: a step takes 16 frames (a quarter of a second), turning on the spot 8, walking into a wall plays a bump and a slow walk on the spot, a door opens in 16 frames, text shows 8, 4 or 1 frames per letter, people pause half a second to two seconds between moves. Towns are 20×20 squares. Platinum: the bedroom has 5 things to look at, downstairs 8, the first town 4 doors and 8 people. The Oasis turned out to be 50×36 squares, bigger than a Pokémon city.

**Research.** Two Perplexity reports and a Gemini report were checked line by line; Perplexity's held up, Gemini's had several wrong numbers and one invented project. Five further research passes covered Arabic in small text boxes (keep every vowel mark, use a clean Arabic font, reveal word by word), learning inside a game world (show the thing, then say the word; an Arabic literacy game called Antura has proven results with children), designing for children (reading speeds by age, short openings, touch targets, privacy law for online saving), atmosphere without music and characters without faces (place sounds and footsteps; speech balloons and posture, as in Islamic children's books), and the character art on disk.

**The key moment.** Melusi described the opening of the Pokémon game he remembers: your bedroom with things to touch, mum downstairs, a tiny town, running taught at the right moment, choosing your first partner, then the lab. That turned a vague feeling into a sequence that could be drawn.

**Stills, not code.** Rather than changing the game again, we made still images of how everything should look, built from his own art at one pixel size. He approved them: "This is exactly what I mean. This is perfect." The characters were hand-drawn pixel by pixel; he chose our own cast over the bought pack and asked for variety, so the cast became 18 people with seven head-covering styles, patterns, five skin tones, children and elders.

**Ideas he added along the way.**
- The same world for everyone, but the Arabic inside each moment adapts to the player's level, from never having seen the letters to reading full sentences.
- Look at anything in the world to learn its word, collected in a Pokédex-style word book, with review cards from the existing spaced-repetition system.
- A trial at the end of each district, like beating a trainer: every taught word, no mistakes, within the time.
- Words that appear in the Quran show the verses, taken word for word from the Quran text in the project.

**Corrections he made.** Players who cannot read Arabic must be served by sound first. The trial must only test words that were actually taught, asked the way they were learned. And the Oasis must be a whole world of districts and maps, not one village.

**What exists now.** 25 stills in `docs/stills/`, the measurements in `docs/FEEL-GAPS.md`, the research in `docs/research/`, the build plan in `docs/REBUILD-PLAN.md`, the world layout in `docs/WORLD-STRUCTURE.md`, and the `gogo-world-look` skill, which now reaches every AI tool he uses.

**Next.** Stills of the whole Oasis world, then building the game from the stills.

---

## Before 29 Sep 2026 · The story so far, from the project history

- **Feb 2026.** The game began as an Arabic learning RPG and grew fast: over a thousand saved changes since, covering the learning engine (spaced repetition, placement, grammar, roots, Quran coverage), battles, quests, crafting, eight worlds and their interiors.
- **20 to 25 Sep 2026.** A playable Oasis direction was set; every screen was mocked up in `docs/mockups/`, the vision agreed in `docs/GAME-VISION.md` (eight worlds, a master scholar in each, no faces, no music), and the plan in `docs/PERFECT-GAME-PLAN.md`.
- **27 Sep 2026.** Saves were made reliable and the game made to run offline. The asset library was filled (the full Quran with audio, Classical Arabic data, the VectoRaith Arabian buildings, the Kenmi packs) and every pack's licence tagged. The Oasis was rebuilt as five districts, which led straight into the 29 Sep work above.
