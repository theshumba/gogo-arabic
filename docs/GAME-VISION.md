# Gogo Arabic: what we agreed, what's missing, what I can do

Written 2026-09-25 after Melusi approved the mockups (`docs/mockups/index.html`) as the target for the interface and the player's journey. Detailed stages are in `docs/PERFECT-GAME-PLAN.md`.

## 1. What we agreed

**The goal.** An Arabic RPG that plays like Pokemon Black, White or Platinum and feels as deep as a big open-world game. It should have a strong main story, a different path for every player, learning that follows each player's memory, and always something to do.

**The interface and journey (approved as-is).** The 37 mockup screens are the target:
- **Start:** koi menu with a word of the day, then the full-screen story crawl, then character creation.
- **Level:** start from zero, enter a level you already have (CEFR, ACTFL, ILR/DLPT, GCSE or A-level, Quran school), or take the adaptive test. The game has six levels of its own, Alif to Waw.
- **Focus:** a main focus and an extra one from Quran, poetry, news and media, classical texts, or everyday life. Everyone still learns Classical Arabic and Modern Standard Arabic.
- **Labels:** one clear system. Only the nearest person gets a name plate, others show a gold "!". Object words appear only when you are close. There are never more than three labels on screen, and the Arabic is always bigger than the English.
- **Story:** a master scholar in each of the eight worlds. Beating them in an Arabic battle earns a manuscript page, the way Pokemon awards badges.
- **Rewards:** treasure chests (loot boxes are now allowed), a bag where everything has an Arabic name, and a word journal that shows how well you remember each word.

**What still needs work.** The worlds feel bland, empty and underwhelming. They need to be bigger, busier and more detailed, with sound. You should hear the bazaar and be able to do many things besides the main story, like riding a camel or fishing.

**Rules that stay.** No faces, no music, no deity characters, and no romance. Arabic is always large and written right-to-left. Existing words, quizzes, quests, saves and spaced repetition are kept. Nothing is pushed or published without approval.

## 2. What already exists (checked on 2026-09-25)

- **About 292,000 lines of code** in `src/` and `server/`. The code is not the bottleneck. Many systems exist but are half-connected or hidden: crafting, combat, factions, mini-games, day/night schedules and weather.
- **1,486 images** in `public/assets`. Among them are the Kenmi packs (desert, green country, coast, caves, dungeons, volcano, mushroom lands, army camp), faceless character sprites, animals (camel, horse, sheep, cow, chicken, duck, goose), crops and fruit trees.
- **Riding and fishing art is already there.** The Kenmi player set includes a **horse mount** and a **fishing rod** with animations, plus animated fish in the water tiles. There is no camel mount, but I can build one from the camel sheet and the rider pose.
- **Sound:** 10 ambient loops, including **marketplace crowd**, desert wind, ocean waves, campfire, fountain, birds, rain and wind chimes, plus 14 sound effects. Only a few are used today.
- **Outside the repo:** `~/Desktop/Projects/Gogo-Arabic/` holds an art handoff, an asset catalogue page, world references and an Upwork brief for an artist.

## 3. How it can feel huge without being GTA-sized

Games feel big because of density and variety, not raw map size. What makes that happen:

1. **Bigger worlds, built in pieces.** Each world becomes 4 to 6 screens wide with districts (souk, residential lanes, the pool, the palm grove, the caravan road). The game only loads the part you are in, so it stays fast.
2. **Life on every screen.** People walk routes and do jobs. Animals wander, smoke rises, water moves, palms sway, and doors open and close. Traders call out, children run, and cats sit on walls.
3. **Sound that changes with where you stand.** The bazaar crowd gets louder as you walk into the souk. The fountain sits in the square, and the wind blows at the edge of the desert. Wind, crackling fire and waves all come from the direction they belong. Still no music.
4. **Always something to do.** At least one side activity or small story on every screen.
5. **A reason to come back each day.** Daily word, daily review, rotating traders, weekly events, and your house to decorate.

## 4. Things to do besides the main story

