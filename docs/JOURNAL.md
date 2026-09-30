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

**Opus 6.1 result (same afternoon).** Melusi ran the prompt in Codex and Opus 6.1 finished it: 44 screens in `docs/stills-v2-opus61/` (a world overview, six full district maps from 72×48 to 88×52 squares, each district on phone, laptop and monitor, twelve story moments, six interiors and a 28-person cast sheet, seven of them new). It also saved where every person stands and what each camera sees in `composition.json`, which is exactly the kind of list the review tool needs to match a circle to a thing. Melusi has not given his verdict yet.

**Next.** Melusi's verdict on Opus 6.1 against Fusion, then build the review tool and load every stills folder into it.

---

## 29 Sep 2026 (afternoon) · Fusion draws the bigger Oasis

With SWE-2 ruled out, Melusi tried one more model, Fusion. As he understood it, Fusion uses a Claude model to plan and SWE-2 to do the work. He asked for the exact thing to paste into a new terminal, not a debate about whether to try it. It drew the whole big-district brief in `docs/stills-v2-fusion/`: 32 screens covering the world overview, each of the six districts as a whole map, the same spot on phone, laptop and monitor, three story moments per district (Bilal and the hens, Omar at the crossing, counting crates, Khadija's garden, Hassan at the fountain, how much is the bread, Captain Rashid at the gate, inside the old fort and more) and every person seen from three directions. The next day he said he really liked it and was surprised he could build that.

---

## 29 Sep 2026 (morning) · SWE-2 tried and rejected

The handoff for the bigger districts was written (`docs/handoffs/2026-09-29-big-districts-and-screen-sizes.md`): every district as a big map several screens wide, the same spot on three screen sizes, story moments, Opus's overview style and a viewer that fills the window. Melusi first tried it on SWE-2, Devin's free model. The result is in `docs/stills-v2-swe2/` and his verdict was blunt: "absolute ass, it was so bad". The skill now says never to use SWE-2 for look and feel work.

The same morning he had some old recovery folders on his computer checked for anything useful to the game. Nothing was, so they were deleted.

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

## 28 Sep 2026 · Why it doesn't feel like Pokémon, and hunting for references

Melusi's Devin session crashed mid-answer, so he carried the reply into a new one. The question was why the Oasis looks like a Pokémon town in a screenshot but does not behave like one. The reasons were written down to fix later (`docs/FEEL-GAPS.md`), and the feel numbers were measured from public reconstructions of the Pokémon code rather than from memory.

He then asked for a very detailed Perplexity prompt to find every useful source, including little-known ones, and pushed it wider than the games he had named: design systems, and how games like this are built. Two reports came back, one from Perplexity and one from Gemini; the Perplexity one held up. He also explained what he means by "feel like": not the DS itself, but the game he remembers, and then better. The biggest thing he wanted was guidance through the story. Too often a screen loads with everything on it at once and no sense of where to start; in the Pokémon opening you always know where to go next without being told. That became the sequence of small spaces in the opening.

---

## 27 Sep 2026 · Every asset gathered, the Oasis in five districts

Melusi handed over a research vault and asked for everything downloadable to be downloaded before building. He reminded the session that the game teaches Classical Arabic and fusha, so the Palestinian dialect dictionary was removed on purpose. He cleared space on his computer, bought the full VectoRaith Arabian buildings pack and the Kenmi updates, and the library filled up: the full Quran text with two reciters' audio for every verse, word-by-word audio, Classical Arabic voice and text data, and about 1,600 sounds. Every pack's licence and tile size is tagged. Saves were made reliable and portable, and the game now runs offline.

The Oasis was then rebuilt as five lived-in districts. His reaction: "there are aspects of this I love but it still doesn't feel complete". It was far better than before, but it lacked the feeling of Pokémon Diamond, Pearl, Platinum and HeartGold. He asked for the reasons to be kept for later rather than fixed on the spot, which started the 28 Sep work.

---

## 25 Sep 2026 · Mockups of every screen, and the vision agreed

Melusi said the game was "still so broken" after his latest changes but "way better than before", and asked what it would take to make it perfect. He added that the Arabic labels on trees and houses were hard to read, with no structure. The most important thing he wanted was for the game to find each player's level of Arabic at the start, even though it is meant for beginners. Every screen was drawn as a mockup (`docs/mockups/`) and he said: "This is actually perfect. This is exactly what I meant." The vision was written into `docs/GAME-VISION.md` (eight worlds, a master scholar in each, no faces, no music) and the plan into `docs/PERFECT-GAME-PLAN.md`, with a scope page of every asset pack (`docs/scope/`).

---

## 18 to 20 Sep 2026 · "Why can I never fix the visual layer?"

In Codex, Melusi asked for an honest answer to why the game's look never came right after so many rebuilds. He asked to see possible screens before anything was built, "the more the merrier", and then whether the whole game, with all its learning code, could be rebuilt that way. A world sandbox followed, then a playable Oasis direction that kept every bit of learning and saved progress.

---

## 5 Sep 2026 · A full audit for other AIs

Perplexity could not open the repository, so Codex wrote a read-only audit of the whole codebase for other AI assistants, with no secrets in it, saved to his Desktop.

---

## 11 to 13 Aug 2026 · Many worlds, not one desert

Melusi corrected a big misunderstanding: Gogo Arabic is not one continuous desert. The world map has different worlds, each built from its own tiles and textures. That went into the handoff for Devin along with every known visual problem. The farmland (with its falaj water channels), Mountain Village, Coastal Port, Bedouin Camp and Ancient Library were then rebuilt one by one. He also tested Devin building a version of the game from scratch, making every decision itself, in a separate repository (`arabic-game-clean-room`).

---

## 30 Jun to 3 Jul 2026 · The first visual close-out, then a full world rebuild

The Oasis Village became a proper map with edges and solid objects the player and villagers bump into. A long list of visual faults was fixed: props from one zone leaking into another, Arabic drawn backwards, buildings at four times their size, a pond that did not close, teal rocks and a stray ladder. The visual layer was recorded as closed on 2 July. The next day a full world rebuild started: a design bible, written layouts for all eight zones and how they connect, and new builds of the Oasis Village, the desert marketplace and the royal palace. The opening cinematic, which had stopped working for new players, was fixed.

---

## 15 to 29 May 2026 · A deep check of the whole game

A review of the entire codebase found serious bugs and they were fixed in waves. Among them: grammar quiz answers always marked wrong, quizzes moving on after a wrong answer, saves that lost data, an inverted defence formula in battles, and rewards that could be claimed twice. Then came the groundwork for real players: anonymous analytics with opt-out and Arabic text kept private, error screens that recover, a performance overlay, phone touch controls with a joystick, and iPhone screen fitting.

---

## 5 Apr to 18 Apr 2026 · The growth engine

About ninety features were added over two weeks. On the learning side: the three-letter root system, the core 100 most common words with proper teaching, alphabet mastery, vowel marks that fade as the player improves, teaching before each zone, grammar tied to places, and a progress dashboard. On the world side: NPC daily schedules and relationships, quest chains with branches and failure, companion dialogue, factions, weather and time of day, zone bosses, Islamic calendar events (Ramadan, both Eids, the Islamic New Year, Arabic Language Day), and a 200-fact cultural trivia set. A world-layer rebuild on 17 and 18 April made every NPC faceless by rule.

---

## 16 to 24 Mar 2026 · Six milestones in nine days

World and Content, Visual Overhaul, Content Depth, Onboarding and the First Five Minutes, Deep Systems and Content Engine, and Learning Systems all shipped, and Systems Polish and Immersion was well under way. By the end the game worked offline as an installable app, had keyboard and screen reader support, a dyslexia-friendly font, CEFR progress reports, and spaced repetition for grammar as well as words.

---

## 7 Feb to 18 Feb 2026 · The beginning

Gogo Arabic started on 7 February as an Arabic learning RPG, and over 300 changes landed that month. In the first two weeks it went through milestones for a full UX overhaul, infrastructure, "Game Soul and Polish", "The Real Game", combat and RPG systems, then crafting and advanced combat. Vowel marks (harakat) could be switched on everywhere from the second day. Over 1,200 changes have been saved since.
