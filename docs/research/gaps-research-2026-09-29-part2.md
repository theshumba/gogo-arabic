# Filling the gaps: art, animals, sound, Quran and Hadith data (29 Sep 2026)

Five research passes on what `docs/WORLD-STRUCTURE.md` needs but we could not fill. Web findings were checked on live pages by the researchers; items they could not confirm are marked unverified. Local findings come from `asset-library/`, `public/assets/` and `scripts/asset-library/licences.json`.

## 1. What we already have (more than we thought)

- **Oasis houses, interiors, spring, waterfall, cave, groves, tents, dunes, market stalls:** covered at 16 px by the Kenmi packs (including the newer `asset-library/art/kenmi-latest/`), the VectoRaith pieces, `glionox--desert-tileset`, `thestarvingartificer--market-stalls`, `gfragger--the-magic-market` (CC0) and `murphysdad--rpg-asset-pack` (has a 16 px library).
- **Sound:** about 1,500 CC0 field recordings in `asset-library/audio/bigsoundbank/` plus Kenney and OpenGameArt packs: footsteps on sand, stone, grass, wood, carpet, gravel, mud and snow; streams, waterfalls, fountains, sea; birds, crickets, frogs, goats, sheep, donkeys, horses, cats; doors, locks, fire, tent flaps, buckets, page turns, market murmur.
- **Animals in art:** camel (16 px, Kenmi desert), sheep, horse, chicken, cow, duck, goose, swan, bees, butterflies, vulture, scarab, 100 fish (CC0).

## 2. Buy (cheap, same artists or CC0, 16 px)

