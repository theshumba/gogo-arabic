---
date: 2026-09-25
branch: feat/oasis-visual-direction
status: in-progress
---

# Session handoff: gather every possible asset, update the plan, then build the Oasis

## Resume protocol

1. Read this whole file, then `AGENTS.md`, `docs/GAME-VISION.md` and `docs/PERFECT-GAME-PLAN.md`.
2. Run: `git status && git log --oneline -5`.
3. Open: `docs/scope/index.html` (full scope, 10 phases), `docs/mockups/index.html` (approved look), `scripts/asset-library/itch-packs.txt` (what is already downloaded).
4. Ask Melusi which new resource folders he has given access to, then start step 1 of "Exact next step".

> **Scope note:** all of this session's work is committed. `landing/` is unrelated older untracked work: leave it alone.
> **Owner:** Melusi. He is not an engineer. Plain language, no em dashes, one question at a time, lead with the outcome. No subagents unless he asks. He asked for research agents last session, but ask again before using them.

## Task state

**What we were doing:** The planning is finished. Melusi approved the 37 mockup screens as the exact look and journey he wants, and his only complaint was that the worlds feel bland and empty. Phase 0 (free asset library) and Phase 1 (saves and offline play) are done. Before building the Oasis, he wants **every resource we can get** gathered, the plan updated to use it, and a list of anything he has to download by hand.

**Exact next step:**
1. **Census his new resources.** He will give this terminal access to new folders. For each pack, record what it is, its tile size (16px is the Kenmi base, 32px needs scaling decisions), which world it suits, and its licence. Make preview strips with `scripts/asset-library/make-previews.py`, extending it to read the new folders.
2. **Download more, including non-commercial material** (his decision: "add it in for now"). Tag every non-commercial item in the manifest as `non-commercial: swap before release` so it can be replaced before launch. Candidates that were skipped last time for being non-commercial: Sprout Lands (Cup Nooble), Cozy Fishing (shubibubi), Pixel Fluffy Birds, Kenmi free packs, MMS-TTS Arabic voice, Piper `ar_JO-kareem`, caniaeast hijabi sprites. Also search again for more of each: Arabic or Middle Eastern buildings, interiors, characters, animals, fish, effects and ambience.
3. **Write the manual download list** as `docs/MANUAL-DOWNLOADS.md`. Include paid or login-only items with links and the exact place to put each file. Already known: the latest Kenmi Cute Fantasy updates 13 and 14 (interiors) from his itch.io library, Kenmi Cute Fantasy Desert if he doesn't already own the latest version, a free Freesound account plus API key (about 60 specific recordings are listed in the sound research below), and the Mozilla Common Voice Arabic dataset (free account).
4. **Update `docs/scope/index.html`** with the new resources and anything they make possible, such as new activities, animals, interiors or effects. Refresh the counts and the gallery.
5. **Commit** after the census and again after the scope update (local only, never push).
6. Then ask Melusi to approve starting **Phase 2: the Oasis at full quality**. That means four to six screens with districts, life, sound by location, the label rules, real interiors, camel riding and fishing.

**Open questions:**
- Where are his new resources? He'll say at the start of the session.
- Accounts and cloud saves are parked ("later"). They will need a new Firebase project (the Firebase CLI is already logged in) and him switching on Google sign-in.

**Blockers:**
- **Disk space.** About 6.7 GB was free at handoff. Stop downloading when free space drops below 3 GB, and tell him. The full Quran audio needs about 2 to 3 GB (`FULL=1 scripts/asset-library/fetch-quran-audio.sh`).

## Reasoning trail

**Decisions made:**
- **Plan and review on Opus Medium, build on Low.** Medium is for planning, debugging, art direction and the Oasis benchmark. Low is for repetitive building once a pattern is approved, such as worlds 3 to 8 and content lists.
- **Chests are earned, never sold.** Paid loot boxes count as gambling in some countries, and he agreed.
- **No music.** `playBGM` is now a no-op (`src/services/audio.js:7`).
- **Asset library stays out of git** (`/asset-library/` in `.gitignore`). Download scripts live in `scripts/asset-library/`, and each pack folder has a SOURCE.txt.
- **The phone is a companion app ("Gogo Pocket")** that syncs to the computer game. The full game stays on desktop.
- **Level system:** six Gogo levels, Alif to Waw. The CEFR, ACTFL and ILR matches are approximate and need a teacher's check.

**Tried and rejected:**
- **itch.io downloads with the `key=` from the download URL** fail with "invalid key". An empty `key=` works (`scripts/asset-library/fetch-itch.mjs`).
- **Downloading Lingua Libre 4 files at a time** gets rate-limited (HTTP 429). One at a time with pauses works.
- **Service worker cache lookups without `ignoreVary`** found nothing offline, because Vite sends `Vary: Origin`.

## Code anchors

- `scripts/asset-library/fetch-itch.mjs` downloads any free itch.io page: `node fetch-itch.mjs <dest> <url>`.
- `scripts/asset-library/itch-packs.txt` lists the 52 itch pages already fetched.
- `scripts/asset-library/fetch-bigsoundbank.sh` fetches CC0 sounds by topic (`TOPICS="..." N=6`).
- `scripts/asset-library/make-previews.py` writes `docs/scope/previews/*.png` and `docs/scope/packs.json`. After re-running it, re-inline `packs.json` into `docs/scope/index.html` (look for `const PACKS =`).
- `docs/scope/index.html` holds the scope page data arrays `C`, `WORLDS` and `PHASES` near the bottom.
- `src/services/saveManager.js:188` has `buildBackup` / `readBackup`, and `src/store/loadSave.js` holds the load-into-live-store reducer.
- `public/sw.js` and `scripts/generate-precache.mjs` handle offline play (the build stamps the file list).
- `AGENTS.md` has the test, build and verify commands.

## Research already done (don't redo it)

- **Sounds:** a free Freesound list for bazaar, camels, doves, oasis wind, wells, harbour, tents, footsteps, fishing, quills and cooking. Freesound needs a login, so those are for the manual list. BBC Sound Effects is non-commercial.
- **Quran:** EveryAyah per-verse audio (`https://everyayah.com/data/<Reciter>/zips/NNN.zip`) and QuranCDN word audio (`https://audio.qurancdn.com/wbw/SSS_AAA_WWW.mp3`). 893 Juz Amma words 404 there; try the Hugging Face dataset `dev-ahmedhany/quran-wbw-audio`. Tanzil text is CC BY 3.0 (verbatim only). The Quranic Arabic Corpus is GPL.
- **Paid packs noted as the best matches:** Kenmi Cute Fantasy Desert, PixyMoon Cute RPG Harbor ($4.99), Seliel Desert Sands and Grand Library, SakPix Arabian Nights.

## Git state snapshot

**Branch:** `feat/oasis-visual-direction`

**Status:**
```
?? landing/   (unrelated older work)
```

**Recent commits:**
```
b9186271 docs: add working notes with test, build and asset library commands
4945bcf8 fix: make saves loadable, portable and crash-free, and let the game run offline
4eb8e38a docs: add full scope page, asset library scripts and pack previews
60566fb2 docs: record the agreed vision, gaps and what can be built
6756b62d docs: make the mockups self-contained so they open on their own
717a127a docs: add every-screen HTML mockups and the plan to make the game feel finished
74ae78e0 Build playable oasis direction and preserve learning and local progress
3153bd32 Integrate existing Devin authored worlds for local visual development
e1e0f467 Add the Gogo Arabic world sandbox and deploy routing
da8b1523 fix(world): replace library garden scrub tiles
```

**Diff stat:**
```
(no unstaged changes)
```
