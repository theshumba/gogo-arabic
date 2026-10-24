# Arabic check of the rebuilt game, for a native speaker

Run `node scripts/revamp/check-arabic.mjs` to see the current findings. The exact rules are written at the top of that file, and `src/revamp/__tests__/arabic.test.js` runs the same check with the other tests.

It covers 1,310 Arabic strings that `/play` can show: the 851 words in the word list, the 14 opening phrases, 27 Souk and Spring lines, Ibrahim's 3 verses, 234 people's names, 145 place names, the menu labels, the word book's tab and the letter table.

The machine found nothing to fix. Every word carries harakat and none has a mark in an impossible place. No string contains Latin letters, tatweel, doubled spaces or reversed punctuation. All three verses match `asset-library/data/quran/quran-uthmani.txt` letter for letter, and every trial word has Arabic and a transliteration. What follows needs a native speaker's decision. None of it replaces the full review, and every entry is still pending one.

## All worlds

- Names and titles above the speech box are written in their resting form with no case ending, for example الشَّيْخ طَارِق, الْقُبْطَان رَاشِد and خَدِيجَة. Please confirm this is the style you want.
- Three pairs of words have the same letters but different marks. They look like genuinely different words; please confirm each pair:
  - جَمَلٌ (camel, Oasis) and جُمَلٌ (sentences, Library)
  - عَلَمٌ (flag) and عِلْمٌ (knowledge), both in the Library
  - عِبَارَةٌ (expression, Palace) and عَبَّارَةٌ (ferry, Coast)
- The two menu labels use different styles: مُرَاجَعَة (Review) has no ending, while دَفْتَرُ الْكَلِمَاتِ (Word book) has full endings (`src/revamp/RevampWorld.jsx:190-191`). Please pick one style.

## Oasis

- Ibrahim's verse notebook (`src/data/oasis/scholarsQuran.js`): 16:10 (water), 50:10 (palm) and 106:3 (house) all match the Quran text exactly, including the Uthmani marks. Each entry is still marked as waiting for a qualified teaching review. In two of them the verse uses a different form from the word being taught: وَٱلنَّخْلَ (the palms, many) against نَخْلَةٌ (one palm), and ٱلْبَيْتِ (with al-) against بَيْتٌ. This is a teaching choice, not a text error.
- رَمْل (sand, `src/data/oasis/groveCurriculum.js:12`) is the only noun in the word list written without its ending. Every other noun carries tanwin. Please decide whether it should too.
- The numbers one to ten (`groveCurriculum.js:4-6`) are in counting form with no ending (وَاحِد, ثَلَاثَة and so on), while twelve and sixteen carry endings (اِثْنَا عَشَرَ, سِتَّةَ عَشَرَ). Please confirm.
- Three opening places have no Arabic name on their place sign: downstairs, the bakery and the village corner (`scripts/revamp/places/downstairs.py`, `bakery.py`, `village_corner.py`). This may be on purpose for the first minutes. No name was invented.

## Library, Marketplace, Farmland, Camp

Nothing beyond the points above.

## Mountain

- Rahat (`src/revamp/story/mountain.js:132`) is written رَاحَت, ending in an open ت. The Arabic noun for rest is رَاحَة, ending in ة, and the word list's own rest word is رَاحَةٌ. رَاحَت is the Urdu and Persian spelling of the name. Please confirm the name and its spelling, or choose another name.

## Coast and Palace

Nothing was found here. These two worlds and the Mountain were joined last and hold 415 words and 115 names. The machine can only confirm that the marks are present and well placed, not that they are the right ones, so these three worlds should get the native speaker's attention first.

## What the machine cannot judge

- Whether each vocalisation is the right one, whether each word is the right fusha word for its meaning, and whether the transliterations are right.
- The native-review sheet (`native-review.csv`) was not found in `docs/` or `src/content/` on this branch, so this list does not refer to it.
- 33 words in the word list are not used by any trial or thing to look at in the rebuilt game (for example tarjama, matn, hashiya). They pass the check, but players may never see them.
