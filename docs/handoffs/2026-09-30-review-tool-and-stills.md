# Handoff: the review tool, the stills sets and the next stills run (30 Sep 2026)

Variant: feature (design stills and a local review tool, no game code changed). Branch `feat/oasis-visual-direction`, local only, never pushed.

## Task state

**Where we are.** The look is approved (`docs/stills/`). The whole Oasis world has been drawn by seven sources, all listed in the review tool: the approved stills, Sonnet 5.5 (`stills-sonnet-test`), Opus 5.5 twice (`stills-opus-test`, `stills-opus-fresh-test`), SWE-2 (`stills-v2-swe2`, rejected outright), Fusion (`stills-v2-fusion`, 32 screens, Melusi really liked it) and Opus 6.1 (`stills-v2-opus61`, 44 screens, verdict not yet given). Melusi is about to run the same brief on Astra in Codex, into `docs/stills-v2-astra/`; the prompt is `docs/ASTRA-TEST-PROMPT.md`.

**The review tool** (`docs/review-tool/`). Melusi double-clicks `Review Stills.command` (copy on his Desktop). It lists every `docs/stills*` folder automatically (`png/`, else `out/`, else PNGs in the folder itself), so any new stills he adds appear by themselves. He likes or bins screens, draws red circles (problem) and green circles (more of this) with labels and notes, compares two models side by side, and sees scores. Every save rewrites `docs/review-tool/data/review.json` (his raw choices), `data/fix-list.md` (every open red circle with pixel position, a zoomed crop in `data/crops/`, and the map squares and things inside it when the set has a `things.json`; `stills-v2-opus61` uses its own manifest and composition list) and `data/taste.md` (liked, binned, green circles, repeated problem labels, model comparison wins).

**Rules for any AI that touches stills.**
1. Before drawing new stills or fixing old ones, read `docs/review-tool/data/taste.md` and `docs/review-tool/data/fix-list.md` if they exist, and open the PNGs and crops they name.
2. Never edit `review.json` yourself and never mark a circle fixed. Only Melusi does, in the tool. After you redraw a still, leave its circles open. The tool notices the redraw and offers him before and after.
3. Every new stills builder must write `things.json` next to its stills, generated from the same placement data it draws with, so circles can be matched to things. Format is in `docs/ASTRA-TEST-PROMPT.md`.
4. Mistakes that repeat in `taste.md` become rules: add them to the `gogo-world-look` skill and to the checks in the stills builder.
5. Keep the journal going without being asked (`docs/JOURNAL.md`, a story from the beginning; add a chapter as things happen).

**Exact next action.** Melusi reviews and circles stills and gives his verdict on Opus 6.1 against Fusion, and the Astra run arrives. Then: read `data/fix-list.md` and `data/taste.md`, fix the circled mistakes (Sonnet builds the look, per the skill), and turn the repeated problems into rules and automatic checks.

**Open questions.** None blocking.

## Reasoning trail

- **Why a tool.** Every set of stills, even the loved ones, has small mistakes (a camel in the wrong place, a ladder placed for no reason). Explaining each in a prompt does not scale to hundreds of stills. Circles become a fix list, and repeated mistakes become rules, so his taste lives in a record that grows.
- **Why things.json.** A circle shows where the problem is but not what it is. A list of what stands on every square lets the fix list say "the camel at square 40,22".
- **Why local and simple.** A tiny Node server with no dependencies, one HTML file, saved into the repo folder. Nothing goes online.
- **Tried and rejected.** SWE-2 for look and feel work. Kenmi-base characters (he chose our own 16x24 cast). One-screen districts. A DS-sized view on big screens.

## Code anchors

- Method and every rule: `.devin/skills/gogo-world-look/SKILL.md` (linked into `~/.codex/skills`, `~/.claude/skills`, `~/.agents/skills`, `~/.config/devin/skills`).
- Project notes: `AGENTS.md` (Codex reads this when started in the repo folder).
- Tool: `docs/review-tool/server.mjs`, `index.html`, `crop.py`. Run with `node docs/review-tool/server.mjs` (port 3171, `NO_OPEN=1` skips opening a browser).
- Briefs: `docs/handoffs/2026-09-29-big-districts-and-screen-sizes.md`, `docs/OPUS-61-TEST-PROMPT.md`, `docs/ASTRA-TEST-PROMPT.md`.
- Story of the project: `docs/JOURNAL.md`. The private automatic log `docs/journal/build-log.md` rebuilds itself; never commit it.

## Resume protocol

1. Open the terminal in `~/Documents/GitHub/gogo-arabic`.
2. Read this file, `AGENTS.md` and the `gogo-world-look` skill in full.
3. Read `docs/review-tool/data/taste.md` and `fix-list.md` if they exist.
4. Do the exact next action above.
