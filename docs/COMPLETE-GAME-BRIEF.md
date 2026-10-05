# The complete game: Melusi's request, played back (5 Oct 2026)

Restated from his message of 5 October 2026 so he can confirm or correct it before the research starts. Nothing was built or changed.

## What he asked for

1. **Verdict on the five openings.** The DS pixel version (variation 1) is the favourite, but "it's honestly just like all the other stills I have". It is not the step up in beauty he wants.
2. **Research and planning at maximum depth,** ending in stills so beautiful they become the blueprint for the whole game: the look, front end and back end, UX, UI and the placement of everything.
3. **Everything gathered so far, looked at again:** the asset library (19 GB: art packs, sounds, Quran and word audio, Arabic fonts, voice models), the 500-picture reference library, the research vault, the 331 GitHub projects on record (all the Pokémon reconstructions, Pokémon Essentials, Tuxemon, Monster Tamer, Grid Engine and the rest) and the 107 game-source entries reviewed on 1 Oct. Download more where there is a gap.
4. **A complete game:** Gogo Arabic as a full 2D game in the style of the DS Pokémon games, as expansive and beautiful as Romestead and the seven others from the 1 Oct research: Eastward, Core Keeper, Necesse, Kynseed, Fields of Mistria, Stardew Valley and Sea of Stars.
5. **The measure of success:** "when the person finishes the game, they should be able to speak a decent amount of Arabic".
6. **No end to the world:** the story can finish, the game should not.
7. **His question:** whether when and how letters, words and the rest are learned changes how the game is built, in UX and UI.
8. **His fallback:** if this cannot be done, rebuild one of the DS or 3DS Pokémon games themselves into Gogo Arabic, with Gogo's learning systems inside it.

## The answer to his question: yes, for almost everything the player meets

The look does not depend on the teaching order. Art style, colour, light, people and how beautiful each place is can be researched and perfected now. Everything below does depend on it:

| Learning decision | What it decides in the game |
|---|---|
| Who the player is (age, whether they read English) | How much text, voiced instructions, tracing or typing, session length, size of touch targets |
| When letters start, and in what order | Which words each place teaches, so the order of places and what stands in them; whether signs, labels and notes can be read yet |
| How a word is taught | The look-at moment: play button, word card, one letter lit up, how much English shows |
| When the player can read alone | How the text box works and when the help fades |
| How the level is found | The first five minutes: a menu of choices, or straight into the bedroom |
| When each tool becomes useful | When the bag, word book, map and menu appear |
| What each trial and scholar tests | Listening, reading, writing or speaking screens |
| Whether speaking is in | A microphone moment, recording and replay, and a parent step for children |

### Why it feels like "you just load in"

Four different answers about letters are on file, and none follows a player through the whole game:

- **The main campaign** (`src/data/mainQuestline.js`): the second main quest makes the player learn the first five letters and pass Scholar Yusuf's alphabet quiz.
- **The approved 25 Sep screens** (`docs/mockups/`): the first question is start from zero, enter your level, or take a short test.
- **The 29 Sep rules** (`gogo-world-look` skill): no test and no alphabet wall up front; sound first, one letter lit up at a time.
- **The five openings** (5 Oct): about twenty object words heard, one word (خُبْزٌ) taught, one listening check, no letters at all.

Each world has a theme (letters and greetings in the Oasis, reading in the Library, numbers in the Souk, and so on), but nothing says which letter, word, sentence and screen arrives when, from the first screen to the eighth scholar. That plan comes first, designed together with the stills.

## The Pokémon route

- **It could never be sold or published.** However much is re-skinned, the code, maps and art remain Nintendo's, and Nintendo acts on it: Pokémon Uranium, nine years in the making, was pulled days after its 2016 release after takedown notices from lawyers for Nintendo of America ([WIRED](https://www.wired.com/story/nintendo-takedown-pokemon-uranium/)). A children's learning product built that way could not go in an app store or a school.
- **It would be harder, not easier.** The DS games are C code for two 256×192 screens, and their text was never built for joined right-to-left Arabic with vowel marks. Spaced review, the word book, audio, saves and the trials would all be rewritten inside them. The 3DS games are 3D, not the 2D look he loves.
- **What he wants from Pokémon can be taken another way:** its timings, sizes, structure and pacing, measured and rebuilt, as the step timing and town sizes in `docs/FEEL-GAPS.md` already were. Tuxemon is the closest open whole-game reference to study; its code and art licences must be checked before reusing anything.

## Defaults picked (veto any)

- **Platform:** a 2D game for the browser and phones, with DS Pokémon's structure. It does not run on a Nintendo console.
- **Shape of the game:** the story ends after the eighth master scholar, like the eighth gym and the Elite Four. The world carries on: home, work, trades, new people and deeper Arabic through the focus paths (Quran, poetry, classical texts, news, everyday life), the way Stardew Valley and Romestead carry on.
- **Letters:** from the first minutes, one at a time, inside words already heard (خ lights up in خُبْزٌ). The kuttab later completes the alphabet rather than starting it, and the old five-letter quiz gate goes.
- **Level:** no test up front; the newer 29 Sep rule wins over the 25 Sep level screens. Players who already know Arabic are found out quietly in the first moments and move ahead. The certificate option can live in settings.
- **Speaking:** in. Lines are said aloud to people in the world, recorded and played back beside a native voice. No accent score the game cannot back up (the research vault found no service that grades Arabic learner pronunciation reliably yet), and speaking never blocks the story.
- **"A decent amount of Arabic":** eight worlds at 100 to 150 words each (`docs/WORLD-STRUCTURE.md`) is about 800 to 1,200 words by the last scholar, with the sentences to use them. A teacher sets the real target; no CEFR claim without testing.
- **Main player:** asked (below). If the answer is everyone: an 8-year-old who cannot read Arabic yet, which also works for adults, the way Pokémon does.
- **Spending:** free downloads go ahead; anything paid waits for his yes.

## What the research and planning will produce, in order

1. **The learning journey.** Minute by minute for the first hour, then world by world to the eighth scholar and beyond: sounds, letters, words, sentences and speaking; which place teaches what; which screen appears when; what each trial and scholar tests.
2. **The whole-game plan.** Pokémon's structure mapped onto Gogo (home town, routes, towns, trials, scholars, the word book as the Pokédex, abilities that open new areas, the post-game), plus the life that carries on after the story.
3. **The look study.** What exactly makes the eight reference games more beautiful than our stills, measured from their pictures and the developers' own accounts (light, ground, focal points, density, motion, colour), turned into rules and builder checks. A fresh pass through everything downloaded and on record, and new downloads where there is a gap.
4. **Stills from all of it.** The whole opening, one district of each kind of world, the learning moments, and every screen at phone, laptop and monitor size, into Stillroom.
5. **Then the build,** world by world against the approved stills.

## Honest limits

- A complete game is many sessions of work. This research and planning is its first piece, not the game.
- No process can guarantee perfect. The method guarantees every round is checked against his record and never repeats a mistake on it.
- New character actions drawn in four directions at Kenmi quality remain the hardest art problem (4 Oct). The research must name a specific fix, a pack, an artist or a tool, rather than another bulk batch.
- On 29 Sep he preferred Sonnet 5.5's districts and interiors to Opus's in both comparisons, which is worth weighing when choosing who draws the stills.

## The open question

Who is the main player: a young child of about 6 to 9, an older child or teen, or an adult?
