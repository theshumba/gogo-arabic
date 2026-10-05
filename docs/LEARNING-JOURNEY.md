# The learning journey (first version, 5 Oct 2026)

Approved by Melusi on 5 Oct ("Yes, I'm happy with the learning journey page"), with none of its proposals dropped. The first hour is playable in the five openings (`experiments/five/`), all three levels.

When the player learns what, from the first screen to the eighth master scholar and beyond. It follows the opening Melusi approved on 29 Sep (`docs/stills/png/25-the-first-minutes-in-order.png`), the world themes he approved on 25 Sep (`docs/mockups/`), the world plan in `docs/WORLD-STRUCTURE.md` and the rules in the `gogo-world-look` skill. The first hour copies the shape of Platinum's, measured from `pret/pokeplatinum` scripts. It does not depend on 2D or 3D. Readable version: `docs/complete-game-brief/learning-journey.html`. The letter order is data in `docs/learning-journey/letter-path.json`, checked by `python3 docs/learning-journey/check-letter-path.py`.

Player: everyone 13 and over, built around late teens to early thirties, who cannot read Arabic yet. Players who can are found quietly (see "Three players") and skip what they know.

## Three tracks, side by side

| Track | Starts | Rule | End of the first district | End of the Oasis world | End of the story |
|---|---|---|---|---|---|
| Words, by ear | Minute 3, your room | Show the thing, then say the word. Looking adds it to the word book as heard; the see, hear, connect, practise steps make it learned | 16 learned (the approved Oasis trial count) | About 120 | About 800 to 1,200 |
| Letters, by eye | About minute 15, Fatima's bakery | A letter lights up only when it is the one letter in a word you don't know yet. The first word is the exception: Fatima spells it | 6 letters | All 28, plus ة and ء | Reading with fewer and fewer vowel marks |
| Speaking | Minute 6, Mum's good morning | Say it back, hear yourself beside a native voice. No score, never blocks, recordings stay on the device | Greetings and asking for bread | Greetings, requests, where things are, counting | Everyday conversations and formal speech |

Words run ahead of letters on purpose: the player understands and uses a word by ear first, then learns to read it. Trials ask each word the way it was learned, so nobody is tested on reading a word they only know by ear.

## The first hour, beat by beat

Minutes are design targets, not measurements. The right-hand column is the Platinum beat each one mirrors, measured from `pret/pokeplatinum` (`res/field/scripts/`).

| Minutes | Place | What happens | What you learn | What appears on screen | Platinum's matching beat |
|---|---|---|---|---|---|
| 0 to 3 | Title | Koi menu with the word of the day, the story crawl, choosing how you look | Nothing required | Koi menu, crawl, character creation (25 Sep) | Professor Rowan's introduction |
| 3 to 6 | Your room | Walk, bump, look at five things; each says its word. Mum's painted sign بَيْتِي asks quietly whether you can read it | 5 words heard; your level is found | Nothing but the world, one quiet level question | Bedroom: 10 script entries (TV, PC, Wii, sign, rival), 8 lines of text |
| 6 to 10 | Downstairs | Mum says صَبَاحُ الْخَيْرِ; you say صَبَاحُ النُّورِ back (or tap it). The bread basket is empty: go to Fatima | First exchange; first speaking | Text box | Mom: 8 things to look at, "don't go into the tall grass" |
| 10 to 14 | The village | قَرْيَةُ النَّخِيلِ fades in. People notice you. The road north is blocked for a reason. السَّلَامُ عَلَيْكُمْ with a neighbour | Greetings by ear; more words heard | Place name (fades), word book (first word found) | Twinleaf Town: 1 sign, 8 people, 4 buildings |
| 14 to 22 | Fatima's bakery | خُبْزٌ: see, hear, connect, practise; ask أُرِيدُ خُبْزًا مِنْ فَضْلِكِ. Fatima spells it: خ lights up (is it خ or ح?), then ب, then ز. You read your first word alone | First learned word; letters 1 to 3 and their vowel marks | Word card, play sound, two-choice answer; bag when you take the bread (proposal) | Route 202's catching tutorial: shown once, then you do it yourself |
| 22 to 30 | Carrying the bread home | Letters now light up on their own: بَابٌ (ا), زَبِيبٌ at Noor's stall (ي), بَيْتٌ (ت). At home you read Mum's sign بَيْتِي by yourself | Letters 4 to 6, found alone | Nothing new | Returning home: Mom gives the running shoes after the first battle (`GiveRunningShoes`) |
| 30 to 40 | Palm Village, free | Poke around; small requests from neighbours; review cards for words about to fade; a friendly game with Layla, who is learning too (proposal) | The rest of the 16 words; first reviews | Review cards | The first rival battle on Route 201, low stakes |
| 40 to 50 | The north road | The Oasis trial with Shaykh Tariq: opens at 16 of 16 learned and 97% strong; each word asked the way you learned it; calm mode without a timer | Proving the district's words | The trial | Route 201: 16 entries, 62 lines, starter and first battle |
| 50 to 60 | The road | Running is taught here; the ledge; finding things; at the grove gate, straw تِبْنٌ lights ن, the first letter of the Palm Groves | Letter 7 begins the next district | Running, map, menu | Running shoes in use; Sandgem's lab gives the Pokédex (`GivePokedex`), then Mom the journal |

