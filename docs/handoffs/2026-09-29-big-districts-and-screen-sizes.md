# Handoff: big districts and screen sizes (29 Sep 2026)

Variant: feature (design stills, no game code changed). Branch `feat/oasis-visual-direction`, local only, never pushed.

## Task state

**Where we are.** The look is approved (`docs/stills/`, 25 stills). The whole Oasis world was drawn twice on the same brief: `docs/stills-opus-test/` (Opus 5.5) and `docs/stills-sonnet-test/` (Sonnet 5.5). Melusi preferred **Sonnet's** six districts and three interiors, and **Opus's** world overview map (`docs/stills-opus-test/out/01-overview.png`, drawn in `docs/stills-opus-test/world.py` `overview()`).

**The problem he raised last.** Every still feels like a small zoomed-in window. Causes: the view is DS-sized (20×12 squares at 4x) on big screens, and each district is only one screen.

**Exact next action.** Make a new stills set in `docs/stills-v2/`, starting from Sonnet's builder (`docs/stills-sonnet-test/`, files `lib.py`, `build.py`, one file per district):
1. Each of the six districts as a **full, big map** (about 60×40 to 100×60 squares), shown zoomed out, full of things to find, with no dead empty areas. Keep Sonnet's strengths (one strong focal idea per area, many story details, varied ground).
2. **The same spot at three screen sizes**: phone sideways (2x, about 22×11 squares visible), laptop (3x, about 30×19), big monitor (4x, about 40×22). Never under 20×12 or over about 40×24.
3. A few **laptop-size moments** per district.
4. Keep Opus's world overview map style, updated to match the bigger districts.
5. Viewer fills the whole browser window (no dark frame shrinking the picture).
6. Review every still by eye (skill step 4), then commit locally.

**Open questions.** None blocking. Melusi asked for water to be animated in the game.

**Blocked on Melusi (not blocking stills).**
- Buying the packs in `docs/research/gaps-research-2026-09-29-part2.md` section 2. The pages are already open in his browser. When they land in `~/Downloads`, unpack them into `asset-library/`, tag each licence in `scripts/asset-library/licences.json`, and cut the pieces.
- The mosque interior commission (Kenmi or VectoRaith).
- Permission emails for Quran root and lemma data (QUL / Kais Dukes).
- A sunnah.com API key and a qualified reviewer.

## Reasoning trail

- **Stills before code.** Changing the game directly failed for months. Measure the reference, draw stills from real assets at one pixel size, get approval, then build. This is the `gogo-world-look` skill.
- **Sonnet builds from now on.** It beat Opus on visual composition in a fair test with the same skill. Opus-class models are for design decisions and review, if used at all.
- **Worlds, districts, maps.** 8 worlds (each ends with a master scholar), about 6 districts per world (each ends with a trial), about 30 to 45 maps per world. See `docs/WORLD-STRUCTURE.md`.
- **Learning rules.** Sound first for non-readers. The word book separates heard from learned. Trials test only taught words, asked the way they were learned. Quran verses are taken verbatim from `asset-library/data/quran/quran-uthmani.txt`, and no counts are shown without root-tagged data.
- **Tried and rejected.** Kenmi-base characters (he chose our own 16×24 cast). A DS-sized view on big screens (too small). One-screen districts (too small). Gemini's research report (wrong numbers, one invented project). Mana Seed art (licence bans AI-assisted work). AI-generated asset packs. Camel bells. Music of any kind.

## Code anchors

- The method and every rule: `.devin/skills/gogo-world-look/SKILL.md` (linked into `~/.agents/skills`, `~/.claude/skills`, `~/.codex/skills`, `~/.config/devin/skills`).
- Project notes: `AGENTS.md`. Journal: `docs/JOURNAL.md` (add an entry before ending). The private automatic log `docs/journal/build-log.md` rebuilds itself; never commit it.
- Approved look: `docs/stills/index.html`, `docs/stills/scenes.py` (scene builder), `docs/stills/sprites.py` (the cast, `G_CAST`).
- Sonnet's Oasis world: `docs/stills-sonnet-test/` (`index.html`, `lib.py`, the district files).
- Opus's overview map: `docs/stills-opus-test/world.py` `overview()`.
- Measurements: `docs/FEEL-GAPS.md`. Build plan: `docs/REBUILD-PLAN.md`. Research: `docs/research/`.
- Why you could walk through buildings: `src/game/systems/MapLoader.js:1754` (default 40×20 collision box).

## Git state snapshot

```
branch: feat/oasis-visual-direction
status: ?? landing/   (not from this session; leave it alone)
dbc17d02 docs: keep Sonnet's Oasis stills, record why they won and the screen-size rule
7595a01d docs: Opus test stills for the whole Oasis world
a11a8713 docs: research the art, animal, sound, Quran and Hadith gaps; journal entry
d22f90da docs: self-updating build journal, world structure, skill reaches every AI tool
7185b921 docs: stills for non-readers, Quran references in the word book, fair trials
f415c882 skill: gogo-world-look, the approved method for world look and feel work
```

## Resume protocol

1. Open the terminal in `~/Documents/GitHub/gogo-arabic`.
2. Read this file, `AGENTS.md` and the `gogo-world-look` skill in full, then look at `docs/stills/index.html` and `docs/stills-sonnet-test/index.html`.
3. Do the exact next action above.
4. `landing/` is untracked and unrelated to this work.
