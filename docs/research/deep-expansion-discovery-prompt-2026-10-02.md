# GoGo Arabic: deep discovery and whole-game expansion

Act as a game researcher with practical expertise in pixel-art worlds, game engines, technical art and learning through play. Conduct a deep, expansive investigation into what could materially improve GoGo Arabic: its visual quality, world depth, engine, building tools, gameplay, Arabic learning and the way everything works together.

Find useful things we have never found before. Go beyond familiar repositories and popular tool lists. Search for specific resources, techniques, source projects, editable examples, production methods and unexpected connections that could change what we can actually build. Deliver evidence and a coherent application plan, not just links or speculative features.

## Starting point and scope

The project is at `/Users/theshumba/Documents/GitHub/gogo-arabic`. You have web research and project-file access. I am Melusi, a solo founder and product owner, not an engineer. Explain findings in terms of the worlds, screens, activities and moments a player will experience.

The current project uses React, Phaser 3, JavaScript and Redux, with substantial existing game and learning systems. Verify installed versions and current implementation before judging compatibility. The visual direction is an approved, coherent top-down pixel-art world. DS-era Pokemon supplies readability, movement and discovery references; Romestead supplies the desired sense of life and depth. Study other games and engines widely without treating them as replacement instructions.

The ambition is the whole game: multiple worlds, districts, interiors, characters, stories, activities and meaningful Arabic progression. The bakery courtyard is one example, not the boundary of this investigation. More files, more objects or more features do not by themselves make a better game.

Research and prepare the integration plan only. Do not change game code, install dependencies, generate asset batches, buy anything, create accounts, push or deploy. Work in one session without subagents or parallel research agents. Save useful findings as you go so partial progress survives an interrupted session.

## Ground the search in what we already have

Read `AGENTS.md` and the newest relevant handoffs and journal entries first. Use newer explicit owner decisions over superseded historical plans. Read the relevant parts of:

- `docs/GAME-VISION.md`, `docs/PERFECT-GAME-PLAN.md`, `docs/WORLD-STRUCTURE.md`, `docs/LIVING-WORLD-BUILD.md` and `docs/GAME-QUALITY-AND-HIRING.md`.
- `docs/FEEL-GAPS.md`, `docs/REBUILD-PLAN.md`, the approved mockups and stills, and the latest visual comparison collections.
- `docs/review-tool/data/taste.md`, `docs/review-tool/data/fix-list.md` and `docs/reference-library/data/taste.md`, when present. Open relevant pictures, not only their descriptions. Unreviewed work is not approved work.
- `docs/reference-library/catalog.json`, `docs/reference-library/NEXT.md`, the asset catalogue and `scripts/asset-library/licences.json`.
- Existing `docs/research/` reports, `.planning/research/`, the prior Perplexity prompt, `known-repository-exclusions-2026-10-01.json` and the open-game-repository findings and addenda.
- Relevant saved resource catalogues in `~/Desktop/Go-Go-Arabic-Research-Vault`, which is read-only reference, and project memories if accessible.

Inspect selected current source files to distinguish what is working, present but disconnected, only proposed, or missing. Do not mistake an old roadmap or a successful screenshot for current playable behaviour. If a file or tool is unavailable, name the limitation and continue with the evidence available; do not pretend to have inspected it.

Build a compact baseline of existing resources, unresolved needs, approved directions and rejected approaches. Use this to guide discovery, not to spend the whole task summarising the project.

## Search across the whole game

Investigate every area below, spending most effort where new evidence suggests the greatest benefit. For each area, find concrete resources and explain what they enable in GoGo.

1. **Beautiful, coherent places.** Composition, architecture, readable paths, landmarks, connected interiors, believable density, palettes, materials, depth, ground variation, environmental storytelling and the distinct identities of all eight worlds. Look for annotated scenes, editable maps and practical art teaching.
2. **Objects that belong in the world.** Consistent native pixel scale, convincing proportions, floor contact, table surfaces, supported lanterns, hand-held props, shadows, canopy overlap and collision matching visible shapes. Find methods that prevent these errors during authoring rather than repeatedly patching screenshots.
3. **Animation and atmosphere.** Walking, turning, carrying, working, animals, water, foliage, smoke, weather, day and night, camera motion and ambient sound without music. Seek editable animation sources, timing breakdowns and examples that remain coherent throughout an action.
4. **The engine and world systems.** Map transitions, streaming, pathfinding, grid movement, drawing order, collision, interaction, simulation timing, NPC schedules, persistence and performance on phones and ordinary laptops. Inspect exact examples and installed-version documentation. Separate an engine limitation from a problem in our implementation or content.
5. **Better ways to build.** Map and scene editors, asset preparation, sprite and animation authoring, tile rules, shared placement definitions, import/export formats, content validation, reference retrieval and tools an AI coding agent can actually operate. Identify the specific CLI, API, editable file or manual step involved. Reuse owned and installed tools where they already solve the need.
6. **A world that lives.** People with jobs and destinations, visible work chains, markets, animals, farming, fishing, cooking, crafting, travel, discoveries, festivals and changes that persist. Investigate systems that interact meaningfully rather than independent decorative loops. Explain the player’s reason to participate.
7. **A complete adventure.** The opening, exploration, story progression, district trials, world masters, side stories, collections, rewards, pacing, return visits and a clear next action. Find examples of how a large game stays understandable and how small activities support its larger story.
8. **Arabic inside the experience.** Objects, dialogue, listening, pronunciation, reading, writing, memory and adaptive difficulty connected to world actions. Research only relevant new resources for Classical Arabic and fusha. Preserve correct shaping, right-to-left layout, full harakat in learning moments and word-by-word Arabic reveal. Design for someone who cannot read Arabic yet, and distinguish words encountered from words learned before testing them.
9. **A dependable whole game.** Saves, offline play, accessible controls, screen sizes, content expansion, loading, device limits and continuity between maps, quests and learning progress. Focus on gaps supported by the current build, not a generic infrastructure shopping list.
10. **Unexpected useful discoveries.** Look outside the usual RPG lists: simulation games, museum interactives, animation production, cartography, level-design teaching, accessibility research, visual authoring tools and less-visible independent developers. Explain the transferable mechanism and its fit. Novelty alone is not value.

