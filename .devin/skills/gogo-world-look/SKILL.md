---
name: gogo-world-look
description: How to design, change or rebuild anything players see or feel in Gogo Arabic's world (maps, towns, characters, movement, camera, text box, onboarding, learning moments). Melusi-approved method, 29 Sep 2026.
triggers:
  - user
  - model
---

# Gogo Arabic: the world look and feel

Use this for any work on how Gogo Arabic looks, moves or guides the player. It encodes the method that produced the stills Melusi approved ("exactly what I wanted") after many rounds of polish that missed. Follow it in order. Do not skip to changing the game.

## The target

The feeling of the DS-era Pokémon games he grew up with (Platinum's opening above all), and then better than Pokémon. Any game on any platform may be used as a reference if it helps reach or beat that feeling.

## Method

1. **Turn the feeling into numbers before touching anything.** Measure the reference in public decompilations (`pret/pokeemerald`, `pret/pokeplatinum`), not from memory. Existing measurements live in `docs/FEEL-GAPS.md`: step 16 frames (0.27 s), turn in place 8 frames, wall bump plus 32-frame walk on the spot, door 16 frames, text 8/4/1 frames per letter, wander pauses 32 to 128 frames, towns 20×20 squares, Platinum bedroom 5 things to inspect, downstairs 8, Twinleaf 4 doors and 8 people. Add any new measurement there with its source file.
2. **Diagnose structure, not polish.** The real problems were never "nicer art": they were mixed pixel sizes, a first space 4.5 times a Pokémon town (Oasis 50×36), a screen full of panels, no guided opening, and collision boxes that let you walk through buildings (`MapLoader.js` default 40×20 box, free gliding movement). Check these first on anything new.
3. **Show stills before building.** Build scenes in `docs/stills/scenes.py` from real assets at their native 16 px size, then scale the whole scene 4x. Never scale single pieces differently. UI goes on top in `docs/stills/index.html` (semantic tokens, Pixeloid plus Noto Naskh Arabic). Render PNGs to `docs/stills/png/`. Show the old look next to the new look.
4. **Review every still by eye before showing it.** Look for: trees or props standing in water, people hidden behind stalls, wells or other people, speech balloons cut off by the screen edge or overlapping props, the text box covering the thing the screen is about, and targets or tap markers on solid objects.
5. **Only then change the game,** following `docs/REBUILD-PLAN.md`.

## Proportion (Melusi, 13 Oct 2026)

He rejected a bedroom where the Kenmi bed was too short for the person and the jug and candle were huge on a tiny desk: "how could her body fit in that bed?" Every piece of furniture is checked against the 16x24 person before use (bed about 26x40 so she fits lying down, desk about 38x26, small items 3 to 9 px at true scale), and items sit on their furniture's top surface. Kenmi beds fail this check. Room shells follow Pokémon HGSS and Platinum: a tall 3-row patterned wall with a frieze and wainscot, furniture backed against the wall line, arched windows with floor light, stairs as a railed hole in the floor. The Look Bible is at `~/Desktop/Gogo-Look-Check-2026-10-13/LOOK-BIBLE.md`; the builder is `docs/stills-look-bible/build.py`.

## Characters

- Hand-author them as pixel grids in `docs/stills/sprites.py` (one letter per pixel, palette per person). Do not resize large drawings or stamp blocks on heads; that caused the mixed pixel sizes.
- Melusi chose **our own cast** (16×24, style G). Every person must differ: hijab, khimar, shayla, wrapped and pinned, sport hijab, patterned; kufi, ghutra, red shemagh, turban, imamah, bare head; thobe, abaya, dress, jubba, tunic, bisht; five skin tones; children shorter, elders greyer.
- **No faces, ever.** Feeling is carried by speech balloons (!, ?, ..., heart, talk), posture and movement.

## The world rules

- One pixel size for ground, buildings, props and characters (Kenmi and VectoRaith are both native 16 px art).
- Square-by-square movement. Buildings, trees, rocks, fences and water are solid squares; doors are the only way in; walking into something bumps.
- The first place a player lands is small (about 20×12 visible, a Pokémon town is 20×20), fenced by palms, rocks and water, with one visible way out that someone blocks for a story reason.
- Nothing on screen until it is needed. Bag, word book, journal, map and menu unlock when they become useful.
- The opening is a sequence of small spaces with one new thing each: bedroom, mum, village, Fatima's shop, the Oasis trial, the road.

## The learning rules

- The same world for everyone; the Arabic inside each moment adapts to the player's level (letters, words, sentences) using the existing placement, difficulty, spaced-repetition and teaching code in `src/services/`. No up-front test and no alphabet wall; level is found quietly in the first moments.
- Show the thing, then say the word. Anything can be looked at (walk up and press, or tap), and the first look adds it to the word book.
- Always design for a player who cannot read Arabic yet: sound first (play button, English-letter pronunciation), only one letter lit up to learn. Never assume reading.
- The word book separates **heard** (met in the world) from **learned** (taught through the see, hear, connect, practise steps and practised). Only learned words are tested.
- Words that appear in the Quran carry a mark, and their page shows verses with the word lit up. Take every verse verbatim from `asset-library/data/quran/quran-uthmani.txt` and check it; never write a verse or reference from memory. Do not show a verse count unless it comes from root-tagged morphology data (plain text search misses plural forms and catches look-alikes such as نخلق). Hadith references: later, same rule.
- Recall is a story action. Wrong answers are gentle and fixable.
- Each district ends with a trial, like beating a trainer: only words that were taught, asked the same way they were learned (listening, reading or writing); unlocks at all district words learned and 97% strong in review; pass needs every word right, no mistakes, within a generous time, with a calm mode without a timer. Both numbers are settings. Never test a word the player has only glanced at.
- Structure: world (8, each ending with a master scholar) > district (about 6 per world, each ending with a trial) > map (about 30 to 45 per world, outdoor and interiors). See `docs/WORLD-STRUCTURE.md`. Expansive by default: never treat one village as a finished zone.

## What a good map looks like (Oasis world test, 29 Sep 2026)

Melusi compared Opus 5.5 and Sonnet 5.5 on the same brief (`docs/stills-opus-test/`, `docs/stills-sonnet-test/`) and preferred Sonnet's districts and interiors every time, Opus only for the world overview map. Sonnet's maps won because:
- Each map is built around one strong idea you read at a glance: a fountain plaza in the souk, a grid of irrigation channels in the groves, a fenced camel pen, a gateway (two tall stones framing the road) where the caravan road leaves.
- Many small story details: a sleeping camel with a "z", a bread table outside the bakery, a banner, a cart, bones in the sand, sacks and crates grouped where work happens.
- Ground that varies: paved plazas, soft lighter sand drifts, dashed road centre lines, fences and rock lines that frame the edges.
- Busy but readable: people grouped around the focal point, each with a reason to be there.
Water should move (animated channels, ripples) in the game.

A second, fresh Opus run on the same brief (`docs/stills-opus-fresh-test/`) confirmed it. Melusi kept only three of its screens: **the Spring** (cliff, double waterfall into the pool, stepping stones out to the falls), **the Scholars' Quarter** (mosque and minaret framing a paved courtyard with a fountain) and **the cave behind the waterfall** (a pool with a stone rim, the falls seen from behind). Each has one centrepiece the whole screen is arranged around. Everything else in that run (overview, Palm Village, Groves, Souk, Caravan Road, bakery, kuttab) he still prefers in Sonnet's version: detail spread evenly with no focal point loses. Reuse those three as references alongside Sonnet's set.

SWE-2 (Devin's free model) was also tried on the big-district brief (`docs/stills-v2-swe2/`) and Melusi rejected it outright. Do not use or suggest SWE-2 for look and feel work; Sonnet 5.5 builds.

## Melusi's taste record and the review tool

Melusi reviews stills in a local tool (`docs/review-tool/`, double-click `Stillroom.command`). He likes or bins whole screens, circles problems in red, circles things he loves in green, compares models side by side, and marks fixes Fixed or Still wrong himself. The tool rewrites these files on every save:
- `docs/review-tool/data/taste.md`: liked and binned screens, green circles, problems that repeat, which model won each comparison.
- `docs/review-tool/data/fix-list.md`: every open red circle with its position, a zoomed crop in `data/crops/`, and the squares and things inside it.

Before drawing any new stills or changing any look, read both files if they exist and open the pictures they name. Build toward the liked and the green, away from the binned, and never repeat a mistake on the fix list. Stills he puts in any `docs/stills*` folder (PNGs in `png/`, `out/` or the folder itself) appear in the tool automatically, so consider those too.

Rules for working with it:
- Never edit `review.json` and never mark a circle fixed. Redraw the still and leave its circles open; the tool notices the redraw and offers him before and after.
- Every new stills builder writes `things.json` next to its stills, generated from the same placement data it draws with, so a circle can be matched to the exact thing inside it. Format: `{ "screens": { "<file.png>": { "label", "squarePx": 16, "zoom", "camera": [x, y] (top-left of the view in native px of the full map), "things": [ { "name", "kind", "x", "y", "w", "h", "note" } ] } } }`, with squares as units.
- A problem label that keeps repeating across screens or models becomes a rule here and a check in the builder.

## Screen size and district size

A bigger screen sees more world, not a bigger picture: pick a whole-number zoom so a square is about the same real size everywhere (phone about 22x11 squares visible, laptop about 30x19, big monitor about 40x22), never less than 20x12 and never more than about 40x24. The game fills the whole window. Every district's main area must be much bigger than any screen (about 60x40 to 100x60 squares plus connected maps and interiors), with the camera locked on the player. Stills should show the same spot at phone, laptop and monitor size, each district as a full zoomed-out map, and a few laptop-size moments.

## Hard project rules

- No music, no faces, no deity characters, no romance. Recitation is never a reward jingle.
- Arabic always with full harakat in learning moments; reveal Arabic word by word, never letter by letter. Check every Arabic line; never invent a Quran reference (check `asset-library/data/quran`).
- Do not use Mana Seed / Seliel art at all (its licence bans any project with AI-assisted work). Check `scripts/asset-library/licences.json` before using any pack.
- Who plays (Melusi, 5 Oct 2026): everyone 13 and over, built above all for late teens to early thirties. Pitch story, humour and pace at young adults, but never assume the player can read Arabic. Teenagers are minors: no open chat, analytics anonymised, and an age check before online saving with a parent step wherever the law requires one. The complete-game request and its defaults: `docs/COMPLETE-GAME-BRIEF.md`.
- Jev (TypeSafe) only at build time to check our own content (line length for young readers, one new thing per step, word order). Never on players' data.
- Keep work on the local branch; do not push or deploy without Melusi's approval.

## Journal

Write the journal as you go, without being asked: whenever Melusi has a new idea, makes a decision, gives a verdict, or something gets built, add to `docs/JOURNAL.md` and commit it locally. It is a story read from the beginning: add a new chapter at the end in narrative form (what he was trying to do, the problem, his idea, the decision, how it turned out, his own words where they matter), keep the threads at the top and the "Where the story stands" line at the end current (plain language, nothing private, the repo is public). Fill any gap an earlier session left, using `docs/journal/build-log.md` and git history. The private automatic log `docs/journal/build-log.md` rebuilds itself; never commit it.

## Commands

- Rebuild world images: `python3 docs/stills/scenes.py`
- View: open `docs/stills/index.html`
- Current game screenshot: dev server `npx vite --port 3131`, then a Playwright capture with a seeded throwaway profile (see `scripts/world-capture-helpers.mjs`).
