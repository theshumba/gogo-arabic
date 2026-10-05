# Gogo Arabic, working notes

Read `docs/GAME-VISION.md`, `docs/PERFECT-GAME-PLAN.md` and `docs/scope/index.html` first. The approved look is `docs/mockups/index.html`.

## Commands
- Dev server: `npx vite --port 3131` (port 3000 is often taken by another project).
- Unit tests: `npx vitest run`. `WorldSnapshot.test.js > oasis_village` was already failing before 2026-09-25.
- Build: `npm run build` (runs `scripts/generate-precache.mjs`, which stamps the offline file list into `dist/sw.js`).
- Save checks in Chrome: with the dev server running, `GOGO_BASE_URL=http://localhost:3131 node scripts/verify-saves.mjs`.
- Offline check: `npm run build && npx vite preview --port 3132`, then `node scripts/verify-offline.mjs`.
- Oasis journey: `GOGO_BASE_URL=http://localhost:3131 node scripts/verify-oasis-journey.mjs`, then the same for `scripts/verify-oasis-return.mjs` (run in that order; the second reuses the first one's saved profile).
- Browser tests use disposable Chrome profiles. Never touch the owner's real saves.

## Active direction (1 Oct 2026)
- **Latest verdict:** Melusi rejected the playable courtyard's scale, placement, carried bread, unsupported lanterns and collision. These examples describe a systemic quality problem. Read `docs/GAME-QUALITY-AND-HIRING.md`. Correct and inspect the whole place before expanding it. Mechanical success is not visual approval. Never reuse an inventory icon as a carried world prop; derive collision and surface attachments from the visible object's placement.
- Melusi explicitly wants autonomous ongoing implementation towards Romestead-level world depth. Carry routine building, art preparation and testing; ask only for consequential choices, spending, credentials/connections or publishing. Older per-stage approval stops are superseded. No subagents. Read `docs/LIVING-WORLD-BUILD.md` and the latest journal.
- First chapter: a working bakery courtyard at `/courtyard.html`, built in `src/game/living/` with its own save, then integrated deliberately into the campaign. This is part of the larger build, not the definition of a finished game.
- **5 Oct:** Melusi asked for the complete game (DS Pokémon structure, Romestead depth, players finish able to speak Arabic, a world that never ends) and decided the audience: everyone 13 and over, built around late teens to early thirties. His request, the four conflicting answers about when letters start, the defaults and the research order are in `docs/COMPLETE-GAME-BRIEF.md` (readable page: `docs/complete-game-brief/index.html`). Copies of commercial Pokémon games or Pokémon Uranium are not gathered; the capability test proposed instead uses Tuxemon (open source). His later questions (ElevenLabs voices, Uranium, re-skinning a DS game, an X and Y style 3D game) are answered in `docs/complete-game-brief/answers.html`. The learning journey (first version) is `docs/LEARNING-JOURNEY.md` (page: `docs/complete-game-brief/learning-journey.html`); its letter order is `docs/learning-journey/letter-path.json`, and after editing it run `python3 docs/learning-journey/check-letter-path.py` then `python3 docs/learning-journey/render-tiles.py`. Desktop copies of all three pages: `python3 docs/complete-game-brief/build.py`. Use both reference games wherever they help (Melusi, 5 Oct): `pret/pokeplatinum` to read and measure Platinum (never build it or reuse anything from it), and `Tuxemon/Tuxemon` (GPL-3.0, about 336 MB) for how a complete open game structures maps, event scripts, dialogue and characters. Jev (TypeSafe) is not used for Gogo (Melusi, 5 Oct: he wanted it for visuals, and it only reads text). He approved the learning journey and said to build: its first hour is playable in the five openings (`experiments/five/`, see its README; checks: `node experiments/five/tests/check-learning.mjs` and `node experiments/five/tests/play.mjs <variation>` with `node experiments/five/serve.mjs` running). Next: his verdict after playing it, then one fair 2D or 3D test of the opening with real 3D art from Mint and ElevenLabs voices, which waits for his yes on Mint credits and an ElevenLabs account.

## Stills (next look, 29 Sep 2026)
- **1 Oct reference decision:** Melusi named Romestead as exactly the feel and depth he wants, and requested broad research into comparable games, tools and sources. Keep Kenmi as the animal-art quality reference. This authorizes research, not an engine replacement or another bulk animal batch. Findings: `docs/research/romestead-and-pixel-worlds-2026-10-01/index.html`.
- **1 Oct review of the expanded batch:** mixed verdict on the collection, emphatic rejection of the new animals. Melusi expected them to look like Kenmi art. All 52 new animals, aquatic creatures and insect effects have been removed. Keep existing Kenmi animals. Do not regenerate this rejected style or treat the retained 448 designs as individually approved. This verdict supersedes any general approval inferred for the large batch.
- **1 Oct decision:** keep the approved pixel-art look. Melusi declined the Blender-rendered village direction; he wants more detail, life, motion and things to do within the existing look. `docs/stills-living-world/` contains ten original animation samples, an additive village study and a sourced tool/asset shortlist. Melusi approved these samples and the HTML viewer, calling the work "really good". Extend that look into a full library catalogue and a first batch of 500 distinct original designs, at least 100 animated. Recolours and frames do not count as designs. Explore Higgsfield alongside the pixel work. This approves the art direction, not wholesale playable integration. See `docs/handoffs/2026-10-01-full-asset-catalogue-and-expansion.md`.
- `docs/stills/index.html` is the viewer; `python3 docs/stills/scenes.py` rebuilds the world images in `docs/stills/out/` (composed at native 16px, scaled 4x as a whole). Characters are drawn in `docs/stills/sprites.py` in two styles (bought Kenmi base, and our own 16x24 cast). Rendered PNGs of every screen are in `docs/stills/png/`.
- Feel targets and measurements: `docs/FEEL-GAPS.md`; research: `docs/research/`.
- Melusi approved the stills on 29 Sep 2026 ("exactly what I wanted"). For any look or feel work: measure the reference first, show stills built from real assets at one pixel size, and only then change the game. Characters are hand-authored pixel grids in `sprites.py`, not generated or resized art.

## Review tool (Melusi circles what is wrong in the stills)
- `docs/review-tool/`: double-click `Stillroom.command` (or `node docs/review-tool/server.mjs`, port 3171, `NO_OPEN=1` to skip opening a browser). It lists every `docs/stills*` folder, so a new stills folder appears by itself.
- Folders may hold PNGs in `png/`, `out/` or the folder itself. His work is saved in `docs/review-tool/data/review.json` (verdicts, circles, notes, statuses, model comparisons). Every save also rewrites `data/fix-list.md` (open red circles with pixel position, circled crops in `data/crops/`, and the map squares and things inside) and `data/taste.md` (liked, binned, green circles, repeated problem labels, comparison wins).
- **Before drawing any new stills or changing any look, read `data/taste.md` and `data/fix-list.md` if they exist and open the pictures they name.** Build toward the liked and green, away from the binned, never repeat a fix-list mistake.
- When asked to fix stills, read `data/fix-list.md` first and look at each crop. Redraw the still, then leave every circle open: only Melusi marks a circle Fixed. Never edit `review.json` yourself.
- Every new stills builder writes `things.json` next to its stills, generated from its own placement data (format in `docs/ASTRA-TEST-PROMPT.md`), so circles can be matched to things. Older sets without it only get pixel positions and crops (`stills-v2-opus61` uses its manifest and composition list).
- Latest state and next steps: `docs/handoffs/2026-09-30-review-tool-and-stills.md`.
- Problems that repeat in `taste.md` become rules: add them to the `gogo-world-look` skill and to the checks in the stills builder.

## Visual reference library (1 Oct)
- Melusi requested 500 reference pictures from similar games. The catalogue is `docs/reference-library/catalog.json`; Desktop launcher: `Gogo - Reference Room.command`. Stillroom has a References link.
- Before composing new scenes, read `docs/reference-library/data/taste.md` if present and use `python3 docs/reference-library/find.py <scene words> --limit 8 --output docs/reference-library/data/current-brief.md`. Open its pictures, then apply specific observed relationships. Pictures marked No are excluded; favourites rank higher. Unreviewed is not approval.
- The reference viewer saves its own `data/review.json` and `data/taste.md`. Never fabricate owner choices or modify either review tool's owner records directly. External reference media remain local and are not licensed game assets or an authorised model-training corpus.

## Journal (automatic, never manual)
- Write the journal as you go, never only at the end and never after being asked. The moment Melusi has a new idea, makes a decision, gives a verdict on a model or a still, or something gets built, add to `docs/JOURNAL.md` and commit it locally. The journal is a story told from the beginning, meant to be read straight through and one day turned into an animation: add a new numbered chapter at the end (or more detail to the latest one), written as narrative, covering what Melusi was trying to do, the problem he hit, what he thought of, what was decided and why, and how it turned out. Quote his own words where they carry the moment. Keep "The threads that run through the story" at the top up to date and the "Where the story stands" line at the very end current. Plain language, no em dashes. He has had to remind sessions twice; he should never have to again. If an earlier session left a gap, fill it from `docs/journal/build-log.md`, git history and the files on disk. The repo is public: nothing private.
- `docs/journal/build-log.md` is rebuilt automatically from every Devin, Codex and Claude Code chat plus every commit (`scripts/journal/update_journal.py`, run by a Devin SessionEnd hook and `.git/hooks/post-commit`). It is gitignored; never commit it.
- Worlds, districts and maps: `docs/WORLD-STRUCTURE.md`.

## The Oasis layout
- Every building, prop, animal and gameplay position in the Oasis lives in `src/data/oasisComposition.js` (50x36 tiles, five districts). After editing it, run `node scripts/build-oasis-map.mjs` so the map's ground and collision match, then `npx vitest run src/game/systems/__tests__/oasisVillageMap.validity.test.js` (checks everything is reachable).
- Buildings and street props are cut from the bought VectoRaith pack by `python3 scripts/asset-library/cut-vectoraith.py` into `public/assets/vectoraith/` (texture keys `vr-<name>`, listed in `VECTORAITH_PIECES` in `src/data/zoneAssetManifests.js`). Art is drawn at 3x.
- Screenshots with a throwaway profile: `node scripts/capture-oasis-views.mjs '[["full",0,0,0],["souk",10,17,1]]'` (writes to `/tmp/oasis-shots`).
- The oasis pond colour is the approved mockup's (`docs/mockups/assets/pond9.png`); do not recolour it.

## Asset library
- `asset-library/` is gitignored and holds downloaded free art, sounds, Quran and Arabic word audio. Scripts that rebuild it live in `scripts/asset-library/`.
- `scripts/asset-library/licences.json` tags every pack's licence, tile size and world. Non-commercial packs are `non-commercial: swap before release`; Mana Seed / Seliel art is `do not ship` (its licence bans AI-assisted projects). After adding a pack, tag it there, run `python3 scripts/asset-library/make-previews.py`, then re-inline `docs/scope/packs.json` into `docs/scope/index.html` (`const PACKS =`).
- Paid, login-only and account items live in `docs/MANUAL-DOWNLOADS.md`. The research vault is `~/Desktop/Go-Go-Arabic-Research-Vault` (read-only reference).
- Playwright's bundled browser is not installed; launch with `chromium.launch({ channel: 'chrome' })`.
- Quran audio: Alafasy and Husary Muallim have every verse of all 114 surahs. `FULL=1 SKIP_WBW=1 scripts/asset-library/fetch-quran-audio.sh` re-fetches anything missing (everyayah.com refuses connections, so it uses the mirrors.quranicaudio.com copy).
- Large parquet collections (Quran word audio, ClArTTS voice) are read with pyarrow (`pip3 install --user pyarrow`). OpenITI stays zipped (11 GB unzipped) and is non-commercial.
- Word-by-word audio for the whole Quran (Alafasy, CC0) is in `asset-library/audio/quran/wbw-alafasy-hf/*.parquet` (columns audio, surah, ayah, word; read with pyarrow). 873 of the 893 QuranCDN gaps were filled from it.
- The game teaches Classical Arabic and fusha only. Never add dialect data (the Palestinian Maknuune dictionary was removed on purpose).

## Rules
- No music, no faces, no deity characters, no romance. Chests are earned and never sold.
- Never invent a Quran reference, poem or quotation. Check references against `asset-library/data/quran`.
- Keep work on the local branch. Do not push or deploy without the owner's approval.