Include AI-assisted tools where their demonstrated output is useful. Distinguish concept images from production-ready sprites, consistent animation and usable scene data. Investigate strong candidates fairly, but do not take marketing demonstrations as proof of reliable production quality.

## Find genuinely new material

Create a deduplicated inventory from the accessible previous research before describing discoveries as new. Include repositories, tools, packs, courses, games, talks and sources mentioned in newer reports, not just the older exclusion JSON. Normalise renamed projects, forks, mirrors and repackaged tutorials.

Label each shortlisted result:

- **New in our accessible records:** no earlier reference found, with the records checked stated.
- **New capability from a known source:** an exact new feature, example, file, lesson or technique, with its difference explained.
- **Known but underused:** useful for the integration plan, excluded from the new-discovery count.

Never claim “we have never seen this” beyond the records you could inspect. Do not pad the discoveries with familiar parent tools, generic directories, near-identical forks or renamed versions of earlier recommendations.

Use search engines, creator sites, official documentation, game credits, developer talks, postmortems, source code, issue discussions and specialist communities. Follow the strongest finds to their dependencies, authors, examples and production explanations. Search beyond English when it produces useful material; report findings clearly in English.

For the strongest candidates, open and inspect the actual resource. A list mentioning a tool is a lead, not evidence. For code, inspect the relevant files. For visual quality, inspect pictures or motion. For a talk, use a transcript or accessible recording and give the relevant timestamp only when verified. Distinguish inspected, documented, locally tried and untested.

## Protect the direction

Keep the approved pixel-art identity and consistent pixel scale. Characters and animals are faceless. No music, deity characters or romance. No dialect teaching. Earned chests are not sold. Never invent Arabic quotations, Quran verses, references, licences or capabilities. Quran evidence must come from verified source material; recitation is never a reward sound.

Do not revive the rejected Blender village direction, the rejected mass-generated animal style, or generic HUD and overlay-wiring proposals. Do not use Mana Seed/Seliel assets. Other engines may teach us techniques; do not recommend a migration without a demonstrated blocking limitation and a concrete comparison with improving the present engine.

Check code and asset permissions separately, including commercial use, attribution, redistribution and any AI-use restrictions. Source availability does not establish permission to reuse it. A screenshot used as reference is not automatically a shippable asset or training material. Mark unclear terms unverified and keep such resources out of the ready-to-use shortlist.

## Turn discoveries into a buildable whole

For every serious candidate, record its exact name and direct source, discovery category, the specific GoGo need it addresses, what you inspected, what it actually provides, compatibility or translation work, verified cost and terms, remaining human work, and a small visible trial. Give a precise starting file, example or tutorial section when available.

Separate source-supported capabilities from your proposed application. Describe effort as small, medium or large with dependencies and reasons, not invented schedules or percentages.

Choose a coherent combination of the best findings. Show how references and art rules become assets, assets become authored maps, maps run with movement and NPC behaviour, activities teach Arabic, progress persists and districts connect into the adventure. Identify shared data, ownership of state and the boundaries between the existing engine, interface, learning services and content tools using actual project evidence. Avoid adding competing tools for the same job.

Carry that combination through several contrasting moments across the game: a busy souk, a quiet home or school, irrigated groves, water or a cave, a road or port, and a district trial or scholar encounter. For each, describe what the player sees, hears and does, which discovery improves it, which existing system is reused and what must connect. The result must work beyond the bakery.

Give an ordered route from visible comparisons, through motion and a connected playable experience, to wider world expansion. State dependencies, likely failure points and concrete acceptance evidence at each step. Separate measurable correctness from artistic judgement. A passing build cannot certify that a world looks good.

## Deliverables and finish condition

Save the work in a new dated folder under `docs/research/`, without overwriting prior research. Produce:

1. `report.md`: the strongest new discoveries first, followed by a compact comparison across the research areas. Aim for 25 to 40 worthwhile candidates if the evidence supports them; never fill a quota with weak or repeated entries. Give the best 10 deeper treatment and say clearly if fewer qualify.
2. `resources.json`: a reusable catalogue containing the evidence, novelty status, relevant source links, rights status and proposed GoGo use for each shortlisted resource.
3. `integration-plan.md`: the coherent combination, connected game moments, existing systems reused, necessary new work, dependencies and first practical trials.
4. `index.html`: a simple local guide I can open and understand, with source-linked visual examples where permitted, filters by need and novelty, and direct links to the detailed findings. Use actual examples or clearly labelled proposals; never present another game’s artwork as GoGo output.

Include a short search record: areas covered, accessible prior records checked, promising leads excluded and why, and unresolved questions. Show where a known resource is enough and where a new discovery materially changes our options.

Finish when all research areas have been investigated or have an explicit evidence gap, strong discoveries have been checked against previous findings, and the combined plan explains how to improve the whole game. If successive searches return mainly duplicates, stop expanding the list and finish the synthesis. Do not imply exhaustive knowledge of everything on the internet.

End in plain language with the five discoveries most likely to change GoGo, what they would change on screen or in play, and the first concrete trial to run. Keep the chat summary short and link the saved files. Start the investigation now, not with a proposal to investigate later.
