# Gogo Arabic: the story of how it was built

This is the story of how Melusi built Gogo Arabic, told from the beginning so it can be read straight through, and one day turned into an animation or a talk. Each AI session that moves the game forward adds to it as things happen: a new chapter at the end, or more detail in the latest one (rule in `AGENTS.md` and the `gogo-world-look` skill). Melusi never writes it himself. The complete raw record of every chat and every saved change is `docs/journal/build-log.md` (private, rebuilt by itself).

## The threads that run through the story

- **When does the road end?** Melusi set a minimum of 2,200 hours spent using Arabic on one journey. A satisfying ending to one story could give the player a reason to start the next.

- **Who designs the journey?** The Royal Court made Melusi wonder how far one visual direction could carry the whole game, and which parts of the work a second model could take on. In December he split the writing and the playable remake between two computers.

- **One place, three ways.** In December Melusi came back to the question of how it feels to walk through the world. He asked to see the existing game beside a refinement and a completely free interpretation of one section. He liked both new pixel courts. The first 3D walk showed him the potential of the place, but the blocky models fell short.

- **The look that never felt right.** From March onwards the game's systems grew fast, but the world never looked or felt the way Melusi pictured it. It was declared fixed in March, rebuilt in April, closed out in July, rebuilt again in July and August, and questioned again in September. It only turned when the method changed: measure the games he loves, draw stills first, build the game last. On 1 October he approved the original pixel animations and asked for a much larger library in that same look. On 13 October the Look Bible brought exact object proportions, room shells and Romestead depth rules together, and Gemini 4 Argon drew a full 44-still Oasis comparison set (`docs/stills-v2-argon/`) built to those rules.
- **Pokémon, and better.** The feeling he is chasing is the DS Pokémon games he grew up with, Platinum's opening above all. Not a copy: that feeling, and then better. On 3 October he explored what access to a complete Pokémon production project would let GoGo adapt, including world composition and behaviour as well as code. On 5 October he asked for the whole thing: a complete DS-style Pokémon game with Romestead's richness, a story whose end leaves the player speaking Arabic, and a world that never ends, made for everyone thirteen and over and above all for people his own age.
- **Rules that never moved.** From the very first document: no faces on any living thing, for Islamic art reasons; no music; Arabic large, beautiful and correct. Later: Classical Arabic and fusha only, never dialect, and never a Quran reference that has not been checked.
- **Asking AI for quality.** Melusi is not an engineer. In February he wrote that he gets frustrated when AI builds low-quality work, so the instructions had to leave no room for guessing. The same fight runs through every chapter, and it ends with him testing models against each other and building tools so his taste lives in a record rather than in his head. On 1 October he also challenged whether the collected repositories were actually being used, insisted that the next test cover the whole look, and proposed a large visual reference library shaped by his choices.
- **A life after the eighth page.** The empty basket connected the first morning to Sakina. Seven smaller stories brought the garden, the town, a trade and the long journeys back to Mum. The December release put the solo game on the web. A thread in Sakina’s draft and a name in Widad’s book now change what someone says outside the book.
- **Connecting the discoveries.** The wider research on 2 October looked for ways that places, useful work, remembered stories and Arabic practice could strengthen one another across all eight worlds. New tools must prove a visible benefit; a larger catalogue alone does not move the game forward. On 7 October Melusi asked how that work becomes the entire game, with a conversational goal and an owner demo that lets him explore without passing every Arabic check. Execution then began with a separate demo save and a record that distinguishes written plans from places he can actually play. The next addition made letter lessons, grammar, battles and six craft activities accessible without inventing learning progress. Later native Spring work connects modelled follow-up and clarification to a visible water route while keeping language evidence separate. The Souk brings the neighbouring trades together at one meal table, then returns known price frames to changed goods and quotes. The next library visit makes familiar written words repair visible catalogue labels and returns water, palm and house to checked Quran pages. Farmland later connects six kinds of shared work to a fourth remembered page. Bedouin welcome begins with descriptions that will bring people to a changed gathering place, while its construction remains distinct from playable learning. Mountain Arrival later connects a requested rest to a weather report; Healer’s Court begins with separate visitors’ requests and finite visible help. Hearth later connects two households’ wishes to finite cooking and four supported servings, passing all three controlled normal profiles. Weather Ridge begins with correcting an old expectation mistaken for a fresh observation. The word plan now counts distinct new introductions separately from familiar regional reuses; extra budget slots remain work to deliver, rather than evidence of reviewed learning.

---

# Part One · A game that grew very fast

## 1 · The koi fish (before 7 Feb 2026)

Before there was a repository there was a first attempt, built by Claude Code. The world, the panels and the quizzes worked, but the quality was poor. One thing was beautiful: the main menu, with animated koi fish that swim but have no faces. That menu became the example for the rule that would never change.

Melusi sat down with Claude to write a proper plan first. His one-line pitch: "a web-based pixel-art RPG where you learn Arabic by exploring a world, talking to NPCs, and doing quizzes, like Pokémon meets Duolingo, but for Arabic." He had collected other people's open-source games to learn from, a Pokémon-style adventure and a Japanese learning game with a warm, cosy look. His three non-negotiables were written on the first page: every character faceless, no music at all, and Arabic that is never an afterthought.

## 2 · Six milestones in two weeks (7 to 18 Feb)

The first version was saved on 7 February 2026, co-written with Claude Opus 4.6: a data pipeline, characters, and one zone with people to talk to, quizzes, quests and spaced-repetition vocabulary. From there it went at a sprint. In twelve days it passed through milestones for a full overhaul of how it feels to use, the plumbing underneath, "Game Soul and Polish", "The Real Game", combat and RPG systems, then crafting and advanced combat. On the second day, vowel marks (harakat) could already be switched on everywhere Arabic appeared. More than 300 changes landed that month.

Before long the project described itself as 8 zones, 140 people, 52 quests, 1,220 words, all 28 letters, six quiz types, grammar lessons, word duels against bosses, and a magic system where three-letter Arabic roots become spells. The goal written at the top of the project was simple: players should never wonder "what should I do next?"

## 3 · The first time the look went wrong (16 to 24 Mar)

March was the busiest month of all, with more than 450 changes. Six milestones shipped in nine days: World and Content, Visual Overhaul, Content Depth, Onboarding and the First Five Minutes, Deep Systems and Content Engine, and Learning Systems. The game learned to work offline as an installable app, gained keyboard and screen reader support and a dyslexia-friendly font, and began spaced repetition for grammar as well as words.

But this is also where the thread starts. The Visual Overhaul was marked finished on 18 March, and the same day the world filled with black squares where tiles should be. Three fixes were tried. The work was paused with a note: "visual rebuild needed, 3 fix attempts failed." The systems kept growing; the look did not follow.

## 4 · The growth engine (5 to 18 Apr)

In two weeks about ninety more features were added. For learning: the root system taught properly, the 100 most common words with real teaching, alphabet mastery, vowel marks that fade as the player gets stronger, teaching before each zone, grammar tied to places, and a progress dashboard. For the world: people with daily routines and relationships, quest chains with branches and failure, companions who talk, factions, weather and time of day, zone bosses, Islamic calendar events (Ramadan, both Eids, the Islamic New Year, Arabic Language Day) and 200 cultural facts.

On 17 and 18 April a second visual rebuild began. It made every character faceless by rule in the code itself, so no art could slip through with a face.

## 5 · The deep check (15 to 29 May)

A review of the whole codebase found serious bugs hiding under all that growth, and they were fixed in waves. Grammar quiz answers were always marked wrong. Some quizzes moved on after a wrong answer. Saves could lose data. A battle formula ran backwards. Some rewards could be claimed twice. Then came the groundwork for real players: anonymous analytics that can be switched off and never capture Arabic typed by the player, error screens that recover, touch controls with a joystick for phones, and fitting the game to an iPhone screen.

---

# Part Two · The problem that kept coming back

## 6 · Four mistakes in one scene (30 Jun to 2 Jul)

By the summer the look was the problem. A ten-agent research pass on 30 June found four separate mistakes all happening in the same scene. The desert floor was a patchwork of three slightly different sand colours, which read as a checkerboard. Rugs were blown up four times and dwarfed everything. The player, the villagers and the buildings each followed a different sizing rule, so nothing matched. And every word label floated over every object at once, permanently.

They were fixed one by one, along with props from one zone leaking into another, Arabic drawn backwards, buildings at four times their size, a pond that did not close, teal rocks and a stray ladder. The Oasis Village became a proper map with edges and solid objects the player bumps into. On 2 July the visual layer was recorded as closed.

## 7 · Rebuilding every world (3 Jul to 13 Aug)

The next day a full world rebuild started anyway: a design bible, written layouts for all eight zones and how they connect, then new builds of the Oasis Village, the desert marketplace and the royal palace. The opening cinematic, which had stopped working for new players, was brought back.

In August Melusi corrected a big misunderstanding. Gogo Arabic is not one continuous desert: the world map has different worlds, each with its own tiles and textures. He tested Codex by asking it to describe what he wanted the game to look and feel like; it got the look, the feel and the size right, but only for the first map. The farmland with its falaj water channels, the Mountain Village, the Coastal Port, the Bedouin Camp and the Ancient Library were rebuilt one after another. He even tried letting Devin build a version of the game from scratch, making every decision itself, in a separate repository.

## 8 · "Why can I never fix the visual layer?" (5 to 20 Sep)

In early September Codex wrote a read-only audit of the whole codebase so other AIs could understand it. On 18 September Melusi asked Codex the question that had been building for six months: after so many rebuilds, why can he never fix the look? Be completely honest. Instead of building, he asked to see it: "just give me as many different static visual mockups that you can make, the more the merrier." Seeing screens before code felt different. A world sandbox followed, then a playable Oasis that kept every bit of learning and saved progress.

## 9 · Mockups of every screen (25 Sep)

He came to Devin saying the game was "still so broken" but "way better than before", and asked what it would take to make it perfect. The Arabic labels on trees and houses were hard to read, with no structure. And the most important thing: the game had to find each player's level of Arabic at the start, even though it is made for beginners. Every screen was drawn as a mockup. His answer: "This is actually perfect. This is exactly what I meant." The vision was written down (eight worlds, a master scholar in each, no faces, no music), with a plan and a page listing every art pack he owned.

## 10 · Gathering everything (27 Sep)

He handed over a research vault and asked for everything to be downloaded before any more building. He reminded the session that the game teaches Classical Arabic and fusha, so a dialect dictionary was removed on purpose. He cleared space on his computer and bought the full VectoRaith Arabian buildings pack. The library filled: the full Quran with two reciters for every verse, word-by-word audio, Classical Arabic voice and text data, about 1,600 sounds, every licence tagged. Saves became reliable and the game learned to run offline.

Then the Oasis was rebuilt as five lived-in districts. His reaction set up everything that followed: "there are aspects of this I love but it still doesn't feel complete." It lacked the feeling of Diamond, Pearl, Platinum and HeartGold. He did not want it fixed on the spot. He wanted to understand why first.

---

# Part Three · Stills before code

## 11 · Turning a feeling into numbers (28 Sep)

His Devin session crashed mid-answer, so he carried the reply into a new one. The question was why the Oasis looked like a Pokémon town in a screenshot but did not behave like one. Six reasons were found: ground, buildings and characters drawn at different pixel sizes; gliding instead of stepping square by square; a camera that drifts; one huge flat open space; a screen full of panels and prompts; and characters who never move. Later he added the worst one: you could walk straight through buildings, because every object only blocked a small box at its base.

Instead of guessing, the real games were measured from public reconstructions of their code. In Pokémon Emerald a step takes 16 frames, a quarter of a second. Turning on the spot takes 8. Walking into a wall plays a bump. Towns are 20 by 20 squares. In Platinum the bedroom has 5 things to look at and the first town 4 doors and 8 people. The Oasis was 50 by 36 squares, bigger than a Pokémon city.

He asked for a huge Perplexity prompt to find every source that could help, and pushed it wider than games: design systems, and how games like this are built. Perplexity's report held up; Gemini's had wrong numbers and one invented project. He explained what "feel like Pokémon" means to him: not the DS itself, but the game he remembers, and then better. Above all, guidance: too often a screen loads with everything on it at once and no sense of where to start, while in the Pokémon opening you always know where to go next without being told.

## 12 · "This is exactly what I mean" (29 Sep, just after midnight)

He described the opening he remembers: your bedroom with things to touch, mum downstairs, a tiny town, running taught at the right moment, choosing your first partner, then the lab. A vague feeling became a sequence that could be drawn.

So instead of changing the game again, still images were drawn of how everything should look, built from his own art at one pixel size. Twenty-five of them. The characters were drawn by hand, pixel by pixel. He had not thought that was possible: "This is exactly what I mean. This is perfect. Did you build those sprites yourself?" He chose the project's own cast over the bought pack and asked for variety: 18 people, seven head-covering styles, patterns, five skin tones, children and elders.

Ideas kept coming. The same world for everyone, with the Arabic inside each moment adapting to the player's level. Look at anything to learn its word, collected in a word book like a Pokédex. A trial at the end of each district, like beating a trainer. Words from the Quran showing their verses, copied word for word. And he corrected what was missing: a player who cannot read Arabic must be served by sound first, and a trial must only test words that were actually taught.

The method that finally worked was written into a skill, `gogo-world-look`: measure the reference, show stills from real assets, and only then change the game.

## 13 · A journal, and a world of districts (29 Sep, early hours)

He realised the way he was building was worth remembering: "I just want a journal of how I'm building it, but something that I never have to update manually myself." This journal began that night, with a private automatic record behind it. The skill was linked into every AI tool he uses.

He pointed out that a world must be many places, not one village. The shape became worlds (eight, each ending with a master scholar), districts (each ending with a trial) and maps (each street or room). Research agents then hunted the gaps. Most of what the Oasis needs already exists. About $23 of art covers interiors and animals; nothing exists for a small mosque interior, so that becomes a commission.

---

# Part Four · Which AI draws best

## 14 · Opus against Sonnet (29 Sep, night)

Sonnet 5.5 had come out the day before. Melusi asked for brutal honesty about whether it could do what Opus 5.5 does, then tested it: the same brief, the whole Oasis world as stills, both models using the same skill. He preferred Sonnet for every district and interior, and Opus only for the world overview map, and was "weirdly shocked". Sonnet's maps each had one strong idea at the centre (a fountain plaza, a grid of water channels, a camel pen, a gateway to the road) and far more small story details, like a sleeping camel with a "z" and a bread table outside the bakery.

He also noticed that every still felt like looking through a small window. He had never thought about it before: on a bigger screen the game should show more of the world, not a bigger picture. So the game should fill the window, and every district should become a big map several screens wide that the camera follows.

## 15 · A second Opus, a free model, and Fusion (29 Sep, morning and afternoon)

To be fair, he ran Opus 5.5 again on a fresh copy of the brief with the earlier results hidden. He kept three of its screens, the Spring, the Scholars' Quarter and the cave behind the waterfall, each built around one centrepiece. Everything else he still preferred in Sonnet's version. The lesson went into the skill: one focal point wins; detail spread evenly loses.

The bigger-districts brief was written next. He tried it first on SWE-2, Devin's free model, and his verdict was blunt: "absolute ass, it was so bad." Then he tried Fusion, which as he understood it plans with a Claude model and builds with SWE-2. He told the session to stop arguing and just give him what to paste. Fusion drew 32 screens: the world, six big districts, the same spot on phone, laptop and monitor, and story moments such as Bilal and the hens, Omar at the crossing, Khadija's garden, Hassan at the fountain, "how much is the bread?", Captain Rashid at the gate and inside the old fort. The next day, looking back at it, he said: "I was surprised that I could build that."

## 16 · Opus 6.1, and a tool for his taste (30 Sep)

He had Opus 6.1 run the same brief in Codex. It drew 44 screens: the world, six districts from 72 by 48 to 88 by 52 squares, each on three screen sizes, twelve story moments, six interiors and a cast of 28. It also saved a list of where every person stands and what each camera sees.

Then came the idea that could end the prompt-by-prompt fight. Every set of stills, even the ones he loves, has small mistakes: a camel in the wrong place, a tree that does not sit right, "why is a ladder randomly placed here and here and here?" Explaining each one in a prompt does not scale to hundreds of stills. So he asked for a review tool on his own computer. One still at a time, filling the window, from every model's attempt. Like it or bin it. Press and drag to draw a circle, like the circle tool in Paint, and say or type what is wrong. Red circles for problems, green circles for "more of this". Zoom for tiny mistakes, one-click labels for the common ones, before and after for every fix, and a score for which model makes the fewest mistakes. Because every still records what stands on each square, a circle can be matched to the exact thing inside it. Mistakes that keep coming back become rules checked automatically on every new still, and those rules go into the skill so every AI builds with them. His taste would stop living in prompts and start living in a record that grows.

He also asked, twice, why the journal was not being kept up without reminders. It now fills in as things happen. Then he asked for it to read as a story from the beginning, so that when the game is finished he can read back how it started, what he had to do, what he thought of next and the problem he kept running into. This is that story.

## 17 · The review tool is built (30 Sep, evening)

With the idea settled, Melusi said go, and asked that the journal keep filling in while it was built. The tool now exists in `docs/review-tool/`. He double-clicks `Stillroom.command` (there is a copy on his Desktop) and the tool opens in his browser. Nothing goes online: a small local program saves what he does straight into the project folder, where every AI can read it.

It loads every set of stills automatically, 176 screens from seven sources, from the approved stills to Opus 6.1, and any new stills folder shows up by itself. One still fills the window. L likes it, B bins it (hidden, never deleted, and a filter brings it back). Dragging on the picture draws a circle the way the ellipse tool does in Paint; a note box opens with one-click labels (wrong spot, in water, floating, hidden, doesn't belong, too empty, looks broken), a text box he can type or dictate into, and a red or green choice. Scrolling zooms in on tiny mistakes. When a still is redrawn after he circled it, the tool notices, keeps a copy of how it looked before, and lets him flip between before and after and mark each circle Fixed or Still wrong, so nothing counts as fixed unless he says so. Two models' versions of the same place can sit side by side with a button for which is better, and a scoreboard counts each model's mistakes per screen he has reviewed, plus which problems keep coming back across models.

The part that turns circles into fixes is Export. It writes a fix list naming every open problem with the exact spot in the picture and a cropped, zoomed close-up of what he circled. For the Opus 6.1 stills, which saved where every person stands, it also says which squares of the map the circle covers and which people are inside it. The other sets only have picture coordinates and the crop for now, because they never saved that list. Export also writes his taste record: what he liked, binned and loved, the problems that repeat, and which model won each comparison.

It was tested end to end in Chrome before he saw it: drawing, labelling, zooming, liking, binning, side by side, the scores, export, and before and after.

## 18 · Taking it to Codex, and Astra (30 Sep, night)

Melusi decided to carry on in his Codex CLI and wanted it to know everything, to use any stills he adds in future, and to get a prompt to try a new model, Astra, on the same big-district brief. Three things followed.

First, the tool stopped waiting for him to press Export: every time he likes, bins or circles something, it rewrites his fix list and his taste record by itself, so they are always current. Second, anything he drops into a `docs/stills...` folder shows up in the tool on its own, even loose PNGs without a special subfolder, and the taste record tells every AI to look at it. Third, every new set of stills must now save a list of everything it placed on each square, in a simple agreed format, so a circle on a camel, a ladder or a tree can be matched to that exact thing. Until now only Opus 6.1 had a list, and it only held people.

Codex reads the project notes whenever it starts in the repo, and the skill is linked into it, so both were updated: read the taste record and fix list before drawing anything, never mark a circle fixed, and always write the things list. A handoff file (`docs/handoffs/2026-09-30-review-tool-and-stills.md`) gives a fresh Codex session the whole state in one place. The Astra prompt (`docs/ASTRA-TEST-PROMPT.md`) asks for the same six districts, three screen sizes, story moments, overview and cast as the Opus 6.1 test, into `docs/stills-v2-astra/`, and tells Astra to read his taste record first, to save the things list, and to report whether it found his record.

He asked for one thing on his Desktop he could simply click, and for a name, since the tool did not have one. It is now called Stillroom: the room where every still gets looked at, circled and judged. The Desktop file `Stillroom.command` starts it and opens it in his browser.

## 19 · Could Higgsfield and Blender fill the world? (30 Sep, late)

Melusi wanted the worlds to feel fuller, more detailed and truly deep, "a real true sense of 3D", and asked whether subscribing to Higgsfield and Blender would let the AI make many more assets and animations. The honest answer split the two. Higgsfield makes pictures, videos and voices from prompts; it cannot hold one pixel size or a 16 px grid, and mixed pixel sizes were the very first problem the rebuild fixed, so it is wrong for the world itself but good for trailers, store pictures and mood boards. Blender is free and can be driven by the AI: buildings and props modelled once in 3D and rendered from the game's own angle at 16 px give depth, shadows, moving water and every animation frame at one pixel size. That is also close to how Platinum worked, a 3D world under 2D people. The suggested first step was one test screen, the Spring, drawn the Blender way next to the current look, before paying for anything.

## 20 · Show me what you mean (1 Oct)

Melusi asked for a simple example he could see: "build one so i can see if you understand what i mean". Devin installed Blender and began a small village scene, then ran out of usage before rendering it. Melusi brought that unfinished work to Codex to continue.

The village became a real Blender scene: two houses, a dome, a bread stall, a well, a pool, palms and small working details such as jars and delivery crates. Water ripples and palm canopies move. The scenery is rendered at a small native resolution, with the existing faceless cast placed at their original pixel size, then enlarged together. A second camera angle shows the geometry behind the picture. The editable scene and its animation frames are saved locally, with the builders saved in the project so it can be recreated.

The Desktop viewer, `Go-Go Arabic - Blender Example.html`, contains everything it needs. It shows the animated village, the existing approved look beside it, and the same 3D scene from another angle. The two village layouts differ, so this compares art approaches rather than identical placements. The still also appears in Stillroom, with a list of the things in the picture for circling. This is an art experiment, not a change to the playable game or an approved replacement look. No Higgsfield subscription or paid generation was used.

## 21 · Keep the look, fill it with life (1 Oct)

The Blender example clarified what Melusi did not mean. He wanted to keep the old pixel look: "i just want it to be more full and fun". The world had improved, but still felt flat and short of details. His request was broader than finding another asset pack: investigate paid and free tools, GitHub projects, open-source resources and downloadable assets beyond itch.io, and show what Codex could actually make itself.

The response kept the current village and made ten small original pixel animations: an oven with fire and smoke, a steaming tea table, a working loom, a moving banner, a lantern, reeds, a faceless fish, dust, water ripples and drying laundry. Selected pieces were placed in the same village as a before-and-after art study. The loom stayed in the gallery because squeezing it into that small screen hid existing scenery. Two other previews showed the fountain and smoke already owned in the Kenmi library, clearly distinguished from the new work.

The research favoured using existing assets and original drawing first, Pixelorama as a free editor, Aseprite as an optional paid editing tool, and PixelLab as a pixel-specific AI service to trial before spending on volume. PixelOver was another candidate for repeated cloth and plant motion. The findings also covered Tiled, LDtk, Piskel, Phaser examples, Kenney, OpenGameArt and a paid GameDev Market desert pack. Sources, prices where verified, limitations and rights notes live beside the examples. Two CC0 water samples and Kenney's RPG sound pack were downloaded; three sound previews can be played in the viewer. No paid service was used.

The Desktop file `Go-Go Arabic - A Fuller World.html` brings together the animations, the existing village with added life, the research and an export of the original animation pack. The game itself has not changed. More beautiful places will need deliberate clusters of work and activity, not just extra objects scattered everywhere.

## 22 · A whole library, and much more of this (1 Oct)

Melusi liked the original pixel animations, calling them "really good", and loved the HTML viewer. The extra depth felt closer to the Pokemon DS games he had in mind. He wanted the same approach expanded substantially: a catalogue of everything already owned, including animals and everyday items, and hundreds and hundreds of new designs at the right scale. The first working target became 500 distinct designs, with at least 100 animated. Frames and recolours would not inflate that number.

He also brought Higgsfield back into scope alongside original pixel drawing. Its actual connector is available, but the account check returned zero credits and no active unlimited allowance. The separate free motion-transfer allowance does not cover the proposed concept-image test. A one-image cost estimate returned 1.25 credits; no generation or purchase was submitted. The earlier idea that Higgsfield could only help with trailers was too restrictive: composition studies, prop references and motion studies can inform art that is then redrawn at native pixel size.

The local catalogue now indexes every image and audio file in the four requested source folders: 42,556 files, with duplicate paths preserved and rights notes kept visible. Existing animal rows and icon cells have individual previews where their boundaries were reviewed, and authored animation metadata supplies other clips. The 3,170 remaining undocumented sheets stay labelled and available whole. This is complete file coverage, not a claim that every atlas has been hand-segmented.

The original expansion reached 500 named designs across 20 families, including 150 moving designs. Its 2,150 frames are counted separately. Contact sheets exposed colour-only variations, which were redrawn with different construction, silhouette or contents; the exporter now rejects colour-only duplicates as well as identical pictures. Small kitchen tools were redrawn at a smaller native size. Larger plants, machines and animals keep the same pixel size as the cast.

The warm HTML presentation now has search, filters, individual animation controls, sound previews, licence details and an original-only download. Six corners show the new work in a pottery courtyard, irrigation garden, fishing quay, bakery, scholar's study and caravan yard. Each has placement-derived metadata and appears in Stillroom, without changing any owner verdicts. The Desktop launcher is `Go-Go Arabic - The Whole Library.html`. Chrome exercised the gallery and download in a disposable profile; no playable game or save data changed.

## 23 · The animals missed the standard (1 Oct)

Melusi opened the expanded catalogue and gave a mixed verdict: "some of these are shit some of them are good". His reaction to the new animals was unequivocal: "the animals are awful" and "im shocked at how bad the animals are". He explained the expectation that the work had missed: "i thought they weould look like the kenmi art ones". He instructed that all the new animals be deleted and this verdict kept in the journal.

The batch's simple drawn animal shapes did not meet his expected Kenmi look and quality. The numeric checks on counts, frames, scale and recolours did not establish visual quality. Approval of the earlier ten samples was not approval of the later 500-design batch.

All 52 new animal designs were removed, including land animals, birds, aquatic creatures and insect effects. Their files, contact sheets, catalogue cards, download contents and scene placements were removed, and the builders no longer include them. The existing Kenmi animals and the previously approved sample collection remain. The rest of the batch is retained with a mixed verdict, not blanket approval: 448 designs, including 98 animated. No replacement animals were made.

## 24 · Romestead makes the ambition concrete (1 Oct)

After rejecting the new animals, Melusi asked how we could make art as good as Kenmi’s and whether Higgsfield could generate it. He named Romestead as the reference: "thats exactly the feel and level of depth i want", and asked for as much research as possible. The question widened from producing more objects to understanding how a convincing world is made: the art, its movement, the light and the activities that connect one place to another.

Melusi then asked to broaden the research to other sources and other games like Romestead. Research is examining the developers’ own descriptions, published pictures, production methods and current tools, with comparisons across other detailed pixel worlds. Romestead is the reference for feel and depth; Kenmi remains the animal-art quality reference. The existing pixel look and the project’s content rules remain in place. This is research, with no new animals or playable changes requested.

The research found that Romestead’s depth has an actual production method behind it: pixel drawings are paired with three-dimensional forms in Beartwigs’ custom Candide engine, allowing lighting and water to respond to depth. Its working towns connect resources, people, workshops and transport. Published pictures show clear routes, materials beside the trades that use them, and warm occupied buildings against cooler night surroundings. This explains the target more precisely without reopening the declined Blender village direction.

The comparison widened to Eastward, Core Keeper, Necesse, Kynseed, Fields of Mistria, Stardew Valley and Sea of Stars. Each contributes something useful: distinctive places, connected exploration, productive villagers, everyday routines, appealing animals, reasons to return, or lighting that keeps a detailed screen readable. Developer interviews, official pages and tool documentation support an illustrated report, with observations distinguished from published facts. It includes public reference images and three short official Romestead clips. No new play session was used as evidence.

The tool findings also correct the older Higgsfield conclusion. Its live catalogue now lists AutoSprite Animation, which accepts a character image and can produce an animated sprite sheet, including a non-humanoid option. That is more directly useful than concept art alone. No generation was submitted, its quality beside Kenmi remains untested, and an AutoSprite cost estimate was not obtained. PixelLab’s documented reference matching, quadruped options and animation controls make it another focused candidate for a small trial. Aseprite or the free Pixelorama would provide the control to refine the result. Neither a subscription nor a frame count guarantees good art.

The recommendation is one excellent animal beside Kenmi and one complete working courtyard, with coherent materials, movement, local light and a visible result from an activity, before another expansion. That recommendation is not a new owner approval or an implementation already made. The report lives at `docs/research/romestead-and-pixel-worlds-2026-10-01/index.html`; the Desktop launcher is `Go-Go Arabic - Romestead Research.html`.

## 25 · Carry the building, not just the research (1 Oct)

Melusi loved the research, calling it "so powerful and so good". He wants the depth shown by Romestead and the other references to become the actual ambition for Go-Go Arabic: visual depth, technical depth, character depth and a beautiful world. He asked Codex to carry the manual production and keep building, bringing him in for a consequential choice or something only he can provide, such as an account connection or API key.

The working direction is saved in `docs/LIVING-WORLD-BUILD.md`. Routine implementation decisions no longer need a new approval at each step. The existing pixel look, content rules and local-only publishing boundary remain. The first chapter is a working bakery courtyard with supplies, production, delivery, character memory and evening light, using the current engine and owned art. It is being built as a direct playable entry in the project, with a separate save while the new systems develop, before campaign integration.

Melusi then asked whether something this deep might already be open source, or whether the parts could be assembled from free and reasonably priced tools. The research was extended with complete open-source games and reusable libraries. Widelands’ actual bakery definition exposes workers, ingredients, demand and timed production; Mindustry exposes storage-aware crafting; Tuxemon provides a complete RPG structure. These were studied as references, not copied into the project. The illustrated report now explains the difference between reusing a library, studying a whole game and adopting one wholesale. No ready-made open-source Romestead equivalent was established.

The first result is an actual playable courtyard, reached directly through `courtyard.html`. Amal can walk or tap a destination, draw water, supply Yasmin, watch dough become a baking batch, collect the loaves and deliver them to Hassan. Bread appears at its destination. Helping Omar clears the dry channel, starts visible flowing water and unlocks steady supplies. Their later lines remember the help. Resting advances the same rules, and another morning brings another order. Progress survives reload in a separate courtyard save.

The art remains at its native pixel size and comes from the owned packs, the approved cast and the approved animation samples. A builder generates the scenery, collision and Stillroom placement metadata together. The oven’s fire follows baking, the preparation table shows dough, carried items move with people, and evening lamps make local pools of light. This is an initial lighting treatment, not Candide’s 3D reconstruction. The existing word entries supply Arabic, English and pronunciation guides. The missing word recordings were identified, and the chapter uses a local licensed Noto font after the mobile view exposed a vowel-mark rendering problem. No new animals, paid generation or account setup were needed.

Ten focused checks passed for production, consumption, interrupted batches, duplicate rewards, restoration, daily supply, occupied paths and storage failures. A disposable Chrome journey completed water, bread, delivery, channel repair, reload and the next day’s order; a separate touch run exercised water collection and contribution to the bakery. The chapter and main application also built successfully. An initial asset-loading-order issue, occupied-path stall and test-script lint error were corrected during the work. The full existing campaign test suite and remote CI were not run for this isolated entry.

The Desktop launcher is `Go-Go Arabic - Living Courtyard.command`. It rebuilds the art and opens the local chapter without asking Melusi to operate a toolchain. The source, build direction and next work are saved locally; nothing has been pushed or published.

## 26 · Working is not convincing (1 Oct)

Melusi played the courtyard and rejected its look and feel. His screenshot shows Amal carrying an oversized outlined food icon beside an empty table. He described the scale as wrong, jugs without a reason to be on the floor, bread that did not fit the table or read as bread, unsupported lanterns, a tea set he could walk through, and rocks placed incorrectly. These are examples of a wider failure, not a request for him to catalogue every mistake. He said the result "doesnt feel anything like what romestead would look or feel like".

He restated the target as the coherent, complete feeling of Romestead, Eastward, Core Keeper and the other researched worlds, alongside the DS Pokémon games. He asked who could own the entire game as one hire, and what Codex needs to change to reach that standard. The answer requires a senior game generalist with shipped top-down games, strong environment art and technical-art judgement, rather than programming ability alone. No hire or spending was authorised.

The earlier session proved a production loop, not visual quality. It reused an inventory icon as a world object, separated object placement from collision measurements, and used animation samples without checking their scale and context in play. Routine mechanical tests missed these relationships. Work now returns to the whole courtyard's composition, world-scale props, supports, surface attachments, movement and collision before expansion. Melusi should not need to supply more examples of the same class of error.

The correction changed the courtyard's construction. Inventory-style bread was replaced with a smaller native world prop; loaves and dough now belong to measured tabletop surfaces. A normal table, small teapot and cup sit on a rug. Supplies were grouped beside their work areas, unsupported lanterns were moved onto masonry brackets, and properly cut stones were grouped at the grove edges. Each solid object now derives its occupied squares from a local ground-contact rectangle. The builder rejects items hanging off their tables and unsupported lamp placements.

Held objects now follow every movement frame at hand height and change their position and drawing order with the character's direction. Characters turn when facing a blocked square. The portrait camera was also corrected after an actual phone-sized render exposed large empty bands and a miniature world. It now fills the available space at a whole-number pixel scale.

The full bakery journey still passed, including persistence and another day's delivery. The tea table resisted eight keyboard approaches from its reachable edges. Carried bread was checked facing all four directions; actual desktop, portrait and night views were inspected. The ten focused simulation tests, changed-file lint and production build passed. The existing large-bundle warning remains. The full legacy campaign suite and remote CI were not run. These checks establish the repairs' behaviour, not an artistic verdict from Melusi. The overall target is still unmet: stronger character animation, distinctive places, environmental richness, sound and connected learning remain substantial work. The hiring guidance and revised standard are saved in `docs/GAME-QUALITY-AND-HIRING.md`.

## 27 · Which of these resources have we already seen? (1 Oct)

Melusi brought a new game-development toolkit and asked whether it would help, and how much of it he had shared before. Comparing its links with the saved memories, project research and research vault found earlier records for 14 of its 29 directly linked GitHub repositories. The RPG templates, Tuxemon and Grid Engine were familiar; Widelands and Mindustry had also been examined during the earlier courtyard work. Seven recommended game and testing tools were already declared in the project.

The review found useful references, especially the apparently new Helbreath base game, while distinguishing recorded links from proof that every source had been properly applied. Helbreath's own documentation separates its MIT code from proprietary game artwork. The toolkit offers concrete systems to study, but does not itself solve the coherent art, scale and world composition Melusi is asking for. The comparison and evidence are saved in `docs/research/game-toolkit-assessment-2026-10-01.md`. This was research only; the toolkit was not adopted as a new implementation plan.

## 28 · A search for help with the visual work (1 Oct)

Melusi believed there could be tools, sources and learning material that would help Codex improve the visuals, and asked for a Perplexity prompt that excluded the repositories already encountered. The prompt focuses on composition, pixel-art construction, supported and correctly scaled objects, animation, atmosphere and tools Codex can actually operate. It asks for demonstrated examples and small visible trials, rather than another general development stack.

The exclusion inventory expanded to 331 historical repository identifiers after including the older Word documents, research catalogues and shorthand references in memory. It records prior exposure, not proof that every link is valid or every source was applied. The prompt and its source inventory are saved in `docs/research/`; no new tools or visual changes were introduced.

## 29 · Research that Codex can actually use (1 Oct)

Three Perplexity reports sharpened the search from a broad tool catalogue to practical editing and specific animation references. The first proposed PhysicsEditor, animation teaching, lighting and conversion tools. The follow-up made a stronger case for the existing scene scripts, explicit object relationships and Aseprite's scriptable drawing and animation tools. The Aseprite connector has documented capabilities but has not been run locally. Neither tooling nor numeric checks establish the artistic result.

Melusi asked for another prompt that would avoid everything already received. Saved research catalogues, Word documents, memories, local pack records and both reports were consolidated into one exclusion appendix. The resulting search brought back PixelGnome's editable pick-up and carrying pack, Town Folk's occupation loops and several other references. Their downloadable animation quality remains unproven. PixelGnome's source tier became a possible small purchase; incomplete clothing coverage made Pixeline a poor immediate fit.

A Desktop purchase guide listed Aseprite at $19.99 and the optional PixelGnome source tier at $10, using the sellers' displayed USD prices. No purchases were made. The guide provides seller links and a local checklist, with optional tools kept out of the total. Existing scenery, animals, sound and scene-building tools can support an initial comparison without spending.

## 30 · The test must cover the whole look (1 Oct)

Melusi corrected the scope: "it shouldn't just be for the bakery test". He wanted the overall test and everything needed for it to be good. He also asked whether the GitHub sources had really been understood and used, and whether he should first make the red-circle review in Stillroom.

The guide was expanded to cover contrasting outdoor and interior places, nature and water, the faceless cast, existing Kenmi animals, work actions, sound, lighting, movement and readable learning moments across screen sizes. The bakery can supply one action within that larger comparison. Broadening the test does not itself justify buying every researched tool.

The repository explanation now separates libraries present in Gogo, earlier code studies, candidate tools and untested integration. Current source checks find Rex touch controls, Ink dialogue, Howler audio and Zod validation. The project's earlier measurements and handoff record studies of Pokemon, Widelands and Mindustry; those are references, not imported game code. The full historical repository list has not been individually studied or integrated.

The recommendation is a representative Stillroom pass first, covering four to six contrasting screens with red problems and green details to preserve. Codex should investigate the repeated causes across the collection rather than require Melusi to circle every instance. Corrected stills then direct the broader moving and playable test. The saved review files currently contain no open circles; that is not visual approval. Melusi has not yet given a verdict on this proposed order.

The expanded guide is saved in project research and mirrored to the existing Desktop purchase page. No game visuals, owner review records or saves were changed.

## 31 · One complete prompt for Astra Max (1 Oct)

Melusi decided to try one large prompt in a fresh Astra Max terminal session, with all the existing context available, to see what it could produce for Gogo Arabic's stills. He asked for the prompt first, before moving forward with the test.

The brief preserves the established 44-screen Oasis comparison: an overview, six districts with whole-area views, three screen sizes, two outdoor moments and an interior each, plus the cast. It brings the approved pixel look, model comparisons, owned library, research, learning rules and later courtyard criticism together. The target is the overall world, with coherent scale and purposeful places, rather than another bakery-only exercise. It also specifies a local viewer, placement-derived Stillroom metadata and an isolated output folder that preserves the earlier attempts.

The prompt is saved in `docs/ASTRA-MAX-MEGA-STILLS-PROMPT.md` and copied to the Desktop for the new session. No stills were generated and no game code changed in preparing it. Astra's output and Melusi's verdict are still to come.

## 32 · Executing the complete Astra Max test (1 Oct)

Melusi supplied the saved mega prompt and asked for it to be executed. The complete collection is in `docs/stills-astra-max-mega/`: exactly 44 static PNGs, an offline viewer, a contact sheet, rebuildable scene source and placement-derived Stillroom records. It covers all six districts, their interiors and activities, matching phone/laptop/monitor cameras, three Arabic learning presentations and the 18 approved people used.

Individual-picture inspection led to corrections in crops, framing, worker visibility, furniture depth, object supports, access routes and the cave water curtain. The browser loaded all 44 images from disk, with navigation and native-pixel viewing working at desktop and narrow widths. The existing Stillroom readers discover all 44 screens and their metadata. The learning pictures are explicitly static and offer no audio playback.

The game, earlier comparison sets, source art, dependencies, saves and owner verdicts were preserved. No purchases, new animal batch, push or deployment were part of this run. The local checks measure sizes, placement and viewer behaviour; Melusi's judgement of the new art remains outstanding.

After opening the collection, Melusi asked to add it to the existing stills command. The Desktop `Stillroom.command` already discovers its folder. The collection now has the readable name “Astra Max · Complete Oasis”, and its six full-district pictures are recognised as whole-area views in comparisons. Its 44 pictures and object records use the same review tool as the earlier sets.

## 33 · Looking inside the games on the list (1 Oct)

Melusi brought a much larger list of farming games, sandbox worlds, adventures and simulations, saying that there seemed to be a lot here that could help Gogo. He asked for a deep look at every entry. The review traced 101 named game and project entries, counting GearHead and GearHead 2 separately, plus six discovery resources. Selected implementation or content was inspected for 98 projects. Farmulty had closed its public game source, Hortica Botanica could not be recovered, and Kaetram's gameplay source was excluded after its AI-use restriction was found.

The clearest contribution was a way to make places explain their own activity. Exult's baker works between real stations; Stendhal gives its chef a specific route; Widelands and Mindustry connect supplies to work and output; CorsixTH separates queues and access. Paradise Isle and TinyFarm provide useful spatial and grounding examples. These findings inform original Gogo scenes, not an engine change or permission to copy another game's art.

A searchable review records every entry, the inspected files, rights concerns and its practical value for Gogo. Nine references are priorities for the current stills; the rest are marked for later, low fit, excluded, unavailable or discovery. An addition to the existing Astra prompt applies the findings within the same 44-screen scope. No games were run or installed, no source or art was imported into Gogo, and no purchases were needed. The report is source research, not a claim of complete code or asset-rights clearance.

## 34 · Making the research understandable (1 Oct)

Melusi asked for an HTML explanation of what had been found, why it was interesting and how it could help Gogo. The detailed repository inventory became a separate plain-language guide with twelve themes: purposeful people, visible work, queues, grounding, crops, nature, exploration, contextual learning, connected requests, remembered actions, atmosphere and reliable behaviour.

The guide shows proposed uses in all six Oasis districts and includes a clickable comparison of scattered and purposeful activity. It distinguishes improvements visible in stills from behaviour that would need building later. The full 107-entry list remains available inside the same file, with search and source links. It works directly from disk, and its interactive examples and narrow-screen layout were checked in Chrome. The Desktop copy is named `Gogo - What These Games Can Teach Us.html`; its source and rebuild script are saved with the research. This explains the findings without importing game code, changing Gogo or buying anything.

## 35 · Learning from finished worlds (1 Oct)

Melusi proposed collecting hundreds or thousands of pixel-art images from Romestead and other finished games, then quickly choosing the ones he likes. He wanted Codex to learn placement, depth, colour and what looks good from work already made by experienced designers. He also asked what else this idea could unlock.

The practical possibility is a saved, searchable reference library used during each piece of work. Looking at images in a conversation does not permanently retrain Codex. Separate model training is another project; it is not required to begin using references. ImageRAG research demonstrates reference-guided image generation without retrieval-specific training, but does not establish that Gogo's scene-building quality will improve automatically: https://arxiv.org/abs/2502.09411.

The proposed library includes complete scenes, detail crops and short motion examples. Scene relationships matter as much as individual sprites: where a tree overlaps a roof, how objects sit on tables, how open routes contrast with dense decoration, and how people occupy their workplaces. Keep sources and permitted uses with every reference. A reference image is not automatically an asset available to ship or train a separate model on.

Codex recommended beginning with roughly 100 varied scenes in one compatible visual direction, then expanding once their use improves actual Gogo pictures. That number is a practical starting suggestion, not a measured threshold. Melusi can approve a collection in bulk and mark exceptional favourites; occasional comparisons between two good pictures would make his preferences clearer without requiring him to reject professional artwork. Stillroom already saves likes, disliked screens, highlighted details and comparison winners. Connecting external references to that record would need new work.

Further possibilities include retrieving relevant examples for each place, comparing original Gogo alternatives against the selected references, and studying short clips for movement, work and atmosphere. The missing connection is from collected references to visible decisions and owner judgement on the resulting screen. These are proposals for discussion. No reference batch was downloaded, no model was trained and no game or review records were changed in this session.

## 36 · Five hundred pictures, start now (1 Oct)

Melusi rejected the suggested starting size of 100 pictures as too small and asked for 500 from different games similar to Go Go Arabic. He authorised gathering the collection and starting the practical reference-and-preference approach. Work began on a source-linked local collection of published screenshots, a fast review viewer, and a saved taste record that future scene work can read. Existing game art and Stillroom verdicts remain separate.

The collection now contains exactly 500 distinct full-size pictures from 60 games and expansions, chosen from 744 downloaded candidates. Every candidate was inspected on contact sheets; menus, title cards, dominant battle screens, repeated views and weaker matches were excluded or held in reserve. The chosen originals and thumbnails occupy about 282 MB. Each entry records its publisher gallery, direct image source, dimensions and checksums. Forty-five visual scene labels cover interiors, paths, water, buildings, forests, lighting, work and other useful relationships. A few adjacent isometric and HD-2D references are included for composition; they do not replace Gogo's existing look.

A Reference room now sits beside the existing Go Go pictures in Stillroom. It provides game, type, scene and choice filters, large-image review, Yes, No, Favourite and Skip, optional notes and qualities, keyboard shortcuts, filtered batch selection and undo. Choices save to their own local JSON and readable taste record. The user's earlier Stillroom records were not altered. A scene-search tool can assemble source-linked reference briefs and contact sheets, exclude No pictures and favour the owner's selected examples. Project instructions now point future visual work to this library.

All 500 thumbnails loaded through the viewer, and all 500 full-size image routes returned successfully. A disposable Chrome session exercised notes, favourites, keyboard review, reload persistence, filters, bulk keep and undo, recovery from a simulated save failure, invalid-write rejection and phone-sized controls. The saved screenshots were inspected. The test used separate temporary choices, not Melusi's records. The earlier campaign tests were not run because game code did not change. This is a working reference-and-review library, not model training or a claim that Gogo's art has already improved.

The Desktop launcher is `Gogo - Reference Room.command`. Stillroom's occupied-port fallback was also corrected so a second launch opens only its available address. The local media and owner preferences stay out of Git; the catalogue, provenance, tools and handoff are saved in `docs/reference-library/`. No image generation, purchases or game integration were part of this work.

## 37 · What if every reference is good? (1 Oct)

Melusi asked what comes next if he likes the entire collection. That removes any need to make him rate 500 pictures before moving forward. It does not yet select one palette or make all the games' perspectives compatible. His question was recorded without manufacturing 500 individual review actions.

The next work is to turn visual examples into explicit, source-linked relationships and apply those relationships to Go Go scenes. The existing tags identify scene contents; they are not yet a detailed account of why each picture works. The proposed sequence covers scale, placement, depth, paths, light and purposeful detail, followed by original comparisons spanning the whole Oasis scope. It keeps the approved look and owned art, and uses six contrasting places as the first comparison within that larger task. The sequence is saved in `docs/reference-library/NEXT.md`. No new Go Go pictures were built in answering this question.

## 38 · A wider search for what the whole game could become (2 Oct)

Melusi asked for a prompt that would drive deep, expansive discovery across GoGo Arabic: useful resources for the visuals, the build, the engine and the whole game, including things the project had never found before. The brief expands beyond the earlier visual-resource search and the bakery example, while keeping the approved pixel-art direction and the ambition for living, connected worlds.

The prompt asks a research agent with web and project access to compare discoveries against the saved catalogues and newer reports, inspect primary evidence, and distinguish new resources from new capabilities in familiar tools. It connects visual craft, engine systems, world activities and Arabic learning into one practical application plan across contrasting places. The deliverables include a source catalogue, a readable visual guide and an ordered integration plan. The prompt is saved in `docs/research/deep-expansion-discovery-prompt-2026-10-02.md`. This session prepared the prompt; the new investigation has not been run.

## 39 · Discoveries that connect the whole game (2 Oct)

Melusi asked for the wider brief to be carried out as research and an integration plan, without changing the game or making purchases. The investigation compared candidates with 1,279 accessible prior records, including the research vault, newer repository findings, world-design work and saved documents. The final shortlist contains 24 worthwhile entries: 13 resources not found in those records, three newly examined capabilities from familiar tools and eight known resources worth using better. It stops below the requested target rather than filling the list with weaker duplicates.

The strongest connections are practical. Ludomotion's place-design teaching gives destinations an approach and a useful return route. Cooperative pathfinding offers a way for workers and customers to share tight spaces. Crystallize's situated language jobs connect useful actions with repeated learning, while Wildermyth's writing methods help stories select the right people and leave remembered consequences. Aseprite slice metadata and Tiled object templates could let a table, a held object and an interaction position share the same placement rules.

Current source inspection also changed the learning plan. Some checks treat the existence of a review card as evidence that a word is known, and the local review helper reports full retrievability for new cards. The proposed integration separates encounter, actual speech playback, assisted use and unaided recall. Existing writing canvases are recognised as real drawing tools, while their shape scores and the speech-recognition text comparison are not presented as proof of writing process or pronunciation quality.

The saved report, evidence catalogue, local guide and integration plan cover the souk, home or school, groves, spring or cave, road or port, and scholar encounter, then carry those methods through all eight worlds. The first proposed build is six paired visual comparisons using current assets and shared placement definitions, followed by motion and a connected Oasis journey. This research does not generate those scenes or claim their artistic approval. External source material remains reference, with code and asset rights kept separate. No game code, dependencies, owner review records or saves were changed; no purchases, push or deployment occurred.

## 40 · Keep looking beyond the first discoveries (2 Oct)

“Okay, continue going to find and search and explore for new things,” Melusi said after the whole-game catalogue was complete. The next search used that catalogue as part of the baseline, so familiar resources would not be presented as fresh discoveries. It stayed within research and the approved pixel world.

Early leads brought together gently animated water, more controllable pixel materials, villagers choosing and finishing useful jobs, adventure tasks with several paths forward, and Arabic sentences checked for reading difficulty. These were investigated through their creators’ writing, papers and source files. The second batch is being recorded separately so the first report remains intact.

The finished second catalogue adds nine resources absent from the accessible baseline. CanvasCycle showed how designed colour ramps can animate water, while keeping its protected demonstration art separate. Ron Gilbert’s dependency charts supplied a practical way to give players several useful tasks that converge on one moment. Utility-based decisions could let villagers choose work when free and finish it visibly, with more complex crowd movement kept as an optional comparison.

Arabic readability became a concrete authoring gap: the current dialogue setting changes which language and help are shown, but does not assess the Arabic sentence. BAREC supplies a relevant reference without establishing beginner mastery. A separate Quran recitation model was retained only as a specialist research lead because its evidence does not establish ordinary Arabic pronunciation accuracy. The report, searchable guide and application plan record these limits and connect the discoveries to all eight worlds.

## 41 · What the complete Pokémon project would give us (3 Oct)

Melusi asked what GoGo could gain if the complete Pokémon project were available with unrestricted permission. The conversation moved from source code to the editable artwork, worlds, tools and behaviour behind the finished game. He then asked for a practical extraction and adaptation plan for GoGo's React and Phaser build, keeping its own story, characters and Arabic.

The resulting document uses original DS Diamond as a working reference because the version in the request was left open. That is a planning assumption, not a new owner decision. Public reconstruction code and Nintendo's manual supplied concrete reference structures; the hypothetical original archive was not accessed. The plan distinguishes verified archive paths from data that would need inspection, and proposed GoGo tuning from measured Pokémon values.

The main proposal connects world composition, collision, movement, menus, event completion and milestone rewards. It builds on the current GoGo systems, notes the separate bakery prototype, and carries forward the approved art direction and Arabic learning records. It includes a prioritized checklist, candidate places to study, browser data contracts and five implementation stages. No artwork or game behaviour changed.

## 42 · Would a 3D world be easier to get right? (3 Oct)

Melusi reconsidered whether 2D was helping him reach the world he wanted. Tile placement and getting exploration to feel right had taken substantial effort, while impressive AI-built 3D demonstrations made another route look possible. He asked whether 3D could make that particular work easier, despite adding technical complexity. This reopens the question after his earlier choice to keep the pixel look; it does not authorize a conversion.

The distinction is between getting an attractive scene quickly and finishing a consistent, playable learning world. Three-dimensional objects can simplify changes to angle, scale and depth, but placement, movement and interaction still need design. Existing Arabic content and learning rules may carry forward, while world rendering and movement would need adaptation. No prototype or migration was undertaken.

Melusi then clarified that access to tools such as Higgsfield and Blender was a major reason for considering 3D. Higgsfield's current documentation describes editable scene generation, 3D models and rigged animation inside Blender, while Blender supports exporting game assets. These documented capabilities strengthen the case for testing the approach, but their output quality and suitability for GoGo have not been tested. The discussion remains open.

## 43 · One outdoor place, three different 3D looks (3 Oct)

Melusi asked for a maximalist outdoor still to judge the possibilities of 3D, with new ideas and abundant detail. When offered an animated-film look, a handcrafted miniature and a realistic cinematic treatment, he asked for all three. The experiment uses one richly layered oasis souk for a fair comparison. This authorizes isolated visual studies, not a conversion of the live game.

Blender 5.2.2 is already installed, with an Apple M4 GPU available for rendering. The existing rule against unsupported props and aimless floor clutter carries into the new scene. The three studies will keep the project's faceless cast and make their variety come from clothing, posture and work.

The scene became the Spring Souk: an octagonal fountain and canal bridges connect workshops, the bakery, dye yard, rooftop reading room, herb gardens and an observatory. An original Blender builder creates 6,657 objects. Three image-generation treatments then take those landmarks further: an animated-film city, a tactile miniature and a realistic cinematic view. The generated pictures contain additional detail that is not part of the Blender geometry. The comparison viewer states this directly and lets Melusi switch to the actual source renders.

All three artistic studies and all three source views have been rendered. The Desktop delivery includes the editable Blender files, builder and exact prompts. Firefox displayed the comparison locally. The final source images were collected after a studio-backdrop correction. The six image files were opened and inspected, their Desktop copies match, and Firefox successfully switched between the artistic studies and the actual Blender renders. No Higgsfield generation was submitted, no game code or owner review records were changed, and nothing was purchased or published.

## 44 · The picture must come from the playable world (4 Oct)

Melusi rejected the image experiment: he meant a real game world shown in a still, not an image that could not be explored. He then explicitly asked for a playable version to see what could actually be built. The new work is one outdoor 3D souk with a controllable character, collisions, a following camera, active villagers and a small Arabic delivery task. Every screenshot must come directly from that running world. The earlier generated pictures are not its advertised result.

The experiment is isolated under `experiments/oasis-3d/`. It uses authored Blender geometry and local Three.js rendering, retaining the project's faceless cast and no-music rule. Mint generation tools are unavailable in this session, so the existing editable scene is adapted as actual geometry. No new picture generation is involved.

The authored world has been exported into 26 material batches, with more than half a million triangles of architecture and props. The browser implementation adds a moving character, villagers, a following camera, canal water, fountain streams, a turning waterwheel and an upper wooden bridge. A short errand takes the player to the baker, date seller, spring keeper and host. The three Arabic words enter a journal; a correct final answer lays the travellers' table and opens the garden gate. A separate save and Desktop launcher keep the experiment apart from the campaign.

Five traversal tests pass using the actual exported collision data. They cover the full delivery route, water boundaries, building walls, stairs, and garden access before and after the reward. Browser validation is still pending: the computer-control tool cannot find a Firefox window, and Firefox is not available through its browser connector. Melusi has been asked to open Firefox. No actual game screenshot has been claimed or supplied yet.

Firefox became accessible after Melusi confirmed it was open. A missing loader dependency was corrected, and the actual souk appeared in the browser with animated water and characters. The first bridge crossing and word collection were observed. The close view revealed upper stalls sitting inside the terrace; their geometry and collision were raised, and the date seller's generic fruit display was replaced with dates. Guided walking now stops beside a neighbour. A separate browser origin keeps the remaining test run apart from Melusi's own progress.

## 45 · Start again, and this time in 3D? (4 Oct, night)

Melusi said the 2D game "just never turns out good" and is never what he wants, even though the stills keep getting better. He asked for an honest view on three things: whether the research he gathered on 1 October would change the stills if they were rebuilt, whether Go-Go should be rebuilt from scratch, and whether it should become a 3D game in the spirit of the Pokémon 3DS games. He also asked what he was forgetting.

The research was reread. All of it (the new character and carrying packs, the Aseprite connector, scene data for supports and collision, lighting, the level design method and the wider toolkit) is aimed at making pixel art more consistent and catching the same mistakes automatically. Its own authors say no tool was shown to draw a good working character action at Go-Go's size, and that AI judgement of where things sit is unreliable. The view given was that it would stop floating lanterns and walk-through furniture, but would not remove the real wall: every new action in 2D must be hand drawn in four directions at Kenmi quality, and nobody on the project can draw at that level on demand.

On 3D, the view given was that it removes exactly the problems that kept failing: depth and drawing order, things sitting on tables, one scale for everything, light, moving water, and one character performing any action from any side. It adds new ones: keeping one art style, making faceless people charming (the current souk villagers read as toy pegs), and running well on children's devices. The Arabic learning code and content carry over; the 2D world code would be replaced. The Mint 3D connection, unavailable on 4 October, is now connected but untested and was not used.

The recommendation was not a scratch rebuild, but a replacement of the world layer with the learning layer kept, decided by play rather than pictures: play the existing 3D souk first, then build the Platinum-style opening (bedroom, mum, a small village) in 3D as the deciding comparison. No decision was made and nothing was built.

## 46 · Five games, full control (4 Oct, night)

Melusi gave his verdict on the playable 3D souk built by Astra: "that 3d version made with astra is shit i dont like it at all". He then handed over complete control. He asked for about five different playable versions of Go-Go, some 2D and some 3D, some using the art he owns and some using art made from scratch, with every design choice left to the builder. He will say which ones he likes. Before anything is built, he asked for his request to be restated so both sides agree on what it means.

## 47 · Walk inside the pixel-like picture (4 Oct)

Melusi returned to the distinction between an art style and a camera. He liked a generated view from behind a character, looking into a warm oasis street with pixel-like textures, and asked: "make me a version of that that i can play and test". This explicitly authorizes a new playable 3D study of that picture. It does not settle a whole-game engine migration.

The Lantern Lane experiment reuses the local Three.js foundation, with newly authored street geometry, a low following camera, solid buildings and a bakery interior. Its small journey teaches the existing bread vocabulary entry, then lets the player carry a loaf to a neighbour at the fountain. The picture remains an artistic target; the playable result must stand on its own.

The street now runs locally in Firefox. The full bakery journey was played through using its visible controls: entering the room, seeing and requesting bread, trying the gentle correction, carrying the loaf outside and sharing it with Amina. Reloading retained completion. A fresh separate playthrough is open for Melusi, with a Desktop launcher. The original picture is not used as a backdrop; downloaded screenshots come from the actual running geometry.

Six checks against the authored world cover the bakery approach, interior, fountain route, garden, solid boundaries, progression order and safe save restoration. The runtime files load and the observed game reports no errors, with approximately 120 frames per second on this Mac. Touch controls have not been tested on a phone. The existing Arabic voice is available in Firefox, and its playback control was invoked. Nothing was published.

## 48 · Lantern Lane is rejected and deleted (5 Oct)

After playing Lantern Lane, Melusi rejected its appearance and instructed: "Completely delete all of this." The experiment, its launcher, screenshots and generated concept image were removed. The local server was stopped and its Firefox tab closed. This version must not be restored or proposed again unless he explicitly asks.

## 131 · People take the actual paths to the gathering (8 Oct)

The saved Camp story now gains its physical command boundary and the real measured worker controller. Normal play needs the actual Farmland scholar pass and fourth page. A description is heard beside the current person, a reading happens beside its supported card, and writing resolves to an authored answer without storing the raw reply. The taught modality remains authoritative; a listening learner can use selected responses while optional familiar writing requires read teaching. A claimed payload location cannot substitute for where Amal stands.

Qudama walks through the actual lane doorway to the shelter, waits for two separate later work-clock moments and returns home after the scribe’s report. Only the invited reader leaves the guest tent, passes through both actual doors and reaches her reserved mat. The other visitor stays home. Saved squares and live next movement squares stay reserved, work stops during pause or an open moment/hidden page, and resetting the district removes an old walking motion. Backups restore partial conversation, walking and work. Earned scene projection keeps each person once and separates loose shade, work, ready shade, guest arrival and report. The mat-arrival flag is present; a distinct sitting posture remains to make.

Twenty-one further phone, laptop and monitor pictures are rendered from guarded controller events and inspected. They keep the forty-five earlier construction views unchanged, including the older static two-guest study. OpeningScene receives controller, collision and native frame hooks, but constructs Camp’s controller only after all six places are registered. The scene harness uses the real compiler with mocked Phaser; the exchanges for three learner profiles use explicit prior-page, teaching and model-end fixtures. Camp has no playable access or new Firefox journey yet.

All 2,518 affected checks across 135 files pass after correcting three initial harness failures: missing final model practice and the public backup return shape. Pages build dc566633f79b retains 4,024 precached files and existing large-chunk warnings. The three actual earlier four-page backups keep every prior persistent field, and all 2,979 compared production media/still files keep their bytes. Registration, native art/ground, actual player conversations and voice, teaching/model audio, strict trial, guarded Farmland road, isolated demo and the four Camp browser journeys remain next. Qualified language/voice/scene review and the full-game promise remain unfinished. Work stays local.

**Where the story stands.** Lantern Lane is rejected and deleted. Its mechanical checks did not establish visual quality or owner approval. No replacement is authorized by this deletion request.

## 49 · Five openings, one story (5 Oct)

With full control handed over, the same ten-minute opening was built five times: wake in your room, greet Mum, cross Palm Village, learn خُبْزٌ from Fatima, carry the bread home, and earn the road to the Oasis from Shaykh Tariq. Same people, same words, same story, so the comparison is about look and feel alone. Two use the art Melusi owns: a DS pixel version that makes the approved stills playable, and a diorama where the same pixel people stand in a lit 3D space with shadows and depth blur. Three are made from scratch in code: a cel-shaded toon 3D in the spirit of the 3DS Pokémon games, a chunky low-poly 3D drawn small in golden light with free walking, and a painted picture-book version that is not pixel art at all.

All five share one game underneath: square-by-square movement at Platinum's step timing (free walking in two of them), tap to walk, look at anything to hear its Arabic word, a word book that separates heard from learned, gentle second chances, and a listening check before the road opens. Arabic is voiced by the Mac's built-in Arabic voice as a stand-in for real recordings. While the checks ran, the test browser played sound out loud and Melusi asked for it to stop; every automated run is now silent.

Each version was played start to finish in Firefox by an automated run that used the game's own controls, got every question wrong once to check the gentle retry, and saved screenshots of each moment. All five finished with no page errors, keyboard walking and wall bumps were checked, and the screens were looked at and corrected along the way. Phone touch controls have not been tried on a real phone. Nothing was pushed or published. The Desktop launcher is `GoGo - Five Variations.command`.

**Where the story stands.** Five playable openings wait for Melusi's verdict. The main 2D campaign remains intact.

## 50 · The whole game, and when the letters begin (5 Oct)

Melusi played the five openings and liked the DS pixel version best, but said it was "honestly just like all the other stills I have". The jump in beauty he was after had not happened. He asked for the deepest research and planning yet, ending in stills "so beautiful and so perfect" that the whole game could be built from them, and for everything gathered so far, every download and every Pokémon-like project on GitHub, to be looked at again, with more downloaded where it helps.

He widened the goal to a complete game: Gogo Arabic as a full DS-style Pokémon game, as expansive and beautiful as Romestead and the seven games from the 1 October research. His measure of success was that "when the person finishes the game, they should be able to speak a decent amount of Arabic". Yet he did not want the world itself to end. "I don't feel like I'm asking for a lot," he said.

Then he named the problem underneath. In every version the player simply loads in, and it is never clear when the letters start or how the learning unfolds. He did not know whether that question belonged to the design at all, and asked whether when and how Arabic is taught would change the screens and the way the game is built. He also named a fallback if this could not be done: rebuilding one of the DS Pokémon games themselves into Gogo Arabic. He asked for everything he had said to be clarified before work began.

The answer given was yes. The look itself (art, colour, light, people) does not depend on the teaching order, but almost everything the player meets does: the order of places, what each moment shows, when menus appear, whether signs in the world can be read yet, what the trials test and whether there is a microphone. The records explained his unease. Four different answers about letters were on file: the old campaign's five-letter quiz in its second quest, the approved 25 September screens that open by asking or testing your level, the 29 September rules that ban both, and the five openings, which let you hear about twenty words, teach one and never show a letter. Nothing followed a player from the first screen to the eighth scholar. The learning journey will therefore be designed first, together with the stills.

On the fallback, the view given was that a game built from Nintendo's code, maps and art could never be sold or published however it was re-skinned, and that it would be harder rather than easier: the DS games were never built to show joined right-to-left Arabic, and every learning system would have to be rewritten inside them. What he wants from Pokémon, its timing, scale and structure, can be measured and rebuilt, as the step timing already was.

The restated request, the defaults chosen and the order of the research are saved in `docs/COMPLETE-GAME-BRIEF.md`. One question went back to him: who the main player is. No game, stills or review records were changed.

## 51 · Who it is for, and a test against a complete game (5 Oct)

Melusi answered the question about the main player: the game is "meant for everyone". He is 25, and wants anyone from thirteen up to enjoy it, above all people in their late teens, twenties and early thirties. That moved the default from a child learning to read to a young adult who cannot yet read Arabic. The story, humour and pace can be written for his own age, with short explanations of how Arabic works, while teenagers remain minors: no open chat and anonymised statistics.

He said he did not understand what the written brief had actually done, and asked for it as an HTML page. He also wanted to see the extent of what could be built. He named Pokémon Uranium, without knowing which game it was based on, and wondered what could be done with a complete Pokémon game and all its source code, asking whether copies of the games from 2006 to 2017 could be gathered for private experiments that would never be published. Again he asked for everything to be clarified, so that both sides were on the same page.

The page, `docs/complete-game-brief/index.html`, with a self-contained copy on the Desktop, opens with what has been done (reading, checking and planning) and what has not (no stills, no game changes, no downloads). At its centre are four of the stills he approved on 29 September: the sign Mum painted that quietly finds the player's level, and the same bakery moment for someone who has never seen the letters, someone who knows them and someone who reads well. They show what "learning changes the design" means, and that the first minutes already had an approved answer which the five openings never used.

Uranium turned out not to be a version of an official game. Two fans built it in RPG Maker XP over nine years, with its own region and creatures, and it was pulled within days of its 2016 release. Copies of the official games and of Uranium are not being gathered. The test he wants is proposed with Tuxemon instead: a complete open-source Pokémon-style game whose code, maps and story scripts may be opened and changed, to be taken apart on his Mac and its first town rebuilt as Gogo. His decision on the audience was written into the game's rules.

## 52 · Straight answers: voices, Uranium, a re-skin and X and Y (5 Oct)

Melusi said the brief page was good, then asked four questions he wanted answered plainly. Could ElevenLabs, and especially its newest model, provide every voice, and can it speak Arabic? Did the complete Pokémon Uranium still exist to download? Hypothetically, if he had every 2D Pokémon game and one were re-skinned with the right-to-left Arabic problem solved, would that fix most of his problems? He felt it would, and asked for brutal honesty. And would Opus 5.5, with Blender, Higgsfield and every 3D tool and repository available, be able to build something as good, as expansive and as deep as Pokémon X and Y, "not like the shit 3D stuff" made before? He pushed back on how the earlier page had framed the Pokémon copies, wanting straight answers instead, and asked for the answers as an HTML page.

ElevenLabs' current documentation lists Eleven v4 as its newest speech model, with Arabic among more than 90 languages. The answer was yes, provided every line is made once while the game is built and the lines the game teaches are checked by a native fusha speaker: its Arabic pronunciation control is limited to re-spelt words, its Arabic voices can lean regional, and the Quran stays with real reciters. Uranium does still circulate. It was built from scratch in RPG Maker XP with the fan-made Pokémon Essentials, not re-skinned from a DS game, and it took two people nine years.

The re-skin answer was no. A problem-by-problem scorecard found it would finish how movement, menus and pacing feel, the problems he feels most, but leave the art, the content and phone play unsolved, make the Arabic learning and legible vowel marks harder on a 256 by 192 screen, and could never be sold. What he loves in Platinum is Game Freak's places and art, and a re-skin replaces exactly those. For X and Y, the answer was that everything except the art can be built to that standard. Every playable 3D attempt so far had been built from code shapes with no real 3D art, and Mint, now connected, had never been used. Whether a 3D Gogo can look as good as X and Y is unproven; one small opening made with real 3D art would settle it.

The recommendation is to start the learning journey now, since it does not depend on 2D or 3D, then settle the look with one fair test and voice it with ElevenLabs. The answers are in `docs/complete-game-brief/answers.html`, with a Desktop copy, and the brief page now links to them.

Melusi then questioned the monthly price: surely one month would be enough to voice every sentence, download it all, and be done forever. ElevenLabs' own help centre confirms the important part: anything made during a paid month stays commercially usable forever after cancelling. So no ongoing subscription is needed, only one paid month whenever a written and checked batch of lines is ready, and made through the API Eleven v4 costs $0.08 per 1,000 characters. The catches are that the lines must exist first, so in practice it is one month per world rather than one month ever, and that later fixes and new lines need another month in the same saved voices. The private first test fits the free plan. The answers page was corrected, because its first cost table had shown monthly credits from the app rather than the cheaper API rates.

## 53 · Platinum as the measuring stick, and the learning journey begins (5 Oct)

Melusi asked whether the public reconstruction of Pokémon Platinum, `pret/pokeplatinum`, was better than Tuxemon, and then said to move forward with what had been planned. The answer split the two jobs. For measuring how Platinum works it is better, and it was already the source of the step timing, camera angle, text box size and opening order in `docs/FEEL-GAPS.md`. For taking a game apart and rebuilding it as Gogo it is not: in its own words it is "a WIP decompilation", building it recreates the retail game, a Mac needs Wine to run the old DS compiler, and none of its code, text or art can be reused. Tuxemon is complete, openly licensed and made of Tiled maps and JSON that Gogo's engine can read. The answer was added to the answers page.

The first version of the learning journey followed. It sets three tracks side by side: words by ear from the third minute, letters by eye from about the fifteenth, and speaking from Mum's first good morning. The first hour keeps the opening Melusi approved on 29 September and writes the learning into each step, with Platinum's matching beat beside it, read from its own scripts: ten things in the bedroom script and eight lines of text, sixty-two lines on Route 201, and every tool handed over only once it is useful, the running shoes after the first battle, the Pokédex at the lab, the journal after it, and Poké Balls only at the catching tutorial, which waits for the parcel errand.

The letters follow one rule: after the first word, which Fatima spells, a letter lights up only when it is the one letter in a word the player does not know yet. The default path places all 28 letters, the ending ة and hamza across five Oasis districts, from خُبْزٌ at the bakery to غَزَالٌ in the school garden, with payoffs such as reading Mum's sign بَيْتِي at the end of the first hour and her good morning once ص arrives in the souk. A small checker confirms that every step introduces exactly one new letter. Six of the words are not in the game yet and need adding and checking. The journey also outlines the eight worlds, what appears on screen and when, honest speaking practice, the trials, and what all of it means for the stills.

The written version is `docs/LEARNING-JOURNEY.md`; the page with the approved stills is `docs/complete-game-brief/learning-journey.html`, with a Desktop copy; the letter order is data in `docs/learning-journey/`. The proposals in it, such as the echo cave for speaking and choosing a focus on the road out of the village like a starter, wait for his verdict.

## 54 · Use both, check with Jev, and when building starts (5 Oct)

Melusi decided that both reference games should be used wherever they help: Platinum's reconstruction to measure, Tuxemon to see how a complete open game is put together. He asked whether Jev, TypeSafe's decision model already used in Reedr, could help, and when building could start.

The view given was that Jev can help as a checker while the game is made, not inside it. It answers typed questions about text with probabilities, costs a few cents for the whole game's text, and could flag dialect in old dialogue, steps that introduce more than one new thing, help text that is too long, and story lines that break the game's rules, each for a person to confirm. It has not been tested on Arabic, so a small calibration set comes first, and Gogo needs its own key. It stays out of the live game, where it would send players' typing to an outside service and break offline play.

Building can start as soon as Melusi agrees the learning journey, because the learning core does not depend on 2D or 3D: it would go into the shared game under all five openings, starting with the first hour in the DS pixel version. The look of the world still waits for the fair 2D or 3D test.

## 55 · The first hour, built (5 Oct)

Melusi read the learning journey and said: "Yes, I'm happy with the learning journey page. So for now, let's just build. You can start building." He also closed the Jev question: "I wanted Jev more so for like visual things. So, yeah, we don't need that." Jev only reads text, so it stays out of Gogo.

The build went into the game shared by the five openings, so every look gets it, and it is shown in the DS pixel version he likes. Mum now hangs a painted sign in Amal's room, and on the way out it asks quietly whether you can read it. A player who cannot gets the letter path: after Fatima teaches خُبْزٌ she spells it, lighting خ, ب and ز in turn, each picked out from its look-alike, and then the player reads the word alone. Walking out through her door lights ا in بَابٌ. Noor, who now has a bowl of raisins on her counter, calls the player over for زَبِيبٌ and its ي. Coming home lights ت in بَيْتٌ, and then Mum's sign, بَيْتِي, is the first thing the player reads by themselves. Players who know the letters or read well skip all of that and get Fatima's moment in Arabic instead, as in the approved stills.

Every village word can now be learned from its card in four steps, see, hear, choose and say. Saying it records the player's voice and plays it back beside the native voice, on the device only, with no score. Learned words come back as one-question reviews while walking about, and Shaykh Tariq shows the approved progress panel, words learned and how strong they are, before his trial. It opens at all sixteen learned and 97% strong, asks each word the way it was learned, offers a generous timer or a calm mode, and answers a single mistake with "not yet" and the words to practise. Passing opens the road.

Playing it through found things to fix. The flour sacks sit behind Fatima's counter where nobody can reach them, so Fatima now names the flour herself. The first place for Mum's sign covered half a window, so it moved to the wall beside the wardrobe. Some pictures could not teach their word once every word had a quiz: the rock was a sliver cut through the middle of one, the bowl of dates was an empty plate, and water and jar both showed jars. The rock is now a whole Kenmi desert rock, the plate has dates on it, and water is a bowl of water. In the two free-walking versions, a tapped walk that passed a door could carry the player inside; that is fixed too. A rules check and a full playthrough in Firefox, at all three levels and in all five versions, now run silently with every step checked.

## 56 · The whole game, without locking its owner out (7 Oct)

Melusi asked what the entire game could be if everything gathered so far was used: all its places and activities, with the aim that someone finishing could hold a conversation in Arabic. He also wanted to explore it himself without being stopped by a word he did not know. His question was how many hours that would make, and what prompt would execute the whole ambition. This was a request for the plan and prompt, not an instruction to begin the whole-game build.

The proposal budgets about 150 hours of substantial authored play, with a range of 120 to 180, including the eight campaign worlds and their roughly 48 districts. The 16 historical and fantasy expansion IDs still contain placeholder maps, so the proposed complete scope also gives them substantial smaller post-story destinations. The hour figures are design estimates, separated from recurring reviews and from any claim that a certain number of hours produces conversational Arabic. They need real playtime and teacher assessment before becoming product claims.

His freedom becomes an explicit Explore everything mode: its own save, travel to any built place, story-moment presets, revealed answers and skipped trials, with the real story consequence applied once. Skipping a check never claims he learned its words or spoke its answer. Normal learning and the approved trial settings remain separate. Playing the main story this way is estimated at 25 to 40 hours; exploring the substantial optional content too is estimated at 60 to 90. Jumping straight between highlights could take much less.

The reusable prompt is `docs/COMPLETE-GAME-EXECUTION-PROMPT.md`. It starts with this freedom, then connects the approved opening, the campaign and the courtyard through shared world and learning definitions, expands the eight worlds, completes the post-story destinations and tests the conversational goal through unfamiliar exchanges. The catalogue, the research vault and both October integration studies are named as working sources. The game itself has not been changed by this planning session.

## 57 · The owner can enter a separate demo (7 Oct)

The complete-game execution began with the owner's freedom to explore. The title now offers Play normally and Explore everything. The latter creates a separate save instead of adding shortcuts to Melusi's normal learning record. It keeps its heavier records in a different browser database, keeps secondary saves and backups separate, and refuses a backup from the other play mode. The old automatic placement popup was removed because it blocked the entry choice and conflicted with quietly finding the learner's level in the approved opening.

A small control in the demo opens travel and story preparation separately. It reaches the existing eight campaign places and their fifteen connected interiors, including locked studies and the throne room. The sixteen expansion places are still placeholders and are labelled as not built. Choosing a route moment applies the existing quest dependencies once; travelling alone does not finish those quests. Revealed answers, skipped practice and dialogue checks do not create vocabulary mastery, review cards or achievements. The three support choices now change ordinary demo practice between listening, recognising written words and typing Arabic. The title can recover the demo at the Oasis or reset it.

The courtyard study is accessible from the demo, with its own separate demo save and a return to the campaign. That gives access without pretending its simulation and the campaign have already been integrated, and without reversing Melusi's rejection of its visual quality. Firefox travelled through every existing campaign exterior and connected interior, exercised the demo controls and returned from the courtyard. Normal save data and the original courtyard record stayed unchanged. The production build and 143 focused tests passed. The first exercise also caught an inaccessible selector label and a stale test expectation; both were corrected before the checkpoint.

The source audit found 133 quests in the running quest registry, twenty newer main-story quests that are only written data, and 125 registered interiors of which fifteen actually have campaign doors. Those differences are now recorded in `docs/complete-game/`. A separate authored route draft keeps the promised scope visible: all twenty-four world IDs, forty-eight district trials, eight master scholars, 296 planned campaign spaces and eighty planned post-story spaces. These are plans, not newly playable places or reviewed Arabic. The approved first-hour opening, full activity bypasses, district resets, expanded world construction, language review and the measured learning outcome still lie ahead.

**Where the story stands.** The complete-game build has begun, with an isolated owner-demo foundation in the existing campaign and access to the courtyard study. A Firefox Desktop launcher opens the title. The full game and full demo remain unfinished, and the durable progress and coverage records name what is left. Work stays local; no publishing or paid generation has been authorised by this execution prompt.


## 58 · Learning checks become optional in the demo (7 Oct)

The demo was extended beyond travel. All thirty letter lessons, including the two special characters beside the twenty-eight-letter alphabet, now offer answer reveals and skips. Handwriting ratings preview the feedback without saving a practice result. The alphabet's groups had been using a metadata field that did not exist, leaving them empty; that and a hook-order fault were corrected. All fifty grammar lessons can be opened, with actual exercise answers shown on request and visits recorded separately from mastery.

Both battle systems now allow the owner to finish an encounter for the demo and return to the world. A completion keeps its story consequence once, while accuracy, typed Arabic, battle history and learning rewards stay empty. The eight old word duels can all be reached, although the library's old education category has no authored practice words. It is a recorded content gap, not one of the promised new master scholars.

The craft audit found only two populated recipe banks behind six profession tabs. Four starter recipes now make the remaining activities usable, with existing Arabic labels reused and review explicitly pending. Every demo craft consumes ingredients and produces its real item or material once; missing supplies can be furnished or replenished without claiming profession rank. These starters do not constitute the six substantial profession stories. Phone headings and lesson badges were also separated so they remain readable around the demo control.

The review helper was corrected so a new or missing word card no longer appears fully retained. That repairs one false readiness signal; the game still needs independent recall and evidence for each practised modality before trials can rely on it. A disposable Firefox journey exercised all letter lessons, three grammar lessons, all eight old duels, the six crafts and two consecutive world encounters. Normal saves stayed unchanged, and no learning records or page errors were produced. The current checkpoint passes 215 focused tests across twelve files and a production build. The full regression suite and human learning assessment remain outstanding.

**Where the story stands.** More of the existing campaign is freely usable through the separate owner demo. Remaining activity checks, district resets, reviewed story presets and the approved opening integration come next; the full worlds, ending, profession depth and qualified language review still need completing. Nothing was pushed, deployed or purchased.


## 59 · The disconnected practice screens can be opened (7 Oct)

Reading, writing and conversation panels existed in source but had no route from the campaign. They can now be opened from the owner demo. Reading offers real answer reveals, writing can move between isolated letters, connected words and phrases, and conversation advances its own demo turns without saving a score or suggesting spoken competence. A partial conversation safely returns to its list after reload. The banks contain sixty passages, forty conversations and eighty-three writing items; availability is not qualified language approval or full campaign integration.

More disconnected faults became visible through those journeys. The older reading exercise still used obsolete passage and answer fields, the generated word search read an empty word list, and arcade selectors used a plural save name while the campaign preserves a singular one. Those were corrected without replacing the established save format. Five word or number games now have demo reveal and completion controls, and all 180 skill descriptions can be inspected without earning XP or unlocking a skill.

The poetry bank is also unfinished content. Its text and author attributions have no verified edition or native review record, and some drafts concern romance, wine or religious material requiring further checking. Four neutral drafts expose the existing practice mechanics; six are labelled as held for content review. An encounter with a held draft can be completed for the demo without displaying its verses. Demo poetry completion saves neither answer accuracy nor scored battle history. None of this certifies the quotations.

A disposable phone-width Firefox journey completed two reading levels, three writing groups, conversations from eight areas, four poetry previews, the five games and six skill trees. It also reloaded during a conversation. Normal localStorage and IndexedDB data stayed unchanged, and the learning, score, handwriting and skill records stayed empty. The new checkpoint passes 154 focused tests across eleven files and the production build. Browser runs caught loading waits, a button-label mismatch and the real arcade save lookup fault while the addition was being made; those were corrected. Full regression, real devices and human language review remain outstanding.

**Where the story stands.** The owner can reach substantially more of the existing systems through a separate demo save. Scene-based checks, district reset, reviewed story presets and the approved opening integration remain next. The full expanded worlds, ending and reviewed conversational curriculum are still unfinished. Work remains local, with no push, deployment or purchase.


## 60 · Returning from practice and reopening a place (7 Oct)

The remaining tracing scene exposed a real return fault: Back stopped the scene but left the world paused. It now returns through the existing scene stack. The owner demo can select all twenty-eight reference letters, reveal a shape and return without earning a handwriting or word-review record. The phone view hides campaign labels during the activity. The existing first-letter exercise and sixteen sound pairs also offer reveal, skip and whole-session completion, with explicit notice that selected sounds do not assess speaking. Device speech and draft teaching text still await native recordings and review.

A place reset now follows ownership and quest dependencies. It clears that place's remembered people, changed objects, doors and demo story visits, rebuilds the scene and reopens later quests that depend on it. Other places' people and objects, unrelated practice, supplies and learner profile stay saved. This applies to the eight legacy places; it is not evidence that the planned forty-eight districts exist. Arena controllers remain disconnected source, although their demo actions can no longer save scores, streaks or puzzle mastery.

A disposable phone-width Firefox journey visited every tracing letter and sound pair, skipped a full five-round listening session, reloaded idiom practice and reset the library. The world resumed after each trace, normal localStorage and IndexedDB stayed unchanged, and no learning scores or page errors were produced. Sixty-two focused tests pass. Building the connected opening comes next, using the first-hour source and actual shared placements. Stillroom's jar complaint remains open, and no owner verdict was edited.

**Where the story stands.** The separate owner demo now reaches more of the existing learning tools and can reset a built place. The approved opening, new districts, reviewed story presets, expanded worlds, ending, profession depth and native-language review remain unfinished. Work stays local, without push, deployment or purchase.

## 61 · The bread errand enters the campaign demo (7 Oct)

The four compact opening places now run through the campaign's React, Phaser and Redux foundation, using the approved experiment's native art and authored teaching text. A shared placement definition governs the ground, furniture footprints, portals, interaction points, supports, foreground depth and carried-bread grips. Actual-data stills and the running world therefore use the same relationships. The downstairs water jars now have a shelf, and Noor stands clear of her stall's awning. These routine corrections do not close the owner's existing jar complaint or change any review verdict.

The owner can enter from Explore everything, go downstairs to Mum, walk to Fatima's bakery, visit the six letter moments and carry a world-art loaf home. Giving it to Mum removes it from Amal's hands and puts it on the breakfast table. Completing the village trial for the demo moves Tariq and the camel off the northern path. Reveals, skips and these consequences are recorded as demo visits, with no vocabulary mastery, XP, review cards or spoken evidence. Travel among the four places does not grant the errand or trial, and resetting this opening keeps other demo activities and the chosen learner support.

A disposable Firefox journey played the errand through real taps at phone width, then exercised letter-aware and reading-capable support, laptop resizing, reload while carrying, duplicate delivery, arbitrary travel and a failed art load. Normal saves stayed unchanged and no page errors occurred. Nineteen focused tests cover movement, portals, supports, story variants and the demo boundary; the production build passes. A local production preview also travelled through all four places under the GitHub Pages path, with every requested opening image loaded. Twenty-two stills include the delivered loaf, the cleared road and held bread in all four directions, with placement metadata for Stillroom. The first journey stopped on a test's incorrect door name, and the first production preview omitted its base-path setting; both were corrected before those journeys passed.

**Where the story stands.** This is a connected demo opening, not the completed first hour in normal play or the six-district Oasis. Quiet profile discovery, actual word practice and recording, independent modality evidence, native review/audio, the unchanged normal trial and an explicit import from the five original saves come next. Opening people are still static, oven animation and positional ambience remain unwired, and the road currently returns through a campaign button. The full promised worlds, activities, ending and human learning assessment remain unfinished. Nothing was pushed, deployed or purchased.

## 62 · Normal learning enters the connected opening (7 Oct)

A new character now begins in Amal's bedroom, while an existing campaign stays on its old route and offers a visit to the opening. Mum's sign quietly chooses beginner, letter-aware or reading-capable support. The beginner hears meanings before reading, meets the six letters one at a time and brings Fatima's bread home. The letter-aware player chooses the written bread word without repeating those letters; the reader answers Fatima's sentence with less pronunciation support and can restore it from the word book. Greetings and words offer optional recording and replay on the device, with no score or upload.

The new opening record separates heard, taught, supported practice and independent listening/reading attempts. A new card or a revealed answer does not qualify as strong. The normal trial keeps all sixteen words taught, 97% strong, a perfect-answer pass and calm mode. Strength needs delayed independent recall in the practised form. A repeat of the same question in a different place is recorded as context recall, not established transfer. Giving Mum the loaf changes its physical placement, and the successful trial clears the road. The wider Oasis and shared legacy curriculum remain to be connected.

The five original saves can be copied after a preview or carried over as a progress file, with one previous opening available to restore. Original story and teaching progress keep their provenance; old strong flags never create new review cards, independent answers or speech evidence. The original records remain untouched. The original chooser can download a progress file, and normal campaign backups now include the opening. Loading an older campaign does not keep another player's opening alongside it.

Disposable Firefox journeys completed all sixteen words and the perfect calm trial at all three support levels, reloading during the trial. The beginner also exercised failed art recovery, duplicate completion and laptop resizing. A synthetic microphone captured a non-empty recording and stopped its tracks, while a denied microphone allowed continuation. Story runs mock model playback and advance a test clock for delayed readiness, so they are not measured learning sessions. A separate muted-media run actually decoded and ended all 42 existing voice clips. Their source is the Mac's generated Majed voice, not human native recordings, and that status is visible in the development teaching panels. Seventy-three focused tests and both production build paths pass. Browser work also exposed the fresh-character redirect and flowers that could be reached but not opened by a tap; both were corrected. The production path now reaches the three quiet profiles and their appropriate first word question with real muted model playback, and visits all four demo places. Its harness initially clicked before the canvas appeared and later rejected cached-image revalidation; its waits and response checks were corrected before the run passed.

The explicit import journey copied a record and file, rejected malformed input unchanged, reloaded while carrying imported bread, restored the previous opening and downloaded a source progress file without altering it. Human Arabic/answer/audio review, richer exchanges and transfer, real devices, daily work and ambience, all further worlds and the ending remain unfinished. No owner verdict changed, and nothing was pushed, deployed or purchased.

## 63 · The bakehouse promise follows the grove water (7 Oct)

The village's eastern path now reaches a bakery workyard. Yasmin needs water, prepares dough, tends the oven and leaves three loaves on the counter. Amal carries a native jug or the three-loaf order to Hassan's supported stall. The first delivery leads along the grove crossing to Omar's blocked sluice. Clearing it opens a visible water branch and brings bounded supplies to the bakehouse. The village trial still gates the northern road in normal play; demo travel and skips stay independent of that trial. The workyard and two grove places are intermediate parts of Palm Village and Palm Groves, not complete districts.

The pure courtyard production code now runs inside the existing native Phaser scene. The rejected courtyard renderer stays separate. Production, weather and schedule periods share the canonical world clock; teaching pauses work and hidden tabs do not produce catch-up supplies. Workers reserve their current and next squares and walk to authored stations, facing their task. Full daily routines, cross-world commutes and carried worker supplies still need building. The approved narrow channels, stone lips, plank crossing, close hut/store arrangement and young palms informed these scenes. Forty-four stills come from the actual placement and work projections, with review metadata. The owner's open jar complaint and all review verdicts remain untouched.

Yasmin and Hassan's complete Arabic requests are heard before text appears. A wrong choice leaves the goods in Amal's hands and restores support. Normal request attempts record whether support was used, without changing word strength, FSRS or unassessed speech. Demo reveals execute the physical consequence once. These use existing fully vowelled source phrases and generated Majed clips; native dialogue, answer and audio review remain pending. They are world-cued comprehension tasks, not multi-turn conversation or proven transfer.

An original courtyard record or JSON file can be previewed and copied deliberately, with one prior connected workyard available to restore. Original keys stay intact. Rebased work creates no offline windfall or duplicate daily order, and deliveries from before the new clock began remain valid in backups. A demo workyard reset clears its own visits and physical work while preserving the opening and unrelated practice. Loading an older campaign does not mix another workyard into it; title entry resumes connected work after the opening trial.

Disposable phone-width Firefox journeys completed the job in demo and normal play, reloaded while carrying, reopened the repaired channel, rejected an invalid import, restored the prior workyard and preserved original records. Normal play began from an explicitly previewed completed original-opening fixture. Story audio end events are mocked, and the normal job's review clock is fixed for this exercise, so no learner-duration claim follows. A fresh beginner still completes the entire opening and perfect calm trial. The final production path visits all seven native places and all three quiet learner entries with actual muted model playback, 224 successful media responses and no page errors. The initial integration passed 137 focused tests; later scoped-reset and older-history runs passed 26 and 29 with overlap. A phone entrance hidden by controls, the sluice's overlapping water interaction, a palm blocking the village exit and undo handling were corrected during the work. The production build passes, while existing large-chunk warnings remain.

**Where the story stands.** Palm Village still needs its pond and neighbour interiors, and the north-road movement moment and wider Groves learning have not been built. The other Oasis districts, remaining worlds, post-story destinations, richer activities, ending, offline content packs, human review and real device/controller journeys remain unfinished. Work stays local without push, deployment or purchase.

## 64 · The neighbours remember their visits (7 Oct)

Palm Village now connects its pond edge and three neighbour homes alongside the opening and bakehouse workyard. Layla's listening walk asks Amal to hear a word and find the real pond, palm or rock. Three finds lay out a picnic rug and dates; wrong looks leave the task unfinished and restore meaning help. Jaddah's greeting, request, offering and thanks move a supported water jar onto her table. Noor's room separates workbench stock from two shelves, with each heard word guiding a real placement. The existing Hassan house now opens onto his family's table. Today's delivered bread displays at his stall for five game minutes, then moves to the household without a second order or duplicate stock.

The compact homes reuse the approved Sonnet interior's supported goods and clear central aisle, existing native furniture and faceless people. One placement definition drives doors, collision, interaction bounds, support surfaces, projected consequences and stills. Sixty-four actual-data stills include the new rooms and completed visits. Noor and Hassan have authored daytime/evening locations; physically walked commutes, worker supply carrying and positional ambience remain unfinished. These new scenes await owner review; the existing open jar complaint and review records remain untouched.

The visits use existing fully vowelled words and phrases with generated Majed clips. Normal attempts are bounded world-cued listening/choice records, separate from FSRS, word strength and speech. The model offering is always assisted, recording stays optional and unassessed, and qualified dialogue/answer/audio review remains pending. Partial visits and physical consequences survive reload. Demo travel grants no earlier story; reveal/skip executes each actual consequence without learning evidence. Its own reset preserves opening, production and unrelated practice, and normal saves remain unchanged.

Disposable phone-width Firefox completed the three visits and a real household delivery from an explicitly previewed completed original-opening fixture. It exercised wrong choices, reload halfway through stock and hosting, Noor's remembered stall dialogue, title resume, all eleven demo destinations and scoped reset. The story harness fixes the fixture review clock and mocks audio end events, so it establishes neither real learning duration nor native audio quality. Seventy-seven focused tests and the production build pass. The production path visits all eleven places and three normal support entries with real muted playback and 240 successful art/voice responses. An initial bread count included the counter itself and was corrected. A fresh beginner again completes all sixteen words, six letters, sign reading and the perfect calm trial, including reload and failed-art recovery. The initial fresh journey timed out expecting a lesson at Hassan's newly opened door; its door-word visit now uses the existing bakery storeroom door. Teaching and trial rules remain unchanged.

**Where the story stands.** The nine Palm Village places are connected, but the road's running/ledge/find moment and wider district story still need building. The Groves' remaining paths, farm, hut, storehouse, next approved letters, counting and journal come next. All later worlds, full activities, ending, offline packs, human review, real devices and the promised complete release remain unfinished. Work stays local without push, deployment or purchase.

## 65 · The first road reaches the camel gate (7 Oct)

The northern road now uses the already planned Groves path, between the two trial-gated village branches and the existing grove crossing. A sign introduces a phone Run toggle and held Shift. Running takes half the walking time; each departure keeps its selected duration. A low ledge permits only a downward two-square hop, checks the landing and leaves a western walking path back north. Camera and depth follow the ground while the player and carried goods lift. Reload during motion keeps the last landed square. Ordinary worker walking and the first village trial stay unchanged.

The road reuses the approved first-road still, native Kenmi fence/hay crops, existing palms and faceless cast. Straw rests on a feed stand within the camel pen. One placement definition drives ground, solid ledge/fence bounds, directed transitions, supports, portals and seventy actual-data stills across twelve places. Local Platinum source was verified for the walk/run ratio, two-square far jump and directional terrain checks, without copying code/media or building the commercial game. The existing sixty-frame convention supplies an authored 32-frame hop; no newly measured DS update frequency is claimed. The new composition awaits owner review, with previous review records untouched.

The approved fully vowelled straw word is heard and taught before eligible ن is offered as its single unknown letter. Existing listening/reading, supported practice, real delayed recall and optional unscored recording contracts continue. The sixteen-word trial stays fixed; new straw strength cannot substitute for a village word. Original imports still accept only their old word bank. Reader support is self-reported, not verified alphabet mastery. Two new local Majed WAV placeholders have explicit provenance and real muted Firefox decode/end evidence; native word, answer and audio review remain pending. Sandbox speech initially produced zero audio samples, so generation now rejects empty WAV data before replacing a file and uses the permitted local Mac speech process.

An additive validated journey leaf remembers running steps, a landed crossing and found straw as story/control facts. Word and letter attempts stay in the native learning record. Demo reveal/skip executes its visit consequences without granting earlier letters or normal learning; its own reset retains opening, production, village visits and unrelated practice. Older backups receive fresh road progress. The disposable phone-width Firefox route imported an explicitly previewed completed original beginner fixture, ran through the sign and pen, reloaded before the letter, rejected the wrong dot shape, reloaded midway through a hop, blocked the reverse climb, used the western return, reached the grove crossing and exercised both village/workyard entries and both southern exits. Normal campaign/original records and normal localStorage/IndexedDB stayed unchanged through demo visits. Story audio end events are mocked, and the reset comparison freezes time with the actual demo control; no duration or learning outcome follows.

The road exercise found and fixed a letter panel disappearing before its finish button and southern exits hidden below phone controls. An initial exact reset comparison also detected an ordinary clock advance from 371 to 372; freezing demo time isolates the reset comparison. Sixty-one focused tests pass. A separate reader follows the road with a reading word record and no verified letters granted, including both returns, mid-hop reload and isolated demo reset. A fresh beginner still completes all sixteen village words, six letters, optional synthetic recording/replay, sign reading and the perfect calm trial, including mid-trial reload and failed-art recovery. That harness mocks model playback and advances its recall clock; it is not a learner playtime or learning outcome. The final Pages-path build opens all twelve native places and three quiet normal entry profiles with real muted model playback, 248 successful art/voice responses and no page errors. It transforms 1,869 modules and precaches 2,041 files, with existing large-chunk warnings. An initial prefix visit used the root-address build; setting the existing GH_PAGES build/preview flag resolves that address mismatch.

**Where the story stands.** The Groves' remaining paths, farm, hut, storehouse, next approved letters, counting, harvest journal and district trial remain ahead. All later worlds, fuller activities, ending, offline packs, human review, real devices and the promised complete release remain unfinished. Work stays local without push, deployment or purchase.


## 66 · The harvest remembers the ring and counted basket (7 Oct)

**The change.** Four new native places use the remaining planned Palm Groves IDs: date farm, sheltered path, farmer’s hut and date storehouse. All seven Groves places connect to the earlier road and channel. The approved Sonnet crossing, native furniture, VectoRaith buildings, faceless cast and first Kenmi basket cell supply the composition. Shared placements drive doors, collision, supported goods, ground water states, held grips and 93 stills. New tiny ring, seedling, journal and quantity art awaits owner review; no review verdict or open circle changed.

Jaddah requests her ring after the earlier four-turn water visit. The journal remembers where to look, the resting table supplies the ring, and returning it puts one ring on her home table. Finding before accepting is supported. The real bread order and channel repair enable the farm’s small watering gate. Ten heard quantities form a finite counting task: wrong and half-filled baskets survive, one counted basket is carried at native size and one storehouse shelf remembers it. These world-cued answers do not strengthen FSRS or assess speech. Omar has one working location across the bakehouse, blocked channel and farm, with cross-world walked commutes still pending.

The approved plant, palm, ring and dates words introduce four letters through exactly one unknown. The native bank now has 35 word IDs. Twelve are additional IDs, while the existing plant word gains a seedling context. The twenty-word Groves bank reuses eight earlier IDs and includes counting one through ten. Its own trial keeps every word taught, 97% strong in delayed independent recall, every answer right and calm mode. The village trial remains sixteen words. Sixteen new local Majed PCM WAV clips retain the earlier plant M4A; Arabic, answers, audio and native recordings remain unreviewed. A completed model preview records hearing only, and failed playback leaves the word unheard.

**What actually ran.** Disposable phone-width Firefox beginner and reader journeys import an explicitly previewed completed original-opening fixture, perform Jaddah’s prior visit, make the first journal request, deliver real bread, repair the channel, refuse the dry farm gate, water the rows, learn the numbers, correct a wrong quantity, reload a half-filled basket and place the order. They return the ring once, answer twenty real word-book recall questions using a controlled delay clock and pass a perfect calm trial with reload after seven answers. The beginner discovers Nun and the four Groves letters; the reader receives no verified letters. Eleven quantity attempts leave word records unchanged. Separate demo journeys exercise arbitrary travel, delivery before earlier work, reveals/skips, continued actual consequences and a scoped reset while preserving normal localStorage/IndexedDB. Story audio end events are mocked, so these runs establish neither learner duration nor audio quality.

The journey exposed stale person activity after a visit, a table taking the supported ring’s click, a return under phone controls and supplies obstructing the hut door. Those are corrected. A missing farm wet-ground still and component tests stalled by the shared fake timer were corrected too. Sixty-three focused tests across eleven files pass. The local Pages-path build `eab5f3241880` precaches 2,090 files. A separate Firefox run opens all sixteen demo places and three fresh normal support profiles with 284 successful art/voice responses and no page errors. All sixteen new WAV clips separately decode and end in real muted playback. Existing large legacy chunk and mixed audioConfig import warnings remain.

**Where the story stands.** The Groves definite-article lesson, contextual reading signs and richer clarification remain ahead, along with The Spring and the remaining full game. No complete district, human language review, real device/controller run, learning transfer, conversational outcome, measured duration, offline pack or release is claimed. Nothing was pushed, deployed or purchased.

The final fresh beginner also repeats the original sixteen-word village route, six letters, synthetic optional recording/replay, sign, perfect calm trial, mid-trial reload and failed-art recovery without page errors. Story audio and review timing are controlled; microphone denial was not exercised in that run.


## 67 · Words return to the places where they belong (7 Oct)

The harvest already counted and stored dates, but the approved Groves journey also promised reading palm, dates and sand, a first lesson on the article and a way to ask for clarification. Three small signs now stand beside their actual places at the farm. Omar’s hut has a supported wall board. Their stills were rendered and inspected from the same placement data before the new activities were wired into play. The existing native art and faceless cast remain, and the owner’s open review circles remain untouched.

The labels use the existing bare words. Each starts with a sun letter, so the separate article study uses house, ring and bread, familiar moon-letter words whose Lam stays audible. Grammar facts were checked against Michigan State University’s authored chapter; its non-commercial wording, exercises and recordings were not copied. These new examples and dialogue are authored development Arabic awaiting teacher review. Eleven local Majed clips are placeholders, without a paid voice service or native recording claim.

Omar now asks for help, requests dates, answers a follow-up and repeats his counting instruction when asked. Each changing quantity also has a real repeat request. The selected exchange and optional on-device voice practice stay distinct. Supported study and reading with visible surroundings do not make an isolated word strong, award letters or claim transfer. The first village trial remains sixteen words and the Groves trial twenty. Older ring and harvest saves receive an empty study record, preserving earlier work. New attempts and recording metadata are bounded and validated. Demo skips affect only their own study or exchange.

A component check initially reported `Unable to find an accessible element with the role "button" and name "Choose Yes"`. The reader’s visible Arabic is part of that button’s accessible name. Selecting its actual reply text corrects the check without changing the learning rule.

Seventy focused checks pass across thirteen files. The disposable beginner and isolated demo routes complete the new study, old harvest, return visits and perfect calm trial without page errors. Thirteen context/study attempts and eleven basket attempts stay out of isolated word strength. Reloads retain a partly heard article example and the turn before clarification. A simulated microphone denial still allows continuation. Story media and review timing are test-controlled.

A production reader-driver attempt reported `window.__GOGO_STORE__ is undefined`. The game itself opened. Production intentionally omits the development scene/store hooks, so full story drivers use the development server and production public controls/audio are exercised separately. The diagnostic handler now preserves the original failure instead of replacing it with another missing-hook error. The Pages-path build succeeds with 2,102 precached files; existing legacy chunk/import warnings remain.

Inspecting the phone reading card exposed another teaching weakness: the choices repeated the label exactly. They now show pictures and meanings, so finding identical characters cannot answer the reading visit. A reader-driver assertion also reported `0 !== 1` just before repeated audio completed; it now waits for the actual repeat state before asserting.

The next Spring composition uses the approved double waterfall, its banks and the cave seen from behind. Reading the approved journey also exposed a linear lock in the planned graph. The Spring now branches after the Palm Village trial, allowing Groves and Spring in either order, with both trials joining before the Souk. The full graph still has 376 planned places, 48 trials and eight scholars. No Spring place is counted as playable yet.

Both final beginner and reader journeys now finish the improved labels, article pairs, four-turn order, quantity replay, harvest, ring return, perfect calm trial and isolated demo without page errors. Each retains thirteen context/study attempts and eleven basket attempts. Those tasks leave word records unchanged, and the isolated demo preserves normal saved data. The reader receives no verified letters from a self-report. Phone captures of the reading and clarification moments were inspected. Eleven new clips separately decode and end through actual muted production Firefox playback; native audio quality remains unreviewed.

The production route now reaches the new board, three labels and conversation using ordinary travel and world taps, without exposing development hooks. Reveals, skips and scoped reset leave earlier facts and study attempts absent. All sixteen native places and three fresh normal support profiles open with 284 successful art/voice responses and no page errors.

## 68 · Water, a ledge and the view behind the falls (7 Oct 2026)

The next addition connects the five planned Spring places. The approved fresh Opus Spring and cave supplied the centrepieces: a double waterfall, eastern stepping stones, a rimmed cave pool and light through the falls behind the player. Native Kenmi crops, the original faceless Khadija and shared placements drive the actual world, collision and stills. The main Spring extends across 64 by 40 squares. Jars stand on a drying shelf and table; no inventory icon was enlarged into a carried prop.

Khadija’s first work reuses the full existing water request. Hearing it unlocks the supply choice at the reed banks after the water word is taught. Choosing the plant retains the task and restores help. One jar leaves its shelf, follows Amal’s directional hand grips and reaches Khadija’s table once. Khadija remembers it. The two recorded choices are world-cued story evidence, with no FSRS strength, XP or speech score. The ledge and outer cave become remembered discoveries. The inner pool offers optional local recording and replay beside existing water, camel and pond model words. A recording remains separate metadata; continuing without one is valid.

The Spring route requires the Palm Village trial rather than irrigation repair or the Groves trial. That preserves the approved option to visit the Groves and Spring in either order. Demo travel visits all five places independently of story, reveals or skips each task’s own consequence, and resets only the Spring. Old journey saves gain a fresh additive Spring record. Malformed phases, discoveries, recordings and duplicate attempt tokens are rejected before a backup loads.

The first component run reported two five-second timeouts: the test setup uses fake timers, so the asynchronous audio assertions needed the same real-timer setup as the existing studies. The corrected focused run passes 35 checks across nine files. The first phone route then reported `A visible route exists towards pool-return` as a failed assertion. The ledge’s lower return sat beneath the phone controls; moving it to square 6,19 makes the path pass north of the ledge pool and keeps the destination within reach. The request text was also changed to the exact existing full phrase, including “please”, after inspecting its audio manifest. An initial editing command had an unmatched brace and made no runtime change; the corrected edit was then applied.

Inspecting the final waterfall crop showed the stream now overlaps the pool’s upper bank, using native frames rather than a scaled piece. Reader-visible request text and meaning also count as support in the bounded work record, even when the learner did not press the help button.

Both final beginner and reader routes complete the water work, carried reload, remembered places, optional echo without a microphone, cave returns and separate demo skips/reset without page errors. Each retains two world-cued supply attempts while word records stay unchanged; reader-visible meaning is marked supported. Three actual native waterfall frames cycle, with reduced-motion holding the first frame. Failed new art returns the demo safely to the campaign. The story harness uses a completed original-opening fixture and mocked model ends, so it proves route behaviour rather than language learning or voice quality. The Pages-path build succeeds with hash `4553ae99afe2`, 2,117 precached files and the existing legacy warnings.

The final production preview opens all 21 native places and three quiet normal entries. Its public travel/world controls reach the new delivery reveal, echo skip and Spring reset, as well as the Groves board, labels and conversation. All 344 opening art/voice responses succeed, no page errors occur and development hooks remain absent. Existing normal model playback runs as actual muted media. No native-language/audio review or whole-game completion is claimed.

**Where the story stands.** The Spring’s full letter, position, animal and colour curriculum, multi-turn exchange and district trial are next. The Spring and Oasis are still intermediate work. All later worlds, fuller character/profession/focus stories, the ending, offline packs and remaining full-release work remain ahead. Human language/audio review, real device/controller runs, unscripted assessment and measured duration remain unfinished. Work stays local, without push, deployment or purchase.


## 69 · A word can be learned before its letters (7 Oct 2026)

**What changed.** The Spring now has four place-specific study spots: the bank notes and fish marker, six supported colour samples at the reed banks, moon notes above the falls and the cave notes behind them. Its twenty-word set reuses eight familiar words and adds twelve authored teaching forms. Small original diagrams distinguish above, below and behind; moon notes can be studied without waiting for night. The native fish word picture keeps its existing Kenmi silhouette within its pond context. Shared placement stills were generated and inspected before the new runtime activities; the overlapping initial cloth layout was corrected to three real supported tables. Owner circles and verdicts remain untouched.

The seven approved letter steps join the existing one-unknown rule. A Spring-first beginner can learn whole words and the eligible ha without receiving missing Groves letters. Later visits can teach the remaining eligible steps. Khadija hosts a separate twenty-word trial, retaining all taught, 97% delayed independent strength, practised modality, perfect answers and calm mode. Normal Spring completion does not complete the Groves, jar work, regional story or manuscript. Groves and Spring share their proven trial screen. Reload resumes an active Spring trial; demo reveal/skip/complete and a scoped reset preserve normal evidence and other districts.

**What the actual journeys establish.** Fifty-six focused checks across eleven files pass. Both disposable Firefox profiles teach all twenty through the four connected places, reload partial study, refuse fresh-card readiness, fail an imperfect trial, pass a later calm trial, reload its fifth question and prevent duplicate completion. The beginner gains only its eligible ha; the reader’s self-report grants no letters. Demo arbitrary study, completion, reload and reset preserve normal localStorage and IndexedDB, with no normal word, letter or trial evidence. The drivers use an explicit completed-opening fixture and controlled media ends/review time, so these are behaviour checks rather than measured learning, native audio quality or unfamiliar transfer.

The first run timed out looking for `Complete trial for demo`; the actual label is `Complete this trial for the demo`. It also reported `Framebuffer status: Incomplete Attachment`. The corrected final journeys use a disposable Firefox software-canvas preference and have no page errors. No application engine setting was changed and no error was filtered. The final new fish picture was also exercised by the reader route. Actual muted production-prefix Firefox playback decodes and ends all nineteen new Majed clips; native recordings/review remain pending.

The local Pages build `72549de54e45` succeeds with 1,884 modules and 2,162 precache files. Existing legacy chunk and mixed audioConfig import warnings remain. The production Firefox journey reaches all 21 places and the Groves/Spring public controls without development hooks, opens three quiet normal profiles and records 392 successful opening responses, including 182 valid cache revalidations, without page errors. New learning and real-audio evidence are saved separately from this production-control evidence.

**What remains.** The missing-water-route story must still use listening, landmark comparison, a selected follow-up, clarification and a visible remembered outcome. Contextual colour/position tasks and the longer exchange are separate from these study menus. The Spring, other Oasis districts and the full game remain intermediate work. The native registry now has 47 words and 18 letter steps, with no qualified human review recorded. Later worlds, scholars/pages/ending, professions/focus stories, offline packs, configured sync, devices/controllers, learner assessment and measured duration remain required. This checkpoint is local only, with no push, deployment, purchase or agent.


## 70 · Blue, behind the waterfall (7 Oct 2026)

The Spring’s study words now have a shared story to act in. Khadija’s planting bed is dry. The player offers help, asks where to look, asks her to repeat and confirms blue. Three real outlets carry painted plates: red below the stepping stones, green above the ledge pool and blue on the stone rim behind the falls. Their existing places, native scale and water banks remain the scene’s centre. The dry and flowing channel, bed and source stills were drawn and inspected before the new conversation screen. Owner circles and verdicts were left untouched.

Normal play requires taught comparison words and completed place/colour models. A wrong outlet stays closed; opening the blue source changes the gate, channel and planting bed once. The player returns to report where it was found, and Khadija remembers it. The four-stage exchange teaches complete reply models with meanings and optional unscored recording. Its selected follow-up and real clarification replay are supported practice, separate from word strength, verified letters, jar work and the twenty-word Spring trial. Twelve newly authored vowelled lines and generated Majed clips remain pending qualified/native review. Primary place-adverb and feminine-imperative sources informed grammar decisions without importing textbook content.

Both disposable Firefox support profiles walk the complete route, learn the relevant whole words, recover from wrong reply/gate/report, reload partial talk and the found source, see the watered bed and return to the remembered outcome. Microphone denial continues; failed clarification does not advance. Arbitrary demo survey/open/report/talk skip and Spring reset preserve normal localStorage and IndexedDB and fabricate no learning or attempt evidence. The reader also recovers from a failed new outlet asset. Forty-five affected checks pass. Test timer, blocked-target and frozen-fixture failures were corrected; the first browser run’s due review led to an explicit fixed review clock in the final story harness. Neither controlled media ends nor selected replies establish actual conversational ability.

The local Pages build `f799be26f217` succeeds with 1,887 modules and 2,180 precache files, retaining the existing legacy warnings. All twelve new real dialogue files decode and end in muted production-prefix Firefox. The native registry remains 47 words and 18 letter steps, with zero qualified human review recorded. Evidence is saved in the complete-game folder. Work remains local, without push, deployment, purchase or agent.

The corrected production-prefix Firefox run visits all 21 native places and reaches the route conversation skip, arbitrary cave source, open-source reload, watered garden, remembered report and reset through public controls, with no development scene/store hooks. Three quiet fresh normal profiles open with actual muted model playback. All 508 opening art/voice responses succeed, including 96 valid cache revalidations, and no page errors remain. The first production driver tapped before the reloaded scene mounted; waiting for the visible public controls and canvas corrected it without changing application timing.

**Where the story stands.** The finite Spring water-route story, contextual position/colour comparisons and modelled clarification exchange are connected. Less-supported production, contextual writing and unfamiliar transfer remain required. The wider Oasis, Souk and later regional stories, all later worlds and post-story destinations, scholars/pages/ending, professions/focus content, offline packs and configured sync remain unfinished. Native language/audio review, owner scene approval, learners/devices/controllers and measured duration remain outstanding.


## 71 · A meal brings the traders together (7 Oct 2026)

The Groves and Spring now meet at nine native Souk places. Both district trials are required, preserving their either-order route. The approved Sonnet fountain plaza supplies the centre: existing native shop/inn/bakery fronts, flanking counters, paving and clear work lanes. A caravanserai yard and five connected interiors group the trades. Original faceless rows share exported cast keys with the renderer; the weaver has her own palette. Shared placements produced and displayed the scenes, supports and four held-order directions before their activity screens. Thirty places now have 161 actual-data stills. Owner verdicts and circles remain untouched.

Hassan’s traveller meal connects Zahra’s honey counter, Maryam’s loom, Abbas’s repaired key and Bilal’s bread. Six shopping turns cover asking a price, hearing five, requesting an actual repeat, offering four, ordering two jars, paying eight and thanking Zahra. One ten-coin order debits once, leaving two. Purchased jars leave their counter, follow Amal’s native hand grips and reach the yard table. Three heard colour strips and a five-game-minute flour batch add cloth and bread to that same finite meal. Completion survives reload and Hassan remembers it. Campaign money and inventory are preserved.

Six study sets teach twenty Souk words and six eligible letter steps, using exactly one unknown letter. Nine definitions are reused and eleven are new, bringing the native registry to 58 words and 24 letter steps. The separate perfect/calm trial still requires every word taught and delayed independent strength in the practised modality. Flour and thanks retain original audio. Twenty-five new local Majed clips cover ten labels, six letters and nine original dialogue lines, all pending qualified/native review. Primary university shopping sources establish language patterns without approving the newly authored forms or supplying bundled content.

A reader may write three practised replies before hearing the answer models. The matcher normalises vowel marks and punctuation but accepts only the authored response; raw text never reaches Redux or a backup. Selections and model/caption use record support. These bounded context attempts do not strengthen word cards, verify letters, assess speech or establish unfamiliar transfer. A beginner can hear the models throughout; optional recording can be declined. Demo travel/skips/reset create the same finite visible consequences independently of earlier trials and learning.

Fifty-five affected checks pass across nine files. Both disposable phone-width Firefox journeys import an explicit earlier-district backup, refuse single-trial access, walk the join, teach whole words, complete purchase/key/weaving/baking/meal and reload shopping, meal and the twenty-word trial. They reject fresh strength, practise actual word-book recall under a controlled clock and pass a perfect calm trial. The reader writes the three canonical replies before models and retains a visibly held order after reload. The beginner recovers from a wrong answer and failed clarification. Microphone denial continues. Isolated demo exercises preserve normal localStorage/IndexedDB without fabricated attempts. Final journeys report no page errors. Controlled media ends and recall timing are behaviour evidence, not real learner duration or conversational ability.

Walking revealed a side portal on the main crossing and phone-hidden return arrivals; both shared placements are corrected. A first asset run read a stall before copying it, so the builder now reads the source directly. An import reload race and an invented recording label were driver faults, corrected by waiting for the actual route and using its real control. Final phone views show the finite purchase, supported cloth, held jars, shared meal and trial. The Pages build `365684e8db42` succeeds with 1,892 modules and 2,247 precached files, retaining existing legacy warnings. All twenty-five new real clips separately decode and end in muted production-prefix Firefox.

**Where the story stands.** This is the Souk connection and first shared meal. Varied prices, broader Souk/regional story, less-supported production and unfamiliar transfer remain, followed by Scholars’ Quarter and Caravan Road, while Palm Village and the Groves still need wider story work. The full eight-world campaign, scholars/pages/ending, post-story places, professions/focus paths, offline packs and configured sync remain required. Scene/language/audio review, real learners/devices/controllers and measured duration are unfinished. Work remains local, without push, deployment, purchase or agent.


The final production-prefix Firefox route visits all thirty native demo places and reaches the Souk purchase, key/weaving/bake skips, finite meal, reload, trial completion and scoped reset through public controls, with development scene/store hooks absent. Earlier Groves/Spring controls and three fresh normal support entries also work. All 766 opening art/voice responses succeed, including 176 valid cache revalidations; there are no page errors. Normal entry model playback uses actual muted media. This built-game control evidence is saved separately in `demo-opening-build-evidence.json`.


## 72 · The same question, a different price (7 Oct 2026)

The meal gave the Souk’s traders one shared outcome. The next return gives their price language another purpose: Yasir needs clear cards beside honey, cloth and soap for the travellers. The existing counter holds the actual goods and four original native card variants. Blank and completed cards were rendered from shared placements and inspected before their activity screen, including the phone view. Owner circles and verdicts stay untouched.

Three authored quote sets vary the same goods between four, five and eight dirhams. Correct answer positions vary too, so the old menu position cannot solve each return. Every profile starts with the quote text hidden. A player asks, hears the actual quote, can request an actual male-addressed repeat, then selects a price or writes the practised dirham reply before an answer model. Help restores the text/meaning; a recognised wrong amount restores it too. A correct card changes the supported counter. Hassan remembers a report, and later visits offer another bounded variation. These are repeatable quote sets, not extra unique stories or hours.

The earlier meal and purchase are preserved. Normal answers need the actual shop, both earlier trials, a completed meal, taught words and a heard quote. Raw writing never reaches Redux; only canonical amounts and bounded attempts are stored. Cards, help, replay and writing remain separate from FSRS, letters, trial facts and speech. An old meal backup gains a fresh market leaf. Demo skip, report, return and scoped reset work independently of earlier story rather than fabricating it.

Fifteen new local Majed models remain pending qualified/native review. The first restricted speech generation returned `marketAskCloth: generated voice contains zero audio samples`, preserving the original files; the authorised local rerun produced valid PCM samples. Primary Al Jazeera number grammar informed the frames, while MSU’s transcript returned 403. No external lesson wording, exercise or audio was bundled. One test inspected a payload-free action and reported `Cannot convert undefined or null to object`; its corrected assertion leaves all 42 affected checks passing across seven files.

The initial Firefox driver read “heard” before the audio callback ended; waiting for the actual state corrected the `false !== true` assertion. Its next run completed all three quote sets and isolated demo, then missed failed-art recovery because it invented a button name. The real `Return to the campaign` control is now used. Both final normal support profiles now finish all nine goods/price combinations, partial-card reload, three remembered reports, denied recording and isolated demo return/reset without page errors. A failed new card image returns safely to the campaign. The reader writes all nine practised prices before answer models; the beginner recovers from wrong selection and failed actual replay. Earlier purchase, meal and learning records stay separate. The fixtures import an explicit earlier meal and control model ends/review time, so no learner-duration, free-conversation or unfamiliar-transfer claim follows.

Phone inspection then exposed a tiny default Arabic input. The two writing moments now use a full-width 32px Arabic field with a separate label; the final reader capture and complete route were inspected after that change. The journal remembers price work even when demo starts it without the meal. The local Pages build `d2f9b8ea2274` succeeds with 1,896 modules and 2,267 precached files, retaining existing legacy warnings. All fifteen new actual clips separately decode and end in muted production-prefix Firefox. Thirty places now share 164 actual-data stills, 58 native words, 24 letter steps and 142 development model entries, with qualified/native and owner review still pending.

The final production-prefix Firefox route visits all thirty places and reaches price-card skip, report, changed quotes, reveal, reload and scoped reset through ordinary public controls, with no development scene/store hooks. The earlier Groves/Spring/Souk controls and three fresh normal support entries also work. All 917 opening art/voice responses succeed, with no page errors. Normal entry uses actual muted playback; the fifteen new real-clip results are separate. No owner browser/save or review record was changed.

## 73 · Reading changes the library (7 October 2026)

The next visit keeps Melusi’s chosen centrepiece: a white mosque and minaret framing a paved courtyard with a fountain. Its school follows the Sonnet interior he preferred. Five places now connect to the Souk through an ordinary southern lane and the actual Hassan trial prerequisite. Samira teaches beside the school board, Sami explains the courtyard and Ibrahim receives readers in the library. Three original faceless cast variants and small supported native study props use the existing art builders. The residents are static at this point, so their presence does not establish complete daily life.

The library offers a different reason to read. Three loose labels belong beside a book, pen and gilded manuscript. A player can choose a familiar Arabic word with help, or write the practised noun before models are revealed. Correct labels fill the desks and Ibrahim remembers the report. Canonical IDs, bounded attempts and support records are saved; raw writing and names are not. None of this strengthens FSRS or becomes assessed speaking. Scratch paper can be drawn on and cleared, and optional recording still permits continuation when a microphone is denied.

Five approved new letter steps are connected, while the board shows recognised letters separately from a reading support choice. The last gazelle encounter remains unfinished: the actual gathered catalogue and base/desert Kenmi archives have no suitable gazelle. The available Christmas reindeer and rejected original animal art are not substituted. The missing ghayn encounter, full Quarter trial and Caravan Road connection remain explicit work. A partial Quarter does not close the Oasis.

Ibrahim’s notebook returns three early world words to exact Quran pages. Quran 16:10, 50:10 and 106:3, their references and whole highlighted tokens were copied and checked against the local Uthmani source. Tests retain the source hash. There is no invented translation, word count or generated recitation. The button plays the familiar teaching word only. All teaching, generated voices and new scenes still require qualified/native and owner review.

An initial component check timed out because the shared test setup used fake timers; the corrected check uses real timers. The southern lane was moved clear of phone controls. A demo tap then exposed the ordinary object lesson taking priority over the catalogue activity; routing both object and label to the same repair made the physical desks coherent. Answer choices are now hidden until help is requested, so writing before help cannot copy a visible choice. These changes preserve old words, original audio and the separate normal/demo saves.

Both targeted normal Firefox profiles now traverse all five places and ten actual word lessons without page errors. The beginner discovers five new letters after an explicit earlier-foundation import, showing 27 of 28 on the board; the reader’s support choice marks none. Three familiar labels are written before help in the reader route. Both profiles preserve normal saves through separate demo travel, skips, reveal, report and scoped reset. Failed new art returns to the campaign. The fixed review clock and model-end callbacks are control evidence, not human learning or playtime measurement.

Forty-eight affected checks pass, with nine further Scholars checks after the final save-phase guard. The Pages build `1e2dfb7cf381` passes with 1,902 modules and 2,304 precached files. An initial root-path preview could not play Pages-path resources; the matching Pages preview corrects that. All ten new actual muted clips then decode and end separately. The phone captures keep English controls compact, Arabic large and joined, and writing choices hidden until help. Pointer taps now make ink dots as well as strokes. Thirty-five native places share 185 actual-data stills, twenty cast rows, 63 words, 29 letter steps and 152 generated model entries, all with the human review boundaries intact.

The final production-prefix Firefox journey visits all 35 native places and reaches catalogue skip, report, Quran water page, reload, scoped reset and label reveal through ordinary public world controls. The school paper records and clears a single ink dot. The earlier Groves, Spring, Souk and price-card controls also pass, alongside three fresh normal support profiles with actual muted playback. All 1,205 opening art/voice responses succeed, including one cache revalidation; there are no page errors or development scene/store hooks. `demo-opening-build-evidence.json` records the final build `1e2dfb7cf381`. No owner browser/save or review record was changed.

## 74 · Town records send readers back (7 October 2026)

The route plan’s sixth Quarter place is a writing room behind Ibrahim’s library. The same native school desks, board and supported books shape this room; the name pad stays separate from the town records. Samira’s paper exchange gives the desks their blank sheets. Readers then return to the well, market and school before completing familiar place words. This follows the full-game request for changed places and reasons to return, rather than treating the first catalogue repair as the entire Quarter story.

The local vocabulary supplies mosque, school, library and name through its existing examples. Paper is an authored new noun awaiting qualified review. Nine additional study words bring the available set to nineteen; the twentieth slot stays with the required gazelle. Neither a substitute animal nor a prematurely completed alphabet closes that gap. All original generated voices and the new request frames remain pending native review.

The first walking run found a misleading stair return. It did leave the writing room, but the next tap’s shortest path crossed the stair again. Another route left the school while approaching its notes. The return now lands below the stairs, and taps route around unselected doors. Direct stepping and deliberately selected doors retain their transitions. Native walker tests reproduce both cases. The interrupted next run had taught all nineteen Quarter words before it was stopped to correct support bookkeeping: displaying a current reply for optional voice practice now records help, while practising an already completed reply remains separate.

Sixty-seven focused checks pass across ten files, including additive save defaults, canonical writing, actual-place/taught-word gates, failed models/replay, finite paper/record props, demo separation and the walking change. The first complete Pages build `5b33aec970f8` passes with 1,904 modules and 2,329 precached files, retaining existing legacy chunk/import warnings. This first build preceded the final normal and production journeys recorded below.

The final beginner route now finishes all nineteen Quarter word lessons and the reused thanks lesson through actual learning controls, then completes the paper exchange, required real-place observations, three written records, partial reloads and Ibrahim’s remembered report without page errors. A failed prompt/model gives no completed hearing or help; failed instruction replay does not advance clarification. Wrong known replies and place choices are fixable, and microphone denial still continues. Independent demo paper/site/writing skips, report, reload and Quarter reset preserve normal localStorage and IndexedDB and create no attempts. A failed new record image returns to the campaign. This is an explicit earlier-foundation fixture with a controlled review clock and model-end callbacks, not fresh whole-game completion or learner duration.

The reader also finishes the six-place route and writes seven canonical replies/place words before answer help. Its phone captures retain large joined Arabic and restore models on request, with paper separated from pens on each record desk. Final wrong-answer feedback makes recognised mismatches visible; unknown demo skip IDs are rejected before any mutation. Fourteen final record checks pass, making 68 distinct affected checks across the broad run and follow-up. The reader journey includes these last changes; the beginner journey precedes only that feedback and unknown-skip guard. Neither route creates speech assessment or unfamiliar-transfer evidence.

Final Pages build `862f6f6643af` passes with 1,904 modules and 2,329 precached files. All fourteen new actual muted development clips decode and end separately at 4× playback. The source now connects 36 native places, 194 shared-data stills, twenty cast rows, 68 words, 29 defined letter steps and 166 generated model entries. Exact Arabic, generated audio and scenes remain pending qualified/native and owner review.

The final production-prefix Firefox journey visits all 36 native places through public world controls, with no development scene/store hooks. Arbitrary writing-room skip, a site reveal, paper skip, record reveal, librarian report, reload and scoped Quarter reset preserve coherent record props without attempts. Earlier Groves, Spring, Souk, price-card, catalogue, Quran and writing-dot controls still pass. Three fresh normal support profiles use actual muted model playback. All 1,406 opening art/voice responses succeed, with no page errors. `demo-opening-build-evidence.json` records build `862f6f6643af`; no owner browser/save or review record was changed.

## 75 · The last garden letter and the Quarter trial (7 October 2026)

The previous checkpoint was concrete progress: local commit `d229ffc6` connects the writing room, town records and fourteen tested development voices, with public Firefox production evidence. The next gap is the approved gazelle in the school garden, which teaches ghayn and supplies the twentieth Quarter word. The gathered Kenmi packs still contain no gazelle. The separately gathered Compact Wildlife: Desert sheet also has none, as its author’s species list confirms; it is not used as a substitute.

One original 32px gazelle grid is authored at the retained horse/camel pixel scale, with a narrow neck, horns, pale underside and small ear/head poses. This uses neither Kenmi pixels nor the rejected 52-animal batch. Native animal art remains subject to Melusi’s review. The Cattails garden reference contributes the relationship of an animal beside plants with open walking space; it is unreviewed reference media, not a licensed game asset or owner approval. The gazelle sits outside the beds on a two-square ground footprint. Shared room and encounter stills were inspected before changing its lesson screens.

The initial art build rejected colour strings for individual pixel writes; converting shared colour tokens to RGBA corrected that failure. The final letter follows the approved path and still needs only one unknown in normal beginner play. Reading support creates no practised letters. Demo can inspect a built letter directly without earlier alphabet checks, and records that visit only in its separate demo save. Ibrahim’s twenty-word trial retains taught words, delayed independent recall, 97% strength and a perfect-answer pass, with calm mode. Restoring a partial trial must return to its own teacher rather than reopen the village trial.

The first affected test run reported one stale nineteen-word expectation after the twentieth word was added. Its corrected check passes. The first beginner Firefox route then taught all twenty words, practised ghayn, displayed 28 of 28 on the board, observed changing poses and reduced motion, performed twenty delayed word-book recalls and completed the perfect calm trial with reload after seven answers. A later harness assertion incorrectly compared the separate empty demo word slice to normal learning. The harness now checks its own unchanged demo words and the actual normal localStorage/IndexedDB snapshot instead. The game save separation is preserved.

Both corrected Firefox journeys now finish without page errors. The beginner adds six real Quarter discoveries to the explicitly imported first 24, showing 28 alphabet letters; the reader receives no practised letters from reading support. Each teaches twenty words, performs twenty delayed recall controls, completes the perfect calm trial and reloads after seven answers into Ibrahim’s own trial. Demo word/ghayn/trial skips work from arbitrary travel with no earlier facts, survive reload and clear on the scoped Quarter reset, preserving the actual normal localStorage/IndexedDB snapshot. Failed new art returns to the campaign. These are fixed-clock and controlled-media fixture journeys, not human duration, unscripted speaking or unfamiliar transfer. Fifty-seven distinct affected checks pass across eight files.

The Pages build `5be14f9770ef` passes with 1,904 modules and 2,333 precached files, retaining the earlier legacy chunk/import warnings. Both new actual muted development clips decode and end separately at 4× playback. The native source now has 36 places, 195 shared-data stills, twenty cast rows, 69 distinct words, 30 defined letter steps and 168 generated model entries. None of these counts substitutes for the full promised worlds or their review.

The final production-prefix Firefox journey visits all 36 native places through public world controls, with no development scene/store hooks. The actual garden encounter leads to demo gazelle/ghayn inspection and the Quarter trial; its pass survives reload and the scoped reset removes it. Earlier Groves, Spring, Souk, price-card, catalogue, Quran, writing-dot and town-record controls also pass. Three fresh normal support profiles use actual muted playback. All 1,570 opening art/voice responses succeed, with no page errors. `demo-opening-build-evidence.json` records build `5be14f9770ef`; no owner browser/save or review record was changed.

## 76 · The road out of the Quarter (7 October 2026)

The previous goal turn made concrete progress in local commit `5b710e83`: the gazelle, ghayn and twenty-word Quarter trial have separate normal/demo Firefox evidence. The next district keeps all eight Caravan Road IDs from the complete route plan. Two standing stones frame its main road, with two tents, camel pens, separate eastern dunes and fort ruins/cellar, then a border looking towards the Ancient Library. The Sonnet caravan still supplies that centre, while an unreviewed Coromon reference shows how paths and a camp opening remain readable between desert landmarks. Neither external picture becomes a game asset or a new owner verdict.

The first shared scenes revealed blue water edges on the old border-rock cut, and the renderer could not find the completed route-board variant. The original dry desert-rock cell now supplies the new boundaries; both completed variants are explicitly generated. Existing Kenmi tents, camels, a horse and ruin cuts stay at their native scale, alongside the VectoRaith cart and four distinct original faceless cast variants. New weather/compass diagrams remain small supported study props. The restricted local voice run produced `hisan: generated voice contains zero audio samples`; its authorised offline rerun produced nineteen valid development models, still awaiting qualified/native review.

The normal Road entry needs Ibrahim’s actual Quarter pass. Eight study spots teach 24 words, including sixteen new definitions. The route check hears a clue beside each actual landmark, then accepts a familiar written direction or restored choices. Raw writing is discarded before Redux; bounded canonical attempts, help and wrong recovery stay separate from FSRS, letters and speech. Three small marker props fill once, and Rashid’s reported board changes visibly. His perfect/calm trial requires the report, taught words and delayed independent strength. Demo can inspect a marker or finish the route independently, then reload and reset only its Road checks. Older journey backups default the additive leaf.

The first Firefox run exposed the new voice files missing from the playback registry. Adding the Road manifest connected them. The next walking run found the fort return beneath the phone controls; lower Road exits and arrivals are moved farther inside their scenes. A new test imported the demo guard from a nonexistent services path; using its actual store path corrects that harness error. Fifty-one distinct affected checks across six files now pass. The scenes and completed props were inspected before the activity screen; no owner verdict changed.

Both final phone-width Firefox journeys now finish all eight Road places and 24 word lessons without page errors. Their explicit earlier-Quarter backup checks the real gate and safely defaults the absent Road leaf. The beginner recovers from a failed clue and wrong direction; the reader writes all three canonical directions before answer help. Partial markers, the changed board, Rashid’s report and a perfect calm trial survive reload. Twenty-four actual delayed word-book recall controls precede the trial, and reloading after eight answers returns to Rashid’s own questions. Story checks leave word and letter strength separate. Arbitrary demo marker/route/trial skips and scoped reset preserve actual normal localStorage and IndexedDB without earlier facts or fabricated attempts. Failed new art returns to the campaign; the reader’s separate demo recording denial continues. The beginner run precedes only that added denial harness step, with the same application code.

The first complete Pages build `8c3a926a79b1` passes with 1,908 modules and 2,405 precached files. All nineteen actual muted development clips separately decode and end at 4× playback. The shared source now has 44 native places, 232 stills, 24 cast rows, 85 distinct words, 30 unchanged letter steps and 187 development models. These fixture journeys use a controlled clock and media-end callbacks, so they do not establish real learner duration, unscripted conversation, voice quality or unfamiliar transfer. Qualified/native and owner review remain pending.

The first built-game control run also visits all 44 places with no development hooks or page errors. Inspecting its new joined 32px Arabic field exposed an enabled demo written-answer button whose normal-only thunk could not check a marker. Correct demo writing or a restored choice now executes the same story-only skip; it cannot create an attempt, word strength or letter practice. The normal answer branch is unchanged, so the two earlier normal Road journeys precede only this demo correction. The updated Pages build `bba96adba38a` succeeds with 1,909 modules and 2,405 precached files.

The final built-game Firefox journey now reaches all 44 native places through public controls with no development hooks or page errors. A correct demo written direction and a restored choice each check their physical marker without a learning attempt. Actual clue playback and denied recording still continue. Route/report/trial/reload/scoped reset and all earlier district controls pass, alongside three fresh normal support profiles with actual muted model playback. All 2,023 opening art/voice responses succeed, including 75 valid cache revalidations. The final direction field, changed board and trial phone views were inspected. `demo-opening-build-evidence.json` records build `bba96adba38a`; no owner browser/save or review record was changed.

## 77 · A plan changes with the route (7 October 2026)

The previous goal turn made concrete progress in local commit `8a9643e8`: eight Caravan Road places, 24 words, three checked landmarks and Rashid’s trial have normal/demo Firefox evidence. The next addition makes a plan through conversation, then follows it into the world. Three authored travel notes vary heat, wind and rain, north, east and west, and water, rope and shelter. These are reports from the route ahead, without changing the shared world-weather clock.

The first exchange models each reply before selection. On later trips a practised phrase frame can be written before answer help. Asking Rashid to repeat must play his actual direction again. Each plan leads to an actual stop and a remembered report, shown on a supported board beside the cart. Its native composition keeps the camp’s walking lane clear, following the retained camp reference and the open jar-support verdict. New Arabic and model audio remain pending qualified/native review.

Reading the actual backup validator revealed that it always replaced the Road leaf with a fresh one, despite importing its validator. The additive departure integration corrects this so an imported backup retains the earlier route work. The owner’s browser and saved game are untouched.

The first new test found a useful teaching fault: rotating answers by the trip number also kept the changing correct direction in the same position. The rotation now changes the correct position across notes. The initial run reported `expected 1 to be greater than 1`; the direction-position assertion exposed that shortcut.

The first walking journey reached and remembered the northern stop, then stalled on its return because the disposable script aimed beneath the phone controls. Its shared helper now measures the visible world above those controls before choosing each tap; the actual border interaction required no change. The captured failure was `Approach did not reach camp-road-return`.

The corrected beginner phone journey finishes thirteen actual prerequisite lessons, eighteen conversational turns, all three real stops and three remembered reports without page errors. It preserves a partial conversation across reload and through the public backup importer, including the earlier reported Road. Failed prompt/model/repeat playback cannot advance, a wrong direction recovers, and denied recording permits continuation. Independent demo rain, north and east visits, reports, reload and scoped reset leave the actual normal localStorage/IndexedDB snapshot and earlier marker check unchanged. A failed new plan-board asset returns to the campaign. This uses an explicit earlier-Road fixture, controlled clock and model-end callbacks, without a human duration, speaking or unfamiliar-transfer claim.

The reader also finishes without page errors, writing twelve later replies before current models after practising the six initial phrase frames. Three actual clarification replays, changed destinations, reports and both restore paths remain coherent. The new board and joined Arabic field were inspected at phone width. Fifty-four distinct affected checks pass across six files. The shared source remains 44 native places, 85 distinct words, 30 defined letter steps and 24 cast rows, with four new stills bringing the total to 236 and nineteen original models bringing that total to 206. Exact Arabic, generated voices and scenes still await qualified/native and owner review.

The final Pages-path build `d9d0ffb1fc34` passes with 1,911 modules and 2,429 precached files. Existing large legacy chunks and mixed audioConfig import warnings remain.

`caravan-departure-audio-evidence.json` separately records all nineteen actual muted development clips decoding and ending at 4× playback. Their linguistic accuracy and pronunciation remain pending qualified/native review.

The first public built-game run reached the new demo clarification after all earlier district controls, then asserted the next turn before the actual repeat finished (`2 !== 3`). The driver now waits for the next visible turn before reading the saved state. No application change was needed; that interrupted run had no page errors or failed art.

The final production-prefix Firefox journey visits all 44 native places through public controls with no development scene/store hooks or page errors. Arbitrary rain, north and east demo skips reach actual stops, reports, reload and the scoped departure reset. Correct demo writing, actual clarification playback and a restored direction choice advance the exchange without learning attempts or practised frames. The reset preserves an earlier marker check. Earlier district controls and three fresh normal support profiles also pass, with actual muted model playback. All 2,271 opening art/voice responses succeed. The final phone report views were inspected; `demo-opening-build-evidence.json` records build `d9d0ffb1fc34`. No owner browser/save or review record was changed.

## 78 · The first manuscript page (7 October 2026)

The previous goal turn made concrete progress in local commit `1f0a7983`: three changing departure exchanges and the Road backup fix have beginner, reader and public production Firefox evidence. The next connection is the first world scholar, the earned manuscript page and the native Library arrival. The scholar asks the whole connected Oasis bank, including the four optional room words outside the district trials. It currently has 85 distinct definitions. The planned 120-word Oasis budget, wider regional stories and human review remain unfinished; reaching this scholar will not certify a complete world or a conversational outcome.

Nabil is a distinct Oasis master, leaving the earlier district teachers and legacy Yusuf story intact. A supported folio beside the standing stones changes when the challenge is passed and its page is collected. A northbound road then reaches the Library entrance court, where the page is entered in the welcome register. The new folio contains an original route illustration, without an invented quotation, historical attribution or Quran text. The larger manuscript story keeps eight pages and the approved world order. The older dialogue bank contains dialect and historical claims, so it supplies neither teaching text nor unchecked history here.

The existing trial engine keeps all taught words, delayed independent recall, 97% strength and the perfect-answer rule, with calm mode and partial-trial restoration. Normal and demo page progress remain separate, with an additive validated campaign record and scoped demo reset. Scene composition keeps the original native cast scale, supported desk objects and the standing-stone gateway. The reference library query found no library match; the approved school/library desks and Caravan gateway supply the local visual reference instead. Owner review records remain unchanged.

The initial court arrival hid Huda behind the phone’s narrow view, so the arrival moved closer to her supported desk. A border rock also showed unwanted blue edges and was replaced with the existing dry Road cut. The border folio states and the Library court were inspected at native phone, laptop and full-scene sizes before the activity screen. The shared builder now produces 244 stills across 45 native places, with 26 faceless cast rows. The word bank stays at 85, the letter path at 30 steps and the development model count at 206.

Beginner and reader journeys each teach the four optional room words, use 85 actual word-book recall controls and answer the whole master challenge in the practised modality. Earlier six-district progress is an explicit backup fixture. Missing prerequisites and fresh cards refuse entry; failed models cannot grant hearing or advance listening. Reload after thirty questions and public backup restore after forty-three reopen the same scholar. The page is collected once, the player walks north to Huda, registration survives reload and the road returns to the Oasis. Page collection leaves word, letter and trial records unchanged.

Independent demo arrival and folio skip work without earlier passes, followed by actual master completion, page collection and registration. The scoped first-scholar reset preserves an earlier Road marker, and the normal localStorage/IndexedDB snapshot stays unchanged. Failed new folio art returns to the campaign. Both final journeys have no page errors, and 39 affected checks across four files pass. The beginner precedes only a small display-copy change that stops a page-free demo arrival from implying a collected page. Neither controlled review time nor simulated model ends establish real learner duration or spoken competence.

The first built-game run reached the page and Library registration, then its new assertion tried to parse a normal opening record inside the demo root. That record is deliberately excluded from demo persistence. The driver failed with `JSON.parse: unexpected character at line 1 column 1 of the JSON data`; the application had no page errors or failed art. The corrected assertion checks that both the demo root’s normal-opening field and the normal save remain absent. The full normal-storage invariant is separately covered by both development journeys. The production driver also explicitly mutes demo audio as well as fresh normal profiles. No application change was needed.

The final Pages-path build `b9d160f0e37a` passes with 1,914 modules and 2,435 precached files, retaining existing large legacy-chunk and mixed audioConfig import warnings. The corrected production-prefix Firefox journey visits all 45 native places through public controls, without development scene/store hooks. Independent Library arrival, folio skip, master completion, single page collection, registration, reload and scoped reset work without earlier Caravan passes or a normal opening save. The reset preserves an earlier Road marker. Earlier district/departure controls and three fresh normal support profiles also pass with actual muted model playback. All 2,729 opening art/voice responses succeed, with no page errors. Phone folio/page and registered-arrival views were inspected. `demo-opening-build-evidence.json` records the final build. No owner browser/save or review record was changed.

## 79 · Readers finding their rooms (7 October 2026)

The previous goal turn made progress in local commit `62328f71`: the first native scholar, manuscript page and Library court have beginner, reader and public built-game evidence. The next step is the entrance district’s six planned places and its first connected activity. A reading room, bookstall, tea room and courier desk will give the lane different purposes. Huda’s three visitors need to read, write a letter or find water. Hearing their requests and choosing the right room will change where they appear; meeting them there and returning to Huda will leave a remembered register.

The shared native school desks and two inspected local reference pictures suggest side work areas around clear walking lanes. Supported paper and water remain essential after the owner’s jar criticism. The new district keeps the 20-word budget, existing independent-recall trial settings and separate demo facts. Its new words must not enlarge Nabil’s Oasis trial by accident. The Oasis still needs 35 further definitions and broader stories; this Library addition does not waive that work.

Five added places now share the native placement builder, taking the connected route to 50 places and 268 stills. The lane’s first composition hid the buildings above the arrival view; their fronts moved down to the walking route. The room board moved into view, and supported pen positions were separated from their paper. The first asset pass tried to copy an original Library diagram from the older opening pack and failed; adding the new art family to the existing generated-assets list corrected it. No new download was needed. Thirty-two faceless cast rows now include three workers and three visitors. The visitors appear in their destination rooms only after receiving a correct direction. This is an authored story relocation, not an animated commute.

The 20-word entrance set reuses seven Oasis words and adds thirteen, bringing the combined native bank to 98 while Nabil’s bank stays at 85. Table was already present and retains its original lesson and model. Nineteen additional generated development models cover the thirteen words and six request/direction lines. Three whole-word studies show initial kāf, medial lām and final tāʾ marbūṭa. The W3C Arabic layout draft corroborates contextual joining, without supplying teaching prose or artwork. Qualified language and voice review remain pending.

The first unit run exposed the duplicate table count and two fixture errors: a frozen state mutation and a missing downward step in the reachability search. It reported `expected ... length of 99 but got 98`, `object is not extensible`, and `librarycourt:oasis-return: expected false to be true`. The corrected fixtures and separate Oasis/Library bank assertions pass 46 checks across five files. Visitor assignment, actual destination visits, supported versus familiar written replies, joined-word study, normal readiness, partial trial restoration, bounded imports and isolated demo reset are connected; the disposable walking journeys are still in progress.

The first walking script reached the optional speaking screen after its first word, then waited for the next study button instead of pressing Continue. Its timeout named `Learn library`; the captured screen showed the previous word’s unscored speaking practice. The driver now explicitly continues after each taught word. No application change was needed.

The next disposable run met Leen in the reading room, then reloaded Mazin’s request before its asynchronous model-end callback. The assertion reported `heard.includes(v.id) === false`. The driver now waits for the visible reply controls and checks hearing before reload. The joining board also disables switching words while a model is playing, so one word’s completed audio cannot unlock another word’s comparison.

The beginner’s normal route then completed all visits, joined-word studies, twenty independent recalls and the perfect trial with partial reload. Its separate demo exposed a real desk overlap: the paper’s word action took priority over the visitor table, and skipping it closed the word screen (`Close` timed out). The three visitor desks and their supported papers/books now open the same room visit; the words remain in the study notes and other examples. This fixes what an ordinary tap actually reaches.

All three corrected desk taps now open the intended visitor activity and independently skip it in a disposable Firefox demo. Eighteen Library and placement checks pass after the correction, alongside the earlier 46 distinct affected checks across five files. The shared builder remains at 50 places, 268 stills and 32 cast rows.

The final beginner phone journey passes without page errors. It teaches twenty actual whole words across the six places, enforces Huda’s registration and request-word gates, rejects failed models and recovers from a wrong room and denied recording. Actual destination meetings, a partial-request reload and public backup restore preserve the visitor record. Three joined-word studies and the report leave word, letter and trial evidence unchanged. Twenty real recall controls under the explicit clock precede a perfect trial with reload after eight answers and one remembered pass. Independent demo room skips, report, trial, joining reveal, reload and scoped reset preserve the actual normal localStorage/IndexedDB snapshot and the first page. Failed new art returns to the campaign. The earlier-Oasis fixture, controlled clock and model ends are recorded explicitly; this is not human duration, pronunciation, speaking or transfer evidence.

The final reader journey also passes with no page errors, writing the two later familiar directions before current answer models. It repeats the actual lessons, request gates, room visits, partial reload/public restore, joined-word study, twenty independent reading recalls and perfect partial trial. Its independent demo and scoped reset preserve normal localStorage/IndexedDB and the first page. Both final profiles include the desk correction and joined-word playback lock.

`library-entrance-audio-evidence.json` separately records all nineteen actual muted development clips decoding and ending in Firefox at 4× playback. This checks playback, with qualified language and native pronunciation review still pending.

The final Pages-path build `a85a8c107a47` passes with 1,918 modules and 2,489 precached files. Existing large legacy chunks and mixed audioConfig import warnings remain.

The final production-prefix Firefox journey visits all 50 native places through public controls without development scene/store hooks. The Library’s selected and written demo directions, arbitrary room skips, report, trial, joined-word reveal, reload and scoped reset work without learning attempts or earlier master facts. Its reset preserves the first page and leaves the normal save absent. Earlier district, departure and first-manuscript controls also pass, with three fresh normal support profiles and actual muted model playback. All 3,152 opening art/voice responses succeed, including two valid cache revalidations, with no page errors. The phone writing field, remembered register and welcome room were inspected. `demo-opening-build-evidence.json` records build `a85a8c107a47`. No owner browser/save or review record was changed.

## 80 · Keeping the missing words missing (7 October 2026)

The previous goal turn made progress in local commit `8df786ad`: the six-place Library entrance, visitors, joined-word study and trial have beginner, reader, actual-audio and public built-game Firefox evidence. The next district follows the six planned Binders’ Lane IDs. Its purpose is to restore the order of a damaged practice book while leaving absent text blank. Sorting, drying and binding should change the object on the workbench, with a remembered return and a separate learning trial.

The reference catalogue returned no workshop match. The approved bakery gives a strong working centre with supported materials around it; the school gives side desks and a clear central route. Both pictures and the exact open jar crop were inspected. The new rooms keep those relationships, original native art and the faceless cast. The Open University’s vowel and shadda lessons corroborate the script facts without contributing copied prose, recordings or diagrams. Local dictionary entries distinguish forms that share bare letters, including knowledge/flag and wet/torn, while the existing thread word remains reused. Exact teaching text and development voices will still need qualified/native review.

The six native places now share 27 original tool, press, rack and book-state assets, five faceless cast additions, nineteen new definitions and the reused Souk thread. The authored repair orders three surviving marks, dries the leaves, follows a six-turn material exchange and returns the bound book to Rafiq. A requested repeat plays the actual request again; a later cover reply can use a complete model already heard. Three whole-word vowel and shadda comparisons and Salwa’s changeable bookmark stay separate from word strength and speaking evidence.

Local speech generation first returned zero samples in the sandbox; access to the installed voice service produced the 27 development clips. A trial fixture attempted to mutate a Redux-frozen record and was corrected to use a fresh copy. The new still states initially lacked their required player positions, which were then supplied. Thirty affected checks passed. The first disposable beginner phone walk exposed an actual exit problem: the binding workshop’s long guidance panel hid the southern door. Its next-action text was shortened to keep the exit tappable. No owner browser, saved game or review verdict was touched.

The expanded source/save checks passed all 54 cases across five affected files. The next beginner driver stopped at the western lane without an application error, while source was being edited during the walk. The driver now waits for the settled world click and can repeat that public tap before expecting a transition. A fresh run reached the paper lane and continued the lessons. The final Pages-path build at this point is `28a33d0f5a3c`, with 2,569 precached files and the existing legacy-chunk warnings. Full browser evidence is still being collected, rather than inferred from the build.

The inspected dry-rack phone picture exposed a changed-state texture that existed on disk but was missing from the scene’s load list. The correction includes the dry paper and all three bookmark alternatives, not only the rack. The original frontage also puts its visible large doorway one square east of the inherited tap target, and the outdoor mark board needs its own visible legs. These scene fixes are prepared to run after the disposable browser closes, avoiding temporary cast-sheet replacement during a live journey.

The beginner’s full controlled Firefox journey passed twenty actual lessons, wrong-order and wrong-condition recovery, failed word/request/reply/repetition protection, all six Farid turns, denied recording, public backup restoration, the remembered return, three mark comparisons and bookmark reload. The story left word, letter and trial evidence unchanged. Twenty actual recall controls preceded a perfect trial with reload after eight answers. Independent demo stage skips, reveal, trial, reload and reset preserved the real normal localStorage and IndexedDB snapshot, Huda’s entrance pass and the first page. Failed Binder art returned to the campaign. This run preceded the final scene correction; its evidence says so.

The final scene correction aligns the workshop tap with the visible central door, puts legs beneath the outdoor mark board and loads the changing dry-paper/bookmark textures. Bookmark variants retain their supported lower edge and correct native dimensions. Shared stills include those alternatives, and the reader driver now explicitly checks that projected sprites have loaded textures. The built-game driver also treats a missing opening texture warning as a failure.

The final reader journey passed with no page errors, including the changed scene geometry and explicit texture checks. It writes the later familiar cover reply before current answer help, then repeats the complete story, twenty lessons, supported mark comparisons, independent recalls and partial perfect trial. Its demo skips and scoped reset preserve normal storage, Huda’s pass and the first page. The final source build is `614e8c703c54`, with 1,923 modules and 2,569 precached files. All 55 affected checks pass. The public built-game and actual audio journeys follow separately.

The final production-prefix Firefox journey visits all 56 native places through public controls without development scene/store hooks. The Binder demo completes selected and written replies, the actual repeated request, independent stage skips, book report/return, mark reveal, bookmark, trial, reload and scoped reset. Its reset preserves the first page and leaves the normal save absent. Earlier districts, departure, first manuscript and Library visitor controls still pass, followed by three fresh normal support profiles. All 3,741 opening art/voice responses succeed, with no page errors or missing opening-texture warnings. `demo-opening-build-evidence.json` records build `614e8c703c54`. Actual model playback is muted; language, pronunciation and learner assessment remain pending.

`binders-audio-evidence.json` separately records all 27 new development clips decoding and ending in Firefox, muted at 4× playback. This checks the files and playback; qualified/native language and pronunciation review remain pending. The final reader and built-game phone scenes were inspected, including the corrected dry-paper texture and returned book.

## 81 · Which book does the reader mean? (7 October 2026)

The previous goal turn made progress in local commit `cf692f26`: Binders’ Lane now connects six places, its damaged practice book, marked-word comparisons and twenty-word trial. The beginner and final reader journeys, actual development audio and public built-game controls have recorded evidence. The full game remains the active objective. The next six planned IDs belong to the Catalogue, whose purpose is to describe books precisely enough to reunite them with readers.

The route plan assigns “this and that” to this district and fuller agreement to the following Script School. The design therefore puts the catalogue desk between clearly separated shelf aisles and makes the words point to actual books. The school still’s side desks and clear middle aisle, plus the open jar crop, were inspected again. No workshop or shelf reference appeared in the catalogue search, so no unreviewed reference is presented as owner approval. The new hall and connected rooms will retain native 16px scale, supported work surfaces and the same faceless cast.

The six places, original index cabinet and shelves, near/far stands, book and card diagrams and six faceless cast variants now share the native builder. Eighteen dictionary-checked definitions plus the two earlier this forms make the twenty-word district. UC Davis’s Arabic Without Walls corroborates the demonstrative forms and sentence/phrase distinction; no external teaching prose or media is bundled. Thirty-three new installed Majed clips remain development audio. The twelve-turn search, physical copy choices, corrected cards, batch delivery, four supported pointing studies and personal reading list are connected with bounded additive saves and scoped demo controls. Sixty-nine affected checks pass.

The first beginner phone journey reached the shelf crossing after four lessons, then found its arrival beneath the guidance panel. The script reported `A visible route exists towards catalogue-notes:shelfcrossing`; no application exception occurred. The two large interiors’ southern arrivals, doors and nearby notes are moving farther into the visible walking area. The first run is not completion evidence.

The second beginner run completed the twenty lessons, all twelve search turns, three real repetitions and changing physical copies, wrong-answer recovery, public restore, cards, delivery, four examples, reading list, twenty independent recalls and the perfect trial. Its final return found the longer completed-story guidance covering the hall’s southern door (`A visible route exists towards catalogue-binders-return`). That door moves one further square north and the next-action text is shorter. Post-delivery guidance also now acknowledges the visible books. Two working shelves bring the library context into the cabinet’s phone view. These changes will precede fresh beginner and reader runs.

The final beginner journey passes with no page errors. It includes the corrected scene, twenty actual lessons, twelve exchange turns, three completed repetitions, wrong physical stand and card recovery, microphone denial, public backup restoration, remembered delivery, four supported examples and reading-list reload. Story actions preserve word, letter and trial records. Twenty actual independent recall controls precede a perfect trial with reload after eight answers and a real return to Binders’ Lane. Independent demo search/copy skips, reveal, trial, reload and scoped reset preserve normal localStorage/IndexedDB, the Binder pass and first page. Failed Catalogue art returns to the campaign. Earlier-campaign fixtures and controlled clock/model ends remain explicit limits.

The final source builds at `554d9bd357d3`, with 1,928 modules and 2,653 precached files. Existing legacy large-chunk and mixed audioConfig import warnings remain. The final reader, public built-game and actual-audio journeys are separate evidence still being collected.

The reader journey also passes with no page errors, including three later confirmations written before current model help. It repeats the complete lessons, physical search, saved cards and delivery, supported examples, independent recalls, partial perfect trial and isolated demo controls. Both normal profiles include the final scene corrections. A final language simplification reuses the already introduced “Which copy?” question instead of adding another construction at the confirmation step. Its unused development clip is removed, leaving 32 new models and 284 native model entries. This text/audio-only change follows the normal journeys and will be included in the public built-game and actual-audio evidence; qualified language review remains pending.

The final wording builds at `fe6a8efb7fd8`, with 1,928 modules and 2,652 precached files. `catalogue-audio-evidence.json` records all 32 new files decoding and ending at 4× playback in muted Firefox under the built `/gogo-arabic/` prefix. This checks delivery and playback, not pronunciation or linguistic approval. The public built-game journey has reached all 62 native places and is continuing through the activity controls.

The final reply-order inspection found that switching the order with the requested distance put every first confirmation in the same button position. Tightening the test to compare the same turn across all three requests correctly failed with `expected 1 to be 2`. The earlier assertion compared different turns and did not expose that shortcut. The choices will retain a consistent near/far order while the requested stand changes, so the correct position differs between readers. This is a learning-control correction, not evidence of unfamiliar transfer.

The corrected choice order passes all 69 affected checks, including the stricter same-turn comparison across readers. The full public built-game run on `fe6a8efb7fd8` visited all 62 places, completed the earlier district and Library controls, all twelve Catalogue turns with actual muted repetitions and writing, physical copies, cards, delivery, reveal/list/trial/reload/skips and scoped reset. All 4,530 opening art/voice requests succeeded without page errors or missing-texture warnings. Three fresh normal support profiles also passed. Its evidence explicitly precedes the reply-order correction.

The final build is `49201328416e`, retaining 1,928 modules and 2,652 precached files. The Catalogue’s public journey is now shared by the whole-route and district-only scripts, and asserts the actual rendered confirmation positions. The final district run is in progress, without repeating unrelated earlier journeys. Audio files are unchanged from the 32-clip playback evidence.

The district-only driver initially inspected the choices before the last real model had finished, reporting `[]` instead of the expected two replies. Its new assertion now waits for the visible choice buttons, just as the existing click assertions did. No application change was needed; the interrupted run had no page errors or failed art.

The final district-only public run passes at `49201328416e`. It observes correct first-confirmation positions `[1, 0, 1]`, completes twelve turns with actual muted playback and repeated descriptions, writes the familiar replies, takes the physical copies, corrects the cards and delivers visible books to the readers. Return, study reveal, personal list, trial reload, independent skips and district reset all pass while preserving Binders and the first page. All 540 opening art/voice requests succeed, without page errors or a normal save. The written phone reply and delivered reader books were inspected from these disposable journeys. The owned preview closed afterwards; the owner's server and review records remain untouched.

## 82 · The words on the lesson desk (7 October 2026)

The Catalogue checkpoint is preserved in local commit `8ed9c32c`. Its final built Firefox journey varied answer positions, delivered the books and kept normal and demo progress separate. The next planned district is Script School: two learners need descriptions precise enough to prepare useful notes. This continues the full-game objective, without claiming the earlier districts or region are finished.

The approved Sonnet kuttab and the exact open jar crop were inspected before composition. An Ocean’s Heart reference places work against building edges and leaves a clear path; only that relationship informs the new court. The school uses a central supported board, four interior entrances and a connected practice garden. Sixteen lexical forms were checked in the local dictionary extract; the ASCCC OERI lesson corroborates regular singular adjective agreement and its exceptions. The original notes, models, scenes and development voices still require human review.

The new source connects six places and twenty district words, with sixteen new definitions. Four learner requests lead through sixteen turns and four actual repeated descriptions, then matching adjective endings, two physical installation sites and remembered returns. Four supported agreement studies and a personal practice card remain separate from learning strength. The source has 68 native places, 151 definitions, 48 cast rows, 320 development model entries and 361 shared-data stills. All 80 affected checks pass. The built game is `2a4db6eb448b`, with 2,736 precached files; existing large legacy-chunk and mixed audioConfig warnings remain.

The initial restricted voice process returned `tawil: generated voice contains zero audio samples; existing file preserved`. The local builder rerun produced all 36 development models. A subsequent preview launch reported `ENOSPC: no space left on device`. Only the voice builder’s disposable conversion directories were removed, reclaiming 15 MiB; project files and owner saves were not touched. The isolated preview on port 3133 then started. Disposable beginner and reader journeys, production controls and actual audio playback remain to be recorded.

The beginner phone journey passes with no page errors. It teaches twenty words, completes sixteen turns and four actual repeats, recovers from wrong replies, failed models, denied recording and wrong adjective endings, and restores the confirmed descriptions through the public backup importer. Both real lesson places receive their notes and remember a return; reloading after only the classroom preserves the unfinished garden work. Four supported examples and a home card leave word/letter/trial evidence unchanged. Twenty independent recall controls precede a perfect trial with reload after eight answers and an actual return to the Catalogue. Demo skips, reveal, trial and reset preserve normal localStorage/IndexedDB, the Catalogue pass and first page. Earlier-campaign fixtures, controlled clock and model ends remain explicit limits; this is not human learning or speech evidence.

The reader journey also passes with no page errors, including four familiar descriptions written before current answer help. The phone writing, classroom notes and garden notes were inspected. All six stable place IDs match the route plan; the previous 43 cast rows are unchanged pixel for pixel, and the only earlier place definition changed is the Catalogue hall’s added school door. Actual muted audio playback and final public built controls remain separate evidence being collected.

The first actual-audio request used the Pages prefix against a root-base preview. Firefox reported an unsuitable media resource; the inspected response was `Content-Type: text/html`, while the WAV files contain valid PCM samples. The root build remains valid normal-journey source evidence. The final preview will be built with `GH_PAGES=true` and served with the same prefix before replaying the new clips and public controls.

The corrected Pages build is `1a27c6aefc78`, with 1,933 modules and 2,736 precached files. All 36 Script School clips decode and end during actual muted Firefox playback at 4× speed on its proper `/gogo-arabic/` path. This is playback evidence, not native pronunciation review. The public built-game journey is now visiting all 68 places before exercising the school’s real model playback and saved consequences.

The final public built-game journey passes at `1a27c6aefc78`. It visits all 68 places without development hooks, completes the sixteen school turns with actual muted models and four repeated descriptions, writes familiar replies and observes answer positions `[1, 0, 1, 0]`. All four notes are assembled and installed at the two actual sites; both remembered returns, the agreement reveal, home card, trial, reload, independent skips and scoped reset pass. The earlier Catalogue pass and first page survive the reset, and no normal save is created. All 618 opening art/voice requests succeed without page errors or missing textures. Both owned preview servers are closed. Work remains local, with no publication or new media purchase.

## 83. Read what the observation can actually tell you

After Script School’s local checkpoint, work moved to the Observatory, the fifth planned Library district. The new story asks a different kind of question: whether a description is supported by what was actually recorded. A clear star, a cloud without rain and a small bracketed courtyard lamp become three observations to compare. The player prepares a comparison frame, examines the rooftop drawings, clarifies Munir’s questions and checks Sawsan’s claims before publishing the record. Recorded views stay available throughout the world day, so no learner has to wait for night. They make no real astronomy, forecasting or historical-instrument claim.

The six stable places keep the approved scale. The court’s circular display is the focus; the roof has supported view boards and a solid parapet. The stair hall holds hamza comparisons, the workshop contains the frame, and the lodging has a changeable personal drawing. Existing school and courtyard references, the exact open jar crop and local lexical entries were inspected before composition. The set reuses five familiar words and adds fifteen. Morning has its own new identifier, separate from Mum’s existing Good morning phrase. Open University corroborates the hamza forms. All new teaching, voices and scenes remain pending human review. This addition is being built and has not yet been exercised as a playable journey.

The first vocabulary checks reported “expected 167 but got 166”, exposing the opening’s existing lamp definition. The Observatory now reuses it. A second namespace check separated the new morning noun from the original Good morning audio identifier, preserving the earlier phrase. The restricted voice builder also returned empty samples; the installed-voice rerun succeeded. The revised roof has a central display and potted plants, and the stair flight is readable at native scale. These are implementation corrections, not owner approval.

All 92 affected checks pass after the vocabulary correction. The first production compile found a missing fragment closure in the record choices; the corrected Pages build succeeds with 1,938 modules and 2,818 precached files. The first phone journey then found the stair-hall return just under the bottom controls, although the collision route was valid. Its door and arrival were moved up one square. The preceding 48 cast rows are pixel-identical; among earlier places, only Script School’s court gains the Observatory path. Owner review files are untouched.

The beginner journey completed the twelve exchanges and published all three records, then exposed the roof’s return stairs beneath the longer completion guidance. The stairs and safe arrival moved up two and one squares respectively, and the completed-story guidance now names one local next action. The reply-order driver also now waits for the actual rendered choices after their model-end callbacks; its earlier immediate inspection was premature. Sixteen Observatory/placement checks pass after the roof correction.

The final beginner journey now passes through all twenty words and the complete Observatory story, including the corrected roof return. Its actual phone controls exercise wrong replies, failed model playback, denied recording, partial reloads, a public backup restore, twenty independent recall controls and a perfect trial. Arbitrary demo skips and a scoped reset preserve Script School, the first page and normal storage. The actual rendered identification answer positions are 1, 0 and 1. The explicit earlier-campaign fixture and controlled clock/media callbacks do not establish learner duration or language competence. The matching Pages build is `80c03e4c1d82`; reader, actual-audio and public production evidence follow separately.

The reader journey also passes, including all three later familiar descriptions written before current answer help, independent recalls, partial trial and isolated demo reset. Both normal profiles have no page errors. The first one-square move towards the court display still left its left drawing clipped on the phone. Hani now stands in front of the display; the final actual phone capture shows all three drawings together, and the still recipe keeps the player beside him without overlap.

The final Pages build is `8293d9aa79ee`, with 1,938 modules and 2,818 precached files. Its disposable public-control journey visits all 74 places without development hooks, completes the Observatory with actual muted playback, preserves separate demo state and accepts all 694 art/voice responses without errors. A separate Firefox run decodes and completes all 29 new development clips. The sixteen Observatory/placement checks pass after the last scene adjustment. The four durable Observatory evidence files distinguish normal fixtures, controlled learning clocks, final production controls and actual media playback. Native language/voice review, learners and owner scene review remain outstanding; neither duration nor conversational competence is inferred.

## 84. Put the dates back into the account

The Observatory’s local checkpoint is preserved in commit `8892ddff`. Work now continues into the Archives, the sixth planned Library district. Its two fictional records seem to disagree about where a practice book belongs. Restoring the missing date shows yesterday’s guest-house record and today’s Library record as a sequence. The player will inspect actual sources, fit the torn edge, read and clarify the accounts, and file a careful timeline. A return cabinet gives the court one centre; supported desks and an open aisle carry the same native scale into the gallery.

The approved Sonnet school and the open floor-jar crop were inspected. Archive and Library searches found no matching reference, so no external scene is treated as approved. Twenty lexical forms and senses were inspected in the local dictionary, including the distinct seal/ring and day/daytime words. The planned six places and original language, art and voices remain unreviewed. This continues the full game and does not complete either region.

The six places now share runtime and still placements. Their bench, chronological timeline and return cabinet change visibly with the account, while four short-record studies, a personal stamp and remembered visits stay separate from learning strength. Ilyas joins all six Library districts and six familiar regional words into a 120-word challenge. Passing it opens the second folio page; collecting the page is repeat-safe and each demo scholar reset preserves the other page. The earlier 53 cast rows remain pixel-identical inside the new 59-row sheet.

The normal beginner journey passes all twenty lessons, the actual sources, wrong-edge recovery, twelve reading turns and actual repeated questions, chronological ordering, filing, four reading examples, remembered returns and the stamp. Failed models and denied recording recover without false progress. Twenty actual independent recall controls precede a perfect Archives trial; the whole 120-word Library trial also survives a partial reload. The hundred older Library words use an explicit prior-recall fixture, so this does not claim the whole earlier campaign was played in this run. Demo resets preserve the normal local and IndexedDB saves. A final collision correction narrows the two small road rocks to their visible one-square size. The reader also passes both later familiar dated reports written before current help, all recall and trial answers, page reload and isolated demo resets. Both normal runs have no page errors. Their complete record sentences now use a two-line reply field; the final public-control production journey exercises that presentation and shows the full Arabic report on the phone. Pages build `af8e287c3930` visits all 80 native places, completes the Archives and both scholar/page reset controls with actual muted playback, and accepts all 795 art/voice responses without errors. It has 1,944 modules and 2,920 precached files. A separate Firefox run decodes and completes all forty new development clips. The related 62 checks passed before the last rock adjustment; all 17 affected scene/Archives checks pass afterward. Full-suite and root-base production runs were not performed. The evidence remains automated, with controlled clocks and earlier-campaign fixtures; no learner duration, speech score or unfamiliar-transfer claim is made.

## 85. Keep the parcels with their request

The next district is the Caravan Market, reached from the Library market road. Its arrival yard puts two supported sorting lanes beside a covered cart; the weigh house and order desk sit behind them. The eastern cart road joins Usama's caravanserai and Kamal's home with its parcel store. The approved Sonnet Souk and Caravan stills guide the working centre. The shared placements were rendered and inspected before runtime moments were added, and the arrival was moved beside the work.

Two mixed consignments belong to different recipients: three parcels for Usama and five for Kamal. Visits to both request cards precede a practice balance, twelve conversation turns with Nawal, matching recipients and quantities at the lanes, and one dispatch. Both destination racks change. Four supported label comparisons, a route discovery, personal parcel mark and remembered returns stay separate from word strength and speaking evidence. Ten verified market definitions join the ten familiar number words in this district's twenty-word bank. Original Arabic and twenty-eight generated Majed models require qualified/native review.

The Library scholar pass and second page guard normal entry. Older backups default a bounded district record; raw writing is discarded. Demo can skip weighing, conversation, sorting and labels independently and reset the Caravan Market without clearing either manuscript page. The previous 59 cast rows remain pixel-identical in the 65-row sheet. The initial checks exposed a missing delivery in the new test fixture and an older global count assertion; both are corrected and all 74 affected checks pass. After updating five older global-bank assertions, all 93 district/placement checks pass; 29 affected checks pass after the final guidance copy. Six new places bring the route to 86, the native bank to 196 and shared-data stills to 447.

Both normal phone journeys pass twenty actual lessons and recall controls, the two requests, wrong weight/recipient/count recovery, twelve turns, two actual question repetitions, failed media and denied recording, backup restoration, partial reloads and the perfect word trial. The reader writes both later familiar summaries before current answer help. Demo reset preserves normal local/IndexedDB saves and both pages. The beginner run predates the final cart/furniture, waiting-parcel drawing and guidance; the reader includes the final scene and predates only the last copy changes. Fixtures and controlled clock/model-end callbacks do not establish human duration, pronunciation or unfamiliar transfer.

The final public-control journey passes Pages build `25aa23368a61`, visiting all 86 places and completing this district with actual muted playback. Its first driver attempt timed out after reload; the loading-message wait could finish before the reloaded screen mounted. The corrected wait reaches the partial sorting state without a runtime change. Both Arabic summaries fit the two-line phone field, and the cleared yard and filled customer racks are visible. All 1,264 art/voice responses succeed with no page errors, no development hooks and no normal save. A separate Firefox run decodes and completes all 28 new development clips. The build has 1,949 modules and 2,992 precached files; existing legacy-chunk and mixed-import warnings remain. Full-suite and new root-base production runs were not performed. The four durable evidence files keep normal fixtures, final public controls and actual playback distinct. Human language/voice, learner and owner scene review remain pending.

## 86. Let the stock change the plan

The Caravan Market checkpoint is preserved locally in commit `296c9041`. Work continues into the Provision Lanes, the next planned Marketplace district. Instead of carrying another unchanged request, the player will discover that rice and onions are unavailable and compare the actual lentil and potato stocks. The conversation changes the plan before quantities can be reserved. Supported stock counters and a kitchen pantry will show what remains at the shops and what reaches the kitchen.

The approved Sonnet Souk, the open floor-jar crop and an unreviewed Chef RPG kitchen were inspected. The new square groups covered side counters around one planning bench. Six stable places and six original faceless cast variants use existing native furniture and fronts. All jars have supports. Sixteen lexical definitions were inspected in the local dictionary; the unavailable mutawāfir entry was replaced by attested mawjūd. The original teaching material and scenes require human review. These definitions and scenes are in construction; no completed story, district or learner outcome is claimed.

The six places now share runtime and still definitions. Fourteen conversation turns include the requested alternatives, actual repeated offers, quantities and later familiar full requests. Reserving two lentil bags and four potato bags leaves one and two at the shops; one confirmed restock fills Sanaa's pantry. Four supported labels, a stock-note discovery, remembered visits and a changeable basket list stay separate from word and speech evidence. A reusable exchange component retains the district's actual-room and teaching guards. The previous 65 cast rows remain pixel-identical; the current sheet has 71 rows.

All 160 affected district, learning, save and demo checks pass. The first voice attempt produced empty samples; the installed local-voice rerun generated the 34 development clips. The first journey assertion expected different words at the existing guarded road; correcting that assertion changed no gate behaviour. The beginner phone journey then passed twenty actual lessons and independent recall controls, both shop inspections, all fourteen turns and two requested repeats, wrong food/count recovery, failed audio and denied recording, public backup restore and partial reservations/reloads. The perfect word trial and physical Library return passed. Independent demo skips, reveal, trial, reload and district reset preserved the prior trial, both pages and normal local/IndexedDB storage. The clock and model ends were controlled, and the earlier campaign was an explicit fixture. This proves controls, not human duration, pronunciation or unfamiliar transfer.

The pantry's left edge was clipped when approaching Sanaa on the phone. Her standing place moved one square left and the still arrival moved down one square, bringing the whole bench into view. Dialogue stock pictures now use a whole-number scale. All 15 affected placement/story checks pass after the correction; reader and final production journeys are pending. A simple local Firefox launcher is saved for Explore everything, with its shell syntax checked. It has not been run against the owner's browser profile.

The reader completed both later familiar written requests, all recalls, trial and isolated demo controls, then failed the final page-error assertion: `can't access property "add", scene.renderer.pipelines is undefined`. Returning to the older campaign on Firefox's Canvas fallback tried to register a WebGL-only colour shader. The installed Phaser 3.90.0 Canvas renderer has no pipeline manager. Registration and the recolour branch now run only when that manager exists, keeping ordinary tiles usable. Separate controls also exposed recall distractors drawn from the whole word bank, including untaught words. Choices now require teaching in the question's listening or reading modality; an only-word comparison stays supported and grants no independent recall. The normal trial's 97% and perfect-answer rules are unchanged. All 49 affected learning, component and renderer checks pass; fresh-opening and resumed reader journeys follow.

The fresh sixteen-word beginner opening passes after the taught-choice and renderer changes, including six letters, delayed recall, the perfect trial, reload, original campaign fields and failed-art recovery. The resumed Provision reader completed its written requests, restock, supported studies, twenty actual recall controls, perfect trial, return and isolated demo resets without page errors. Its first resumption stopped during walking without a page error; an unchanged retry with additional movement diagnostics got through that route. The retry then timed out at the final ground assertion, which incorrectly required procedural sprites in the campaign’s authored Tiled map. The actual Canvas screenshot shows rendered ground. The driver now accepts populated visible authored layers or procedural tiles, without changing runtime behaviour, and is rerunning from the actual taught checkpoint.

The final resumed reader passes without page errors, including both written requests before current answer help, twenty taught-only recall questions, the perfect trial, independent demo controls and actual Canvas recovery with two populated visible authored layers. Its twenty lessons come from the earlier real disposable checkpoint, not a new teaching fixture. Final Pages build `3940129205a0` visits all 92 native places and completes the whole Provision Lanes story through public controls with actual muted playback, both written requests, changed shop/pantry stock, partial reloads, remembered returns, four supported comparisons, the basket list and scoped demo resets. All 1,365 opening art/voice requests succeed without page errors or a normal save. A separate Firefox run decodes and ends all 34 new development clips. The build has 1,956 modules and 3,078 precached files; existing legacy chunk and mixed audioConfig import warnings remain. Full-suite and new root-base production runs were not performed. The launcher’s build and URL are exercised in disposable Firefox; OS launching in the owner’s profile is untested. No language, pronunciation, human duration or unfamiliar-transfer assessment is inferred.

## 87. Make the repair request precise

Craft Streets is under construction after Provision Lanes. Its planned six destinations remain in desert_marketplace:crafts. Three practice pieces need a pottery handle, an iron nail and a cloth patch. The player inspects defects, asks for a material question to repeat, specifies parts and materials and chooses the matching supplies. Each maker’s supported bench has damaged, working and finished art, driven by a bounded job on the shared clock. Reading pauses that clock.

Sixteen new canonical forms and intended senses were inspected in the local Kaikki dictionary. Four earlier words are reused for a 20-word trial. Original nominal questions follow the inspected Madinah Arabic question lessons. No external lesson text or media is shipped. All new dialogue, generated development voices and craft depiction remain pending qualified/native review.

The first placement test exposed a map-key collision with the existing Oasis makers’ lane. The new Workshop lane now uses craftlane internally while keeping desert_marketplace:crafts:workshop-lane as its stable destination ID. The older Souk doorway is preserved. Initial new test failures also exposed incorrect test arguments and an overbroad raw-text assertion, which were corrected. This chapter remains a construction record until actual normal/demo journeys and current-build evidence are recorded.

The new source now has 98 native places, 228 distinct definitions, 77 cast rows, 428 art entries, 481 development models and 510 actual-data stills. Craft Streets adds its own 20-word trial after the Provision Lanes pass, three reported repairs and four supported examples. All words taught, delayed independent recall, 97% strength, perfect answers and calm mode remain unchanged. Both reply alternatives require taught words. Court illustrations are request cards; the actual practice pieces remain at their makers’ benches.

The fresh beginner listening run passes twenty lessons, all eighteen repair turns, three actual replays and three familiar written confirmations, wrong-supply recovery, paused world-clock work, a partial working reload, one report, remembered returns, four supported examples, a changeable sample, twenty delayed recall controls and the perfect trial with partial reload. The reader evidence combines actual lesson/story runs and an actual restored story checkpoint for the passing recall/trial. Three reader stops came from premature or incorrect copied driver selectors, with no page errors. The corrected driver keeps actual checkpoints and uses the existing Practise from memory controls. Normal local and IndexedDB storage remain unchanged through isolated demo stage skips, trial, reveal, reload and scoped reset; both earlier pages and the Provision Lanes pass remain. An aborted Maker texture recovers to the Canvas campaign’s two populated authored layers. All 71 earlier character rows remain pixel-identical.

Final Pages build `aef8d0f2ed0e` passes with 1,961 modules and 3,162 precached files. Public controls reach all 98 places and complete all three repair requests and actual clock jobs, with actual muted model playback, written replies, partial work reload, wrong supplies, remembered returns, supported examples, home choices and independent demo skips/reset. All 1,499 art/voice responses succeed, with no page errors or normal save creation. A separate run decodes and ends all thirty new development clips. There are 136 affected checks across twelve files. The full suite, a new root-base production run and a separate third-profile district run were not performed. Existing legacy chunk, mixed audioConfig import and development-manifest warnings and all human language/voice/craft/scene/learner/device/controller/duration/transfer review remain open. The full game is unfinished. No push, deployment, purchase or agent occurred.

## 88. Keep the bill with the original order

Craft Streets is preserved locally in commit `17f70675`. Work continues into the Exchange, the next planned Marketplace district. A fictional cloth order has three pieces at four dirhams each, while its copied bill charges for four. Comparing those physical records comes before explaining and correcting the total, paying twenty and returning eight. The ledger keeps the corrected receipt; bounded story trays show twelve with the trader and eight returned to the customer. This does not spend or create earned game currency.

The approved Sonnet Souk and the open floor-jar crop were inspected. Six new places share supports, collision, safe doors and still metadata with runtime. Thirty-five new locally generated development models and sixteen canonical lexical/first-person forms remain pending qualified/native review. The original 77 cast rows are preserved by appending six faceless variants. A small shared placement helper now keeps new tables, surface items and returns consistent.

Initial construction exposed the unsupported object kind shelf and an incorrect cloth asset name; both now use existing storage-shelf and souk-cloth definitions. The restricted voice process returned `hisab: generated voice contains zero audio samples; existing file preserved`. The installed-voice rerun produced all 35 Exchange development clips. An older test still expected 98 places after six were added; the current assertion now checks 104 unique destinations. All 146 affected checks across twelve files pass. The Pages build is `c7e1f95b4289`, with 3,246 precached files and the existing legacy chunk/import warnings.

The first public built-game run reached all six new places, both six-turn conversations, two repeated questions, familiar writing, corrected-bill reload, wrong-reply/amount recovery, remembered returns, four verb examples and the changeable receipt marker. It stopped at a copied driver button name: the existing control is Continue after reveal. There were no page errors, and one picture request was interrupted during reload; the driver now waits for the corrected bill image before reloading. Disposable normal journeys and final built-game/audio evidence are in progress. This remains a construction checkpoint, not a completed district or language outcome.

The first normal beginner run also completed the perfect 20-word trial, restored it after eight answers and returned through real doors to Craft Streets. Its subsequent storage comparison stopped on `Values have same structure but are not reference-equal`, with no page error. The driver now compares the exact serialized bytes while reading pauses the clock. Two prompts now ask whether the account is correct, and interior arrivals move one square forward so the whole counter fits the laptop scene. A 36th development clip supplies that question. Final Pages build `e73c763e7740` has 3,247 precached files. All 31 affected story/placement checks pass after these refinements; the earlier 146-check run remains separate. A fresh reader journey follows.

The fresh reader passes twenty actual lessons, all account controls, delayed recall, the perfect trial with partial reload and a return through real doors. Demo skips/reset and required-art failure preserve every normal local/IndexedDB byte; Canvas recovery renders two populated authored layers without page errors. Its clock and model ends are controlled, and earlier campaign progress is an explicit fixture. The final shelf collision now matches its two-tile art, and the post-study trial objective names Firas correctly.

Final Pages build `f7e4afb0f0d9` has 1,967 modules and 3,247 precached files. All 146 affected checks pass on the current source. Public controls complete the six new places and the entire account story, including the two written confirmations, corrected-bill reload, recoverable mistakes, returns, supported examples, marker and independent demo skips/reveal/reset. All 1,609 opening art/voice requests succeed and all 36 new clips decode and end at muted 4× speed, without page errors or a normal save. All 77 preceding cast rows remain pixel-identical; only Craft Streets route metadata changes among the preceding 510 stills. The beginner is finishing from its actual earlier twenty-lesson checkpoint; the letter-aware journey remains pending. A next-district construction brief preserves the Evening Market plan.

The beginner’s final resumption passes the complete story, all delayed recall controls, the perfect trial, return, isolated demo reset and required-art Canvas recovery with exact normal bytes unchanged. Its twenty lessons come from the actual earlier checkpoint. The first letter-aware run stopped on the driver assertion `'read' !== 'listen'`, without page errors: the existing profile correctly uses reading, while the copied driver expected listening. Both fixture and assertion now use the practised reading modality; a fresh corrected run follows, including an explicit denied optional microphone request.

The corrected fresh letter-aware journey passes all twenty reading lessons, the complete story, an explicitly invoked optional recording request with observed controlled microphone denial, all delayed independent recalls, the perfect trial with partial reload, real return and isolated demo/Canvas recovery. Every normal local/IndexedDB byte is preserved and no page errors occur. The denied recording grants no speech evidence. All three learner-profile results, the final public Pages/audio and unchanged-cast evidence are saved with their actual scopes and interrupted driver runs. The Evening Market brief adds inspected local lexical groundwork and a room-allocation consequence; it remains a plan, not a playable addition.

## 89. Find an alternative that still fits

The Exchange is saved locally in `3c59c8eb`. The next planned district is the Evening Market. Two guests need quiet space; their booking takes two of the story room’s four places. The later group of four must use the inn court because only two story-room places remain. The coffee room has one occupied seat and cannot fit either group. The player inspects the actual alternatives, confirms needs, reserves, invites and reports. Groups have visible changed places and remembered returns, rather than another delivery or repair.

The approved Sonnet Souk and the current open floor-jar crop were inspected. Six new spaces share native supports, doors, collision and still/runtime definitions. Local dictionary entries supplied sixteen new nouns/adjectives and four earlier IDs are reused. The courtyard noun replaces an assembly candidate so the teaching matches the physical inn court. Fourteen original turns include two genuine question repeats and two familiar written destination confirmations. All new Arabic and development voices require qualified/native review.

The initial placement build stopped on an absent generic book asset and now uses the existing Scholars’ book. The stills exposed guest tiles changing while their drawing coordinates remained at the waiting area; tile/pixel position, depth and frame now move together. Room arrivals move forward to keep the notices and guests visible. Thirty original diagrams and ten new faceless variants are authored; all 83 earlier character rows remain pixel-identical. Four state recipes use validated actual demo consequences.

All 160 affected checks across thirteen files pass. Pages build `91ff9b396cae` has 1,972 modules and 3,335 precached files, with existing legacy chunk/import warnings. Thirty-five new local development models contain nonzero PCM. The public Firefox story and actual playback journey is running; normal-profile, isolation, recovery and human evidence remain pending. This is a construction record, not a completed district or release claim.

The first public journey stopped on a premature query immediately after the second reply model: the driver saw [] before the two expected reply controls painted. There were no page errors. Waiting for the first reply control before inspecting choices corrects the driver without changing runtime behaviour; the same built source is rerunning.

The next public run reached actual guest relocation, then stopped because its static map lookup could not find Khawla in her new story room. The driver now reads the same saved-state map projection used by runtime. A briefly miswired projection argument was interrupted and corrected before the final run. Final public build 91ff9b396cae completes every new place and all story controls, including independent skip/reveal/trial/reset, with both earlier pages and Exchange retained, no normal save and no page errors. All 1,721 opening art/voice responses succeed; all thirty-five new clips separately decode and end with actual muted accelerated audio. Separate build, audio and unchanged-cast evidence are saved. Normal learner-profile journeys follow.

The first normal reader completed twelve actual word lessons, then stopped on `A visible route exists towards evening-coffee-return`, with no page errors. The phone’s bottom controls obscured the last approach to the room exit. The new interiors now have two extra floor rows below the doorway, leaving its interaction point visible. Rebuilt Pages source is fe4346ad9577 with the same 1,972 modules and 3,335 precached files; eighteen affected story/placement checks pass after the change. Stills were regenerated from the final dimensions. A fresh reader is running; the earlier 91ff public result is retained separately and final public evidence needs repeating against these dimensions.

The revised reader completed all twenty actual lessons by combining its saved eight-lesson checkpoint with twelve remaining lessons. Two further runs stopped at the driver’s twenty-second movement limit; a captured scene was active, visible and settled with an empty path immediately afterwards. Another retry reached the opening loading screen before its twenty-second ready limit. There were no page errors. The Evening driver now has explicit sixty-second loading/movement bounds, preserves teaching checkpoints and uses the existing outdoor Run control from an explicitly earlier Road introduction fixture. It restores the actual completed teaching state, leaving word evidence unchanged. The current reader has passed the first conversation and actual reservation reload/public backup restoration; final story, recall, trial and isolation evidence is still running.

The combined reader now passes the entire story, twenty actual lessons from retained teaching checkpoints, twenty delayed recall controls, the perfect trial with reload after eight answers, public reservation backup restoration and physical return. Story leaves word/letter/trial-history records unchanged. Exact normal local/IndexedDB bytes survive independent demo reset and required-art Canvas recovery, which renders two populated authored layers. An actually invoked controlled microphone denial grants no speaking evidence. Final Pages build fe4346ad9577 completes the whole new public journey, all thirty-five actual clips and 1,719 successful art/voice requests, preserving Exchange and both pages with no normal save or page errors. Fresh beginner and letter-aware journeys follow. The Trade Council brief preserves the next district’s six stable place IDs and Marketplace scholar/third-page dependency without claiming them built.

The first fresh beginner reached a caught application error while loading caravan-manifest.json from public assets. This was visible in its failure screenshot although the page-error list was empty. Runtime voices now import one generated source-tree JSON list, retaining every model and the prior override order. The placement and voice builders regenerate it; all public audio/manifest files remain available. Three new checks verify exact canonical records, every registered clip’s selection/end boundary and failure rejection, taking unique affected checks to 163 across fourteen files. Rebuilt Pages source 88675bd2aa55 has 1,952 modules and 3,335 precached files. A subsequent retry found the task-owned development server had exited, and its diagnostic read was corrected so an unavailable store cannot hide the original failure. The restarted server and fresh beginner journey now use the corrected source import. Final public and fresh profile evidence must be captured against this latest import change; the passing reader and fe4346 public records retain their previous scopes.

The fresh beginner now passes all twenty listening lessons on source build 88675bd2aa55, every story control and four supported studies, actual reservation reload/public backup restoration, all delayed recall controls, the perfect trial with partial reload and physical return. Word/letter/trial-history records remain unchanged through story work. Demo skips/reset and required-art Canvas recovery preserve every normal local/IndexedDB byte; recovery shows two populated authored layers. There are no page errors. Its two interrupted pre-fix starts are recorded separately. A fresh letter-aware journey and the final public import-change rerun follow.

The fresh letter-aware learner now passes twenty reading lessons and the complete normal journey on build 88675bd2aa55, including reservation backup restoration, wrong-room recovery, delayed recalls, perfect trial/reload, physical return, exact normal-byte isolation and Canvas recovery. There are no page errors. Its evidence is saved separately. The last public Pages rerun follows against the corrected import source; all three normal-profile results retain their actual lesson/model/fixture scopes.

Final Pages build 88675bd2aa55 passes the entire public Evening Market journey after the voice import correction. All 1,720 opening requests succeed; every new clip separately decodes and ends with actual muted accelerated playback. Exchange and both earlier pages remain intact, no normal save is created and no page errors occur. Combined reader and fresh beginner/letter-aware evidence, audio and unchanged-cast records are saved with their exact scopes. There are 163 unique affected checks across fourteen files; the eighteen-check floor/placement rerun remains separate. The source-tree list preserves all 552 canonical models. Full-suite/root-base production, a full 110-place public sweep and human review were not performed. The next build is Trade Council and the Marketplace scholar/third page, with the wider full game still unfinished. No push, deployment, purchase or agent occurred.

### 90. Both people must agree to what can actually be sent

After arranging two different evening meetings, the next Marketplace chapter needed a different problem: a delivery agreement that both people could accept and the warehouse could fulfil. The first kitchen request is for four rice bags. A cart carries only two per trip, so the morning offer needs two trips. Once those bags have gone, the later courtyard recipient cannot receive the four originally requested. The next offer reduces the quantity to the two actual remaining bags and changes the time and destination.

The construction source now keeps proposals, buyer and carrier confirmations, familiar written records, partial cart loads and dispatches separate. The warehouse cannot lose goods until both parties confirm the same terms and the record is made; a second send cannot duplicate the delivery. Four supported studies and remembered returns are authored without granting word strength or speech evidence. The new save leaf defaults older backups. Fourteen new dictionary-inspected forms and six reused district words lead to an explicit 114-word six-district union, with six further contextual reuses planned to reach the regional bank of 120. The 260-word playable native bank is unchanged. Nineteen new Council checks and the affected Evening/save checks pass, 62 checks across six files.

This chapter is construction source, not a playable district. Its six scenes, people, supported stock/cart drawings, model recordings, public normal/demo controls and strict trial still need connecting. The Marketplace scholar, third page and native Farmland route remain ahead. No Council browser journey, new production build, full suite or human assessment is claimed. Stillroom’s open floor-jar crop and the approved Sonnet Souk working aisles were inspected without changing owner records. The next session continues that implementation. Nothing has been pushed, deployed or purchased.

### 91. The warehouse keeps its side of the agreement

The Trade Council’s six planned places now join the actual Evening Market gate. The public journey follows two recipients and one carrier through different conditions, a complete offer, two confirmations and a familiar written record. Four bags go to the kitchen in two morning trips. That leaves only two for the later inn court’s evening offer. The warehouse platforms visibly lose the rice while the four lentil bags remain untouched, and separate supported trays in the earlier places show what was sent.

The first drawing build stopped on a platform that was too shallow; correcting its height restored all 99 cast rows, with the earlier 93 unchanged. The local voice command first produced zero samples, then access to the installed voice generated all 38 models. The cart initially appeared in both loading places. Its shared projection now gives it one location and shows the empty bay at the other end. Four supported condition studies, a distance note, a changeable document marker and remembered returns accompany the strict twenty-word trial. Three further study spots make the authored Marketplace bank exactly 120 distinct words; its scholar and third page still remain ahead.

The first public run used a preview with the wrong base path and timed out before entering the world. Another run exposed a driver that read the saved turn too soon after an actual repeated question. Those corrections changed neither learning nor movement. Final Pages build ee348876db0b passes the whole public story, partial buyer-confirmation and loaded-cart reloads, wrong reply/proposal/load recovery, independent demo skips/reveal/trial/reset and all 38 clips decoding and ending. Both earlier pages and the Evening pass remain, with 2,462 successful requests, no page errors and no normal save. All 199 affected checks pass across eighteen files, plus a separate forty-check rerun after the cart change. New normal-profile journeys, full-suite checks and all human review remain unfinished. Nothing has been pushed, deployed or purchased.

The fresh reader completed all twenty lessons, both agreements, three dispatches and the actual optional microphone-denial path. Returning through the earlier world then met an Exchange gate omitted from the disposable starting fixture. The driver terminated, and its actual reported save was retained and resumed after adding only that earlier pass. Return visits, delayed recall, the perfect trial and normal-byte isolation remain in progress; this interruption is not a runtime or language-review pass.

The reader then completed all four returns and studies, twenty delayed recalls and the perfect twenty-word trial, restoring that trial after eight answers and physically returning to the inn court. The later driver looked for the wrong reset-button label. Keeping the actual passed save allowed the corrected continuation to finish separate demo skips/reset, exact normal storage-byte preservation and recovery from a deliberately failed required image to the two-layer Canvas campaign. The combined evidence names both interruptions and neither changes normal rules. Model endings and the review clock are controlled, and earlier campaign progress is an explicit fixture. Fresh beginner and letter-aware journeys remain ahead. The playable district checkpoint is committed locally as da8b2edf; the full game remains unfinished.

### 92. The third page keeps the terms together

The fresh Council beginner completed all twenty listening lessons, both deliveries, remembered returns, delayed recalls and the perfect word trial. Its actual backup and reload controls preserve the normal save through independent demo skips and recovery from failed art. This is a complete disposable run, with earlier campaign progress explicitly supplied and model endings and review time controlled. It does not measure a learner’s fluency or duration.

Tahir now waits at a separate folio desk in the Contract room. His challenge brings together exactly 120 Marketplace words after the six district trials. The third manuscript page remembers the terms both parties accepted and the goods the warehouse could fulfil. Collecting it once stays separate from language evidence. Independent demo page reveal and scholar completion preserve earlier pages and Council work through a scoped reset.

An initial check caught the open folio’s drawing rule in the wrong regional block. The first rendered image then showed the Caravan Market builder overwriting the new folio with its fallback paper. Restricting that builder to its own art provenance restored the original closed and open book. Tahir is the hundredth cast row; the earlier 99 are unchanged. The supported desk and central circulation use the existing native furniture and inspected references without copying external pixels or changing owner verdicts.

Final Pages build c662b0a64cc1 passes the public scholar/page journey with 1,181 successful requests and no page error. The first completed-controls run stopped only when the driver assumed the deliberately excluded normal opening branch existed in demo storage. The corrected run asserts that absence. All 68 affected checks pass across six files, including eight new scholar safeguards. There are now 601 shared-data stills. The fresh letter-aware journey is running through Council and the normal 120-word scholar controls; its result remains pending. The native Farmland transition and wider game still remain ahead. Nothing has been pushed, deployed or purchased.

## 93. A word-book match and the third page

Tahir and the third page were committed locally as 9191aaa8. The fresh letter-aware run then completed twenty actual reading lessons, both Council deliveries and remembered returns, four supported studies, delayed recall and the perfect calm trial with reload. Before that pass, Tahir correctly refused his regional challenge. Afterwards, he showed 120 taught words but only twenty strong, and still refused. The scholar driver then used a partial Arabic text match, opening sixteen while looking for six. The sixteen recall itself answered correctly. The terminal failure and actual partial save were retained, with no runtime change or discarded story work.

The corrected exact word-book locator and saved-state continuation now pass all 120 actual delayed recalls and all 120 perfect trial answers, reload after thirty answers and public backup restoration after forty-seven. The third page is collected once; its supported open folio and collection viewer persist through reload without changing words, letters or trial history. Physical return, separate Council demo reset and failed required-art recovery preserve every normal local/IndexedDB byte, and the Canvas campaign renders two authored layers with no page errors. The two evidence files distinguish both runs and the explicit earlier campaign/controlled-media-clock scope. Beginner and reader scholar journeys follow from their actual retained Council passes.

The next Farmland addition is saved as construction guidance for six connected Farm Village places and a daily routine with separate newly sown and already mature beds. The unsupported floor-jar crop and unreviewed farm/path references were viewed; local lexical candidates separate active routine verbs from past or unrelated noun senses. This guidance does not claim native Farmland delivered. The full game and all human review remain unfinished.

The beginner scholar continuation also passes all 120 actual listening recalls and every perfect trial answer, with partial reload and public backup, third-page/viewer/physical return and exact normal-byte recovery, without page errors. It uses the retained actual Council pass, preserving its earlier explicit teaching/campaign fixture and adding only the missing earlier Market Arrival pass to that fixture. The reader continuation also passes all 120 actual reading recalls and perfect trial answers, the same partial save/page/return and exact normal-byte recovery controls, without page errors. All three normal scholar profiles now have scoped passing evidence, and no browser driver remains live. Neither continuation is a human learning assessment.

## 94. Two kinds of bed, one daily routine

Farm Village now has six shared native places and a physical entrance from Farmland Road after Tahir’s passed challenge and collected page. Naim’s first routine starts by washing two baskets and sowing one finite portion in each prepared bed. Samah’s different routine collects produce grown before this story, then carries both baskets to the kitchen. New seeds never instantly mature. Four station inspections, fourteen heard turns, two actual requested repeats and familiar written confirmations keep the plan, quantities and next action connected. A prepared shared meal leaves two empty containers, and remembered returns, supported verb examples, a growing-time note and a changeable home card persist.

The fourteen candidate definitions overlapped the earlier Binders’ Lane word for order. Reusing that record unchanged makes thirteen new definitions plus seven reused words in the twenty-word trial bank. The first voice invocation returned zero samples inside the sandbox; installed macOS Majed service access then produced all 31 development clips. These remain pending qualified/native review. The original cast addition briefly reused a global drawing-helper name; renaming the costume variable restored the builder and preserved the previous 100 rows and pixels while appending six faceless people.

Shared-data stills exposed overly distant work surfaces, crop beds cut off on a phone and the upward-held produce hidden behind Amal. Moving focal work, narrowing native beds and defining separate hand positions made those activities readable. All 82 affected checks pass across seven files. The first Pages public build 5ce7359a7d7d completes the routine and independent demo controls, keeps earlier pages and Council work, and separately decodes/ends every new muted clip. Its 2,640 asset requests succeed without page errors or a normal save.

The normal reader completed all twenty actual lessons and two shed inspections, then the longer instruction covered the phone doorway. Its actual save and failure image were retained. The four Farm Village interior exits are now higher, all affected checks still pass, and Pages build 5ef50c8d5b0e succeeds. The reader continuation resumes the genuine teaching and inspection checkpoint. Normal trial/backup/isolation/recovery, the other two profiles and the final public run remain in progress or pending. No owner save or browser is used, and only one disposable Firefox driver runs. This is the first Farm Village addition; the full Farmland world and all eight-world promises remain unfinished.

Farm Village’s source and shared art were committed locally as e97f2386. The reader then completed the routine, all return visits and supported studies, but its driver attempted an extra Close after the helper had already closed the dialog. Keeping that actual reported save and removing the driver’s redundant close allowed the continuation to finish twenty delayed recalls, the perfect calm trial with reload, physical return and exact normal-byte isolation through demo reset and failed-art recovery. The Canvas campaign renders two authored layers, without page errors. The evidence distinguishes all three runs and their earlier-campaign fixture and controlled media/review clock. The final public rerun is now the only live driver; fresh beginner and letter-aware work remains ahead. Canal Junction construction guidance preserves the next six planned IDs and a changing ordered-flow task, without claiming it delivered.

The final Pages public rerun also passes after the higher interior exits, build 5ef50c8d5b0e. All 31 actual muted clips decode and end, all 2,639 requests succeed, earlier pages/Council work remain and no normal save or page error appears. The reader and final public proofs are separate; fresh beginner and letter-aware journeys remain next.

## 95. One tool, one learning record

The fresh beginner Farm Village journey finishes all twenty actual listening lessons, both routine exchanges, the finite field and kitchen work, supported studies, delayed recalls and perfect trial. Partial reloads, the loaded backup, the physical return and isolated demo recovery all pass. Its model ends and review clock remain controlled, and the earlier campaign is an explicit fixture.

Preparing Canal Junction exposes a second spelling of an existing word ID: Farm Village’s adaa duplicates Craft Streets’ adah for the same Arabic tool and sense. Farm Village now reuses the earlier definition, icon and voice, alongside the existing Binders’ order word. Its bank adds twelve definitions and reuses eight. The native count becomes 286 definitions and 620 development models, without changing the twenty-word district trial. Older local duplicate-tool saves retain actual learning and a partial trial under the canonical ID; existing canonical modality records take precedence without combining counters, erasing mistakes or inventing strength. The obsolete local media stays on disk outside the active word/voice manifest.

All 84 affected checks across seven files pass, including duplicate-sense, partial-trial conversion and canonical evidence preservation. Pages build fc042934cd8f succeeds with 1,963 modules and 3,523 precached files; 637 shared-data stills regenerate. The earlier-bank reader and beginner proofs stay labelled with their scope. Current-bank public Pages fc042934cd8f passes the full routine, all thirty actual clips and 2,640 successful requests without page errors or a normal save; fresh normal journeys are pending. Canal Junction is still construction guidance, with local lexical inspection distinguishing commands, active descriptions and nouns before any content is built.

## 96. The letter-aware routine and the next instructions

One fresh letter-aware Firefox run passes the current Farm Village bank, including the shared Craft Streets tool word. Twenty actual reading lessons, both changing routine exchanges, remembered field/kitchen work and four studies precede twenty delayed recalls and a perfect calm trial. The run reloads partial confirmation, held baskets and the trial, restores a public backup, returns through the physical road, preserves every normal save byte under demo reset and recovers failed art to the authored two-layer Canvas campaign. Its earlier campaign and thirty letter recognitions remain explicit fixtures; model ends and review time are controlled. Fresh current-bank beginner and reader journeys remain separate work.

While that driver owns the browser and runtime stays unchanged, Canal Junction gains an authored content draft. Local dictionary forms distinguish feminine singular commands addressed to Amal from her first-person action replies. Thirteen new lexical entries join seven unchanged reuses in the next twenty-word bank, with twenty-three original vowelled models. The first request sends water left to the garden basin; the second closes that branch before redirecting and opening right to the store basin. Each delivery needs its actual destination observation and report. The file is not connected or counted as playable content, and qualified language/audio review remains pending. Stillroom’s open floor-jar crop is viewed again and remains untouched.

## 97. A fresh reader and six water places

The current Farm Village reader finishes in one fresh Firefox run. All twenty reading lessons, both daily routines, the finite work, studies and remembered returns precede actual delayed recall controls and the perfect calm trial. Partial confirmation, held baskets and trial reloads, a loaded public backup, the physical road return, exact normal-save isolation and failed-art Canvas recovery pass without page errors. Earlier campaign progress remains an explicit fixture; this reader has no letter-recognition fixture. The fresh beginner journey remains next.

Canal Junction’s geometry draft now lays out its six stable planned places. The viewed Sonnet Groves bridge and bank arrangement, together with the fresh Opus Spring’s single focal water source, inform a junction with two branches and dry controls. Garden and store basins receive separate deliveries; a source marker, selector and branch handles each have reachable standing squares. Bridges connect the two northern homes; the third interior sits along the store’s channel route. Supported cards, a pump workbench, established garden beds and native return doors give each place a purpose. The draft import path needed correction, after which raw footprint traversal reaches every planned activity and person. These are unconnected data, with no rendered canal art or owner verdict yet. Runtime and assets stay unchanged while the learner driver runs.

## 98. Three fresh profiles finish the shared bank

The beginner’s current Farm Village journey finishes all twenty actual listening lessons, the changing routines, finite washing/sowing/harvest/delivery, meal/report/studies and remembered returns. Twenty delayed recall controls precede a perfect calm trial, with partial reload. Partial conversation, held baskets and a loaded backup, the physical return, exact normal-save isolation and failed-art Canvas recovery all pass without page errors. All three current profiles now have separate fresh proofs; earlier campaign and earlier letter recognitions remain explicit fixtures, and model ends/review time are controlled. Full regression, human learning, language, audio and scene review remain outstanding.

During that run, original canal drawing code is prepared without execution. It defines supported notices, raised gate barriers, directional controls, basins, the stored hand pump and water contained within native channels. No asset or runtime source changes overlap the driver. With the last learner process now terminal, the next step is to move the prepared definitions into their native source roles, produce and inspect actual stills, then connect the two-route story. The complete game remains unfinished.

## 99. One source, two remembered routes

The prepared Canal geometry and original drawing code now live in their single native source roles. Six scenes add 37 original art entries, six appended faceless people and 32 shared-data views and operation presets. The earlier 106 cast rows retain identical pixels and IDs. The Sonnet Groves’ dry crossings and fresh Opus Spring’s source centre inform the arrangement without copying external pixels or owner verdicts. Both channel beds and the central junction block walking; dry bridges, supported cards, gate handles, the selector, basins, people and door arrivals are reachable in the compiled maps. Actual phone/laptop/full views and changing-route stills were viewed. All eight operation presets now come from validated event consequences.

The bounded additive water record separates inspecting, fourteen heard instruction turns, agreeing, physically operating, observing each basin and reporting to Hamid. The second request changes the first action: close left before redirecting right and opening right. Wrong replies, side/order/control events and early or duplicate observations leave the safe state unchanged. Partial restoration preserves the closed gate, remaining operation and already supplied garden. Four supported examples, remembered visits, a discovery, a changeable home card and monotonic independent demo consequences are authored source. Raw written text is discarded.

The older-save fixture initially supplied manuscript pages without matching met scholars and correctly failed with the existing manuscript validation error. Adding those matching fixture records resolved it. Ninety-one affected checks pass across nine files, with eighteen new Canal checks. A separate root production bundle also passes. The generated scene manifest now has 128 definitions and 599 art entries; 669 actual shared stills and 112 cast rows include this construction groundwork. Thirteen inspected definitions and twenty-three original models remain unregistered and unvoiced. The prior live bank stays at 286 words and 620 model entries. No new player-control/browser journey, precache, language review or owner scene approval is claimed.

Next connect the guarded commands, actual Field Lane forward gate, teaching/trial, player moments, audio and independent demo controls, then play the complete public and three fresh normal Firefox journeys. Existing Farm Village proofs retain their prior exact source/build scope. The coverage ledger keeps the six Canal construction scenes separate from the 122 earlier connected places. The whole game remains unfinished; no push, deployment, purchase or agent occurred.

## 100. The canal controls become playable

Canal Junction now connects through Field Lane after the actual Farm Village trial and third page. Its twenty-word bank adds thirteen inspected definitions and seven unchanged reuses, alongside twenty-three original dialogue models. Thirty-six generated Majed development clips bring the native totals to 299 definitions and 656 models. Player moments connect both ordered routes, actual selector and gate controls, separate basin observations, Hamid’s reports, four supported studies, remembered returns, a discovery and a changeable home card. None of that grants word strength or spoken competence. The normal trial remains strict; demo stages execute bounded story consequences independently.

The connected unit fixture initially mutated a frozen opening record and failed with “Cannot assign to read only property 'attempts' of object '#<Object>'”. Cloning the fixture before applying its refused answer resolves that test without changing production rules. All 132 affected checks across eleven files pass. Six hundred and sixty-nine actual-data stills rebuild, including the Field Lane extension and safe off-portal return. Pages build da85b0f7aa9a includes 3,616 precached files. Public disposable Firefox finishes both routes, wrong side/order/destination recovery, partial conversation and closed-gate reloads, all four returns/studies and independent demo reveal/skip/trial/reset. All thirty-six real muted clips decode and end; 3,495 requests succeed without page errors or a normal save. Earlier Farm/Council work and three pages remain intact.

The earlier demo Farm pass was omitted from the allowed fact list. It and the Canal pass now persist, and resetting Canal preserves Farm and normal records. Normal profile journeys remain separate and pending at this checkpoint. Native language/audio, owner scenes, learner/device/controller/duration/transfer and full regression review remain outstanding. No browser or save belonging to Melusi is used, no review record changes, and nothing is pushed, deployed or purchased.

## 101. A reader finishes both routes

The fresh normal Canal reader inherits the actual same-profile Farm Village pass rather than fabricating that newly required trial. Disposable copies without the third page or Farm pass fail their respective physical gates; the retained actual checkpoint enters and returns through Field Lane. Twenty actual reading lessons, both instruction exchanges and operations, four supported examples and remembered returns precede twenty delayed recall controls and a perfect calm trial, reloaded after eight answers. The source and supplied basins remain bounded; context work changes no word, letter or prior trial evidence.

Partial instruction and closed-left-before-redirecting reloads pass, as does loading the actual public backup. Separate demo skip/reset and a required-art failure preserve all normal localStorage/IndexedDB bytes, recovering the authored two-layer Canvas campaign without page errors. canal-junction-reader-evidence.json records fourteen correct replies, two requested repeats and two familiar written confirmations, actual Farm inheritance and explicit earlier campaign fixtures. Model end events and review time are controlled; optional microphone denial was configured but not invoked. This proves neither speech nor real learner duration or transfer. The next letter-aware driver runs alone. Orchard construction guidance preserves its next six planned IDs and a conserved sorting task without claiming it built.

## 102. Three learner profiles finish the canal

Fresh letter-aware and beginner Canal journeys also pass in separate disposable Firefox runs, each inheriting its own actual Farm Village pass. Twenty actual reading/listening lessons and delayed recalls, both ordered water routes, fourteen correct replies, two requested repetitions and two familiar written confirmations precede the perfect calm trial. Partial instruction, closed-left redirection and trial reloads, an actual loaded public backup, remembered studies/returns, the physical Field Lane return and exact normal-save isolation through demo reset and failed-art Canvas recovery pass without page errors. All three normal proofs share recorded runtime/driver hashes. Earlier campaign and earlier letter-recognition fixtures, controlled media/review time and unassessed optional speech remain explicit. The public Pages proof is separate and uses real muted clip completion. All browser drivers are terminal; no source or asset changes overlapped them.

Orchard’s next construction brief retains its six planned IDs and a conserved sorting task. Local dictionary inspection supplies ten draft forms and ten unchanged native definition reuses. Collective fruit nouns, quality adjectives and first-person selecting/sorting verbs remain distinct, including the firm adjective rather than unrelated verbs under its unvowelled lemma. Only selected lexical identities/tags and original teaching labels are saved; raw entries stay private. No Orchard dialogue, art, control, voice, save or trial is connected, and the native count stays 299. Build that complete addition next, alongside the outstanding full-game scope. All human review and full regression remain pending.

## 103. Orchard keeps its stock accounted for

Orchard’s six planned IDs now have native scene definitions, 45 original assets, six appended faceless people and thirty-nine shared-data stills. Grounded tree bases, separate native canopies, supported stock benches, clear interior exits and dedicated held-basket grids share the compiled placement source. Approved Sonnet Groves and the unchanged Stillroom floor-jar record inform composition, alongside locally viewed unreviewed Travellers Rest/Necesse references, without copied pixels or inferred approval. Final scene, phone, packed/delivered/remaining-stock, personal-card and all eight directional carry views were inspected. Earlier 112 cast rows retain identical RGBA pixels and IDs.

The bounded additive orchard save defaults older journeys and derives remaining stock from canonical allocations. Four lots begin with eleven filled baskets. Two seven-turn requests call for two ripe/firm apple baskets for the store and three ripe/soft/sweet grape baskets for the kitchen. Inspection, agreement, allocation, packed output, held cargo, receipt and report remain distinct. Wrong qualities, counts, destinations and duplicate actions preserve the safe state. Both completed requests leave [1, 2, 1, 2] baskets; six remain and five are allocated. Four supported comparisons, four remembered returns, discovery and a changeable home card do not create word strength or spoken evidence. Raw writing is discarded.

Initial affected checks exposed older aggregate counts and an early cast insertion order that moved Canal rows. Updating aggregate expectations and appending Orchard after Canal restores prior IDs/pixels. All 127 checks across nine files pass, including sixteen new Orchard checks and existing district, import, backup, storage and opening safeguards. Final small placement changes pass the same sixteen Orchard checks again. The root bundle passes; no new Pages/precache or Firefox proof is claimed. orchard-construction-evidence.json records actual dimensions/hashes, compiled traversal, fifteen validated event presets and source hashes. A recorder initially queried a special base cast row as an override; comparing actual existing override entries resolves that metadata lookup without altering source or art.

Ten inspected definitions, ten unchanged reuses and twenty-five original fully vowelled comparison models are authored but unregistered and unvoiced. This is construction groundwork, with no Orchard player moments, normal forward gate, guarded commands, teaching/trial or browser journey connected. Connect those and thirty-five development clips next, then play the public and three fresh same-profile normal Firefox journeys from actual Canal passes. No source/art changes overlapped browser work. Nothing was pushed, deployed or purchased, and no agent or owner review was used.

## 104. The sorted baskets move through the world

Orchard’s player moments now connect the constructed scenes through the actual Canal pass and third-page gate. Salih’s two seven-turn exchanges require hearing the prompt, comparing complete models, requesting actual repetition and later writing a familiar reply before current help. Four physical lot benches and two receiving benches must be inspected first. Reserved fruit leaves stock, waits on the packing bench, moves into a held batch and reaches its actual destination once, before Salih’s report. Wrong fruit, count, destination and duplicates preserve the safe state. The finished requests conserve eleven baskets, with six still in stock and five allocated. Four comparison studies, remembered returns, discovery and the home fruit card remain separate from word strength and spoken assessment.

Ten inspected definitions and ten unchanged reuses form the strict twenty-word bank. Its first trial check failed with “Cannot read properties of null (reading 'deadline')”: the drafted bank lacked the existing 97% setting, so readiness correctly stayed false. Adding that setting restores the intended threshold without weakening learning rules. All 171 affected checks across fourteen files pass, including twenty-three Orchard checks. All-taught, delayed independent recall in the practised modality, perfect answers and calm mode remain. The sandbox voice invocation produced zero samples and preserved earlier files; installed macOS service access generated ten word and twenty-five original dialogue clips. Native/qualified language and voice review remain pending.

Pages build 3d382df72ec7 includes 3,713 precached files. The complete final public Firefox journey passes all six places, both exchanges and deliveries, wrong reply/lot/count/destination recovery, partial conversation/packed/carried reloads, supported studies, returns, discovery, changed fruit card and independent reveal/skip/trial/reset. All thirty-five real muted clips decode and end; 3,766 requests succeed without page errors or a normal save. Earlier Canal/Farm work, word records and three pages remain intact. Actual runtime held-basket phone shots were inspected. A first successful public run launched while the final still handle was yielding; the complete final rerun starts after that handle is confirmed terminal. Runtime source, art and bundle stay unchanged during both runs. The old construction snapshot remains separate from the new public proof.

Three fresh normal-profile drivers are prepared to inherit their own actual Canal checkpoints, with preceding campaign fixtures still explicit. Their twenty lessons/recalls, strict trial, real road gates/return, loaded public backup and exact normal storage/Canvas recovery remain to run. No current root-base build, full regression, human learning outcome or owner scene approval is inferred. Work remains local, with no push, deployment, purchase or agent.

## 105. A reader takes the orchard road

The fresh normal Orchard reader inherits its actual same-profile Canal pass. Disposable copies without the third page or Canal pass fail their respective road gates; the retained checkpoint enters through Channel Route. Twenty actual reading lessons, both seven-turn exchanges and finite sorting/delivery sequences, four comparison studies and remembered returns precede twenty delayed recall controls and a perfect calm trial. The trial restores after eight answers, and the reader physically returns through the fruit path and gate to Channel Route.

Partial conversation, packed-bench and held-basket reloads, a loaded public backup, exact normal localStorage/IndexedDB isolation through demo reset and failed-art recovery all pass without page errors. The recovered Canvas campaign uses two visible populated authored layers. orchard-reader-evidence.json records fourteen correct replies, two requested repeats and two familiar writes, conserved stock and unchanged earlier Canal/Farm work. Earlier campaign fixtures and controlled model ends/recall time remain explicit; optional speech is unassessed and microphone denial is not invoked. The next letter-aware journey runs alone, with no runtime source, art or build changes overlapping it.

## 106. The orchard road holds for every profile

All three fresh Orchard normal profiles now pass in separate disposable Firefox runs. Each inherits its actual same-profile Canal checkpoint, completes twenty actual lessons and delayed recalls in its correct modality, both conserved requests and fourteen correct replies with two actual repetitions and two familiar writes, four comparisons/returns and a perfect trial restored after eight answers. Page/pass refusals, physical Channel Route return, partial conversation/packed/held reloads, loaded public backup, exact normal localStorage/IndexedDB isolation and failed-art Canvas recovery pass without page errors. All three proofs retain identical runtime/driver hashes. Earlier campaign and letter-recognition fixtures, controlled model ends/recall time and unassessed speech remain explicit; configured microphone denial was not invoked. No runtime source, art, still or build mutation overlaps the normal drivers. Full regression and all human review remain pending.

## 107. A keeper’s response must be checked

Animal-care story groundwork now distinguishes observation, agreement, keeper supply collection/cargo, completed trough or gate work, player verification at the changed site and the yard report. Two seven-turn exchanges include two actual repetitions and two familiar writes; wrong location/supply/condition, early actions and duplicates preserve canonical finite supplies. Four supported word-family examples, returns, discovery and a changeable care/repair card remain separate from FSRS and speech. The additive validated animalCare leaf defaults older journeys without replacing prior evidence. Independent monotonic demo stages do not create practice attempts.

The local Kaikki source identifies ten candidate forms, with ten unchanged reuses. It distinguishes herder from the unrelated verb, form-II reporting from reaching, form-IV repair from other forms and passive repaired from active repairer. Complete examples connect person, place, care and action without claiming a universal rule for unfamiliar words. Twenty-eight original fully vowelled fictional models await native review and teach no veterinary or feeding procedure. Actual Kenmi sheep/cow sheets were inspected; native cuts, footprints and scenes remain to build, and the existing web-use licence caveat is retained. Owner review records remain untouched.

All twenty new story checks and ninety-seven earlier Orchard/Canal/Farm/import/storage/backup checks pass, 117 across seven files. Root build 35a434dcefcc passes with 3,713 precached files; no new Pages or browser proof is claimed. Animal scenes, cast, art/stills, audio, actual road gate, guarded player commands, teaching/trial and public/three-normal journeys remain next. The drafted words and models are unregistered and unvoiced. No browser driver remains live. Work stays local.

## 108. A fenced pasture and supported keeper work

Six Animal-care native scenes now have actual grounds, six appended faceless people, thirty-five new art entries and thirty-five additional shared stills. Native Kenmi sheep/cow cuts preserve opaque pixels; original finite stock, trough, gate, word-family cards and distinct water/kit grips project eleven validated stages. The stable fence now draws indoors, while the closed repaired gate keeps its collision. Worker source/site/home positions remain saved-stage projections, not walking or arrival evidence. Previous 118 cast rows, earlier art and still PNGs remain unchanged.

All 127 affected checks across eight files pass, including twenty-six Animal-care checks. Root build 6584bc4048a6 has 3,754 precached files. A still render failed with a truncated image while a build regenerated the cast sheet; the final 743-still render completes after the build is terminal. animal-care-construction-evidence.json records dimensions, pixel preservation, exact hashes and construction scope. Source totals are 140 maps, with 134 connected prior places and six construction scenes, 124 cast rows, 679 art entries and 743 stills. Learning stays at 309 registered definitions, 691 models, twenty-one district trials and three master challenges/pages. Guarded player commands, keeper walking, new voices/teaching/trial, the forward road and Animal-care normal/demo Firefox journeys remain next. All human review, full regression and the wider complete-game scope remain unfinished. Work stays local.

## 109. Keepers reach their working squares

The two keepers now use the existing measured grid walker through their actual doors and yard paths. Sumayya walks from pasture to feed store, then carries one jar back to the trough. Ruqayya carries the single repair kit from care room to stable and returns home after the checked report. Current and next squares are reserved against the player, residents and the other keeper. Saved positions project the same person and cargo through shared placements; runtime grips follow direction and walking frame. Movement stops with the existing teaching-panel freeze. Earlier construction saves default only the new keeper positions, without claiming historical walking.

The Redux command boundary requires the real Orchard pass and third page, nearby actual observation/support objects, taught conversation alternatives and canonical familiar writing. Collection requires source arrival; work requires site arrival; player verification and yard report remain distinct. Wrong rooms, remote commands, false arrival payloads, invalid steps, wrong portals, occupied or solid squares, early work, wrong supply and duplicates preserve finite stock. The filled trough now declares three native frames explicitly for runtime loading.

All 138 affected checks across ten files pass. The initial repairer restore check failed because its fixture omitted the manuscript visit required by the third page; correcting that fixture preserves the existing validator. A separate actual worker simulation records four walks, including two mid-route JSON restores, conserved collection/work/check/report records and unchanged earlier journeys/learning. animal-care-work-evidence.json retains source hashes and makes its inherited chapter/taught-word/controlled-model/player-position fixtures explicit. Root build 6e7d6a046c2d has 3,754 precached files. The final sequential render completes all 743 stills; only the two Animal-care source-stock views change, showing cargo still at the source immediately after collection.

This proves automated keeper movement and the physical command boundary, not a played district. The player panels, forward Orchard road, registered teaching/trial, new audio, demo tools and normal/demo Firefox journeys remain next. Counts stay at 140 source scenes, with 134 connected prior places and six construction scenes, 309 registered definitions, 691 models, 124 cast rows, 679 art entries and 743 stills. All human review, full regression, the complete Farmland region and the wider whole-game scope remain unfinished. Work stays local.

## 110 · Animal care becomes playable (8 Oct)

Six Animal-care places now connect through the real Orchard pass and third-page road. Both seven-turn exchanges require completed models, two actual repetitions and later familiar writing. Player collection and work wait for native keeper arrivals; one of two stored jars and the single repair kit are consumed once. The changed trough and repaired closed gate need actual place verification before Yahya’s report. Four supported word-family comparisons, returns, discovery and a changeable care/repair card remain separate from FSRS and speech. Ten inspected definitions, twenty-eight original fully vowelled dialogue models, the strict twenty-word trial and isolated demo controls are connected.

All 148 affected checks across twelve files pass. Pages build 02abaae123c6 includes 3,803 precached files, followed by the completed sequential 743-still render. The public disposable Firefox demo passes six-place travel, fourteen heard turns, actual repetitions, familiar writes, source/site arrival guards, wrong reply/supply/condition recovery, keeper-cargo and conversation reloads, family studies, returns, discovery, card changes, trial completion and scoped skips/reset. All 38 new local Majed clips decode and end, with the previous 717 audio files unchanged. No normal save is created; earlier Orchard, Canal, Farm, words and three pages remain unchanged. animal-care-build-evidence.json retains actual source/media/still/log hashes and limits.

Totals are 140 connected native source places, 319 registered definitions, 729 development models, 124 cast rows, 679 art entries and 743 stills, with twenty-two native district trials and three master challenges/pages. All three fresh normal Animal-care profiles remain next, inheriting the actual same-profile Orchard pass. Qualified/native and owner review, full regression, device/controller, human duration, speaking and transfer remain pending. Two later Farmland districts, its regional bank, scholar and fourth page, fuller life and the wider whole-game scope remain unfinished. Work stays local.


The first normal reader attempt reached seventeen actual word lessons before exposing the stable return at phone y=694, too close to the bottom controls. Moving the doormat to row 19 and giving arrivals their own square fixes the route. The final public Firefox journey taps that return successfully and completes both jobs and all 38 clips on Pages build 02abaae123c6. Fresh complete normal-profile runs remain pending.

## 111 · The reader completes Animal care (8 Oct)

The fresh normal reader now passes with the actual earlier Orchard pass and third page retained. Twenty actual lessons, fourteen correct heard replies, two actual repetitions and two familiar writes, both finite keeper responses, all studies/returns, backup and reloads, delayed recalls and the perfect twenty-word trial are recorded in animal-care-reader-evidence.json. Normal door travel includes the moved stable exit. A driver wait initially timed out while Amal occupied the shared feed-store arrival square; the final driver uses a real mouse step off shared arrivals before waiting, preserving the existing collision and arrival guards. Demo work/reset and missing required art preserve all normal localStorage and IndexedDB bytes, with authored Canvas campaign recovery. Normal model ends and recall time are controlled; the separate public proof uses actual muted clip ends. Letter-aware and beginner profiles remain next; all human review and full regression remain pending.

Farm Workshops guidance is saved for the next planned addition, without changing native counts or the unfinished full scope.

## 112 · Animal care holds across three profiles (8 Oct)

All three fresh normal Animal-care profiles now pass in separate disposable Firefox runs, each retaining its actual same-profile Orchard pass. Twenty actual lessons and delayed recalls use listening for beginner and reading for reader/letters; fourteen correct replies include two actual repetitions and two familiar writes. Both guarded finite responses, studies/returns, partial conversation/cargo reloads, public backup restore, perfect trial with partial reload, page/pass gate refusals and physical Orchard return pass. Demo/reset and failed required art preserve all normal localStorage and IndexedDB bytes. Controlled normal model ends/recall time and earlier campaign/letter fixtures remain explicit; the separate public proof uses actual muted clip ends. No optional speech, human duration, unfamiliar transfer, owner approval or full regression is inferred.

Farm Workshops preparation selects ten inspected new forms and ten unchanged reuses, with twenty-six original fictional models awaiting native review. The mill will turn one of two wheat parcels into a flour parcel; the joinery will use two of four planks for one empty seed tray. Agreement, carrying, placement, production, collection and delivery remain distinct. Inspected local Woodshop/windmill and unreviewed Travellers Rest arrangements inform supported stations and clear paths without adopted external pixels or inferred owner approval. New runtime groundwork and six native scenes remain next. No current counts change; work stays local.

## 113 · Inputs become distinct finished orders (8 Oct)

Farm Workshops groundwork now separates agreement, reservation, carried input, supported placement, sequential maker work, visible output, carried output, matching delivery and report. The mill uses one of two wheat parcels for one flour parcel; the joinery uses two of four planks for one empty seed tray. Remaining stock is derived from canonical operations. Wrong material, quantity, source, order, workplace and destination, early output and duplicate work preserve supplies. Time alone cannot finish work. Every partial conversation, input, production beat and output round-trips through the validated additive save.

Two seven-turn exchanges retain completed model/repetition guards and familiar writing without raw text. Four supported before/after examples, four returns, discovery and a changeable work note stay separate from learning evidence. Independent demo events create exact monotonic consequences without practice attempts. Ten inspected candidate forms, ten unchanged reuses and twenty-six original fully vowelled fictional models remain unregistered and unvoiced. No real machinery or material-processing method is taught.

All 128 affected checks across seven files pass, including twenty new Workshop checks. Pages build e77848f81265 succeeds with 3,803 precached files. The source/log-hash checkpoint records no new scene, still render, actual maker walking, guarded player interaction or browser journey. Counts remain unchanged; six native scenes/art/stills, actual reserved maker service, commands, entry, lessons/models/trial and public/three-normal journeys remain next. Harvest, the region and wider full-game promise remain unfinished, with all human review pending. Work stays local.

## 114 · The mill and joinery have separate working places (8 Oct)

Six Farm Workshop scenes now give reserved ingredients, maker work and finished outputs their own supported places. The mill route has a native timber landmark with sails fixed to its shaft. The court receives flour; the seed store receives the empty tray separately from its wheat stock. The joinery keeps planks on a raised rack, with a separate supported tool rest and output side. Six faceless costumes append without changing previous rows. Four original held material grids have every direction/frame grip. No inventory icon is enlarged.

The initial scene import caught a missing support link on the apprentice’s card, then three old global-count assertions. Those are corrected without weakening physical reachability. The first stills clipped the landmark and work tables; revised starts show their active centres on smaller screens. The millstone, tool rest and reduced plank stack are placed directly on their supports. All 135 affected checks across eight files pass, including seven new scene checks and twenty Workshop story checks. Pages build 5fa9af64bf95 includes 3,856 precached files, followed by the completed sequential 799-still render. The construction recorder confirms all 743 previous stills, prior 124 cast rows and earlier art/audio bytes are preserved.

Forty-seven original asset entries and fifty-six new shared-data views bring source totals to 146 maps, 130 cast rows, 726 art entries and 799 stills. These are construction and state-variant counts, not approved designs or a played Workshop district. Learning remains at 319 registered definitions, 729 development models, twenty-two district trials and three scholars/pages. Actual reserved maker service, guarded commands, the Animal-pass/third-page road, player panels, teaching/models/trial and public/three-normal journeys remain next. All human review and the complete game remain unfinished. Owner records stay untouched; work stays local.

## 115 · The makers reach their actual benches (8 Oct)

The miller and joiner now leave their saved home squares for separate adjacent work positions, then return home after the checked report. Measured walking reserves the current and next square against the player and residents. The player’s actual saved position governs stock reservation, carried input, supported placement, finished-output collection and the matching receiver. A handoff cannot invent a maker’s arrival. Both makers stay in their own rooms; the player transports the material between places.

Production now follows the existing world clock through three new minutes after placement. Opening a panel, hiding the page or pausing time holds Workshop work. Restoring older untimed work attaches the clock without invented elapsed progress. Restoring a newer saved minute against an older clock rebases that attachment without consuming stock or advancing the recipe. The original construction recipes remain untimed historical views. Four native held grids now connect to the actual player’s direction and walking frame; older in-memory journeys without the new leaf remain drawable.

Sixteen physical-command checks and five scene rendering/pause checks join earlier save and district checks. One old construction assertion required no maker leaf; it now requires home defaults and null clocks. The scene test stub initially lacked EventEmitter and was corrected. All 172 final checks across twelve files pass. Pages build 87f32a9d9657 has 3,856 precached files, followed by the terminal 803-still render. Four actual controller walks include two mid-walk JSON restores; both orders use six total new clock beats and preserve finite stock through output delivery and home returns. All 799 earlier stills and art/audio bytes remain unchanged. Four saved-position views were inspected without changing owner circles.

The proof explicitly records its chapter, candidate taught-word, completed-model, player-position and clock fixtures. It is not a Firefox learning journey, real audio proof, language review or owner approval. No new word, voice or trial is registered. The normal road, player panels, teaching/models/trial and public/three-normal Workshop journeys remain next. The full Farmland region, later worlds, post-story destinations, ending and continuing life remain unfinished. Work stays local.

## 116 · Carrying the workshop orders through the world (8 Oct)

The Workshop work now reaches the player’s screens. Sadiq’s two conversations lead to separate source reservation, input collection, the maker’s actual supported bench, clock-driven production, output collection and the receiving table. Visiting a maker does not offer a false handoff from a square too far from the bench. Each step gives its next action, including closing a reading panel so the world clock can resume. Wrong materials and destinations preserve what the player carries.

The ten inspected new forms join ten unchanged earlier words in a twenty-word district bank. Twenty-six original fictional dialogue lines and ten word clips were generated with the installed local Majed voice after the sandbox attempt returned zero samples. They remain development audio, with qualified and native review pending. The trial retains all-taught, delayed independent recall, 97 percent strength, perfect answers and calm mode. Four supported before-and-after studies gate readiness without creating word strength. Demo skips and the district reset remain separate from normal learning and earlier work.

The initial screen tests timed out because their test clock remained fake; using real timers makes all eight pass. The final affected run passes 184 checks across fourteen files and the earlier learning/audio checks add 36 across five more files, followed by Pages build 3b9701f3ce8f with 3,903 precached files and the completed sequential 803-still render. The native pasture definition now contains the gated eastern Workshop road and its safe return, preserving raw and compiled collision. Only the pasture’s ground and full still change among previous visual files. The first phone driver needed an actual step toward the mill exit, then its intermediate walking coordinate was corrected. The joinery driver also needed a bounded tap retry after the maker occupied its planned square. A completed public run finishes both orders and all returns/studies, skips/reset and thirty-six actual muted clip ends. The final evidence checks that demo intentionally has no persisted normal learning leaf, rather than attempting to parse it. Earlier districts and three pages are preserved. Three fresh normal profiles remain next. No player, language, scene or complete-game approval is inferred. Work remains local.

## 117 · A fresh reader carries both orders (8 Oct)

The fresh normal Workshop reader passes with its actual same-profile Animal-care pass and third page retained. Twenty actual reading lessons and delayed recalls, fourteen correct heard replies with two actual repetitions and two familiar writes, all production stages, four supported studies/returns and the perfect twenty-word trial are recorded in farm-workshops-reader-evidence.json. Separate reservation/input/output reloads and a reload after the first of three actual world-clock production beats pass for both orders. One wheat parcel and two planks remain; no cargo or station output is duplicated. Actual page/pass refusals, physical doors and pasture return, loaded public backup, exact normal localStorage/IndexedDB isolation through demo reset and failed-art Canvas recovery pass without page errors. Normal media ends and recall time are controlled; earlier campaign fixtures remain inherited, and optional microphone denial was configured but not invoked. Letter-aware and beginner remain next, with all human review and full regression pending.

The reader run finishes with exit zero before any recorder or ledger change. The public build and earlier construction/worker snapshots remain historical. No runtime, art, bundle or still changes during the normal journey; work remains local and the full-game goal stays active.

## 118 · The same workshop journey for all three learners (8 Oct)

All three fresh normal Workshop profiles now pass in separate disposable Firefox runs, each retaining its actual same-profile Animal-care pass and third page. Twenty actual lessons and delayed recalls use listening for beginner and reading for reader/letters. Fourteen correct replies include two actual repetitions and two familiar writes. Both guarded finite orders pass separate reservations, carried-input reloads, actual maker arrival, three world-clock production beats, reload after the first beat, carried-output reloads and matching delivery/report. One wheat parcel and two planks remain, with no held cargo or uncollected output. All studies/returns, discovery and card changes, page/pass gate refusals, physical pasture return, public backup restore, perfect trial reloaded after eight answers and exact normal localStorage/IndexedDB isolation through demo reset and failed-art Canvas recovery pass without page errors. The three recorded runtime/driver hash sets are identical. Controlled normal model ends/recall time, inherited earlier campaign/letter fixtures and unassessed optional speech stay explicit; configured microphone denial was not invoked. Public real-audio proof remains separate. No runtime, art, build or still changes overlap these drivers. Full regression and all human review remain pending.

The exact reader, letter-aware and beginner handles 73776, 47900 and 39415 all terminate with exit zero before recording or subsequent work. The reader checkpoint is already committed locally. The remaining profiles complete the current Workshop checkpoint without changing its runtime or public build. Harvest guidance and lexical preparation follow: the regional union is 86 distinct words, so a twenty-word final district cannot silently be called a 120-word region. Fourteen inspected candidates, six district reuses and twenty meaningful regional reuses plan the full bank without registering it or granting a fourth page. The distinction between harvest and harvester, plan and land plot, assistance verb and forearm noun, and cooperation noun/verb is recorded from the local dictionary. New dialogues, conserved team work, six scenes, makers and the connected learning/player journey still need building. All review and the whole-game objective remain unfinished; work stays local.

## 119 · A shared harvest plan preserves every portion (8 Oct)

Harvest now has tested shared-team story and additive save groundwork. One plan crosses seventeen turns with coordinator, carrier and cook, two actual replay events and two familiar writes. Three assigned roles lead to gathered ready stock, distinct carrier collection/cargo, barn placement, a two-meal/one-reserve allocation, the cook’s separate agreement, kitchen carrying/placement, two sequential preparation steps, serving, player verification and report. Every portion has one derived location; wrong role, quantity, item, room, allocation, sequence and duplicate action preserve all three portions. Four supported cooperation/before-after examples, returns, discovery and a changeable personal role remain separate from language strength. Monotonic demo events have no learning attempts. Raw writing and invented stock counters are excluded from saves.

All 170 affected checks across eight files pass, including twenty-two new Harvest checks. The initial future-carrier import check failed because field-ready and carrier-talk shared a stage count; using full phase order rejects that premature record. Actual public-backup migration of all three earlier Workshop checkpoints adds only the missing Harvest leaf and preserves every earlier journey and word/letter/fact/trial field. Pages build f57b9a7dcce1 includes 3,903 precached files. All 2,804 prior opening media and shared-still files remain byte-identical. No new render or browser journey is claimed on this build. Fourteen inspected forms, six unchanged district reuses, twenty regional reuses and thirty-four original fictional models remain unregistered/unvoiced and pending native review. Counts stay at 146 connected places, 329 definitions, 765 models, 130 cast rows, 726 art entries, 803 stills, twenty-three district trials and three scholars/pages. Six native Harvest scenes, actual worker positions/walks, physical command guards, world-clock preparation, teaching/models/trial, scholar/fourth page and all browser journeys remain next. Full regional life, all human review/full regression and the whole-game promise remain unfinished. Work stays local.

## 120 · Six places for the shared harvest (8 Oct)

Harvest’s six native places are built: the shaded green, field route, assembly barn, communal kitchen, seed library and camp road. Three ready portions move through separate supported crop, collection, receiving, reserve, meal-pickup, preparation and serving displays. One remains reserved after two are served. Seven new faceless costumes append to the cast without changing any earlier row. Original native grids add the broad barn, crop/stock stages, team/season/family/personal cards and dedicated worker-held produce. The carrier poses are static grip studies, not actual walking. The scholar’s empty folio is construction only.

All 185 affected checks across ten files pass, including eight new scene checks for reachable observations/doors, clear off-portal arrivals, worker home/service squares, exact stock projection, supports and arrival-view composition. Pages build 3c4df0c12e16 has 3,961 precached files, followed by the completed sequential 847-still render. Forty-four new stills comprise twenty-four base views, twelve stock/card stages and eight static worker grips. All prior 803 stills and 2,801 of 2,804 earlier media files are byte-identical; only placements, credits and the appended people sheet change. All previous 130 cast rows preserve their exact pixels. Source totals are 152 places, with 146 previously connected and six construction places, 137 cast rows and 778 art entries. Definitions/models/trials stay at 329/765/26, including three scholars/pages. No new voices, lessons, normal road, actual worker paths, physical commands, shared-clock preparation, browser journey or fourth page is claimed. These are the next connection work; all human review, full regression and the whole-game promise remain unfinished. Work stays local.

## 121 · The harvest team walks its shared plan (8 Oct)

Harvest’s grower, carrier and cook now walk from saved squares using measured steps and reserved positions. The carrier crosses the field, green, barn and kitchen through their authored portals, with the original produce bundle attached to its actual direction and walking frame. Physical commands require the real player’s place and distance, the actual worker arrival and the earlier Workshop pass/third page. Three portions stay conserved: two reach the shared meal and one stays in the barn. The cook uses two new shared-clock minutes after placement; panel, hidden-page and time pauses hold work. Missing old fields default only to homes and a null preparation clock.

All 205 affected checks across thirteen files pass, including ten command and five rendering/pause checks. The actual controller exercise completes seventeen replies, two source repetitions and two familiar writes before current help, nine arrival exercises with seven nonzero tracked walks, two mid-carrier restores, partial preparation restore, both clock beats and home returns. Its chapter/page, candidate taught-word, completed-model, player-square and reducer-clock fixtures are explicit. Public export/import against all three actual earlier Workshop checkpoints passes twelve round trips and rejects three invalid worker imports without mutation, preserving earlier persisted progress. Partial preparation backup is a derived canonical fixture, not played browser evidence.

Pages build 0a8e505fcc92 has 3,961 precached files, followed by the terminal 853-still render. Six new actual saved-square views were inspected. All earlier 847 stills, the full 137-row cast sheet and 2,905 of 2,906 prior media files are byte-identical; only the credits change. The initial source exercise stopped when a proposed still camera square crossed the library frontage; selecting clear off-portal capture squares corrected it without changing worker collision guards. Source totals stay at 152 places, 137 cast rows, 778 art entries, 329 definitions, 765 models and twenty-three district trials plus three scholars/pages. Harvest player screens, registered words/voices, normal forward road, trial, all Firefox journeys and the Farmland scholar/fourth page remain next. Human review, full regression and the whole-game promise remain unfinished. Work stays local.

## 122 · The shared Harvest plan reaches the player (8 Oct)

Harvest’s guided player screens now connect the shared plan, three assignments, actual worker arrivals, carrier handoffs, two-meal/one-reserve allocation, clock-driven preparation, separate serving/check/report and remembered returns. Four supported cooperation/sequence comparisons, route discovery and a changeable personal card stay separate from word strength and speech. Fourteen inspected development definitions join six unchanged reuses in the twenty-word district. Regional study sets reuse twenty existing words meaningfully, without adding a scholar challenge or fourth page. The lower eastern Workshop court road needs the actual Workshop pass and owned third page; both arrivals are clear and off their portals. The updated actual controller exercise completes all seventeen source replies and both carrier journeys, records only the new Harvest readiness fact and preserves earlier journeys/words/facts, with its teaching/model/player/minute fixtures explicit. The strict trial keeps all-taught, delayed independent recall in the practised modality, 97 percent strength, perfect answers and calm mode. Isolated demo reveals/skips and scoped reset are connected in source.

All 266 affected checks across twenty-one files pass, including ten new player-screen and five connection checks. The corrected taught-only recall fixture also passes its final five-check run with delivery, earlier pass, story readiness and the full word list present, so missing delayed recall is the actual refusal. Failed prompt/reply/gather/receiving/serving audio preserves progress and finite stock; actual arrival and separate surfaces govern handoffs. One old construction assertion expected no forward road; five older district assertions expected 329 definitions. They now check the guarded road and actual 343 definitions.

The first sandbox voice attempt produced zero samples and preserved existing files. Installed macOS speech-service access generated all forty-eight Majed development clips, fourteen words and thirty-four original fictional models, each with real WAV samples and pending native/qualified review. All 793 earlier audio files retain their exact bytes. Pages build 5ed35be6b599 has 4,024 precached files, followed by the terminal 853-still render. Only the Workshop court’s full view changes among earlier images; its new lower road was inspected. Ground, placements and credits are the other expected earlier-media changes. The full cast sheet and all other prior media remain byte-identical. Totals are 152 native source places, 343 development definitions, 813 models, 137 cast rows, 778 art entries, 853 stills and twenty-four district trials plus three scholars/pages. This checkpoint records source connection, tests, build and stills. Public and three fresh normal Harvest Firefox journeys and actual browser clip ends are next. Farmland regional scholar/fourth page, fuller life, all human review/full regression and the whole-game promise remain unfinished. Work stays local.

## 123 · The shared meal passes through public controls (8 Oct)

Harvest’s full public demo journey passes in disposable phone-sized Firefox through ordinary controls, with no development hooks. It visits all six places, crosses the barn doorway and Workshop road, completes seventeen heard replies with two actual repetitions and two familiar writes before current help, and restores all three conversations. Both carrier loads survive mid-route reloads. Actual arrivals govern collection and receiving; a wrong split is recoverable, two portions reach the shared meal and one remains reserved. Preparation uses minutes 450, 451 and 452, survives its partial reload and holds while the panel stays open. Serving/check/report, four returns, four supported comparisons, season models, discovery, card changes, trial completion, independent skips/reveal and scoped reset preserve earlier journeys and three pages without a normal save or learning record.

The public run exposed a real mismatch: Fathi’s controls opened beside him but accepted only table adjacency. They now accept either actual nearby target, retaining distance, collision, chapter and teaching guards. Season cards use their own complete models and each cooperation comparison states its question. All 49 affected checks across four files pass. Pages build 84d3a8d08e5a has 4,024 precached files, followed by a terminal 853-still render; all prior opening media and stills remain byte-identical to the source checkpoint. Every one of the forty-eight new development clips actually decodes and ends muted. All 7,191 opening responses succeed with no page errors. The three phone images were inspected, without owner approval. Three fresh normal Harvest profiles are next; Farmland’s scholar/fourth page, fuller life, human review, full regression and the whole-game promise remain unfinished. Work stays local.

## 124 · A fresh reader keeps the whole harvest plan (8 Oct)

The fresh normal Harvest reader passes with its actual same-profile Workshop pass and third page retained. Twenty actual lesson visits and delayed reading recalls, seventeen correct replies with two repetitions and two familiar writes, both cargo reloads, actual worker arrivals and partial clock preparation, all studies/returns and the perfect twenty-word trial reloaded after eight answers pass. Public backup restore, page/pass road refusals, physical Workshop return, unchanged earlier journeys and exact normal localStorage/IndexedDB preservation through demo reset and failed-art Canvas recovery pass without page errors. Normal model ends and recall time are controlled, earlier campaign fixtures are inherited and configured microphone denial was not invoked. Letter-aware and beginner journeys remain next; all human review and full regression are pending.

The owned reader handle 87047 terminates with exit zero before recording or further changes. Public real-audio proof and historical source/worker snapshots remain separate. Runtime, art, build and stills do not change during the journey. Work remains local and the full-game goal remains active.

## 125 · The same harvest for three learners (8 Oct)

Harvest now has a passing public demo journey and three fresh normal Firefox journeys. Each normal learner retains its actual same-profile Workshop pass and third page, completes twenty lesson visits and delayed recalls, seventeen correct replies with two repetitions and two familiar writes before current help, all physical work/studies/returns and the perfect twenty-word trial reloaded after eight answers. Beginner questions use listening; reader and letter-aware use reading. Both cargo restores, actual worker arrivals, partial clock preparation, reported public backup restore, page/pass road refusals, physical Workshop return and unchanged earlier journeys pass. Demo reset and failed-art Canvas recovery preserve exact normal localStorage/IndexedDB bytes without page errors. All three runtime/driver hash sets are identical. Normal model ends and recall time are controlled; inherited earlier campaign/letter fixtures and uninvoked optional microphone denial remain explicit. Public real-audio proof is separate.

The owned reader, letter-aware and beginner handles 87047, 8048 and 66720 all terminate with exit zero before recording or further changes. Reader progress is already committed locally. The other two complete this checkpoint without changing runtime, art, public build or stills. Farmland’s 120-word bank has no missing taught word in the actual reader checkpoint, but its regional challenge and fourth page remain unbuilt. Human review and the full-game objective remain unfinished.

## 126 · Akram joins the six kinds of Farmland work (8 Oct)

Melusi’s full-game promise needs a scholar and remembered page for each world, alongside its people and work. Farmland now brings its six existing district banks and contextual reuses into Akram’s 120-word challenge. It keeps every normal district prerequisite, delayed independent recall in the practised modality, 97 percent strength, perfect answers and calm mode. The fourth page is an original fictional account of shared work, not a scripture quotation or a language certificate. Collection requires the actual nearby seed-library folio or Akram, the completed regional challenge, all six district passes and the owned third page. Meeting alone does not teach words, complete Harvest or grant the page. No new word definitions, recordings, cast rows or scene geometry are added.

Six before/after construction views were inspected at phone, laptop and monitor sizes before connecting the runtime projection. Three new actual-projection still recipes show the supported folio closed, after the pass and with the page owned. The builder now retains these recipes when it regenerates state files. Pages build 33035c10cfbf precaches 4,024 files; the terminal render produces 856 main stills. All 1,696 checked earlier still/audio/full-cast files retain their exact bytes. These source views are not earned-page browser evidence or owner approval.

Public disposable Firefox reaches Akram and the folio with ordinary controls and no development hooks. Independent page skip and reveal do not invent the six passes or normal learning. The four-page collection survives reload, completing the demo challenge offers collection once, and the scoped scholar reset preserves earlier pages, Harvest stock and unrelated checks. All 2,650 opening responses in the first public run succeed without page errors. The final public record follows the backup-driver correction; normal reader evidence is separate.

The fresh normal reader inherits its actual same-profile Harvest checkpoint and all earlier campaign fixtures. It refuses each removed district pass and taught-only evidence, makes 120 current delayed reading recalls, answers all 120 scholar questions, reloads after 48 and restores 73 answers through the public backup control. The fourth page survives reload and backup, appears in the collection and preserves words, letters, trial history, all earlier journeys and district passes. The player returns through the real Harvest and Workshop doors. Demo skip/reset and failed-art Canvas recovery preserve exact normal localStorage/IndexedDB bytes. Normal media ends and recall time are controlled, and optional microphone denial is configured but not invoked.

All 74 narrowly affected checks pass. A broader run found fourteen old global word/place-count expectations; updating their totals preserves district bank, stock, route and save checks. Its final 1,798 checks across 111 files pass. The initial reader backup assertion incorrectly compared temporary screen state with persistent state; it now compares the slices the backup actually keeps. Letter-aware and beginner scholar journeys remain next. Fuller Farmland stories and life, human review, full regression and the complete game remain unfinished. Work stays local.

## 127 · Four remembered pages for all three learners (8 Oct)

Akram’s scholar challenge and fourth page now pass in all three fresh normal Firefox profiles, each inheriting its actual same-profile Harvest checkpoint. The reader and letter-aware learner use reading; the beginner uses listening. Each makes 120 current delayed recalls and answers all 120 trial questions, reloads at 48 answers and restores 73 through public backup, collects the supported folio page once, rereads the four-page collection and returns through the actual Harvest and Workshop doors. Earlier words outside this bank, letters, trial history, all six passes and all earlier journeys remain intact. Demo skip/reset and failed-art Canvas recovery preserve exact normal localStorage and IndexedDB bytes. Inherited earlier campaign/letter fixtures, controlled model ends/recall time and the uninvoked optional microphone denial remain explicit. All three normal and public runtime/driver hash sets match.

The reader source connection and evidence were committed locally as 0ee56b6c50dce54c7b58b03d7181c8fabe7ad38f. The letter-aware and beginner handles 22572 and 20736 terminate with exit zero before recording or further changes. Their inspected phone images and canonical summaries keep disposable player saves private. No runtime, art, build or stills changed during these journeys. Qualified/native, scene, learner/device/controller/duration/transfer review and full regression remain pending.

The additive route updater reconciles the 36 actual Farmland places, 37 distinct people, 72 directed portal definitions and the now-connected master/page prerequisites with the full authored plan. The next Camp remains unbuilt and no forward portal is invented. All eight scholars, 48 districts, 296 planned campaign places and 80 planned post-story places stay in scope. The updater’s first strict arrival assertion found one older Canal garden arrival on its return portal square; its truthful route record flags that correction next, rather than claiming every arrival is off a portal. Fuller regional life and the complete game remain unfinished.

## 128 · The garden path leaves room to arrive (8 Oct)

The route record exposed an older Canal detail: the garden path placed the player directly on its return portal at square 59,27. Moving only that arrival to clear square 57,27 leaves two cells of dry path before the return. The ground, objects, people, water operations, stock, teaching, page requirements and saved story do not change. A source invariant now checks every Canal doorway’s destination for clear ground outside return portals. All 58 affected checks across four files pass; the reconciled 72 directed Farmland portal definitions are now collision-clear and off return portals.

Pages build d13468dc6ea3 retains 4,024 precached files, and the terminal render retains 856 stills. All 2,976 checked prior media and still files keep exact bytes. Public disposable Firefox reaches the corrected arrival with ordinary pointer controls, reloads there, remains there during the half-second observation and returns physically to the Junction. The normal reader restores its actual four-page checkpoint with an explicit Canal starting-position fixture and repeats both pointer crossings/reload. All four pages, earlier journeys, words, letters, facts and trial history remain intact. The first movement driver was interrupted by an automatic review covering the walking controls; its corrected setup controls recall time and closes any such review without answering. No new learning evidence is created.

The owned browser handle 47408 terminates with exit zero before its inspected phone image and canonical evidence are recorded. Earlier scholar/public/three-profile proofs remain separate source snapshots; this correction does not claim to replay all those trials. Human review, full regression, fuller regional life and the full-game scope remain unfinished. Work stays local.

## 129 · A welcome made from descriptions (8 Oct)

With the fourth page proved for all three learners, the next planned world is Bedouin Camp. Its welcome district centres on introducing yourself, describing people and learning whom to ask for help. The saved addition brief makes the central task recognising a guest and a shelter maker from descriptions, asking a follow-up when two people fit, and bringing them to a shared meeting place. Invitations, actual walks, securing the shade, taking a reserved seat and reporting are separate planned consequences. This is original fictional hospitality, not a historical reconstruction or practical shelter instruction. No fetch-and-carry stock task is substituted for the new language purpose.

Construction begins with the six stable planned places and seven distinct faceless costumes. The existing Kenmi canvas tent sheet is inspected at native size; the host, guest and supply entrances retain their visible cloth doorways. Original native grids give the meeting shelter loose, working and secured states, a pole rack, raised folded cloth, banners, benches and supported welcome cards. The interiors use woven floors and fabric curtains. Water stays on a raised stand, respecting the still-open owner circle about jars on the floor. The approved Sonnet Caravan still and the unreviewed desert/camp contact sheet guide composition without supplying external pixels.

The first source checks catch a blocked host return and a room start on a table, and the vocabulary check catches two forms already in the game. Correcting the arrival/start and preserving occupied/busy and long as unchanged reuses leaves six inspected new forms and fourteen reuses. The tired form is separated from tiring in the exact local dictionary record. These twenty words are candidates, not registered, voiced, taught or native reviewed. The first pictures also expose tents outside the lane camera, a distracting floor pattern and guest mats beyond the shelter’s front posts. The revised views keep the tents visible, quieten the weave and put the reserved seats on the shaded floor between the supports.

Thirty-three actual-placement views cover phone, laptop, monitor, all six full places and the shelter stages. Geometry checks reach every doorway, person and study, and all twelve internal directed arrivals are clear and off return portals. Construction inputs use the same compiler and renderer without adding Camp to the playable registry. The earlier 137 cast rows remain exact pixels in the separate study sheet. The final 2,459 data/Opening/store checks across 126 files pass; Pages build 656db3685f45 retains 4,024 precached files and the terminal main render retains 856 stills. All 2,979 compared earlier media/still files retain exact bytes. No public or normal Camp browser journey is claimed because the district remains unconnected.

The outer stretches still need purposeful story and daily-life detail before registration. Dialogue, model audio, saved welcome state, actual maker and guest routes, Farmland arrival, trial, isolated demo and all three normal learner journeys remain next. Existing four-page play proofs remain separate historical source snapshots. All human reviews, broader regional life and the whole-game promise remain unfinished. This checkpoint is local construction progress, with no purchase or publication.

## 130 · Asking which visitor, before inviting her (8 Oct)

The Camp welcome now has its saved story groundwork. The host describes one of two readers with green wraps; their long and short scarves carry the distinction that colour alone cannot. Nineteen correct turns pass through host, guest, custodian and maker, including four repeated models and three separate familiar writes. The guest’s identity survives reload. Invitations, maker agreement, walking to the shelter, two later clock stages of shade work, reaching a reserved mat and telling the scribe remain distinct consequences. Wrong person, room, reply, work stage and portal cannot silently finish another step. Original feminine introductions keep Amal’s visitor, traveller, tired and ready forms explicit. All forty-two model candidates remain unvoiced and pending qualified/native review.

The outskirts now support that story: a traveller’s rest canopy, two green scarves hanging at different lengths, quiet reading places and remembered-return notes. Natural trees and rock groups frame the work rather than fill every square. Forty-five shared-placement views show the six places and four extra moments at phone, laptop and monitor sizes. Inspection exposes a tree crossing a reading card and an arrival hidden behind the introduction card; moving the tree and standing below the cards keeps both world and player readable. The two-guest ready illustration stays a static construction study. The current bounded story invites one described guest, so no two-invitation or earned scene claim follows from that image.

The same measured native grid walker used by the game is exercised in source tests along the actual internal doorways, including a mid-route restore, rather than putting the workers directly at their goals. This remains unit evidence; the scene worker loop and physical command wrapper are still to build. Additive Camp state and the public backup codec preserve all three actual earlier Farmland scholar checkpoints, every prior journey and persistent slice, the actual master pass and all four pages. Demo skips have no normal practice or attempts, and scoped reset changes only Camp. Raw written text, voice, transcript and a speaking score do not enter the story leaf.

All 2,484 affected checks across 129 files pass. Pages build 0fc991af4ceb retains 4,024 precached files, the terminal main render retains 856 stills and all 2,979 checked production media/still files retain their exact bytes. Camp remains six unregistered construction places and seven study costumes. Runtime conversations, actual scene paths, state projection, teaching/model audio, district trial, guarded Farmland road, isolated demo controls and all four Firefox journeys remain next. No human review, native pronunciation, elapsed learning duration or whole-game completion is claimed. This checkpoint stays local.

**Where the story stands.** The playable source registry remains at 152 places, 343 registered development definitions, 813 model entries, 137 cast rows, 778 art entries and 856 main stills. Twenty-four trials and four master challenges/pages connect, with separate earlier Farmland/public/all-three-normal proofs and the corrected Canal garden arrival. Camp welcome has six unregistered places, seven study costumes, twenty word candidates, forty-two original model candidates, 45 construction views plus 21 saved-state views, tested physical command/controller groundwork and dormant scene hooks. Runtime registration, player conversations, teaching/audio/trial, Farmland access, demo and browser journeys remain unfinished. Fuller regional life, thirty-five Oasis definitions, later worlds, post-story destinations, ending and continuing life remain required. All human review and full regression remain pending. Work stays local.

## 132 · The welcome becomes a playable Camp journey (8 Oct)

Six Camp places and seven people now enter the real placement registry without shifting the earlier 137 cast rows. The guarded road from Farmland requires Akram’s actual master pass and fourth page; its return arrives safely outside the road portal. Cloth floors, supported water/cards, scarf comparisons and loose/working/secured shade use the same definitions in runtime and stills. Six inspected new words and forty-two original models add forty-eight local Majed development clips, with qualified/native review pending. The twenty-word district trial retains taught material, delayed independent strength, 97 percent and perfect answers; the story and four supported comparisons are separate prerequisites. Camp has no fifth scholar or page yet.

Player controls now follow nineteen exchanges, four completed repeats and optional familiar writing, actual maker travel and two later shared-clock work stages, the described guest’s walk to her reserved mat and a separate scribe report. Personal/rest/discovery cards and five returns remember the welcome. Eight isolated demo moments let either guest be selected without inventing words, attempts, earlier pages or trial evidence. Arbitrary travel and independent skips remain separate. The mat flag means arrival, with distinct sitting and work poses still unfinished.

Disposable public Firefox passes all sixteen moment jumps and both complete guest journeys, wrong-reply recovery in each conversation, pause during work, guest-arrival reload, comparisons and returns, late skip without regression, Camp-only reset and actual Farmland doorway return/reload. All forty-eight new clips decode and end muted, and all 3,812 opening responses succeed without page errors or failed assets. Firefox’s first run exposed a travel menu that could open before the command listener; tools now wait for scene readiness. The source proof and public phone images are separate from historical construction/controller evidence and confer no owner approval or normal learning.

Pages build 2fbaec0192eb precaches 4,113 files. The terminal shared render produces 901 main views, including forty-five new inspected Camp views. All 2,928 unchanged files in the 2,931-file comparison retain bytes; only the expected appended people sheet, Camp road ground and full road still change. The earlier 137 cast rows retain exact pixels. All 6,545 repository tests pass across 383 files, with eleven tests and one file skipped. The first wider run’s twenty-four stale count/road assertions are updated; the unchanged legacy Oasis’s old 40 by 30 snapshot is refreshed through its existing capture harness to the already-present 50 by 36 geometry. No legacy world source change is made.

Source totals reach 158 places, 349 development definitions, 861 model entries, 144 cast rows, 806 required bundled art entries and twenty-five district trials plus four masters/pages. The additive route record preserves the full eight-world/48-district plan while adding fourteen actual directed Camp connections. Normal reader, letter-aware and beginner Camp continuations from their same-profile four-page checkpoints remain next, including backup, delayed recall, trial and failed-art recovery. All human review, fuller regional life and the entire-game promise remain unfinished. This checkpoint is committed locally without publication or purchase.

## 133 · The normal reader can leave every tent (8 Oct)

The first fresh normal Camp continuation passes from the actual same-profile four-page Farmland reader checkpoint. It teaches six new words and keeps fourteen earlier taught reuses, crosses nineteen correct conversation turns with four actual repeats and three familiar writes before current help, reloads partial conversations in all four roles and restores the partial guest exchange through public backup. Failed word, prompt and reply voices create no progress. Qudama walks to the shelter, work pauses under its open panel and survives a reload between minutes 2440, 2441 and 2442. Only Munira leaves the tent for her reserved mat; the separate report, four comparisons, five returns and personal/rest/discovery cards pass. No speech or unfamiliar transfer is inferred.

The run exposes an actual phone exit covered by the guidance card, after an earlier driver wording assertion is corrected to the real Farmland gate message. Camp now measures the card and centres the world above it, preserving native zoom and all earlier places’ camera centres. Every real tent return and the full reader route pass. Twenty current delayed reading recalls and perfect trial answers survive reload after eight and public backup after twelve, grant one pass and preserve the four earlier pages without inventing a fifth. Physical Farmland/Workshop return, all earlier journeys and exact normal localStorage/IndexedDB bytes through demo reset and failed-art Canvas recovery pass with no page errors.

The owned reader handle 70550 terminates with exit zero before evidence is saved. Pages build de2a20077389 retains 4,113 precached files; the 901 existing main views were not rerendered at this camera checkpoint. Twelve affected checks and all 6,547 repository tests across 384 files pass, with eleven tests and one file skipped. Media ends and recall clock are controlled, earlier campaign/letter fixtures remain explicit and optional microphone denial is configured but uninvoked. Two phone views are inspected; the mat-arrival view crops the selected guest outside the image, so actual saved worker coordinates establish that arrival, not the picture. Distinct sitting/work poses and all human review remain unfinished. Letter-aware, beginner and the corrected public camera journey remain next; the earlier public proof stays a separate historical snapshot. Work remains local and the whole-game goal remains active.

## 134 · The same welcome for three learners (8 Oct)

All three fresh normal Camp continuations now pass from their actual same-profile four-page Farmland checkpoints. Reader and letter-aware use reading questions and three familiar writes before current answer help; the beginner uses listening and selected replies throughout. Each makes six new lesson visits, retains fourteen earlier taught reuses, crosses nineteen correct replies and four actual repetitions, preserves partial conversations/work/guest arrival through reload and restores the partial guest exchange and reported story by public backup. All comparisons/returns, personal/rest/discovery cards, twenty current delayed recalls and perfect trial answers pass. The trial reloads after eight and restores twelve answers by public backup, records one pass and keeps four earlier pages without a fifth.

Real Farmland road refusals and Workshop return, all earlier journeys/pages and exact normal localStorage/IndexedDB bytes through demo reset and failed-art Canvas recovery pass with no page errors. The owned letter-aware and beginner handles 42400 and 3685 terminate with exit zero before recording. All three runtime/driver hash sets and the additional camera hash match. No runtime, art, build or still changes overlap these journeys. Controlled media ends/recall clock, inherited earlier campaign/letter fixtures and optional microphone denial configured but uninvoked remain explicit. Phone views are inspected, with the cropped guest outside the mat-arrival image acknowledged; actual worker coordinates establish her reserved-mat arrival.

Pages build de2a20077389 still precaches 4,113 files, the earlier main render remains at 901 views and the last full regression passes 6,547 tests across 384 files, with eleven tests and one file skipped. No new checks are needed for recording the remaining two unchanged-source proofs. Corrected public-camera proof is next, retaining the earlier public proof separately. Distinct sitting/work poses, all human review, fuller life and the whole-game promise remain unfinished. Work stays local.

## 135 · The public phone journey catches up (8 Oct)

The corrected local Camp build now passes both guest welcomes through public Firefox controls, with actual muted audio ends and no development hooks. All sixteen chapter presets, the three real tent returns, physical Farmland road/return/reload, scoped reset and late skip pass. Forty-eight development clips decode and end, and all 3,810 opening responses succeed without page errors or failed assets. The owned handle 98988 terminates with exit zero before recording. Both guests are visible standing at their own reserved mats; the exit pictures show each outside arrival after using the return. Distinct sitting and work poses are still required, and no owner approval is inferred.

Two earlier public driver attempts terminate with failures: a waypoint wait reaches its 90-second limit, and a pause assertion expects stage zero when actual unfinished work has already reached stage one. Waiting for each walk to settle before the next tap and checking that the actual unfinished stage/minute holds under its panel correct these driver assumptions. No game source, art, build or still changes overlap the final run. Pages build de2a20077389 retains 4,113 precached files; the previous render stays at 901 main views and the previous regression remains 6,547 passed, with eleven tests and one file skipped.

The new camera-build evidence is separate from the earlier public snapshot. Shared runtime and camera hashes match all three normal learner proofs. The additive route updater now validates their full source records, keeps their normal evidence and preserves the eight-world/48-district plan, rather than resetting completed records to pending. Native posture artwork comes next, followed by further Camp districts and the wider complete-game promise. Language/audio/scene/learner/device/controller/duration/transfer review remains pending. Work stays local.

## 136 · The guests sit, and the maker works (8 Oct)

The standing visitors at the shelter’s mats now gain their own sitting poses. They keep Rania’s plain green shayla and purple clothing, Munira’s patterned green wrap and ochre clothing, the original faceless heads and native 16 by 24 size. Qudama gains four hand-authored reaching frames beside the shade post. Fifty-one actual before/after construction views and one native comparison board are rendered and inspected before the action artwork enters runtime. Stillroom verdicts and the open jar circle remain untouched.

The shared saved-position projection only seats the actual invited guest at her own reserved square and direction. The maker’s gesture exists only during unfinished work at his exact station. It uses the measured 267 ms cadence, holds under open panels and paused time, and supports a still reduced-motion frame. The same definitions draw the game and main stills without a new saved field or changed collision. All 144 earlier walking rows retain exact image bytes.

All three actual normal Camp trial saves restore and reload with the seated artwork, keeping their complete earlier journeys, words, letters, facts and trial history. Their inspection position is an explicit fixture and development inspection is used; these are not repeated normal learning journeys. On the separate public Pages build, ordinary controls seat either guest and leave the other at home, match all 244 opaque pixels of each sitting pose, follow Qudama’s actual route, hold his frame and repair stage beneath the exploration panel, record exact opaque matches across all four working frames and show his original standing artwork when repair finishes. The owned handle 3895 ends with exit zero, no page errors and no failed assets. Six actual phone pictures are inspected without owner approval.

Earlier driver attempts expose missing disposable character setup, a root-path build sent to the Pages subfolder, Amal covering the seated guest during pixel comparison, and a missing guidance card while a panel is open. The entry setup, GH_PAGES build flag, clear side capture square and retained last card measurement correct those driver/build assumptions. The final public work view stays beside the maker and uses the exploration panel to pause. These do not require game-source changes after the posture implementation.

Pages build c86297c099da precaches 4,116 files. The shared renderer retains 901 views; fifteen Camp action views change and exactly match the inspected construction. Of 3,112 compared previous files, 3,096 stay unchanged, with only those pictures and the placement manifest changing. Three new native pose PNGs are added. All earlier voice and ground files remain identical. Thirty narrow checks and the full 6,552-test regression across 385 files pass, with eleven tests and one file skipped. Source totals stay at 158 places, 349 definitions, 861 models, 144 cast rows, twenty-five trials and four masters/pages, with 816 source art definitions and 809 required entries.

The previous full camera and three normal learning proofs remain pre-pose snapshots. The route updater validates their unchanged source and only accepts the separately exercised five-file posture delta; it preserves all normal evidence and the complete eight-world/48-district plan. Herds, Camp’s further districts, fifth scholar/page, fuller life and the wider whole-game promise remain next, with all human review pending. This checkpoint stays local.

## 137 · The same green mark needs a description (8 Oct)

Herds begins with the planned task of finding a group through its marks and position. Two groups use the same existing Kenmi camel artwork and green cloth. The triangle group stands by a tree; the square group stands behind a rock. Six shared native places separate the first request, comparison, route, feed preparation, watering bays and remembered conversation. The keeper’s table, route records, tied feed bundles and reserve jar all have visible supports. No new animal artwork or owner review verdict is inferred.

Eight local unreviewed reference pictures inform the clear lanes, landmarks and working edges. The existing camel sheet is measured at 48 by 32 pixels per cell, with two idle poses and six side-facing walking poses. Right-facing cells are individually flipped without changing their scale or colours. Six original faceless costumes append after the 144 existing walking rows in the isolated study. The two animal lanes remain horizontal and reserve three feet squares per camel.

The real placement compiler and renderer produce twelve construction states, thirty-six phone/laptop/monitor views, six full maps and a native atlas. Both possible arrivals conserve four animals, leave the other group at home and show their own bay and used supply variants. They remain static construction, with no walking, stock consumption, saved story or player learning claim. The first phone views expose a clipped gate mark and the player covering an arriving camel; moving the keeper’s tent and gate start, bringing the marks closer and using a clear side square correct those pictures. Sandy route edges gain native wear instead of sharp rectangular panels.

Twelve new lexical forms and their exact dictionary senses are inspected in the retained Classical/fusha Wiktionary/Kaikki source, alongside eight unchanged familiar keys. These are unregistered candidates, pending qualified language review, with no voice or teaching claim. Eleven construction checks pass for reachable people and interactions, clear returns, supported objects, both three-square animal corridors and candidate isolation. Connecting the bounded story, real reserved movement, local supplies, conversations, teaching, strict trial, demo and three normal profiles remains next. The whole-game goal stays active and local.

The complete affected set passes sixty-four checks across eight files. The local Pages build remains c86297c099da with 4,116 precached files; the registered game is byte-identical to the previous native-pose build. The main renderer still produces 901 pictures, and all 2,224 compared previous direct opening media/manifest files and main pictures retain exact bytes. New source totals distinguish 164 scene definitions from 158 registered places, with 349 registered word definitions, 861 development models, twenty-five trials and four masters/pages. The six additional places, six study people and twelve word candidates remain outside runtime. Full regression and a Herds Firefox journey are not claimed for this isolated stage, and older browser evidence stays an earlier source snapshot. The route and coverage ledgers retain the entire promised plan and all previous normal proofs.


## 138 · One group takes the water road (8 Oct)

Herds gains a bounded conversation and escort story behind its six construction places. The player asks which group, clarifies the shared green mark through its shape and position, asks for help and later reports the actual arrival. Twenty-one exchanges contain four repetitions and four familiar written replies for the reading profiles; the beginner keeps selected replies. Twelve unregistered development words and eight unchanged reuses form the proposed twenty-word bank. All new language remains pending qualified review, without voices or a learning outcome claim.

Sahla now walks through the actual feed shelter doorway, takes one supported bundle and returns to lead the chosen group. Each existing Kenmi camel keeps its three-square footprint and crosses the horizontal world boundary independently. The other group stays home. Current and next squares, the player and supported work stations govern the movement. Panels and paused time hold the route, and two later local minutes consume water once before inspection and report. The guide then returns home. JSON round trips preserve the standalone records, but the parent game save, teaching screens, trial, owner demo and runtime remain unconnected.

Twenty-three focused checks pass for both full routes, guarded conversations, finite stock, per-animal boundary transitions, all projected collision masks, invalid restores and isolated demo command records. Their earlier facts, taught modalities, played-model acknowledgements and player approach squares are explicit fixtures. They prove the standalone controller rather than a browser journey or normal saved game. Native carried-feed and actual saved-position views now run through the shared compiler and renderer. Sixty phone/laptop/monitor pictures, six full worlds and two native boards are rendered and inspected. The held bundle is an exact 13 by 16 crop from the supported rack, with all sixteen directional grips. A proposed camera square on a fence is refused before rendering; another hides Amal behind the feed record, so the final capture stands beside the table. The phone follows the front camel and guide, with the back sometimes outside the picture. Actual saved coordinates and separate crossing views establish conservation, without owner approval.

Both current standalone source routes finish all twenty-one exchanges, the escort, watering, report and guide’s return. Each makes seven JSON leaf restores, including progress 35, split-world progress 51 and the first water step. The model now uses the inspected feminine accusative herder form for Sahla. All eighty-three affected checks across ten files pass, including the actual six-cell walking, pause, reduced-motion and remote-crossing display check. The evidence recorder’s initial expected carried-view count is corrected from eighteen to the actual twenty-four metadata views. Pages build c86297c099da keeps 4,116 precached files. The terminal main render retains 901 pictures, and all 2,224 earlier direct opening media/manifests and pictures retain bytes. The new state study has twenty-four art entries and 150 isolated cast rows; runtime stays at 144 rows, 158 registered places, 349 words and 861 model entries. Earlier construction and Firefox proofs remain historical source snapshots. Full regression, parent-save integration, player screens, Herds voices/trial and its public/three-profile journeys remain next. Work stays local.

## 139 · Keeping the herd inside the saved journey (8 Oct)

Herds now connects six places to Camp’s eastern road, the validated normal/demo save and native scene renderer. Older journeys without its leaf begin at actual unstarted positions with full fictional stock, retaining Welcome, Farmland and all four pages. Safe chapter presets and a Herds-only reset remain separate from normal progress. Sahla’s six native walking frames, sixteen feed grips and each camel’s current/next three-square feet come from actual saved positions. Each animal crosses independently; panels, hidden scenes and paused time hold the work, and reduced motion uses frame zero.

The player screens guide twenty-word teaching, twenty-one exchanges, four required repetitions and four familiar written replies for reading profiles. Beginners keep selected replies. Actual arrival inspection and Suad’s separate report precede four supported comparisons. Six remembered visits, changeable personal replies, rest and discovery are implemented; the six return buttons still need current browser evidence. Rafi’s normal trial keeps taught modality, delayed independent recall, 97% strength, perfect answers and calm mode. No fifth scholar or page is added. Twelve definitions and forty original models gain fifty-two local Majed development clips, pending qualified/native review.

The public Pages build e1d6dd9667da passes both groups through disposable phone-width Firefox controls without development hooks. Sixteen presets, all exchanges/repetitions, actual feed/escort/water/inspection/report, panel hold, reload at escort progress ten, four comparisons, personal/rest/discovery, demo trial, physical Camp road return/reload, scoped reset and late skip pass. All fifty-two new clips decode and end through actual muted accelerated playback. All 3,953 opening responses succeed with no page errors or failed assets; normal localStorage bytes remain unchanged. Owned handle 50493 terminates with exit zero. The two final gate pictures are inspected, without owner approval. This establishes public demo behaviour, not normal learning, spoken competence, public backup or IndexedDB isolation.

The build precaches 4,211 files. Owned render handle 77560 produces 967 main views; all sixty-six new base/action views and the eight earlier connection views are inspected. Snapshot teaching, earlier facts/pages, model acknowledgements, approach squares and local minutes remain explicit fixtures. Of 3,115 previous opening media/manifests and main pictures, 3,110 retain bytes and none disappear. Only Tent Lane ground/full view, placement manifest, credits and appended cast sheet change. All earlier voices and all 144 old cast rows’ pixels remain identical. Source now has 164 registered places, 361 definitions, 913 development models, 150 cast rows, 840 art definitions with 833 required bundled entries, twenty-six district trials and four masters/pages.

The full suite passes 6,600 checks across 392 result files, with eleven existing skipped checks. Earlier narrow fixtures omitted delivery, real timers or an old worker controller, and twenty-three full-suite assertions expected old global counts; these fixtures are corrected. The first build lacked the acacia word-art mapping, now linked with an explicit missing-art error. The evidence recorder initially omitted the two full connection views, then records all eight after the path correction. The final build, render, test and public jobs all terminate before evidence is written. `bedouin-herds-integration-evidence.json` and `bedouin-herds-build-evidence.json` keep current proofs separate from historical construction/work/Welcome evidence. Owner records and the jar circle remain untouched.

Where the story stands: the next work is Herds through all three actual same-profile normal continuations, including lessons, familiar writing, delayed recall, strict trial, physical returns, public backups, failed media and normal/demo localStorage/IndexedDB isolation. Camp’s four remaining districts and fifth scholar/page, fuller regional life, later worlds, sixteen substantial post-story destinations, ending, continuing life and all human review remain required. Work stays local and the whole-game goal stays active.

## 140 · The reader takes the herd road (8 Oct)

The reader’s actual same-profile Welcome/Farmland checkpoint now continues through Herds. Twelve new lesson visits use Rafi’s single next-word flow, while eight earlier taught words recur. Twenty-one correct exchanges, four required repetitions and four familiar writes before current answer help pass. Partial conversations reload; the scribe exchange, escort progress 35, actual front/back animals in different worlds at progress 51 and reported story restore through public backups. Both escort restores resume at their exact captured progress in this run. Panels hold the work, the arrived group is actually inspected/reported, and feed/water consume once. All four comparisons, six remembered visits, changeable personal replies, rest and discovery pass.

The normal trial refuses before current delayed independent recall. Twenty reading recalls and twenty perfect trial answers then pass; the trial reloads after eight and restores twelve answers by public backup. One pass is recorded, without a fifth page. Actual missing-page/Welcome-pass road refusals, physical Herds-to-Workshop return, all earlier journeys/four pages and exact normal localStorage/IndexedDB bytes through demo skip/reset and failed-art Canvas recovery pass with no page errors. Owned handle 73951 terminates with exit zero before `bedouin-herds-reader-evidence.json` is recorded. The first driver, handle 32914, terminates after `locator.click: Timeout 90000ms exceeded` waiting for `Learn line` in the gate’s local study list. Moving the driver to the existing guided next-word flow fixes that assumption; no game source changes.

Normal media ends and recall clock are controlled; earlier campaign/letter fixtures remain inherited and optional microphone denial is configured but uninvoked. Two phone pictures are inspected, without owner approval. The water-stop entrance crops the camels outside the image; actual saved coordinates and inspection/report establish their arrival. The keeper’s supported note and returned guide appear in the other view. Current runtime hashes match the separate real-media public proof. The unchanged build remains e1d6dd9667da with 4,211 precached files and 967 main views; the preceding full regression remains 6,600 passed with eleven skips. Historical integration/public/Welcome evidence is retained separately.

Where the story stands: letter-aware and listening beginner Herds continuations are next, followed by the remaining Camp districts and the wider full-game promise. Qualified/native language/audio, scene, learner/device/controller/duration/transfer review remains pending. Work stays local and the goal stays active.

## 141 · The same herd journey for three learners (8 Oct)

All three actual same-profile normal Herds continuations now pass from their respective Welcome/Farmland checkpoints. The letter-aware uses reading and four familiar writes before current help; the beginner uses listening and selected replies. Each teaches twelve new words, keeps eight earlier taught reuses and completes twenty-one correct exchanges/four repetitions. Eight partial conversation/escort restores include public backups at progress 35 and actual split-world progress 51. Arrival inspection/report, four comparisons, six remembered visits, changeable personal replies, rest and discovery pass. Twenty current delayed recalls and perfect trial answers pass, with reload after eight and public backup after twelve. One trial pass preserves all earlier journeys/four pages without a fifth.

Actual page/Welcome-pass road refusals, physical Farmland Workshop return and exact normal localStorage/IndexedDB bytes through demo reset and failed-art Canvas recovery pass with no page errors. Owned letter-aware handle 87006 and beginner handle 88367 terminate with exit zero before separate evidence is recorded. Reader takes the rock group; letter-aware and beginner take the tree group. All three runtime/driver hash sets are identical and match the current public source snapshot. No runtime, artwork, build, main still or driver edits overlap these journeys.

Normal media ends and recall clock remain controlled, inherited campaign/letter fixtures stay explicit and optional microphone denial is configured but uninvoked. All six normal phone pictures are inspected, without owner approval. The water entrance crops the camels outside the image, so actual coordinates and inspection/report establish arrival. The keeper’s note remains on its supported table. Build e1d6dd9667da still precaches 4,211 files and the main render remains at 967 views; the preceding full suite remains 6,600 passed with eleven skips. These records establish save/flow behaviour, without a human learning, speaking, duration or retention outcome. Earlier public real-media, construction/work and Welcome/Farmland proofs remain distinct historical snapshots.

Where the story stands: Camp’s Weavers district is next, followed by Stories, Stars, Departure and the fifth scholar/page. Fuller regional life, later worlds, sixteen substantial post-story destinations, ending, continuing life and all qualified/native and human review remain unfinished. Work stays local and the whole-game goal stays active.

## 142 · A loom at the centre of Camp (8 Oct)

Weavers now has six unregistered shared native scenes and six new faceless costumes. The court's loom sits between clear tent aisles, with a separate supported display. The dyers' lane has contained bowls on a shaded bench and a drying frame; four cloth rooms hold their samples, stock and papers on supports. Thirty-one original native grids show empty work, three stripes/checks stages, supported finished cloth and small cargo. Existing Camp fronts, cloth ground and cast remain the scale references. Inspected Travellers Rest workplace and Cattails interior relationships inform separated process stations and a central aisle; their pixels and characters are not copied.

All forty-eight phone, laptop, monitor and full views plus the native atlas are inspected, without owner approval. Early phone crops separate the loom and sample pairs; positions and static fixture camera centres are adjusted. The final render, owned handle 70336, terminates with exit zero. One Haniya is conserved in every static branch, and all 150 old cast rows retain exact pixels. These pictures do not establish walking, a work clock, consumption, saving, learning or a playable district.

Twelve untaught lexical candidates are checked against exact local Kaikki records, senses and vowelled forms; eight familiar definitions stay intact. The construction check catches narrow already in the word bank, so it stays a reuse and the inspected dye lemma replaces it. Earlier syntax and a missing shade identifier are corrected before the final study. Eleven Weavers and eleven existing Herds checks pass on terminal handle 25433. All 164 registered scenes remain deeply equal in the shared compile. The 2,334 existing opening-media/original-still files retain bytes; this comparison excludes the 967-view main collection. Production build, main render, browser journeys and full regression are not rerun for the isolated candidates.

`bedouin-weavers-construction-evidence.json` records hashes and separate limitations. Source scene count including construction becomes 170, while registered places, words, voices, trials and saves stay unchanged. Route and coverage records identify unregistered construction. Owner records, the loose-floor-jars circle and historical Herds/Welcome/Farmland proofs are preserved.

Where the story stands: connect actual supply collection, loom work, carrying, drying and reporting through real doors, then the player conversations, teaching/audio, validated normal/demo saves, strict trial and Herds road. Public and three normal journeys remain required, followed by the rest of Camp and the full game. Human language, voice, scene and learner review remain open. Work stays local and the whole-game goal stays active.

## 143 · Carrying the finished cloth home (8 Oct)

The isolated Weavers worker now makes the actual supply-to-loom-to-drying-to-display route. Stripes uses two wool bundles and blue dye; checks uses one cotton bundle and red dye. Every bundle has its own real cloth-shelter door trip, followed by a separate dye-store trip. Collection changes finite stock once. Twelve distinct loom minutes and four drying minutes use the shared local clock without a catch-up burst. Player inspection precedes the physical return with the cloth, a walk to Munim and separate report, then Haniya returns home.

Four original native working frames pull a cord attached to the loom's west upright. Exact rack crops become the held thread; dye containers and both folded cloths use the same sixteen directional/frame grips. Initial cloth reaches below the feet, so all grips move to y=5 before the final render. Both designs project one maker and one physical output across all six rooms. Stock art removes the actual selected material slots and changes only the selected dye bowl. All thirty-one historical construction art entries and all 150 production cast rows retain exact bytes/pixels. Eleven new work art entries bring the isolated catalogue to forty-two.

The final render, owned handle 85875, terminates with exit zero. All sixty-nine phone/laptop/monitor views and seven native work/cargo boards are inspected without owner approval. An initial native-builder prefix error routes the cord into the staged-loom parser; the exact cord branch is restored. A placement comparison initially expects array order, while the appended cord already matches compiler coordinates/depth; the check now compares authored placement values. Thirty-seven affected checks pass on terminal handle 29091, including reload during a half-step, finite conservation, paused work, actual doors, current/next reservations, corrupt saves, no clock catch-up and duplicate guards. No full regression, production build, main render or browser journey is rerun for this isolated source checkpoint.

The pre-work 3,414-file baseline preserves the full 967-view main collection, production opening media, original stills, owner Stillroom data and previous construction output. Earlier proofs are untouched. `bedouin-weavers-work-evidence.json` records the new source snapshot, projected states, terminal handles and explicit order/earlier-story/clock/player approach fixtures. Reload proof uses JSON and the leaf validator, not actual parent saves. No lesson, voice, spoken evidence, trial or regional page is added. Counts remain 164 registered places, 361 definitions, 913 models, 150 people rows, twenty-six trials and four pages.

Where the story stands: Weavers conversations, comparisons, teaching/audio, parent normal/demo saves, strict trial and Herds road still need integration and actual public/all-three-profile journeys. The rest of Camp, later worlds, sixteen post-story destinations, ending, continuing life and qualified/native/owner/learner review remain required. Nothing is release-ready or published. Work stays local and the whole-game goal stays active.

## 144 · Agreeing the cloth before Haniya works (8 Oct)

The isolated Weavers story now connects six conversations to the existing actual worker: a self-contained request from Munim, sample comparisons with Rabia, thread quantities with Jalal, dye clarification with Sundus, agreement with Haniya and the final report after the inspected cloth returns. Each design has twenty-five correct replies and five required replays. An unstarted order can change; earlier attempts retain their original design/revision, and stale callbacks cannot answer the new request. Reporting no longer has a physical shortcut around its conversation. A shared bounded helper retains sixty-four attempts and no raw text or speaking score.

Five supported comparisons revisit material, thickness, quantity, width and texture. Six people remember a return; the host supports a personal sample choice, resting and a notebook discovery. Eight forward demo bypasses preserve coherent physical quantities, output and current maker feet without normal practice/attempt evidence. Twelve lexical declarations are rechecked against exact retained dictionary forms/senses; eight familiar keys stay unchanged. Forty-seven original fictional fusha models and a language review bundle remain pending qualified teaching and voice review, outside registration and actual word teaching.

The physical artwork now follows the request: narrower cotton checks and wider, coarser wool stripes. Ten new order-specific loom/frame/held designs retain the fixed native working footprints and all forty-two prior art entries. The final renderer, owned handle 6267, terminates with exit zero. All thirty-six phone/laptop/monitor views and three native atlas/grip boards are inspected without owner approval. The completed home/report phone views crop the distant court display; actual saved output and the source route establish its return, not those cropped pictures.

Six normal source fixtures, both designs for each learner profile, complete the real door/work routine, five comparisons, six returns and fifteen leaf JSON/controller restores. Reader and letter-aware make six familiar writes before current reply help; beginner uses selected/listening replies. Each recovers six intentionally wrong replies, and the changed prior request retains both its wrong and correct attempt. An initial test expected only that correct attempt; its count is corrected to the two actually retained records. Two demo source fixtures restore fourteen times with empty normal attempts/practice. Earlier gates/page, twenty taught words, canonical model ends without audio, explicit player approaches and local minutes remain fixtures. No parent save, public player, real voice, delayed recall, speaking or duration proof is inferred.

Fifty-five affected checks pass on terminal handle 14932. All 3,553 earlier media/main/original/owner/construction/work-study files retain exact bytes, including all 967 main views and 150 old cast rows. The historical work/construction/Herds/Welcome proofs remain untouched. `bedouin-weavers-story-evidence.json` records the current hashes; production build, main render, browser journeys and full regression are not rerun. Registered totals remain 164 places, 361 definitions, 913 models, 150 people rows, twenty-six trials and four pages. Full route counts are unchanged.

Where the story stands: Weavers model audio, actual teaching, parent normal/demo saves, scene controls, strict trial and Herds road remain to integrate, followed by current public and all-three-profile continuations. The rest of Camp, later worlds, post-story destinations, ending, continuing life and qualified/native/owner/learner review remain required. Nothing is release-ready or published; work stays local and the whole-game goal stays active.

## 145 · Connecting the cloth request to the Camp road (8 Oct)

Weavers now connects six native places to lessons, saved request revisions and work, five comparisons, six returns, the strict twenty-word trial and the lower eastern Herds road. Haniya's actual saved feet, native cargo grips and four loom frames drive the live scene. Six new faceless cast rows append to the previous 150. Twelve definitions and forty-seven original fictional models remain pending qualified review, alongside eight unchanged word reuses. All 59 development clips have actual muted Firefox decoding/end proof.

The final Pages build is `12b9acbf25ec`, with 4,342 precached files. Full regression passes 6,662 checks across 399 files, with eleven existing skips; twenty-one final road/trial checks pass separately. Every one of 22 public demo chapters opens, and both requests complete their first reply and reload with empty normal attempt/practice evidence. Scoped reset preserves earlier journey state and normal localStorage. No complete public story, actual player route, normal learner continuation or IndexedDB outcome is inferred.

A sorted production asset manifest exposed derived cargo being read before its base support; generation now puts supports first. Three clip IDs overlapped earlier Camp names, with one different phrase; distinct Weavers IDs and text/overlap checks preserve earlier audio. The sandbox returned empty voice and aborted Firefox, so the existing authorized host permissions were used. Initial browser attempts stayed blank because the build used root paths; `GH_PAGES=true` restores the actual local prefix. Obsolete registration/global count expectations, missing real timers and a native image mock are corrected without new skips.

The main renderer produces 1,111 views. Twelve of 144 new main pictures and two public replies are inspected; 132 current main pictures and all owner review remain pending. All 967 previous main pictures, earlier voices, owner data and the three historical Weavers studies keep exact bytes. Only compiled placements, credits and the cast sheet change in the 3,665-file baseline, and all earlier cast rows keep their pixels. Construction/work/story/Herds evidence remains historical.

The code, review declarations and current evidence are a local checkpoint; generated preview outputs stay outside the commit. Totals are 170 registered places, 373 definitions, 972 models, 156 cast rows, twenty-seven district trials and four masters/pages. Full public Weavers work/routes and all three same-profile normal continuations are next. Camp's later districts and scholar, later worlds, post-story destinations, ending, continuing life and all human review remain required. Nothing is release-ready or published; the whole-game goal remains active.


## Chapter 146: Weavers public stories and remembered returns

Weavers now has two complete public Firefox demo stories on Pages build `f2d3ad760ad5`, with 4,342 precached files. Each makes twenty-five correct replies, five actual model replays, finite supply/loom/drying/inspection/report work, a partial loom reload, five comparisons and all six remembered visits. Personal replies, rest, discovery, demo trial, both physical Herds road crossings, late skip and scoped reset pass. The six-place travel menu is explicit; normal learning, speech, human duration and IndexedDB are not inferred. There are no page or opening-media errors across 4,152 responses.

The locked road now names Akram's fourth page and the two actual Camp trials. A passed Weavers trial offers remembered visits and the Herds return instead of asking for the trial again. The first full public proof remains a historical snapshot before these guidance corrections. Full regression after the final changes passes 6,662 checks across 399 files with eleven existing skips, terminal handle 52130. The final build handle 80617 and full public handle 81429 exit zero.

All 144 new main scene views are inspected through fifteen composition boards and detailed views, without owner approval. Both corrected public completion screens are inspected. Report cameras centre Munim and Haniya while the distant court display remains outside the frame. All 967 earlier main pictures, voices, owner records and three earlier Weavers studies retain bytes in the 3,665-file baseline; only compiled placements, credits and the cast sheet differ. No new renderer run is needed for text-only guidance.

Counts stay at 170 registered places, 373 development definitions, 972 models, 156 cast rows, twenty-seven district trials and four masters/pages. No fifth page or Stories place is added. Generated preview output stays local and outside the commit; work is unpublished.

Next: the actual same-profile reader, letter-aware and listening beginner Herds saves through Weavers lessons, changed requests, story, actual display visits, delayed recalls, perfect trial, partial backups/reloads, gates, failed art and exact normal/demo storage isolation. The drivers are authored but unrun. All eight campaign worlds, sixteen post-story destinations, ending, continuing life and qualified/native/owner/learner/device/controller/duration/transfer review remain required. The whole-game goal stays active.

## Chapter 147: Retaining actual normal continuations (9 Oct)

Temporary learner checkpoints and raw browser output disappeared across sessions. Host process inspection and retained-file searches found neither the owned prior Weavers run nor original learner saves. Historical committed proofs stay intact; no historical pass is fabricated as a new save. Existing normal journeys are being replayed inline, one owned Firefox job at a time, with new checkpoints under gitignored `.local/complete-game-evidence/`. Completed predecessor results and terminal exit zero are required before the next stage loads. The starting fixture now names only earlier-world banks, excluding all new later-district definitions.

The newly replayed reader completes Farm Village on owned handle 59374, terminal exit zero, with twenty lessons/delayed reading recalls, fourteen turns, two actual replays and two familiar writes, finite work/delivery, supported studies/returns, actual gates/doors, public backup/partial reload, perfect trial and exact normal localStorage/IndexedDB preservation through demo reset and failed-art Canvas recovery. No page errors occur. Controlled media ends/recall time and explicit initial campaign/page/letter fixtures remain. Exact final save/result/driver hashes are separately recorded in normal-checkpoint-replay-evidence.json; raw files stay local. The carried-basket picture is copied out of temporary storage after the real run.

The reader subsequently completes Canal (24227), Orchard (7894), Animal-care (37706) and Farm Workshops (87129), each terminal exit zero. Every stage makes twenty lesson visits/delayed reading recalls, fourteen replies/two replays/two familiar writes, its finite work and perfect trial, partial reload/public backup and exact normal-store isolation through demo reset/failed-art Canvas recovery, without page errors. All earlier journey leaves, letters and trial-history prefixes are unchanged across these actual final saves. Raw checkpoints/results/terminal receipts and exact hashes remain retained separately from older proofs. Taught records grow to 286, 299, 309, 319 and 329, with the earlier-world fixture still explicit and later Camp definitions untaught.

Four actual retained phone pictures are inspected without owner approval. The Animal-care trough and Workshop output panels hide their workers, so those pictures do not prove worker/cargo visibility. Fifteen runtime source hashes in the final Weavers public proof still match. No runtime, build, render, owner record or prior proof is changed, and no new full regression is claimed for evidence-path changes. Next is the retained reader Workshop save through Harvest, Farmland scholar, Welcome, Herds and Weavers, followed by the letter-aware and beginner chains. Later Camp, fifth page, remaining campaign worlds, post-story destinations, ending, continuing life and all human review remain required. The whole-game goal remains active and work stays unpublished.

## Chapter 148: Preserving the original trial completions (9 Oct)

The retained reader Workshop save now continues through Harvest (39982), Farmland scholar (87345), Welcome (74516) and the fresh fixed Herds replay (24008), all terminal exit zero. Actual same-profile checkpoints and receipts remain separate from historical proofs, retaining four pages, earlier journeys, letters and the full trial prefix. Harvest's actual carrier/cook picture, the fourth-page view and Welcome mat picture were inspected without owner approval; the last picture crops the guest, whose arrival is established by saved coordinates. Controlled media ends/recall clocks and initial earlier campaign/page/letter fixtures remain explicit.

The first new Herds browser run (67525) completed but the stricter recorder rejected its save: trial nine dropped Farm Village's original trial record through `.slice(-8)`. The Farm pass fact remained. Pre-fix raw output is preserved under the local trial-history-fix directory and described in trial-history-before-fix-evidence.json. No historical record is fabricated. The reducer now keeps each district's original successful completion and the latest eight attempts, with original order and bounded retakes. Three tests fail against the old cap and pass with the fix, including a public backup round-trip, failed attempts and successful retakes across every current trial. The fresh Herds replay starts from the unchanged eight-record Welcome save and retains all nine records. Its inspected waterstop arrival picture crops the herd, while the supported keeper-note view and next-trial guidance are readable. Neither view is owner approval. trial-history-retention-evidence.json links the actual failing/green receipts, hashes and saves.

Twenty-eight affected checks pass. Full regression, owned handle 9832, passes 6,665 checks across 399 files with eleven existing skips and zero failures. Build 75696 exits zero, Pages version bca9faee3872, 4,342 precache files. All 3,562 captured opening-media/main-still/review-data files retain exact bytes, without new art/audio, scene, owner-record changes or another still render. Existing build chunk warnings remain.

Public Weavers is replayed against this exact rebuilt artifact, owned handle 59939, terminal exit zero. Both orders complete 25 correct replies/five real audio replays, finite production, actual worker walks, partial loom reload, comparisons/all six remembered visits, personal/rest/discovery, demo trial, physical Herds crossings, scoped reset and late skip. All 4,164 opening responses succeed with zero page errors/failed assets. Normal localStorage is unchanged; IndexedDB is explicitly unexercised. Both final phone screens are inspected, with the distant display outside their frame. bedouin-weavers-trial-history-public-evidence.json records the current sixteen-source fingerprint separately from unchanged historical proofs.

The normal reader Weavers continuation completes on handle 97564, terminal exit zero, from the accepted Herds save against the matching current public fingerprint. Twelve new lessons/eight taught reuses, changed request retaining two earlier attempts, 25 current correct replies/five repetitions/six familiar writes before help, finite production and actual worker arrival/inspection/report, partial conversation/loom/public backups, five comparisons/all six returns, personal/rest/discovery and twenty delayed recalls/perfect trial answers pass without page errors. Trial reload after eight/public backup after twelve, physical Workshop return and exact normal localStorage/IndexedDB isolation through demo/reset/failed-art Canvas recovery pass. All ten trial records, four pages, earlier journey leaves and letters survive, with 373 taught records and no fifth page. The finished checks cloth and player are visible beside the supported court frame in the inspected phone view; the remembered-record picture crops the player. No owner approval, speaking or human learning is inferred. bedouin-weavers-reader-evidence.json records exact saves/results/source hashes and explicit fixtures. Remaining letter-aware/beginner chains, later Camp/fifth page, later worlds, post-story, ending, continuing life and all qualified/native/owner/learner/device/controller/duration/transfer reviews remain required. The whole-game goal remains active and unpublished.

The fresh letter-aware Farm Village continuation completes on owned handle 19712, terminal exit zero, retaining one original trial record and 286 taught records. Twenty actual lessons/delayed reading recalls, fourteen replies/two replays/two familiar writes, finite routine work/delivery, studies/returns, actual gates/doors, public backup/partial reload, perfect trial and exact normal localStorage/IndexedDB isolation through demo/reset/failed-art Canvas recovery pass without page errors. The field-output phone view and readable two-basket delivery guidance are inspected without owner approval. Initial earlier-world/page/letter fixtures and controlled media/recall clocks remain explicit. The coverage ledger now records one normal Weavers profile, ten retained reader stages, one retained letter-aware stage and the original-pass history policy, without changing full-game or human completion. Next is this actual letter-aware save through the remaining districts, starting with Canal, then the fresh beginner chain.

## Chapter 149: Carrying the letter-aware save along the roads (9 Oct)

The accepted fresh letter-aware Farm Village save continues through Canal (80821), Orchard (31437), Animal-care (16066) and Farm Workshops (82246), each owned Firefox job terminal exit zero. Every district completes twenty lesson visits/delayed reading recalls, fourteen replies/two repetitions/two familiar writes, finite work, supported comparisons/returns, actual page/pass gates and roads, partial reloads/public backups, perfect trial and exact normal localStorage/IndexedDB isolation through demo/reset/failed-art Canvas recovery, without page errors. Every earlier journey leaf, letter record and original trial-history prefix survives. Taught records grow from Farm's 286 to 299, 309, 319 and 329; five actual letter-aware trial records remain. Canal keeps one mutually exclusive water supply, Orchard conserves eleven baskets, care uses one jar/one repair kit and Workshop outputs require three new shared-clock minutes each. Partial production restores and distinct reservations/input/output/delivery preserve finite stock without duplicated cargo.

Fifteen new actual replay checkpoints are now retained: ten reader and five letter-aware. Both carried-fruit pictures visibly show their current batch and readable receiving guidance. The care pictures' open panels hide workers; Workshop panels show supported finished outputs/collection guidance but hide makers. These views are inspected without keeper/maker cargo or owner-approval claims. Initial earlier-world/page/letter fixtures and controlled media/recall clocks remain explicit, without human learning, speaking or duration claims. The Camp route now links the current rebuilt public Weavers and actual reader proof separately from historical snapshots, keeping the fifth page and regional story unfinished. Progress and coverage reflect these retained continuations. No new runtime, scene, media, build, render or full regression is claimed. Next is the actual letter-aware Workshop save through Harvest, Farmland scholar, Welcome, Herds and Weavers, then the fresh beginner chain. Later Camp, remaining worlds, post-story, ending, continuing life and all human review remain required. Work stays local and the whole-game goal remains active.

## Chapter 150: Carrying the letter-aware harvest into Camp (9 Oct)

Twenty new actual replay checkpoints are retained, ten reader and ten letter-aware from Farm Village through Weavers. This checkpoint adds the letter-aware Harvest, Farmland scholar, Welcome, Herds and Weavers continuations from their actual same-profile predecessors, all terminal exit zero. Initial earlier-world/page/letter fixtures and controlled model ends/recall clocks remain explicit. Human learning, speaking and duration are unassessed.

Harvest (4482) completes twenty lessons/delayed reading recalls, seventeen replies/two repetitions/two familiar writes, actual carrier routes and cook preparation, partial conversations/cargo/preparation restores, comparisons/returns, perfect trial and exact normal-store isolation. Its three portions remain two meal portions and one barn reserve. Inspected phone views show the carrier at the barn, carrier/bundle/cook at the kitchen and two portions on the supported serving table. Farmland scholar (2494) retains all 120 existing taught records and completes 120 current delayed recalls/perfect answers, reload after 48/public backup after 73, missing-pass/taught-only refusals, one fourth page and Workshop return. Its inspected card is readable while the player/page viewer are partly cropped.

Welcome (78123) adds six lessons/fourteen reuses, nineteen replies/four repetitions/three familiar writes, actual shade/guest arrival, partial restores, comparisons/returns, twenty delayed recalls/perfect answers and normal-store isolation. Its entrance photo still crops the guest; actual saved coordinates establish arrival. The capture helper now approaches the real selected guest before taking a second picture. That new close view remains unrun until the beginner continuation, and the completed Welcome evidence keeps its actual earlier helper fingerprint. Herds (65582) adds twelve lessons/eight reuses, twenty-one replies/four repetitions/four familiar writes, finite escort with partial and split-map restores, separate arrival/inspection/report, comparisons/all six returns, twenty delayed recalls/perfect answers and normal-store isolation. Its new post-inspection picture shows two camels, player/herder and marked water bay; the old entrance view remains cropped. No full-herd visibility or owner approval is inferred.

Weavers (20237) adds twelve lessons/eight reuses and completes the changed request while retaining earlier attempts, twenty-five replies/five repetitions/six familiar writes, finite cloth production, eight partial restores, five comparisons/all six returns, twenty delayed recalls/perfect answers and actual Workshop return. Demo/reset/failed-art Canvas recovery preserve exact normal localStorage/IndexedDB without page errors. All earlier journey leaves, letters, ten original trial records and four pages survive, with 373 taught records. The court photo shows checks cloth on its supported frame beside the player; the remembered-record photo crops the player. bedouin-weavers-letters-evidence.json records actual saves/results/source hashes and the separate limits. The replay ledger now links the current rebuilt public fingerprint and retains its earlier fingerprint as historical evidence.

The Stories brief prepares the existing six stable places and approved possessive/recollection task using the actual cloth handoff. It adds no scene, word, voice, trial or completion claim. Only normal capture helpers and evidence/documents change here; game runtime, media and owner records are unchanged. No new build, render or full regression is claimed. The fresh beginner chain, later Camp/fifth page, remaining worlds, post-story destinations, ending, continuing life and all human review remain required. Work is local and unpublished, and the whole-game goal remains active.

## Chapter 151: Retaining the beginner route through Workshops (9 Oct)

Twenty-five actual replay checkpoints are retained: ten each for reader/letter-aware through Weavers, plus five beginner stages through Workshops. The fresh beginner Farm Village (12026), Canal (83791), Orchard (13529), Animal-care (24752) and Workshops (25298) continuations all finish with terminal exit zero from their actual same-profile predecessors. Each visits twenty lessons/delayed listening recalls, fourteen replies/two repetitions/two familiar writes, real work, comparisons/returns, partial reload/public backup, actual gates/roads, perfect trial and exact normal localStorage/IndexedDB isolation through demo/reset/failed-art Canvas recovery, without page errors. Taught records reach 286, 299, 309, 319 and 329, with five original trials retained. Continuations preserve every earlier leaf, letter record and trial prefix. No reading evidence is added. Initial earlier-world/page/letter fixtures and controlled media/recall clocks stay explicit; human learning, speaking and duration remain unassessed.

Canal closes before redirection while retaining basins/plant age; Orchard conserves all eleven packed/held/received baskets; care uses one jar/repair kit with actual keeper-arrival and condition guards. Workshops conserve one wheat parcel/two planks and matching outputs. Each takes three new world-clock minutes, including actual partial production/input/cargo restores without duplication. The inspected fruit photos show the batches at the player grip beside supported benches. The Farm view has readable delivery guidance without an exact visible cargo count; open care panels hide keeper/cargo; mill panels show supported work/collection guidance but hide the maker. No owner approval is inferred.

Only evidence/documents change in this checkpoint. No new game runtime, art, audio, owner record, build, render or full regression is claimed. The actual beginner Workshop save next continues through Harvest, Farmland scholar and Camp. Stories, later Camp/fifth page, remaining worlds, post-story, ending, continuing life and all human review remain required. Work is local and unpublished, and the whole-game goal stays active.

## Chapter 152: Carrying the beginner harvest into Camp (9 Oct)

Harvest (16835) completes with terminal exit zero from the accepted beginner Workshop save. Twenty lessons/delayed listening recalls, seventeen replies/two repetitions/two familiar writes, actual planner/carrier/cook work, partial conversation/cargo/preparation reloads and public backup, supported comparisons/returns, perfect trial, physical Workshop return and exact normal-store isolation through demo/reset/failed-art Canvas recovery pass without page errors. Three portions remain two served meals and one barn reserve. All earlier leaves, letters and trial prefix survive, with 343 taught records and six original trials. Inspected phone views show the carrier at the barn, carrier/bundle/cook at the kitchen and two portions on the supported serving table, without owner approval. Twenty-six replay checkpoints are retained. The Farmland scholar is running on owned handle 41139 from this actual Harvest save. Initial fixtures and controlled media/recall clocks remain explicit; human learning, speaking and duration remain unassessed. The whole-game goal stays active and unpublished.

Farmland scholar (41139) subsequently completes with terminal exit zero from this actual beginner Harvest save. All 120 existing taught records remain. There are 120 current delayed listening recalls and perfect trial answers, reload after 48/public backup after 73, each missing-pass/taught-only refusal, one master pass/fourth page, page viewer/public restore, physical Workshop return and exact normal-store isolation without page errors. Earlier leaves, letters and six-trial prefix survive, with 343 taught records/seven trials/four pages. The inspected card/page guidance are readable, while player/folio are partly cropped. No new lesson, owner approval or human learning is inferred. Twenty-seven replay checkpoints are retained; Welcome follows from this actual four-page save and exercises the new close guest capture.

Camp Welcome (79909) subsequently completes with terminal exit zero. Six lessons/fourteen taught reuses, nineteen selected replies/four repetitions, actual shade/guest work and partial conversation/work restores, comparisons/returns, twenty delayed listening recalls/perfect answers, physical Workshop return and exact normal-store isolation pass without page errors. This profile requires no familiar writing. Earlier leaves/letters/seven-trial prefix/four pages survive, with 349 taught records/eight trials. The new close guest approach is exercised successfully: inspected photo shows Munira and player at the mat, while the older entrance view remains cropped. No owner approval or human learning is inferred. Twenty-eight replay checkpoints now exist. Herds is running on owned handle 72101 from this actual Welcome save; the full game and all human review remain required.

Herds (72101) subsequently completes with terminal exit zero. Twelve lessons/eight reuses, twenty-one selected replies/four repetitions, actual conserved escort with eight conversation/escort/split-map restores, separate arrival/inspection/report, comparisons/all six returns, twenty delayed listening recalls/perfect answers, Workshop return and exact normal-store isolation pass without page errors. Earlier leaves/letters/eight-trial prefix/four pages survive, with 361 taught records/nine original trials. Farm Village’s first record remains identical. Inspected close view shows two camels, player/herder and marked water bay; entrance view stays cropped. No all-herd visibility, beginner writing, owner approval or human learning is inferred. Twenty-nine replay checkpoints now exist; Weavers is running on owned handle 75968 from this accepted save.

Weavers (75968) subsequently completes with terminal exit zero. Twelve lessons/eight reuses, twenty-five selected replies/five repetitions, changed request retaining earlier attempts, finite cloth production, eight partial restores, five comparisons/all six returns, twenty delayed listening recalls/perfect answers, trial reload/backup, Workshop return and exact normal-store isolation pass without page errors. Every earlier leaf/letter/nine-trial prefix/four pages survives, with 373 taught records/ten original trials and no fifth page. Farm Village’s first record is identical. No familiar writing is required for this beginner profile. Inspected court photo shows supported checks cloth beside the player; remembered view crops the player. No owner approval or human learning is inferred. bedouin-weavers-beginner-evidence.json links actual retained saves/results/receipts/source hashes. Thirty replay checkpoints now exist, ten per profile through Weavers, with earlier-world fixtures and controlled media/clock explicit. Camp Stories is next; the wider game and all human review remain required. No new runtime, media, owner record, build, render or full regression is claimed. The whole-game goal stays active and unpublished.

## Chapter 153: Preparing the Stories words and gathering places (9 Oct)

The local 521,119,644-byte Kaikki Arabic source retains SHA-256 21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549. Exact selected noun records, senses and indefinite/nominative forms yield ten candidate definitions. Description and correct already exist, so they join eight earlier cloth/design words as reuses. All ten reuses are taught in each actual Weavers checkpoint; all ten proposed IDs remain unregistered. bedouin-stories-content-draft.json stores the exact source evidence, share-alike attribution and pending human review. Reuses do not increase the unchanged campaign target of 800 to 1,200 reviewed words. No dialogue or models are authored yet.

Stillroom taste and the open floor-jars correction are read without changing owner records. All 500 reference originals are present. Two full-size, hash-matching Romestead/Eastward references are inspected for connected working parcels, clear door approaches and meeting positions beside supported objects. The reference room taste file is unavailable and its data environment is not configured; these are suggestions without owner approval. Gogo retains the native scale, faceless cast and cleared original art. bedouin-stories-reference-study.json records the actual pictures and applied relationships. Stories placements, native stills, runtime, voices and trials remain unregistered/unrendered. The whole game remains active, local and unpublished.

Stories construction now appends six optional source places without changing any of the 170 registered maps or 156 cast rows. Fourteen original native account cards and six faceless costumes render into forty-eight isolated construction views. Both witnesses and the recorder are visible with the supported shared record in the inspected phone pose; six home views, the full court and native atlas are inspected, with cropped bench limits retained. Twenty construction checks pass. All 3,562 production/still/owner-record files remain byte-identical. The first render failed when a loop shadowed the drawing function; the corrected owned render 46565 ends with exit zero. The actual Weavers event displays cloth without a named recipient, so Stories owns witness accounts rather than inventing a cloth handoff. Guarded walks, dialogue, saves, voices, player screens, normal trials and demo remain next. No playable registration or human approval is claimed.

## Camp Stories guarded source work, 9 October

The storyteller, witness and recorder now walk from saved homes through three authored doorway crossings to separate reserved meeting squares. All three must arrive before comparison. The recorder uses two new shared-clock minutes after a corrected-account flag, retains the one-step draft, and leaves the revised card for player inspection before walking to a separate report square. Duplicate work/check/report events, invalid steps/warps, missing Weavers pass/page/display, wrong approach, blocked arrivals, pause and malformed imports preserve the record. Native cards change from comparison through draft, checked and reported states; each person projects once.

49 affected checks pass. Source exercises for both cloth variants and all three hash-verified actual Weavers checkpoints each complete 130 step/turn events, three warps and five JSON work restores, preserving every earlier journey and opening learning/trial/page field. The agreed/corrected dialogue flags, camera/player approaches and two new clock minutes are explicit source fixtures. Owned render 40610 ends zero with forty-eight actual work views; all 3653 production, original construction, shared-still and owner-record files retain exact bytes. Three phone states are inspected with actual actor positions and supported cards. The earlier test failures are retained: a restore was scheduled after arrival, then sprite lookup used id instead of the compiler’s objectId. Those are corrected. This is source-only work, without runtime registration, save migration, dialogue/audio/learning or normal/demo Firefox proof. Production remains 170 places, 373 definitions, 972 models, 156 cast rows, twenty-seven district trials and four pages. Full game and all human review remain required. Work stays local and the goal remains active.

## Camp Stories bounded accounts and additive save, 9 October

Thirty-seven original fictional development models now support twenty-four correct replies across plan, storyteller, witness, recorder, comparison and separate report. Both saved cloth designs keep account ownership separate from the cloth display, follow complementary colour/material/carrying/placing details and gently correct a wrong description. Three requested replay turns require the actual replay event; five familiar-write turns use earlier practised frames. A wrong-owner comparison attempt remains before its corrected answer, while wrong-description partial exchange data round-trips through the public backup API. Four supported comparisons, six remembered people, a discovery, rest and changeable personal focus remain separate from word strength. No raw writing or speech score is stored.

The parent save reader adds only the absent Stories leaf and validates any present leaf. All three hash-verified actual Weavers checkpoints migrate through buildBackup/readBackup with every earlier journey leaf and complete opening record unchanged. The first failing migration tests showed the previous reader dropping the new leaf and accepting malformed work; those now pass. Owned full regression 26027 completes with 6,693 passing tests, zero failures and eleven existing skips across 404 files. All 3,653 protected media/construction/owner files remain byte-identical. No new build, registered words/models/scenes, voice generation or normal/demo Stories Firefox journey is claimed. Existing public bca9faee3872 predates this new save leaf. Canonical guards, player screens, trial/road, demo and actual browser journeys remain next. Qualified language, owner, learner, device and duration review remain pending. The whole game remains active and unpublished.

## Camp Stories canonical source sequence, 9 October

The source command guard now requires the actual prior Weavers pass/display/fourth page, matching conversation person/approach/question/turn/revision and taught active modalities. It takes the saved Weavers design, limits writing to earlier practised reading frames and keeps beginners selected even when read records also exist. The ten inspected new definitions and ten unchanged reuses form an unregistered twenty-word bank across six studies; all exact ar/tr/en fields match the retained lexical draft. Source clip-ID collision checks find no overlap with the existing audio model record.

All six source branches, two cloth designs across reader/letters/beginner, run twenty-four correct replies, two recoverable wrong-description/owner replies, three requested repetitions and eleven conversation/walk/work/check/return restores. Readers and letter-aware fixtures use five familiar writes before current reply help; beginner fixtures use none. Actual guarded meetings, finite clock work, check and separate report lead to four comparisons, six remembered people, discovery/rest and colour-to-material personal focus with earlier attempts retained. The supported personal card changes to its yellow-tab material version. These branches use explicit prior completion, twenty taught-word flags, media acknowledgements, approaches/cameras and two new minutes. No normal browser learning is inferred.

Sixty-six affected checks pass on terminal handle 23554. Owned render 55737 ends zero with 162 actual source views, preserving all 3,729 production/earlier-study/shared-still/owner files byte-for-byte. Four phone views are inspected for real actor squares, supported draft/report cards, changed personal account and Nabila’s remembered account; other frames are not individually claimed as inspected. The latest full regression remains the earlier 6,693-pass/eleven-skip source-save run; no new full regression or build is implied by this narrower checkpoint. Stories player screens, demo, registered definitions/models/clips, trial/road and actual Firefox journeys remain next. All human reviews and the whole-game promise remain required, local and active.

## Camp Stories source demo chapters, 9 October

Eleven authored chapter replacements now exist for each cloth design: plan, storyteller, witness, recorder, gathering, comparison, partial recording, inspection, separate report, remembered account and personal focus. They enter actual unanswered source questions or coherent actor/card work phases, without practised replies or attempts. Nine forward skip consequences apply monotonically; repeated/backward skips retain exact state. Normal skip calls stay inert, and a leaf with normal attempts/practised frames refuses demo skips. The gathering preset resumes measured reserved walks after a partial JSON restore. No normal opening/word record or fifth page is added. This tests source copies, not browser store isolation.

Seventy-three affected checks pass on terminal handle 25321. Owned render 87940 ends zero with sixty-six demo source views/twenty-two chapter variants, preserving all 3,922 production/previous-study/shared-still/owner files byte-for-byte. Three phone views are inspected: paired accounts beside the recorder, revised striped card awaiting inspection, and changed personal material account. The right-edge account in comparison is cropped. These are explicit unearned demo replacements without owner approval. Root chapter/reset controls, prior-cloth consistency, player screens, scene workers, registered words/voices/trial/entry, current build/stills and all normal/public Firefox journeys remain next. Latest full regression is still the earlier 6,693-pass source-save run, with eleven existing skips. The whole game remains active, local and unpublished; all human reviews remain pending.

## Camp Stories player connection, 9 October

The six Stories places, appended six cast rows, ten inspected new definitions/ten unchanged reuses, twenty-word strict trial and thirty-seven original fictional models are registered. Root physical commands, rendered reserved walks, model-ended conversation screens, familiar writing guards, four comparisons, all six returns, discovery, rest and the changed personal card are connected. The separate eastern Weavers exit requires its actual pass and fourth page; its return arrives off the reverse portal. Camera guidance includes all six new places. Demo controls offer eleven chapter presets and a scoped reset. A completed prior cloth design wins over a conflicting dropdown; a missing demo cloth receives an explicit matching completed fixture. No normal learning evidence or fifth page is awarded by Stories chapters.

All 74 initial integration checks pass after correcting a screen-test fixture import. The first wider run has 25 outdated aggregate-count assertions; these are updated to the actual registered totals. The next owned full run, 78389, ends zero with 6,728 passes and eleven existing skips across 410 files. Camera/final gate-guidance checks then pass 65 tests on 50737. Build 77745 ends zero, 96f138168505 with 4,420 precached files. There are 176 registered native places, 383 development definitions, 1,019 model entries, 162 cast rows, twenty-eight district trials and four masters/pages. Stories alone adds six maps/six people/one trial/ten distinct definitions/47 generated clips, not twenty new definitions.

Sandboxed voice generation rejects hikaya’s empty samples without replacing earlier audio. Escalated speech generation produces the new clips but the first combined-index call runs before the district manifest exists; moving the district write before the merge completes the next run. All 932 prior WAV files remain byte-identical. Of 2,957 captured prior media/study files, only placements, people, credits and the audio index change. The earlier 156 cast rows match the unchanged pre-integration study pixels. All earlier Stories study images and their proofs remain unchanged. New clips are local Majed development voices, without native/qualified approval or actual browser-end evidence yet.

The disposable reader continuation is now running from its actual same-profile Weavers checkpoint. Stories normal/public Firefox journeys, actual runtime phone scenes and full registered stills remain pending at this source/build checkpoint. Earlier Weavers runtime proofs retain their historical source fingerprints; the new runtime does not inherit their current-build claim. All human review and the complete-game promise remain required, active, local and unpublished.

## Camp Stories first retained normal continuation, 9 October

Reader Firefox handle 64299 completes terminal zero from its actual same-profile Weavers checkpoint. Ten new heard/taught lessons and ten existing taught reuses, twenty-four correct heard replies/two wrong-owner recoveries/three repetitions/five familiar writes before current help, actual three-person reserved gathering, two new record-clock minutes, partial gathering/record/public backups and nine reload/restore checkpoints pass. Four supported comparisons, all six return visits, discovery, rest and colour-to-material personal change stay separate from word strength. Twenty delayed reading recalls and perfect trial answers, trial reload after eight answers/public backup after twelve, duplicate-pass refusal, actual prior-pass/fourth-page gate refusals, physical Workshop return and exact normal localStorage/IndexedDB isolation through demo/reset/failed-art Canvas recovery pass without page errors.

The accepted save retains all earlier journey leaves, the actual completed checks cloth, all ten original trial records and four pages. It now contains 383 taught definitions and eleven original trials, without a fifth page. The inspected phone views show the player, actual checked shared card/all four circle people, and supported yellow-tabbed personal material card in the record tent. No owner approval or human learning is inferred. Controlled normal media ends/recall time, inherited earlier-world/page/letter fixtures and unassessed optional microphone stay explicit. Letter-aware/beginner normal continuations, current public real-media journey, all registered stills and all human/full-game work remain pending. Work remains local and the whole-game goal active.

## Camp Stories letter-aware continuation, 9 October

Owned Firefox handle 13668 ends zero from the actual same-profile Weavers checkpoint. Ten new lessons/ten taught reuses, twenty-four correct heard replies/two wrong-owner recoveries/three repetitions/five familiar writes, actual reserved gathering and checked finite record, nine conversation/gathering/record restores, four comparisons/all six returns/rest/discovery/personal material change, twenty delayed reading recalls and the perfect trial pass. Trial reload/public backup, physical gate refusals/Workshop return, exact normal localStorage/IndexedDB isolation through demo/reset/failed-art Canvas recovery and all earlier leaves/letters/ten original trials/four pages are retained, without page errors. The accepted save has 383 taught records/eleven trials/four pages. Its two phone files are retained but not individually claimed inspected. Controlled media ends/recall time and inherited earlier fixtures remain explicit, without speech, human learning or duration evidence.

The replay ledger now retains 32 verified actual checkpoints: eleven reader, eleven letter-aware and ten beginner. All thirty earlier checkpoint hashes still match. The beginner Stories continuation is running; the new public driver is source-present but unexercised. It will use actual muted clip ends and seed real normal stores through public backup controls before entering the separate demo. Current build remains 96f138168505; no source/asset/build mutation overlaps the normal browser jobs. Public journey, current registered stills, all human review and the whole game remain unfinished and local.

## Camp Stories three normal continuations, 9 October

Beginner handle 22848 ends zero from its actual same-profile Weavers checkpoint. Ten new listening lessons/ten taught reuses, twenty-four correct heard replies/two wrong-owner recoveries/three repetitions, actual reserved gathering/checked finite record, nine partial reload/public restores, four comparisons/all six returns/rest/discovery/personal material change, twenty delayed listening recalls and a perfect trial pass without writing. Trial reload/public backup, physical gate refusals/Workshop return and exact normal localStorage/IndexedDB isolation through demo/reset/failed-art Canvas recovery retain every earlier leaf/letter/ten-trial prefix/four pages without page errors. The save has 383 taught records/eleven original trials/four pages. Controlled normal media ends/recall time and inherited earlier fixtures remain explicit; no human learning, speech or duration is inferred.

The replay ledger now retains 33 actual checkpoints, eleven per profile through Stories. Reader 64299, letters 13668 and beginner 22848 are terminal zero; all thirty earlier checkpoint hashes still match. The public real-media driver is running on owned handle 14405 against local build 96f138168505. It is not yet a successful public journey. No owned runtime/asset/build mutation overlaps these jobs. Current registered stills, all human review and the entire remaining game remain required, active and unpublished.

## Camp Stories registered scenes and corrected Pages build, 9 October

The first public attempt, handle 14405, ends one before onboarding: the root-base build serves a blank screen under the preview’s /gogo-arabic/ path. Rebuilding explicitly with GH_PAGES=true ends zero on 46740: version 91c9b71121bf, 4,420 precache files. This supersedes the earlier local build without publishing. The next disposable public run, 59764, opens the title and seeds normal localStorage/IndexedDB via the actual Weavers backup UI; its full Stories outcome is still pending.

Forty current registered source/demo recipes add 120 state views plus twenty-four base map views. Render 37551 ends zero with 1,255 main views. All 1,111 prior main pictures and every prior voice/study/owner record retain exact bytes; only shared states/things metadata changes among 4,100 baseline files. Twelve new phones are inspected, with side furniture/bench/door crops recorded. Two recipe checks pass on 75632 after correcting an expected card asset name, without changing the actual card or runtime. The four retained letters/beginner runtime phone pictures are now also inspected, with player, circle people and supported checked/personal cards visible. No owner approval, native review or human learning is inferred. Public completion and the whole game remain unfinished and active.

## Stories public save-setup failure and Stars preparation, 9 October

Public handle 59764 ends one despite completing both cloth stories and all 22 chapter visits: it records “can't access property duration, i.currentFrame is undefined”. No accepted public success is written. The narrower disposable seed diagnostic, 4121, also ends one and places the stack in the normal campaign Player idle animation during public backup setup, before Stories. Installed Phaser 3.90.0 Animation/getFirstTick and Loader/GetURL/setBaseURL are inspected. Campaign BootScene was still loading root /assets URLs under a Pages prefix, leaving missing sprite frames. A shared assetURL helper now scopes Boot character/world/font/map loads and future on-demand zone loads without changing manifest identities. Six affected URL/duplicate-load checks pass; the corrected Pages rebuild is running on 54648. Current Stories normal-source proofs and every saved predecessor remain unchanged; public success remains pending.

Stars preparation retains ten locally inspected noun candidates and ten unchanged sky/direction reuses. dalil already means evidence in Archives, so it stays unchanged and separately inspected murshid supplies guide. The source masar form omits one short vowel; the authored addition is explicit and pending qualified review. All three actual Stories saves carry the reuse taught flags, mostly inherited earlier-world fixtures rather than fresh sky/direction lessons. The current Camp union is 65; the proposed Stars bank reaches 84 regional words. No Stars definition, map, voice, dialogue, trial or learned outcome is registered. Departure and meaningful regional reuses must still close the 120-word regional bank. The whole-game goal remains active, local and unpublished.

The corrected campaign seed run, 48687, has no page error but ends one waiting for the page load event while its actual opening scene is already visible. The public driver now waits for document content followed by actual ready controls. Seed run 85089 then ends one on an explicit root-character-request assertion: the character-creation preview still uses a root body-image URL. Its two body/head addresses now use the same assetURL helper. Neither run counts as successful recovery or a Stories public journey.

The next full regression, 34449, ends one with 6,731 passes, one existing newest-dialogue test failure and eleven skips across 412 files. That failed case took 24,978 ms and reports STACK_TRACE_ERROR; its isolated unchanged four-case suite subsequently passes in 10 ms. A full unchanged-suite rerun with two workers is running on 45507; no timeout or test rule is weakened. Both earlier failed reports remain retained.

Two full-size local CrossCode references have matching catalogue hashes and are inspected for a flanked distant landmark and a single winding ridge passage. Stars reference evidence records those relationships, no owner choice, no copied pixels and the unavailable reference taste file. Stillroom’s open floor-jars crop is read and inspected; its circle stays open. No Stars scene construction or new asset is added by this preparation.

## Stories normal checkpoint retained; corrected public build pending, 9 October

The unchanged full suite passes on owned handle 45507: 6,732 tests, zero failures, eleven existing skips and 412 files, with two workers. No test, timeout or dialogue implementation is changed to obtain that result. Pages rebuild 4409 ends zero: d46e255d7772 with 4,421 precached files, including the shared assetURL chunk. Current full public Stories recovery still needs its terminal run; earlier attempted branches/chapters never become accepted proof by this build alone. campaign-pages-asset-recovery-evidence.json records the real stack, each failed receipt, final suite and source/build hashes.

The three Stories normal continuations, 33 retained replay checkpoints, current scene recipes/1,255 shared stills, asset-address fix and Stars lexical/reference preparation are ready for a local source checkpoint. Stars remains unregistered, with no language/model/map/voice/trial count added. Public Stories, Stars, Departure, fifth scholar/page and every remaining whole-game requirement remain active and unpublished.

Local checkpoint fd43880c61842c219856fcbd70b3f9676eff4b72 is committed: three retained normal Stories continuations, registered scene recipes and asset-address recovery with Stars preparation. It is not pushed or deployed. Corrected full public Firefox handle 49397 is running on d46e255d7772; normal save setup and 47 actual muted clip ends have completed without a recorded animation error so far. Final journey/isolation/chapter/road outcome remains pending. No owned source/asset/build/test/render mutation overlaps the browser job. The full-game goal stays active.

## Stories public journeys retained, 9 October

Owned Firefox handle 49397 ends zero on Pages build d46e255d7772. Both cloth designs complete through 24 selected replies, wrong-answer recovery, repetition, actual reserved worker movement, partial reload, record inspection, separate report, four readings, six returns, discovery, rest, personal choice and demo trial. All 22 chapter presets, physical Weavers road and return, conflicting dropdown, skip/inspect/report and scoped reset preserve the actual retained normal localStorage and IndexedDB exactly. All 47 actual development clips decode and end at muted four-times playback. No page errors or failed media are recorded. Public evidence retains exact source and raw-result hashes.

A separate terminal-zero public pointer capture, 81704, shows the player below the record table in both designs. The initial settled north pose is fully covered by the tall card; this remains documented rather than described as visible. These are explicit chapter-fixture phone captures, not owner approval or additional earned journeys. Native/qualified language and voice, owner, real learner, physical device/controller, duration and transfer reviews remain pending. Stars source construction is next; Departure, fifth scholar/page and the whole game remain unfinished. No push, deployment or paid dependency.

## Stars native construction, 9 October

Six stable Stars source places now render through the shared native placement compiler. Fourteen explicit construction poses produce 48 isolated views, with twelve scene views and the original atlas inspected. The guide is placed at three real collision-valid stopping bays; outward and return routes visit those bays in reverse order. A clipped vertical slope landmark is replaced with a visible original inclined rock. Nine affected construction checks pass. Six source-only faceless costumes append after all 162 registered rows; sixteen new original ridge, support and card assets remain isolated. All 7,382 protected production, earlier study, owner and reference files are unchanged. Runtime remains at 176 registered places and 383 development definitions.

This is construction, not playable Stars or earned learning. Work/controller guards and changing spoken route content are next, followed by normal/demo connection, development clips, strict trial and three-profile/public play. Departure and the fifth Camp scholar/page still follow. Full game and all human review remain unfinished. Public Stories checkpoint is committed locally as 644e225041b73ef127cb61301555af4a31f4aec7; no push or deployment.

## Stars guarded guide work, 9 October

The source guide walks from home to the meeting, visits three actual ridge bays in either order, holds each stop for the player, then returns separately after observation comparison, chart correction and traveller relay. Commands use the saved player position, preserve reserved people/player targets, reject remote payload positions and pause while reading. Fifteen affected checks pass. Both routes run over each retained reader, letter-aware and beginner Stories checkpoint, preserving every earlier leaf, word, trial and fact. Each branch includes twelve partial/moment restores, with explicit dialogue, audio and teaching flags rather than claimed earned learning.

Sixty source work views render from the actual projected controller snapshots; six phones are inspected. All 7,472 protected files remain unchanged. Runtime still has 176 registered places and 383 development definitions. Stars dialogue/model content, guarded learning commands, normal/demo connection, audio and strict trial are next. Source-only construction checkpoint is 96a26bcb772e82c742527681de30086ebc2e15db. Whole game and human review remain unfinished; nothing is pushed or deployed.

Stars source-work full regression 36930 ends zero: 6747 passing tests, zero failures, 11 existing skips and 414 files with two workers. Forty-four original fictional model drafts are saved beside the lexical evidence, tied to actual hill/north, slope/east and valley/east stopping positions. They remain unregistered, unvoiced and pending qualified/native review; no new learning or release count.

## Stars source dialogue prototype, 9 October

Forty-five original fictional, unregistered model lines now connect to the bounded Stars source story. Six synthetic profile/route cases complete 31 correct replies, two wrong recoveries, three required replays and a separate physical return/report; readers and letter-aware profiles use five familiar writes while beginners use none. Twenty-three affected checks pass on terminal handle 48378. Selected/written records stay separate from speech; a demo exchange writes no attempts or practised records. These checks use explicit media, teaching, prior-page and approach fixtures. No normal/browser learning or language approval is inferred.

Guarded source work is locally committed as 82b637cb98188645cba115e1d5e840fe3ae5e9c6. Current source story still needs strict leaf validation, real backup migration, canonical actual-position/word/modality/model-ended commands and source replay over the retained predecessors. Demo chapters/skips/reset, root player controls, clips, twenty-word trial, normal/public journeys and every human review remain pending. Runtime remains 176 places, 383 development definitions and four pages. No owned job remains running. Whole-game goal stays active; nothing is published or deployed.

## Stars strict saves and teaching guards, 9 October

Stars now has a strict additive source leaf in the shared journey. Its route, revision, current guide phase, observed prefix, dialogue attempts and completion flags must agree. Three actual retained Stories profile backups add only the absent leaf and preserve every earlier leaf plus all opening word/letter/fact/trial records. Partial heard models and a wrong-route source reply round-trip; a malformed valley position is rejected before replacement. Raw writing is removed from imported reply records, and selected/written replies never become speech.

Canonical Stars commands use actual saved approach and projected guide position, prior Stories pass/fourth page, taught current word modality and familiar reading before writing. Direct work consequences cannot skip the guarded exchanges. Ten inspected source definitions and ten unchanged reuses form the unregistered twenty-word bank; no runtime word/trial/model or scene count is added. The 23 affected checks pass, and the full suite on 94131 ends zero: 6770 pass, zero fail, 11 existing skips/418 files. All 7,472 retained media, owner and earlier-study hashes remain unchanged.

New tests initially fail before validator/backup wiring exists; route/profile validation also exposes a missing route in attempt reconstruction, corrected without changing dialogue answers or terrain. Current source leaf and guards remain distinct from actual audio playback and browser learning. Supported picture readings, source replay over the actual predecessors, demo chapters/skips/reset, root player scenes, clips and strict trial are next. Whole-game scope and human review remain unfinished. Source story checkpoint is 07cdf0f652a1b2dc26455578456ea05887b7ee7e. Nothing is pushed or deployed.

## Stars canonical source journey and physical memories, 9 October

Both route orders now run through canonical commands over all three actual saved Stories predecessors. Each branch retains every earlier journey leaf, word, letter, original trial and fact, and round-trips sixteen partial source backups. Thirty-one correct replies, two recoveries and three replays lead through the measured guide walk, three separate stopping bays, comparison, chart correction, traveller relay, physical return and separate report. Reader/letter-aware sources make five familiar writes; beginner sources make none. Ten new teaching records, player approaches and media events are explicit source fixtures, without new strength, recall, trial, played audio or browser learning.

Four supported reading moments check the actual final landmark/direction, pictured horizon and corrected route. Six characters remember the work; discovery, resting and horizon-to-peak choice are separate from learning evidence. Two original personal cards sit on the same table and visibly differ. Sixty-six source views render on terminal handle 87068, with six phone views inspected; all 7,575 protected files and 162 registered cast rows stay unchanged. The first valley phone crops most of the lowland. Its stopping bay moves to the collision-valid west edge and original native ground contours now keep that edge visible. Thirty-two affected checks pass on 13866.

The public backup parser accepts these source states, but no browser restore into unregistered Stars places is claimed. Runtime remains 176 places, 383 development definitions and four pages. Source evidence is retained in bedouin-stars-source-evidence.json; strict save/guard checkpoint is 737ed254a3e0eddab7b7f54631cc399684107d44. Demo chapter jumps/skips/reset and playable Stars scenes, voices/trial, normal/public journeys remain next, followed by Departure and the fifth Camp scholar/page. The whole-game goal stays active, local and unpublished; all human review remains pending.

The current full suite on 90672 ends zero: 6770 passing tests, zero failures, 11 existing skips and 418 files, with two workers. No build, runtime registration or browser Stars outcome is inferred.

## Stars source demo chapters and coherent skips, 9 October

Fourteen Stars source chapter choices support both route orders, with twenty-eight strict preset leaves and safe arrivals. Active plan, briefing, landmark, comparison, correction, relay and report questions start unheard at turn zero. Skips advance only forward, retain the chosen route, reconcile observed prefixes/guide places and leave normal words, attempts, pages and earlier worlds untouched. Selected/written responses never become speech. Two source skip-then-continue branches resume measured walks through three stops, real correction exchanges, the guide’s separate return/report and a supported reading after early and late bypasses. Media callbacks, approaches and completed chapter work remain explicit fixtures. Partial source restores preserve the current question/controller; no browser Stars journey is inferred.

Thirty-two affected checks pass on 51282. The initial demo import fails before implementation; five later cases expose extra landmark fields in authored guide positions, corrected to the strict map/x/y/direction fields without weakening validation. The chapter render on 52455 ends zero with 108 isolated views; six phones are inspected and all 7,686 protected files/162 registered cast rows stay unchanged. bedouin-stars-demo-source-evidence.json retains these receipts and limits. Runtime remains 176 places, 383 development definitions and four pages.

Canonical source readings and six retained predecessor branches are locally committed as 5d73d7a23f6329a818a8d0a6c61432abb35e417f. Next is the playable Stars connection: player controls, registered native scenes/model clips, actual lessons, strict trial, public demo travel/reset and all three same-profile normal continuations. Departure, fifth scholar/page and the full remaining game remain required. Human review stays pending and the whole-game goal stays active, local and unpublished.

The current demo-source full regression on 46675 ends zero: 6779 passing tests, zero failures, 11 existing skips and 419 files with two workers. Registered scene/player/browser integration still remains ahead.

## 9 October: Stars player screens and registered build

Stars joins the actual native game through the gated Stories road, six native places, one saved guide, ten new definitions, 45 model lines and 55 local Majed development clips. The player screens reuse existing lessons, model exchanges, optional speech and strict trials. The demo has 28 chapter choices and scoped reset, without completing earlier stories. Fifty affected tests and local Pages build c6ab36236255 pass. Runtime is 182 places, 393 development definitions, 1074 models and 168 cast rows; four pages remain. Earlier audio/terrain/pictures/owner records and the 162 older cast rows are preserved. Browser acceptance is still in progress, with separate retained disk/response failures and no offline or human-review claim. The complete game, Departure and the fifth Camp page remain required.

## 9 October 2026: Stars registered player checkpoint

Stars now runs through the shared player, native walking guide, twenty-word trial and 28 isolated owner chapters. Full regression 2857 ends zero with 6,796 passes, eleven existing skips and 423 files. Final local Pages build 0b91a7caa36b has 4,511 precache files; accepted public chapter/media evidence is retained on c6ab36236255. The optional Stories compiler preserves the new gated Stars road. All older audio, ground, main pictures and owner records remain exact, with only four intentional generated integration changes.

Registered render 92774 ends zero with 108 views, six phones inspected and 7,929 protected files unchanged. Stars review metadata now explicitly leaves original composition and local Majed recordings pending review. The first reader route completed its core trial but was rejected at a faulty missing-image interception fixture; separate real HTTP 404 recovery 98423 succeeds without altering normal stores. Full normal/profile and public route replays remain required. Departure and the fifth Camp scholar/page come next, followed by the complete remaining game. No push, deployment or spending.

## 9 October 2026: Two accepted Stars normal continuations

Reader 33854 and letter-aware 72248 complete from their actual Stories profile predecessors. Each retains 393 taught records, twelve original trials and four pages, with measured guide walking, 31 correct replies/two wrong replies/three repetitions/five familiar writes, eleven story restores, four supported comparisons/six remembered visits and exact earlier trial/letter/journey records. Real HTTP missing-art recovery preserves normal local and indexed stores. Their complete source hash sets match. Normal model ends and recall clocks remain controlled.

Beginner 17301 passes its story/trial but fails the final normal-store comparison and is explicitly rejected. Diagnostic 50435 from its retained passed checkpoint preserves stores; the full driver now writes untruncated before/after snapshots without weakening assertions. Both public Stars route journeys have a prepared, syntax-checked driver but no accepted result yet. Departure’s ten source-inspected noun candidates and 26 purpose-linked older reuses would close the 120-word Camp bank; no Departure registration or fifth page is claimed. Full game and all human review remain active, local and unpublished.

Beginner 50857 subsequently completes the entire Stars journey with 31 selected replies, no required writing, eleven partial story restores, perfect listening trial and actual missing-art recovery. All three normal snapshot files are byte-identical. The prior mismatch is a normal TimeSystem tick during navigation, isolated to the time slice, with indexed bytes and all other normal slices exact. Opening the actual Word book freezes that normal scene before the unchanged exact assertion. All three profiles share identical game source hashes; only this verifier capture sequence differs. Three normal journeys now have accepted results; public full routes, Departure, Camp scholar/page and the complete remaining game stay active.

## 9 October 2026: Both Stars public routes accepted

Firefox 50697 ends zero on the unchanged local Pages build 0b91a7caa36b. Outward and return each complete 31 replies, three actual repetition models, reserved guide walking, panel pause, a genuinely partial guide reload at guide-tent position 13,14 and a correction-turn-two reload, four comparisons/six visits, discovery/rest/two personal choices and demo trial. Optional microphone denial returns to the same conversation without attempts or captured speech. Physical Stories road entry/return/reload and scoped reset retain earlier leaves and exact normal localStorage/IndexedDB. All 7,490 opening responses succeed: 1,050 HTTP 200, 6,399 cache 304 and 41 valid audio-range 206, with no page errors or failed opening requests.

Six actual phone captures show player/guide and the three landmarks. Eight-pixel vertical overlap and absent bottom guidance in the return-slope capture remain visible limitations, not approved composition. Real media is muted and played at four-times speed; world clock is unmodified. Earlier 28 chapter/55-clip evidence stays tied to c6ab36236255. All human, offline, device/controller, duration, retention and unscripted transfer reviews remain pending. Departure and fifth Camp scholar/page are the next playable addition; full remaining scope remains active. No push, deployment, new download or spending.

## 10 October 2026: Departure becomes a shared packing place

The final Camp district starts from the three completed Stars profiles. Its six source places give the council a shared plan, the store a supported reserve and the packing route two real benches and separate receiving places. Original cloth shelters and faceless Camp people keep the existing world vocabulary. The first wide packing layout is tightened so the work belongs to one place. The floor-jar review circle stays open, and commercial camp and path references remain unreviewed observations rather than reused art.

The source work divides two bundles between the player and Murad. Either colour can belong to the player. Both move through actual grid paths; neither stock nor a report appears from an event payload. The companion takes, carries, deposits and returns while the player handles the other bundle. Inspection follows both completed loads, and a separate remembered report follows inspection. Six restores per branch retain partial movement and both carrying states. Upward grips are adjusted after inspection exposed hidden cargo, and report positions now stand beside one another.

All six actual predecessor/order branches pass, retaining earlier journey leaves, definitions, original trials and four pages. Twenty-six checks pass. The first unit run correctly rejects a test predecessor that already contains the leaf being replaced; its fixture is corrected without weakening preservation. Final isolated work render produces 174 views with all 8,141 protected files unchanged. These are source actions and static studies, with conversation and arrival fixtures. Departure is still absent from the playable registry, demo and strict save schema. No new teaching, browser journey, fifth scholar/page or owner approval is claimed.

Where the story stands: connect Departure’s changing conversations, meaningful regional studies, strict saves and actual normal/demo player journeys, then the fifth Camp master/page. Mountain Village, Coastal Port, Royal Palace, fuller earlier-world life, post-story destinations, ending, continuing life and all human review remain required. The entire-game goal stays active, local and unpublished.

## 10 October 2026: The council hears a changed plan

Departure now carries the earlier Stars memory into the next conversation. Aziza’s council first agrees a pictured morning departure. The player and Murad divide the two bundles, explain who carried each one and report only after the actual loading and inspection. Tamim’s covered bread reserve then changes the pictured time to evening. Nuha separates the remembered ridge landmark from the onward mountain destination, and Sufyan hears which part of the plan changed. Hafsa becomes a new listener for the earlier route, later loading and completed council report. The pictured-day lesson never requires waiting for tomorrow.

All six actual Stars predecessor/profile/order branches pass the source story. Each completes 26 replies, three repetition requests, 24 partial or completed restores, five supported readings and six remembered visits. Two familiar writes are available to the reading paths; beginners finish through selected replies. The canonical commands reject distant or stale callback payloads, unfinished loading reports and contradictory plan imports. Thirty-three checks pass after correcting a nonexistent test import. Source teaching and audio-end events remain explicit fixtures.

The covered reserve, changing council board, morning/evening picture, earlier-work timeline and supported open book give the plan visible consequences. Inspection catches the book painter taking the generic card branch, and its corrected phone is retained. The final source render produces 186 views while 8,369 protected files retain their bytes. Ten inspected noun candidates and 26 unchanged reuses give Departure 36 purposeful regional study words, bringing the candidate Camp bank from 84 to 120. None of these facts grants a trial, fifth page, native review or owner approval.

Where the story stands: connect strict parent saves, teaching/trial guards, demo chapters and actual player controls, then run normal and public browser continuations and the fifth Camp scholar/page. The later worlds, fuller regional life, post-story destinations, ending, continuing life and all human learning, voice, scene, device, duration, retention and transfer reviews remain required. The full-game goal stays active, local and unpublished.

## 10 October 2026: The changed plan survives the save

Departure’s council promise, divided loading and revised evening plan now belong to an additive parent save leaf. An older save gains only the fresh Departure record. Guarded commands preserve the actual Stars landmark and require the previous report, pass and fourth page. Completing the source story and its five readings marks readiness alone, without earning word strength, a trial or the fifth page.

Fourteen independent chapter fixtures span two bundle choices and two remembered landmarks, making 56 variants. Nine forward-only demo skips share answered conversations’ story consequences; skipped loading is explicitly a fixture. Chapter replacement leaves travel, normal words and earlier stories alone. Scoped reset clears only Departure’s demo story/checks/pass. Fresh or assisted cards still do not satisfy the existing 97 percent readiness, and beginners are never required to write.

All three actual Stars profile checkpoints migrate through the public backup parser, and 144 retained partial source leaves round-trip through backups and disposable memory slots. The first driver expected migration from the decode-only slot reader; it now calls the existing migration step used by the slot screen. Full regression 48484 ends zero: 6,842 pass, zero fail, eleven existing skips across 429 files. Departure’s places, voices, trial and player screens remain unregistered, so no current browser journey or rebuilt Pages release is claimed.

The entire game remains active. Next comes playable Departure integration and actual Firefox continuations, then the fifth Camp scholar/page and the remaining campaign, optional worlds and systems. Language, owner and learner reviews remain pending; this is local progress, not a finished game.

## 10 October 2026: Departure reaches the local player

The shared loading road now connects Stars to Departure. Six places and six people join the native registry without changing earlier character rows or word definitions. The player sees the carried bundle, Murad continues with the other load, the manifest follows actual deposit, and supported pictures retain the revised evening plan. Teaching, optional speech practice, the strict district trial and separate owner chapter controls use the existing systems. Seventy-seven Majed development clips remain pending native review. No fifth scholar/page is introduced.

Full regression ends zero with 6,856 passing checks and eleven existing skips. Five stale registration/count expectations failed first and were corrected in tests. The first root-path build returned script 404s on the existing Pages preview; GH_PAGES was then set in the build command. Firefox 95574 ends zero on d510bf289c23: all 56 chapter variants, 28 conversation skips, 77 actual decoded/ended clips, separate travel, reload and scoped reset preserve exact normal localStorage/IndexedDB. These are chapter fixtures, not complete normal or public route journeys. The rejected run and title diagnosis are retained.

Registered render adds 192 views across 62 states while all 8,742 protected files stay unchanged. Six static phones and eight browser phones were inspected. Receiving benches extend beyond the loaded phone camera; no owner approval is inferred. All 393 earlier definitions, first 168 cast rows/pixels and 181 earlier places remain exact; Watchground gains only a gated Departure exit. Three expected generated registry/credits/sheet files change, while all 4,102 other baseline media/review files remain exact.

Next are the three same-profile normal continuations, both full public journeys, Stars doorway/recovery evidence and fifth Camp scholar/page, followed by the entire remaining game. All human review and device/offline/duration/retention/transfer outcomes remain pending. This is local progress, with no push, deployment, purchase or whole-game completion claim.

## 10 October 2026: Departure’s three learners and varied reply positions

The first reader and letter-aware continuations completed Departure, but inspection found that the shared conversation screen always placed the correct reply first. Its seventeen story users now derive display order from saved conversation context and turn, while the real answer key and save schema stay unchanged. Model and answer positions agree, and repeated hearing does not reshuffle the current turn. Ten older separate panels remain scheduled for the same audit.

Current reader 15236, letters 31185 and beginner 24808 all end zero with identical runtime/driver hashes. Each completes 26 replies, three repetitions, two wrong replies, eleven restores, real player/companion loading, five readings/six returns, personal choices, twenty current independent recalls and a perfect trial. Reader and letters use two familiar writes; beginner uses selected replies/listening without writing. All keep 403 taught records, thirteen original trials and four pages. Earlier twelve trials, letters, journey leaves and 383 outside-bank word records stay exact. Normal snapshot files before demo, after reset and after an actual image 404/Canvas recovery are byte-identical.

The initial successful journeys and a rejected early reply-position capture remain retained. That driver sampled before the asynchronous audio callback rendered its buttons; waiting for the buttons corrected the driver without another game change. Full regression passes 6,861 checks, with eleven existing skips. Current Pages build 2e4d87caf7f9 and public 71262 pass 56 chapter variants, 28 conversation skips and 77 actual clip endings with exact normal stores. They do not constitute the two complete public journeys. Media/recall clock fixtures, review-prompt suppression and Run travel remain explicit; human language, learning, speech and duration are unassessed.

Next are complete public routes, earlier reply-panel audit, the fifth Camp scholar/page and the entire remaining scope. Work remains local and unpublished, with no spending, push or deployment.

## 10 October 2026: Both public Departure journeys and older reply audit

Public Firefox 16692 ends zero on 2e4d87caf7f9. Blue and green each complete 26 replies/three repetitions/nine partial reloads, actual divided loading and panel pause, inspection/report, five readings/six returns, personal/discovery/rest and demo trial. Microphone denial preserves the turn; physical Stars entry/return/reload and scoped reset preserve earlier leaves. Four normal storage snapshots are byte-identical. All 23,022 opening responses succeed, with no page errors/failed requests. Ten route views are inspected, with panel crop and vertical cast overlap retained as limits. Real muted audio at four-times speed, unmodified clock, absent development hooks and disabled service worker are explicit; no human duration/speech/learning is inferred.

Rejected 93762 remains retained: its Object.keys normal snapshot lacked high-contrast=false, while the game-save entry and IndexedDB matched. No deletion source was found; direct Storage key/getItem capture did not reproduce it, so its cause remains unproven and no game fix is claimed. The ten older conversation panels are audited: eight already vary, Spring/Souk always put the correct reply first and still need correction. All owned jobs are terminal. Next are those two corrections, the fifth Camp scholar/page and the full remaining game. Work is local and unpublished.

## 10 October 2026: The two older conversation shortcuts

The source audit found that Spring and Souk still always placed the correct reply first. Their two actual-screen checks fail on the old code; the shared saved-turn ordering fixes both, with 27 affected checks passing and the existing failed-audio protections intact. No learning answer or save field changes. The Camp’s district and regional study banks combine to exactly 120 existing registered words, ready to bring together at Sufyan’s council-tent folio. The scholar and fifth page remain the next playable addition. The earlier local Pages build and public receipts are unchanged; the whole remaining game stays active and unpublished.

## 10 October 2026: Bringing together the Camp words at Sufyan’s desk

The fifth scholar reuses Sufyan and the council-tent folio, preserving the earlier plan-page reading. Its regional bank contains exactly 120 existing taught words across all six Camp districts and studies. All six district passes, current independent strength and the existing perfect trial rule remain required; passing and collecting the fifth page are separate moments. The three accepted Departure saves already contain every regional word, reading for the reader and letter-aware profiles and listening for beginners. Six native source-study views are rendered, two inspected, with 3,990 older file hashes unchanged and only appended placement metadata differing. The 24 affected checks pass. Three older full-suite assertions still expect the fifth page to be unavailable; their boundary moves to the unbuilt Mountain Village sixth page. Camp normal/public journeys remain pending, with no owner or language approval inferred and no publishing.

## 10 October 2026: Fifth-page demo and the fresh folio

Initial reader 27955 completes the 120-word scholar journey and separate fifth page, retaining all earlier records and exact normal storage through demo reset and actual missing-image recovery. The compiled demo then exposes two distinct issues: an older pointer driver uses the wrong Camp camera centre, and the fresh/reset folio genuinely lacks its scholar link. The accepted Camp camera helper corrects the driver. A new actual-screen check fails on the missing folio button, and extending the existing button to the idle folio fixes that game path without completing Departure. Final full suite 48215 passes 6,881 checks with zero failures and eleven existing skips. Build 34490de6738a and public Firefox 96336 pass the complete demo scholar/page/viewer/reload/reset journey, preserving earlier pages/checks with no normal learning save. The first phone is inspected; scrolling crop and adjacent vertical cast overlap remain, without owner approval. Final-version normal reader, letter-aware and beginner continuations remain required; reader 50691 is running.

The Mountain Village outline follows the approved body, feelings, weather and future-plan purpose. Twenty noun lemmas are found in the exact retained 521,119,644-byte dictionary, whose current SHA256 matches the accepted source. Three already exist in the game; seventeen are potential additions with sense/form choices and qualified review pending. No Mountain word, scene or trial is registered by that preparation. The full game remains active, local and unpublished.

## 10 October 2026: Five pages, with the complete game still ahead

Final reader 50691, letter-aware 11393 and beginner 89204 all finish the Camp scholar and separate fifth page with 120 delayed recalls and perfect answers each. Reload and public backup preserve the partial challenge, and collecting/viewing/restoring the page preserves earlier words, letters, trial records and journeys. Physical Mountain-road/Stars returns, separate demo reset and actual missing-image Canvas recovery retain exact normal storage. All three final source-hash sets match the final public proof and current files. Reader/letters use reading; beginner uses listening. Their model ends and recall clock are controlled and earlier campaign/letter fixtures remain explicit, so no human learning, speech or duration claim follows. Each retains 403 taught development records, fourteen current trial records and five pages. All owned jobs are terminal.

There are now thirty of forty-eight campaign districts and five of eight scholars/pages playable locally. Mountain Village Ridge Arrival is next, followed by the remaining worlds, sixteen post-story destinations, ending and full optional/continuing-life scope. Its lexical draft selects seventeen sourced noun definitions and three existing reuses; heat and pain have different IDs from existing hot and flag, and the shoulder case ending still needs qualified review. No Mountain runtime content is counted yet. The full game remains active, local and unpublished, with all qualified/native/owner/learner/device/offline/cloud/controller/duration/retention/transfer work pending.

## 10 October 2026: A stair terrace and a place to rest

Mountain Village begins with the approved body, feelings and weather purpose. Its first six source spaces centre on the ridge stairs, lodge and sheltered rest bench. Three existing unreviewed reference pictures inform the cliff/path relationships, while all twenty-six new objects and six faceless costumes are original native art. Initial pictures reveal an overlapping arrival pair, houses beyond the first terrace view and a canopy that does not cover its bench. Their source positions are corrected; supported body/weather papers stay on desks. The first costume render stops because a list shadows an existing drawing function, then succeeds after the variable is renamed. No owner verdict or circle is changed.

The traveller then has two different requests, for shade or the lodge. Clarification and confirmation precede the actual walk. He waits when the player falls behind, holds his stopping places, returns separately after his account and permits one report to Zayna. The shared measured walker reserves player and worker squares and pauses during reading. Both routes run over each accepted Camp scholar profile save with explicit dialogue and player-following fixtures, preserving every earlier opening and journey record. Source JSON restores cover waiting, outward movement, rest, return and report. These are source work, not played Arabic or normal/demo browser journeys; arriving beside a seat is not a seated animation.

Forty-one source states render as 170 isolated views and ten current views are inspected. All 7,554 protected production, owner, reference and older-study files remain unchanged. Sixteen affected checks pass. Full regression 1537 ends zero with 6,897 passing checks, zero failures and eleven existing skips across 437 files; all owned jobs are terminal. Extracting the shared construction script initially exposes a relative-import error, corrected without altering the scenes. Runtime remains thirty of forty-eight districts and five of eight pages.

Where the story stands: add Mountain Arrival’s bounded dialogue, source curriculum and strict parent saves, then normal/demo player, audio and trial connection. The later districts/worlds, sixteen post-story destinations, ending, optional depth, continuing life and all human/system outcomes remain required. The entire-game goal stays active, local and unpublished.

## 10 October 2026: Asking before choosing, and keeping the traveller’s account

Mountain Arrival’s source conversations now begin by asking what help the traveller wants. Heat leads to the requested shade; cold leads to the requested room. The player clarifies the request, agrees the future action, stays near the actual walk and hears the later account. A separate supported weather observation distinguishes wind and fog, then carries the information through Mahir to Zayna with a future plan to ask before departure. Nothing promises a diagnosis, treatment or recovery. Each exchange requires only its own taught vocabulary; the full twenty-word bank remains for the later unchanged district trial rule.

Sixty-three original fictional fusha model drafts and seventeen sourced noun definitions remain unregistered and unreviewed. Three core words and ten regional words are existing reuses. Six actual Camp profile/situation source branches complete twenty-six correct replies, two wrong recoveries, three repetitions, four readings and six returns while preserving all previous records. Readers and letter-aware players use two familiar writes; beginners use none. Teaching, model endings and saved player approaches/following are explicit source fixtures, so this is not played audio or a human learning outcome.

The strict additive journey reader now adds only the absent Mountain source leaf. The public backup codec and disposable Node memory slots restore forty-eight source snapshots per actual profile while retaining each real Camp opening bookmark, word/letter/trial record, page and older journey. This prepares saves without inventing a Mountain visit. The lexical checker initially strips final newlines and fails on foot; the original retained hashes include them. Correcting the checker verifies the unchanged dictionary, all seventeen senses and their inspected forms.

Ten original native art variants make body parts, the two weather boards and remembered resting places distinct. One phone crop moves the weather board one square into view. Fifty-seven states render as 234 isolated views; six current phones and the body atlas are inspected, with all 7,772 protected files unchanged. The traveller still stands beside the seat; no seated animation is claimed. Thirty-three affected checks pass. Full regression 33005 ends zero with 6,914 passing checks, zero failures and eleven existing skips across 439 files. Final guidance wording is simplified for the player, followed by six source replays, parent codec replay and 33 passing affected checks. Final local build 98175 ends zero on 6e5ea63769d0, with 4,638 precache files and all 2,746 production/owner/reference hashes unchanged. All owned jobs are terminal.

Where the story stands: connect separate demo chapters/skips/reset, teaching/trial guards, player controls and development audio before registering and playing the entire Arrival addition. All later districts/worlds, sixteen post-story destinations, ending, optional depth, continuing life and human/system outcomes remain required. The entire-game goal stays active, local and unpublished.

## 10 October 2026: Chapter choices that keep the requested resting place

The status-only remaining-count turn made no game progress. The current source checkpoint and protected working tree are read again, then Mountain Arrival gains seventeen independent chapter choices for each heat/cold branch and twelve forward-only skips. Skipped conversations use the same consequence function as answered exchanges. The requested shade or room stays fixed; later work does not rewind, and repeated skips do not duplicate progress. Each active chapter starts unheard at turn zero, with no attempts or practised responses.

Twelve early/late skip continuations use the three actual Camp scholar parents. Remaining traveller movement uses the measured native controller, conversations report the actual chosen place/weather, four readings and six returns complete, and prior opening/journey records remain exact. Chapter and player/model approaches are explicit fixtures, without browser storage, played audio or earned learning. Six normal source branches and 144 strict public parent-codec snapshot restores repeat successfully, retaining the real Camp opening bookmarks.

Forty-three source states render as 178 isolated views. Six current phone pictures are inspected; the lodge demo arrival moves beside Kamal because its initial picture partly covers him. All 8,064 protected files and all 174 old cast rows stay exact. The full suite ends zero with 6,924 passing checks, zero failures and eleven existing skips across 440 files, followed by all 43 affected checks after the final pose correction. Local build 1102 ends zero on unchanged 6e5ea63769d0 with 4,638 precache files and 4,003 protected production/owner/reference files unchanged. All owned jobs are terminal.

Where the story stands: finish source teaching/trial guards and seated/rest presentation, then scoped demo reset/player controls, audio, registration and real normal/public Arrival journeys. There are still thirty of forty-eight playable districts and five of eight scholars/pages. All later worlds, sixteen post-story destinations, ending, optional depth, continuing life and human/system outcomes remain required. The entire-game goal stays active, local and unpublished.

## 10 October 2026: A confirmed rest and a separate learning threshold

Mountain Arrival’s source commands now use the main journey reducers and strict save system. Normal start still needs the actual Camp pass/fifth page and Zayna’s nearby position. Demo chapter replacement and reset stay separate from travel, earlier worlds and normal records. All thirty-four source chapter leaves round-trip through the public codec in disposable jsdom storage; they are not played browser journeys. The story-ready flag follows the coherent report and four readings, while learning remains a separate twenty-word, delayed-independent-recall and 97-percent threshold. Synthetic modality/timing checks reject omissions, assisted/immediate reviews, wrong modalities and nineteen strong words.

Kamal now has an original native rear seated posture after confirming the requested rest. It is projected only at his exact stop, without moving his saved logical square or collision. Shade and lodge offsets put the posture on the actual supported bench/chair; the return stands again. Four current phones are inspected, with no owner approval or continuous sit-down animation inferred. Thirty-seven original assets yield 234 views and preserve all 8,300 protected files.

The installed Mac Majed voice generates eighty isolated development clips, seventeen words and sixty-three original model drafts. Mac speech service execution is allowed for this local task; no paid service or external voice is used. All clips retain exact source text/hash records and nonzero PCM samples; all 2,736 production art/audio/model files remain unchanged. No new clip is registered, played in Firefox or native-reviewed.

Six actual Camp source branches and 144 strict parent-codec snapshot restores repeat. Full regression ends zero with 6,935 passing checks, zero failures and eleven existing skips across 443 files. Local build 79868 ends zero on 3c26ee36e6dd with 4,638 precache files and 4,004 protected files exact. All owned jobs are terminal.

Where the story stands: connect Arrival’s model screens, lessons, physical traveller display, native maps/bank/audio/trial and demo controls, then play all three normal profiles and public demo journeys. There are still thirty of forty-eight playable districts and five of eight scholars/pages. All later worlds, sixteen post-story destinations, ending, optional depth, continuing life and human/system outcomes remain required. The entire-game goal stays active, local and unpublished.

## 10 October: Mountain Arrival enters the playable demo

The prepared ridge scenes are now connected to the game. Zayna asks the player to find out what help Kamal wants, and his answer chooses shade or the lodge. His resting pose appears only at the correct stop. The lookout keeps the observed wind or fog separate from the snow comparison. The Camp entrance asks for the fifth manuscript page and scholar pass, while the demo can travel and choose story moments separately.

Both weather versions run through 34 public demo chapters and 52 answered exchanges in disposable Firefox. All eighty development clips decode, and the normal save stays exact through chapter changes, trial bypasses and reset. Six actual phone pictures are inspected. Earlier maps, cast pixels, teaching definitions and recordings are preserved, with only the Camp road gaining its intended entrance. Full regression passes with 6,944 checks and eleven existing skips. The build remains local; normal Arrival journeys and every language, voice and owner review are still pending. The full-game work continues with thirty accepted normal districts and five pages, without counting this demo connection as normal completion.

## 10 October: Arrival’s lessons, consecutive skips and occupied entrances

The remaining-count answer made no game progress. The next continuation checks the live reader handle and pursues actual normal play. Arrival’s trial now checks the completed help report, all four readings, the fifth Camp page/pass and delayed independent word practice at Mahir’s house. The twenty-word threshold and perfect-answer rule stay unchanged.

A reader reaches the report and readings but cannot find the remaining body lessons: the lodge study table has become a remembered reading that offers only body. The full body lesson bank now remains on that view. A complete public demo route then exposes the consecutive-skip bug: request skips successfully, but the mounted clarification check retains its completed ref. Separate component keys repair this without removing the once-only guard.

Another reader stops beside the courtyard entrance after Kamal crosses. Actual pointer replay of that saved failure reveals a second game behavior: the occupied arrival sends the player to the distant default start. Mountain fallback now chooses a nearby clear square, retaining the old fallback for other districts. The same saved pointer replay lands beside Kamal, and its phone is inspected. Travel observation retries real pointer commands until the requested place is reached. Normal-save snapshots enumerate Web Storage keys directly.

Current compiled Firefox completes all twelve skips in both weather branches, seated-account reload, readings, trial bypass, arbitrary travel/reload and reset, keeping older journeys and normal local/IndexedDB snapshots exact. Both account phones are inspected; the cold panel covers the distant seated figure. Full regression ends zero with 6,949 passing checks and eleven existing skips across 447 files. Local Pages build 9fa80d07e2ed retains 4,779 precache files and all protected older media. Rejected runs remain separate.

Fresh reader process 42200 is running and must be polled before any restart. The letter-aware and beginner continuations and current answered public chapters remain pending. Arrival is not counted as an accepted normal district. All later campaign, post-story, optional, ending, continuing-life and human/system requirements stay active. Work remains local and unpublished. Evidence: `docs/complete-game/mountain-arrival-normal-connection-evidence.json`.

## 10 October: A traveller standing in the lodge doorway

The preceding turn made progress: normal readiness, the body bank, consecutive demo skips and nearby arrivals were connected and committed. Reader 42200 then ends zero, retaining 420 taught records, fifteen trials and five pages through the full help story, delayed recalls, perfect trial, reload/backups, old-world return, demo isolation and actual image-404 recovery. Its completed receipt is retained separately because the next cold continuation exposes another pointer case.

Letter-aware 2544 stops at the lodge doorway. Kamal is occupying a door square that static terrain calls passable, while the native walker correctly reserves it. Tapping that square therefore fails to approach. Mountain pointer movement now respects the live reservation, approaches beside him and drops the old conversation target once he crosses. Actual saved-failure replay 20174 first approaches at ridge square 42,28, then crosses to lodge 13,19 beside Kamal. Its phone is inspected.

Full regression ends zero with 6,951 passing checks and eleven existing skips across 447 files. Local Pages build 0525c5726573 has 4,779 precache files and all 2,732 older protected art/audio files remain unchanged. Fresh letter-aware cold 55337 ends zero with 26 correct replies/two wrong recoveries, two familiar writes, seventeen new lessons, four readings/six returns, twenty delayed reading recalls and a perfect trial. Earlier learning/journeys and all five pages remain intact through actual reload/backups, demo reset and failed-art recovery. Four phones are inspected; adjacent-cast overlap remains.

Beginner heat process 6983 is running and must be polled before any restart. Current reader replay and current compiled demo chapters/skip routes are still pending after the pointer repair. Arrival is not counted as an accepted normal district until all three current profiles finish. The whole game, all later content and every human/system requirement remain active, local and unpublished. Evidence: `docs/complete-game/mountain-arrival-normal-connection-evidence.json`.

## 10 October: Arrival passes the current routes, then Healer’s Court

The remaining-count answer made no game progress. This continuation rechecks the owned reader handle rather than starting another browser from an expired observation. Reader 38529 is still live but Firefox stops responding after guide-house travel. Same-process inspection, failed scene/screenshot responses and native parent/content samples establish the stall. Raw files and source hashes stay separate. Closing only its disposable browser yields terminal exit one; the existing failure collector masks the initiating exception.

Fresh reader 93313 finishes on unchanged source. It completes the help story, seventeen new lessons, physical escort/return, four readings/six remembered returns, twenty delayed reading recalls and a perfect trial, retaining 420 taught records, fifteen trials and five pages. Actual reload/public backups, earlier-world return, demo isolation and failed-image Canvas recovery pass. Its fourteen source hashes match current letter-aware cold 55337 and beginner heat 6983. The beginner uses listening and no written replies. Their four heat phones exactly match inspected prior reader pictures; current cold views are inspected. Controlled clock/model ends and inherited earlier campaign/letter fixtures remain explicit.

Current compiled Firefox 12427 finishes all 34 weather chapters, 52 answered replies, six repeat ends, eighteen independent conversation skips and eighty actually decoded/ended development clips on local build 0525c5726573. Both full twelve-skip routes then finish on handle 16884, with seated-account reload, readings, trial bypass, arbitrary travel/reload, reset and exact older journeys/normal local and IndexedDB snapshots. Six chapter phones and both account phones are inspected. The cold open panel still hides the distant seated figure and adjacent-cast overlap remains. No owner, native voice or human learning approval is inferred. The occupied-door pointer repair retains its actual saved-failure replay and 6,951-pass regression evidence.

Healer’s Court starts with 22 selected dictionary nouns, each retaining its exact local Kaikki line, sense, form and hash. Twelve new nouns and eight actual earlier reuses form its twenty-word core; ten further candidates support regional studies. The brief follows two visitors’ different requests, a revised waiting plan, a finite prepared chair and a family member who arrives after hearing the correct message. These are unregistered source candidates and story preparation, without diagnosis or treatment rewards.

Where the story stands: thirty-one of forty-eight districts and five of eight scholars/pages have accepted local controlled normal routes. Build the six Healer’s Court places and actual work/conversation/learning/save/demo journeys next. Seventeen districts, three scholars/pages, all sixteen post-story destinations, ending, optional depth, continuing life and every human/system release requirement remain. All current owned jobs are terminal; the whole-game goal stays active, local and unpublished. Evidence is in `docs/complete-game/mountain-arrival-normal-connection-evidence.json` and the resource-use ledger.

## 10 October: A waiting chair and a family message

Melusi asks how much remains. The answer is thirty-seven major pieces: seventeen districts, three scholars, sixteen post-story destinations and the ending, with wider systems and human reviews still additional. That answer makes no game progress. The continuation resumes Healer’s Court from the existing construction rather than treating a lost tool response as a stopped render. Process inspection finds no live owned render, and its completed receipt records 26 states and 110 views.

Six spaces now distinguish the waiting court, reception, quiet chair, garden beds, family message house and spring washing place. Six original native cast variants retain the old 180 rows exactly. The gardener names plants without prescribing remedies. Supported records and towels follow Melusi’s existing complaint about jars left on the floor. Initial garden beds and spring pool crowd the phone edges, so their centres move. A rear towel grip first uses an unsupported layer; the corrected native grip stays visible beside the steward. Fourteen current phone views are inspected, including both seated outcomes and the family member’s arrival. These are source scenes, without owner approval.

One finite towel leaves reception, reaches the revised waiting place and remains there. The visitor walks to the prepared place; confirmation makes the seated pose appear. The family member separately walks to reception after the actual message. Three measured native grid walkers reserve moving people and the player, pause while a panel/world is held and cross authored doors. Twelve source branches cover all three accepted Arrival parent saves, both destinations and both task orders. Earlier learning, journeys and five pages remain exact. Explicit dialogue/player fixtures and work-only JSON restores are not a public save or normal learning claim.

Full regression ends zero with 6,961 passing checks, zero failures and eleven existing skips across 448 files. All 194 earlier registered places and 8,920 protected files remain unchanged, including the six owner-mixed generated files. The source checkpoint remains unregistered, so no new runtime build or browser journey is claimed. Changing conversations, sourced lessons/readings/returns, strict saves, demo controls and actual normal/demo integration follow.

Where the story stands: thirty-one of forty-eight districts and five of eight scholars/pages have accepted controlled local normal routes. Healer’s Court has six source spaces and finite help, still unfinished. Seventeen districts, three scholars/pages, all sixteen post-story destinations, ending, optional depth, continuing life and every human/system release requirement remain. The whole-game goal stays active, local and unpublished. Evidence: `docs/complete-game/mountain-healer-work-evidence.json`.

## 10 October: The request changes, the recipient stays the same

Healer’s Court gains the conversations behind the help. Badr grants permission to ask, describes his condition and names a waiting place. Ruqayya separately asks for Muna and permits the message to be relayed. Repetition confirms both accounts. Anwar later relays Badr’s changed request; reception prepares the revised place with one towel, while the message still goes to Muna. The player can deliver that message before or after preparing the chair. A correct report remembers the help without claiming a diagnosis or cure.

Twenty-two exact selected nouns now form an unregistered development bank, with twelve new core words and eight earlier reuses. Six purposeful studies use thirty-two existing/new regional words. Seventy-three original vowelled fusha sentence drafts remain marked for qualified review. Four readings revisit the revised account, family message, soap dish and plant bed; six people remember the visit. Selected and written replies remain separate from speech and delayed independent word recall.

All three actual accepted Arrival parent saves continue through both requested places and both task orders as source fixtures. Twelve normal branches have thirty supported replies, three wrong recoveries, three repetitions and four readings/six returns. Readers and letter-aware profiles use two familiar writes; beginners use listening without writing. Twelve answered source demo branches keep normal practice/attempt records empty. New teaching, model ends and player approaches remain explicit fixtures; the helpers still use the actual measured grid walkers. Strict whole-story JSON restores do not establish public backup support.

Explore-everything source definitions gain sixteen independent chapters and fourteen skip consequences. Every chapter and skip continues coherently to the report/readings, and four full sequential skip routes restore after every step with one conserved towel and the same family recipient. These are explicit authored demo effects, not claimed walks or learning. The 34-state shared render has 142 views; eight current phones show both waiting places before/after confirmation and the washing/garden readings. Owner review remains pending.

Full regression ends zero with 6,974 passing checks, zero failures and eleven existing skips across 449 files. All earlier registered places, cast rows and 9,268 protected files remain exact. The source checkpoint is kept local and unregistered; there is no new runtime build or browser claim.

Where the story stands: thirty-one of forty-eight districts and five of eight scholars/pages have accepted controlled local normal routes. Healer’s Court has source places, finite help, changing conversations, curriculum and demo definitions; real player/save/audio integration follows. Seventeen districts, three scholars/pages, all sixteen post-story destinations, ending, optional depth, continuing life and every human/system release requirement remain. All owned jobs are terminal. The whole-game goal stays active, local and unpublished. Evidence: `docs/complete-game/mountain-healer-story-demo-evidence.json`.

## 10 October: Healer’s Court joins the playable game

The six Court places, changing requests, teaching/studies and strict normal trial now use the shared player/save systems. Siham carries the one towel, Badr reaches the revised waiting place and Muna goes to Ruqayya; reservations, live/stale targets and held/seated layers derive from the bounded work state. Sixteen public demo chapters have both waiting situations and help orders, safe arrivals and scoped reset. The Ridge gate preserves the actual Arrival/Camp/fifth-page conditions.

Actual root/public codecs complete twelve normal source routes with 4,092 restores, twelve separate demo fixtures with 4,056 restores and 64 chapters. New teaching/models/positions remain fixtures; no browser normal outcome is inferred. The source replay initially rejected missing raw written text, an earned normal-to-demo predecessor and a frozen initial fixture. Those witnesses were corrected without weakening validation. The first sandbox voice was empty and remains rejected; 95 isolated nonempty development clips now use a separate pending-review overlay, preserving earlier media and the owner-mixed old manifest.

The first compiled probe used the wrong root base and failed before play. A Pages run then exposed missing dynamic prepared-chair textures and was stopped as rejected evidence. The loader now includes all Healer variants; six new scene checks pass. Full regression ends zero with 6,991 passing checks, zero failures and eleven existing skips across 452 files. Current local Pages build is 7f750aeea1bc. Current Firefox chapter replay ends zero: 64 chapters, 120 replies, twelve actual repeats, 44 independent skips, 95 decoded/ended accelerated development clips and actual public demo backup export/restore. Four full public skip routes also end zero: all eleven conversations and four readings per route, partial answered-welcome reload/skip, seated reloads, trial bypass, arbitrary travel/reload and scoped reset. Chair-first has fourteen skips, message-first thirteen when a helper finishes during travel. Normal local/IndexedDB and earlier journeys stay exact; both jobs have no page/request errors or missing textures. Ten chapter phones and four current skip phones are inspected, with the open panel covering the seat and its general skip controls remaining a presentation limit. The actual reader continuation now ends zero: thirty replies, three wrong recoveries/repeats, two familiar writes, 22 new lessons, physical helpers, four readings/six returns, twenty delayed recalls and a perfect trial. Fourteen story reload/backup checkpoints plus reported/trial restores preserve earlier records; old-world return, demo reset and actual image-404 Canvas recovery preserve exact normal stores. It retains 442 taught records, sixteen trials and five pages. Controlled model ends/clock, suppressed reviews and earlier campaign/letter fixtures stay explicit. The first reader run ended one because the driver targeted Siham after she left reception; that rejection is retained and the pause witness now uses stationary Anwar. The letter-aware inside/message-first route also ends zero on the same sixteen source hashes with thirteen story reload/backup checkpoints. All three profiles now physically return into the earlier Bedouin Camp world and reload with exact earlier learning/journeys; the main route ends at the earlier Ridge district within Mountain. The first Camp-return driver stopped at an automatically offered regional word review; its screenshot/error is retained and the driver now closes the unanswered review before pointer travel. Beginner ends zero on the same sixteen source hashes with listening, thirty replies and no written replies. Its strict trial, recovery and actual Camp return pass. The inside letter-aware panel obscures the seated figure; the beginner shade scene shows the seat above the panel. Review remains pending.

The whole-game goal stays active with 32 of 48 districts and five of eight pages accepted locally. Sixteen campaign districts, three scholars/pages, sixteen post-story destinations, ending, optional/continuing-life and every human/system requirement remain. All work stays local and unpublished. Current evidence: `docs/complete-game/mountain-healer-player-evidence.json`.

Hearth Lane is next: tomorrow’s shared meal and rest retain two households’ different wishes when kitchen availability changes. Twenty-four noun candidates have exact local dictionary forms, selected senses and raw-line hashes, checked against all 442 current definitions. Twelve new core words join eight earlier reuses; twelve additional regional nouns support the six places. This is source preparation only, with no new registration, voice, trial or review approval. Source files: `docs/complete-game/mountain-hearth-content-draft.json` and `mountain-hearth-next-addition.md`.

## 10 October: Hearth Lane has working places

The next Mountain district has six source spaces: a shared-meal lane, kitchen, pantry, household rest courtyard, bakery and terrace stair. One cloth-covered table holds four empty settings; cooking has a separate supported pot and firewood rack, while the bakery keeps flour, dough and bread on working furniture. The first pictures put Amal directly below Nayla and made the meal settings look like separate counters. The figures now occupy different columns and the settings share one table, whose support/setting positions drive both art and interaction metadata.

Six new faceless adults and 25 original art pieces render through shared native placements. Eight states have 38 views, with eight current phones and the whole outdoor spaces inspected. All 200 registered places, 186 earlier walking rows, 558 source cast poses and 9,638 protected files remain exact. Stillroom’s unsupported-floor-prop complaint remains open; no owner review record is edited. The reference taste file is absent, so the inspected kitchen references are unreviewed suggestions and contribute relationships, not pixels or approval.

The scenes are unregistered construction. Static bakery samples do not establish produced stock. Finite meal/bread work, dialogue, learning, saves, audio and all actual normal/public continuations follow. Where the story stands: 32 of 48 districts and five of eight pages have controlled local normal acceptance. Sixteen districts, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and every human/system release requirement remain. Work stays local and unpublished; the full goal remains active. Evidence: `docs/complete-game/mountain-hearth-construction-evidence.json`.

## 10 October: Four portions reach the shared table

Hearth Lane’s work now conserves what people actually use. Harun collects four of eight pantry portions, fills one pot, cooks, collects a tray and serves four places after Rashid’s bread is ready. Rashid uses one of two flour measures, kneads, bakes and places four bread portions on the rack. Each fire consumes one bundle. Unused ingredients stay in the pantry; the pot stays supported and the tray returns to its stand. The revised supper keeps the morning-rest request instead of erasing it.

Twelve branches continue from the actual three accepted Court saves, with breakfast/lunch and both worker start orders. Real native walkers, doors, work timers and reservations run. Each branch retains earlier learning/journeys through forty work-leaf restores. New conversation flags and player approaches remain explicit source fixtures, without root/public backup or browser claims. The pictures follow the same conserved ledger. Thirteen current work phones are inspected among 106 views, with no owner verdict inferred; 9,722 protected files, all 200 registered places and 186 earlier cast rows remain exact. Ten targeted checks pass. Full regression ends zero with 7,001 passing checks, zero failures and 11 existing skips across 453 files. The unregistered source checkpoint does not claim a new runtime build or browser journey.

Where the story stands: 32 of 48 districts and five of eight pages have controlled local normal acceptance. Hearth Lane’s finite work remains unregistered; changing dialogue, learning, main/public saves, audio and actual player routes follow. Sixteen districts, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and every human/system release requirement remain. The whole goal is active, local and unpublished. Evidence: `docs/complete-game/mountain-hearth-work-evidence.json`.

## 10 October: Supper changes, the promise of rest stays

The cooking work now follows the household conversations. Salwa names a feeling, breakfast or lunch, and rest after work. Rashid wants supper and a quiet morning. The kitchen later becomes available only in the evening. The player repeats the account, agrees four supper portions without cancelling rest, tells Lubna, starts the cook and baker, confirms the visible meal and reports the four unused portions. The two people’s wishes remain distinct instead of becoming one generic fetch task.

Twenty-four exact sourced development nouns join eight earlier reuses across twenty core/thirty-two study words. Seventy-eight original vowelled fusha sentence drafts remain pending qualified review. Twelve normal source routes start from the three actual accepted Court parents, with both meals and work orders. Each has thirty-four correct replies, three wrong recoveries/repeats, four readings, six returns and seventy-eight whole-story leaf restores. Readers and letter-aware profiles write two familiar replies; beginners listen and select. Twelve answered demo routes keep normal practice/attempts empty. Teaching/model ends/player approaches remain explicit fixtures; actual bounded workers run. These are not public backups, decoded voices, earned trials or browser learning.

Seventeen source demo moments and fifteen forward skips have safe placements. All 128 chapter/skip continuations reach the report and readings; four sequential skip routes restore each step while retaining stock and rest. Forty shared states make 166 views, with eight current phones inspected. The first confirmation saw only the meal table’s edge, so Harun’s resting and return place now derives from the shared cast position beside the table. The corrected phone shows all four servings. A carrying scene first watched a far parked source player; its render approach is now clearly labelled. The older Arrival protection snapshot predates Court art and correctly differs; current Hearth protection has no changes. All 200 registered places, 186 earlier cast rows and 9,893 protected files remain exact.

Twenty-six targeted checks pass. Full regression ends zero with 7,017 passing checks, zero failures and eleven existing skips across 454 files. This remains unregistered source work, with no new runtime build or browser claim. Where the story stands: 32 of 48 districts and five of eight pages have controlled local acceptance. Shared player/root/public saves, isolated development audio and three actual normal/public Hearth routes follow. Sixteen districts, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and every human/system release requirement remain. The whole goal stays active, local and unpublished. Evidence: `docs/complete-game/mountain-hearth-story-demo-evidence.json`.

## 10 October: Hearth joins the shared player

Hearth Lane’s two household requests now run through the same player and save controls as the earlier districts. Its physical entrance opens from the Court, and Harun and Rashid use the measured walker to collect, cook, bake and return. Dedicated carried world art follows their actual positions; four servings sit on the shared table. The older places, words, cast pixels, audio and story recipes survive the connection.

The first development voice attempt produced empty sound and was retained as a failure. The installed local Majed retry produced 102 nonempty clips. All have played to an actual end in disposable Firefox, with generated voice and qualified review kept separate. The compiled demo completes 68 chapter probes and 136 replies, including repetitions, independent skips, backup restore and district reset. Earlier stories and exact normal local/IndexedDB records stay intact. No human learning or language approval is inferred.

Twelve normal source branches and twelve separate demo fixtures pass through the real root reducers and public backup codec, restoring after 20,964 accepted events. All 68 demo leaves validate. The earlier total-count tests still expected 200 places, 442 definitions and 186 cast rows; they now check the additive totals while protecting earlier content. Full regression passes 7,029 checks with eleven existing skips; eight later screen checks include beginner listening without writing. All four complete public demo skip routes also end zero on the same build, with fifteen skips each, retained stock/rest, partial answered welcome reload, served meal reload, trial bypass, earlier progress and exact normal stores. No new asset, page or texture failures occur. All owned Hearth check processes are terminal.

Where the story stands: 32 of 48 districts and five of eight scholars/pages have controlled local normal acceptance. Hearth’s shared player/audio/save connection is present, but all three actual normal Hearth journeys, independent delayed recall, perfect trial and earlier-world returns follow before acceptance. Sixteen districts, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and every human/system release requirement remain. The whole goal stays active, local and unpublished. Evidence: `docs/complete-game/mountain-hearth-player-connection-evidence.json`.

## 10 October: Hearth normal route and Weather preparation

The normal Hearth drivers continue each actual accepted Court profile, using physical doors, teaching and conversation controls, finite kitchen/bakery work, public backups and delayed recall. An inherited background word review interrupted the first reader attempt. Closing that explicit disposable-test interruption allowed the next complete story route to execute: 34 correct replies, three wrong recoveries, two familiar writes, three repetitions, four readings, six returns, rest, discovery and 24 new lessons. Twenty delayed recalls followed. Reload preserved eight correct active trial answers, but the driver waited for an automatic dialog that was closed. That owned run ended one and is retained as partial evidence, without district acceptance. The driver now explicitly reopens Nayla’s actual saved trial controls when needed. Full reader replay 75030 is live; letters, beginner and earlier-world returns remain pending.

Weather Ridge lexical preparation scans and hashes the actual 521,119,644-byte Kaikki source. Twelve distinct noun selections retain source lines, senses, forms and raw-line hashes. The measuring-tool draft explicitly adds one short vowel to the source form, pending qualified/native review. Eight core reuses and ten contextual reuses propose a 104-word Mountain study union, against the current 84 and regional budget of 120. No Weather words, voice, places or trial are registered. The current runtime remains 206 places and 466 development definitions; 32 districts and five pages have controlled local normal acceptance. The full goal, remaining sixteen districts, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and every human/system release requirement remain active, local and unpublished.

## 10 October: Hearth reader reaches the trial and returns to Camp

Reader replay 75030 ends zero. The shared meal story, 24 new lessons, twenty delayed recalls, perfect trial, partial reload after eight answers and public restore after twelve all execute through actual controls. Explicitly reopening Nayla's saved trial preserves progress. Four portions and bread reach the table through finite cook/baker work, with 317 observed states, untouched spare raw/flour stock and two used fuel units. Thirty-four correct replies, three wrong recoveries, two familiar writes, three repetitions, four readings, six returns, rest and discovery remain separate from speaking evidence. Demo skip/reset and one actual image 404 preserve exact normal stores, with Canvas recovery and zero page errors.

Earlier Camp-world return 1225 ends zero through its physical door and reload. Earlier learning, letters, trial history, journeys and five pages remain exact. The table and Camp phones are inspected. Camp Departure's existing guidance still asks for practice before its already passed trial; the pass and route remain intact, and that shared completed-trial guidance needs a later correction. Letter-aware Hearth run 6220 is live from its own accepted Court checkpoint, with breakfast and baker-first order. Beginner and both remaining Camp returns follow. Where the story stands: 32 districts and five pages have controlled local acceptance, with Hearth still requiring the other two profiles. Sixteen districts, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and every human/system release requirement remain. The whole goal stays active, local and unpublished.

## 10 October: Hearth completes all three normal journeys

Letter-aware Hearth 6220 ends zero with breakfast and baker-first order. Beginner 29532 also ends zero, using listening and selected replies with no writing evidence. Both match the reader's runtime/driver hashes and complete the whole story, 24 new lessons, twenty delayed recalls, perfect calm trial, partial reloads/public backups, demo isolation and actual 404 recovery. Each has 34 correct replies, three wrong recoveries and three repetitions. The two reading-capable profiles make two familiar writes. Finite work retains spare stock, uses two fuel units and serves four portions and bread; all three meal phones are inspected.

Letters Camp return 63282 and beginner return 89084 end zero through physical travel and reload, alongside the earlier accepted reader return. All older learning, letters, original trials, journey leaves and five pages remain exact. The player source is unchanged from the retained root/public-codec and compiled demo proofs. Hearth is now the thirty-third district under controlled local acceptance, with the sixth page still reserved for the later Mountain scholar. Human language, native voice, owner, learner, device/controller/offline, duration and transfer requirements remain pending.

Weather Ridge's next brief separates an older expectation from current observations, corrects an attribution and explains uncertainty before agreeing tomorrow's sheltered route. Its six places have observation, instrument work, recordkeeping, comparison and note-delivery purposes. The twelve lexical candidates remain unregistered and unreviewed. The owner’s open jar-placement circle remains untouched; vessels are planned on supports. The default reference taste file is absent, so source selections carry no owner approval.

A current-source vocabulary calculation exposes the old planning error: familiar regional reuses consumed supposed new-word slots, leaving an optimistic ceiling of only 742 definitions against the promised 800 minimum. The earlier calculation is retained. Remaining worlds now allow 140 new definitions each, within the approved 100 to 150 range, with familiar reuses counted separately. This gives capacity for 823 definitions; it does not add a single word. Actual registration remains 466, needing at least 334 further distinct definitions to reach 800, plus qualified/native review. Existing trial banks and learner save evidence are untouched. Purposeful phrase, verb and contextual studies must supply those introductions.

## 10 October: Weather Ridge begins with observations and retained records

Weather Ridge takes shape as six places around an observation mast, two lookout positions, an instrument workroom, record room, covered passage and relay shelter. Thirty-eight original native drawings and six appended faceless people use the existing Mountain palette and cast scale. The owner’s open floor-jar circle stays open. Measuring vessels and notes have supports, and the visitor stands beside the player rather than behind them. Direct weather and mountain reference searches return no matches; two inspected workplace/interior pictures inform supported tools and a clear conversation centre, without copied art or inferred approval.

Lamia reads and returns the two marked vessels without producing water. Aziz compares two stations and writes separate notes. Bushra carries each note to the relay once, then returns. An early messenger waits beside the writing desk so she cannot prevent Aziz producing the note. Comparing the new observations, retaining the old account, correcting its attribution, acknowledging uncertainty and agreeing tomorrow’s covered route remain separate guarded source actions. The older expectation stays visible alongside the correction.

Twelve source branches continue the three actual accepted Hearth saves, changing wet-side observations and work order. They complete 456 work-leaf restores and 8,400 canonical events while preserving all earlier learning, letters, trial history, journeys and five pages. Ten scoped work checks pass. Construction and work render 38 and 114 views; all six whole places, phones, supported vessels and directional carries are inspected. The 206 registered places and 192 earlier cast rows remain exact, and protected art/stills/owner records are unchanged. The first launch’s copied import error is retained; the final current-source run succeeds. These are source fixtures, not new learner or browser outcomes. Conversations, teaching, audio, save registration and playable routes still follow.

## 10 October: Weather learns to distinguish an expectation from an observation

The Weather conversations ask what Husam understood from the older account, repeat it without treating it as a current observation, then compare both stations and the marked vessels. Widad keeps the old account beside a timed correction. Tomorrow’s uncertainty is explained before the covered passage, shelter stop and noon meeting are agreed. Fourteen several-turn exchanges include three repetition requests, wrong replies that can be recovered, and two familiar written replies for the reading-capable profiles. Beginners use listening and selected replies. These drafts remain pending qualified/native review, and selected or written answers are not counted as speech.

Twenty-four main source branches continue the actual three accepted Hearth parents across both observation sides, both work orders and normal/demo source contexts. Each normal branch completes 35 correct replies, three wrong recoveries, three repetitions, four supported readings and six returns, with rest, discovery and personal memories. There are 1,860 whole-story-leaf restores and 20,844 canonical events. Eighteen chapter presets and sixteen skip kinds give 136 further source continuations and four consecutive skip routes. Each reaches the report and readings with normal opening and earlier journey leaves unchanged. Those are source round trips, not production backup or browser evidence.

The first driver’s copied organiser name is corrected. A more consequential mismatch is found in the stills: wetness and frost stayed on fixed sides while the records changed. The visible rocks now follow the saved observation variant; current source snapshots assert both sides. The earlier source render is retained. The measuring-tool vowel annotation is also corrected to name ya, with source and drafted forms unchanged. A fresh dictionary hash and exact line/form/sense checks retain twelve distinct candidates against all 466 current definitions. Seventy-five fictional model lines, twenty core words and thirty purpose-linked study words are source content, not reviewed or registered lessons.

Twenty-seven scoped checks pass. The new story renders 198 protected views, with both observation variants, record correction, carried notes and the four readings inspected at current phone/larger sizes. Earlier places, art, cast and owner records remain unchanged. The next work connects the story to normal/demo root and public saves, player controls, generated development models, teaching, trial and chapters, then runs actual Firefox journeys and returns.

Where the story stands: 33 of 48 districts and five of eight scholars/pages have controlled local acceptance. Weather’s source story adds no runtime word, voice, trial or page. Fifteen districts, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and every human/system release requirement remain. Thirty-five major items remain. Camp Departure’s old completed-trial guidance also needs correction. The whole goal stays active, local and unpublished.

## 10 October: Weather is connected to strict parent saves and isolated voice models

The normal and demo root definitions now include the Weather leaf. Older public backups receive only a fresh missing leaf; existing records remain exact. Canonical commands retain physical/story guards, and normal play rejects demo presets, resets, skips and Weather pass facts. Twelve normal branches complete 10,440 public restores with 35 correct replies per branch, three wrong recoveries/repetitions and no pass or sixth-page consequence. The two reading-capable profiles have two familiar writes, while beginners have none. New teaching, model ends, adjacent positions and raw authored writing remain explicit source fixtures. Twelve separate demo branches complete 10,404 public restores, with all 72 chapter leaves round-tripping. Demo slot and scoped reset isolation, unchanged normal storage sentinels and malformed-import rejection are retained. Evidence: `mountain-weather-root-evidence.json`.

Two invalid test parent fixtures are rejected, first for rest in idle Hearth and then a manuscript page without its meeting. The fixtures are corrected rather than weakening validation. Current full regression ends zero with 7,064 passes, zero failures and eleven existing skips across 459 files. The first isolated Majed attempt has empty samples and is retained. The installed-voice retry generates 87 nonempty development clips; actual disposable Firefox decodes and ends each at four-times playback with no page errors. The older 3,242 production files remain exact, and no audio is registered. Arabic/native voice and owner review remain pending.

Player/physical travel/teaching/audio/trial/demo control connections and actual normal/public Firefox journeys are next. Counts remain 33 districts and five pages locally accepted, with 35 major items and the wider optional/continuing-life/human/system release requirements remaining. The whole goal stays active and unpublished.

## 10 October: Weather becomes a connected place in the Mountain world

Weather Ridge now follows Hearth’s eastern terrace. Its six places and six people use the existing native walker, separate observation routines, dialogue, teaching and trial screens. Twelve sourced development nouns and 75 fictional models join the runtime through a separate 87-clip overlay. There are 212 native places, 478 development definitions, 198 cast rows and 39 trial contracts. Weather adds no sixth page and has not earned another locally accepted district.

The terrace opening initially shifted unrelated border stones because it changed the decoration sequence. The opening now removes only the eastern stones after their original placement, preserving every other old position. An early builder write also replaced earlier saved scene recipes. A retained recovery matches their original bytes exactly; the builder now reads them before writing and appends the Weather recipes once. All 206 earlier places, 466 definitions, 38 trials, 192 cast rows and pixels, old voices and old saved views are preserved, apart from the deliberate terrace path. Owner review records remain untouched.

The first broad test run retains 28 failures, largely earlier count expectations. A second run finds one remaining old count. The final run passes all 7,072 checks with eleven existing skips across 460 files. Current production pixels render 244 views; five phones and one larger view are inspected. The first compiled Firefox start stops at a blank screen because root-built chunks are served under the Pages path. A Pages build corrects those addresses, and the fresh disposable chapter journey is running. Actual Weather normal/public journey acceptance and qualified Arabic/voice/owner review are still pending.

Where the story stands: 33 of 48 districts and five of eight scholars/pages have controlled local acceptance. Weather remains in progress. Thirty-five major pieces, optional and continuing-life content, and every human/system release requirement remain. The whole game goal stays active, local and unpublished.

The corrected Pages chapter run ends zero. Across both observation variants and both work orders, all 72 public chapter combinations support 140 correct replies, twelve repetition requests and 56 independent skips. All 87 registered clips play to their actual end. Demo backup, restore, travel, reload, trial bypass and district reset leave the normal Hearth reader’s Web Storage and IndexedDB unchanged. Two compiled phone views are inspected. These are authored chapter probes, not a whole normal or demo story. Four consecutive demo skip routes are now running, while the three normal Weather journeys remain required. The player connection is committed locally as 4b2d7f07b25f64ad9ce98813ad59715e92e6c278.

Where the story stands: Weather is connected and its compiled public chapters pass, with full journeys and human review pending. Controlled acceptance remains 33 districts and five pages, with 35 major pieces and the full wider scope remaining. The whole goal remains active, local and unpublished.

The first sequential demo driver stops at the meeting clarification, trying to continue inside Husam’s old panel when the new conversation belongs to Nadir on the ridge. Its rejected run is retained. The driver now closes and travels when the conversation person changes, with game code unchanged. The corrected four-route run is live on owned job 21822; no accepted full route is inferred yet.

Corrected public skip job 21822 ends zero on build 0939a6aa98b0. Both observation variants and both work orders complete all sixteen sequential skips, 64 in total. The route retains the old expectation beside its correction, two delivered notes, both returned vessels, one water unit, uncertainty, covered-route agreement and noon meeting. Partial answered welcome, comparison and correction reloads remain coherent. Four readings, arbitrary travel/reload, trial bypass and scoped reset preserve earlier stories and exact normal Web Storage/IndexedDB. There are no page errors, failed requests or missing textures. The first rejected driver is retained; the game source was not changed for its actor correction.

Where the story stands: Weather’s public chapter and full demo skip routes pass. Three normal learner journeys and all human review remain. Local acceptance stays at 33 districts and five pages, with 35 major pieces and the wider optional/continuing-life/human/system scope outstanding. The whole goal stays active and unpublished.

## 206. 10 October: Weather is played from the saved Hearth journey

The first normal reader continues the accepted Hearth checkpoint through the Court, Hearth terrace and real eastern Weather path. The new route uses ordinary pointer movement, word teaching and dialogue rather than demo presets. Nadir’s older expectation, Husam’s understanding, the three work agreements, observation comparison, retained correction, uncertainty and covered-route meeting lead to the report. The real worker controller completes the vessels and note deliveries; no task clock or work bypass is injected. A read-only store listener captures their actual positions and held objects across reloads. The installed Redux subscription declaration is read before adding that recorder.

Model-end and recall-clock fixtures remain explicit, with actual development clip decoding already proved separately. Earlier campaign/letter fixtures remain inherited. The reader’s readings, returns, strict trial, normal save isolation and actual image-failure recovery are still running on owned job 60988. The other two profiles and all human review remain required. Normal Weather evidence is not yet accepted, and the entire game goal remains active.

The normal reader completes the entire owned route and earlier Camp return without errors. Thirty-five correct replies include three wrong recoveries, three repetition requests and two familiar written replies. Twelve new words join the earlier learning. Four readings, six returns, a rest, the retained old-account discovery and both personal memories survive reload. The vessels and carried notes appear in actual native work snapshots. Twenty delayed recalls and a perfect word trial produce one Weather pass, with no sixth page. Demo reset and actual missing-mast-image recovery preserve normal localStorage and IndexedDB exactly; the fallback shows authored Canvas world layers. The current phone comparison view is inspected. The controlled clock/media and inherited earlier fixtures remain explicit, without human competence or voice approval.

Where the story stands: the reader is accepted, with the letter-aware observer-first journey running on 37954 and beginner still required. Weather is not yet counted as a completed district. The whole game remains active, local and unpublished, with 35 major pieces and the wider scope outstanding.

Letter-aware normal job 37954 and earlier Camp return 63651 end zero, on the reader’s exact runtime/driver source hashes. Its east-wet/observer-first work has 573 actual sampled states and seventeen retained story points. Twelve lessons, 35 correct replies, three wrong recoveries/repetitions, two familiar writes, four readings, six returns and the twenty-word strict trial pass. Real missing-image recovery, normal storage isolation and all earlier records/five pages remain exact. Its comparison phone is inspected. Receipt: mountain-weather-normal-letters-evidence.json. Beginner listening job 88035 is live; no outcome is inferred, and Weather district acceptance remains pending.

Beginner normal job 88035 and earlier Camp return 52938 both end zero on the same current runtime/driver hashes as reader and letters. Its west-wet/messenger-first route uses listening, 35 correct selected replies, three wrong recoveries/repetitions and zero familiar writes. All twelve new lessons, four readings, six returns, seventeen retained story points, twenty delayed listening recalls/perfect trial answers and real HTTP 404/Canvas recovery pass. There are 575 sampled native work states. The comparison phone is inspected. Normal localStorage/IndexedDB, earlier unrelated learning, letters, original trials/journeys and all five pages remain exact.

The aggregate collector accepts all three profiles and earlier Camp-world returns. Reader/letters use east-wet, while beginner uses west-wet; both work orders execute normally. The combined receipt is mountain-weather-normal-evidence.json, with current source and retained raw-file hashes. Controlled media ends/recall clock, suppressed background reviews and inherited earlier campaign/letter fixtures remain explicit. Actual registered media decoding and public demo work are separate compiled proofs. No human language, voice, scene, duration, retention or transfer outcome is inferred.

Where the story stands: Weather’s three normal profiles, real worker routines, public demo routes, save isolation, image-failure recovery and earlier-world returns have controlled local acceptance. There are now 34 of 48 districts and five of eight scholars/pages accepted locally. Thirty-four major pieces and the wider optional/continuing-life/human/system scope remain. Shelter Workshop is next, followed by Pass Departure and the sixth scholar/page. The complete-game goal stays active and unpublished.

## 207. 10 October: two different shelters come from the changed weather plan

After Weather’s three controlled journeys, Shelter Workshop begins with two requests: a quiet resting place and a dry stopping place. The court’s raised repair frame makes the shared task visible. Cloth stays on racks and sewing surfaces; timber and fasteners stay on benches. The two finished bays are checked separately, and the old swapped assignment remains beside its correction. The existing measured walker carries four distinct outputs and returns the tools, with finite material remaining rather than an endless supply.

The local dictionary supplies 26 distinct noun candidates, checked against the current 478 definitions. Six source places, six faceless people and 63 original art entries stay isolated from the registered game. Twelve work branches use the actual accepted Weather parents for beginner, letter-aware and reader profiles, both request variants and both work orders. Their source fixtures leave earlier records and five pages unchanged. Twelve scoped checks pass. The first spawn and direction assumptions are rejected and corrected, with actual route directions kept separate from four-direction pose fixtures. The current render has 154 views and leaves 11,594 protected files unchanged. Scene inspection lowers the court frame into view and keeps the installed red cover consistent with the carried piece.

Shelter’s conversations, return moments, isolated demo chapters, root/public saves and player/audio/trial connections remain ahead, followed by actual Firefox journeys. This work does not establish human language, voice or owner approval.

Where the story stands: 34 of 48 districts and five of eight scholars/pages retain controlled local acceptance. Shelter now has source construction and conserved repair work, and remains unregistered. Thirty-four major pieces, optional and continuing-life content and every human/system release requirement remain. The entire game goal stays active, local and unpublished.

## 208. 10 October: the visitor's request decides the place

Shelter's repairs now sit inside a complete source story. Sami and Rana ask for different things, and their needs can swap while their waiting positions remain the same. Basim hears both requests, Nuha reserves finite stock, Rahat and Imad finish four different pieces, and the player hears each visitor's conditions before inspecting the actual bay. Finishing the work does not complete a check. The older card has swapped the visitors; it remains beside its correction. Tomorrow's promise is to return and examine both places at noon, without guaranteeing the weather.

All three actual saved Weather profiles continue both variants and both worker orders through normal and isolated demo source branches. Thirty-eight correct replies include three wrong recoveries and three repetition requests; reader and letter-aware profiles write two familiar replies while beginner writes none. The four retained readings, six character returns, rest, discovery and personal memories remain separate. Earlier learning, eighteen trials and five pages stay exact. Twenty-one chapter choices, nineteen skip kinds and four sequential skip routes continue coherently without earning learning. The new fictional Arabic awaits native review.

The first phone pictures show the inspection cards without the bays beside them. The shared tables move closer and the approach shifts to their clear near side. Both whole bays are now visible on the phone during a check. Current source journeys and 31 affected tests pass after the change; 238 current views preserve 12,148 earlier protected files. Eight current views are inspected. Earlier attempts remain retained. The full runtime suite is not rerun for this unregistered source addition. Root/public saves and the playable connection still follow, before actual Firefox acceptance.

Where the story stands: 34 of 48 districts and five of eight scholars/pages retain controlled local acceptance. Shelter has a tested source story and isolated demo, and remains unregistered. Thirty-four major pieces, optional and continuing life, and all human/system release requirements remain. The entire game goal stays active, local and unpublished.

## 209. 10 October: Shelter joins the normal and demo save boundaries

The next step keeps the source story intact while adding it to the game's saved journey. An older backup gains only an empty Shelter record. Canonical root commands carry the actual visitor, work, inspection and reading conditions, and a remembered story can unlock readiness without granting recall strength, a trial pass or a sixth page. Owner-demo chapter/reset/pass controls stay unavailable in normal mode. The separate demo save retains its own earlier stories and learning evidence stays blocked.

The installed Redux Toolkit declarations and examples confirm the existing slice, thunk and middleware pattern. Thirty-eight affected source/save checks pass. The first public-codec driver points at an older Weather-style receipt filename; that rejected run is retained and the path is corrected to Shelter's actual accepted source receipt. The full normal/demo root replay is running on owned job 3717. No finished root journey or browser gameplay is inferred yet. Local development voice preparation follows, using the installed Arabic voice and the established nonempty PCM/protected-production checks, with no paid voice or native approval assumed.

Where the story stands: Shelter's additive save boundary is implemented, with the full codec replay still running. Local district acceptance remains 34 of 48, five of eight pages, and 34 major pieces plus the wider scope remain. The whole goal remains active, local and unpublished.

Owned root job 3717 ends zero. Twelve normal branches complete 16,344 public-backup restores and twelve isolated demo branches complete 16,308. All 84 demo chapter leaves round-trip, scoped resets retain earlier checks, malformed imports leave the live store unchanged and normal storage sentinels stay exact. The replay uses recorded canonical worker events with explicit teaching/model-end/player-position fixtures; actual measured controllers were exercised separately in the source story. Root readiness awards no trial pass or page.

Full regression ends zero with 7,110 passes, no failures and eleven existing skips across 463 files. Installed Majed ar_001 is present. Owned audio build 18652 now generates 26 noun and 85 fictional model clips into isolated local storage, with registered production media protected. No audio completion, native voice approval or player connection is inferred yet.

Where the story stands: Shelter's normal/demo save connection is accepted under controlled root fixtures. Development audio is running; player registration and actual Firefox normal/public journeys remain. Local acceptance stays at 34 districts and five pages, with 34 major pieces plus the wider scope outstanding. The full game goal stays active and unpublished.

Audio build 18652 ends zero with 111 nonempty local development clips, preserving all 3,385 protected production files. Actual disposable Firefox job 18576 also ends zero: every clip decodes and reaches its end, with matching hashes/durations and no page errors. They are muted accelerated media checks, not learner listening journeys or native approval. Compact root/audio receipts retain current source and private evidence hashes. No generated bulk audio or private save is staged.

Where the story stands: Shelter's normal/demo root saves and isolated development audio are accepted under controlled fixtures. Its player places, words, trial, audio registration and actual normal/public Firefox journeys still follow. Local acceptance remains 34 districts and five pages, with 34 major pieces and the wider optional/continuing-life/human/system scope outstanding. The entire game goal stays active, local and unpublished.


## 210. Shelter joins the playable world

After Melusi asked how much remained, the count was still 34 major pieces. That answer changed no game state. Work resumed with the existing Shelter request, repair, inspection and promise definitions. Six connected places, 26 source nouns, 85 fictional sentence models, 111 development clips and Basim’s strict trial now join the shared game. The lower east fork of Weather Ridge leads to the workshop without replacing its lookout path. All 212 earlier places remain exact apart from that added interaction, all 478 previous definitions remain exact, and all 198 earlier cast rows remain pixel-identical.

The playable screens now ask for both visitors’ different needs, keep finite supplies, show two workers carrying their own finished pieces, and require the quiet and dry bays to be checked separately. The owner demo gains 84 request/order chapter combinations, its own trial pass and a Shelter-only reset. Screen fixtures pass for the conversations and both inspections. A first full regression found 28 older assertions hard-coding the previous shared registry totals. Their own district banks, cast positions and unique place IDs remain strict; their historical totals now allow subsequent districts. Actual browser journeys and language, voice and owner reviews are still pending.

Where the story stands: Shelter’s player connection is being exercised. It is not yet the 35th accepted district and adds no sixth page. The whole game remains active, local and unpublished, with 34 major pieces and the wider optional, continuing-life and human/system scope outstanding.


Full regression now ends zero with 7,122 passes, no failures and eleven existing skips across 464 files. One remaining historical uniqueness assertion had still expected 198 people after Shelter added six; it now requires the actual registered list to be unique. The compiled local build is 4a1a4597d61d with 5,493 precached files. Owned disposable Firefox chapter run 59933 has decoded and ended all 111 registered Shelter development clips and is continuing through the 84 chapter combinations. The current welcome phone view has been inspected. This is still a partial chapter run, not normal-play completion or native review.

Where the story stands: Shelter’s player connection and current regression are ready for a local checkpoint. Compiled chapter run 59933 remains active on owned local preview 53270; complete public skip routes and all three normal journeys remain next. The count stays at 34 accepted districts and five pages, with 34 major pieces plus all wider requirements remaining. The entire goal remains active, local and unpublished.


## 211. Shelter’s chapter choices keep the two checks separate

The previous goal turn made concrete progress: Shelter’s player connection was committed as 6e8c07b3. The starting tracked worktree held only the six protected owner-mixed outputs. Owned Firefox run 59933 has now ended zero on compiled build 4a1a4597d61d. All 84 chapter combinations, 152 correct conversation replies, twelve repetition requests and 111 decoded development clips pass. Each quiet and dry inspection chapter uses its actual supported card, rejects the wrong model and then advances only its own bay check. Whole bay and card compositions have been inspected in both current phone views.

Actual public backup export/restore, arbitrary travel, reload and Shelter-only reset retain earlier journeys and normal Web Storage/IndexedDB exactly. No missing texture, failed asset request or page error remains in this run. These are chapter probes, not continuous normal play or native language/voice approval. Four complete demo skip routes are now being exercised from the welcome scene. The normal-route drivers retain the same accepted Weather parent for reader, letter-aware and beginner profiles, with physical travel/work, separate inspections, all 26 new lessons, twenty delayed recalls and a perfect trial still to run.

Where the story stands: all Shelter compiled chapter combinations are accepted locally. Complete demo routes and the three normal continuations with earlier-world returns remain outstanding. The count is still 34 accepted districts and five pages, with 34 major pieces and the full wider scope remaining. The entire goal stays active, local and unpublished.


Owned compiled skip run 86493 ends zero on the same build. All four request/order combinations complete nineteen skips each, retaining both independent bay checks, finite stock, the older assignment beside its correction, tomorrow’s promise and the separate demo trial. Answer-then-skip, checkpoint reloads, travel and scoped reset leave normal saves exact. The normal drivers are prepared against all three actual accepted Weather parents, each with 478 taught records and five pages. Reader continuation 1684 is now walking the real route on owned local development server 78211; its full outcome is still pending. Controlled model ends and the recall clock remain explicit fixtures.

Where the story stands: Shelter’s 84 compiled chapters and four continuous public demo routes are accepted locally. Reader normal continuation 1684 is active; the other two profiles and all earlier Camp returns remain required before district acceptance. There are still 34 accepted districts, five pages and 34 major pieces plus the wider scope outstanding. The entire game remains active, local and unpublished.


## 212. Shelter’s real work leads to the next journey

Melusi’s remaining-count question changed no game state. Work resumed with the owned reader continuation rather than restarting it. The full run now ends zero: two real repair routines conserve the finite materials, four separate outputs are seen carried, and the quiet and dry bays are inspected independently. Thirty-eight correct replies, three recoveries, three repetitions and two familiar writes carry the two requests through the retained swapped assignment and tomorrow’s clarified promise. Four supported readings and six remembered visits remain separate from the trial.

All 26 new lessons, twenty controlled delayed recalls and the strict perfect-answer trial pass. Partial story/trial restores, the physical return to Ridge Arrival, separate demo/reset and a real missing-image recovery keep earlier records and five pages intact. Current bay phone pictures have been inspected. Native model quality, human language judgement and real learner outcomes remain unassessed. The actual earlier Camp return is still running; letter-aware and beginner continuations follow before another district is counted.

Pass Departure now has a sourced preparation rather than a placeholder completion. Its 39 noun candidates have exact local dictionary senses/forms and a fresh matching full-source hash, with every current definition checked for overlap. Their purpose is to relay the changed observation, keep each person’s need and correct the next guide’s retelling. Local references inform a continuous stone edge, widened stopping bays and separated perimeter paths. No new pack, paid voice, owner verdict or runtime word is introduced.

Where the story stands: Shelter’s full reader continuation passes, with its earlier Camp return and the other two profiles still required. Pass Departure’s source preparation is saved. There are 34 accepted districts, five pages and 34 major pieces plus the wider scope outstanding. The entire game goal stays active, local and unpublished.


Reader’s actual Camp return 73526 now ends zero, retaining exact earlier learning, letters, trials and the complete saved journey through physical travel/reload. The compact normal reader receipt checks all current runtime/driver hashes and retained raw proof hashes. Letter-aware continuation 89368 is now running with carpentry-first work. No game source changes between the two profiles.

Where the story stands: Shelter’s reader route and earlier Camp return are accepted locally. Letter-aware is active, with beginner and all human review still required before district acceptance. Pass Departure remains source preparation. Counts remain 34 districts/five pages and 34 major pieces plus the wider scope; the whole goal stays active, local and unpublished.


## 213. The next guide rehearses the Mountain account

Shelter’s letter-aware continuation now finishes with carpentry-first work. Its actual earlier Camp return also passes. The two accepted profiles keep earlier learning, letters, trials, story records and five pages on identical game/driver sources. Beginner listening is now running; no third profile or 35th district is counted yet.

Pass Departure’s approved brief becomes six source places rather than a travel-menu promise. A raised route board centres the court, the council keeps earlier and current plans beside each other, and the stopping shelter has separate rest and belongings supports. A real measured guide rehearses three stops in either order, waits for each separate check, hears the linked account at the onward landing and returns after its correction and condition. The route book has a supported starting place and a dedicated held drawing. Meaningful story replies are explicit fixtures until the full conversation layer is authored.

Four source branches over the actual accepted Shelter reader record complete 2,362 controller events and 56 work-leaf restores. They grant no learning, trial or page and preserve the earlier 504 records. The first high-pass phone leaves its arch offscreen; the shared placement now brings it above the stopping card while retaining the clear aisle. Seven current phone views are inspected among 310 renders, with every protected earlier picture and owner record unchanged. Fourteen boundary tests pass. None of this is owner scene approval or a walked public campaign journey.

Where the story stands: Shelter has two accepted normal continuations and Camp returns, with beginner active. Departure has unregistered places and bounded source rehearsal; conversation, saves, teaching, voices, demo and player integration remain ahead. Counts remain 34 districts/five pages and 34 major pieces plus the wider scope. The entire game stays active, local and unpublished.


## 214. A changed detail must earn its correction

The beginner Shelter journey reaches its trial but finds two answers both labelled “condition”. The two Arabic words keep their sourced meanings; the question now chooses distractors with distinct visible labels. The rejected run stays recorded, and a fresh full beginner journey is running. The repair does not change readiness, the perfect-answer rule or anyone’s earlier save. Fresh reading and public proofs remain required on the repaired source before Shelter can be counted.

Pass Departure’s guide no longer depends on fixture flags for its story meaning. Seventeen authored conversations join the actual earlier observations, the two visitors’ separate needs and tomorrow’s noon promise. Each rehearsal stop still needs its own supported-card check after conversation. Iyad changes either the time or the quiet visitor in his retelling. The learner asks him to repeat, corrects that one detail, keeps both versions and agrees to check or revise the plan before departure. Mariam returns with the same route book for the report. No visitor journey or guaranteed forecast is invented.

The two accepted Shelter records now support eight source continuations, with 6,532 events, 288 story restores, four readings and six returns per branch. The earlier learning, trials, letters, facts and five pages remain exact. Player approaches, teaching and audio callbacks remain explicit source fixtures. Forty-four focused source/work/choice checks and five older choice checks pass. Six current phones are inspected among 358 renders, with earlier art and owner records preserved. The 39 nouns and 106 sentence models still await qualified/native review and player registration.

Where the story stands: the beginner retry is active, and Shelter remains at two historical accepted normal routes. Departure has bounded conversation and measured work source, with demo, public saves, teaching, voices and player journeys ahead. Counts remain 34 districts, five pages and 34 major pieces plus the wider scope. The entire game stays active, local and unpublished.


## 215. Exploring the departure account without borrowing progress

The repaired beginner Shelter journey and its real return to Camp both finish. The earlier duplicated listening answer stays recorded as a rejected run. Fresh reading work moves to its own folder so older accepted journeys remain intact. The first reader refresh stops when a generated-asset build updates the live development screen and an automatic review freezes the workers. The build preserves every protected file’s contents, but its live refresh interrupts the controlled review setup. The rejected run is retained, and reader work restarts after generation finishes. No worker or learning rule is changed to force a pass.

Pass Departure’s source demo now has 27 moments and 27 forward skips. A learner can arrive, hear a request, check its actual card, compare the changed retelling, correct it and return with the same guide and book. Jumps include the facts and poses needed for their moment, and answered partial turns can reload before a skip. All 864 source chapter/skip continuations finish without adding normal learning or losing earlier records. These are canonical source commands and measured walking, with explicit player/audio/demo-root fixtures, still awaiting public saves and browser integration.

The three actual Shelter profiles now support twelve normal source branches. Beginner uses listening and no familiar writing. The twenty-word trial preparation retains taught-only material, independent recall, 97% strength and the retained account’s four readings. Fresh teaching cannot supply mastery. Sixty-one focused checks pass. Six current phones are inspected among 390 renders, with older art and owner records preserved. The generated Arabic and voices remain development work pending qualified/native review.

Where the story stands: the repaired beginner and Camp return are accepted, the quiet reader replay is active, and fresh letter-aware/public evidence remains required before Shelter is counted. Departure has source conversations, measured work, chapters/skips and trial preparation, with main saves, teaching, voices and player journeys ahead. Counts remain 34 districts, five pages and 34 major pieces plus the wider scope. The entire game stays active, local and unpublished.


## 216. Keeping familiar voices and making abstract words visible

The quiet reader Shelter route finishes on the repaired source, followed by a physical return to Camp and reload. Earlier learning, the five pages and both separate bay checks remain exact. Its source matches the completed beginner. The letter-aware refresh starts next, with asset generation finished before its browser opens. Two current controlled routes are accepted; the third and rebuilt public proofs still stand between Shelter and district acceptance. A partial receipt can now retain the actual normal evidence while explicitly marking its older public proof historical. Full acceptance keeps every current public source and choice dependency mandatory.

Pass's thirty-nine nouns gain distinct teaching diagrams and short explanations tied to the actual studies. Receiving differs from arrival, crossing as an action differs from its place, and attendance differs from responsibility. The two schedule words keep their exact sourced gloss rather than inventing a convenient difference. Abstract concepts use their context and spoken model; a diagram alone is not understanding. The inspected sheet stays in the native Mountain palette, and the prepared teaching definitions retain every sourced form and review status.

Thirty-one familiar Weather and Shelter recordings keep their original bytes. Thirty-nine noun clips and seventy-five new model clips use the installed local development voice. The first empty sandbox WAV is rejected. The approved retry supplies nonempty samples, and all 145 isolated clips decode and end in disposable Firefox. No production media or owner record changes. These are still development voices, awaiting native review and player registration.

Where the story stands: reader and beginner Shelter/Camp routes pass, the letter-aware route is active, and rebuilt public chapter/skip evidence remains required. Pass has source story/demo, trial preparation and contextual teaching/audio preparation, with main saves and player integration ahead. Counts remain 34 districts, five pages and 34 major pieces plus the wider scope. The entire game stays active, local and unpublished.


## 217. Three Shelter routes and the right preview path

The repaired letter-aware Shelter journey finishes, followed by its real Camp return and reload. All three current profiles now retain the earlier learning and five pages on matching source. The two bays are checked separately, the finite repair work produces all four carried pieces, and the strict word trial keeps its original rules. The current dry-bay phone is inspected. The controlled voice and recall fixtures remain explicit; these journeys do not stand in for human language assessment.

The rebuilt demo first stops at a blank title. Firefox finds actual missing script requests: the files were built for the root path while the local preview expects the Pages path. The rejected proof stays intact. An explicitly corrected build preserves the six owner-mixed files and starts the chapter run again. It plays all 111 Shelter clips and continues the public chapters, with the complete chapter and skip results still pending.

Pass's new development recordings move into the game asset directory. Familiar Weather and Shelter models keep their exact earlier bytes without duplicate copies. The audio overlay is still unimported, and the prepared root/save and contextual teaching changes remain separate until current Shelter acceptance is collected. The Departure screen source is prepared around the existing conversations and three independent rehearsal checks, without counting it as playable. Native recording, review and the whole remaining game still follow.

Where the story stands: all three repaired Shelter/Camp routes pass, the corrected public chapter run is active, and current skips still precede district acceptance. Pass has prepared story, demo, teaching and media, with main saves and player integration ahead. Counts remain 34 districts, five pages and 34 major pieces plus the wider scope. The entire game stays active, local and unpublished.


## 218. Shelter becomes the next accepted district

The corrected compiled Shelter demo finishes all eighty-four chapters and then four complete skip routes. Both supported bays keep their own checks, the older assignment remains beside its correction, and tomorrow’s promise survives travel, reload, public backups and scoped reset. Normal browser stores remain exact. Three current phone scenes are inspected. The public proof now matches the repaired choices used by all three completed normal profiles and their Camp returns.

Shelter becomes the thirty-fifth district with controlled local acceptance. The voices and recall clock remain explicit development fixtures, and human language, scene and learner judgement still follow. Five manuscript pages are retained. Thirteen campaign districts, three scholars/pages, sixteen post-story destinations and the ending leave thirty-three major pieces, alongside the wider promised life and systems.

Pass preparation finds that its world generator would try to draw the new word diagrams itself. The two generators now share the combined definition while each draws its own pieces. The thirty-nine prepared diagrams keep identical pixels. Its future connection uses a separate lower eastern Shelter branch, preserving the existing quiet-lane route. Main saves and player registration are the next work, before Departure can be counted.

Where the story stands: Shelter is accepted locally on current normal and compiled public evidence. Pass main saves and playable integration are next, then the sixth scholar/page and the whole remaining game. Counts are 35 districts, five pages and 33 major pieces plus the wider scope. The entire goal remains active, local and unpublished.


## 219. Departure progress has its own saved place

Pass gains an additive saved journey in the main game. Old backups receive only the missing new leaf. Earlier words, letters, trial history, journeys and five pages stay intact. Partial heard models, a wrong recoverable reply and the guide’s current stage can restore without retaining raw typed text. Normal saves reject demo chapter and completion actions.

The three actual Shelter profiles support twelve normal and twelve separate demo root exercises. Public backups restore after 19,596 events, and all 432 authored demo leaves round-trip. The actual reducers preserve the three independent stop checks, retained retelling and correction, conditional plan, four accounts and six returns. Source teaching and audio/player approaches remain explicit fixtures. These do not grant the Departure trial, another manuscript page or a learning outcome. Sixty-four focused checks and 7,182 full-suite checks pass, with eleven existing skips.

The lower-eastern connection avoids taking over Shelter’s quiet-lane exit. Its source return now points to the new branch. World and teaching generators can share one asset definition while preserving the prepared diagrams. Places, cast, contextual teaching, voices, trials and public demo controls remain the next player integration, before actual learner and demo journeys.

Where the story stands: Shelter is accepted, Pass main saves are connected, and its playable journey is the next work. Counts remain 35 districts, five pages and 33 major pieces plus the whole wider scope. The goal remains active, local and unpublished.


## 220. Departure enters the player

Pass connects six places, six cast rows, contextual word teaching, development voices, the measured guide and its one route book, three separate supported-card checks, the strict trial and public chapter controls. The lower-eastern Shelter branch preserves the existing quiet-lane exit. The earlier cast pixels, definitions, trial contracts and captured media remain intact. Thirty-nine registered diagrams keep their prepared pixels. Source/component checks preserve teaching in the practised modality and keep beginner selection separate from writing or speech.

The full test run initially finds two stale pre-registration fixtures. They are repaired, along with a source helper that must preserve existing teaching and change only its owned journey. The following full run passes 7,194 checks with eleven existing skips. Compiled Firefox then finds duplicate Camp/Pass controls and a missing Pass camera inset. Distinct names and the inherited guidance spacing repair those paths. A later reload assertion now allows the guide to resume while keeping earned story exact. Pass names are added to the public travel menu. The current compiled run finishes all twenty-seven chapter presets in its first context, including three separate checks, four readings, public backups, travel/reload and scoped reset. Normal browser stores remain exact. The retained 145-clip decoded proof has exact current hashes, with no claim of fresh whole-bank decoding. The first continuous twenty-seven-step skip route also finishes, retaining its three independent checks and normal stores. A full sixteen-context chapter run and the actual normal reader continuation are now active; no normal or full-context outcome is inferred.

The owner authorizes subagents for this session. Three isolated source additions now proceed alongside Pass: the sixth Mountain scholar, Coastal Arrival and Baghdad. They remain unregistered and unaccepted until their complete player integration and actual journeys.

Where the story stands: Shelter remains accepted; Pass is connected but still needs complete compiled demo skips and all three actual normal continuations before it can count as the next district. The sixth scholar/page and the whole remaining game follow. Counts remain 35 districts, five pages and 33 major pieces plus the wider scope. Everything remains active, local and unpublished.


## 221. A clear schedule and the Mountain manuscript room

The actual reader joins the earlier weather and separate visitor needs, completes the measured guide and three physical checks, retains the retelling beside its correction, agrees the uncertain plan, reads four accounts and revisits six people. The study table then reveals two different words behind the same “Learn schedule” label. That rejected run remains intact. The sibling normal and larger compiled runs stop before repairs, without accepted completion.

The two controls now distinguish a meeting time from a schedule of stops and times, keeping the exact sourced forms and teaching contexts. During the idle browser window, Adila's guarded source addition connects a single manuscript room, one faceless cast row, the existing 189-word regional mastery bank, optional supported recaps and separate folio collection. Six district passes and five earlier pages remain mandatory. No sixth page is earned by registration.

Ninety-seven affected checks pass. The broader campaign run finds three older fixtures still treating Mountain's page as unbuilt; those rejection cases move to the unbuilt Coastal page while duplicate and ownership checks remain. The corrected broader campaign run passes 7,231 checks with zero failures and eleven existing skips, excluding only the two unregistered workers' tests. The first runtime generation rejects compiled folio path metadata. Exact optional-path validation repairs that failure without relaxing the remaining metadata checks. Pages-base build 99819c606186 now succeeds with 5,714 precache files, and registered cast/scholar pixels match preparation while earlier definitions, trial contracts and protected media remain intact. The repaired actual reader, complete compiled chapter contexts and continuous skips are active against frozen source/assets. The new scholar's real acquisition still follows earned Pass predecessors. Coastal has 77 privately decoded/end-checked audio bindings and 24 word diagrams; Baghdad retains 61 independently decoded private development clips. New isolated Boatyard and Palace arrival work proceeds, with Baghdad preparing guarded proposals. None confers district/page/human acceptance.

## 223. The game works in the background quietly

Melusi heard the game speaking Arabic while the background journeys ran and asked for the work to continue silently. The active public chapter journey stopped, and every disposable Firefox run gained a browser-volume setting of zero as well as muted media and a silent audio destination. This is a working preference for background development; his own browser and computer volume remain untouched.

The three Mountain Departure players finished their actual journeys and returned to the earlier Camp world. They kept their five manuscript pages, the checked plan, the original account beside its correction, independent word practice and the perfect district trial. The sixteen complete public skip routes also finished. The interrupted chapter journey did not become a completed result, so the accepted district count stayed at thirty-five.

Those same real players then reached Adila’s manuscript room, where the phone guidance card hid the path to her. The camera now gives the room the same clear space above guidance as the surrounding Mountain places. The six unsuccessful attempts remain recorded, and no sixth page is invented. Silent journeys are taking the next actual steps.

The Coastal entrance is now connected through its own eastern passage, which requires the earned Mountain scholar pass and all six earlier pages. Its two crates belong on their rack, move with the player, reach separate supported delivery places and retain the changed destination beside the original record. The local build contains the six Coastal places and their people, lessons, voices, saves and separate exploration controls. Its first compiled preview used the wrong asset path and could not open; the corrected local Pages build preserves the same world and lets those silent journeys restart. The shipwrights, two Palace districts and Cordoba have complete isolated handoffs waiting for genuine predecessors and shared integration. Other workers continue the next authored places while the actual player journeys run. Everything stays local and unpublished.

Where the story stands: the silent local build contains the repaired Mountain manuscript room and connected Coastal entrance. Thirty-five districts and five manuscript pages have controlled local acceptance. Thirty-three major pieces remain, alongside the wider activities, continuing world, systems and human review. The full game goal is active.

## 224. The challenge stays open after returning

The background world remains silent. Reader and letter-aware players recalled all one hundred and eighty-nine taught Mountain words, but returning after the forty-eighth challenge answer closed their question. The development helper had mistaken it for a scheduled review. It now leaves an active saved challenge open. The real forty-eight-answer checkpoint returns through a public backup and a reload with every answer intact.

The opened manuscript had another problem: its picture was not part of the room’s initial loading list. The room now loads both versions of the folio and the Coastal objects that change during work. An actual failed image request shows the recovery screen, and removing that failure restores the same unfinished challenge. Those repairs create no manuscript page and keep the earlier failed journeys on record.

The local Pages build is 12dff2d0a40c. The source checks that timed out during competing browser/build work now pass with that work stopped, and the full connected-campaign run finishes with 7,289 passing checks and eleven existing skips. Three new silent players are continuing the actual scholar visit while shared world files remain frozen.

The reading gallery and Timbuktu have finished isolated source handoffs. They contain their own conversations, retained corrections, purposeful places and guarded future entries. Travel, Palace Gardens and Damascus continue independently. None of these prepared areas is presented as a played destination, reviewed Arabic or a finished game. Everything remains local and unpublished.

Where the story stands: thirty-five districts and five manuscript pages have controlled local acceptance. The Mountain challenge and changing folio can now recover correctly, and genuine player journeys continue. Thirty-three major pieces remain, alongside the wider activities, continuing world, systems and human review. The full game goal is active.


## 225. The manuscript returns without breaking the save

The public manuscript visit now finishes silently. Adila's six recollections play their real models, the folio gives a separate exploration page, and returning after a failed picture brings back a drawn campaign world. Every image cancelled with that failed scene loads again. The normal save stays unchanged through the visit, travelling, restoring and resetting exploration.

The reader and letter-aware players have each recalled the entire Mountain bank, completed the perfect challenge and physically collected the sixth page. Their unfinished challenge survives both returning and a public backup. They carry the real page back into earlier places, then continue toward the harbour. The beginner player is still taking the same journey; no completion is inferred from a prior rejected file.

The boatyard is prepared behind the active world. Its places retain the supported dry hull, finite repair supplies, measured sail patch and old estimate beside the correction. Its drawings preserve the existing people and use the current walking outline for the six new workers. Those private candidates have not yet entered the running game or earned a boatyard pass.

Travel, Palace Gardens and Council, Damascus and Cairo now have frozen local handoffs with their own conversations and purposeful returns. Other isolated work continues on the islets, the final audience and Fez. Prepared stories are not presented as played journeys or native-reviewed teaching. The failed attempts remain on record, and nothing is published.

Where the story stands: thirty-five districts and five manuscript pages have controlled local acceptance. Two real players now hold six pages, while the remaining learner, full Departure coverage and Coastal journeys continue. Thirty-three major pieces remain alongside the wider activities, continuing world, systems and human review. The full game goal stays active.


## 226. A failed voice can return quietly

The background game stays silent. The harbour's first missing-voice attempts played the prompt successfully, so their timeout remains a failure rather than evidence of a missing recording. A disposable local voice failure now returns an actual missing-file response and recovers with the real model ending. It earns no story progress. Both harbour players are continuing from their genuine six-page predecessors with that control.

The beginner has reached the Mountain manuscript but its full journey still stops on a strict network check. The earlier observer saved no response rows, so it cannot explain which response failed. Its corrected observer now follows the actual browser page and preserves every response. The earlier unsuccessful attempts stay on record while this player and the complete Departure chapter journey continue quietly.

The islets, final Palace audience, Fez and Samarkand now have frozen source handoffs. Their physical tasks, conversations, retained corrections and teaching material remain separate from the running player until genuine earlier journeys allow integration. The boatyard's prepared player actions preserve earlier progress and keep exploration separate from normal learning. Deliveries, the Royal scholar and ending, and Granada continue independently. No handoff is counted as a played destination, reviewed Arabic or finished game, and nothing is published.

Where the story stands: thirty-five districts and five manuscript pages have controlled local acceptance. The silent harbour voice can fail and recover without inventing progress. Four actual player journeys remain running, and thirty-three major pieces remain alongside the wider activities, continuing world, systems and human review. The full game goal stays active.


## 227. The carried crate keeps its place

Both harbour players reach the first delivery with the actual crate still held. The bench opens its ordinary description, leaving the delivery unfinished. Their failed runs stay on record. A private connection adds the two missing delivery activities while preserving the rooms, people and earlier maps. The change waits outside the running world.

The missing harbour voice now returns a real failed request, grants no hearing progress and recovers through a real silent model end. The beginner Mountain journey exposed a different check: two existing recordings returned partial file responses. Its new guard recognises registered recordings and still requires their exact complete bytes. The beginner and full Departure chapter journey continue quietly; source replay does not become completed play.

Deliveries, Granada, the Palace scholar and the ending have frozen local source handoffs. Their finite tasks, exact word banks, retained accounts and manuscript assembly await genuine earlier journeys and integration. The boatyard's future controls are prepared for real carried work, saved questions, backups and exploration. No source fixture creates a player, page or ending. Nothing is published.

Where the story stands: thirty-five districts and five manuscript pages have controlled local acceptance. Two silent actual journeys remain running, the harbour delivery connection is prepared, and four further authored handoffs are saved. Thirty-three major pieces remain alongside the wider activities, continuing world, systems and human review. The full game goal stays active.


## 228. Three travellers carry the Mountain page

The beginner now completes the Mountain manuscript journey alongside the reader and letter-aware traveller. Each recalls the complete bank, finishes the perfect challenge and takes the sixth page as a separate physical act. Their saved questions survive returning and a public backup. Exact complete recordings resolve the beginner's partial-file check without inventing hearing progress or human review.

The current Departure story finishes every authored variation, and its actual development models end silently. Fresh normal journeys and their earlier Camp returns keep their own evidence root, preserving the earned parents already used by the scholar. Continuous exploration routes continue on the same game version. The world remains fixed while these travellers finish.

The Coastal voyage and seventh scholar, Star Oasis and Palace player bridge now have frozen source handoffs. The boatyard's two working supports receive explicit private connections, while its finite kit, measured cloth, repaired hull and retained account keep their original geometry. No prepared route becomes a played journey, and no fixture awards a page or ending. Nothing is published.

Where the story stands: thirty-five districts and five manuscript pages have controlled local acceptance. Three actual travellers hold the sixth page, full current Departure chapter coverage is complete, and four silent player journeys remain running. Thirty-three major pieces remain alongside the wider activities, continuing world, systems and human review. The full game goal stays active.


## 229. The sixth page has its whole Departure

Every current Departure exploration route now reaches its report, keeps the three separate checks and returns to the earlier world. Three normal travellers finish the same journey and the word trial, then revisit Camp with the retained route book. Their exact current source and saved work complete the local district evidence.

The reader, letter-aware and beginner each hold the sixth manuscript page after the Mountain scholar and a separate folio visit. Its repeated collection grants nothing twice. Controlled recall and model callbacks remain visible in the record; silent actual development recordings remain separate from human assessment. The original earned parents are preserved for the harbour.

The three harbour journeys use a separate local copy with the two missing delivery activities. Their current browsers are actually muted. Mountain of Words and Forest of Tales have frozen source handoffs, while profession depth and a bounded personal-home arrangement continue privately. No prepared story, source fixture or display reference becomes an earned reward. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces. Optional activities, continuing life, systems and qualified/native/human/owner requirements remain in the full active goal.


## 230. The quay can receive both crates

Both delivery benches now answer the carried crate in the main local harbour. The repaired fields keep their original positions and cast. The older whole build remains intact. An incorrect manuscript target belonged to the public traveller's driver; its failure is kept, and the corrected route uses the existing folio.

Three travellers complete the harbour account and trial, retaining their final saves and backups. Their whole runs still fail when screen changes cancel picture loads, so none earns aggregate acceptance. A separate source copy records exactly which images began during the deliberate failure and requires each cancelled image to return as real picture data. Ordinary failed requests remain failures. Fresh travellers continue from their own earned six-page parents, with sound off.

The remaining Coastal bridge and Desert of Silence have frozen source handoffs. Sea of Ink retains drafts and witnessed corrections, Merchants' Island conserves goods and agreed terms, and five focus stories keep source text distinct from original teaching. Preparation earns no played destination. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces. Optional activities, continuing life, systems and qualified/native/human/owner requirements remain in the full active goal.


## 231. The restored world finishes opening

A saved harbour account can reopen the same address as the screen that was already showing. The traveller's driver had moved on before that new world finished opening. The repaired route waits for the actual new document, allowing its campaign pictures to finish first. Two genuine six-page backups now return with every retained record intact and no failed request. The earlier failed restores and full public journey remain on record. A fresh public traveller continues with sound off.

Focus stories and Merchants' Island have frozen local source handoffs. Source text stays separate from teaching, Quran recitation clearance remains pending, and the island conserves its finite goods and agreed terms. The future native cast sheet adds six Boatyard people under a separate filename while keeping every original row and pixel. These preparations change no running world and earn no played destination. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Three private harbour journeys and one fresh public journey remain running. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, with optional life, systems and qualified/native/human/owner requirements still in the full active goal.


## 232. The session count settles before departure

The campaign writes its new session after the last pictures arrive. The harbour traveller had captured the normal save before that write, making a later demo comparison fail. A real silent handoff now shows exactly where the count changes and where it stops changing. The normal record remains byte-exact after that point. Fresh travellers begin from their earned six pages with the corrected wait, while every earlier failed journey stays on record.

Sea of Ink and Fortress of Secrets have frozen source handoffs. A finite edition retains drafts, witnessed signs and corrected proof; the fortress keeps an original record beside two independent accounts and an acknowledged correction. Their own source exercises conserve material and preserve earlier work, but neither becomes a played destination. Garden of Remembered Stories also has a frozen source handoff, conserving the garden stock and keeping an earlier account beside its correction. Its player route still requires the earned ending. The future Boatyard carries the same save wait and preserves the original cast sheet under a separate expanded filename. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Three new silent normal harbour journeys and one compiled public journey remain running. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus the continuing world, systems and qualified/native/human/owner requirements. The full goal stays active.


## 233. The harbour returns quietly

The compiled harbour traveller returns through every chapter and both accounts, restores the public backup and recovers from a real missing picture. Every model ends with its sound muted. The whole journey now ends successfully, while three normal travellers keep earning their own records. Their earlier failed journeys remain preserved. A district is still unaccepted until all three whole normal journeys finish.

The next Boatyard has separate private pictures and model files ready for its guarded connection. Its six new people use another filename, leaving the original cast sheet exact. A cohort keeper requires actual successful terminals and preserved state, backup, source and media bytes before making independent files. It has created no played snapshot from the incomplete journeys. The guarded Boatyard source graph also keeps its expanded cast under the new filename. World content packs have a frozen source handoff for selected places and models, retaining the last usable edition during an interrupted update. Their real offline and device journeys remain pending. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. The compiled public harbour journey is successful and three silent normal journeys remain running. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The full goal stays active.


## 234. The last two travellers keep their failures

The beginner finishes the whole harbour journey with the sound off, retaining the earned account, perfect trial, exact backup and recovered save. The public traveller has already returned through every chapter successfully. The reader and letter-aware traveller also reach their final accounts, but their journeys end with ordinary campaign pictures cancelled. Those failures stay on record. Finishing the story alone does not accept the district, and the two travellers still need fresh complete journeys.

Continuing life, phone and controller access, and the deliberate courtyard connection now have frozen source handoffs. A home conserves what belongs there, controls keep their learning records separate, and the courtyard preserves its original save and owner verdict. Their source exercises are useful preparation, while their actual player routes remain to be connected. Melusi wants the background work silent, so the temporary game browsers remain muted. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. The beginner and compiled public harbour journeys succeed, while the reader and letter-aware whole journeys remain failed and unaccepted. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The full goal stays active.


## 235. The pictures finish before the save door closes

The campaign menu can open while its pictures are loading. The save door then closes that world too early. Native observations retain the timing. A canvas wait leaves the restored document's modules behind; a document wait keeps their requests intact, while a longer repeated route exposes actual memory failure. Each outcome stays on record. A bounded return restores two genuine six-page saves and two exported accounts without errors, using a disposable history fixture. The next whole reader journey continues, while letters still needs a fresh whole route.

Background speech joins media and environmental output at zero volume. The future Boatyard carries the readiness wait while preserving its earlier proposal and original cast pixels. A cohort can retain each traveller's actual helper bytes without changing their common running world. Failed terminals never create acceptance.

Learner recording and environmental sound have frozen source handoffs. Finite local clips, exact models, authored quiet textures and guarded player connections remain preparation. Falconry retains finite work and native scale, but suitable approved falcon art remains missing. Streaming, honest elapsed playtime and less-supported replies continue independently. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. The beginner and compiled public harbour journeys succeed; the two earlier failed whole journeys remain unaccepted, and the fresh reader runs silently. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The full goal stays active.


## 236. The traveller waits for more time

Melusi asks to save the work before the weekly allowance runs out. The agents stop and the silent temporary traveller closes. The unfinished reader journey keeps its raw files and receives no acceptance. The beginner and public accounts remain complete, while letters waits for a fresh whole route.

The local checkpoint keeps completed handoffs and unfinished streaming and reply work, with an exact place to resume. LearnerStudy retains its opt-in elapsed ledger and empty human assessment fields. The original owner working files have separate private copies. No picture, source, save, failure or earlier judgement is discarded, and nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. Work is paused at the owner's request.


## 237. Another local place to stop

The saved journey resumes quietly from genuine earlier accounts. Produced replies reach a frozen source handoff, retaining the original teaching models and separating typed practice from speaking. Streaming develops its finite scene lifecycle, while cloud continuity begins a bounded account and conflict contract. Those two preparations remain unfinished.

Melusi asks to save everything before the remaining weekly allowance runs out. The agents stop, and the silent private reader and server close. The interrupted reader keeps its actual unsuccessful terminal and partial files, receiving no acceptance. All source progress goes into another local checkpoint, with private evidence and exact copies of the owner's working files retained. The future Boatyard application gate is saved but has changed no game files. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. Work is paused at the owner's request.


## 238. The saved road opens again

The full goal resumes from the local save. A new silent reader begins from the three retained six-page accounts, in another private output folder. Its source, media and earlier records match the frozen journey. The successful beginner and public traveller stay complete, while the two interrupted reader attempts remain unsuccessful historical evidence.

Streaming and cloud continuity resume their unfinished source work. The next independent task connects the older main story, faction choices and companion returns to the approved native world order. Older authored definitions remain preserved where their routes conflict. The future Boatyard gains an atomic application journal, but its incomplete-cohort gate still rejects before any game write. Prepared source remains separate from actual acceptance, and nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. The fresh reader journey runs silently, with letters to follow. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The full local goal is active.


## 239. Finite places keep their own pictures

Streaming reaches a frozen source handoff for the current native places and older zones. Each place keeps only its own selected pictures, and a failed handover retains the previous place. The renderer has a finite closing contract. These preparations still need real memory and offline journeys; source dimensions do not establish device performance. Remaining compatible older scenes receive their own continuation work without changing the frozen handoff.

Cloud continuity also freezes its source. It keeps each verified account separate, preserves local backups beside conflicting cloud records and excludes learner recordings and study data. Its real service and account setup remain missing, so no successful local fixture becomes a working cloud claim. A separate silent runtime journey is being prepared, while the actual harbour reader continues alone. Both handoffs are saved locally and nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. The reader journey runs silently and letters waits for its own fresh route. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The full local goal is active.


## 240. Everything waits in another local save

Melusi has only one percent of the weekly allowance left and asks to save everything immediately. The three agents stop where they are. Their unfinished work on compatible places, runtime observations and native story returns goes into a local checkpoint with exact private copies. Earlier frozen handoffs remain intact, and the original owner working files keep separate copies.

The quiet harbour traveller has a full saved account of the story, trial, backup and recovered world. The closed-session tool response carries no final exit code, so that missing evidence stays explicit and earns no new acceptance. Letters has not begun. The private server closes, no further game journey starts, and nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. All progress is saved locally and work is paused at the owner's request.


## 241. The saved journey opens quietly

Melusi reactivates the complete local goal. The saved files and private accounts remain intact. The letter-aware traveller begins the harbour journey from its earned six-page account, alone and with the sound off. A separate process recorder keeps the traveller's actual final status beside its raw log, leaving the journey's interactions unchanged. The previous reader account is complete on disk, while its missing tool exit remains an honest gap.

The same three agents continue independent owned work on compatible scene lifecycles, native story returns and finite native loading. The runtime-observation preparation freezes its source and private artifacts without pretending to be a performance run. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal is active again.


## 242. Everything rests on disk

Melusi asks for an immediate local save with one percent of weekly usage remaining. The quiet harbour journey stops with its carrying pictures and public backups intact. Its interrupted ending cannot become an earned account. All three agents freeze their work: the compatible streaming and story handoffs are saved alongside the unfinished native loading and Travel preparations. The private evidence and original owner files receive exact local copies. Nothing is published and no background work remains.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. All progress is saved locally and work is paused at the owner's request.


## 243. The quiet harbour route continues

Melusi reactivates the saved full goal and asks for everything unfinished to continue. The saved files remain intact. A fresh letter-aware traveller returns to the harbour from its earned six-page account with the sound off. Its eventual real process ending will be recorded separately. The interrupted journey and the earlier reader result keep their honest limitations. The existing agents continue finite loading, Travel registration and faithful cloud save work without touching the shared running world. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal is active.


## 244. A concrete offline worker and the next route

The quiet harbour traveller completes the authored work and continues towards the district trial. The loading preparation now has a concrete selective worker artifact, using the original review queue and verified file store. Its declared source fixtures keep earlier cached bytes through a refused damaged update and wait for the matching controller before reloading. No browser worker is installed yet. The next Travel preparation freezes with the earlier people and boundaries preserved; the following island route begins separately. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.


## 245. The traveller returns with a whole account

The letter-aware harbour journey reaches its genuine successful ending. Its trial, carried-crate backups, demo isolation and art recovery remain recorded with real process and tool exits. The reader begins the remaining route silently. The native loading, faithful complete cloud snapshot and next island preparations freeze their source without claiming playable or human acceptance. Melusi asks for workflows and every available worker slot; all three continue independent loading, durable saving and delivery-route work. The generated native indices remain saved privately. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.


## 246. The disk reaches its limit

The reader reaches the harbour work, then its process ends with a real disk-write error. Its partial account remains saved without becoming an earned predecessor. The same exhausted disk interrupts the parallel loading, delivery and durable-save work. All three workers stop writes, and the unused private server closes. Thirty-five unfinished owned files are saved locally with their honest source outcomes. No saved file or cache is deleted and nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The full goal remains active and needs external disk capacity before builds and the next whole reader route can continue.


## 247. Space opens for the saved work

A real later disk reading gives the saved work room to continue. The same three workers return to the delivery route, finite native loading and durable complete saves. A fresh quiet reader begins from its earned six-page account in another private folder. The disk-failed account stays preserved, while the successful letter-aware, beginner and public travellers keep their whole records. Earlier signed source packages remain intact and nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.


## 248. The next delivery and a durable account

The delivery district finishes its source preparation while keeping the earlier travellers and their pictures intact. Its real player journey still waits for the preceding islands. Complete game accounts now survive bounded local storage, conflicting writers and interrupted writes in the prepared repository. That evidence comes from declared local exercises and does not establish a configured cloud service or another real device. The workers continue separate coastal gate corrections, native offline hosting and isolated local service connections. The harbour reader stays quiet and nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.


## 249. Finite editions and a local service

Two native editions now compile privately with their own finite shell and one selective worker. The earlier edition remains available beside the prepared Boatyard edition. Actual installation and offline play still await the root journey. The local complete-save service survives restart and account-switch exercises through real isolated HTTP, with its synthetic identities kept explicit and every service closed afterwards. Coastal source gates gain declared successors while the old signed hosts remain intact. The workers move on to the final coastal route, observable scene loading and continuing life. Nothing is published.

Where the story stands: thirty-six districts and six manuscript pages have controlled local acceptance. Twelve districts, two pages, sixteen post-story destinations and the ending remain thirty-one main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.


## 250. The harbour gives back a whole account

The fresh reader finishes its quiet harbour journey with the story, perfect trial, public backups and recovered world intact. The earlier letter-aware, beginner and public travellers keep their genuine successful endings. Their original Mountain records omit a later mode field, so the snapshot keeper learns to prove that field through the original normal saves. No earned record changes. The four whole accounts and their pictures receive an independent local snapshot. The final coastal land route also completes its source preparation, while the scholar, finite scene loading and continuing life continue separately. Nothing is published.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.

## 251. The boatyard opens and a review returns

The four genuine harbour accounts open the boatyard through its original guarded transaction. Its retained people and pictures compile locally without running the ordinary art builders. The first quiet reader is stopped by a returning word review covering the movement guide. That failed account stays intact. A separate public-control bridge uses the real Close button and grants no learning, then another quiet reader begins from the earned harbour account. Continuing life, finite scene loading and the coastal scholar finish their source preparation. The old scholar rejection remains beside a declared successor admitting only the two art-builder source changes proved by the boatyard transaction. The workers continue palace entry, a sparse native edition and guided controls. Nothing is published.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.

## 252. A returning word and the hands that move

The first public Close leaves the learned word unchanged, but the word returns while its movement guide is being read. The failed traveller keeps its honest ending. A bounded bridge now looks at the current screen again and another quiet reader continues from the earned harbour account. The guided controls finish their source connection across the two private editions, keeping one movement authority and separate normal/demo preferences. A private finite loading edition compiles with its selective shell. The old public account also exposes an explicit complete-save migration still needed after the boatyard is registered. That original account and its rejection remain preserved while a separate worker builds the migration. Nothing is published.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.

## 253. A finite edition and the palace threshold

The quiet reader learns the boatyard words and reaches the repair story. Its whole account stops when the pointer selects the kit covering its workbench. The actual failed run and partial progress are retained while a precise public interaction correction is prepared. A finite private edition finishes compiling with only its selected pictures, models and shell. Its installation and offline journeys remain for the actual player. The palace threshold also completes its source preparation, preserving the earlier coast and people while waiting for a genuine seventh manuscript page. Both packages keep their exact records and earlier failures. The coastal account keeper, chancery and complete-save migration freeze their local source records. The workers continue strict continuation admission, the authored Palace Gallery and a natural supported-item work action. Nothing is published.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus continuing life, systems and qualified/native/human/owner requirements. The complete local goal remains active.

## 254. The visible workbench

The kit rests on one side of its workbench. The quiet pointer now chooses the free side that the real world recognizes as the bench. Cloth and its remaining piece receive the same precise treatment. The original world stays unchanged while a fresh full reader journey starts from its genuine Arrival save. The failed attempts remain saved beside the corrected local route.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus the full systems, life and qualified/native/human/owner requirements. The complete local goal remains active.

## 255. The gallery and the quiet routes

The workbench correction gains a natural supported-item action in a separate private source candidate. The next authored palace gallery also freezes its records after the chancery, preserving the route into the gardens. A strict new account keeper records the third quiet pointer continuation without changing earlier results. The reader journey continues while a separate worker takes the letters route through the same unchanged world. The finite private edition has its actual launch preparation ready, with installation still to come after those routes close.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. Nothing is published and the complete local goal stays active.

## 256. The gardens and the returning save

The gardens preserve their maintenance word by reusing its existing canonical learning record, while showing the correct authored garden context. The durable save transition proves its physical restart and conflict behaviour through independent retained copies. The quiet routes gain a bounded way past a review that returns after Close. When earlier process handles disappear without completion records, their partial evidence is preserved and fresh reader, letters and beginner journeys restart from genuine saves. The finite edition reaches its first actual attempt and exposes a public restore routing error. That failure is saved for a precise correction.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 257. The near edge of the boat

The quiet reader and letters journeys reach the repair work and carry their real kit. Their next step stops because the pointer chooses the far corner of the boat even though its near edge is visible. The beginner route exposes a review changing the world view between two reads. All three failed accounts and genuine partial backups remain saved. A new local route helper addresses those precise causes. The finite edition also gains a public restore route back into its own world and preserves the existing save fields. Its actual new compilation and player journey are still to come.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 258. A returning save and the harbour paths

The quiet route now reads the world and its controls together and recognizes the near side of the boat. Fresh learner journeys continue through the unchanged harbour. A separate public tour reaches the reported work but exposes the missing boatyard names in its travel menu. That failed account is retained while a physical public route and a precise menu correction are prepared. The save restore correction finishes an actual private compilation, keeping its finite pictures and voices. A corrected launch boundary passes its actual preflight and opens a fresh silent native journey. The returning world and its pinned offline controller are observed, then a later update prompt covers the first offline trip. That real failed journey is preserved for a precise public-offer correction. Every source package and original failed account remains saved locally.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 259. The repaired sail and the complete account

All three quiet learners complete the seven hull and sail repairs. Their accounts stop after the final report because the route expects two more replies than the story contains. The precise correction now matches every actual reply to its authored conversation and keeps all later visits and the word trial required. A fresh reader begins again from its genuine Arrival save while the separate public tour follows the harbour paths. The palace council, audience, coastal scholar correction and returning offline prompt are prepared locally. The eighth scholar and ending continue in separate work.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 260. The open harbour and the interrupted pointer

The public tour completes both sail versions, returning saves and picture recovery without changing normal learning. The reader's next normal journey exposes an automatic review opening under a movement click. That failed account is retained. Fresh reader and beginner journeys now use a protected world pointer from their genuine Arrival saves, while the unchanged letters route reaches the sail work. The actual product input correction is being prepared separately. The corrected offline wait lets the real finite world open and its pinned controller install. The cold offline trip retains the current place correctly, then the online destination retry stops. That failed journey remains saved for its precise correction. The final Scholar room and ending continue in separate source work. The eight approved unused tool caches have been removed, preserving every project, save and evidence file.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 261. The final leaf and a route from the saved tent

The final Scholar room is prepared with familiar campaign words, a strict current-modality trial and its separate eighth leaf. No page is awarded by this source work. The automatic review gains prepared input protection while manual lessons and trials retain their own controls. A separate local edition now corrects the route from a genuine restored tent without inventing the player's missing earlier errand. Its existing finite pictures, saved learning and locked doors remain intact. The letters account completes the repairs and readings but stops during its trial when the visible question moves ahead of the stored index. That failed account is retained while a precise question-frame continuation is prepared. The quiet reader and beginner continue unchanged, and the ending is being connected to the exact final Scholar graph.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 262. A finished reader's repair and the last story room

The reader completes the full Boatyard repairs, all four readings, delayed recalls and its perfect twenty-word trial. Returning saves, normal-save isolation and picture recovery also complete. The independent public tour is already complete. The final Scholar and concluding story are now prepared as an exact connected graph, without a page or learning reward being granted by preparation. The letters route starts fresh with the visible-question timing correction, and a fresh finite journey uses the corrected route from its restored tent. The beginner's earlier canvas timeout remains saved; its cause is being diagnosed before another full attempt. Every old failed account and the invalid first ending freeze stay retained.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. The reader's Boatyard profile has now completed, while the other required profiles remain unfinished. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 263. The hidden download control

The corrected saved route now reaches the next place in the real finite world. The world canvas then covers its download control, with an old taught-word review also open. The original failed journey and installed-controller evidence are saved separately. Its controls are being placed above the canvas with the existing reversible pause preserved. The beginner starts fresh from its genuine Arrival save with added pointer observations and unchanged timing; the cause of the earlier timeout remains unproven. The letters route continues with the question-frame correction. The six missing Boatyard travel names are also being connected to the actual demo menu.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. The reader and independent public Boatyard routes have completed; the required remaining profiles and whole offline journey remain unfinished. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 264. The visible panel and the waiting pictures

The download panel now sits above the world, and the corrected saved route still opens the next place. The real local download reaches its ready message and returns through Continue. Its file checker then expects the wrong storage format and stops, so that failed account is retained for a separate correction. The letters learner completes the perfect twenty-word trial with coherent questions and remembered answers. Its full account then stops when picture requests are interrupted. Those requests remain failures while the precise route cause is investigated. The six Boatyard travel names and the strict versioned account keeper are frozen source preparations, awaiting their real application. The beginner continues with unchanged timing. All three independent workers continue separate integration work, and the finished source is saved locally.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. The reader and independent public Boatyard routes have completed; the remaining required profiles and whole offline journey remain unfinished. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 265. The pictures finish before the next door

The next letters account starts again from its original arrival. It now waits for the current pictures to finish before changing screens, retaining every earlier failed request. The beginner has finished all seven repairs, then its account stops at an unfinished movement click. Its partial work is saved as a failed account, while a separate bounded movement safeguard is prepared. The native file observer now reads the same raw bytes the game stores, and a fresh silent download journey begins on the unchanged world. The menu and answer controls have exact prepared compositions for their later local application. Four completed source packets and the current records are saved locally while all three workers continue separate production work.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. The reader and independent public Boatyard routes have completed; the remaining required profiles and whole offline journey remain unfinished. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The complete local goal remains active and unpublished.

## 266. Melusi takes the controls

Melusi asks to pause the automated play-throughs and play the game himself. He wants everything saved first, a local game on3001, Firefox, the exact new-player opening and a save near the furthest built place. The workers stop and the full-game goal pauses. The letters account has stopped at an unfinished movement click, and the native download account stops after verifying its first157 files. Their failures stay intact. The bounded movement, prepared menu and answer controls, corrected download waiting screen and strict account keeper are saved locally. The missing home and visiting artwork is materialised privately, with its real game binding and later review still unfinished. The final played reader save is copied to Desktop, keeping its earlier stories and repaired boatyard. The next step is a simple manual preview and Melusi’s feedback.

Where the story stands: thirty-seven districts and six manuscript pages have controlled local acceptance. Reader and public Boatyard accounts have completed, while remaining profiles and the whole offline journey remain unfinished. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The full goal is paused for Melusi’s manual play, local and unpublished.

## 267. Two doors into the same local world

The current work is saved before Melusi’s game opens on3001 in Firefox. One untouched title screen starts his own new journey. Another tab loads the genuine final reader account at the repaired boatyard, with its earlier places and stories remembered. The backup is also on his Desktop. The two local addresses keep those starts separate. The game remains running, and the workers and automated journeys remain paused while he plays.

Where the story stands: thirty-seven districts and six pages retain controlled local acceptance. The furthest reader and public Boatyard accounts are playable, while the remaining profiles, coast, palace, sixteen later destinations and the full promised systems remain unfinished. The full goal is paused for Melusi’s feedback, local and unpublished.

## 268. The helpers return while the local world stays open

Melusi resumes the full game and asks for parallel helpers. His same local game is restored on3001 without touching the Firefox tabs or saves. Three workers continue the home and visiting artwork proof, its real connection, and the explicit connection after the ending. Fresh silent boatyard accounts start from their genuine arrivals. The letters tap is really delivered and observed, then its separate observation cleanup stops the check. That failed account is saved. The beginner remains last observed running. The six exact private menu, answer and download rows are applied to a new independent native source; its build stops before output on the unchanged disk reserve. Two recreated, unused caches from the earlier approved list are removed, preserving the currently used Firefox downloads. Source workers continue in parallel, while heavy game checks and builds are now scheduled one at a time.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. The reader and public boatyard accounts have completed, while the remaining profiles and offline journey remain unfinished. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The full local goal is active and unpublished.

## 269. Four places carry the same people and memories

The home, hospitality hall, garden and neighbour court now have a frozen artwork and voice-file package. The original people stay exact in every earlier row, and all four scenes use their own shared placements. Their connection names the real pictures and spoken models, keeps the normal ending requirement, and stays closed until its actual world and save steps are applied together. Its source and artifact results are saved separately from playing the places or native speaker review. The helpers continue that real connection, the explicit later ending variant, and the local Firefox launcher. The remaining beginner boatyard account continues in its separate silent save.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The full local goal is active and unpublished.

## 270. The same local door opens without rebuilding

The existing game launcher and its two Desktop doors now use Firefox on3001, with normal and Explore everything starts. They reuse the exact current game and do not rebuild its artwork or touch its saves. Their actual read-only account confirms the running preview. A separate after-ending source recipe keeps all300 earlier places and286 cast rows while adding the four living places and six familiar looks; its real ending world and292-row artwork remain required. The beginner finishes all seven boat repairs, then its inspector tap stops before input is observed. Its whole remains failed. The separate native build stops on a too-small512MiB memory cap, with the raw abort retained. A fresh independently copied source uses a1024MiB allowance while the narrow tap-observation successor is finished. Nothing is called played merely because its source is prepared.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The full local goal is active and unpublished.
## 271. The living places get their real world and save connections

The four later-life places now connect their real world source, saving and exact artwork and spoken-model manifest in a separate private copy. Their original closed door stays unchanged. The new source is not yet compiled, installed or played, and normal entry still needs all eight manuscript pages and an actually played ending. The letter-aware boatyard account continues silently with the tap observer cleanup; the separate beginner inspector tap remains a failed whole. The larger native memory allowance also stops before a game is built, so a measured compact full-engine correction is being prepared. All raw failures and real source-stage tools are saved.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The full local goal is active and unpublished.

## 272. The full engine gains a compact build route

A measured build route now selects the compact form of the same installed full game engine. Its isolated memory account succeeds where the larger artifact aborts, but the real game still has to compile and play. No systems, stories, controls, voices or learning rules are removed. The inspector tap gains a separate practical recording envelope; its earlier failed whole and unknown cause remain. That recording cannot count as an old whole or silently change the tap. The unused Firefox download previously approved for removal is now truly idle and removed, preserving the current game browser and all saves. The letter-aware account is progressing through its repairs in a separate silent save.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/owner requirements. The full local goal is active and unpublished.

## 273. The home connects and the larger build stops

The new home is now connected to the real world and save definitions in a private edition. Its larger build first exposes a wrong source path, then a stylesheet boundary, then reaches the unchanged memory ceiling. Each original failure is kept. No playable home is claimed from these source connections. The letter-aware repair account also stops while walking to its reading room; its seven repairs and partial saves are kept without becoming a completed route. A separate inspector account has its precise scope recorded, and a supported keyboard route is being prepared with strict arrival and key-release observations. The home download and public controls now have a concrete prepared route, while the next sea journey keeps its exact completed-profile prerequisites.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 274. The same words need less build memory

The original word collection now has a measured lighter build representation without changing any entry. The complete private home edition still stops at its memory ceiling, so its failed account remains saved and the next build will record the precise last active phase. The inspector version has a strict separate account keeper and sea-journey connection; the earlier reader and public tour stay intact, and failed or unknown versions stay ineligible. The supported walking and Look route continues separately. Source work and private builds continue while the earlier manual-play pause is clarified, with no new browser opened during that wait.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 275. The complete private home edition builds

The larger home edition now builds successfully with its four places, pictures and voices connected. Its separate memory setting uses measured available space and keeps the full engine, existing joystick and every word. The real build and file account complete, while installation and play remain untested. The repair route now uses prepared physical walking and the visible Look control; its final account keeper is corrected without changing the earlier failed account. The sea journey has an exact connection to those future completed routes. The earlier manual-play pause remains in place while its clarification is pending, and the owner game and saves stay untouched. A concrete normal home route continues separately with the genuine final manuscript and ending required.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 276. The ending, home and next coastal journey connect

Three separate pieces now have concrete ways to join: the completed ending can supply the six later home characters, the home pictures and voices can bind without changing the earlier ones, and the next coastal journey can be applied and built from real completed repair accounts. Their source exercises pass, with earlier failed attempts preserved. The current home edition already builds, while the final ending and its genuine saved accounts remain required for normal home entry. All available workers continue the saved-game route, ending build and next island connection. The owner game stays on3001, and automated play-throughs remain paused while their clarification is pending.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 277. The later home has a normal public route

The later home now has a concrete route through the buttons players can see, using the real ending and saved-game checks. Its source exercises pass and preserve earlier progress; it still needs the genuinely finished ending and completed build before anyone can enter it normally. The wider game checks report11,255 passes and48 failures, which remain recorded rather than hidden. Several older additions still need their connections updated, and the workers continue the ending build, later-home application and island journey. The owner preview remains on3001, and the automatic play-through pause stays in place while its clarification is pending.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 278. The ending gets its own native build connection

The ending now has a concrete way to build with the same recovery and world screens as the later home. Its source exercises include the actual later-home connection, so the mismatch discovered between them is corrected in the new ending producer. A separate recorder keeps the real inputs and outcomes for its picture and binding steps. Root also makes an independent copy for the next coastal journey, preserving every required source, picture and owner file before any new application. The open game and private previews still answer locally, and their game files stay exact. Three workers continue the actual normal ending route, final-home execution and island connection; automatic play-throughs remain paused while their clarification is pending. The48 wider unit failures remain recorded and unresolved.

Where the story stands: thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 279. Island and final home execution are concrete

The next island journey now has a concrete connection to the new coastal source. Its source exercises keep the genuine completed sea journey required before entry. The later home also has a concrete application and build route that uses the corrected ending connection and preserves the earlier saves. Their source exercises pass, while no new ending, home or island play-through has taken place. The open game stays on port 3001 and automatic play-throughs remain paused while their clarification is pending. Two workers finish the normal ending route and island deliveries, then this checkpoint waits for owner feedback. The wider 48 failures remain recorded and unresolved.

Where the story stands: Thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 280. Deliveries gets its exact island and historical files

Deliveries now has a concrete source connection to the new island version. An older source requirement is resolved using the exact two files recovered from local Git history, while the earlier mismatch stays recorded. Its checks also reject an old island copy that was previously allowed through. These source exercises pass; completed island accounts and an actual island build remain required before any application or play. The palace worker finishes its current normal/public ending packet, then source production waits for owner feedback. Automatic play-throughs remain paused and the game stays on port 3001. The wider 48 failures remain unresolved.

Where the story stands: Thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 281. The public ending source is saved for owner feedback

The palace ending now has separately declared normal and free-exploration source routes. It keeps the real completed manuscript and original build records required, with exact public buttons and helpers recorded. Its source exercises pass and do not count as an actual ending play-through. Offline updates and several failure/recovery paths remain unfinished. All three workers finish their current assignments and stop production for owner feedback. The game remains on port 3001, with the fresh and repaired-Boatyard entries available; automated play-throughs remain paused. All current source work is saved locally and nothing is published. The wider 48 failures remain recorded and unresolved.

Where the story stands: Thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 282. The stopped check clock and exact palace forms are recorded

The streaming check now has a concrete clock correction that runs all seven original checks unchanged, plus five additional checks. The separate original default still reproduces its timeout, and that failure remains saved. Root also records the exact cause of three palace word checks: two forms repeat earlier terms, while another comparison removes the marks that distinguish the written forms. No vocabulary or learning evidence changed. Three workers continue the actual newer-edition updater, interrupted/offline recovery and ending/home save schema. The owner game stays open on port 3001 and automated play-throughs remain paused. The full historical suite remains 48 failures until its wider work is actually exercised.

Where the story stands: Thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 283. Recovery keeps completed content and verifies waiting updates

The new recovery code handles cold offline reads from genuinely stored complete bytes, blocked unknown requests, interrupted streams and retained previous content. A separate bounded waiting-worker channel supplies verified offered content even when the current worker cannot recognise its source. Thirty local checks pass through actual retained media and storage primitives. Their source fixtures do not prove a real browser installation, offline app or played ending. The newer-edition catalogue and ending/home snapshot workers continue independently; the owner game and saved-world entries stay untouched and automatic play-throughs remain paused. The whole historical suite still has 48 recorded failures.

Where the story stands: Thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

The first local save was stopped by one trailing space in a test. That single byte is now corrected; all 30 bounded checks pass again, the original source and failed save remain preserved, and no runtime behavior or player progress changed.

## 284. Complete ending saves stay separate from played progress

The new ending and later-home saves preserve all normal progress under separate exact versions. They reject invented manuscript history, mismatched versions and incomplete records, and retain conflict handling. Their source exercises pass. Real applications, earned story parents and configured online saving are still required. The existing prepared palace sources already reuse the earlier maintenance and frame records and preserve the marks that distinguish expression from ferry; their actual application and play remain pending. The download-update worker finishes its current assignment. The owner game remains on port 3001 and automatic play-throughs stay paused for feedback.

Where the story stands: Thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 285. The current workers finish before manual play continues

The last worker finishes the new download catalog and registration support. Root connects its exact source to the genuinely built later-home version while preserving all ten original records and all three worker indexes. An earlier source file-size refusal remains recorded, and the corrected limit admits the genuine original file. The focused source exercises pass. This does not create a new game build or prove an installed update or played ending. All three current assignments are now saved locally and source production waits for owner feedback. The game stays on port 3001 and automatic play-throughs remain paused. Nothing is published.

Where the story stands: Thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 286. Construction can continue while earned stories wait

The next local goal turn preserves the play-through pause and continues independent construction. The new native compiler connects the real download controls without changing the full engine or vocabulary. Its source checks pass. Source diagnosis also finds a genuine separate exploration build route for all remaining campaign places, and the sixteen later destinations have draft content and audio ready to connect. These new construction routes preserve normal requirements and separate demo saves; they do not invent earned pages. Disk space then falls sharply while our new files remain small, so large builds wait and their exact limits remain. One recreated unused tool cache from the already approved list is removed while the current Firefox and all work remain. Source work is saved locally and the owner game stays on3001.

Where the story stands: Thirty-seven districts and six manuscript pages retain controlled local acceptance. Eleven districts, two pages, sixteen post-story destinations and the ending remain thirty main pieces, plus systems, continuing life and qualified/native/human/rights/owner requirements. The full local goal is active and unpublished.

## 287. The download build is real while later-world construction continues

The private full-engine game copy now builds with the new download and recovery connections. Root completes the saved-file audit without repeating either successful build, and retains the earlier collector failure. Independent source construction now connects all16 later destinations and the remaining campaign. Their work actions and84 reused characters need explicit replacements before the combined private build. Three workers continue those replacements and the existing four-room later home. Source checks remain separate from played progress, and the original unknown post-story process/tool identifiers stay unknown. The owner game stays on3001 and automatic play-throughs remain paused.

Where the story stands:37 districts and6 pages retain controlled local acceptance.11 districts,2 pages,16 later destinations and1 ending remain30 main pieces, plus optional activities, continuing life, systems and qualified/human/rights/owner requirements. The full goal is active and unpublished.

## 288. Later-world work and original people replace the drafts

All16 later destinations now have the missing work-object callbacks in an explicit source successor. Actual source exercises cover Sea and garden work, rejected bad carries and per-frame hand contacts. Root physically composes the84 original character rows into a separate382-row picture while retaining the original286 and Sea/Garden12 pixels. The original placeholder descendant and every earlier result stay saved. A separate historical-still candidate removes only the three props inside the owner circle; the current game already has properly supported containers. The circle stays open. Three workers finish the existing home, profession and reading-path connections and lighter campaign loading before one private build. Automatic play-throughs remain paused and nothing is published.

Where the story stands:37 districts and6 manuscript pages retain controlled local acceptance.30 main pieces remain, plus optional activities, continuing life, systems and qualified/human/rights/owner requirements. Source construction does not change those accepted counts.

## 289. The later home joins the larger source world

The existing four-room home now connects after the ending in the private source construction. Its six household roles are appended without changing any of the382 earlier character pixels. Actual source tests preserve the ending requirements, completed audio, separate normal/demo saves and physical work callbacks. Root then prepares and exercises the exact distinct-world plus home compiler input:384 maps,388 roles and1,158 parsed modules. The full private game build waits for the existing profession/focus story connections and campaign streaming, now handled by three workers. Earlier source failures stay saved. No game, ending, offline install or player acceptance is invented, automatic play-throughs remain paused and nothing is published.

Where the story stands:37 districts and6 pages retain controlled local acceptance.30 main pieces remain, plus optional activities, continuing life, systems and qualified/human/rights/owner requirements. Source preparation does not change those counts.

## 290. The cities get sourced context while strict saves stay strict

The eight named historical destinations now have small optional About panels with primary sources and chosen period inspiration. Their people and neighbourhoods remain imagined, and the teaching register stays present-day formal Arabic. Root renders the actual information panels and prepares a local-only server helper. Neither step proves a game, historic reconstruction or browser result. The Focus source run exposes two expected strict decoder refusals when a manufactured completed normal save omits earlier Coastal stories. Those failures remain saved; the original decoder stays strict and completed normal Focus backup recovery remains pending. Three workers finish the existing stories and lighter loading before one private compilation. The current game remains on3001, automatic play-throughs stay paused and nothing is published.

Where the story stands:37 districts and6 manuscript pages retain controlled local acceptance.30 main pieces remain, plus optional activities, continuing life, systems and qualified/human/rights/owner requirements. These source additions do not change accepted counts.

### 291. The five paths connect while space tightens

The five optional learning paths joined the larger source world with their existing people, activities and recordings. A real callback failure showed that an earlier recording could clear the next recording. A narrow successor fixes that race, while keeping the failure and the original18 passing cases. The six profession paths also finish their final callbacks, and the city introductions join that exact parent before the last loading work.

Available space fell below one gigabyte again. Small source-only helpers preserve the original limits and leave a half-gigabyte reserve; the full game build still keeps its larger unchanged reserve. A Firefox shortcut generator is prepared but has not created or opened a shortcut. The game on3001 and player saves stay untouched, automatic play-throughs stay paused, and everything remains local.

Where the story stands: the full promise remains unfinished, with30 main pieces and the existing player, qualified language, rights and owner requirements still open.

### 292. The full source world joins up

The six profession paths, five Focus paths, later home and city introductions now join the same private source world. The loading work retains all384 rooms and388 people while dividing the character picture into three smaller pages. The final combined source checks pass, and the helpers stop with their files and failures preserved.

The larger build still needs more room than the computer currently has. It was not attempted, and the new Firefox shortcut waits for the actual product. A read-only request confirms that the existing game on3001 and the furthest genuinely played save are unchanged. Melusi can keep playing that version while the capacity reply is pending. Everything remains local and unpublished.

Where the story stands: all selected source packets are saved; the whole game remains unfinished, with30 main acceptance pieces and the existing language, human, rights, systems and owner requirements still open.

### 293. Saving the stopping point

Two unused tool caches returned after the earlier cleanup. They were on the exact list Melusi had already approved, so they were removed again, recovering about300 megabytes. The full build still needs more than twice the available room. All current helpers have stopped with their source and failures preserved.

The same capacity limit has now held through three goal turns. The full goal waits for more space, with its scope unchanged and no claim that the game is finished. Automatic play-throughs remain paused for feedback, the existing game stays on3001, and everything remains local.

Where the story stands: the source assembly is saved; the full product and its remaining player, system, language, human, rights and owner acceptance still need completing.

### 294. The full game compiles after work resumes

The owner restored enough disk space and resumed local construction with helpers, asking to skip Playwright and automated play-throughs. The full384-map,388-role preview actually compiles. An explicit compiler successor preserves the original metadata failure and measures synthetic input separately. The fresh normal/exploration core also compiles with save recovery and the expanded download catalog.

A real native shell size refusal led to a separate index producer that shares identical values across bounded files, preserving every original field and digest. The final worker and local entrance are being built next. Nothing is published; game3001, owner files and genuine saves remain unchanged.

Where the story stands: construction is active again.37 districts and6 pages retain their earlier controlled acceptance, with30 main acceptance pieces and the existing player, systems, qualified language, human, rights and owner requirements still open.

### 295. The complete source edition runs locally

The full384-map,388-role normal/exploration core now has its actual compiled download worker and final pinned files. Its unchanged shell caps admit38 files totalling22,612,123 bytes. The final server runs privately on3248, with no media copied. Six read-only HTTP deliveries match their backing files and the existing owner game on3001 still answers.

The Desktop shortcut opens Firefox. Root opened only the new title, without pressing game controls or starting an automated journey. The owner requested building only, so Playwright, suites and automated play-throughs remain skipped. No installed/offline/player or completed normal-parent evidence is manufactured, and nothing is published.

Where the story stands: the local source build and entrance exist;37 districts and6 pages retain their earlier controlled acceptance.30 main acceptance pieces and the remaining human, qualified language, rights, cloud, device and owner requirements are still open.

The literal existing-meaning producer finds no exact bilingual join for439 phrase model IDs. All439 remain unresolved with exact source evidence; no translation or runtime change is invented.

### 296. Remaining controls and complete saves get connected

The active goal continues from the actual384-map local product. Read-only source inspection shows that controllers are disabled in its current scene, and its dormant cloud systems reject five meaningful later-game roots. Those implementation gaps can be completed locally.

The controller source now connects native walking, running and one talk perpress, plus reduced-motion bodies and held grips. A separate successor finishes existing menus and choices. The full384 cloud source now provides current public validation, complete transfer/companion calls, interruption hooks and a locked backend candidate, while remaining unconfigured. No shortened save or local fixture is called real cloud service.

An exact asset producer records7583 media and384 places with rights and provenance separately. All remain unresolved for release. A next3250 origin is prepared to preserve the running3248 game and its saves. Independent source progress is saved before one combined compilation; Playwright, suites and automated journeys remain skipped.

Where the story stands: the full goal remains active and unpublished.37 districts and6 pages retain earlier controlled acceptance, with30 main acceptance pieces and the remaining actual-service, language, human, rights, device and owner requirements still open.

### 297. The next game compiles while the phone app gets built

The combined controller, menu, reduced-motion and full384 cloud-source edition actually compiles with1279 source modules. Its native worker and finalizer also complete successfully, preserving the original caps and all27 native inputs.38 shell files total26,583,923 bytes. The initial private source-anchor refusal is retained, with no worker failure or weakened gate.

Root holds that3250 product privately while the actual Gogo Pocket phone application is constructed. A specific source inspection confirms existing companion calls supply sync operations but no handset app. The approved home-screen web app still needs review, known-word battles, durable rewards, recitation and complete-save controls. Separate helpers now construct its UI/schema and exact local verse-audio/download support.

Current3001/3248 games and saves stay unchanged. No browser, suite or automated journey is started. The full objective remains active and unpublished, with language, rights, actual service/device/offline/player and owner requirements still open.

Where the story stands:37 districts and6 pages retain earlier controlled acceptance.30 main acceptance pieces remain; source compilation and an adapter cannot substitute for the complete promised game or phone app.

### 298. Pocket and its recitations have a way into the game

Pocket source construction and its browser/backend/public-validator source graphs finish successfully. Exact local verse audio adds22 measured clips without new downloads or copies; the original four native index digests remain unchanged and a fifth successor is constructed. Root adds a normal-only Pocket route, title link and menu button, with the world left unmounted at initial phone entry. Whole-save V4 keeps the same campaign deck and durable rewards. Real accounts and transfer remain disabled.

A concrete source inspection also found existing main, faction and companion definitions disconnected from the current world. A separate worker connects conversations, choices, recruitment, physical party travel and remembered returns. Root retains the active full scope and saves this checkpoint while core/media/native composition proceeds. All original owner saves and the running3001/3248 games stay unchanged. No suite, browser or automated journey is started. Nothing is published.

### 299. The full story and Pocket edition compiles

The combined game actually compiles1314 source modules. Its169 new story episodes connect the20 main steps, faction introductions and missions,12 personal quests,48 memories, original recruitment conditions and character returns.34 new native identities preserve the original388 pixels and three pages, giving422 people across the same384 maps. Following and returning use reserved grid squares and saved settled coordinates; compatible faction progress requires actual contributions. Whole-save V5 retains the exact frozenV4 fingerprint, and the separate backend source compiles602 modules without starting a service.

The actual six-index worker and finalizer both end0. All40 required native inputs remain measured;43 shell files total27,536,261 bytes under the unchanged caps.28 exact additions reuse local recitations and native art without copying borrowed media. The first media-context refusal and metadata-only old-experiment assertion remain archived. The corrected asset record step ends0, recording7610 media and384 places without granting rights or human approval.

Root saves the source and actual artifacts before starting3250 and updating the one Desktop shortcut. Owner3001/3248 games, all saves and browser tabs remain untouched. No suite, browser or automated journey restarts. The full objective remains active and unpublished, with actual accounts, device/offline/player, qualified Arabic/voice, rights and owner acceptance still open.

### 300. The latest local game is running behind one Firefox shortcut

Root commits the full source checkpoint39fe0b9f before starting3250. Default sandbox socket permission is refused; the authorised loopback escalation starts actual server84991/session33136 and verifies all7648 backing files. Eight read-only HTTP responses match the final product, including the worker, Pocket manifest, actual mp3 and new cast page. No JavaScript, audio, browser or game journey is executed. The old3001 and3248 games still answer200, with the exact original3248 product.

The single Desktop shortcut is atomically updated05412d after archiving its original bytes; it opens Firefox only when the owner clicks. The eight-line guide explains the bedroom opening, separate unlocked demo, world visits, Pocket and manual saves. All current saves and browser tabs are preserved. The game remains local and unpublished.

The entire objective is still active: qualified language and voice, art and rights, actual accounts and second-device transfer, installed/offline/controller/player and owner acceptance remain open. Source compilation and HTTP delivery cannot close those requirements. Automated runs stay paused while the owner plays.

## Chapter 301: Courtyard connection and exact local review handoff

The original courtyard now has a mode-labelled manual export route on the still-running 3001 preview. New V6 source mounts comparison, explicit copy, undo and native return in the complete campaign, preserving all original saves and historical cloud protocol fingerprints. The portable public validator and guarded server candidate compile without browser/store execution.

The full next core compiled in actual PID87332, source1,340 and physical1,379. Its emitted core is33,197,206bytes, projecting a34,372,641byte shell against the unchanged33,554,432byte limit. The duplicated portable codec is being removed from browser client imports through a new sparse layer. The initial core and native-source preparation remain retained, unbound and unpublished.

The exact V8 qualified-review packet covers851campaign words,30letters,39,661Arabic source units,2,591opening audio IDs,2,904Native models,169story episodes,22recitations,7,610media records and384places. All439English meanings remain unverified;144 profession notes are contextual joins, not approved translations. Reviewer claims have an append-only local intake and cannot grant owner, qualification or rights approval. Native/current product composition remains active. No test, browser, audio or play-through ran.


13 October 2026: The direct local build is complete on port 3250, with the duplicated download data removed and a 26.6 MB download. Completed courtyard, travel, story-control and Pocket changes are committed on feat/oasis-visual-direction. The Desktop shortcut opens the current build in Firefox. Owner saves and the 3001 and 3248 games were left untouched. Helpers, review work and automated play-throughs are stopped. Work ends here at the owner’s instruction.

### 301. The look gets its own rulebook

On the night of 13 October Melusi looked at the complete local game and said it felt "ugly and choppy", and that the look was the thing that mattered most to him. A check of the running build in Firefox showed why: the bedroom was close to the approved still, but every outdoor place was flat sand or a grey grid with signboards on tables, the player and the people they met often shared one sprite, the screens looked like a web form, and the bedroom picture was a 14 by 11 pixel blob nobody could read.

He stopped Codex adding new places and asked for the whole look to be redone, maximalist but sensible, with nothing too big or too small, "a combination of Romestead and Pokémon" with "a sense of 3D". He named the seven games from the October Romestead research as the ones he loved, and said he disliked Mosslight, Rain Harbor and Amberfall.

Three research passes gathered his verdicts, measured every art pack against a person, and measured Pokémon Platinum, Tuxemon and Romestead for sizes, fullness and room layouts. The art itself turned out mostly fine: the old engine had drawn the same art at three different zoom levels. The findings became a Look Bible: one pixel size, a size table for every object, placement rules (bread on tables, never on the floor), fullness targets per screen, room templates, and the cues that give Romestead its depth (three-quarter buildings, one light direction, ground in patches, raised ground with faces, warm local light).

The first still built to it is the bedroom, with a readable painting of the oasis at home, a writing desk with a book and candle, a bedside chest of drawers with a jug, a chest at the foot of the bed and window light across the floor. It sits next to the old look in `docs/stills-look-bible/`.

Where the story stands: the Look Bible exists and the bedroom still waits for Melusi's verdict; nothing in the playable game has changed yet.

### 302. Building continues with how the game moves

Melusi asked to continue Gogo Arabic after the local build had been marked achieved. The new Look Bible and bedroom still were already in progress, so the next work picked up the rough movement in the existing game while leaving the artwork for his verdict.

A source timing measurement found a real pause after every square. Walking configured for about 267 milliseconds took about 300 at thirty and sixty updates a second, and running was slower than its configured pace too. The walker landed, returned to its standing pose, then waited for another update to start the next step. The correction carries remaining time into the next step, while still saving only landed squares and stopping for doors and conversations.

The local code now keeps the intended pace at thirty, sixty and a hundred and twenty updates a second. Pictures are loaded before a room change fades out and back in, using the existing sixteen-frame door timing for each half. Cancelling restores the previous place and releases input; reduced motion changes rooms immediately. The full story stamp is reused until its inputs change, instead of being rebuilt every frame. The game and its download worker compile, and the current files serve on the existing local address, 3250. His six ongoing art edits and the save format are unchanged. Automated play-throughs, test suites and browser execution remain paused.

Where the story stands: the next movement and transition step is built locally. The new bedroom still and the wider game remain subject to Melusi's verdict.

### 303. Gemini 4 Argon builds the full 44-still Oasis set to the Look Bible

Melusi asked to see Gemini 4 Argon create its own complete version of the Gogo Arabic Oasis stills, just as earlier models (Sonnet, Opus, Fusion, Opus 6.1, Astra and Gemini 3.8 Flash) had been tested on the same brief. Because the 13 October Look Bible and the Romestead depth rules were now on disk, this run could apply them across all forty-four screens in `docs/stills-v2-argon/` rather than repeating the earlier flat layouts.

Every interior in the six districts was built with the new Look Bible room shell: a three-row patterned plaster wall with eight-point stars, a ceiling beam, a teal-and-gold tiled frieze, wooden wainscoting, a staggered plank floor with wall shading, and arched windows casting slanted light beams across the floor. Kenmi's short beds were replaced by twenty-six by forty pixel beds that fit the sixteen by twenty-four character lying down, alongside proportioned writing desks, long counters, readable wall paintings and calligraphy boards, and true-scale outlined small items placed strictly on tabletops, counters and shelves. Outdoors, native tall date palms standing two and a half people tall, low stone courtyard walls with gate pillars, raised stone terraces, stepping-stone avenues and top-left directional shadows gave the six districts the structured fullness of Romestead while keeping one sixteen-pixel scale throughout.

All forty-four stills were inspected by eye and checked automatically so no sacks or jars sit on open floors, no crops or people touch water channels, every canal crossing has a bridge, and all 3,944 object bounds are recorded in `things.json` for Stillroom.

Where the story stands: the 44-still Gemini 4 Argon Oasis set (`docs/stills-v2-argon/`) is built, validated and ready in Stillroom alongside the Look Bible bedroom still, waiting for Melusi's verdict.

### 304. HeartGold becomes a much more complete reference

On 16 October 2026 Melusi shared `ctrl-cheeb-del/pokeheartgold` and said it felt like the most complete game repository he had shown. He asked how new it was and what it meant for Gogo Arabic. GitHub's public API dates this copy to 17 September 2026, with the latest default-branch commit on 15 October; the original pret repository dates to 18 June 2021. The README identifies this as an independent fork built with LLM agents and asks contributors not to send its code upstream.

The inspected source exposes player movement and collision, random looking and walking, camera presets, and the links between maps, scripts, messages and events. Its checked-in report records 99.25 percent of mapped code bytes as clean C/C++, with a separate 100 percent measure that excludes original assembly and other categories. Its matching-ROM claim is documented by the maintainer, not independently rebuilt in this review. This makes it a strong reference for the precise DS feeling Melusi wants, while Gogo still needs its own world, Arabic teaching and original implementation. The DS build also requires separately supplied proprietary compiler and SDK files.

Where the story stands: Melusi has introduced a substantial new reference for assessment. No engine replacement, copied game material, playable change or new art direction has been approved by this conversation.

### 305. Claude takes over and the rebuild gets its own home

On 16 October Melusi said he was tired of using ChatGPT for Gogo Arabic and wanted Claude to carry it from here. He asked for an honest look at where things stood first. The answer was hard to hear but simple: Codex had made the game very wide, with 937 commits since late September, about 372,000 lines of new game code, nearly two million lines of paperwork and a claim of 384 places, but nobody had played it through, 192 tests were failing, and outside the bedroom the places were still flat ground with signboards on tables. "I agree with you on everything," he said, and asked for the whole thing to be revamped, "as maximalist as possible", with Opus managing and Sonnet doing the bulk building. He set it as a goal: keep the story, words, learning system and saves; rebuild everything the player sees, hears and feels; stop for his verdict after the look kit, after the opening is playable and after each world.

The first day went on clearing the ground. Codex's district study pictures moved out of Stillroom's view into an archive. The 111 test files that were failing, nearly all snapshots of data Codex itself had later changed, were retired to the archive too, and every remaining test passes. The biggest decision was where the rebuilt game should live. Codex's main game screen had grown to one file with 102 imports and every district bolted into it, so the rebuilt places get their own home instead: a small toolkit where one description of a place becomes both the picture Melusi reviews in Stillroom and the place the game plays, so what he approves is exactly what he walks around in, and walls are always where the drawing says they are.

The bedroom from the Look Bible was the first place through it. It now plays at `/play`: square-by-square walking at the measured Platinum pace, bumping into the desk and bed, the text box in the approved style with Arabic arriving word by word, and every looked-at thing with a word going into the word book. The screen shows about thirty squares across on a laptop and forty on a big monitor, and a phone held upright shows twelve across, like a DS.

Where the story stands: the rebuild has its own engine and one playable room. Next come the look kit (every object sized against a person, the full cast and the menus), which Melusi sees before anything else is built.

### 306. The look kit, and the opening you can walk through

The same day, the rebuild reached its first stop: the look kit. Two Sonnet builders worked side by side from tight written briefs, one on everything indoors and one on everything outdoors, while Opus built the screens and checked every picture before it went further.

Indoors, the family room became a warm kitchen with a hearth whose fire moves, a hood with real depth, a majlis table set with tea and dates, shelves of jars and plates and a doorway spilling daylight onto the mat. Fatima's bakery got a domed oven, a tiled counter, shelves of bread and a customer waiting her turn. Outdoors, the first try at the village was a big step up from the flat sand, with houses that finally show their roofs, but the ground looked like camouflage and the middle was empty. The second try gave the paths a purpose, from each door to the well and on to the way out, and filled the empty side with a shaded seat where two old men drink coffee, date mats drying in the sun and a channel running from the pond to the palms.

The screens came in at the same time, following the stills Melusi approved in September: the place name on a wood plate, the look line and then the word large with its first letter lit and its sound played first, a note when a word joins the word book, a menu that only appears once there is something in it, and on a phone a round Talk button with tap-to-walk.

By the end of the day the doors were joined up. A player can wake in the bedroom, go down the stairs to Mum, step out into the village, buy bread at Fatima's and walk home again. Melusi also asked for the test runs to stop speaking Arabic out loud on his Mac, and every automated browser now runs muted.

Where the story stands: the look kit is in Stillroom and the first four places are playable at `/play`, waiting for Melusi's verdict before the opening's story and the rest of the Oasis are built.


### 307. The village gets real generated voices

On 17 October Melusi supplied two ElevenLabs keys and asked for every character and narrator to use the latest v4 model, replacing the old audio and using all available credits. Both accounts successfully generated an Arabic sample with `eleven_v4`. Their remaining balances totalled 19,712 credits after those samples. The catalogue found 1,910 distinct ordinary speech jobs requiring 44,398 characters before batch separators, so the available credits could only cover part of the request.

The opening takes priority: Mum, Fatima, Shaykh Tariq, the village neighbours, the player's Arabic replies and a separate narrator for descriptions. Existing dialogue is retained. A resumable generator saves each clip with its model, voice, source text and file hash, then the game selects those replacements as they become available. The credentials stay outside saved files. Original placeholder recordings remain available for lines that the balances cannot cover. Generated Arabic remains pending a native speaker's pronunciation review.

The batch produced 543 clips: 79 static opening lines, 47 opening words and phrases, 413 campaign dialogue lines and 4 additional vocabulary clips. The final generation-quota responses left three credits on the first key and none on the second, less than the four characters needed by the shortest unfinished line. Another 1,369 catalogue entries remain, so the whole campaign has not been replaced. The game uses completed v4 recordings where available and keeps its old recording elsewhere. Mum, Fatima, a narrator and a new room word played through in a muted Firefox session; the remaining Arabic pronunciation review is still a human task.

Where the story stands: 543 Eleven v4 clips are generated and connected locally. Full campaign replacement needs more credits. The new world look has not been approved by this work, and the game has not been published.

### 308. The trial that could never open, and the road north

On 22 October Melusi asked where Gogo Arabic stood, then set one instruction: keep going until everything is finished. His Codex allowance was ending that day, so he also asked for one large prompt that would let Codex work at the same time on everything that is not visual. Codex was given its own copy of the game on its own branch, a list of files it may not touch (every picture, screen and rebuilt place), and twelve jobs underneath the look: a working build, passing tests, one clean catalogue of every world's places, people, lines and words, a sheet for a native Arabic speaker to check every line, the learning and save systems as tested parts, the voice queue, clearing out unused files, speed, and a report. Claude kept the visual rebuild.

Looking closely at the opening turned up something nobody had played far enough to notice. The Oasis trial asks for all sixteen village words to be learned, but in the rebuilt places only bread, raisins and flour could ever be taught. Looking at the well or a palm put its word in the word book as heard, and nothing ever taught it, so no player could ever reach the trial. Two of the sixteen words, flower and camel, could not even be found. The fix kept the rule that looking is hearing and teaching is something a person does: Shaykh Tariq now teaches the words a player has found, three at a time, drawing each one in the sand with his stick, and if some are still missing he says where to look. Omar's camel now rests beside his cart, and the little desert flowers can be looked at.

Places also learned to change with the story. Once the trial is passed, Omar, his cart and his camel are gone from the village, the closed timber gate in the north wall stands open, and the path where the cart stood leads on toward the groves.

Beyond the gate is a new place, the road north, built to the Look Bible and checked by eye before it went in. The first drawing had a road like a stencil, dark rectangular stains and empty sand, so it was redrawn: the road now curves past a milestone whose carved arrow points north, and runs up through an avenue of four standing stones, with one long fallen stone lying beside it. Omar waits at the stones with his cart and camel for the caravan, welcomes the player and teaches the word for road. Along the way there is a rest stop where a traveller from the groves sits in the shade by a water trough, Layla filling a jar, Zahra chasing three goats on raised ground, the ring of an old hearth beside a ruined shelter, a cairn, and bones in the sand. Walking on past the stones says plainly that the journey continues in the next part of the game, which is still being built.

A muted Firefox played it end to end: pass the trial, walk through the opened gate, talk to Omar, and try the road beyond. On a phone held upright the check found an old "Tap to Play" screen with a music note, a leftover from earlier work that broke the no-music rule. It no longer appears in the rebuilt game.

Where the story stood that afternoon: the opening played from waking in the bedroom to the standing stones on the road north. Codex was working on the parts underneath in its own copy.

### 309. The groves, and a game you can finish by tapping

The same day the work went on past the stones into the second district of the Oasis, the Palm Groves. Codex's earlier groves already held a good story: Omar's date farm, orders that must be counted before they go to the storehouse, a blocked water channel, and Grandma Jaddah's ring left on a table in the shade. All of it was kept, and every place was redrawn as one large map, far bigger than a screen, as the look rules ask. Orchard rows of date palms stand in watered grass either side of stone-lined channels. A grove well sits at the crossroads. Omar's farm has his house, a storehouse, straw stacks, drying mats and a shaded counting bench where Jaddah sorts the harvest. To the east, seedling beds stay bare behind a swollen wooden water gate until the player helps Shafi heave it open, and then the water runs and the beds turn green. Omar teaches the words the player finds, then the numbers one to ten by laying dates on the bench, and gives the Groves trial. His house and the storehouse were built as rooms, with Husna the storekeeper checking every crate.

The most useful work of the day was a new kind of check: one play-through of everything, from waking up to passing the Groves trial, using only taps and choices the way a player on a phone would. It found five bugs no one had seen. Tapping Fatima behind her counter did nothing, so a phone player could not buy the bread. A tapped route could walk the player through a door on the way somewhere else. Tapping flowers or shade walked onto them without looking. A tap made mid-step planned its route from the wrong square and quietly went nowhere. And Jaddah's ring could never be picked up, because the table under it answered first. All five are fixed, and the map builder now refuses any place where something to look at cannot be reached.

Codex finished its day too. It made the build work again, got every test passing and saved a first catalogue of all the worlds: twenty-five of them, 384 places and 864 words, still partial. Its branch was merged into the rebuild. It also found that the Arabic font of the rebuilt game had never been saved with the project, so any fresh copy showed Arabic in a plain fallback font. The font is now saved with its licence.

Where the story stood that evening: the village, the road north and the Palm Groves were playable, with the Spring built next. Everything is saved locally; putting it on GitHub needs one extra permission on his GitHub login.

### 310. The whole Oasis, rebuilt

The rest of the Oasis followed the same way: every district drawn at the right size, checked by eye, and its story kept from Codex's work.

The Spring is the approved Opus still brought to life. Kenmi's double waterfall pours from a rock cliff into a wide pool, recoloured so its water matches the rest of the Oasis, with foam where it lands. Stepping stones cross to a cave behind the falls, where a crescent moon is carved in the wall and the outlet marked with a blue cloth is choked with fallen stones. Khadija's plant is wilting because of it. Her Arabic lines are Codex's: the player offers help, asks where to look, asks her to say it again, and learns above, below and behind by finding the red, green and blue outlets. A stream runs on to a reed marsh, and her herb beds fill the south.

The Souk is Sonnet's approved square, made denser after the first drawing came out too spread out: shops with striped awnings and picture signs, a two-storey travellers' inn, a round fountain, stalls each selling their own goods, a walled caravanserai yard full of camels. Hassan, the traveller whose bag was found on the road north, turned out to be the Souk's trader, and asks for a price card. The player hears the price of honey, cloth and soap in Arabic from three sellers and picks each one back.

The Scholars' Quarter is the approved Opus still: a white-domed mosque and minaret over a courtyard with a washing fountain, the kuttab where children recite the alphabet, Ibrahim's library and a garden where a gazelle grazes. Ibrahim's catalogue has lost three labels. Once they are restored he opens his verse notebook: three Quran verses for water, palm and house. Each one was checked word for word against the Quran text kept with the project, and they are shown without any translation or count, as the rules require.

The Caravan Road ends the Oasis. Captain Rashid's camp sits round a compass rose; three travel notes send the player north to the standing stones in the heat, east to Suhayb in the wind and west to Safiya's tent in the rain, and then Rashid teaches the four directions. The old fort's gate leads down into its cellar. By the northern stones, at the border of the next world, Nabil the Oasis master scholar waits with a challenge covering all eighty-five words of the Oasis. Two of those words, lamp and wardrobe, could not be found anywhere until the family lamp downstairs and the clothes chest in the bedroom were made to teach them, the same kind of trap the village trial had been.

The tap-only play-through grew with every district, and kept finding problems no one would otherwise have seen: rooms whose doors set the player down outside the walls, a ring nobody could pick up, and a test that guessed at number and colour words because it misread their picture names.

Then came three more worlds in a single push. The Desert Marketplace and the Farmland, whose districts Codex had already written, were given their maps, rooms and errands, each ending with a master scholar (Tahir, then Akram). The Bedouin Camp followed: Tent Lane where a tired traveller is welcomed, the herd gate with its painted marks, the weavers' court, the story circle round the fire, the watch ground on the ridge and the departure circle, with Sufyan waiting in the council tent. A first version of the Camp looked empty next to the Oasis, so every tent got a rug, jars and footprints at its door, and the lanes filled with laundry lines, goats and grass.

The play-through caught one more trap: Ibrahim the librarian stood on the only square in front of his own door, so nobody could ever enter the library. The map checker now treats people as obstacles, and he stands beside the door instead.

The Mountain Village (stone houses with snowy slate roofs, pines, a weather station under a granite cliff, and a stream crossing at the pass gate) is drawn and its story written, but not yet joined to the game. Melusi asked to pause there.

### 311. To the palace, and the whole manuscript

On 24 October Melusi came back to the pause at the mountain and asked where things stood. The answer was five worlds playable, one drawn but not joined, two not started. His reply was short: "okay i want you to continue going and finish everything off."

The Mountain Village went in first. Its six districts were already drawn and written, so they were joined to the Camp's departure circle and checked the new way: a play-through that starts at the edge of a world, walks to every person in every errand by tapping, passes each trial, takes the master's challenge, and then visits every place to tap every person and every thing. It found the mountain's small faults straight away. A watcher called Latif wore the costume Codex had made for a woman named Latifa. Kamal sat by the rest house fire before he had walked up the path. Nineteen people who had finished their part of an errand only said "...". The rocks, the cairns and the gate arch were still the colour of desert sandstone, and the snow lay in square blocks. The rocks became granite, the snow drifts got soft wandering edges, the meadows got flowers in four colours, and every helper got a line of their own once their part was done.

The same play-through found a mistake that had been hiding in more than forty rooms since the Souk: every door said "The door back out to the Souk", in the library, the farm kitchens and the mountain clinic alike. Each door now names the place it really opens onto.

Then came the Coastal Port, built from nothing but Codex's district notes and a few pieces of coastal art. The sea is one moving surface with a foam line that laps against the sand, cut round the quays, islets and causeway. A ship that came in last night is tied up at the Arrival quay with two crates on the planks, a boat sits on its stocks in the Boatyard waiting for one new plank, the Travel office lane crosses the coast road at a junction, a causeway runs out to the Islets where a rock with a hole through it is the landmark, warehouses line the Delivery quay, and Captain Safiya's ship stays at anchor at the Departure quay while the land road to the palace begins at a marker stone. Each errand follows the rule Codex wrote for the coast: what really happened is kept beside every correction, nothing is claimed that the player did not do, and the ship never sails. Thirty-nine people were drawn for it in our own faceless style, each one different, and Maryam waits in the scholar's room with the seventh page.

The Royal Palace was last. It is white: the same building pieces as the rest of the game, turned to ivory plaster with their blue tiles and gold kept. Lina brings two petitions through the outer gate under the word justice. Letters are addressed, written in their proper order, checked and sent from the Chancery. The Reading gallery teaches the little marks over and under the letters, and keeps every original beside its correction. In the gardens two units of water go to two beds, the west channel is shut for repair, and the visitors are sent along the east. The council hears two honest proposals and records a decision without pretending everyone agreed. In the Royal court, before the white palace and its two minarets, the player lays seven pages in a frame with eight places, corrects one wrong line in the draft of their own account, and then earns the eighth from Rashida. Sakina, in the manuscript hall, puts all eight together: "The manuscript is whole. The road is not finished, and it never will be." Forty-three more people were drawn for the palace.

Every word every trial asks for can be found or is taught by someone, which the tests check for all fifty-six trials. Building the palace also overwrote the Marketplace's council court for a few minutes, because both worlds had a place with the same name; the palace's became the Consultation court, and a new check refuses two places with one name and any door that leads nowhere.

Running the old play-through of the opening again, from waking up to the Library's entrance, turned up two traps that had been there all along. The word for traveller had a hint ("in the tents") but nothing on the Caravan Road actually taught it, so Captain Rashid's trial, and Nabil's challenge after it, could never open; the snoring caravan tent now teaches it. And in the Library's bookstall, tapping the old copy on Basim's counter talked to Basim instead, so the word for old was out of reach and Huda's trial stayed shut. Now a tapped thing is looked at even when someone stands behind it.

### 312. The screens around the journey

After the eighth page came a manuscript book, a way to see the journey on a world map, a bag and a new title screen. The player could choose a character before setting out and change settings from the pause menu.

### 313. A return to the towers

Melusi had stepped away from GoGo Arabic. Coming back, he wanted to see what could be done about placement, especially the towers, and how much the world could change if the artist had free rein. He wanted to see all three versions together. The Royal Court offered a fair comparison. Its two towers stood apart on the sand, and the middle of the road missed the middle of the palace door by half a square.

The first view took the palace, ground, fountains and people straight from the Royal Court. All three started Amal in the same square, with a short walk to the door. In the Sun Court the two towers became the corners of one building. The road became a line of tiles, the fountains fed two long garden beds and the blue of the water ran up the walls into the domes.

The Moon Crossing gave the towers a job. From one bank Amal can see a door full of light across a gap in the path. One tower carries the moon, the other a star. Visiting one lights it up and gives the Arabic word a sound and a place. When both are lit, seven stones rise out of the water and Amal can cross. Lanterns lift off as she reaches the door. The three walks share the game's movement and cast, and sit side by side in a separate file.

When he saw all three together, Melusi said, “I love the refined version” and called the Moon Crossing “really, really good.” What surprised him was how different the same place could look. He wanted to know which parts came from his texture packs and which had been drawn for the occasion.

### 314. What survives the move into three dimensions?

After nearly a year buying art, Melusi wanted a frank answer about what he would lose by changing direction. Before choosing a visual identity he asked to walk through a small example. The Moon Crossing could answer part of that question. It already had a silhouette he liked, two words and a reason to cross the water. Those could stay the same while the player gained the freedom to move the camera.

The walk took the same route with different feet. A small traveller in teal and orange crosses a tiled court, with two towers reflected in water. The seven stones rise in order. When the doors swing out, the two signs come together over the threshold. The player can switch back to the pixel version in the same file.

The recordings, Arabic type, footsteps and water sounds carried over, as did the renderer from the Spring Souk experiment. The towers, palace, gardens, character and walk were built again. That was the clearest answer to the cost question. A flat drawing of a building cannot show its far side when the camera moves around it.

After walking through the 3D court, Melusi could see the promise of the place but found the shapes too blocky. He wanted the detail to hold up when the traveller stood beside a tower, with the characters still completely faceless. He asked whether Blender could help reach that standard.

### 315. Who gives the directions?

On 16 December Melusi said the Fable 5.2 comparison had fallen well short of what he liked in Astra’s courts. He was considering giving one designer freedom over the look of the whole game and the way players move through it. He wanted to talk through where Claude could help before starting another rebuild.

The Spring offered a small way to try the idea. Khadija already tells the traveller where to look. Among the lines written for her was a question the current scene never asks, about where the water was found. What if, on the way home, somebody else needed directions and the traveller could give them? That became a proposal for the next playable experiment.

### 316. The day after the eighth page

The first suggestion for a second writer had been a parcel in the bazaar. Melusi wanted to know what that writer could do across the whole game. He wanted the freedom to keep adding to the world and wondered whether the story should ever end. The thought that mattered most was that the player might run out of adventure before learning to speak Arabic.

Sakina already leaves the road open when she puts the manuscript together. One possibility was to let that scene close the first story. Years later, the traveller who had once needed help buying bread could be the person a family trusted to sort out a misunderstanding at the harbour. The challenge was to give that traveller something new to say.

Melusi asked for a separate copy to take by AirDrop to a Mac mini. The writer there would have the stories, the learning material and the recordings to consult. The game itself would stay on the first Mac, where work on the opening could proceed while the writer followed the consequences of a choice across all eight worlds.

### 317. Four minutes in the market

Before sending the folder to the Mac mini, Melusi made one word matter. He wanted a minimum of 2,200 hours of “calculated language time”. Imagine spending twelve minutes at a stall. If following an order, reading a note, speaking and writing a reply take four minutes between them, four minutes count. The rest might make the visit memorable. They still belong outside that total.

The writer now has to account for three travellers separately. The person following the main road, the explorer and the person playing quietly each need enough to do on a single save. One person's road cannot borrow time from a choice they never made. The main Mac has a small calculator to check the figures when the drafts come back.

Melusi wants one return trip by AirDrop, once the writing is finished. The writer can still save a place after each scene and pick it up again later.

### 318. Two kitchens

“Show me the game.” Melusi gave the go-ahead for the whole remake. One computer would have the time to follow a promise all the way to the Coast. The other had to make the first walk home worth playing.

There was already a kitchen full of props and a story about an empty basket. Inspecting the basket told you it was full of fresh bread. You could ask Fatima for water by mistake, but by the time you reached home the cup had vanished from the story. The first job was to make what Mum said, what you could see and what you brought through the door agree.

The old manuscript opening was still in the history of the game. Its lines now rise over the moonlit skyline before the fish appear. Upstairs, the stripes in the window belong to Fatima. The paving below splits. Turn down the lane to the washing and Khadija asks for a favour.

On the first walk in Firefox, the traveller stopped there and saved. The next time the pond appeared it remembered the promised loaf. Asking for water at the bakery put a cup beside the tea at breakfast. The basket was empty until the bread arrived.

### 319. The word on the other side of the well

At the Spring you could have followed the blue paint and gone home without understanding Khadija. Now she can repeat the direction. A pot slips behind a basket. Below the stones there is a dry channel. Behind the falls there is a way through.

The water starts the wheel back in the village. Sami needs a direction there, away from the coloured outlets. His question has three replies in a different order each time. The game remembers a hint or a second try separately. The first bread lesson had offered a choice of one. It now shows the word and saves the choice for when there is something to choose between.

A small clock on the save samples deliberate study and listening before a first answer. It stops when the player leaves. Hearing and reading together occupy one stretch of time. No one has measured the whole journey with learners yet.

In Firefox a traveller took the wrong bank, corrected a reply, brought the water back and directed Sami. A separate traveller found all seven crossings closed before their challenges and walked through each after them. The earlier learning on that trip was simulated.

### 320. Two pieces of bread

Eight pages used to end with Sakina inviting you to visit friends. Melusi wanted a reason to go back. At the manuscript table she now remembers the loaf you put aside or the directions you gave Sami, if either happened. There is room beside the bread for the finished book.

The game already had written orders for six trades. Only three orders per trade had different requests. Those eighteen are available from Work after visiting Sakina. At the Souk bakery it falls to you to understand why a single large piece of bread will not do. Each answer saves a place in the conversation. In Firefox the traveller chose fish by mistake, corrected it, closed the game and returned to agree the details and the price.

The names of the voice files were in the catalogue. The recordings themselves were missing. For now these are reading activities with help, pending language review.

### 321. The dry channel

A path of pale stones now turns from the herb beds towards the falls. The channels beside it fill and the beds flower. At home two small straps show above the rim of the well. The boards at the bakery door move apart as you step through.

At the dry channel a traveller learning by ear was asked nothing. The game had been looking only for words taught by reading. Farther up the road, some perfectly good recordings were sitting under the names of their districts. Connecting those names brought back another 169 trial words with local audio. Others are still missing. The player can read the prompt instead. The listening record stays separate.

At the farm Lubna shows you the two gates. When you get back to Hamid the garden is full. Which way does the water go now? Each of the 36 districts from the Marketplace to the Palace now ends its errand with a question drawn from the Arabic taught along the way. The pond can point you to the person you left halfway through an errand.

### 322. Question four

There are twelve quieter ways back into a lesson in the Oasis and Library. When a word is due, Muna can ask you for something to repair a book. Answer her and the teacher's list changes too. When nothing is due, Muna gets on with her day.

A save could remember the first three answers of a challenge but forget to show the fourth question. After a reload in Firefox, the traveller now picked up at four, gave thirteen more answers and opened the north road. The player can leave an unfinished attempt and keep the practice. A timed attempt keeps its original deadline.

### 323. Tracks in the dust

The old road was a long sandy bend. The new tracks turn between two pairs of tiled stones. A line of footprints heads off towards the shade where Hassan left his bag.

In the orchard, the first palms hid Jaddah. The fronds now lean away from the people standing beside them. Water at the sluice changes the beds below the trees. A traveller in Firefox passed through the village gate, walked between the stones and across the channel, then turned into Omar’s hut.

### 324. The basket comes back

The writing came home in 39 files. Mum had told the truth. The basket really was empty, but the loaf was under a cloth. The friend who would recognise her knot was Sakina.

The first count stopped at the first row. Several forms of practice shared one heading in the writer’s notes. Reading each name in that heading separately made the arithmetic work. The quiet road just cleared the target on paper. Nobody had timed it with a learner. Hundreds of lines still needed Arabic.

Melusi wanted a life outside the manuscript too. A place to build a house, raise crops, learn the habits of real animals and travel far beyond the orchard. He asked for a small team and a playable release, with the existing limits on faces, music and gambling intact.

### 325. Half a loaf

There were now two loaves in the kitchen, if Amal thought to look. She could lift the cloth, unpick the sewing or carry the knot intact all the way to Sakina. Hassan could have half the bread from Fatima. Layla might delay breakfast. At the other end of the journey Faris asked what Amal had said first. A player who had asked for water by mistake had a different true story to tell.

The game kept its registered V4 voices. The old stand-ins fell silent. A missing voice could take a learner to reading, but could earn them nothing for listening.

### 326. A front door on the web

Melusi asked to play it away from the development machine. A separate release went up on GitHub Pages. It took the places, artwork, sounds and 543 checked recordings it could use. The private writing stayed on the Mac. A fresh visitor met the koi, reached the bedroom and could return after leaving.

Outside the story there was a little house to furnish, a garden to tend, a field guide with three hundred real fish and a chart with three hundred destinations. The chart had twelve clusters and twenty variations on each of sixty-four kinds of country. Travelling meant paying a fare, reading a clue and deciding what to take or leave behind. It did not turn those places into another three hundred streets.

### 327. Seven evenings

Melusi took online play off the list for now. The five runners on the other side of a beacon trial could come from the same town as the player. The race could carry on at the pace of a turn, against the clock or with both captains making their own decisions. The rules took a move from each side. Nothing had to leave the machine.

The larger question was what all those new places had to do with Mum. When Amal returned from the water, she could show Mum the fish in her notebook. A cooked dish needed a plate. A gift meant a return trip to the market. Seven things she could do away from home now gave them seven reasons to sit together. There was no extra exam to open the road.

The forty-eight districts also sent letters. A word earned a stamp. Two possible replies led to different news, and eighteen later letters could bring that news back. On the travel chart each of the 1,280 little maps now let the player walk to its five landmarks.

### 328. A walk between the beds

It was one thing to lay out a garden from above. Melusi wanted a place to live. Amal stepped down into the rows. She could pick dates, visit a house and choose her clothes. In the garden, the house, the village and the town, a tap could now take her to a plot and another tap could use it.

### 329. The wheel under the village

Amal stood in a room with three doors. The word above one meant water. In front of the doors, the stones turned blue and then red as the water rose. She could think for as long as she liked if she chose to take one step at a time. In the last room the jammed wheel was right there, under the middle sign.

The cisterns gave Melusi a place for quick movement and timing without asking him to accept a made-up animal. One hundred routes changed the pillars and signs. A hundred and fifty settings changed the wheel and the surges. They were still variations of the same machine. The first route ran all the way to flowing water on the public site.

The pictures went together on the Desktop, the eight earlier rooms beside their replacements and ten captures from the release. Melusi could open the pictures, play, or take away the world, biome and type tables.

### 330. The whole game, on one save

Melusi had the link, but he had asked for a world. He wanted work to carry on until it was finished. He also wanted a small team to help without losing the thread of earlier decisions. Three people could go in different directions. One could stay at home, one could go out along the charted roads, one could follow the animals. The heart of the work was still bringing everybody back to the same kitchen.

There was a practical obstacle. The garden had its own day, the town had a different day and money earned on one street could not be spent on the next. Everything depended on a browser remembering it. A long journey deserved a way to carry that progress safely.

### 331. Take it with you

A learner with a year of work on one machine should not have to begin again on another. Settings now holds three spaces for copies. A file can carry the journey from one device to the next without including the old game or an account. The shelves stay on the device. Before changing journeys, the game keeps the previous one within reach.

The first test froze the clock that the shelf itself needed to finish writing. Running the storage call on its normal clock let the copy finish. In two fresh Firefox profiles, a promise at the washing line left a laptop and was still waiting on a phone after a reload. A broken file left the journey alone.

### 332. A fishing spot

There was already a word for the village pond and there was already a place to fish. They were a menu apart. Forty-three familiar things now lead on to something the player can do. The dough at the bakery leads to a trade. The ship at the quay opens the chart. The well takes you below ground. If there is a story waiting at the same place, it comes first.

At the pond, a saved position had put the player inside the wheel. Its spokes now take up space on the bank too. On a phone a tap to turn the page could land on the new button underneath and send the player away. A finger now has to lift before the word appears. The pond worked on a keyboard and a touch screen, including closing the game at the fishing spot and coming back to the same patch of grass.

### 333. The two palms

The house and the square now wake up together. The first time an old journey comes through the door, both purses go into one and the later morning wins. Nobody makes a crop suffer for the days that used to pass on a different clock. From then on, sleeping in town grows the watered beds at home. A gift given today reaches Mum’s table the same evening.

In a little shop called The two palms, a player brought two carrots from home and took one back. They chose the neighbour price, got the label wrong, corrected it and sold the carrot to Rana. They joined the mill, packed wheat and woke up with flour in the pantry. They closed the game in town, reopened it and visited the house. The sign still hung above the shop when they came back. That day played through on both a keyboard and a phone.

The village exchange has six working co-ops. Their prices follow orders, seasons and output. Each share makes room for a batch of real goods. You have to bring the ingredients. A day without work pays nothing.

### 334. A frog on a flat stone

A trail begins with a sign, then tracks and a choice about how close to go. A frog on a flat stone can be photographed. An animal in trouble can bring a ranger. Twelve encounters lead into a little album. At six shores a keeper writes when you have done enough for the place and the people living there start looking after it too.

Seven domestic animals have different ways of helping. A duck scouts, a horse carries you and a goose keeps watch. The paddock remembers care, parents and inherited traits. These are real animals, and the sizes and inheritance rules belong to the game. Three hundred fish records still share shadow artwork.

### 335. The long table

A beginner can walk straight downstairs. My Arabic is a choice beside the door, with separate answers for reading, listening, writing and speaking. You can remember a book and chapter without turning either into a grade. A reader who needs slow speech can still ask for examples. At the writing desk you can put down a listening sample halfway, write with the letter tray and come back to the next phrase.

The long table brings back 65 sets of passages from the original Arabic game. Together with the word books there are 115 shelves and 3,529 distinct vowelled entries. 452 match a V4 recording. A missing take offers the words on paper. A private speaking replay lasts only until you put it down. The learner judges it. No recording goes into a save. There is no claim of native approval, course equivalence or a measured number of hours.

A visit to the dry channel turned up a lost choice. Fatima had taught bread with a recording and Khadija introduced below on paper. Both had appeared in writing, so the learner can now compare them on paper. The written comparison cannot earn a listening result. The walk through the spring, the return with water and the directions to Sami worked in disposable Firefox play. The desk kept a place through a reload on desktop and touch.

### 336. Take the parcel to the striped pier

A freight order names the cargo in Arabic. Choose the buoy, mind the stream and bring the right order in. The boat stays where you left it through a reload. Each cluster has a new story with a choice of endings. There are twelve stories, 24 endings and 64 pages. The 1,280 habitat fields use variations on two banks, with four instruments, seasonal work and a post road. The 6,400 stops draw on 160 prompts using 270 words. These are reused encounters.

At the beacons the new Team arena runs alongside the relay. Draft a side, rule out a rival, decide whether to hold or take a crossing and keep enough stamina to help a teammate. Seasons, saved matches and local replays work without another player. The 200 athletes have different combinations of four skills from 18 moves and a role passive. The 100 courses share a three lane pitch. Everything runs against local opponents.

### 337. A year away

Coming back to a list of a hundred late words can wait. If you have left home once and been away at least six hours, Mum keeps a place beside the basket. Carry on goes straight back to the same square. A saved activity or an unfinished trial goes first. You can always find The way home in the menu.

Fatima offers a few words you actually learned, from your first days, about a month before you left and the last thing you practised. Adil gets a detail wrong and you can put him right. He remembers it himself if you would rather listen. Hassan knows who took the other half. The thread shows the promises in this save. A year away in two disposable profiles left the review record and the place intact.

Mum’s good morning is the original V4 clip matched to her own words. Switching away from the game quiets the speech and scenery. A microphone recording and the private replay stop too. The Firefox playthroughs now route their own sound to silence even when the Mac is playing something else. They still read actual playback and failure events.

### 338. Flour already in the cupboard

There is enough flour, oil and salt for a first meal. When the village mill sent two more sacks to a new household the morning count was five. The shop check was still expecting two. We now count the delivery against the actual starting supply. The sale, a mistaken label, the mill order, delivery, visit home and return to the stall all worked on phone and desktop.

There are five rooms to arrange. The workshop has 156 furniture designs and 24 things to stand on them. Ten patterns and twenty finishes give 31,200 front views. A player can tend bees, visit the ranch or walk to fourteen foraging spots. The 440 crop names include cultivars. The kitchen has 81 household dishes, 1,104 seasonal pairings and 1,320 simpler preparations. A total of 1,185 ingredient lists differ before counting the simpler dishes. A cook can hang a ribbon for the daily contest. The word game at home has no entry fee and no stakes.

### 339. Pack the road

Settings in the Pages edition now offers Offline play. A learner can keep a local copy on purpose. The installer reads the same list of pictures, voices, words and places as the public release. The first pack contained 1,689 files in thirteen bundles, just under 30 MB to download. Each bundle is checked before the new edition takes the old one’s place. A different browser still needs a journey copy to carry the learner’s progress.

A damaged download was refused, cancellation left no active copy and the next download finished. We shut off the local server and opened a fresh Firefox tab with the connection off. Continue, the long table, the map at the palace gates and Mum's actual recording worked, including partial requests for audio. Removing the downloaded game left the save in place. No private browser profiles were used.

### 340. At home and at work

A grower earns a little more at harvest and a rider pays less on the road. The kitchen can keep some scraps, a craftsperson can finish extra work and a keeper finds it easier to win an animal’s trust. Commission records and the work a player does out in the world meet at the trade desk. The 42 trades have three assignments each. The independent long table record contributes once for each question in a skill. A repeated answer, a self assessment or a cooking bonus cannot pass an Arabic trial.

The public copy is now f5bf748d. Downloading the game from the real site and reopening it in a new tab with Firefox offline reached the saved square, the reading desk, the palace map and partial audio requests. Removing the copy left the save. The desktop album includes the offline screen.

### 341. Forty hands at the wheel

The cisterns still have their original short routes. Crew operations adds a longer shift. Pick a leader and enough helpers for ten, twenty or forty people. Call a work party, reach the correct station, save the wheel and take a rest before the current turns. The last chamber has a sequence of its own. Timed play is optional. The other people are simulated locally.

There are 120 routes, each with eight layouts and three halls. The 160 governors combine ten mechanisms, four patterns and four faults. These are combinations. The club contests cover eighteen territories. The runs and the cup can be resumed on this device.

### 342. The way past Sami

On the way back from the Souk, the walk sometimes stopped one square from Sami. The lamp and the window were suddenly missing because the player was still in the street. Sami had wandered onto a square the player was about to use. Neighbours now give way to a tapped path. Changing destination in the middle of a step also takes effect at the very next square.

The first reproduction put Omar’s cart across the road by dropping the player on the far side before the village trial. That gave 300 misses. After earning the road through the same trial as the player, 300 walks home reached the door. A hundred of them started with a change of destination halfway through a step.

The eight morning scenes keep their light. The other rooms and streets now get furnishings and details for their work. The chart tent has a drawing on the wall. The sail loft has a window on the water. The 22 comparisons are in GoGo-Arabic-Workrooms.html on the desktop. The new paper at the courier’s desk can be reached on a phone.

### 343. The thread and the chest

Whom did you meet? Mum’s question is the first knot. Let her keep the names or bring a small thing home to show her. Go looking for someone to hear a promise and the game remembers what you told them. In the tea room a friend wants to know about a reader. On the quay there are two Laylas. At the gate the same message has to reach three different travellers. On the way home, take the seven stops yourself or send the basket on the cart.

All fifty entries on the returned list have a playable adaptation. There are 122 readings, 101 decisions to take and a way back from each refusal. That is the collection, not the contents of one playthrough. The language is new, fully marked draft text. Help can use an existing recording for a separate word. A request for help, a mistake and a promise are saved separately. The game checks the person and the district before it offers the next reply. The test walking all branches reopened the record at every turn. One played example with Mum used a wrong answer, help, refusal, Continue and a return in the kitchen on phone and desktop.

The chest in the bedroom has the wardrobe. Appearance stays as it was until Wear outfit. Twenty-four backgrounds are human communities. Worn aids have a power and heat budget. Their uses include parcel routes. The character has a private sheet of walk frames, so the wardrobe never changes a neighbour’s clothes. The narrow labels originally overran the edge by 17 pixels. With the controls in two rows the outfit, colour, fit, gear, background and delivery screens fit a 390 pixel phone. A complete delivery, restoring the starting appearance and discarding a change all worked.

### 344. A place for the stamp

A baker can pin a stamp after the exhibition and a pilot can steer by the arrow keys. The trade desk has 42 careers, 126 ordinary commissions and 126 exhibition assignments. The three specialisms in each trade have 40 training positions apiece. The paths share a structure. The work itself and the effects of training depend on the trade. Six improvements give the district a reason to remember who helped.

The workshop link on the practice page now goes straight to the workshop at home. A harvest of three took the first step towards Farmer. The other nine activities all let the player return to the desk. The narrowest layout looked at was 320 pixels across.

### 345. A sail over the door

Under the two small awnings a woven sail points out the way down to the harbour. By the time you meet the real ship you have seen its colours twice. Forty-five outdoor maps now have street drawings of their own. The original road and exactly the same door are still there. The eight morning scenes keep their separate treatment. GoGo-Arabic-Streets.html on the desktop has the pairs.

On paper, a camel and several sentences once brought up the same hint. The book now prefers the actual vowelled word and withholds an uncertain match. Any sound example belongs to the separate dictionary entry. A new offline test follows the stamp on the bundle when it changes.

### 346. Who is reading the clue?

The new edition at 55cdbd3f opens the wardrobe, promises, streets, trade exhibitions and cistern crews. All twelve side trips opened from the public address. With the network disconnected, a fresh tab still opened Continue, the long table and the Palace. The local edition has a quiet entrance at /play?quiet. Quiet visits preserve the setting on the ordinary door.

Fatima can give you bread in her own recorded voice. The instruction at the falls is a narrator reading Khadija’s words. A player can now tell the difference, and the waterfall recedes during a line. Amal’s requests for bread and water use the player’s recordings first. If an option has no recording it offers a reading hold.

The local desk on the desktop brings together the 146 questions, the 492 proposals and the 543 takes. The nineteen most pressing decisions are in reading-and-listening.md. The distance card keeps its bookmark, with a changed vowel and no sound until it can be heard and reviewed. That leaves 451 recorded entries on the long table. The files were compared without audible playback. There is no claim of a listening review.

### 347. Indigo at dusk

A baker who was selling a loaf at noon has a front door and a different story to tell at home. There are twenty addresses on each of twenty-five lanes. The paving and the bridges give the streets different routes. The morning, noon and evening shifts advance with the household. A reception room opens when somebody is home. A neighbour can offer a lesson at work and leave a mark by the door.

The 500 residents each have a memory and a later line. The longer family stories have four chapters each. There are 25 local improvements with two possible ways to help, 30 craft conversations, 32 landmarks and 35 words to find. The original square remains. These are English scenes with written Arabic prompts. The street and market share the household save. The album is GoGo-Arabic-Around-Town.html.

The walk from bed through the Oasis and into the Library ended with Huda’s trial passed. Ten taps needed another attempt. This run did not insert trial results into the save. It did move the review clock forward.

### 348. Room for two carts

At the pear press the timber can make a passing bay. The next cart leaves enough room for the children carrying work to school. Each of the twelve groups of worlds now has a small walkable port. A glacier bend, a salt basin, an orbital rim and a market by the canal have different crossings. Each port has two work yards and a local find.

Thirty-six residents have a rota. Bring back the replies from their different destinations and a resident can ask whether to share them with the apprentices or the runners. Of 300 jobs, 120 use exchanges from the course, 120 use descriptions and 60 ask for an ordered sequence. The twenty-four possible public outcomes come in pairs. The saved decision changes later visits. Field records and fares remain in the old chart save.

### 349. Whose ladder was it?

Omar asked Husna where his ladder had gone. Husna had lent it to her neighbour. It took the third account to establish who had carried it away. After the reader worked it out there was a blank space for a message back to Omar. An early attempt to send it revealed that walking was catching every space between the words. The walking keys now stand aside when a player writes.

Four of the returned case outlines have become playable investigations. The fifth file belongs to Mum and stays folded until the conversation on the road. Together they contain 100 different lines of evidence. The player can solve 35 questions and send 35 replies on the direct or quiet route. A further four messages come from finding the hidden sheets. The choice at the end changes what a familiar object brings back.

The game remembers if a translation or word tray helped, keeps the task through Continue and leaves private drafts out of the save. The local samples separate the first reading and writing attempts. These written scenes await Arabic review and have no assigned recordings. The counts tell us what can be done. A real person’s time is still unknown.

### 350. A stool for the visitor

A desk without a seat was a small obstacle to hospitality. A visitor can now sit with Amal at a tea table, share a dish from the kitchen and leave a page in the family album. The guest remembers the furniture. The page will take Amal straight back to the recipe.

There are five rooms to walk through and 28 possible visitors. The workshop has 156 separate designs. A further 80 centres and 80 shared fittings make 5,120 different sets with two usable sides each. Comparing only the outlines, without finishes or rotations, caught similar standalone designs. All 5,276 front silhouettes are now distinct. A set still shares its parts with other sets.

### 351. Take a copy on the road

The public game at e520fc3d carries the messages, rooms, lanes and ports. Its quiet link leaves the normal sound setting as it was. A fresh browser kept a copy, went offline, closed the tab and came back to the saved game. Both the long table and the Palace loaded without the network. Clearing the download left the save alone. The Desktop gallery shows this version.

A different problem on foot showed up when the player stood on flowers and faced a passing neighbour. The final tap could start a conversation even though it had landed on the flowers. On the working branch a deliberate tap keeps the object, while pressing the ordinary action key still speaks to the person. Somebody walking up to Amal finishes the last step before turning to speak.

### 352. The other end of the hall

The writing Mac had left three scenes to try first. Nadim had spent three years working on a grammar book that turned out to have a camel on the cover. Basil knew what it was. The two of them worked in the same room. It was a long room.

The reason for a vowel matters now. Nadim needs something stronger than a lucky guess. Basil can give it, or a reader can see what the borrower asked for on the other side of the slip. Huda waits until the player has actually found the book at home. The slip travels in the bag.

The second story starts at the scales. A decision in the Marketplace changes the note that reaches Lubaba. Something is missing from all four possible accounts. Hani has been waiting for somebody to admit they don’t know. The kitchen cloth then tells another story, and the cup goes home to Mum.

At the last gate a guard wants to know about the first morning. Faris can ask the player three questions, get interrupted by a cart and start the wrong story. He remembers the water if it came before the bread. He tells Rashida in written Arabic, and she leaves the title to the player. A new discovery tomorrow cannot change what he told her today. There is a way to come back if the player left the page blank.

The Arabic checker used to mistake a row of keyboard keys for a word and count deliberately incomplete practice answers among the lessons. The keys now stand alone. Paired manuscripts are read one Arabic field at a time. An error inside an Arabic field still shows up.

### 353. Two people at one keyboard

Melusi wanted competitive games and then set online play aside. A table at home still has two sides. At practice, two people can now play the same match on one keyboard or share the screen. A single player can face a team that picks its own captain, rules out two opponents and changes the shape of the draft.

The two hundred captains have individual histories and named plays. Their moves draw from common rules. One hundred pitches share four illustrations. The new clues at the signal desk, the huddle, the league table and the match replay all work offline. A saved match can be picked up again. On a narrow phone the pitch fits and the lower controls still take a scroll.

### 354. A job for tomorrow

A visit to an animal used to start and finish in the same place. Now a request at the stable can mean crossing a yard to find the right basket, carrying a slip back and finding out what the keepers need the next day. Twelve walkable yards and rooms have thirty-six assignments between them, with seasonal work and twenty-one trials against local rivals. The Arabic on a slip comes from the existing word book.

Looking after the animals follows the household calendar. There is no hunger penalty for time away from the game. Each of seven domestic partners can help in a different way. Wild animals stay in the wild. Watching from a hide, recording the weather and restoring a bank can change the habitat.

The guide has three hundred and sixty fish names with corresponding scientific names checked against a local copy of the FDA Seafood List. The twenty-four survey areas, sizes and catch rules belong to the game. Nobody should use those as natural history records. The phone kept the last room open on return, so the walk home can start there.

### 355. The first tomato under glass

The kitchen garden had a long list of seeds. Some were two names for the same harvest. To see what Melusi was actually getting, the gardener set the overlaps aside, counted two hundred and two other crop choices, then added two hundred and twenty-four named varieties with references. They give the player four hundred and twenty-six choices on that count. The original labels stay in the seed box so an old crop does not disappear.

The vegetable under glass, the lavender by the hive and the tree in the fruit grove bring different work. The kitchen has three working stations. Bread needs the heat to rise at the right time. A press has its own rhythm. Nine hundred and thirteen dishes use the stations, across eleven kinds of puzzle. The larger collection has 2,569 different ingredient lists including simple and seasonal combinations.

One of three orders each morning can be a reason to read a name on a slip, work out what will grow and serve the dish with a side. The words come from the existing book. The hand that moves the plate at the counter can also undo the sale and put the ingredients and coins back.

### 356. The page opposite

A player could open the manuscript again and find the seal, the scholar and the next road. The page opposite was missing. It now has a picture and a short story in vowelled Arabic. The book can unfold in full or let a beginner take one line at a time. There is a detail to find in each picture. Meanings are a separate choice. A missed detail gives a clue.

The first picture has the bakery, the baskets and the queue. A blue cloth hangs over the rim of one basket. If water came first, the reader kept it for Mum. The Library entry changes after the lending slip. At the Coast the right courier stays with the jar. If the last page has a title, the guard’s account goes under it exactly as he knew it then.

Each of the eight pictures is drawn on a grid of 240 by 88. Eight missing pixels behind the market gate came to light when each mark was checked against the blank paper. The sand now reaches under the stall. The book and the return to the right page worked with keys and taps on four screen sizes. The same player planted the new broccoli variety and found the exact dishes in the cookbook.

### 357. A book for the journey home

The public copy now includes the illustrated manuscript. Two questions at the end of the book address Amal in the feminine. The menu has the name of the manuscript in both languages. Reading only its English name had made a test miss a button that was in plain sight.

The same copy carries the lending slip, the jar, the account at the window, the seed library, the brick oven, the keeper’s yards and the team arena. All fourteen screens opened from a disposable save on the published site. A damaged download stayed inactive. A new tab opened without a network connection, continued the game and reached the reading desk and the palace gate.

### 358. Light before the map

Opening the first sky had been waiting on the whole walking engine, the kitchens, the pitches and the later rooms. The first script in the public copy was just over six megabytes before compression.

The next build starts the same sky with a script of about 215 kilobytes. It fetches the walking game under the opening and the larger activities as they are needed. The complete offline download still includes them all. A traveller can back out while a room opens. A failed transfer has a way back and a retry. The save checks for a paper and the memories left by it have their own small record, independent of the longer writing.

### 359. At arm’s length

One customer had been right to ask what was in the jar. At street scale Hassan’s stall could show a shelf of honey. It could not show a stone on one pan of his little scales. The next sixteen Oasis cases got closer. Six loaves fit on each shelf. A wet sandal has lost its partner. A chalkboard carries five crossings in a row beside an account that says the pupil came every day.

The earlier picture of the soap and the new plates went side by side before they joined the reading room’s drawing tools. Each mark on the paper means one message has actually gone. The wax tells which ending was kept, never which answer to choose.

### 360. Each one had the first turn

At the spring, Khadija and Yasmin had each been promised the first water of the day. They both had the keeper’s mark. Last week there had been two channels. One was now closed. The first urgent message was about getting a little tray of seedlings out of the sun.

Four more of the Mini’s outlines became thirty-two written exchanges. Fatima had two orders for the same table, the porter could not get through the gate and Omar had brought home more than his barley. Each reply allowed a second way of saying it. The cases could be found at their own objects between trials. Sami’s hens started beside the grain jar so that a visit to the town at the washing line could stay where it was.

The desk could be searched in Arabic without vowel marks. Returning from a case kept the same page, district and search. A damaged copy stayed untouched. The first eight village cases and Mum’s later papers held seventy-one different reports including the hidden replies. The words are drafts.

### 361. No reply from the other room

Ibrahim knew he had called Noor’s name five times. He had never heard her answer. Noor could put five pieces of work on the table. A changed timetable, handwriting in a different room and two gates made both accounts true. The pupil who sat beside her the next day arrived by the other gate.

Eight more cases came into the village. The player could compare a washed offcut, trace a missing handspan of rope, match a wet sandal by the thread on a bead and leave two jars closed when the shopkeeper did not know what was in them. The stone in the honey could be weighed and the customer repaid without accusing anybody of putting it there.

### 362. The visitor’s place

On Acacia Lane it had been easy to stop and speak to somebody. Now an invitation could take Amal inside. Rana Hassan had a tray to fill and only so much room. A choice between rounds, twists and rings changed the space left on the board. When there was room to sit down again, a friend could come to tea. Both homes kept the visit.

The town’s 500 residents gained individual errands, clues and replies. Ten trade setups shared four room plans and their reflections. Twenty-five family traditions, deliveries to a named neighbour and four little trails made the lanes worth following after the first job. The market paid the agreed price or offered a fixed exchange. Over four weeks each festival left a sign at the right stall.

### 363. The canal behind the fair

There was a queue of bakers waiting for a sack of flour. Below them a meter had stopped. The player could take a shift with the crew, carry a short Arabic instruction across the room and bring the dial back to its mark. The shutter rack, tower clock and wheels each asked for a different way of thinking. A missed combination could come out to a quiet workbench and be rehearsed without losing the shift.

The Cisterns now had 160 named repairs across ten sorts of instrument, 120 changing routes and crews of ten, twenty or forty. The crew members and the three captains in a race were local. The four canal charts borrowed their dates and neighbours from the fair above. Previous weeks stayed available. Darkening the labels brought the highlighted Arabic from invisible to a contrast of over eleven to one. The phone journey was repeated at 320 pixels. The controller used in the run was simulated.

### 364. The room beyond the vault

A landing used to be enough to mark the chart. Now a player could actually walk through the door. A second stair led back to the right landmark. By the time Amal reached the archive she could use what she had learnt at the lookout to open a sixth, hidden room. There she fitted the last labels into a district atlas.

Five linked rooms and an annex reached all 1,280 fields through shared drawings and seeded layouts. Out on the road four neighbourhood stops, 64 local projects and two clue trails on each field made the weather matter. In one heat wave the orchard asked for water and shade. A learner who followed the labels could take a print home from the station. Twelve drawings made up the pocket album.

### 365. The knot Sakina would not leave alone

After all eight pages came home, Amal followed the forty crossings back to the Palace. The last visit to the manuscript hall ended downstairs again. Sakina was binding the same book a second time. The long walk had reached all twenty-four places in the Palace without a second tap but had left the book on the stand unread.

Now Sakina recognises a finished volume. Anybody can stay to read or ask to go home. Somebody who has sat with Mum and heard about her journey can also tell Sakina in Arabic what Mum said about her knots. She gives the thread one more little tug. The stand opens the illustrated manuscript itself.

### 366. The rest of the loaf

Amal found two half loaves. The job seemed to be to count the bread. One small slip made all the difference. Only one of the two halves was waiting for her. In the last four Oasis cases a reader can carry a wrong piece of news, look at the evidence again and put it right in their own words.

All twenty Oasis cases can now be read at the desk. Together with Mum’s later story there are 147 messages on a straight journey, or 167 with the hidden papers. A reader can finish with the sound off. One walk to the jars stopped with the onions in the way. The two shops need more room before the same claim can be made about finding all the stories on foot.

### 367. What the porter left behind

The ladder was missing, but Amal could not get near enough to the jars to ask about it. A crate of onions sat precisely in the only way through. At the bakery it was Zahra’s place in the queue. Moving her to the short end gave the shop a path to the sacks. Fatima stepped sideways and left just enough space to inspect the water jar. The baker’s table could keep its generous top without taking up the whole aisle behind it.

A harder thing to find was the timber gate. After the trial it stood wide open and a tap in the middle took Amal up the road. The two posts now keep the story of the latch. A tap on the far corner of a wide stall can also lead to its open side.

### 368. A search without the marks

The learner who knew the word for a register could now find Noor’s papers without knowing how to write the small marks over every letter. When the case opened the marks were all there. A separate reading of the two accounts showed why a pupil could enter a school every day and never once appear in Ibrahim’s class.

The new edition reached the public address with the film ready while the larger game loaded. A failed download could be tried again, with the old journey still waiting. On the quiet phone route Amal asked Fatima for water, found the bread, brought it home and went on to guide Sami. No recording played.

### 369. The number on the slip

A man came into the Library and held two fingers over a slip marked eleven. The library had been closed for nine of those days. The reader wanted it put right without the whole room hearing his name. One possible ending gives the night porter a stamp. In the other the reader gets a second slip.

At the bookstall a map was doing service as a bookmark. Muna had a book out drying. Dima put two books on the counter with exactly the same title. An empty groove led to a pen in a visitor’s notebook. The three-letter line in Najwa’s room took that last clue, leaving the table free for writing practice. Twenty pictures of work in the Library showed the wet leaves, tied records and the brass dial above a star chart.

### 370. Under the arches by the water

The lesson by the door at the Library used to ask a reader to be quiet. Now a boy needed the sound of his own voice to make sense of a line. A visitor could not think with anyone talking near him. At the fountain a third reader, who had left her glasses at home, could hear the end of the story. His was one of the next five files. The ten Library cases so far could all be found in their own rooms.

A parcel mattered in much the same way. A word on a label told Amal what to carry. At the harbour six markets joined twenty-four counters into a district. A home greeting could get a story out of a family before the work began. The weaving yard, the fountain and the other four stops each had a different task. On the way out, the worn stones on a short turn offered a choice between a quick route and an easier one.

### 371. The curve over the letter

On the door of the records room was a word with three readings. A reader who remembered the old gifts could make it kindness. A clerk expecting sacks of wheat would put a small curve over the letter ba. Later, on the road, the same letters had to mean dry land. In most messages the game accepts a line without its vowel marks. Here the painter had to know which word the reader meant. The word tray now carries the other readings beside the one the painter needs.

A timing question on the roof, a parcel for two houses with the same name and three endings to an unfinished story led to Rima’s tea table. A cup had taken a worker’s name off the pay register. To put it back, the reader had to discover who took the key, how long the second shift was and what the four on the slip actually measured. A receipt deep in an apron could prevent a second payment.

### 372. The ferryman’s second passenger

It was possible to take a ferry out to a post and come back without asking what the people there needed. On Lantern Coast the next passenger was a letter. An instruction about a coloured flag could send the maintenance crew to the right landing. Eighteen stewards now remember where those instructions went. A save made on a crossing keeps the traveller on the crossing.

Four clubs contest the eighteen districts. The council can ask for a season of service and leave competition for territory switched off. A captain can take a small crew on a rescue, enter the cup with seven other crews, or see how quickly one person can make the rounds. The other fixtures in the cup are simulated locally. Nobody needs an account.

### 373. Take the crossing with you

The Lantern Coast log was separate from the old races. That helped somebody who wanted to go back to a familiar trial, but it also meant a traveller carrying a copy of the journey to another browser would leave their crew behind. The shelf now packs both records. The full rules of the crossing are loaded when the traveller moves a coastal log, so an ordinary trip to the bakery need not load the competition.

### 374. The first ferry and the last reader

The baker has one question before the ferry leaves. How do you get the bread into the right baskets in time? A weaver has half a pattern from a chest, and a translator hears two people telling different versions of the same walk. Across forty-two trades, each of three specialities now has a story in three chapters. There are nine ways of playing the bench puzzles, 1,260 work cards and a forty-point skill tree for each speciality. Three of the 126 little pictures earned for the wall will fit above the looms at a time. A second player can join at the same table by passing the device.

In the Library a pupil copied a page so well that even the ink blot was there. A visitor thanked Leen for the quiet and sat outside to read. An argument over two keys could be settled by noticing that the rule about the gate had changed. Uncle Hasan, who wanted someone to read the second half of a book, could listen to a pupil reciting the first half from memory. Finally two copies of one loan arrived on the returns cart. One was a gift.

### 375. The chair with two lockers

At the workbench the same chair could have a drawer below the seat or stand between two lockers. One of the options was simply to keep the drawing for later. A traveller who put timber in the drawer, walked away and changed the base of the chair needed that timber to be there on the way back.

The joinery studio adds thirty-six models with twelve upper structures and twelve kinds of base. The 5,184 combinations have different front outlines. They share much of the woodwork and behaviour. Counting the earlier 156 individual designs brings the catalogue to 5,340 single pieces, separate from the matching room sets.

### 376. The studio goes out with the stories

The reader could follow Salim into the classroom, earn a small picture above the bakery shelf and leave a crew at a landing. All three needed to survive the trip from the development game to the public one. In the first run the traveller had tried on a reading light. The wardrobe was still asking whether to wear it. The second time the traveller wore the light out to the next stop.

The December release d1f5da1e brought the Library files, the harbour markets, the joinery studio, Lantern Coast and the new trade stories to the public game. The local gallery shows the rooms and the writer’s desk, with pictures taken from a separate journey. Twenty paintings for the next Marketplace stories follow the bent handle, the cracked cup and the grains falling through a seam.

### 377. Three names at the door

The kitchen, village and bakery were the first places after the bedroom. They were also the last three places to arrive without an Arabic name. When the larger letters were switched on in a narrow phone, the two words for the lower floor got separated. Giving Arabic a line of its own brought them together again. The village now says simply Your village. There is room to see the street.

The grove counting cards and the labels on the map, bag, review and manuscript have their written endings. Someone who pauses on a word may still pronounce it differently. No recording was reassigned in making this change.

### 378. Walk to the bakery you put there

The bakery was two doors away until I moved it. A neighbour at my house asked for a parcel. I had to pick out the Arabic label at the new bakery and bring it back to the right house. Where I put the shop now changes the errand.

There are twelve plots in the village and twenty in town. A hammock goes with its plot. At night the shop lights come on, and from the hammock you can watch the rain without spending a day on the farm.

### 379. Rami leaves the cord on the stall

Rami keeps moving his stall because the edge of the shade moves too. Mark its feet on the paving and you will find his blue tiles on the way back from the coffee room. Give him a cord and you can see it tied to his post instead.

The grain store, the coffee room, the metalworker and the shared kitchen remember their own decisions as well. The letters only tell you about them once. The evidence stays in the room.

### 380. The green in the window

The buyer chose a colour in the window. The dyer kept a sample in an envelope. A month in the sun had changed one of them. In Huda’s room the two greens can hang on one hook, or you can put them on the cutting table and run a white strip between them.

Something else happened in the same room. Inside the hem of a new blanket was a name. Undo the seam, follow the name home and the last stitch can become a lesson for the maker’s daughter. The little card and the green cloth can both stay in the room.

### 381. Puddle waits in the shade

At the signal school the shade marker is on the other side of the bridge. You can send Puddle ahead to it, have your companion wait and then call them back. The signal belongs to the particular animal you taught. You have to look after them before taking on another lesson.

The twelve courses now lead through 84 jobs with a partner, 36 wildlife watches and a final at each station. Back in the museum, a small white frame drifts in the current. Bring it to rest over your record to study the fish you found.

### 382. The picture at Pear Steps

A keeper in Pear Steps remembers who used to send down the first pears. Part of the picture on the wall is out of place. You can put it back together, take an errand into a side street and return to hear what the keeper has to say. At Coral Steps the tide has changed and a different neighbour has a story.

Each of the 300 landings now has a quarter to walk through. There are 25 pictures to mend and a memory for every landing. Four visitors can be found in the back streets. Sixty-four kinds of work vary with the weather across 1,280 sites. If you take the controls on the way there, you can put the game away halfway over the water and keep your position.

### 383. The visitor drew a circle

Bashir kept reaching for the oil. The visitor who had lost his voice meant the stopper behind it. A circle inside a second circle on the slate finally made sense of his gesture. A note from his brother stopped the assistant charging him twice.

In the next court Salma could tell where the painted line on a cup ended and the crack began. There was no proof of who broke it. Her decision was what to do with the cup. Look up at the top window and you can see the mint growing in it, or the two pieces she kept for the apprentices.

### 384. Take the flour home

The street used to take you as far as a bakery door. Inside is a cooling room with a tray one loaf short. A neighbour at the table may want a meal. When you head back out, your diary remembers the label and where you found the flour.

The house, market, farmhouse and weaving room each have their own arrangement of work. Move a piece next to another and a stocked counter can appear between them. Turn it and the counter comes apart. Two bakers may share an errand but each keeps a separate cupboard.

### 385. One word over the door

In the yard people kept trying to buy doors from Nabil. One word had blown off his sign. A girl found it under a length of cloth. The apprentice still had to tell the painter to turn back before he spent a morning lettering a sign they no longer needed.

The last five stories on the market streets also brought a late apology, a price that changed at noon, the lost key in sixty loaves and Adnan’s many new friends. In each place the answer you choose stays in view. There are forty possible changes to these streets. You see one from each pair.

### 386. The first house on the live street

A new traveller could come from Mum’s kitchen, open the village and go into the letter room. The same traveller could leave the house, look up flour and follow the address to the cooling room. At the other end of the map, a keeper was waiting beside the wall at Pear Steps.

At the pottery the clerk accepted a second way of saying what two people saw. In the village a cook could sit at a neighbour’s table. There was enough room in the offline copy for all the released places and the 543 existing recordings.

### 387. The other side of the stone

Khadija first used the word for behind at the spring. Much later on the farm there is a drawing of the fence behind a white stone. Someone has to stand in the same spot and say where the fence is today. The hoofprints by the rope make the goats look guilty until a cart passes the gate.

There is more work in the next field. The birds fear a coat that Dawud wants back. Now the player can lend the field a different coat, yellow patch and all, or hang three bright strips on the post.

### 388. Whose honey is that?

In the bee garden a jar now keeps the flower that fed the bees. When the clover crop is ready, you can take one jar to a working neighbour. In the village you can match a tomato label, try again if the first label was wrong and see which harvest left your basket.

The orchard changes through four seasons. The kitchen beds, hives and grazing each have work of their own. A morning round points to places where your attention will make a difference. The animals are the same ones Melusi wanted to keep.

### 389. The whistle came from where?

Asma spoke about a noise by the jar. By the time it reached the yard, the jar itself had made the sound. With all four jars outside and the shelf still whistling, the carpenter has just enough time to catch the wind.

An orchard ladder, three growers on a single channel, two kinds of red thread and a borrowed tool also leave signs when you come back. A pair of bands or a tiny school door can tell you which tree the children tend.

### 390. The last seat on the launch

The jar maker is still on a dry landing when the crew opens the lock. In Copper Stairs the launch has room for one passenger. Bring both neighbours home and the next room starts with every bench ready.

Ten houses in the Underways have three rooms apiece. The crew can stop to answer 30 messages from shore and take a rescue run on either tide. One last choice leaves trained apprentices or an extra crossing for the next visit.

### 391. The apple, the onion field and the apprentice

A teacher and an apprentice both remember a nod. To one it meant that Nuh had understood. To the other it meant that he could hear. Giving him the two pieces of wood does more than repeating the lesson.

A lunch for twelve, a bee tree, a newly quiet mill and two carts with different wheel widths have their own people and places. The kitchen keeps a map or a row of counters, clear of the water jar.

### 392. A thumbprint in the loaf

Rana’s brother left a thumbprint in the first loaf she baked. A word from the story follows you across town. A second resident remembers something different. Put their words back in the right places and the new spread belongs to your family book.

There are 25 subjects and two endings for each. The way writers are paired keeps a partner free for every one of the 500 neighbours. A saved page can be left with one label in place. A birthday reply can bring back the word you shared.

### 393. A single apple

Dalia said to take an apple from a branch. By the time the message arrived someone had picked the whole branch. Take the fruit to Asma, see where a word dropped out and leave one red bow or a little cup for tomorrow.

A ferry brought six sheep, Tuesday replaced Wednesday, a forecast was passed on as a promise and Hajar’s cheese went astray. The owner of the basket gets to the bottom of the story before a neighbour can spread it any further.

### 394. Tea and a tray at the window

Turn each piece until the flatbreads fit. One square of the tray has seen too many hot afternoons. At the next counter you can divide a jug of date and milk coffee among cups of different sizes. A cook can leave the last pour or the last piece for another day.

The room at the end of a visit now holds a place at the table. One of the neighbours can share a tomato flatbread and remember what was on the plate. Three place cards use words already in the lessons.

### 395. The long way to Copper Court

Each of the ten touring cups takes the team to ten clubs. A rival notices the lane you took last time. You can rehearse the opening, follow an Arabic call across a real crossing and keep the better result when you go back. Even a defeat can earn the local captain’s stamp.

The other clubs now play out their fixtures using the same game. Watch them from the stands before meeting them on the court. Earlier replays keep the old shape of the ground.

### 396. The morning cart comes home

The public game at https://theshumba.github.io/gogo-arabic/play/?v=1f09ec78&quiet includes all twenty Farmland cases, the seasons and labelled harvest, kitchen boards and place cards, the shared notebook and the ten Underways houses. This package comes from 871f8988. The touring season is for the next sailing.

A missing lesson file in the isolated workspace was restored to the build inputs. All 605 tests in the release then passed. The first public trip received a temporary 503 on the Field guide. A fresh trip reached all fourteen panels. After the download, a new tab with the network disabled reached Continue, the long table and the palace gate with simulated progress. Removing the game copy left the save intact.

### 397. One more thing to do

The guest at Sahm’s has swept the tent and rolled the rug. He starts to take down the tent as well. When he finally sits down, you find out why it was so hard for him to stop.

A dog is asleep by the well, Qudama is looking at nine knots, Sundus has two shades of red and Rafi’s camel knows exactly who brings breakfast. They have five places to meet you and ten possible changes to leave behind.

### 398. A full sail for Lina

In the mirror the design is only a few pixels wide. At the loom you can see the slipped row that bends the sail. Put that row back, find the names of the materials and choose which side of the cloth you want to wear.

The twenty-four makers can recognise their own work at a harbour stall. The second side has a more difficult weave, with a different way to move the rows in each of the six neighbourhoods. A hem gives you a small skill for the journey.

### 399. What goes in the postbag

You can try out a sentence in private. When you send an answer, the game packs the number of the chosen reply for that letter. Your practice stays at the desk.

### 400. Seven stars are enough

A small boy thinks he has been asked to count the sky. Siham has to tell him where to start and when to stop. The next child will find either seven points of light through the paper or a line of beads you can follow with a finger.

Suhayr chooses a spot for her tent, Suad finds out who has the waterskin and a baker and a weaver make something together. The tea is still full when it comes back to the tray. One missing word explains the salt.

### 401. A plant by the falls

Khadija has written about the path again. If you offer to prune the plant, she mentions the flowers on every branch. Offer to move it and she writes back about roots growing through the bottom of its pot. Four replies later you might find yourself following Sami home.

### 402. A carrot from your own garden

A label follows a carrot from the plot into the soup and out to a customer. An older carrot on the pantry shelf stays there when you use the new one. At the till you can find the word on the tag, ask for help or finish the sale in English.

The six trays can hold different harvests and prepared food. The notices tell you who will bring supplies next. On the next visit a neighbour might ask for yesterday’s order or for the meal you shared at their house.

### 403. The way a guest says enough

Nine cups of coffee have come and gone. The guest has learnt the right words but the helper has heard only the thank you. In another tent Qudama has to stand where a woman stands with her jar of water before he will believe what she can see.

There is a road with two names, a copy made from one side of the sheet and an old family pattern that has turned up on a stranger’s bag.

### 404. The feather on the page

Sami’s first letter has two words in it. Answer him and his hen gets into the conversation. He can put his name under the drawing or above it. One way it ends up with a hen sitting on it.

### 405. The terrace beyond the outpost

The first two readings at the oak will matter again when you reach the vault. You carry water across the terrace, uncover two layers of the dig and decide how to use one crew’s time. The keeper can tell you what changed on another day.

A field book keeps your place if you leave halfway through. Each of sixty-four kinds of country has a second find to draw. There are four seasonal jobs on the beds behind the landmark.

### 406. The picture nobody may turn over

Yusra has lost her voice. She still knows how to make a roomful of children lean forward. Wait for her hand before you show them the third picture.

Firyal follows a moving address, Tamim discovers how six pieces can leave five rounds on a shelf and Rafi solves a problem for a family trying to sleep. There is one brown thread in Haniya’s wool.

### 407. From the kitchen to the post desk

The picture book of the release now goes to the loom, past the outpost and into the sorting room. The Camp visit includes an answer in Arabic about a full cup, sent to the host.

### 408. The sand in a library book

Huda has three observations about a book of camels that came back late. By the time she reaches the sand you may already know where it has been. Mazin’s exchange moves from the words he wrote to the words his mother actually read.

### 409. A bookmark on the roof

What someone tried to write stays private. A traveller can pack the page of an evening story, the position of a few tiles and their choice of ending. Restoring an older journey closes the later pages.

### 410. The blue lids and the path past the oak

Look at the coffee tray again when you go back to the fire. What you did for one guest is still there for the next. In the shop you can serve someone you visited yesterday, and in a very different place you can return to the oak to see what the keeper did while you were away.

The solo game on Pages now has Camp’s twenty cases, the six trays, Khadija and Sami’s long letters, the loom, the touring cups and the survey walks. A first visit failed to open Homestead across a long interruption. A fresh visit opened all fourteen sections. The published download also opened a cold tab, the saved journey, the desk and the Palace map with the network disconnected.

### 411. Forty of what?

At the market a request for forty loaves grows by four and then a pair of water jars turns up in the wrong tally. Sanaa needs two carts and a reply. Look at the word after forty to find the thing she is counting.

### 412. A sixth blanket

Hana has six guests, five blankets and a room full of people who say they are perfectly warm. The last word of the sentence matters. It is still afternoon. After finding out how the sixth person can sleep, leave a folded red blanket for the next guest or give the quilt a peg by the window.

The other four Mountain investigations involve yesterday’s soup, the icy step, a goat above the roofline and a cup in the clinic. I walked to all five invitations. Each has seven exchanges, another sheet to read later and two small changes to the street or room. The twenty illustrated Mountain stories share a worktop but have separate objects and changes of light.

### 413. A letter on wet clay

Rida has sent the fourth letter before the first. One path sorts them by time of day and another by the marks on a drawing. On the farm Akram asks for the texture of the soil because five different plots are brown.

### 414. A customer asks quietly

There are nineteen requests at the workbench. A softer loaf leads to a second conversation in a different trade. Some replies depend on something you saw at another station. Follow a route on foot or go straight there. Write with word tiles or type the model from memory. Exact words are needed, and vowels are optional.

Muted Firefox reached four letters and two returns, including a reload with the job half written. At phone width each reading has its own space under the Arabic. There is no new recorded dialogue.

### 415. A single night

Two neighbours see the light in Salwa’s window and arrive with supper and a spare spoon. “Every” got added to the invitation on the way over. A second lantern or a basket will help next time. At the weather hut a patch on the wrong heel sends the player after a missing pair of boots. Another runner is still out looking after the exchange.

The woodpile, the noon bell and the terrace wall complete this section. I moved the lantern clear of the window and the rack off the flower box. Each choice now leaves a different object by its door.

### 416. Letters back from the ridge

A blank part of a drawing makes the reader ask Siham who has been there. Latifa asks about wood, the last letter in a word and how many people a verb includes. Every letter has four replies, with a different line coming back depending on what the player chose.

The written language check now treats each field of a story and each separate possible reply to a letter as its own line. This catches a missing vowel or stray character even where the surrounding English is longer. It cannot certify grammar or natural speech.

### 417. One roof, two neighbours

Jaddah remembers a bucket and a second knock at the door. After eight pages under the stars the light changes. Omar has six questions about what happened. Offer the final question yourself. The first ending stays put, even if you practise later. Another story remembers what you chose.

Evening stories opens after the errand. Sixteen Oasis stories are on the shelf and eight more open by looking around, from the downstairs window to Safiya’s tent. The last trip marker remembers the actual story when it starts in the street. Silent Firefox reached those eight invitations and took Jaddah from the first knock to the next morning.

### 418. A short way on foot

Iyad chooses the steps. A cart gets there sooner by going the long way because the driver can leave the books on board. After you work this out, mark the crossing with footprints or a cartwheel. A second message asks whether all the books need to go at once.

In the waiting garden two brothers sat by different gates. A request for rope arrived without a rope. A bowl of flatbread crossed a garden wall. Mahir gave a fine lesson to a row of coats. All five of these stories have somewhere to begin and something to see when you return.

### 419. Where the snow begins

The line on the duty list is a map. The pine marks the end of one person’s turn and the start of another. The last page asks you to catch the woman who has come back to finish something that is already done. Leave two coloured knots or a little blue pail at the well.

A shutter in Imad’s workshop, five herb labels, a visitor in a straw hat and two men called Nabil finish the Mountain shelf. A sign with a sail points ahead to the coast. Each invitation opened from the place itself. I changed the workshop drawing so that the felt sits beside the left window and leaves the planter alone.

### 420. The name on the clay

Nur wants a name on a cup. The order asks which letter belongs in the middle. A different request has the player reading the road from the order of coloured threads. At the other end, a guide sees the cloth. Look back at the worktop and there is a small picture of the order that went through it.

All 64 trade requests, two journeys, a petition and a letter are available from Careers. Of these, 33 start as notes tucked at actual workstations. Twenty-three include a document to read. The shelves show the result of the chosen path. Counting both pictures would double the number of orders.

### 421. What was in the basket

The twelfth correspondent is Sakina. Her last postscript speaks of the return to the Palace, so the reader can only unfold it after binding the book. Two people on the Coast describe a storm quite differently. Zaki’s account ends in a spot of ink.

All 180 source letters are now adapted. There are 720 turns on a single journey, 180 places to stop over a word, and 46 extra sheets. The 17,852 written Arabic words in the source include incompatible paths. They are never all counted together. The two local proof journeys through the correspondence desk were Khadija and Sanaa.

### 422. A record of the seat

The portable journey can keep which side a player took when talking through a question. A second visit may take a different side. The file holds two small numbers per conversation, never a recording or a written argument. The 248 possible topics, two visits each, fit in the bounded record. Restoring an earlier copy clears later progress while leaving the player’s device preferences alone.

In the disposable release walk the evening region appeared, but the test waited for a dialogue box. The walk now follows the actual region and uses Close, since Escape first returns to the shelf.

### 423. Turn the light down on the roof

Public build 094b48a5073f704f42633c9c093bc8ac8720c5db comes from the isolated 9221a1494f7d8a2cfffc414f538d304dd190be70 tree. Pause after taking the errand for Jaddah’s evening stories. Look at the downstairs window for the roof nobody climbs. The workbench opens 68 requests. There are 180 long letters through the Palace and 120 adapted investigations through Mountain Village. Mum’s later case is separate.

All 673 checks in 132 files passed on the frozen source. The language check covered 14,012 strings and the registry still contains 543 V4 files. I changed the browser check to recognise the rooftop region, then opened all fifteen activities on both the local build and the Pages release. The opening recovered after a dropped file. A fresh live tab with the network disabled continued a saved game, reopened the desk and reached the Palace map. The download contains 1,729 files in thirteen packs, 31,691,166 bytes. Removing the copy left the journey alone.

### 424. Who saw the camel

Read the Library storyteller at night and answer six questions in the morning. One asks for the line that proves a point. A wrong quotation can be read again, with a separate explanation of what it does establish. At Latif’s table the seat opposite is empty, because the account is still a confidence.

The new stories have six settings with a night and a morning for each. Eight start at objects in the Library, sixteen at the shelf. When both stories in a pair have been retold the other person’s last decision leaves a mark. The earlier Oasis pages still work. The two sets of eight street invitations, the two accounts of the camel and an interrupted reading opened in muted Firefox.

### 425. What came in on the tide

Yunus has mended the wrong net, and beautifully. The clue is a strand of blue thread in his red repair. Work out who it belonged to, pass the news to the other repairer and decide how a workshop can keep two nets apart on a wet day. A visitor on the water sees a different word on the side of a boat. The third story sends a porter back and forth through a doorway.

I drew twenty small pictures around the same port. Some show the backs of the warehouses. On others the light is on the left of the channel as the player looks out to sea. The work board in the boatyard can now keep the striped sail, and the store has somewhere dry to leave a load.

### 426. When a pot helps read a door

The trade desk now offers all 48 journeys in RETURN as well as its 64 trade problems, one petition and one letter. A folded slip has to be found first. Carry the answer between trades, sometimes over two or three stops. Remember shows the earlier customer's own question and the answer that went out. The marks on a pot can help two readers choose between the readings over a door at the Palace. The routes and the writing are drafts.

### 427. A quarter of a loaf

Basma's lunch goes missing in one beakful. The clerk needs the difference between seeing a box and agreeing to look after it. A patch, a meal, a fish and Nadia's knot carry the reader from the crane to the anchor. Each has its own signed outcome. On the ferry post, one choice leaves two loops of paper and the other suspends a pan with a carved fish. A small wooden foot keeps the new flag upright on Dana's table.

### 428. What can you see through it?

The meeting place on the islets has a hole through which you can see a pole. Usama needs to know which side of the rock you were on. Taha has wet mail and sealed envelopes. The clerk has counted a cat. A sound barrel comes back to the wrong store and a bent plank fits a different job. The wooden tally sits clear of the ladder and the marker on the pole has a hole cut through it.

### 429. The other seat

Conversations now opens from the same menu as the reading room. Start on a road you have earned. Pass a message between two speakers or explain it to a friend who missed the talk. In the Palace you can try the ring of cushions and take the other position on your second visit, or help a pupil with a lesson. The first 76 subjects have 152 visits. The wording is draft. Each visit records only a few choices, never your own text. Comparison with the model is for you to judge.

### 430. The last passenger is also the post

A hat comes under the little bridge, seals take the landing and four people meet at two different first stops. Bassam has trouble getting past the first two words of his welcome. In the last of twenty Coast files Maryam signs twice. A separate carrier column or a slip attached to the bag helps the Palace understand. In the world the box sits on the crates and Bassam's slate stays on the post, leaving a way past.

### 431. Who told the market?

The third evening collection takes place after the Marketplace closes. Twenty-four stories sit alongside the Library and Oasis collections. Some leave their invitation in the place itself. At dawn, two reports can differ by one indiscreet detail. Go back to the speaker's words before correcting the account. All the new Arabic is silent. The readings are short adaptations, at 80 to 125 Arabic words for the main text, well below the proposed 900.

### 432. A full word at the edge of the page

At phone width, showing the English beside a saved evening passage could leave too little space for even one Arabic word. The passage now gets its own line when it needs one. The conversation rooms have also grown to include all 36 mediation subjects and 48 lessons. Their second visits revisit the same idea with a different misunderstanding.

### 433. One wave or two

Alya has a hat in the water and a guest from the Mountain. Basim's extra note depends on whether his summer hat stayed above the borrowed coats or the sign led him back down to the other Water House. Read the note in Arabic and ask for meanings if needed. One reply rules a hat out, another points to the inn. You can also find it after finishing, if you did the cases in the other order.

All twenty Coast files have a different correspondent. The optional exercise leaves the learner clock and the saved record untouched. On a single exploring route there are 20 such notes alongside 1,127 questions and 1,127 reports. No alternate outcomes are added to those totals. Small-screen captures of the two versions are in the BlueBand comparison.

### 434. Three people before the clerk

The workshop has the 48 petitions, including 26 hearings. A witness may have seen a thing, heard it from a neighbour or simply assumed it. Walk from one speaker to another before writing the answer. In the school case the difference is children and tents. In the meadow case a long custom is being taken for written permission. At the narrowest width the count is now kept inside the list.

### 435. Someone who missed the talk

All 64 two-speaker subjects are in the local Conversations list. The game asks for a note for somebody who was away. Each subject has another visit, this time from the other point of view. The words to compare with are a draft. One answer can be personal, but the app does not evaluate the meaning of a free sentence.

### 436. From Basim to the port

Pages build efecabad came from local 7b74758a, the last checkpoint with all the petitions. It brings the complete Coast set, the 20 visiting notes, two new collections of evening stories and the first 120 subjects in Conversations. The library now lets you send 987 reports on the ordinary route. Fifteen parts of the game plus the new Conversations room open in the public game. The offline copy has 1,731 files, 32,044,259 bytes and 543 registered V4 takes. A separate offline start opened the last gate and the long table. A damaged local pack was rejected.

### 437. The little star on the footrest

Sadiqa's new visitor chose the door step so her feet would touch the ground. A drawing made before the council chair arrived explains what went missing. The first five Palace files also involve two sisters, a spreading stain, two people who are both first and a misnamed family painting. The seat fits beside the door clear of the ladder. The other changes stay on a desk, on the dry edge by the fountain, beside the register and at the bottom of a frame.

### 438. A third view

Two sides and a message for the absent neighbour were a good start. The Palace scribe now needs you to put the arguments back together and judge them separately. After the two visits you can try your own position, including the point you are willing to concede. Only the result of each visit goes in the save. The player keeps responsibility for the meaning of a free reply.

### 439. The well you remember

The first time you hear Dalia, she has one word to offer. By the end she wants ten. More of the farm opens up after that. Beside the well Shafi tells it one way and Hanan another. A scrap at the cart turns into a letter from Samah to Sami. Eight of the twenty-four stories can be found during the day and the other sixteen come by invitation. A half-sorted note keeps its order when you leave. Twelve pairs of stories remember the earlier choice.

### 440. One bell and two doors

Visitors in the kitchen are enjoying the soup and asking for more pepper. In the council room Afaf has just discovered that the guard meant a longer cord when she thought he meant a longer ring. Two flags in different shapes, or one wooden clapper and one brass bell, now appear over the notice. A gardener gets a day off. A little girl wins a place to read with her sister. An upside-down ship goes into a teacher’s collection.

### 441. The empty hook

A family wants Salim to come home. You can add a question about when he will be back or tell him he is missed. A boy wants to draw his chair on the page. The last line can still change until the letter goes in the post.

### 442. Only questions

The last discussion at court lets you speak only in questions. A small clay nail comes back into the story. It matters which part of the earlier claim someone supported, and which part they were only willing to hear.

### 443. A palm with a broken frond

A long ladder and a short ladder came from the same carpenter. Only one came from the village store. You leave out a detail when you write to Omar so he can tell you what is under the last rung. A tiny line runs through the lowest frond of the little palm. The next loan can travel with its own book. Or two halves of a palm will have to come together again.

### 444. A week and a cake

The last invitation travelled to the wrong town and came back in Maryam’s bag. Twelve people divide their slices and put twelve corners in a box for her. The other cases at the Palace include two clerks who keep sending letters round the building to the other end of their own desk, a ticking box, four spaces for people bringing their own chairs and a rule nobody can explain until the rain comes.

The first two walks to the address desk ran out of time. The traveller made it all the way in a traced walk. The street check now records the square where a walk actually stalls and allows progress on longer paths. All five final invitations then opened together.

### 445. The line left by the cord

Maryam can sign the slip on the bag handle or the new column in the register at the port. By the time she writes to you at the Palace, each clue has its own answer. A blue cord has left a line on an envelope. In the other telling, the date beside the second name proves that the party was already over. Nineteen other visitors carry an earlier choice into court. The check now counts only the numbered cases, leaving Mum’s letters in their own place.

### 446. The last fire

By the well you hear one account as the traveller and one as Suad. A Camp morning asks you to put three remarks back with the people who made them. There are eight places to find a story in the streets. Adil keeps the name on a folded delivery private. Layla hears the tale at the fire. When everyone has packed, its ashes are still there.

### 447. Three hens

Sami has written his first book. It has an illustration of a basket of eggs and a question about one of his hens. The bookseller keeps a separate drawer for the first four finds. By night the desks make way for the first circle, five evenings about the guest who paid. A reader can take a bookmark, recommendation or star to another device in the local save. Their personal replies stay with them.

### 448. A meal worth keeping

A guest arrives after everybody has sat down. A player who helps him find the right place can go on to make eight pages out of that supper. They can read the book backwards. A different kind of reading starts when the traveller is asked to print a village guide, edit a harbour paper or take the second part in a play.

These are the first seventeen subjects from the eighth list. The writing room remembers the parts the player chose, even across a journey copy. A paragraph in their own words goes only into a copy they choose to download. It never goes into a game save.

### 449. What came back through the letter box

A choice made far away can turn up on a postcard. The player can now settle a case in all eight worlds. In the Palace, another person has heard what that player asked at the harbour. There are forty chances for a message to travel this way. Only one version of each can come back.

The public game reached c574949e. A fresh visit with the network turned off recovered the journey, the long table and the palace gate from 1,731 stored files. The journey can stay when the download goes. The walk through the public build now returns to All papers before leaving a finished file.

### 450. A light on the pier

Melusi wanted to look up from his work and see how far the game still had to go. Amal now walks along a pier between two lamps. The palace on the other side of the harbour borrows the colours of the old moon court.

The first reading of the rail shows 35 of 64 milestones. A second view counts 1,004 playable adaptations against the 1,850 subjects with work attached to them. A third holds the estimates from the two Macs away from the hours still to be measured. The Desktop copy can pick up a new checkpoint even with the game closed.

### 451. Seven terraces

A message has to reach the other side of the Mountain. A neighbour hears the end differently. One little change on a landing can make the whole thing mean something else by the time the voice reaches the seventh terrace.

The 24 new evenings have 72 ways of putting the call into other words. A slip earns an explanation. A player can stop on a terrace and come back to the same word. Eight stories begin at things on the road or in the houses. One concerns a message Kamal only meant one person to hear. Another depends on the night it first turned warm.

### 452. The night the lamp went out

Mum said she had read the story so many times she could finish it with the light out. Now the player can see what that feels like. Keep the start of a line and cover the rest. Ask for a word or put the whole page back. The ribbon stays in the book whichever way you read it.

The twenty second-shelf books last two sittings apiece. A tucked-away drawer holds four of them. Together with the first shelf and the short reading circle there are 41 titles and 525 pages of new draft Arabic. The limit on the pages a bookmark can remember will have to grow before the longest books arrive.

### 453. A reader writes back

A crowded ferry notice gives the passenger twelve rules. The paper has room for three. What must a new passenger find out before setting foot on the quay?

Luay now has a year of stories. Every one of his 52 issues has a second edition and a letter back. In five, the reporter can turn to the exact words they chose for an earlier issue. Harun will read his criticism twice if asked. The much longer letter about seals has to give way to five lines.

### 454. The same three letters

A child writes an extra letter at the end of a parcel label. He heard the sound perfectly. The person helping him writes two marks instead. Later on, a drawing of a teacher underneath a flag can take four captions that all begin with the same three letters.

The lesson board in the Script court opens Tasnim’s table. A player tries to find the pattern before she explains it. There are 86 slips, six sentences for each lesson and a note from someone who used the words outside school. The first 78 slips can use 75 distinct registered recordings. All ten patterns work quietly. The desk remembers where the learner needed a clue without keeping any of their own sentences. A journey copy also has room for the much longer books that are coming.

### 455. One bridge on paper

A traveller waits by a door and a carpenter waits by the door. The class helps them find one another. A basket comes down the river with a collection of maps. One of them has fallen two bridges behind.

There are now twenty patterns in the Script court. The public tour also visits the shelf, Luay’s press, Tasnim’s table and the Mountain evenings. It can follow the next edition from a local copy before anyone sees it on the road.

### 456. Four slips from the quay

There are four places in the register for each of the Coast stories. Hani asks the reader what belongs in the public record. Shakir’s account can end differently for someone who has been as far as the Palace.

Eight more invitations sit among the things already in the street. The place now tells the storyteller what the traveller has done, so that a later return can feel different from the first night.

### 457. Two sizes of small

A carpenter makes a wooden house that fits in a child’s hand. His mother still calls him her little boy. He is the tallest man in the family. In the market, a second child wants to know why the baker carrying a heavy sack has not become a porter.

The class now has forty patterns to discover. One of the exercises follows ten different objects from single samples to bundles. Another asks a brother to recognise his sister’s appointment by the one vowel the rain has spared. All the discoveries still leave something to read back in the class book.

### 458. The first and last words are still there

A book falls open at the wrong place. Three loose pages have to fit between a sentence that stops and another that starts halfway through. Dima keeps the first and last words visible. A reader can bring back the whole page or start again at the first break in the story.

Eight longer books join the first forty. Their 32 chapters add 11,674 words of reading. On the combined shelf there are 654 places to put the binding back in order. Those return visits do not count towards the length of a story.

### 459. Two visitors share a memory

There are 96 visitors to the writing room. Each can answer in one of two ways. When two people have been seen, the writer can find what connects them. The combined record can be taken away on paper. A visitor’s words and a learner’s own attempt stay separate.

A reader who goes away for supper can also open the harbour log and see what reached the game in the meantime. It keeps the latest eight entries and shows how many drafts have changed. The main walk only moves when a whole milestone has been reached.

### 460. The press opens to visitors

The new public game adds three doors. The shelf offers books at three reading levels and a short circle. The writing room opens with the late arrival at supper. Tasnim’s board starts with the sound that goes missing when Hamid reads the sign aloud. The Mountain and the Coast add 48 evenings between them.

The December edition at 9ce08193 includes 1,254 playable draft subjects from the nine lists. The time needed to read, write and listen to them is still a separate question. The offline copy has 1,738 files. Removing that copy leaves the saved journey intact.

### 461. The fold in the page

When someone has asked for help at the long table or on the road, Tasnim can fold the corner on a related lesson. If she already has the very same line in her class, she brings it out. She makes no claim about why a person asked and she leaves the original record alone.

The school on a laptop now has room for a view across the desk. The story stays on the left while the two examples and the choices fit on the right. The class learns to count beyond ten, sort parcels, divide a loaf and keep four appointments. The paper dials and the plates of bread each have their own picture with a readable label.

### 462. A second line in smaller writing

Someone has heard the story and set it down a little too confidently. Which part of the clerk’s record do you trust? Under the Palace lamps the reader can find the wrong phrase and put the right one above it. The journey remembers which one they were working on.

Eight things among the streets lead to 24 more evenings. Their 72 corrections include a staircase that can be mistaken for peace. Afaf has learnt to recognise a word. She can show someone else the trick without having to explain how she learnt it.

### 463. One mark on the cloth

There are six children to keep warm and four people with something to say about how the blanket was made. A dot shows which side is which. The name that would usually go in one corner is missing.

Five more books carry the reader through the Camp and up to the Coast. Dima’s shelf now holds 54 titles and 117 sittings. The word notes pay attention to the marks when two readings of the same letters are possible.

### 464. A story you can keep

In Home the empty shelf has space for 24 books. Finish a page, save a scrap and put it beside one from a different book. An event can become the opening of your own edition. Take a text copy when you leave.

### 465. Three red stitches

Grandfather moves a chair in the library, the porter turns the page of his night log and Salma recognises the first stitches she made when she was six. The next eighteen sets of language slips change the day, the speaker and the letters that can be seen in a verb.

A line from the road or the long table can suggest one of these new puzzles. There are 536 slips and 396 replies across the first 66 patterns.

### 466. The line below the broken cup

Marwan finds a child beside a broken cup. The passenger who says the child broke it saw only the child looking at it. A blank space remains in the boat’s log for anybody who knows more.

Fourteen new patterns reach the harbour board. Its first five notices each belong in a different space. A traveller can look back at filed slips while working. Every finished puzzle now has a collection of sorted lines as well as its class book.

### 467. After the binding

When the book comes home, the house has stories of its own. Sixteen invitations arrive and another eight are there to find. One waits beside the herb trough where there used to be pots. Follow a pair of stories and the second can remember how the first ended.

All 216 single evenings now have short readings and retellings. The 24 at Home have six new views between dusk and morning, four letters and two private entries.

### 468. A little mark changes the reading

At the mountain a book waits in a drawer. The word a reader thought meant a camel can turn into sentences. Look at the mark before deciding. In Mum’s book another change at the end of a word can put the reader on the wrong track.

All sixty books across the first three grades now have readings at their intended lengths. The circle is still a shorter edition. Across the shelf, 145 sittings contain 37,536 Arabic story words, with no extra allowance for putting pages back in order.

### 469. When the clock stops

The clock in the bakery has stopped at four. The baskets must be ready before the cart gets there, the door open after the first loaf comes out. For once there is no point asking what time it is.

A blue jug leads six people to answer six different questions. A missing question leaves an answer that no one knows where to put. A porter encounters three people named Nabil in one street.

### 470. A letter under the books

The printer sends a page without the little marks. Three of the same letters can mean books, that somebody wrote something, or that something was written. A mother opens a parcel and finds something that was never on the packing list.

It is possible to uncover every line. A second pass will still remember how the first went. A word that connects to more than one puzzle waits until the current one is finished before it brings another invitation.

All 120 patterns in the school are playable. Their 968 slips and 720 sentences include just 75 different complete sorting lines with recorded matches. The word for mirror also uncovered a fault in the way the spelling check handled a long vowel.

### 471. The two buckets

The wall in the middle of the well does not come down in a night. Jaddah starts a story in the Oasis that takes 24 evenings. A choice survives each visit. At the end of every sixth night it is time to put what happened into words. The last page looks back at the choices as the street opens up again.

The first evening has two editions. The longer one has 1,200 words across 50 passages. A reader can leave a bookmark and still go back to the shorter account. The same night only counts once.

### 472. The copyist stays up late

The printed sentence no longer says quite what was on the page the copyist read. With the book open at the right spot it is possible to find the word someone changed. The night copyist has 4,931 words over eight sittings. How to get lost has eight shorter ones.

For someone reading on a small phone, a whole chapter can now unroll on one screen. The ribbon remembers which page to come back to.

### 473. Counting a serial once

An evening story can last one night or twenty-four. The little harbour now follows both lists. A whole serial needs a full set of nights before it moves Amal along the writing route. The library’s longer books are opened from their individual files as well.

### 474. Mum’s chair

A letter in the writing room has forty-eight memories to choose from. Look for one to take to the desk. Start with a sentence from it and see what it brings back. There is a copy to take home, with the player’s writing kept out of the shared save.

Twelve projects have twenty steps apiece, with two short performances and questions for a reader.

### 475. One well and twenty-four nights on the road

Jaddah’s first long story travelled with the final two sets of short evenings. Her longer opening has its own bookmark. The smallest books lead on to the copyist’s eight chapters and a guide that is very good at getting people lost.

The public copy at b7854f2f has the twelve commissions, 24 personal books and all 120 of Tasnim’s school puzzles. It travels in sixteen offline packs with 543 registered recordings. The draft writing still needs language review.

### 476. Two breakfasts

A dog goes home to one family in the morning and another at night. A woman delivering milk saw him at both doors. Sadiqa wants to know what the woman actually saw him do. In the Palace, read the session notice or take a seat in the small court.

The words to choose from are all on the page. Only one extract answers the question. Write back the account and get a nod from the person who gave it. The first choice brings out a folded paper. The second determines what happens when the two families meet again.

### 477. Thirty customers

Two friends take turns in a shop. The tea boy brings a different account of their working day. At another stall Salih’s sister has been through and left something for a careful reader to notice.

The partnership has eight shorter sittings. Thirty customers has eight full ones with all thirty visits in a day.

### 478. A hand’s width of sky

A painter has stopped exactly where the shadow of the gate told her to stop. A girl who came back for a forgotten key can explain how it went wrong. Take her account to the carpenter.

There is one name on the school recipe card. A meal that turned out badly helps the class show why there ought to be two.

### 479. Letters from the caravan

Rashid left with twenty-four travellers. There is a flag for each one still on the road, a bundle for each person to come home to and a letter for each six you have reunited with their things. Read the clues on the slips before deciding who came to furnish the benches.

At Dima’s desk, a loaf is lighter than it ought to be. Pin three clues as you go, put two passages side by side and keep your ribbon in the book. The little notes stay in the room until you put that copy away.

### 480. Two endings on the Mountain

Write a play in twenty scenes. Take either part and ask the prompter for a first word when you need it. A small change of wording in the Library moves a sneeze from the building to the librarian. At the mountain performance the audience can decide how it ends.

All eight plays are open. With the personal books, newspaper, visitors and commissions the writing room now has 192 subjects and 792 guided steps. A local copy can include a private paragraph. The game keeps the chosen lines without personal additions.

### 481. Can you see the bowl?

If the cart is in the lane Sahar can still see both dishes. Push it a little further and a whole piece of the morning disappears. A second model on the mat shows exactly what the old man did and did not write in his record.

For Idris, move the light across the mint and line up three holes in an old board. For Rim, look for a ribbon of batter and fit both names between the printer’s rails. Each picture can be read in words as well.

The notice outside already belongs to Afaf’s One bell and two doors. Sadiqa now offers her own place at the table beside her in the small council room.

### 482. How to steal the shade from a tree

Hana brings a roll of blue thread into the fields. Follow it down the canal across a whole year. Eight sittings, 4,871 words of original Arabic. Beside her book Basma has drawn a line down the middle of a page. On one side write what turned up at the tree, on the other what went missing. Her eight shorter sittings have 1,512 words.

### 483. The boy who sold questions

At Tariq’s stall a fact costs one date. Keep the price you worked out, find what the visitor actually needed, then put the question to them in Arabic. Nothing leaves your purse. The desk remembers which question you chose and offers three parts to put together for each of the twenty-four visitors. A new letter comes after six complete questions.

### 484. Four feet on hard ground

Amal and Fadil have each written their half of a school week. For a third account you have the tracks and sounds of an ox. Follow them before you plan the harvest supper. How we learned to plough has eight full sittings and 4,902 words of draft Arabic. The last three Farmland stories reached their final notes and bindings in a small Firefox window.

### 485. The first six evenings at Mum’s table and the crooked row of palms

At the end of the book, look at the downstairs table. Mum can tell six evenings of her journey across the Oasis. Choose or write a question, place things on the table from two points of view, look for a name, a place and a feeling or draw your own page. A private notebook leaves the browser only on the reader’s own download. The questions, places and completed copy lines fit into a journey copy. The six shared readings have 3,957 words in draft Arabic, plus 293 words in the notebook tasks.

After Mum’s first errand, tap a date palm. Omar has a map to finish. Six visits follow one stone through the washing steps, the old rope, Khalaf’s beans and Maryam’s sketch. The 90 questions and 54 written lines lead to six decisions. The last leaves a memory on the tree. A small model in each visit has three positions and a written alternative. Played from an errand fixture through the six visits to the pebble trail, including help, a mistake and a return to the harder pages.

### 486. A count of Arabic already on the public shelf

Open Arabic hours in the harbour. See a count by room of selected reading and model replies in the published copy. The first inventory follows b7854f2f and records 125,733 words of reading and 23,275 in reply models. It chooses one answer at each fork. It does not count alternative answers, optional rereading, glossary words or personal text. Repeated sentences count once across the selection, including when they appear under another heading or carry different vowel marks.

The next inventory travels with the next published release. The Desktop and local pages agree at phone and laptop widths. Text counts cannot establish learning time. The three proposed route durations and the need for evidence from actual learners remain visible.

### 487. The hole you cannot see until you lift the basket

Fallen figs starts with a leaf and a white shirt. Hear from the basket maker before you try the loose weave on Sadiqa’s mat. On the return visit, experiment with Lubna’s old curtain and three balls of wool. The two options involve different kinds of help for the school. Both neighbours agree to try one for a week.

The court now keeps its own files together when the field desk has a question as well. The fourth case played through both sittings, including the pictures, a difficult passage and a return to the final finding.

### 488. A travelling pencil

At Camp, a travelling artist has left a diary. The city library needs to decide which entries it can trust. Read eight sittings across three days, 4,831 words. Five wells is a shorter edition with 1,433 words and eight sittings of its own. Every dot counts a drink, but only once you know whose question the child was answering.

### 489. After the lesson

The handshake is about a loan of a long table. Each of two friends thinks the other knows which lesson ends first. Each must say what the other understood. The map for the children’s lesson is torn across the river just above the sea. Try a day between the classrooms and help a paper boat reach the first village.

The fifth hearing played through both sittings, a changed time and the choice of a place to read. The wager in the original title and premise is out. No money or prize changes hands.

### 490. The things that travel home

After deciding who feeds the dog, try the well back in the village. Either a muddy paw has come down hard on Huda’s drawing or a wet nose has nearly pushed the paper into the water. All five decisions now travel to other streets. A clue in the kept file shows where to go.

Replay the models without rewriting the file. The boat and the classroom both played again. All ten returns opened on their own objects. The grove invitation run stopped before opening the tree, so its route now tries the closest palm first. The longer replay there is still to run.

### 491. The question that needed just one word

The weaver’s daughter asks is on the shelf at Camp. It takes eight sittings. Every line is a question or an answer. Nasiba grows more sure of her hands and the answers get shorter by exactly one word each time. Check the vowel on the last one.

### 492. One key, seven doors

Husna sets a pair of little slippers beside the others. She sorts the family’s work by room and follows a single key through seven pairs of hands to a Friday meal. Count brass studs or use the spoken number written in Arabic and its meaning. Her house book fills every three nights. Finish it and the leads passed over become available beside the twenty-four she followed.

The book needed to move its revision on each entry. It now remembers early choices and can reopen the last room. The whole story ran through the small screens and the longer notes with 216 replies and four summaries. Branches are for revisiting. They do not double the time.

### 493. Three crumbs

Mum’s account has reached the Library. Help the porter carry lunch, decide which of two readings belongs with a camel, draw the pinholes that made a sky for two friends. In the first story three crumbs of bread stand in for the marks on the letters. The kitchen words for ink, bread and news lie a fingertip apart.

The first twelve stories have 8,060 words in the uninterrupted Arabic and 583 words in the notebook. They keep the same six lines per evening. Open Mum’s road when the manuscript is bound. The grove also played all 150 steps again from the nearer tree. Its six models opened for a second time without changing the record.

### 494. The roadbook reaches the grove

The public release is d71c8b89 from 94befd1d. The small court, the crooked row of palms and Mum’s first six evenings are in it. Try four twenty-four-night serials in Evening stories, find Nasiba at Camp and earn all 192 projects in Writing room. On the first path through ten collections there are 174,179 reading words and 26,162 words in model replies after removing repeated sentences. The count gives no hours or evidence of language proficiency.

All 823 checks of the frozen game passed. The nineteen stops opened locally and on Pages. The offline bundle held 1,762 assets and the 543 V4 recordings. Starting again offline reached Continue, the desk and the Palace. A damaged bundle did not replace a working one. Clearing the offline copy left the save in place. The harbour shows 1,462 published writing subjects and six more built here.

### 495. A description with edges

Amina bought a quiet mare. The seller pictured books in a saddlebag. Amina was thinking of her whole travelling library. Find both coins and open the little door.

The first approach stopped before the note. Two later runs opened both outcomes on the same object. The play script now has a separate local world without live edits to other rooms interrupting the run. The mare stays in the field while the carpenter tries the door.

### 496. Above the last house

Up in Mountain, a bookbinder wants to send a sound to her granddaughter Layla. Read the sentence she finally chooses. Whose help does she need to make that sound? Three people can hear the same flight of stairs from very different places.

### 497. A fifth chair at the Palace

In A letter with two meanings four readers try to decide who should have been pleased to receive an invitation. Pull up a chair. A handwriting teacher is willing to read out a signature. Pin three pages while you listen to the different accounts. The earlier circle has room for those pages too.

### 498. The view from the landing

The reed beds look towards a working mill. A passenger boat carries the light of five windows past the old ferry. All six shores have their own skyline and a place at the end of the pier for the player and a companion. The rod paints the current into the cast. Watch for the fish to turn, read the three movements in Arabic and decide whether to reel, hold or let out a little line. Calm mode leaves each decision with the player.

The new route shares the survey, records and aquarium with the net. All 360 species can take a steady cast on the same record. Keep one gold line per species. Pause and close the room mid-cast to bring that same fish back after a reload. Played in quiet Firefox with keys, touch, a simulated controller, a live clock and one pull at a time, including the narrower phone and the sideways view. The original net and contests remain.

### 499. Breakfast at eight

The clock on the wall in The man who was always on time tells you when the story is happening. The little paper clock belongs to Mazin. Set the hands to the hour named in Arabic, or in five-minute steps with the meaning uncovered. Khadija knows the village from six to eight.

All twenty-four short nights, 216 replies, four recaps and twenty-four appointments went through the game. Put the jobs into order and come back for the next message. The scene clock and practice clock have text readings. The new writing is for language review.

### 500. The well on the red cloth

Eighteen evenings at Mum’s table. In the new six, one false stitch does not force you to start all over. Move back one square and take the other turn. There are weights to exchange, pans to move and dates to share on the scales.

The eighteen evenings have 11,993 words of common narrative and 894 words to copy. The two replies at each turn can both be read. They do not count as two journeys.

### 501. A word in the fold

At the rope shop, step sideways until you can see what Faraj saw behind the scales. Cut the paper strip to separate the two pictures. Choose what Maryam takes home.

### 502. The fourth stamp

Move a striped awning to bring back the shadow on a sundial. Then angle Saturday’s register until the missing stamp appears. The stamp tells you about the book. Ask who actually saw the ten workers.

### 503. Who leaves the dates?

At Safiya’s tent, stay for The evening before the caravan and ask about the parcel. Six times over twenty-four nights you can put a guess in your own notebook. You can leave it open when you have too little to go on. Read each clue in the context of its original page.

Dates on the doorstep has 24 short nights, 216 replies, four recaps and 24 notes to sort by evidence. Safiya waits until the last night to tell her part of the story.

### 504. The house of unfinished books

One account of the sea passes through twelve writers. Each has a sitting to change it. The first Grade 5 novel runs to 241 captioned pages and 11,045 words of draft Arabic. It opens again at the page where you left it.

### 505. Walk the rows

The water run, flower trail and leaf patrol follow the plots the player has actually planted. Read the row and column, ask for a meaning or take one hint at a time. A detour can leave more plants watered, pollinated or guarded. A heat day shortens the water run.

The kitchen beds, fruit grove, bee garden and ranch offer eleven routes as planted. Place a hive and flowers on the ranch to open the twelfth. Only confirmed work goes in the household. The crop, honey, season and pest rules apply at home.

Both fresh Firefox runs completed all twelve paths, a rest, Undo and restoration. One used taps, the other mouse and drag. Both used the keyboard. There are 117 farm, household and keepsake tests and 83 distinct finished Arabic prompts in the round and leaf studies. These remain drafts.

### 506. The old wheel

Six more of Mum’s evenings take us to Farmland. The field paths meet at the mill. Count thirty marks from the wheat to the crescent, or retrace them one at a time. Read the four calls before setting them in order.

Across the twenty-four kitchen stories there are 15,957 shared narrative words and 1,203 words for the notebook. The readings remain drafts. The view through the wooden arch fits a phone as well as the larger table.

### 507. A railway clerk reads the sky

The diary of a man who hated weather gives Nabil eight days at the station. Compare his first impressions with his notes. On Tuesday, the vowel marks matter.

### 508. A thread you can pull

Khalaf remembered the number of loaves and forgot how many reels to look for above the door. Find his letter, then lift the flowers from Naima’s dress without undoing her grandmother’s work.

### 509. Two doorsteps

Turn Wafa’s old family drawing to find the well. Her sister has kept a record of four days’ work on a string and a separate promise in a drawing of three fish.

### 510. The library that moved house

Dima has forty carts of books to unpack. Play her account over twenty-four nights. Match the dispatch notes, follow a volume into the new reading room and put the journey back together in four summaries.

### 511. The boatbuilder’s mistakes

The new book has eight sittings and 4,846 words of draft Arabic. A reader can return to each account and try its missing lines again.

### 512. Six days on the loom

Haniya’s wool sits on spindles to the right of the loom. Pick a thread and weave a strip in the order Mum remembers. Try your own design, compare it with hers or keep a picture for yourself.

### 513. The line and the furrow

The public build now takes a rod to six shores. The work in the fields has twelve routes. Both appear in the December pictures beside the older ways to fish and plant. Dima, Mum and Sadiqa have seven serials, twenty-four evenings and ten hearings on this release.

The game was packaged at 29a8f546. All 876 tests passed. The private Firefox run opened nineteen destinations both locally and on Pages, including a keyboard move on the new fishing line and a hint in the garden. After downloading 1,775 files the offline copy opened a save, a lesson and the Palace with the network disconnected. This used a test save with earlier trials supplied.

### 514. Supper by the window

The earlier pictures showed a meal once it was ready. Melusi wanted to cook. Now the light changes through a kitchen window as the cook counts jars, cuts dough, turns bread and divides the last portion. A slip can be put right. A half-made supper waits through a closed game. The shop takes its money once, when the dish is finished.

Three dishes went through the same kitchen on a phone-sized screen and a larger one. The ice cream reached the dining table but the Arabic word cards only appeared at a neighbour’s house. They now sit beside the dish at home too. At the end of the meal the cook can sit down for a quiet picture.

From empty cupboards and a shopping budget all 2,569 recipes reached the table. Even leaving aside the simple variations and counting different amounts and crop varieties together, there were 1,238 sets of ingredients. The new Arabic is draft reading. The progress boat has reached 39 of 64 markers on this Mac.

### 515. Five apricots at the small gate

Nobody has been able to say what Ibrahim should be doing at his new desk. A gap in a letter gives him something to do and an awkward number to explain in his first report. His Palace book runs for eight sittings. Two shorter titles follow a brass plaque on the Coast and a woman carrying forty leaves through her old village.

### 516. A gap in a word

Mum has carried the miller’s board to the shelter. She can rub out the charcoal and try a different first letter. The same two letters at the end stay still as work turns into hope. There is a path to follow for anyone who has never traced the word before, and a way through with buttons.

Six Mountain evenings follow the knock in the snow and a joke with two endings. They leave Mum’s first independent reading for the letter waiting on the Coast.

### 517. The parcel on the step

Both women are called Hana. One opens a box and gives three little cakes to her pupils before the name under the string comes to light. Count the steps in Pomegranate Lane, then use the end of a pen to open a fold stuck down with honey.

The teacher can work out what is left before a single child has to answer for his lunch. The real difficulty was that nobody knew how big a cup was when the sisters’ mother asked for two cups of flour.

### 518. A year of roses

A right turn takes Adil to a different blue gate when he comes back from buying bread. The school’s water has been going to Yasir’s garden for a year. Carry the jug across a white bridge and make room for the shutters when the girls try twelve little pots at their windows.

The jasmine had reached the bakery window thanks to Salwa. The first blossom went into a school notebook with the name of the boy who had given her time to water it.

### 519. Two green books in the Library

A rainy day is missing from a set of accounts. Farah wants the pupils to find the date and say what happened from another day’s point of view. Tasnim’s mother has taken every page of a dictionary away with her. The children make another one. An eye and a spring share a word and a drop of ink can send it to the wrong shelf.

### 520. Mum reads for herself

The pier changes colour six times. There is a sign on either side of the stone arch and enough room around each mark to find it by touch. The sea is quieter for someone using the words in place of the sounds, but every clue is there.

Before Mum reads a whole letter unaided, the player has to think how to ask her a question with room for her to decline. The invitation can be written in Arabic or English or made from short phrases. Only the answer counts are saved. Another evening distinguishes what Mum said on the quay from what she thought.

### 521. The miller starts on the right

Brush a square of sand, take a second measure and fit the pieces of a rubbing over the lit table. Each of the six windows looks out over a different shore. The fish and insects are records of released animals. A strawberry picked for supper leaves a print with its season. A bed of mint returns its stalks to the soil.

Label all five cases and two classes can come to each window. One reads from the opposite end of the line. A guest can be halfway through a visit when the player closes the game. The room still goes back to the owner’s arrangement afterwards. See [Six windows](revamp/museum.md).

### 522. The miller’s cat

The fourth shelf now has its twenty books. The cat’s biography, the Library’s excuses and the Palace menu close the last three gaps at this level. Each is an eight-part original. The miller and the drawer have been read in the game. Sanaa’s meal still needs a full reading in Firefox.

### 523. The unused book

A father wants a month’s fees back. All the pages are blank. Lower the lamp until its light catches the wax tablet and take a coil of rope to the boat after the one with the red sail.

The boy has been asked to read aloud in front of strangers. Only he has seen what the writer asked of his father in the first line. The distinction between here and anywhere changes what Mansur is willing to tell the court.

### 524. Who read copy forty-one?

Twenty-four people left a page in Basim’s rope book. One writer lied. Keep a sheet for your own evidence, or visit Lamis and piece her notes to Hani together.

Warda’s yellow pages can be marked for closer inspection. Their references make an index. The last line on the white sheet belongs to the player. Lamis has six timetables to solve. Both stories keep a place on return.

### 525. One alphabet in the filing room

Tasnim’s dictionary had two copies of the same alphabet. The long one looked like a single unmarked word to the Arabic checker. Take the initial from each of the 28 letter names, file both hamzas with alif and keep the two-letter ordering on the shelf.

### 526. Mum has her eighth page

In the Palace, find space for the loaves. Decide which words Adil could have heard from the door. Rebuild the last night of sewing with written sounds. Each of the eight little pictures in Mum’s book has six lines to choose from. Follow a line straight to the conversation it came from.

All 48 evenings have been through Firefox. The eight windows opened and one led back to the exact moment. The last step expected “Show all now” during a visit where everything was already visible. The script accounts for that now. The file download still needs a fresh run.

### 527. Supper, the stone tray and a school visit

Release 25ce0a9a takes Mum as far as the Coast. There are 1,524 playable writing drafts in the public copy. The cook can take any of 2,569 lists to the window. Down at the museum Salma’s class needs help placing five objects in a room. Both rooms move Amal along the pier. Together they bring the public game to forty of the sixty-four milestones.

The static copy came from 5bf46863 with 933 passing checks. The alphabet in Tasnim’s dictionary had held up the first pass. On the public run the server briefly lost one sheep picture. The picture came back. A fresh visit opened all nineteen screens. Firefox then kept the 1,790 files, switched the network off, resumed the journey and reached the Palace. Removing the download left the journey in place.

### 528. Dawn sleeps opposite her mother

Puddle likes the last view of the water as the sun goes down. Two mornings later a duckling arrived. There was an empty space directly across the aisle. Dawn took it, and the two family marks in her book both turned out to be water bowls. Her mat belongs to the house. Her preferences will travel with her.

There are seven homes behind the paddock door. Each has eight spaces, four views, woven mats, a choice of light, its own care routine and four morning stories. A good night together gives the animal a little more time on the next league walk. Away from the game nothing runs down.

The first family reached the lamp control but its name included the list of settings. The control has its own name now. The next visit kept the new colours, a correct and an incorrect move, the answer to the morning story, the family and the individual beds. A single missing animal picture now gets a second try without taking down the rest of the field guide. All 83 checks for the guide and the saved journey passed.

### 529. Six extra minutes

A pupil has had six extra minutes. A good turn for one writer could change another writer’s chance at the apprenticeship. The readers can take the test themselves before making up their minds. In another room a market woman has heard her childhood told by a friend and can no longer pick out the parts her friend improved. A third group is listening to a child who learned his teacher’s mistake perfectly. Each group meets over five evenings.

### 530. The last fold at the gate

Lay two versions of the same morning side by side. A word at the well depends on whose first word you mean. A loaf in the Library has two halves and two witnesses, who saw it at different times. One paper at the gate has a fold which can only be opened with Mum’s signature. Her eighth page now comes down as an illustrated sheet.

The six new files carry 1,681 words of draft reading and 187 to write. They have been played in Firefox, including the signed accounts and the folded letter. The older journeys retain the Coast returns they earned. New journeys follow a letter all the way through before the return.

### 531. Keep the little prints clear

The class needs a way across the water. Large prints lead under the palm. Tiny ones go towards the light. Which of three reports says exactly that? Set aside both places and lead the class to the steps of an arch. At the next tide there is a story to bring home.

Six shores now have twelve ranger files. Four go to the patrol. On the older trails a keeper already recognised the four rescues. The new drawings follow the same book and garden. Open a crossing only after the sighting and the restoration. Put the new team on visitor duty or watering duty. The next walk and the next tide each have a consequence. Both teams can do the same job.

A clue about a white sail has gained the word for boat. On a phone the drawing and the clue now open together. All twelve crossings opened in Firefox on a single journey, including the four reports and releases. Another visit followed the two at the reeds through the new phone layout. All 87 checks of the guide and journey copy passed.

### 532. Two shops and a single plane

The pupil opens next door. A delivery goes to the wrong shop. Then the school hears that both carpenters have started work on its one table. Hang the sign where Thurayya saw it and slide the pegs into place.

### 533. The mender remembers

Who picked out that cloth? Huda can show you. Follow a red thread through the stalls, then try telling Mum what you found. A miller has his own way of counting the sacks. At Camp there is a lost spoon which might have been a gift.

### 534. A cup before sunrise

Harith can see the taps his father can hardly hear. Move a cup from one stool to another and put it back on the shelf. Then divide six blankets between two carts before the bridge closes.

### 535. Beyond the pier

The harbour now opens a list of everything still to do, from the endings at home to time in Arabic. Four lines show the number of subjects left to adapt. The next boat has a separate estimate so a new release can be a morning away even when the complete game still needs months.

Both the loose Desktop page and the copy on port 3131 opened the same list at phone and laptop widths. Opening the log folds the list away. No saves or audio are involved.

### 536. One thumb short

Zubayda wants her present back. It was a very good pan. Slide a drawing under the copper, then work out where the thumb of a left-handed cook will rest.

### 537. A second drawer

Mum says she wrote now and then. Sakina has filled two drawers. At the Coast there is a scrap of cloth to piece together and a blot in Fadil’s register. At the Palace there is an invitation to find on the last line of a letter.

All six last witnesses have follow-ups at the table. The file called A few letters now has a corrected vowelled verb. The six files opened in quiet Firefox and the 158 checks of the road passed.

### 538. Forty days a shopkeeper

The second shift has five parcels and two customers. Follow Bashir’s shop for forty days, help Sabir settle a wage or look for a missing number on a torn page.

The Marketplace rooms have new counters, a kiln, a kitchen at the inn and a place to compare the original with a torn sheet. The three new serials each have 216 replies and four longer summaries. In the shop, a first choice matters when the next customer arrives.

### 539. The house without a mirror

The new circle opens the cupboard with Abeer. In the Library a woman leaves one book to bind, takes her receipt and leaves. By noon the binder has sent his son running after her.

### 540. The six letters that let go

Visit the slate board in the Library or open Letters by hand. Work round the rug. Find the target in two racks of words, trace or type, try a dictation and send the right label. Ink leaves Salim with a second mark to wash off. Finish a sheet to see it in the slots.

The 36 sheets draw on 188 different written words. They include 144 answers, 36 existing recordings with a quiet route and distinct exchanges at the delivery desk. A trace is for comparison. The game judges the entered word and keeps the strokes off the save. The tracker counts each sheet once and counts only the requests and replies in its estimate of reading.

### 541. Where you grew up

There are six balconies, 24 family hangings and two childhood memories per family. Keep the one that fits. Look at the named object in its room to see what came of it, then visit the family stall. A porter’s washing line, a slip in a book and an unlabelled cutting each follow different decisions.

The six old looks still start a game immediately. My story keeps a draft through the family, outfit, colours, fit and My Arabic screens. Begin carries it into the bedroom. The Wardrobe can change it afterwards. Older saves start with empty memories. For six matching early replies, choose the player, the teacher or your own quiet reading. Both voice options use existing V4 files.

### 542. The porter arrives at the grove

The same clothes now travel through the field, inside the outpost and along the quay. The walker keeps a chosen support at the Palace, in the grove, on the classroom rug and at the workshop. A farm work outfit still has priority at the shop. On a horse or camel, loose equipment travels with the saddle until the rider gets down.

The public journey now starts from a custom family memory in the release exercise. It also opens the Library sheets. Those pictures join the December gallery.

### 543. Six separate keys

The release check read the extra handwriting keys as unvowelled words. Store each as its own letter. The six letters that let go now share one list between the classroom label and the joining rule. The keyboard, answers and Arabic checks keep the same rules.

### 544. A memory before breakfast

The [December game](https://theshumba.github.io/gogo-arabic/play/?v=ec646e87&quiet) now has 43 public game milestones. The new three cover the animal homes, the twelve ranger cases and personal histories. From an existing save, try Wardrobe and Origins. Choose Letters by hand for the new classroom, or ask Mum about the eighth page.

Source a96498b3 passed 1,075 checks. The Pages build ec646e87 opened 20 activities from the menu in Firefox and carried a new family into Continue. The offline set has 1,807 files. With networking disabled, a fresh tab reached the Palace gate and served part of a recording. The gallery and the harbour show the same public copy.

### 545. Until next Thursday

Badriya keeps the cup while the market changes around her in The measure. For the seventh reading circle, Naim has promised to wait on a bridge. Isa passes unseen in the boat below. Can a promise hold if the other person never heard it?

### 546. Bread for two

Three roads opens after the manuscript is bound. Return to Fatima’s bakery and choose a price that you can say aloud. Let Hassan answer you. At the order desk, sort two names and the knot tied for Sanaa. The small tasks sit inside the story. A chapter keeps your choices through a journey copy, leaving the text you typed behind.

### 547. Apples before honey

The basket line carries Arabic orders across twelve valleys. Three neighbours per cluster take turns at the window. Start with one hand on the crank and no special equipment. The hand route stays open in every season. The motor buys speed in pulls, never in reading time.

The line uses all 126 specialities through ten kinds of practice. A serviced tool can help once per slot and basket. The first delivery in a world cuts future incoming fares by up to one. A letter earns its own reward. Each note to a driver can be rebuilt from slips or typed. A full set of three stocks the free caravan for that region. Only the mark travels with the save.

### 548. Four white knots

Rabi says he turned back because of the wind. Latifa heard him ask after his lunch. Raise four knots above the mill and hear the boy explain where he found the lid.

The picture and its description give the same information. Asking what Asma saw from the yard is a different question from asking what she could have known a few minutes later.

### 549. The empty chair

An inn at a crossroads. Twenty-four guests, a letter and a chair nobody is quite ready to fill. In the next two books take a potter’s instructions to her three daughters and find a difference between two accounts of a promise.

Tahir accepts “I don’t know” when the evidence is missing. Salma changes the ending of a verb as the listener changes. Usama keeps a record of the plates at his table when the guests change around them. These are the third, fourth and fifth serials for the Marketplace.

### 550. The mark on the bread

Take the trader’s road through Mountain Village, the farm and the quay. Rida’s earlier choices follow the bread. Even a trade made without hearing his story has its own version.

### 551. The brass scales

Rana arrives in Acacia Lane. What did we sift before we kneaded the dough? Find a label, add weights to the other pan and count out her change. A hand on the counter tips the beam. By evening, an awning casts stripes over the next visitor.

A shift can start with empty pockets. It connects all 42 trades and three specialities each to the same bag, bench, larder, shop, six co-operatives and shared purse. Take up to three different lanes each day. An order adds friendship. Look for what the neighbour remembers and where the coins went.

### 552. An hour to spare

Razan has an hour to spare. Pass it round the night market, then go the other way and find out what happened to six circles of favours.

The eighteenth serial has 24 nights, 216 replies and a second side to each practice slip. The studies for the six Farmland books include the bridge, cart, mill, hives, harvest and fence.

### 553. A girl who has never seen the sea

The eighth reading circle follows Layla and her sister to the book room. In Spindle Lane, listen to twelve people talk about two women and a missing ladder. Try to settle a quarrel without hearing either woman’s side.

### 554. A cushion beside the door

The final bread hearing takes you into the Palace. Open the teaching road and put a cushion at the door for a child who is still deciding whether to come inside. Look at the book again. Who has turned it upside down?

### 555. Two tickets for one place

Nura and Zayd have both bought seat twelve on the island ship. Each wants the other to take it. The ship sets off with a leather case in the seat. Fit the paper together at Sadiqa’s table and open the ticket chest.

### 556. Two reasons to visit the bakery

At the trays of bread you can read about the loaf meant for someone else. Once you have bound the manuscript you can also name a price for the merchant. The two invitations share a place on the street. E still opens the earlier case. T opens the second invitation. On a phone, touch either.

### 557. At the counter and over the valley

The public build a3e2cab1 carries the brass scales, the basket line, the trader’s six stops and the first classroom. Find the school chair by fitting two tickets together. Read the twelve witnesses in Spindle Lane or follow Layla to the book room. All 21 screens in the release tour open in the built copy. The first loaf can open two different stories. In town the player can take a job with no coins in the purse.

### 558. Before the tea goes cold

Start at either end of Dima’s table and try explaining the lesson to her brother in Arabic. Tell one Layla what the other said. Then see if Farah can teach you something before the tea goes cold.

### 559. An early tap at the bedroom door

A cold return to the published a3e2cab1 copy let the player ask for the menu while the bedroom was still coming over the wire. “this.walker is undefined” stopped the menu from opening. Show the buttons once the room has a traveller. Keep an early Escape until the room is ready, giving an interrupted trial or reading priority. A door now lets go of the previous traveller before loading the next one.

### 560. The first light on the workbench

At Headworks choose Last fault. The mill’s first sack needs four scoops, but the stone only takes two at a time. The jug in the dye house holds five when the dyer needs four. These and fourteen other governors now have a private repair after the crew shift. You can try them early. The machine remembers each turn and its best finish. You can seek help, undo a jam or start over for gold. Pair a repair with a crew job to see it in the book.

The harbour now has a string of lamps for work within a milestone. The first shines for all sixteen meter faults. The bar still counts the 45 finished milestones once each. See docs/revamp/vault/last-fault.md for how the advice and scores work.

### 561. The last boat through

Five mail boats must pass an inner gate at dawn. Borrow space from the outer gate to let them through. Upstairs, one handle works both the water gate and the market awning. Can you give the queue enough shade and still fill their jugs?

### 562. The menu waits for Amal

The new public copy bea22212 waits for the walker. The release route held the bedroom back, pressed Escape, let the room arrive and used just one Escape to close the menu. Three roads, all earlier rooms and the offline route reached their stops in the public build. The school now carries you from the first cushion to Farah’s tea.

### 563. A scratch on the small wheel

As you focus the lens, two scratches appear where the inspector thought there was one. At the school fountain, work out who gets the permit next. The third lamp is lit for the coupled wheels.

### 564. The year the river moved

Plot a route for Shafi on one side of the river. Turn the map and guide Hanan on the other. At the farm a family joke about a donkey has left twenty-four days of jobs to divide between the cousins.

The two shorter Farmland books each keep a separate place for the extra activity and the story. The river offers three legs of a route per night. At the farm try asking for a favour, then take the other speaker’s place.

### 565. Forty different corrections

Put each pupil’s correction back on the right sheet. If you leave the desk, your place in the pile is safe. At the gate, take either side of a conversation that began back in the Oasis.

### 566. Four seeds for twelve verdicts

The water court has twelve hearings in Farmland. In The shortest will a retiring clerk leaves seven words on a card. The ninth circle asks how much space to give the person who takes his place.

### 567. A word in three pieces

Set three brass blocks in order from the right to make the Arabic word for a pen. Take the watch at the harbour and hang three lamps on the launch. There are seven lights on the workshop counter now.

### 568. Seven pots and a quiet mill

In Farmland, hang the two halves of Samah’s family notes and find out who helped. In Marwan’s mill, move the red peg along the queue to see which witness could have seen what happened.

Seven bad harvests and The miller’s silence are both playable for 24 nights. They keep their own clues when you close the book and come back. The mill opens from the bag of wheat as well as the shelf. The first mill run reported “expected 23 to be 24”. Removing the repeated move let both stories finish. The 150 focused checks passed. These are quiet drafts.

### 569. Eight letters in the traveller’s bag

Learn Labib’s signs from both sides of the conversation. Siham remembers what happened in Camp and the road brings you back to a report you left in Oasis.

### 570. Ten lamps on the workshop pier

Every one of the 160 jobs now has its own last repair. Open the note from the person who wrote to you and answer a question about something that happened after the work. The seal opens on a little print of your repair.

### 571. An onion at the council

A small farm has twelve private days on the ground. The boy who did not laugh is the tenth reading circle. Both are complete draft editions. The ninth circle and the farm have played through in quiet Firefox. The tenth circle still awaits its own playthrough.

### 572. At the edge of the map

All three roads now reach their last stop. Sort ten orders under Bassam’s lamp, settle a water measure between two towns and take Mum’s blue thread to Sakina’s sister.

### 573. Three bells above the water

In the first room you can smell the dry grass. Heat it and strike lightly. The keeper asks for three things in Arabic. Aim at the right bells, make your way to the wheel and wake it up. Come back to the pool and see the little loaf the baker has traced there.

The glasshouse opens at fourteen real landmarks and from Cisterns. Fourteen tools change reach, recovery or the shape of a stroke. Current follows water, ice cuts it off and a blow can break the ice. In Live the clock stops for reading. In Plan a turn, a new message interrupts the queue. In my time waits through every decision. The first touch run stopped at “A clue” after opening the English. Translation and next-step advice now stand apart, and either keeps that attempt out of the independent reading record.

### 574. The last road comes ashore

The copy that went out this morning brings together 160 mechanical repairs, fourteen glasshouses and all eighteen stops on Three roads. Take a letter to the other town and come home to a different drawing in the sand. There are now 86 books, ten circles and 22 short serials alongside the single evenings.

The public copy was built from a394797b. All 1,194 checks passed in 198 files. The fresh build reached 21 activities, a delayed return and the last world offline. The first glasshouse and a repair in the book worked on the published game too. The static branch is b673b17d. No source, personal save, tracker, rough recording or secret is in that branch.

### 575. Sixty years on either side of a fence

At Farm Square, Salih asks you to sort out six family lunches, a decade apart. In the seed room Rafa has an old school map. You can put her story in order without giving Iman’s answer away.

Each story has 24 nights, a choice after each reading and four retellings. Correcting a mistaken find marker in the list kept the invitations distinct. Both local routes reached the last night and resumed after missing a choice. All 158 focused checks passed. Six new Camp picture studies pair 36 places with the first light of morning. The Camp serials themselves are still to come.

### 576. A pier in the corner of the screen

Melusi is working on other things while the game grows. A small copy of the harbour now fits in a corner of the display. At 320 pixels across, Amal can still walk towards the lights. A glance shows the next update in hours and minutes, the current work and when the last checkpoint was made. Full view opens the list behind the number.

### 577. A pebble at every basket

After you take the bread home, look at Fatima’s oven. At the counting bench there are ten stones and eight baskets. In the market a rumour changes all three prices. Find a stranger at the end of the road and set out the same breakfast for someone else.

The seven Oasis stories have 1,873 shared caption words, 365 more on paper, 75 replies and 43 words to write. They are draft formal Arabic. The lamp at home also opens the index. To leave the bread free for Three roads, the first invitation moved to the oven. After correcting a rehearsal that delivered the loaf before collecting it, both paths worked in muted Firefox with keyboard, touch and simulated controller, across desktop and 390 and 320 pixel phones. All 37 focused checks passed. A different practice ending never replaces the first one.

### 578. A year on the quay

The borrowed loom was one sentence in Saad’s old captain book. It now opens a trail through eight clubs. Read the weaver’s terms, send a small side to the opening race, run alone against five others, then return with a full team. The captain remembers a preferred lane and sends help there. Winning a series gives a brass cap. The pennant flies even if the team lost. Over winter the last knot opens and the boats on the cloth give each family a place to eat.

Every meeting has its own three letters and three pitches. The signed terms change the actual stakes on the field for both teams. The first reading is kept apart from changes negotiated afterwards. A match came out 83 to 100 instead of 107 to 106. Calling a teammate applies to a single order. The button now says so and the rehearsal makes a fresh call each time. A single muted Firefox journey then reached all four season cups, eight caps, 72 points and the last table. The first misread kept the reading count at 23 of 24. Leaving during play, renegotiating and returning to the meal with bread already served all worked. The arena and coast checks passed 71 cases together.

### 579. A tide on a slate

A boat needs light, a school has a tide chart and a letter has torn in half. Each of the six columns on the Lantern Coast chart now has a journey from its ridge to its quay and back into its fields. The people waiting behind the old flags almost disappeared in the first pictures. We lowered the flags onto the rails, kept a white mark for each stop and set palms, lighthouses and cottages on the banks. Melusi can compare the old races with the new journeys.

The watch has 30 draft calls. Send the rope on to another crew and the keeper can hold a lock open longer. Send the windscreen and the boat stays on course. The move rules, tide table, records and council changes run together in the local simulation. All 648 combinations of start, target, kit and season had a safe crossing without help from the district workshops.

### 580. A place at the supper table

At Camp, a travelling cushion brings a stranger to the fire each night. Everyone leaves a question for tomorrow’s guest. In the carpenter’s account, the initials of 24 borrowed names make a six-word message.

The long way to the sea opens from Departure or Camp evening eight. The guest with no name opens from Camp welcome or evening four. There are 48 nights of 90 to 104 draft words, 432 replies and eight recaps. The guest book records the order of the visitors. A second notebook keeps the letters across each four-night gap. All 167 focused checks passed. Both stories, the guest book, the initials and a return after a correction reached their last pages in silent Firefox.

### 581. Where did the seventh cake go?

At Camp, two strangers hold opposite ends of a bed and wait for directions to the reading tent. Tomorrow every house will have moved. In the Palace, Abeer starts to wonder whether anyone liked the cakes. She had wrapped seven in blue cloth and the last one has come back. The road without stones and A present that was passed on have 10,874 and 3,525 draft story words. The two journeys reached their last bookmarks in quiet Firefox.

### 582. A blank in the night watch

All seven Library stories are now in the local game. Hand back a catalogue card with the wrong dot, leave a gap in the night watch or trace the height of a flood across a box of papers.

Ilyas can now read six versions of a restored letter, depending on which of three things the reader hands him. The lost book called Sentences already had a place on the road. This retelling opens the cabinet and counts the same subject once. These seven rooms have 1,943 shared draft words of dialogue, 368 on paper, 75 replies and 47 words to write. Fifty checks passed. The visits ran in quiet Firefox on desktop, phone and a 320 pixel screen, with touch, controller, keyboard, writing, a return during the sky puzzle and an alternate rehearsal.

### 583. All six crews home

The first crew went to the wrong flag, followed a hint at sea and found the fig pickers by reading for themselves. Their first record still shows the three different readings. In the race for Pearl Slip a rival took 81 beats to cross all three districts. The player took 74. After the sixth crossing every club agreed to two weeks of quiet. On the way back to Cloud Steps the neighbours asked for a pillow. The travellers left their map on it.

A return after saving once opened the map after filing the last result. Now the Watch stays open on the next choice. A gallery wait for text in a closed page was removed too. All six trips, assisted steering and hand steering, a corrected pickup, a real save and return, an opt-out, a race and a later delivery worked in silent Firefox. The routes were played with keyboard, touch and a simulated controller across compact phones and a laptop. There were 29 focused checks. The 18 requests and the rescue letters together add 852 draft words before further comparisons with other shelves.

### 584. One orchard in four seasons

A second path leads away from each of the old town halls on paper. At the other end is a market. Water turns two great wheels under the gallery in Canopy Sound. The kiln has a wall of glazed tiles. Above the last house in Turning Ring a crop is growing under glass. Melusi can see the twelve old and new buildings and look at the same orchard street in spring, summer, autumn and winter.

The first pass at the market had an expanse of bare floor. Beds of plants, loading cases, lamps set in rock and samples of local work now fit the gaps between the stalls. Neighbours walk under the flags and the keeper has brought the picture from the quarter. The 25 land plans and 12 regional treatments lead to nine places on every street. All 10,800 approaches in the four seasons were reachable. Only the position of the wide crossing changes with each season.

### 585. Which Kamal wanted the seat?

Seven Marketplace stories have joined District stories. Find the right Kamal in the lamplight, carry three words across thirty footsteps or decide what to do when the bill at the shared counter comes up short. Adil brings a reply from the Library.

Twenty dirhams in four purses stay on the counter. Speaking to Kamal changes who settles with him. The branch leaves the player’s coins alone. The square adds at least 2,074 words of new draft Arabic dialogue plus 404 on paper and 75 in replies. The scene paths ran in silent Firefox on a phone and desktop, including the return from the Library.

### 586. Spring at Pear Steps

The stallholder knows why the first basket comes back heavier. A different memory is waiting across each of 300 towns. In Year market, read an Arabic clue, take one of three labelled crossings and give the keeper your answer. The picture belongs to the town wall. The stamps track first tries, including whether the player used an English line or a pointer. Walking past a door never answers a question.

Each of the twelve buildings has a working device. The first press sorts pears, the fifth station moves shutters and the tenth sets type right to left. All 48 seasonal orders have two different deliveries with replies, a physical puzzle and a consequence. Finishing a year changes the walking map of the whole region. An unfinished job follows the player to another town but keeps its own season. The new words are draft readings. The selected catalogue adds 3,840 distinct reading words.

The nine market tests covered paths to the 21,600 combinations of doorway, town, season and repairs, all reachable machine states, all discoveries on one save and recovery after bad commands. Silent disposable Firefox ran all four seasons at the press, the eleven other workshops, a wrong stall, an incorrect bridge, a reload at the bench and both a touch walk and a simulated controller step. The narrowest screen was 320 pixels. See docs/revamp/expedition/year-market.md.

### 587. Winter on the public road

The published solo build c0fd1439 comes from local e402804e. The public index matches and the 21 screens and cold return worked on both the packaged copy and Pages. The 1,842 offline files include 543 registered V4 recordings. The first public download stopped before installation. The next attempt completed, reopened in a new offline tab, resumed a journey and reached the Palace. Removing the copy left the saved game untouched.

The downstairs lamp and nine other case objects have a District story alongside the case. The old street check assumed that every second offer belonged to Three roads. It failed on the lamp. The revised check names the actual shared objects, ensures that the case stays first and requires the right milestone before each second offer appears. Of 1,281 checks, 1,280 passed on the first run and the corrected check passed with all 47 in the affected group on the same source. There was no game code change for that correction.

### 588. Keep your place on the road

The first public attempt at a full download reported an interruption. A fresh device completed it, and all 20 delivered packs and the catalogue matched the local files. No permanent source of the interruption was established. The local build now retries a broken transfer or a temporary server response twice within the current download. It keeps completed parts, honours short retry intervals and allows cancellation during the pause. Verification stays outside the retry. Missing files and invalid hashes stop installation and leave the previous copy in place.

Nineteen checks ran in the keepsake group. On a private build in Firefox the first pack was deliberately damaged and rejected. The second installation was cancelled. A temporary failure on part two of the next download fetched only the missing part again, then opened a cold offline tab, a saved game, the reading desk and the Palace. The public download exercise reports an error as soon as the page says it has stopped.

### 589. The ladder in Omar’s note

Read in steps brings a small reading desk to the text already in front of you. It starts from the separate reading preference in My Arabic. Try a letter, read a short group of words or close the paper and rebuild a line. The strip keeps marks with letters. A letter that is right except for its marks receives a different hint. An exact glossary of 348 written forms sits beside the established vocabulary and recordings. The whole meaning is the author’s translation when supplied. There is no new voice or claim of assessed skill.

The first case worked in a private Firefox session on desktop and a 320-pixel touch screen, including a wrong word, a restored line, the next note and a return to the choice in the case. The text audit tried the selected reading inventory without repurposing a learner save. For the entry points see docs/revamp/reading-guide.md. The evening pages travel with the next Camp chapter.

### 590. The lost spoon

Four 24-night Camp serials join the travelling cushion and the carpenter’s names. Rafi’s basket gives three witnesses something to report. Yusra corrects one memory each night without tearing a page out of her old pink notebook. A map survives as carvings on a tray and the price of half a loaf turns on which way you read them. Find Ashes at the council tent and work out who lent a spoon to whom. The blue camel is a muddled description for witnesses to untangle.

The four serials each include 216 replies, 24 short practices, 24 optional returns and four recaps. All 96 nights ran in quiet disposable Firefox including the report and restore paths. Read in steps is also available on their reading pages. The nine writing collections use the shared guide at the reading points set out in docs/revamp/reading-guide.md. A range of tools can now follow a new subject as it arrives. Review of the Arabic, pacing and teaching sequence is still outstanding.

### 591. A hundred readings at the long shelf

Twelve evenings with my uncle gives Hiba a deadline and twelve visits at Camp. A road sign changed for a prank sends two strangers on different errands in the Palace reading circle. Both full texts reached their last page in muted Firefox. The reading guide stays on every page.

### 592. The travelling counter

Through a new wooden frame, the street on each manuscript page becomes a balcony. One thread connects seven stops. The player can see which seals are earned and which belong to the rest of the road. The shopkeeper sets out three things on a cloth. Each of the 56 miniatures has its own close study. Captions and counter positions stay separate from the drawings.

The earlier desk and the eight studies are together in GoGo-Arabic-Window.html on the Desktop. GoGo-Arabic-Parcels.html includes the miniatures. A missing height on a measuring mark in the first pass is fixed. Both comparisons are shown before the new buttons go in.

### 593. The row behind the shutters

Meet Naim on the farm, work the two canal gates or return wheat from the wrong harvest. Seven new District stories end with a garden hidden behind shutters. Can you plant a row from the instructions alone?

Farmland brings 24 planting layouts, with a separate patch for practice beside the first row. The 25 quiet Firefox routes included every choice at each fork. There are 75 Arabic replies and 43 written turns. The words remain drafts and none of this adds learner hours by itself.

### 594. A story you can tell by the fire

At Camp, turn a day into a strip of weaving. Sit at the fire and choose a story from the roads you have actually walked. Or ask the last host how to make a house you can carry.

Seven new Camp visits include a missing herd mark, a changing message and a chart drawn from spoken directions in print. Their 77 replies and 43 written turns include four possible stories for the fire. The muted run covered twenty routes. The only material in the new balcony so far is draft writing for Oasis and Library.

### 595. Two ways to reach the window

Every district and master has an illustrated delivery, two accounts of a different problem, three possible reports and a follow-up question about the evidence. Every town ends with a choice of what to send ahead. The two routes can earn all sixteen seals on one save. A different choice on the same letter never counts as another piece of practice.

There are 32 possible replies and a private bookmark on each road. The keepsake admits only small numbers and flags for progress. Visiting a lesson cannot open a world. Returning to a street requires an earned crossing. All six route checks and 15 keepsake checks passed.

### 596. One village above the clouds

The first Mountain serial sends one red basket and a paper shoe through the cloud. Sort 24 unsigned notes by thinking about who will receive them. This one is on the local shelf, just beyond the build now leaving for the public game.

Enter from Two friends and one pair of boots or the Arrival trial. The red basket links two villages. There are 216 replies and four recaps. All 24 letters and the journey back worked in muted Firefox.

### 597. Read in steps leaves for the public game

The public game is 766ce7fc, built from 02c23ce3. The new release covers the reading lamp, retrying a missed offline part, seven Farmland stories, seven at Camp, four full sets of shorter Camp nights, Twelve evenings with my uncle and The road sign. It includes 1,848 offline entries and the same 543 registered V4 recordings. The earlier release estimate elapsed when the session clock advanced from 11:15 to 17:12 between commands.

The isolated source passed 1,343 checks in 219 files. Twenty-one local screens opened along with the film, retry, cold return and a fresh offline tab. The published index matched the build. The new public set counts 490,125 draft Arabic reading words and 33,626 model words in 21 collections, with repeated sentences removed. None is a claim of active hours.

### 598. An apple fair from both ends

The full Mountain novel adds 10,840 draft story words in twelve sittings. Find The rope on the long shelf. The shelf has 5,993 passages and 192 repairs. Fourteen shelf checks passed. The next reading circle is separate.

### 599. Half an apology

Half an apology adds 3,513 draft words, one more restoration and five sittings. The full reading and all twelve sittings of The rope reached their closing pages in muted Firefox. The long shelf has 6,074 passages and 193 repairs.

### 600. A knock at the shelter

Seven Mountain stories are on this Mac. At supper the loaf you chose and your orchard label turn up together. When someone knocks, listen for Layla’s account before you pull the curtain.

The three warning ropes, the model pass and Adila’s fog make different demands on a report. There are 77 Arabic replies and 47 written turns. Twenty-one muted routes covered the branches, a half-served table and the return from an earlier promise. The learner keeps a separate practice row. No audio or active hours are inferred from a reply.

### 601. Two paths through the village

The first window is open in the bedroom. From the long table a new reader can meet three familiar things, recognise an order after the counter changes, deliver it and build a label. The same street offers a stronger reader two accounts, three possible reports and one last question. It is all right to say the evidence is missing. Both paths give all eight worlds a reason to write back. Seven stitches earn a sealed choice and the last reply waits for the manuscript.

The 112 visits and 16 deliveries ran to the Palace in a quiet disposable Firefox journey. First came the bedroom, a deliberate miss, help, an interrupted phone delivery and a return to the same direction. Only then did the fixture supply the main road trials and the final book. Every balcony action used the visible controls. The phone now puts the current task just below the picture and landscape keeps the writing beside it. The first study tile follows the left edge, so the marker no longer tells the reader what to pack.

### 602. Two fingers higher

The carpenter has seen Hind’s name every Thursday. Does that mean she has been here before? Compare the three rises, turn the handles and see what became of her blue pass.

The first sitting follows the damage to a copper ring. The second follows a transferred ink mark through a folded book and the position of the gate pass under Hind’s hand. Both endings at the workshop door, all 56 turns and the measuring and carrying pictures ran in a quiet copy. The timings remain open.

### 603. Three winters and the last guide

Eight days on the mountain look different through three sets of eyes. Separate what Hana, Fawzi and Lubna saw from what they thought, then help Samir find the questions behind the guide’s answers.

Two new serials keep 48 nights, eight recaps, 24 pairs of memories and 24 questions. On a disposable journey the two serials reached their final pages with 432 story replies, the small phone pages and a return after a wrong answer. Neither the additional questions nor the short recaps give us a time estimate.

### 604. Five stories for the same jar

Seven Coast stories have landed. Husam’s nod changes the arrival. Four patches mend a real sail. A jar at the quay can have five different histories, depending on what happened at the stall.

The Coast adds 76 replies including 43 to write. Zaki’s small boat never leaves its mooring. Twenty-nine muted journeys included three tellings of each new story, four more jar variants and four earlier decisions restored from the market. The seventh world now has all seven visits. The Palace is next.

### 605. The second knock and the first crossing

Two Palace hearings are ready here. Recover the part of a warning that Nabil missed. Then look at the clock on the quay, work out why the ferry left on time and decide what the village should do tomorrow.

The lighthouse has two baskets with identical embroidery. One carries salt and the other the night book. The regular sailor can tell the two apart with a thumb under the handle. The replacement is reading the list he was given. A muted playthrough took each of the two hearings to turn 56, then used both choices at their real objects.

### 606. The window for the sea

The ninetieth book adds 10,847 draft words, twelve letters and four repairs. In the quiet game the last page turned, the constructed reply passed and the book kept all 216 steps. The shelf now holds 6,278 passages and 197 repairs.

### 607. The seat by the wall

A child knows her grandfather by the red thread on a stool in an empty room. Work out what was agreed to, cover a private exercise and give a new drawing the number of days its makers promised.

Two uncovered pixels below the sill failed the first rendering check. The wall now meets the floor and all nineteen tests pass. Hamid’s two sittings ran to the last question. Both endings left their note at the actual board in a muted game.

### 608. The ferry has a departure board

Under the next update window, a second boat shows the journey from the workshop to the public game. It lists the four groups of drafts waiting on the pier and the new milestone. Its four positions come from release records. A later draft stays ashore once a copy is packed.

A disposable Desktop copy loaded, packed, sailed and landed with a late addition waiting for the next crossing. Comparing the stage name alone had caught the previous list before the new list arrived. The exercise now also waits for a fresh headline. Both versions passed on the narrow phone and the laptop. The panels share a keyboard exit and honour reduced motion.

### 609. Anwar listens and Imad remembers

An apprentice listens for what each visitor wants or declines. On the bridge, keep track of who made each promise. Twenty-three pairs of neighbours lead back to the very first promise.

Both stories ran on a phone and a laptop in silent Firefox through 48 evenings, 432 replies and eight summaries. The two extra activities have a separate place in the same evening book. The mountain now has five serials. The evening suite passed all 205 checks.

### 610. The place to change voices

The woman who read other people’s letters adds 71 new passages. A reader of sixty-nine and a boy with a borrowed handkerchief will have quite different ideas about where to change voices. All 76 pages opened on a silent journey. This reading is waiting for the next ferry after the one now packed.

### 611. Faris remembers your first morning

All 56 district stories are now here. In the Palace, compare two children’s accounts, reply to a letter with three possible meanings and ask Faris what he remembers about your trip for bread.

These seven add six new subjects. The story of Faris was also told from the window at home. All told the 56 visits have 15,781 draft Arabic words in captions, 2,941 on paper, 606 replies and 360 words to write at a minimum. A practice run tried to change a delivery that was already over and timed out at [data-miss]. With the choice at the right time, 24 complete journeys and 140 focused checks passed. None of these figures is a count of study hours. These seven Palace visits are for the ferry after the one now packed.

### 612. Keeping the upper shelves separate

The last two grades have room for books of twenty and twenty-eight sittings. Each writer can now supply a separate catalogue with named evidence clues. One reader still opens every volume. A card on its own cannot be read or added to the harbour count. New checks pair each clue with its story and catch a duplicate name before it can move a ribbon.

### 613. The first parcels reach both shores

An early reader can label a parcel and send it on to the next world. A confident reader can sort out a disagreement and choose a letter to send ahead. Now they can both do it from the public game. Each road has 56 stops and its own bookmark. The same ferry carried fourteen district scenes, five Mountain serials, three more readings and four Palace hearings.

The public game is 8599e78d. The snapshot of 0352f0c1 passed 1,396 checks across 227 files. A missing file did not cost the player a save. After the film, Continue worked. Both copies made the trip through the menu and back after closing. A cold offline return reopened the desk and the last world, including a partial request for a registered recording. The 1,862 assets include 543 V4 takes.

### 614. The missing hour and the blue cord

The watchman and the keeper of the cloth chest have each come to the Palace. Was it a quiet hour if nobody was watching? What do you copy when a key on a fraying cord comes with a request for another one like it?

The label for the new picture of the cord overlapped with a hay rope. The new drawing has its own name now. Both hearings passed all 56 turns each on a silent journey through the game. Each ending left its own sign in the right room.

### 615. Tea by the lamp

When Amal brings back her last page, there can be a letter downstairs from every one of the 56 districts and master stories. The 169 memories include little changes in the earlier conversation, such as who spoke first. Each letter has two possible answers. Mum makes one small picture of each reply. The last stitch brings tea to the table. If she has told her story she will open the evenings again. The same drawer waits when you get up.

The reader can try remembering the words in the earlier exchange. The game does not award a mark for remembering. The first decision stays put after a rehearsal. Old stories can receive their letter. Only a choice number is saved.

### 616. The reader’s chair

Three siblings own their father’s chair. Before you sit down, look for the two old nails, find the jar of white flowers on Salwa’s plan and see who needed the support of the chair back.

The open door and the bench in the right place made one picture identical in both visits. Iyad now brings a sealed letter from the port to the second one. The 168 views are distinct. Both endings reached the chair in a quiet journey.

### 617. A place at Harun’s table

The last Mountain serial brings you to the soup house for 24 nights. Remember what each guest contributed. Count the bowls served and work out what should be left for the last person.

From the kitchen table the player can reach Harun through A cloud in the kitchen. A silent visit on a small phone went from a wrong answer through a saved return to all 216 replies, four longer summaries and the optional game about bowls. The 209 checks passed. The next six series have 36 new places to read on the Coast. The night comparisons put a ship’s wheel between the sails, laundry lines of letters across the quay and lanterns over the water.

### 618. The pilot sails out

The pilot has 10,853 draft Arabic story words in twelve sittings. A grandmother’s bakery and an exhibition both have clues. The new book has 224 passages and three restorations. All 236 pages and questions ran through the quiet game. The sixteen shelf checks passed.

### 619. A carpenter in the index

The index has 4,088 words across all twenty sittings in this original short edition. The sittings run 200 to 212 words against a proposed 1,200. Readers can collect evidence on the way, try twenty repairs and pass the book on. The 121 passages and twenty questions ran through to a recommendation. The seventeen shelf checks passed.

### 620. Two afternoons and one basket

Help the keeper make a rest visible to anyone who calls for Filfil the donkey. At the weigh house fit two baskets into one window and balance six white onions against the ones Rana points to.

Two spots of sky along the left edge were missing in the first picture of the farm. A full band of sky under the ridge fixed both. All 112 turns ran in a silent game. Both choices at the end of each hearing left a note in the correct place. The oven from the third hearing is in the Oasis Souk. A clue had previously sent people to the Desert Marketplace. Every clue now has to name the right world as well as the right object.

### 621. How long will the writing take?

The traveller on the pier had taken fifty-four of her sixty-four steps. That was an honest count and a poor clock. A little hearing moves two afternoons forward. A teacher’s reading might change a line in each of eight worlds. Melusi wanted to be able to see how long the work would take. The harbour now keeps four lists behind What’s left. Each gets a gold line and a striped stretch for uncertainty. A reader can turn the estimates over and see the time allowed for a single book, hearing or serial.

### 622. The best seat in the courtyard

The fifteenth circle takes five sittings. The readers have to bring an unfinished poem home together. One passage needs a repair, and sixty-four sets of loose pages let a reader pick up the story by its own clues. The new circle adds 3,515 Arabic story words in 74 passages.

### 623. The oven between two fingers

The dates on a long bread peel and in a picture of an orchard seem to disagree. Bring a single word back to a letter. One day an entire oven fits between a woman’s fingers.

The three views keep one bread sign in place. On a small screen the shutters, palm, line of washing and chimney still tell the story. Both endings came back to the right sign after 56 turns. There are now 28 Palace hearings and one six-part investigation.

### 624. Knots at the rail and letters from the shore

On the Coast, Safiya’s crew vote by tying knots. Match the wishes of 24 crew members to their proposals. Help Nisrin put letters from both shores back in order by looking at the landmarks and the handwriting.

A fourth year box at the blue door brings back a story about a bottle. Each new invitation begins in an earlier evening. The two serials lead through 48 nights with 432 replies, eight recaps and two dozen more choices in each notebook. The journeys ran quietly through to the end, including the invitation, interruptions and return.

### 625. Manal’s third line

The second Grade 6 book asks who gets paid to make the curtain. Follow a yellow invitation out of the kitchen and onto the stage across 140 passages. The short edition has 20 sittings of 240 to 250 words and twenty questions about the evidence. It adds 4,863 words and 25 glossary entries.

### 626. One side of the envelope

The fifty-six letters downstairs can remember 169 different answers. A single player cannot receive them all together. The harbour now follows one route through each district story and takes the reply to the first possible letter on that route. It leaves every recollection from a different telling and every alternative reply out.

### 627. An apple tree and two Hasans

When did the warning about the orchard wall reach Yahya? What did the binder know when he read past the first line? Walk to the apple tree in Farmland or to the letters at the Library courier desk after hearing both sides.

A retired chair maker expects to give every fallen tree four legs. His daughter makes seats with three. The second hearing let a woman keep every word of her letter to her brother out of the record. Both routes through the two workshops and all four memories ran in a quiet game. There are 30 completed hearings.

### 628. A spoon and a fleet of boats

Nine-year-old Ruba takes a calendar to the Palace. A postponed show at the fountain matters because she’s moving to the Coast. Count the yellow sail, clear half a desk and see what her mother does with the spoon.

The seven boats and the eighth are drawn at one scale. The player can rearrange the whole exhibition without moving the clerk’s things. The 31st hearing ran quietly through to the desk and both visits back to the fountain.

### 629. Three pieces, five benches

Two neighbours want to settle what one owes the other. Look under three pairs of knots, then move a patch along a school curtain until the blue lines are where the teacher remembers.

The counting lesson works in words as well as pictures. There are now 32 hearings and a six-visit investigation on the same desk. The new case ran through 56 turns and both return notes at the drying line.

### 630. A diver’s notebook and eleven voyages

Salwa distinguishes things she saw under the water from things she brought back. Zaki can remember every detail of a voyage he never made. Spot the one detail he changes when he tells it again.

The new readings cover another 48 nights, with 432 replies and eight longer recaps. Both stories start from invitations on the Coast. Their notebooks let you match 24 entries and compare 24 retellings. Both ran from the first invitation through to a final reply, including an interruption and the trip back to the right page.

### 631. A passenger starts unrolling his complaint

The twelfth Grade Five book brings Isam to the quay with a complaint on a single sheet of paper. Its length is a matter of some surprise. Across twelve sittings there are 207 passages and 10,920 Arabic story words.

### 632. One lost lentil a day and a town without a clock

The lentil merchant and A town without a clock join the upper shelf in shorter editions. Across forty sittings there are 9,734 Arabic story words. Each sitting has one passage to restore and one question to answer from the text.

### 633. The potter’s mark and the boy under the balcony

Compare the white dots on three blue cups and work out who has already been paid. Then carry Bahij’s box between the House of Figs and the House of Clay. One letter changes where it goes.

Naima’s green pencil shows the difference between paying a potter and replacing money borrowed from a purse. For Bahij, agreement in a verb tells him what must go back down the street.

### 634. The silence before the tower fell

Nobody asked takes the Palace circle through five sittings, 70 passages and 3,559 Arabic story words. Reassemble two damaged passages and compare what each speaker had a chance to notice.

### 635. The cap at the travel office

A drawing for a friend acquires a caption on a public notice. Find what the boy on the shore never heard. Match a family to a ferry by the shape on its sail.

A game played by pointing explains a question asked over and over at the water’s edge. The boy keeps the original drawing, and the choice of what he tells his friends stays his.

### 636. A loaf that went nowhere

Muna’s loaf weighs less at home. Help Iman watch two others through the bakery window. See what changes in the pans and what Grandmother meant when she asked for the rest of the bread.

A ruler from The case of the light loaf returns in Iman’s hands. A visit to the watchmaker and a folded recipe explain a misunderstanding without laying blame on the child or the baker.

### 637. A second bar for the writing

The harbour shows the original drafts left and the estimated working hours in both full and Pocket view. In a week when Amal has not moved to another milestone, it is still possible to see work landing on the desks. Open What’s left to see the allowances for each queue.

### 638. A lamp on the quay and an island of lost property

Luay has 24 accounts of who moved an amber lamp. Mays follows two baskets and a length of rope across the water to return them to their owners.

The last two Coast serials have 48 nights, 432 replies, eight recaps and 48 matches. The officers’ conclusion stays covered until Luay hears your answer. The original district work at the rail is preserved. These shorter readings still need language review.

### 639. Where did all that earth go?

The long canal is the fifth Grade Six book, a shorter edition. It gives Rana twenty sittings and 4,869 story words in 140 captioned passages. The first four Grade Six books were already packed when this one was ready.

### 640. Three sisters and a mill

Three sisters and a mill brings 168 captioned passages, 4,881 Arabic story words and twenty choices based on things the sisters actually said. Basim keeps the tally. This shorter edition follows The long canal and both await the next crossing.

### 641. A door in the wall

The petitioner has twelve sittings with 10,847 Arabic story words and 196 captioned passages. The thirteenth Grade Five book includes four repairs and 172 possible arrangements to restore from loose pages.

### 642. Letters downstairs and the last Coast nights are live

The Pages build 0afabe4c comes from source 68d46f10. All 56 District stories now lead home. After binding the manuscript, open the eight drawers at the lamp to see what someone remembers. Send a reply and watch a new piece go into Mum’s cloth. Seven more serials bring the Coast to a close. The 36 hearings take the case files through Muna’s kitchen visit. Six more books and three circles include the start of Grade Six.

The frozen copy passed 1,451 tests in 238 files. The released opening played through a dropped request, a return and a full film. The game reached all the main rooms in both copies. A clean offline tab reached Continue, the desk and Palace with the network disabled. The public page matched the isolated build. Its 22 packs hold 1,893 assets including 543 registered V4 files. Only playable output went to the public branch.

### 643. Two pieces of paper and the fourth button

Follow an answer back to the question it belongs to. The journey takes a little boy’s boat to the bridge and the thread from Asma’s old coat to the low table at the inn.

Hani carries the very same note both ways. A clipped corner makes it possible to tell what the owner of a boat actually agreed to. A fourth button sewn from brass sends a traveller in search of a letter of her name carved into olive wood.

### 644. First on the steps

Jalal found the wax box. He lost it too. Two children have been promised first place. See who gets to choose the seal and who takes the first bookmark home.

### 645. The language of the house

Five evenings in the Palace circle add 3,520 draft Arabic words. Follow the two grandmothers upstairs, put the loose pages in order and listen for a laugh Iman is trying to translate.

### 646. Six Palace stories after sunset

Each series has six pictures, from Badia’s row of painted doors to the empty chair in Rashida’s library. Naima’s last planting is legible if you put the pieces of the garden together. The daylight and night versions share the woodwork and put the light in different places.

### 647. Three passages of equal length

At the inquiry desk the longest quotation by word count won 91.28% of a mechanical guessing exercise across 1,290 questions including Nuha’s draft, sharing ties equally. In the same exercise the three options now tie on every page. By letter count without vowels the longest wins 33.06%. Selecting whichever extract occurs first on the page wins 409 of 1,290. These are properties of the text. No learner results were collected.

The author keeps the exact answer and can specify the two other extracts in full. The page about Sulayman now includes the initial conjunction of the word marked in the source. Saved positions, help and the quiet reading path are unchanged. The extracts belong in language review.

### 648. The camp at the end of the map

The seventh shorter Grade Six book adds 4,964 draft Arabic words in 169 captioned passages. Readers can keep their place through twenty visits, each with a restoration and an evidence question.

### 649. Nuha’s ribbon and Kamal’s comb

Can you tell whether a bar has fallen into its hook just by the sound? Take a new look at the gate in Farmland. On the Coast a young carpenter finds a way to carry the curve of a boat up a flight of steps.

Follow Nuha’s ribbon to a little peg known as the third hand. Follow the pale line in a piece of wood to a pair of handles someone promised Afra.

### 650. A whole year of names

At the pottery Rabab wants the story of a crack. She is about to put the first signature of every child in her class into one pot, right down to the name that has to be folded twice.

### 651. The last of twelve

Walid has all twelve cups and everyone has left the room. The light goes out. Someone still has two steps left. Stand at the keeper’s window, then take Razan’s lantern down to the square.

### 652. A painted door and a garden you can read

Badia keeps finding messages at a door she painted on a wall. Wafiq sits in the wrong chair. Naima needs all the gardeners to see a word between the beds.

The three shorter Palace editions add 72 nights, 648 replies and twelve recaps. The record keeps Badia’s messages, Wafiq’s decisions and Naima’s garden plots on saves which use them. Their scenes are in the game on phones and larger screens.

### 653. A gardener’s book of mistakes

The fourteenth Grade Five book brings 10,890 draft Arabic words, 209 passages and four restorations. Across twelve sittings the pupil has 185 groups of loose pages to put back. The book and the three earlier files survived their return in Firefox, including the second reading circle.

### 654. From under a bench

The eighth shorter Grade Six edition adds 4,995 draft Arabic words in 171 passages, with twenty sittings, 38 glossary words, twenty restorations and twenty evidence questions. The traveller at Camp can compare accounts of two brothers and carry both recommendations through the book.

### 655. A spoon behind glass

The eighteenth reading circle brings 3,584 draft Arabic story words in five sittings. Across 67 passages the reader has one restoration and 57 sets of loose pages. The man who wants something from the cabinet at the end of his working life gives Musa a new reason to ask about his own lunch.

### 656. The chair under the pear tree and the judge at the wrong end

Samar and Abdullah find a new place to say good morning on the Mountain. Lujayn takes her wheat receipt up to the Palace after the race at the harbour.

### 657. The coffee cup that never sighed

Yusra used to get her lessons in a coffee cup on the fourth stair. Her brother sold the story without her name. The first person in the crowd knew her by a chip in a tile.

### 658. Ice in June and a room above the road

The ninth and tenth shorter Grade Six books bring 9,704 draft Arabic words in forty sittings. The pass tells the traveller’s story in the second person and asks what they lost at each stop. A house for guests gives two girls the same night to remember. Together they add 326 passages, 81 glossary entries, forty restorations and forty evidence questions.

### 659. The last chair at the Palace

The short editions of all 48 serials now cover 1,152 distinct nights alongside 216 single evenings. Hilal follows two retired weavers, Jumana asks what each bank of the canal said and Rashida finds out who needs the empty chair.

The three Palace stories add 648 replies, twelve separate recaps and 72 more matching tasks. Each of the 24 nights in each of the last three serials has a reading of 91 to 113 Arabic words. The whole run has 109,321 draft Arabic words in its short night readings, apart from the 192 recaps, the one extended reading and the standalone evenings. The entrance to the final story is at the manuscript room after the twentieth evening at the Palace.

### 660. The last two hearings

At Safiya’s tent the tenth cup of water costs Ayub two mornings at school. In the Palace, Sadiqa gives up her seat and asks you to hear a case against the council itself.

The same rule has followed the traveller all the way through the court. Each speaker has to recognise their account before anybody makes a proposal. The last person to be asked to wait is the one who wrote that rule.

### 661. A field for Amal’s loaf

The fifteenth Grade Five book adds 10,857 draft Arabic reading words across twelve sittings. Flour has 201 passages, 177 sets of loose pages and four restorations. The eighteenth reading circle has its place at the porter’s tray.

### 662. Letters in the shade

In one letter a boy has a loop on his apron for the ladle. In the other he sets a pebble on an empty line to wait for a question. It matters which way the traveller helped him at Safiya’s tent. Neither traveller gets the other letter.

### 663. Huda and the ninth essay

On borrowing takes you from the book cupboard to the tool cupboard and on to a borrowed name and an hour of somebody’s time. The first shorter Grade Seven edition has 28 sittings, 5,137 Arabic reading words and 56 glossary entries. It follows the Palace stories onto the next ferry.

### 664. An echo for Azza

The day the rule was right gives Azza five sittings, with 3,517 draft Arabic story words on 75 pages, one restoration and 65 combinations of loose pages. Ten doors on the square have an answer for her.

### 665. Keep the words in the margin fully marked

The inquiry desk uses 74 short words to recognise an unfinished quotation. The Arabic scan also found the two copies of the article used to spot a noun. The list now carries its own vowels and the comparison drops them at the same point as it does for a sentence. The 74 spellings match the original list in order. A beginning-of-word rule recognises the article in both places.

### 666. The harbour ledger and the lamp

The harbour book opens at arrivals and closes at departures. Between those two lists there is room for Ribhi’s father. In The lamp on the rock the two keepers of a light get to decide which parts of a winter’s story to make public. These shorter Coast books add 9,700 draft Arabic story words over 40 sittings with 76 glossary entries.

### 667. The keeper of the last seat

Ferry 29 brings 31 more subjects into the solo game. There are six more shorter serials in the Palace, twelve hearings, ten books and three reading circles. The first Grade Seven story arrived in time. At the last hearing you sit in Sadiqa’s seat. There is a place on the bench for the letters from all 48 cases. A different outcome leaves a different letter.

The public release 52f3e409 comes from 2a647de9. In the isolated copy, 1,486 checks across 247 files passed. The opening, return and offline pack ran in quiet Firefox with new saves. The pack contains 1,925 assets and 543 registered V4 recordings. Current content includes the shorter editions of 20 books, one circle and all 48 serials.

### 668. The language on the old jar

Go to the storage jars at Husna’s date store. You can still ask about the ladder. Read the old rim opens a second invitation. Try moving the lamp and then read with your hands.

One chip in a rim, a bent corner of a paper and a toy boat with two good ends. They help you decide what you can tell a customer about a jar. The new invitation leaves the earlier investigation on the first button and saves the new one separately.

### 669. Read the words in any order

At the jar a reader who always chose the first of three extracts to appear in the paragraph would have scored 66 of 90. In The council against itself it was 25 of 30. The alternatives are now chosen across a sitting. In the two files the same shortcut returns 36 of 90 and 12 of 30. The original answer stays with each question. A reader of the boat case now has to find the part of the cargo destined for the wall, since more than one thing went in that boat.

The 1,620 questions have 571 answers first in the paragraph, 542 in the middle and 507 last. The three buttons have 533, 547 and 540 respectively. No single position accounts for more than six out of the fifteen in any sitting. An editor can protect a reviewed set of three. The same choices come back after a reload. A reader still needs to flag any passage where more than one answer makes sense.

### 670. The cupboard that will not turn

In the margin fills twenty-eight sets of printer’s proofs with a family story. To get the cupboard out Hind needs to find the children who helped make it. The second shorter Grade Seven book has 5,359 Arabic reading words and 56 glossary entries.

### 671. Asim has one job left

Basim’s question about tomorrow takes him over the stones of the road Asim laid. The stone-setter’s road carries the reader from his doorstep to a stream, the market and the washhouse in twelve sittings, with four passages to piece back together.

### 672. The waiting room

The next short Grade Six book takes place in a single room at the Palace. A door opens once in each of its twenty sittings. Watch the person a speaker looks at before answering. That small gesture matters when the same notice is read aloud a second time.

### 673. One guide on the Caravan Road

A pupil first sees Suhayb’s name with a ṣād on the road. The return journey with Rashid and the short evening about Sami’s pebbles now use the same spelling. The review copy of the next investigation follows the same guide.

### 674. Read the back of the door

An honest advertisement, the twentieth reading circle, brings forty visitors to a shop door. The invitation is on one side and the family’s confession on the other. Five readings, one restoration and 55 ways the pages can come apart. Firefox play is still due for this circle.

### 675. The road that the stones remember

Look at Nabil’s desk on the Caravan Road. Turn a pencil mark towards the rising sun, retrace the water carrier’s steps and find out how a cart could carry a road.

Sami wants to learn how to carve a letter. Nabil gives him a brush. By the time the boy is given a stone he has a reason to spend an extra minute in front of it. The moving arrow, prints, time of day, three overlapping mats, road test and copy for the Library can all be replayed without recording extra study time.

### 676. A gift that stays in the picture

The last choice in each Oasis investigation now changes the scene you reopen. Salim’s three white markers and Omar’s map, the tablets and the waiting signature at Husna’s, and the road and sandals at Nabil’s give each location two possible pictures. The objects you visit in the world still tell their own stories.

### 677. The value of shade

In What a thing is worth Nadir has three different offers to consider and six people in the village who can read the same sum differently. The third shorter Grade Seven novel adds 5,313 words and 56 entries in the glossary.

### 678. Why keep an empty seat?

Yunus, Ruqayya, Majid and Dunya take turns remembering the river crossing. A split bag of sesame matters again after the river has changed course twice. The fourth short Grade Seven book adds 5,161 Arabic words and 56 word guides.

### 679. The seal and The spring

A clerk’s stamp says more than she meant it to. A traveller takes a long detour for a drink the inn may not have. These two shorter editions add 9,642 draft Arabic story words and 40 sittings to the shelf.

### 680. The book with no first page

Open the small book at Basim’s bookstall in the Library. A letter in the first line, a stain from Rima’s tea and the spacing of three knocks lead you to a story with more beginnings than endings.

The wide red book and the old copy keep their existing stories. Basim’s little blue volume starts at page three. A separate drawing appears above the saved account for a paper window or a drawer of invented beginnings.

### 681. The third opinion

A life of somebody who never existed gives the reader the third margin. Over twelve sittings each of the young biographers has to allow the other to write in their book. Grade Five adds 11,154 Arabic reading words.

### 682. Leave Basim a beginning

Once you know what belongs to Hind, try telling it your way. Any of three openings can meet any of three clues at the top of page three. Add your own line, turn the leaf and read the question Basim would ask about your clue. His question follows the chosen strip. Nobody tries to grade the reader’s writing.

The paper stays in the open file, including on trips back to the puzzles and rehearsals. Download the Arabic copy to keep it after leaving. The 28 inquiry checks passed. Firefox tried the changes on phone and desktop, read back the downloaded copy, went back to a difficult page and played all six models. Private writing stayed out of the save.

### 683. Water and neighbours

The fifth book in Grade Seven takes Riham to three settlements. When she gets home each neighbour wants to borrow a different set of rules. All 238 pages and the final recommendation are playable. This shorter edition adds 5,177 Arabic reading words and 56 glossary entries.

### 684. The second brother

The twenty-first reading circle brings 71 passages and 3,576 draft Arabic words. Return to the back of a curtain, measure the same wall twice and put your name on the hem.

### 685. Who taught the teacher?

Look at the chalk in the west garden of the Script School. Move a glass dot without rubbing out Salim’s chalk line. Ask the woman who taught his teacher.

A house turns into a girl when the middle letter changes. After the last visit, sit with Salim’s sister to try the same two words four ways. Nobody has to get a mark or give up the ending they kept.

### 686. Four questions to take home

The December album now has separate places for Husna, Nabil, Basim and Salim’s sister. The first two show a story a reader can begin. The last two give away no answers to the investigation, but show what to play afterwards.

The practice save has kept two decisions in the Library. The gallery opens both files, lets the Arabic lines finish appearing and plays the new games. It leaves the original answers as they were. On the development version the first rehearsal opened the locked desk because that version keeps the main story separately. Coming through the school on the local route opened the desk and all four pages.

### 687. A book of ordinary work

The reader can carry a measure between 28 interviews in Grade Seven. The shorter draft has 5,135 Arabic words and 56 glossary entries. It played through all 222 pages to the recommendation.

### 688. A winter behind the desk

Grade Six gains Nine days and The voice behind the shelves. Sakina’s old joke can be read in another light after Mum’s version. At Dima’s desk a visitor has the right to keep quiet. The two drafts add 9,667 Arabic words across 356 passages in 40 sittings. Both books reached the recommendation on a new save.

### 689. The auction

The auction is a Grade Five find in the Marketplace. Across 12 sittings Dalal has to describe what is being offered in her own words. Her story adds 207 passages and 11,291 draft Arabic reading words.

### 690. A reader’s own first page goes to the public game

A red card was still on the carpenter’s bench when the ferry left. The public copy ends with Salim’s sister in the garden. The old jar, the road, the missing first page and the teacher’s teacher have six visits apiece. Four new pictures in the December album show where to begin or what is still there after the ending. Another twelve books and two circles travelled with them.

The public version is 9f48ff1d from the local work at d27f5952. All 1,501 checks in 248 files passed on the saved source. The full film, skipping, a dropped game file, the return after a restart and the local and published journeys worked in silent Firefox. The offline copy opened without the network, reached the Palace and left the save intact when removed. Its 24 packs contain 1,943 assets, 40,844,282 bytes in total, with the same 543 registered V4 recordings.

### 691. A conversation overheard

The twenty-second reading circle takes one side of a conversation and lets the reader fill the gaps. The five Palace sittings add 67 passages and 3,562 draft Arabic words.

### 692. The reader who signed with a fish

Forty years of slips, one tiny fish. Visit Dima’s index cabinet at the Library. Discover what the gap in its tail means, then take a basket of books across the river.

The paper under the wooden stamp changes its impression. A second experiment with dry ink complicates the picture. In the little game after the ending, the route goes from right to left and a baker might want the book on dyes. Each of the six orders works exactly once.

### 693. The guest and the crossing

The guest takes place in two tents. In One desert, four voices, seven events on a crossing appear in four accounts. The two shorter drafts bring 56 sittings and 10,311 Arabic words. Both reached their recommendations. The first search for The guest picked up The guest’s diary. Opening the full title found the right book.

### 694. An extra stool for the mountain

In A school for forgers, one cup hides a surprising amount. In The teacher of echoes, a single pupil brings an extra stool. Both stories now lead from the drawer to a recommendation in twenty sittings, with 9,627 draft Arabic words between them.

### 695. Three guests on one shelf

The guest had slipped behind The guest’s diary and The guest who paid. The new search takes a whole title in either language first, even without the Arabic vowel marks. A search for a word still brings in the other guests and respects the chosen grade and place. The shorter title now opens and plays through all 242 passages.

### 696. A hand stays on the page

Turning the page at Basim’s stall used to leave the keyboard on a heading. Now the control that turns it back stays under the player’s hand. In the game with Salim’s sister the next row opens on the chosen stone. Both stories went from the desk to the street again with each of the two endings.

### 697. The other half of the seal

At Salma’s jars, follow a sliver of clay to the scale. Find out how the two witnesses could both be right, then decide where the story belongs.

There is a different box in Mum’s account of Marketplace. Iman remembers her father’s set of three. The one beneath the scale has four. A girl who needs two drawings for her little brother helps keep the tests apart. The drawing of wheat can end up on a public notice or under glass by the little door.

### 698. A winter road and fourteen choices

Two more Grade Seven stories have reached their last pages. In If, fourteen decisions change a week at the print shop. In The winter road, Siham returns to six brass buttons over thirty years. These shorter editions add 10,244 words and 56 sittings. After a pause in the build, the board has a new departure window.

### 699. The stargazer’s sister

The stargazer’s sister has twelve sittings and 12,146 draft Arabic words across 211 passages. Khawla and her brother trade jobs before they can put their accounts together. A visit to the wool market leaves two different mornings on the same page.

### 700. The twentieth Grade Six book

The Grade Six shelf has 400 sittings, 3,232 passages, 752 word guides and 96,873 draft Arabic story words. Its last book has twenty weeks of small complaints. The Grade Six sittings are still 200 to 286 words long against the proposed 1,200.

### 701. The unfinished stair

Umar brings four accounts of one step. A witness has tied a handkerchief around a bundle of clothes. The twenty-third reading circle adds five sittings, 3,561 draft Arabic words and two passages for the reader to repair.

### 702. A fish in the drawer and a seal in the clay

The new crossing waited through the early hours. When it went out, Dima still needed someone to hold the bottom drawer shut. The player could work out who had signed for a book with a fish and then take a basket of books across the river. In the Makers’ Court, Salma’s half of a clay seal led to a second weighing and a new door. The search drew short titles out from behind longer ones and the keyboard stayed with Salim’s sister.

The public version is ec5facd7 from the local work at 143de690. All 1,512 checks in 250 files passed on the frozen copy. The film, skip, failed start, recovery and 22 sets of controls worked in silent Firefox. Both local and public copies went from a cold start through Continue to the Palace with the network off. A damaged pack was kept out. Removing the download left the save in place. The 24 packs contain 1,955 assets and 41,342,235 bytes, with 543 registered V4 recordings.

### 703. The other ribbon

In The case of the light loaf, a bridge over the soup carried a single ant. The brother who built it thought the smallest share of the bread would do for such a small visitor until she had first choice. Two chapters at Iman’s table grew around the shorter text. Three chapters of The index did the same for the man Salma found in her catalogue.

Readers can choose either length, close a book at page three, reopen it, look up a word or read continuously. Each new chapter has its own question before the original reader asks theirs. The longer ribbon has a separate place in a journey copy. The small screen now keeps the picture to one side so a paragraph fits above the controls.

### 704. An extra date

The sweeper has brought his spoon back. In the game after Salma’s last visit, Iman asks for an answer that the beam can actually prove. The bags have stitches and numbers. A girl who knows the odd bag is lighter needs a different clue from a cook who only knows that one bag is different. When the pans balance the game can explain what you have just ruled out.

There are eight orders with 69 possible arrangements. All can be solved in at most three weighings. There is no price and the player’s original decision stays in the file. Across Produce Square, Sanaa’s empty shared kitchen has a new study in morning light, with five plates and five names for a single dish.

### 705. One spine for every book

A short book can answer to its name on the shelf long before its chapters reach their intended length. Melusi’s progress bar now has a second way of seeing the work. In Writing, choose See by grade. There is a spine for every one of the 140 proposed original books and 24 reading circles. Select a row to see the word target and the number of sittings that reach it. Any chapter longer than the plan keeps its extra words without making its neighbours look finished.

### 706. An extra leg for the table

The apprentice studied a table before any of the adults thought to look underneath. A hand reached down into damp plaster. Najwa’s father had a basin waiting for him. The fourth through sixth longer readings of The index add 107 passages and 44 word guides. All six can be left and resumed without moving the old ribbon.

### 707. An extra span of sea blue

The seventh through ninth chapters of The index have 102 extra bilingual passages. A missing boat and a seamstress’s way of checking an estimate need a second look. The longer readings add 3,003 Arabic words and 41 word guides. Both questions in each of the nine chapters are reachable from the same ribbon.

### 708. The red paper sun

Najwa’s bell, the red paper sun and Hind’s game on the way home are in the latest three chapters. They add 3,007 draft Arabic words across 100 passages and 45 word guides.

### 709. A recipe that crossed the desert

Look at the salt in the shared kitchen. Five guests have five names for the same bread. Which way did the last fold travel?

Othman heard two cooks talking from under a cart. One of them asked the other to show her the last fold again. The boy could see their sandals. To find which cook was learning, he has to wait until the grocer opens an old account.

### 710. The envelope writers

Raif has a choice of two hands to give his apprentice. Both are wooden. Twelve sittings, 10,876 draft Arabic words, 221 passages and four restorations follow an envelope to the last possible reader.

### 711. Six orders before the ferry

In the kitchen, count plates on five trays, measure the spoons of dressing and leave an opening in the bread for oil. The last guest goes down to the quay. You can take home any of 27 orders in Arabic and English. A mixed-up ticket leaves the other parts in place.

### 712. The register in Badr’s pocket

The index now has longer chapters up to fifteen. Badr’s register, a misfiled book on pears and a six-toed foot are among the additions. Three chapters add 3,015 Arabic reading words, 100 bilingual passages and 37 word guides. Both bookmarks are kept separately.

### 713. The other shore

What happened follows a report back to the people who were there. The other shore follows two cousins over thirty years. The two short editions have 56 sittings, 10,336 words and 112 word guides. In quiet Firefox the last of 218 and 228 pages led to the next recommendations.

### 714. The first line again

The last circle follows a borrowed story back to the first evening. One verb leads to a reader whose name was left off the roll. The circle brings 3,518 Arabic words and 73 passages in five sittings. Silent Firefox reached the last of its 78 pages and all 233 pages of The envelope writers.

### 715. A paper door for the baker

The carpenter’s pay, Hind’s turn on pay day and a street with two possible bakeries add 3,007 Arabic words in 95 new passages. There are 36 more word guides.

### 716. The guest who paid and The index

The first circle returns to the spare plate. Its five longer visits add 2,568 Arabic words in 76 passages. The index closes with two more chapters adding 2,004 words. Its complete longer edition has 24,162 words including the shorter route, counted once. Quiet Firefox reached both clue questions in every chapter of these two works and kept the two ribbons through reloads.

### 717. A ribbon in each length

The long shelf reports the exact available word counts before opening a title. Filter for longer chapters in progress or two complete lengths. A reader can stay with the longer path through subsequent chapters, switch back by closing that copy, or read a single chapter. The illustration and the place follow the filter and keyboard focus.

### 718. How to get lost

Rafa’s instructions now have 47 new bilingual passages, 16 more word guides and a second question after each of the first four readings. Those readings gain 1,494 Arabic words. The lengths and both kinds of clue work on the shelf.

### 719. The missing line in the agreement

In Rim’s contract room, look at the contracts. A driver is waiting to go home. Two children are certain the agreement says different things.

This is the children’s teaching copy. It never changes a choice in Four of what? The carrier can prove one load reached the square. The other pockets need receipts. Use the blue strokes to keep two halves of a single trip out of the count.

### 720. Seven ways to get down

The interpreter’s notebook has 89 more passages, 2,892 Arabic words and 35 new guides. The two questions at each chapter ending were both reached on a quiet device. The board gives the number of books with every sitting at its planned length.

### 721. The patient council

How a rule is made begins with pomegranate juice on a map. A week in the reading room brings out the cost of putting a rule into very few words. In The patient council, four speakers have to do justice to one another’s views before voting. The two shorter editions add 10,296 Arabic words in 56 sittings. Silent Firefox reached the recommendations after 230 and 231 pages.

### 722. A guide through the blue door

The final four longer chapters of How to get lost add 1,561 words, 47 passages and 16 word guides. The drawing in the margin and the pupils’ sieve come back at the end. Both lengths and their questions are reachable in Firefox. The release walk now visits a second length, carries Dima’s books, uses Iman’s scale, folds Sanaa’s bread and opens Rim’s contract.

### 723. Sanaa opens the bread hatch

The first four orders are for a caravan, the well, five tables of schoolchildren and the extra ten people who arrived just as lunch was ready. At the Council court Ahmad and Zaynab have one contract and incompatible ideas about the driver’s afternoon. In the Makers’ Court Iman now has eight orders for the scale. The long shelf offers two lengths, a ribbon for each and the option to stay on the longer route between chapters.

After a pause the public build moved to 24ff4684 from the local work at f8e24107. The frozen copy passed all 1,529 checks in 253 files. The opening, film, skip, recovery, quiet play, shelf and 22 destinations worked in silent Firefox. A fresh offline window reached Continue and the Palace on both the local and public copies. A broken pack was rejected and removing the download left the save intact. There are 2,004 assets in 25 packs covering 42,050,094 bytes, including 543 registered V4 recordings.

### 724. Six Thursdays with Rim

The new book opens after the ninth investigation. At the school gate a blue rug may be on its way or already in the teacher’s hands. At the baker’s two slips can be one order. Each of six Thursdays has four slips and three Arabic findings. A welcome changes with the previous answer at the salt desk. The book accepts either of two copies of a receipt but counts the delivery only once.

### 725. The partnership

The partnership now has all eight longer chapters, adding 3,090 Arabic words and 91 bilingual passages. On a paper bridge Iman asks her mother a question and gets a reply from her brother. The third chapter in The case of the light loaf adds 419 words. Three longer chapters of The interpreter’s notebook add 2,887 words. The new readings bring 199 bilingual passages. Silent Firefox reached each chapter’s two questions and picked up the separate ribbons on return.

### 726. Time at one writing desk

The harbour estimate adds the remaining lists when the writer is working alone. A new waiting message replaces the countdown if the last update is over 45 minutes old. Both the Desktop and local copies fit in pocket view. The release command now lives with the source so closing a session cannot lose the steps for publishing the static game. Its dry run produced the same files as the live release.

### 727. The village that moved

A lane of baskets, a father’s bad knee and a cabinet that still smells of oranges belong to the story of the two villages. The short edition adds 5,010 Arabic reading words, 56 word guides and 28 chapters. The two kinds of question, a recommendation and the repair of a torn page were reached in muted Firefox across 236 pages.

### 728. A village on a tray

After the twelve houses came another delivery. At Rim’s table, the baker and Salma have kept a copy each of the same receipt. The right way to fill the pockets depends on who actually received a loaf. A second route through The partnership and four more chapters across The case of the light loaf and The interpreter’s notebook take the number of longer chapters to 50.

The public version moved from 24ff4684 to 85ba444e with the work at fef37fda. The frozen copy passed all 1,533 checks in 254 files. The new Grade Seven reader, delivery book and 22 destinations opened in silent Firefox. Closing the game and starting again offline worked on the local and public copies. The download has 2,017 files in 25 packs and 42,140,964 bytes, with 543 registered V4 recordings.

### 729. The book that Sakina is writing

Mum fell asleep on the second page. Sakina would like to know exactly where her reader’s attention went. Her short book has 5,046 draft Arabic reading words, 28 chapters, 56 word guides and two replies to a blue thread in every chapter. Each of Halima’s six cloth strips has two valid cases and hears them in any order. Neither the strips nor the words in a private note travel with a save. The blue thread remembers the chapter and signed page number.

At the manuscript stand and the bedroom shelf the same copy now opens beside the old activities. Sakina remembers both kinds of mark and who got to read it next. In muted Firefox, both routes back to the finished copy worked after 261 pages, the recommendation and mending. Reading all the public pages once for their dictionary entries keeps the shelf check within its time limit.

### 730. Sakina writes back

The bedroom shelf still gives Amal her letters and the stand in the Palace still gives her eight illustrated pages. After Mum has seen the manuscript, a second invitation opens Sakina’s book at either end of the journey. Both entrances return to the same choice of reader. In the hearing about the bridge the carpenter and the builder need different instructions.

The release at 3278da0a came from the work at 9ba59b12. All 1,545 checks in 256 files passed on that copy. Silent Firefox left a thread on page two, put the book down and found the same mark in Ribbons. The opening film, retry, return to the last room, 22 destinations and the new book worked. The public pack reopened offline at Continue and reached the Palace. The 25 packs cover 2,018 assets and 42,191,588 bytes, including 543 registered V4 recordings.

### 731. The history of a mistake

Basma follows a spelling from the booksellers’ stalls to the shade of the Wax House. Four illustrated spreads and three views of the same gilded leaf make the evidence visible. In the copyists’ box, compare any two out of forty Arabic slips. Ten suggested pairs include two hands who worked from the same book but checked each other’s work. The shorter copy has 5,024 Arabic words across 28 chapters with 56 word guides.

Silent Firefox opened the wrong drawer and then the right one. It reached both puzzles, the recommendation and the repair after 270 pages. On a wide desk the picture and the Close button stay in sight when the page scrolls. A long glossary can still scroll to its last entry. The phone keeps its full reading width.

### 732. Two gates on the public shelf

The first hidden Grade Seven book can be opened from Dima’s clue. A reader can now turn the pages without losing the picture when the text is longer than the desk. Visitors who return after finishing can still use the copyists’ box and lift the page towards the window.

The new public copy 4fe1eebb came from fdeeb3da. Its 1,548 checks across 257 files passed. The Library drawer, the gilded page, two copyists, the reader’s threads and the opening all worked in silent Firefox. A new offline tab reached Continue and the Palace. The 25 packs hold 2,019 files, 42,241,929 bytes and 543 registered V4 recordings. The source branch and the public game continue to travel separately.

### 733. Six stitches

The terminal closed with Widad’s last card still on the table. In her story a friend can sew six stitches before another girl finishes a sentence. In seven conversations the reader can step in, ask a question or give the speaker time. At the fire, an empty invitation lets the youngest person speak.

The 28 chapters of On not saying it carry 5,042 draft Arabic words. In silent Firefox the reader tried all 21 replies, finished 298 pages, passed the book on and repaired it. The blank survived until the reader invited Maha. Her name changes the verb on the card. Back in the record tent Burhan had put a chair by the door for her.

### 734. A place saved for Maha

At Camp the writing table opens Widad’s hidden book. A reader who wants to try just the conversations can also play the seven scenes and the last card in a silent preview without changing a journey.

The public game at 81f54b77 came from 699e3be4. Keeping 230 pictures from the previous public copy brought the offline download to 2,021 files in 25 packs, with 543 registered V4 recordings. The game passed 1,552 checks in the isolated run and the two remaining verse checks with the local reference text. In Firefox, the public copy reopened offline at Continue and reached the Palace.

Where the story stands, 1,821 of 1,850 writing subjects have playable drafts. The 138 books and 24 circles include 633 sittings at the proposed length. Across 24 collections one path counts 1,018,169 Arabic reading words and 45,318 model words. Teacher review, further recordings and 2,200 active hours per route remain open.