Platinum also teaches that tools arrive as rewards once they are useful: the Pokédex only at the lab, the journal only after it, Poké Balls only at the catching tutorial, which needs the parcel errand done first (`FLAG_RECEIVED_PARCEL`).

## Three players, one world

The sign in your room (29 Sep still `02`) answers Yes, Some letters or Not yet, and the level keeps adjusting quietly from what you do. Certificates can be entered in settings.

| Player | At Fatima's (29 Sep stills `11`, `10`, `12`) | Letters |
|---|---|---|
| Never seen the letters | خ lights up in خُبْزٌ, with its sound; choose خ or ح | The letter path below |
| Knows the letters | Fatima asks مَاذَا تُرِيدِينَ؟ and you pick the word | Marked known after a quiet check; words and sentences come sooner |
| Reads well | تَفَضَّلِي، هٰذَا خُبْزٌ طَازَجٌ and you answer in Arabic | Skipped; vowel-mark help fades sooner |

## The letter path through the Oasis

Default order; the rule is what the game enforces, so a player who takes the Groves and the Spring in a different order still meets one new letter at a time.

| District | Letters, with the word that lights each |
|---|---|
| Palm Village | خ ب ز in خُبْزٌ (bread) · ا in بَابٌ (door) · ي in زَبِيبٌ (raisins) · ت in بَيْتٌ (house) |
| Palm Groves | ن in تِبْنٌ (straw) · ة in نَبْتَةٌ (plant) · ل in نَخْلَةٌ (palm) · م in خَاتَمٌ (ring) · ر in تَمْرٌ (dates) |
| The Spring | ء in مَاءٌ (water) · ج in جَمَلٌ (camel) · ح in تَحْتَ (below) · ق in قَمَرٌ (moon) · و in لَوْنٌ (colour) · ف in فَوْقَ (above) · ك in بِرْكَةٌ (pond) |
| The Souk | س in سُوقٌ (market) · ش in شُكْرًا (thank you) · ع in عَسَلٌ (honey) · د in دَقِيقٌ (flour) · ه in دِرْهَمٌ (dirham) · ص in صَابُونٌ (soap) |
| The Scholars' Quarter | ث in ثَلَاثَةٌ (three) · ذ in ذَهَبٌ (gold) · ط in طَرِيقٌ (road) · ظ in ظِلٌّ (shade) · ض in أَرْضٌ (earth) · غ in غَزَالٌ (gazelle); the kuttab's board completes all 28 in order |
| The Caravan Road | No new letters: sun and moon letters under the open sky (اَلشَّمْسُ, اَلْقَمَرُ), signposts, directions |

Payoffs to build in: Mum's sign بَيْتِي becomes readable at the end of the first hour; her good morning صَبَاحُ الْخَيْرِ becomes fully readable once ص arrives in the Souk; مِنْ فَضْلِكِ once ض arrives. New words to add and check: زَبِيبٌ, تِبْنٌ, طَرِيقٌ, ظِلٌّ, أَرْضٌ, غَزَالٌ (the rest are already in the game's data or the five openings).

## The Oasis, district by district

| District | Letters | You can by its trial | Speaking | Trial (names from `WORLD-STRUCTURE.md`) | New on screen |
|---|---|---|---|---|---|
| Palm Village | 6 | Greet, thank, ask for bread; read your first words | Greetings, asking | Shaykh Tariq | Everything in the opening |
| Palm Groves | 4, plus the ending ة; the article اَلْـ with moon letters | Count to ten by ear; read palm, dates, sand | Counting the harvest | Omar the farmer | Journal, with the first side request (proposal) |
| The Spring | 6, plus hamza ء | Say where things are (above, below, behind) | The echo in the cave behind the waterfall (proposal) | Khadija the healer | Voice practice: record and replay |
| The Souk | 6 | Buy something, ask how much, thank | First haggling | Hassan the trader | Shop and coins |
| The Scholars' Quarter | 6, then the full alphabet | Read any short fully vowelled word, slowly; write your name | Reading words aloud | Ibrahim the librarian | Alphabet board, writing pad, Quran word pages |
| The Caravan Road | None | Read signposts, follow directions | Asking the way | Captain Rashid, then the Oasis master scholar | World map, the scholar's challenge, the manuscript page |

Quran words carry their mark from the first district (the 29 Sep word book shows نَخْلَةٌ, بِئْرٌ, خُبْزٌ, مَاءٌ and بَيْتٌ marked). The Scholars' Quarter is where they are studied, with verses taken verbatim from `asset-library/data/quran/quran-uthmani.txt` (for example مَآءً in 2:22, checked in the file).