| Pack | Covers | Price | Licence notes |
|---|---|---|---|
| VectoRaith Interior Essentials (vectoraith.itch.io/interior-essentials) | houses, kitchen, blacksmith forge, shop counters, floors, walls | $3 | Same artist as our buildings. Commercial OK. |
| VectoRaith Farm and Cute Animals (vectoraith.itch.io/top-down-rpg-sprite-pack-farm-and-cute-animals) | goat, sheep, chickens, 4 street cats, rabbit | about $10 | Commercial OK; "no AI learning" clause bans training on the art, not AI-assisted building (Melusi's call). |
| VectoRaith Wild Animals (vectoraith.itch.io/wild-animals-top-down-sprite-pack) | fennec fox, gazelle, jerboa, frogs, hare, 32 px camel and horse | $10 | Same as above. |
| Idylwild's SNES Interior Tileset (idylwild.itch.io) | 750 tiles: bookshelves, desks, cushions, scrolls, lamps | free | CC0. |
| Tiny Library (itsblubrry.itch.io/tiny-books-scrolls) | 160 books and scrolls, lectern, inkwell | free | CC BY 4.0: credit needed. |
| Maru Library Interior (maru-98.itch.io) | purpose-built 16 px library | unverified | Check the licence before buying. |

Also worth checking in the Kenmi catalogue (bundle $17.50): Shroomlands, Volcano, Characters, Farming Icons, if not already owned.

## 3. Commission (one prop sheet, about 30 to 50 tiles)

Nothing exists at 16 px for the **mosque interior**: mihrab, minbar, prayer rugs (single and rows), rahl (Quran bookstand), Quran shelf, shoe rack, wudu basin, hanging mosque lamp, mashrabiya window screen, low majlis seating and cushions. Best commission choice: **Kenmi** (takes commissions through the Cute Fantasy Discord; exact style match) or **VectoRaith** (drew our Arabian buildings). **Northsoft Studios** (a Muslim developer, CC0 mosque interior at 32 px) is a possible collaborator. The only existing reference art is 32 px or 8 px and cannot be shipped without redrawing.

## 4. Draw ourselves (the same hand-drawn method as the cast)

Loom and weaving gear, bread oven and bread display, Arabic-lettered shop signs (render Amiri or Noto Naskh onto blank signboards), sitting and loaded camel, donkey, falcon, oryx, hedgehog, desert lizard, irrigation channel edges, fort ruins (from temple, obelisk and rock pieces), and townspeople poses (sitting, sweeping, carrying baskets, fishing, selling).

Later worlds also have gaps: a **snow and mountain tileset** (Mountain Village), **palace throne room and interiors** (Royal Palace), **grand library halls** (Ancient Library), and **large harbour buildings** (Coastal Port; PixyMoon Cute RPG Harbor, $3.34, is already on the manual download list).

## 5. Do not use

- AI-generated packs: SakPix Desert/Arabian Nights megapack, all Cute SCKR packs, godboyhappy Desert Bazaar, VibeForge, FOTOPIXY (study only).
- Mana Seed / Seliel (licence bans AI-assisted projects).
- Minifantasy Persian Palace (8 px) and the Arabian Nights RPG Maker pack (32 px; the Steam version is also locked to RPG Maker): reference only.
- Non-commercial local packs: sprout-lands, little-town, cozy-fishing, pixel-fluffy-birds, pixel-wanderer animals, the CaniaEast hijabi sprites.
- In the existing sound library: `audio/ambient/oga-free-general-ambience-sounds/crowd_-_street_parade_with_music.mp3` (music), bigsoundbank `horse/bells-of-santa-claus-*`, `river/chimes-*`, `bowl/tibetan-bowl-*`, and any recording with cars, electric appliances or modern alarms.

## 6. Sound gaps

Missing: Middle Eastern souk murmur without music or English, desert wind, palm leaves in wind, more camel sounds, bread oven, loom, forge bellows, children playing. Sources: Freesound recordings (filter to CC0 or CC BY; candidates include Istanbul Spice Bazaar 274968, Grand Bazaar 202828, Ramallah evening bazaar 819223, Oman "oasis palm leaves in wind" 682102, Sahara camel 735943; each page's licence must be checked), Sonniss GDC bundles (commercial, no credit, bans AI training), Pixabay (commercial, no credit). BBC Sound Effects is not usable commercially.

Sensitivities the researcher raised: the adhan, if used at all, should be distant, occasional and heard from the mosque district, never looped or used as a cue. Camel bells should be left out; the researcher cited hadith on caravans with bells (Sunan an-Nasa'i 5219, listed at sunnah.com/nasai/48). That reference must be checked by a qualified person before it is quoted anywhere; the decision to leave bells out stands either way.

## 7. Quran and Hadith data for the word book

- **Verse counts need root and lemma tags.** From the Quranic Arabic Corpus dictionary: root ن خ ل appears 20 times (11 نَخْل, 7 نَخِيل, 2 نَخْلَة); root م و ه (water) 63 times (corpus.quran.com/qurandictionary.jsp?q=nxl and ?q=mwh). Counts in the game must be computed from a tagged dataset, never from plain text search.
- **Licences are the blocker.** The Quranic Arabic Corpus morphology file is GPL with "changing it is not allowed" and a stated research-only intent: do not ship data derived from it without permission. The Quranic Universal Library (qul.tarteel.ai, by the Quran.com team) offers root, lemma and stem data built for apps, but its per-dataset licence is unconfirmed: ask the Tarteel team in writing (github.com/TarteelAI/quranic-universal-library) before relying on it. Fallback: ask Kais Dukes (the corpus author) for a commercial licence.
- **Hadith:** request a sunnah.com API key describing the game (reproducing selected hadith for teaching is allowed; mass copying is not). Develop with fawazahmed0/hadith-api (Unlicense) and spot-check against sunnah.com. Limit to Sahih al-Bukhari and Sahih Muslim at first, always show the grade and who graded it, link the reference, and have every chosen hadith approved by a qualified person. There is no tagged morphology of the hadith corpus, so matches must be checked by hand.
- **English translation:** Pickthall (1930) is public domain and safe to bundle; Saheeh International only through the Quran.com API under its developer terms.
- **Attribution to show:** Tanzil (Uthmani text, CC BY 3.0), Quran.com (word by word), sunnah.com (each hadith), and whichever morphology source is cleared.

## 8. Owner actions (need Melusi)

1. Buy the VectoRaith and free packs in section 2 (about $23 in total).
2. Commission the mosque prop sheet from Kenmi or VectoRaith.
3. Email the Tarteel team (QUL) and, if needed, Kais Dukes about commercial use of root and lemma data.
4. Request a sunnah.com API key.
5. Find a qualified Arabic and Islamic studies reviewer for word roots, highlighted verses and every hadith.
