# The complete game: Melusi's request, played back (5 Oct 2026)

Restated from his messages of 5 October 2026 so he can confirm or correct it before the research starts. The readable version with pictures is `docs/complete-game-brief/index.html` (Desktop copy: `GoGo - Complete Game Brief.html`). Nothing in the game was built or changed.

## What he asked for

1. **Verdict on the five openings.** The DS pixel version (variation 1) is the favourite, but "it's honestly just like all the other stills I have". It is not the step up in beauty he wants.
2. **Research and planning at maximum depth,** ending in stills so beautiful they become the blueprint for the whole game: the look, front end and back end, UX, UI and the placement of everything.
3. **Everything gathered so far, looked at again:** the asset library (19 GB: art packs, sounds, Quran and word audio, Arabic fonts, voice models), the 500-picture reference library, the research vault, the 331 GitHub projects on record (the Pokémon reconstructions, Pokémon Essentials, Tuxemon, Monster Tamer, Grid Engine and the rest) and the 107 game-source entries reviewed on 1 Oct. Download more where there is a gap.
4. **A complete game:** Gogo Arabic as a full 2D game in the style of the DS Pokémon games, as expansive and beautiful as Romestead and the seven others from the 1 Oct research: Eastward, Core Keeper, Necesse, Kynseed, Fields of Mistria, Stardew Valley and Sea of Stars.
5. **The measure of success:** "when the person finishes the game, they should be able to speak a decent amount of Arabic".
6. **No end to the world:** the story can finish, the game should not.
7. **His question:** whether when and how letters, words and the rest are learned changes how the game is built, in UX and UI.
8. **His first fallback:** rebuild one of the DS or 3DS Pokémon games themselves into Gogo Arabic, with Gogo's learning systems inside it.
9. **Who it is for (decided 5 Oct):** everyone 13 and over, built above all for late teens to early thirties. He is 25.
10. **An HTML page** explaining what this brief actually contains, because the written version was hard to follow.
11. **A capability test:** see what could be built with a complete Pokémon-style game and all its source code, such as Pokémon Uranium. He asked whether copies of the official games from 2006 to 2017 (2D preferred) and of Uranium could be gathered for local experiments only, never published.

## The answer to his question: yes, for almost everything the player meets

The look does not depend on the teaching order. Art style, colour, light, people and how beautiful each place is can be researched and perfected now. Everything below does depend on it:

| Learning decision | What it decides in the game |
|---|---|
| Who the player is | How much text, the tone of the story, pace, how much is explained |
| When letters start, and in what order | Which words each place teaches, so the order of places and what stands in them; whether signs, labels and notes can be read yet |
| How a word is taught | The look-at moment: play button, word card, one letter lit up, how much English shows |
| When the player can read alone | How the text box works and when the help fades |
| How the level is found | The first five minutes: a menu of choices, or straight into the bedroom |
| When each tool becomes useful | When the bag, word book, map and menu appear |
| What each trial and scholar tests | Listening, reading, writing or speaking screens |
| Whether speaking is in | A microphone moment, recording and replay |

### Why it feels like "you just load in"

Four different answers about letters are on file:

- **The main campaign** (`src/data/mainQuestline.js`): the second main quest makes the player learn the first five letters and pass Scholar Yusuf's alphabet quiz.
- **The approved 25 Sep screens** (`docs/mockups/`): before entering the world, choose start from zero, enter your level, or take a short test.
- **The approved 29 Sep stills** (`docs/stills/png/02`, `10`, `11`, `12`) and the `gogo-world-look` rules: a sign Mum painted in your room quietly asks whether you can read it, and at the bakery the same moment changes with the player. Someone who has never seen the letters gets خ lit up in خُبْزٌ, someone who knows the letters picks the word, someone who reads well gets a full sentence.
- **The five openings** (5 Oct): none of the 29 Sep learning moments were built in. About twenty object words are heard, one word (خُبْزٌ) is taught, one listening check, no letters at all.

The 29 Sep stills are the newest approved answer, but they only cover the first minutes. Each world has a theme (letters and greetings in the Oasis, reading in the Library, numbers in the Souk, and so on), but nothing says which letter, word, sentence and screen arrives when, from the first screen to the eighth scholar. That plan comes first, designed together with the stills.

## The Pokémon question