## Eight worlds, then a world that keeps going

Themes and Arabic names from the 25 Sep screens. Each world gets its own detailed journey before it is built; about 120 words each.

| World | Theme | New Arabic | You can by its master scholar | Speaking |
|---|---|---|---|---|
| 1 · قَرْيَةُ الوَاحَةِ The Oasis | Letters and greetings | All 28 letters and vowel marks; home, food, nature, places | Read short vowelled words; greet, ask, say where things are | Greetings and requests |
| 2 · المَكْتَبَةُ القَدِيمَةُ The Ancient Library | Reading and the script | Joining shapes, shadda, hamza seats, long and short vowels; هٰذَا sentences, adjectives, masculine and feminine | Read short vowelled sentences; write simple words; describe things | Reading aloud |
| 3 · سُوقُ الصَّحْرَاءِ The Desert Market | Numbers, prices and buying | Numbers to 1,000, money, question words, "I want", present-tense verbs | Buy, sell and haggle; ask and answer questions | Haggling |
| 4 · الحُقُولُ The Farmland | Nature and everyday verbs | Daily verbs and commands, seasons, word families from three-letter roots | Describe your day; give and follow instructions | Instructions |
| 5 · مُخَيَّمُ البَدْوِ The Bedouin Camp | Poetry and description | Describing, comparing, "the house of the man"; verified classical lines only | Describe and compare; follow a story told aloud | Describing |
| 6 · قَرْيَةُ الجَبَلِ The Mountain Village | The body, health and the weather | Body, health, feelings, weather, the future with سَـ and سَوْفَ | Say how you feel, ask for help, make plans | At the healer's |
| 7 · المِينَاءُ The Port | Travel, directions and the past tense | The past tense, travel, directions, time and dates | Tell what happened; plan a journey | Telling what happened |
| 8 · القَصْرُ المَلَكِيُّ The Royal Palace | Formal and Classical Arabic | Formal speech and letters, word endings in careful reading, longer classical texts, Quranic words in context | Read a short classical passage with help; speak formally | A formal audience |

After the eighth scholar the world carries on: home, work and trades, new people, seasonal events, and the focus paths (Quran, poetry, classical texts, news, everyday life), with vowel marks fading further. The order of grammar inside the worlds needs a qualified Arabic teacher's check; no CEFR level is claimed.

## What appears when

| When | New on screen | Source |
|---|---|---|
| First launch | Koi menu with word of the day, story crawl, character creation | 25 Sep screens |
| Your room | Only the world; one quiet level question | 29 Sep stills |
| Downstairs | Text box | 29 Sep stills |
| The village | Place name (fades); word book when the first word is found | 29 Sep stills |
| Fatima's bakery | Word card, play sound, two-choice answer | 29 Sep stills |
| Taking the bread | Bag | Proposal: the first thing you carry |
| Before the road | Review cards, the trial | 29 Sep stills |
| The road | Running, map, menu | 29 Sep stills |
| Palm Groves | Journal | Proposal: the first side request |
| The Spring | Voice practice | Proposal: the echo cave |
| The Souk | Shop, coins | Proposal |
| Scholars' Quarter | Alphabet board, writing pad, Quran word pages | Quran pages in the 29 Sep word book; the rest proposals |
| End of the Oasis | World map of eight worlds, scholar's challenge, manuscript page, chests | 25 Sep screens |
| The Ancient Library | Vowel-mark help starts to fade on words you know well | 25 Sep learning settings |

## Trials and scholars

A district trial opens when every district word is learned and 97% strong in review (both settings). Each word is asked the way it was learned, with a generous time and a calm mode without a timer. Passing needs every word right with no mistakes; "not yet" is gentle and fixable. A word only heard is never tested. The master scholar asks the whole world's words, awards a manuscript page and opens the next world.

## What this means for the stills and the build

- Signs, labels and notes need two states: unreadable decoration, and readable once the player knows their letters.
- Every letter needs its object in its place: straw at the camel pen, raisins at Noor's stall, Jaddah Salma's ring, the dyers by the reeds, the honey seller, the soap maker, the gazelle in the school garden, and so on (`letter-path.json`).
- The learning moments are places: Fatima's counter, the echo cave, the kuttab's alphabet board, price tags in the souk.
- The first district stays small, with exactly what the first hour needs: five things in your room, eight downstairs, the village objects for the 16 words.
- The same list holds in 2D or 3D.

## To settle

- Proposals: the bag with the bread, the journal with the first side request, the echo cave, Layla as a friend who is also learning, and choosing your focus on the road out of the village (like Platinum's starter) instead of at the very start.
- Some names repeat between district trials and world masters in the older plans (Tariq, Hassan, Omar, Khadija, Ibrahim, Rashid). Settle them when the story is written.
- A qualified Arabic teacher checks the letter order, the words and the world ladder before building.
