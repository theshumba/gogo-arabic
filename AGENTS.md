# Gogo Arabic, working notes

Read `docs/GAME-VISION.md`, `docs/PERFECT-GAME-PLAN.md` and `docs/scope/index.html` first. The approved look is `docs/mockups/index.html`.

## Commands
- Dev server: `npx vite --port 3131` (port 3000 is often taken by another project).
- Unit tests: `npx vitest run`. `WorldSnapshot.test.js > oasis_village` was already failing before 2026-09-25.
- Build: `npm run build` (runs `scripts/generate-precache.mjs`, which stamps the offline file list into `dist/sw.js`).
- Save checks in Chrome: with the dev server running, `GOGO_BASE_URL=http://localhost:3131 node scripts/verify-saves.mjs`.
- Offline check: `npm run build && npx vite preview --port 3132`, then `node scripts/verify-offline.mjs`.
- Oasis journey: `scripts/verify-oasis-journey.mjs` and `scripts/verify-oasis-return.mjs`.
- Browser tests use disposable Chrome profiles. Never touch the owner's real saves.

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