- **What Uranium is:** not a version of an official game. A fan-made PC game built in RPG Maker XP by two fans, JV and Involuntary Twitch, over nine years: its own region (Tandor), 8 gyms, 13 towns, over 150 new creatures and a new Nuclear type. Version 1.0 came out on 6 August 2016 ([Wikipedia](https://en.wikipedia.org/wiki/Pokemon_uranium); region and creature counts from the fan-run [pokemonuranium.org](https://www.pokemonuranium.org/) and [pokemonuranium.co](https://pokemonuranium.co/about.html)) and was pulled days later after takedown notices from lawyers for Nintendo of America ([WIRED](https://www.wired.com/story/nintendo-takedown-pokemon-uranium/)).
- **The official games in his range:** the ones that look 2D are the DS games: Diamond and Pearl (2006), Platinum (2008), HeartGold and SoulSilver (2009), Black and White (2010), Black 2 and White 2 (2012). From X and Y (2013) to Ultra Sun and Ultra Moon (2017), the 3DS games are 3D.
- **Copies of the official games or of Uranium** are not part of the plan.
- **Why re-skinning one would not work anyway:** the code, maps and art remain Nintendo's however much is changed, so the result could never be sold or published. It is also harder, not easier: the DS games are C code for two 256×192 screens and their text was never built for joined right-to-left Arabic with vowel marks, so every learning system would be rewritten inside them.
- **The same test, done another way: Tuxemon.** A complete, free and open Pokémon-style game whose code is public under the GPL v3 licence: JSON game data, maps made in the Tiled editor, story scripts, NPC scripting, a mod system, 393 monsters, 208 NPC sprites and 223 items ([repository](https://github.com/Tuxemon/Tuxemon)). Proposed test: download it, run it on this Mac, take it apart, then turn its first town into a Gogo version locally with our Palm Village, our people and Arabic words. That is the re-skin idea, done with a game whose insides we are allowed to open. Its art licences are listed separately in its `ATTRIBUTIONS.md` and must be checked before anything leaves the experiment. The Mac already has Python 3.11 and 3.12; it has only about 7 GB of disk free.
- **Measuring Pokémon itself** continues from the public reconstructions, as the step timing and town sizes in `docs/FEEL-GAPS.md` already were.

## Defaults picked (veto any)

- **Platform:** a 2D game for the browser and phones, with DS Pokémon's structure. It does not run on a Nintendo console.
- **Player:** 13 and over, built around late teens to early thirties. The story, humour and stakes are pitched at young adults, the pace can be quicker and short explanations of how Arabic works are welcome, but nobody is assumed to read Arabic on day one. Teenagers are still minors: no open chat, anonymised analytics, and an age check before online saving (the age a teenager can sign up alone is 13 to 16 depending on the European country, 13 in the UK).
- **Shape of the game:** the story ends after the eighth master scholar, like the eighth gym and the Elite Four. The world carries on: home, work, trades, new people and deeper Arabic through the focus paths (Quran, poetry, classical texts, news, everyday life), the way Stardew Valley and Romestead carry on.
- **Letters:** from the first minutes, one at a time, inside words already heard, as the 29 Sep stills show (خ lights up in خُبْزٌ). The kuttab later completes the alphabet rather than starting it, and the old five-letter quiz gate goes.
- **Level:** no test up front; the 29 Sep approach (the sign in your room) wins over the 25 Sep level screens. The certificate option can live in settings.
- **Speaking:** in. Lines are said aloud to people in the world, recorded and played back beside a native voice. No accent score the game cannot back up (the research vault found no service that grades Arabic learner pronunciation reliably yet), and speaking never blocks the story.
- **"A decent amount of Arabic":** eight worlds at 100 to 150 words each (`docs/WORLD-STRUCTURE.md`) is about 800 to 1,200 words by the last scholar, with the sentences to use them. A teacher sets the real target; no CEFR claim without testing.
- **Spending:** free downloads go ahead; anything paid waits for his yes.

## What happens next, in order

0. **The Tuxemon test (proposed first).** Take a complete open game apart and rebuild its first town as Gogo, locally, to show what can be done with a whole game's insides.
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
- The Mac is 99% full (about 7 GB free), which limits large downloads.

## His later questions (5 Oct), answered

Full answers with sources: `docs/complete-game-brief/answers.html` (Desktop copy: `GoGo - Your Questions Answered.html`).

- **ElevenLabs:** yes, it speaks Arabic, including its newest model, Eleven v4 (90+ languages). It can voice every character if lines are generated once at build time and every teaching line is checked by a native fusha speaker. Its Arabic pronunciation control is limited to re-spellings, and it is never used for the Quran or for music. No ongoing subscription is needed: files made during a paid month stay commercially usable forever after cancelling, so the pattern is one paid month per finished, checked batch of lines (through the API, v4 is $0.08 per 1,000 characters; Pro at $99 includes about 1.24 million and lossless WAV). The private first test fits the free plan.
- **Uranium:** yes, the complete game still exists and copies circulate. It is a Windows game built in RPG Maker XP with Pokémon Essentials, not a hack of a DS game.
- **Re-skinning a DS Pokémon game with Arabic fixed:** it would not solve most of his problems. Of nine problems it solves two (movement feel, menus and pacing), partly solves one (layout, only with Pokémon's own maps), leaves three unsolved (art, content, phones), makes two worse (the learning systems, legible Arabic on a 256×192 screen) and makes selling impossible.
- **An X and Y style 3D game:** everything except the art can be built to that standard. Every playable 3D attempt so far was built from code shapes with no real 3D art; Mint, now connected, has never been used. Whether it can look as good as X and Y is unproven, and one small opening built with real 3D art would settle it.
- **Recommended order:** start the learning journey now (it does not depend on 2D or 3D), settle 2D or 3D with one fair test using Mint, voice that test with ElevenLabs, then the look study and stills, and the Tuxemon test only if 2D wins.
- **pret/pokeplatinum or Tuxemon:** pokeplatinum is better for measuring Platinum and is already used for that; Tuxemon is better for taking a whole game apart and rebuilding it, because pokeplatinum is unfinished, rebuilds the retail game, needs Wine on a Mac and nothing in it can be reused.

## The learning journey (started 5 Oct)

First version: `docs/LEARNING-JOURNEY.md`, readable page `docs/complete-game-brief/learning-journey.html` (Desktop copy: `GoGo - The Learning Journey.html`).

## Waiting for

His verdict on the learning journey's proposals, his yes for Mint credits if the 3D test goes ahead, and an ElevenLabs account when the voice test starts.