Each one teaches Arabic.
- **Camel riding and camel races** (a camel mount built from existing art), and horse riding (art already exists).
- **Fishing**: every fish has an Arabic name, rare fish count as collectables, and fish can be sold at the port.
- **Farming** (crop art exists): plant, water and harvest, learning the verbs and plant names.
- **Haggling in the souk**: numbers and polite phrases, where better Arabic gets better prices.
- **Cooking and crafting** (the system already exists in the code): recipes written in Arabic.
- **Calligraphy**: trace the letters, then write words for villagers.
- **Poetry duels** at the Bedouin camp, for players with the poetry focus.
- **Treasure hunts** using Arabic riddles and maps.
- **Stargazing**: many star names come from Arabic, which gives a natural lesson on the desert nights.
- **Falconry** (would need new art).
- **Deliveries and errands** for villagers, read from written notes.
- **Your own house**, decorated with rugs and items from chests.
- **Collections**, like Pokemon's Pokedex: words, fish, animals, recipes, calligraphy styles and manuscript pages.

## 5. Things you haven't mentioned yet

- **Saving across devices.** Progress lives only in the browser today. Clearing the browser or switching devices loses everything. Accounts and cloud saves are needed before real players arrive.
- **Phones and tablets.** Most learners use phones, and the game is built for keyboards. It needs touch controls and a phone-sized layout, and controller support would be good too.
- **Real Arabic voices.** Every word needs to be heard clearly. The choices are recorded native speakers (free sets exist, and they need credits on screen) or a good computer voice. Quran recitation audio has its own permissions.
- **Treating the Quran with respect.** Verses should never appear on floors, rugs, items you step on or battle attacks. A scholar should sign off on how the Quran is used.
- **Paid loot boxes are legally risky.** Earned chests are fine. If chests are ever sold for money, some countries (Belgium, for example) treat that as gambling. Check the rules before selling anything, especially to children.
- **Art licences.** Some past sources were free for non-commercial use only (the hijabi sprites from caniaeast, for example), and several free sounds require credits. No licence files are in the repo for Kenmi or Pipoya. All of this needs sorting before the game makes money.
- **Who it is for.** Children, adults, reverts and school students all want different things. A parent or teacher dashboard could open up schools and madrasahs as customers.
- **Seasons and events.** Ramadan and Eid events, with their own words, decorations and small stories, give a reason to return every year.
- **Accessibility.** A text-size option, dyslexia-friendly settings, colour-blind-safe rewards, and slower voice speed.
- **Real playtesters.** Five learners at different levels play each stage while I watch where they get stuck.
- **Seeing where players quit.** Anonymous tracking of where people stop playing, so we fix the right things.

## 6. What I can do, and what I can't

**I can:**
- Build all of the code: bigger worlds, loading them in pieces, sound by location, riding, fishing, farming and the other activities, the level test, focus paths, masters, chests, saves and the test harnesses.
- Lay out every map myself from the packs, at the correct scale.
- **Make and edit pixel art from what you own.** That covers recolouring, combining pieces (a camel mount, a palace from several buildings, new market stalls), fixing wrongly scaled sprites, simple new props, animated water and smoke, and faceless versions of characters.
- Scan every asset on your computer, sort it by scale and world, and list what is missing.
- Find packs that match the style, check their licences and tell you what to buy.
- Write Arabic content with sources, and flag anything I cannot verify rather than guess.
- Mix and loop the existing ambient sounds, and find free sounds with clear licences.

**I can't, or you should know first:**
- **Draw high-quality new characters from nothing.** Simple sprites are fine. Characters that look as good as a bought pack need a pixel artist or a matching pack. There is already an Upwork brief on your Desktop.
- **AI image tools** can make rough art, but it needs heavy clean-up to match the pixel style. Worth testing on one asset before relying on it.
- **Buy packs or pay artists.** That needs your card.
- **Replace a native Arabic teacher or a scholar** for the final check.

## 7. Suggested next steps

1. **Asset census.** Scan the repo, `~/Desktop/Projects/Gogo-Arabic/` and anywhere else you point me to. Produce a catalogue with correct scale, a licence status for each pack, and a list of what is missing.
2. **One world at full quality, the Oasis.** Four to six screens wide and full of life, with bazaar sounds, and camel riding and fishing working. This becomes the benchmark for everything else.
3. **You play it.** You approve or change it before any other world is built to that standard.
4. Then the first 15 minutes, the level test and focus, the story spine, and the other seven worlds, in the order set out in `PERFECT-GAME-PLAN.md`.
