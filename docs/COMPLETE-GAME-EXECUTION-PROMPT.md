# The entire game, with an unlocked owner demo

Prepared for Melusi on 7 October 2026. This is a proposed scope and a reusable execution prompt. The prompt starts at “Build instruction” below. Writing it has not started the whole-game build or added demo mode.

## How many hours?

Aim for **about 150 hours of substantial authored play**, with a planning range of **120 to 180 hours** for the complete release described here.

| Play style | Planning range | What is counted |
|---|---:|---|
| Main campaign, learning normally | 80 to 110 hours | Eight worlds, district stories, learning, trials, scholars and the ending |
| Substantial optional content | Another 40 to 70 hours | Character arcs, professions, discoveries, focus stories and the 16 post-story destinations |
| Complete authored game | 120 to 180 hours | Main campaign plus the optional content above, counted once |
| Owner demo, following the main story | 25 to 40 hours | Exploration and story, using answers and skipping practice or trials when wanted |
| Owner demo, exploring the substantial optional content too | 60 to 90 hours total | The broader game, with the same freedom to skip learning checks |
| Continuing after everything authored | Open-ended | Repeatable work, reviews, home, collections and seasonal variations |

These are design budgets, not measured duration or an Arabic-learning guarantee. The campaign estimate starts with 48 districts at roughly 90 to 120 minutes each, giving 72 to 96 hours, plus about 8 to 14 hours for shared story moments, connecting journeys and the finale. The optional budget includes roughly 24 to 32 hours across the 16 additional destinations and 16 to 38 hours across the other substantial optional activities. Those budgets must be partitioned so the same quest is never counted twice.

The demo estimates assume Melusi still plays the stories and explores places. Jumping directly between highlights could take only a few hours. Removing locks changes the route and the practice time; it does not remove the content. Nobody should have to wait days for a review, repeat a failed perfect trial, grind currency or leave the game running to make these totals true. Recurring reviews and alternate playthroughs are reported separately.

The latest campaign plan is eight worlds, about six districts each and 30 to 45 maps per world: roughly **48 districts and 240 to 360 campaign maps**, including interiors. For this full-scope proposal, the 16 older expansion IDs also become substantial post-story destinations, initially budgeted at four to six purposeful maps each. That makes **304 to 456 maps in total**. The expansion destinations are smaller than a campaign world; this does not propose 24 equally large worlds. A four-room house is not four districts, and a palette swap is not a new destination.

## What conversational means here

Keep the approved Classical Arabic and fusha direction. The spoken goal is practical conversation in Modern Standard Arabic, with Classical and Quranic reading alongside it. Everyday dialect competence would require a separately chosen curriculum and is outside the current direction.

By the eighth scholar, a learner should be working towards greeting and introducing themselves, asking follow-up questions, buying something, finding a place, describing their day, explaining a simple problem, recounting an event and discussing a plan. They also need ways to ask for repetition or clarification. The approved 800 to 1,200 campaign words support that goal; knowing that many isolated words does not establish it.

Use the Council of Europe's [spoken interaction descriptors](https://www.coe.int/en/web/common-european-framework-reference-languages/table-3-cefr-3.3-common-reference-levels-qualitative-aspects-of-spoken-language-use) to guide the tasks, without assigning a CEFR certificate to finishing the game. A qualified teacher must assess unscripted exchanges with new prompts and speakers, including a later retention check, before a conversational outcome is advertised. A person who skips speaking can still finish the story; their speaking remains unassessed.

## What the existing resources actually give us

The local catalogue report records 42,556 media files, 38,714 unique files, 448 retained original designs and 98 animated original designs. It also records 3,170 sheets with unknown object boundaries. The reference catalogue contains 500 images across 60 games. These are catalogue counts, not counts of approved or commercially cleared game assets.

The September research vault distinguishes 232 resources from 16 resources actually downloaded during that research. The October source review contains 107 entries and selected implementation evidence for 98 projects. The two deeper October batches add integration proposals. A listed resource, an inspected repository and a downloaded runnable game are different things.

The first hour of the approved learning journey exists in the five opening experiments. The main campaign, the standalone courtyard and those experiments remain separate pieces to integrate deliberately. The courtyard's visual rejection remains relevant. None of those facts establishes that the whole game already exists.

## Build instruction

Build the complete Gogo Arabic game in `/Users/theshumba/Documents/GitHub/gogo-arabic`, using the resources already gathered and preserving existing player saves. This instruction becomes active when Melusi explicitly asks to execute it. Work inline, without subagents or agent fan-outs. Continue across sessions using a durable progress file. Deliver the full scope below through complete playable additions; one polished village is an intermediate milestone.

### Read the current evidence first

Read `AGENTS.md`, the latest `docs/JOURNAL.md` chapters, `docs/COMPLETE-GAME-BRIEF.md`, `docs/LEARNING-JOURNEY.md`, `docs/WORLD-STRUCTURE.md`, `docs/LIVING-WORLD-BUILD.md` and `docs/GAME-QUALITY-AND-HIRING.md`. Newer owner decisions win over older plans. The 5 October decision excludes Jev from Gogo. Firefox is the browser for all preview and automation work, even where an older script says Chrome.

Read the `gogo-world-look`, `closed-doors`, `do-not-cross` and `definition-of-done` skills. Before composing scenes, read Stillroom's taste and fix records and the reference library's taste record. Preserve all owner verdicts. Do not edit review records or close circles for him.

Inspect the existing learning experiments, campaign and courtyard source. Identify which systems actually run, which need integration and which are placeholders. Reuse the useful React, Phaser, Redux, Ink, Howler and FSRS foundations. Check the installed version's documentation before using new framework APIs. Do not replace the engine or duplicate the whole game in another experiment.

Use these resource records before adding tools or downloads:

- `docs/asset-catalogue/README.md`, `out/catalogue.json`, `out/inventory-report.json` and `layouts.md`.
- `scripts/asset-library/licences.json`, `docs/scope/packs.json`, `public/assets/`, `asset-library/` and `docs/mockups/assets/`.
- `docs/reference-library/catalog.json`, the approved stills and original art builders.
- `docs/research/open-game-repositories-2026-10-01/review.md` and its evidence manifest.
- Both `docs/research/deep-expansion-2026-10-02*/integration-plan.md` files and their resource/evidence records.
- `~/Desktop/Go-Go-Arabic-Research-Vault/12-catalogues/`, especially the master resources, download manifest, future build backlog, permission queue and coverage matrix. Read the linked curriculum, speech, input, world and content reports for each implementation.
- The existing Pokémon measurements and `docs/POKEMON-TO-GOGO-IMPLEMENTATION-PLAN.md`. Use Platinum reconstruction material to measure behaviour and Tuxemon to study complete-game organisation. Verify that an actual local checkout exists before claiming to use it.

Write a short resource-use ledger linking each implemented feature to the local asset or source evidence that helped it. Reuse relevant resources across terrain, interiors, character actions, working places, story, learning and sound. Do not dump every available asset into the game, copy an incompatible engine or restart a general research campaign without a specific gap.

### Make owner demo mode the first playable addition

Provide a clear entry choice: **Play normally** or **Explore everything**. Explore everything creates or opens a separate demo save. Melusi must be able to use it without a certificate, correct Arabic answer, earned level, subscription, hidden console command or wait.

In the demo, all built worlds, districts, maps, tools and activities are available. Add a simple travel menu with safe arrival points and a story-moment selector. Travel and story position are separate controls: entering the palace does not silently finish every earlier quest.

At every learning check, offer reveal answer and continue, skip practice, or complete this trial for the demo. Include equivalent bypasses for vocabulary strength, alphabet foundations, level requirements, grammar, scholar battles, required quest items, profession rank, currency and scheduled availability. A skipped check must execute the real story consequence once, open the route and leave later tasks coherent.

Allow jumping to reviewed chapter presets that include the people, items and facts needed for that moment. Allow resetting one district or the whole demo. Allow freezing or advancing local time and replenishing demo supplies. Offer beginner, letter-aware and reading-capable versions of learning moments independently of story position.

Keep collision, safe spawns, map transitions and save validation working normally. Demo access is not a reason to walk through buildings or enter broken scenes. During development, destinations that do not exist yet are clearly marked; the complete release contains no such placeholders.

Do not write demo skips into normal learning evidence, mastery, FSRS, achievements, certificates or normal saves. Mark demo completion separately. Do not infer spoken competence from a revealed answer or a tapped response. Existing saves must remain available, unchanged. Make demo recovery possible from the title screen if a scene fails.

### Build the complete world

Use eight campaign worlds in the approved learning order: Oasis, Ancient Library, Desert Marketplace, Farmland, Bedouin Camp, Mountain Village, Coastal Port and Royal Palace. Each has about six districts, 30 to 45 purposeful connected maps, roughly 25 to 40 distinct recurring people and a complete regional story. There are about 48 district trials, eight master scholars, eight manuscript pages and a concluding story sequence after the eighth scholar.

Give every district a strong visual centre, work people actually perform, a learning purpose, a discovery, an optional thread and a reason to return. Connect towns, routes, homes, shops, schools, libraries, workshops, farms, waterways, caves, ruins and travel stops. Avoid repeated fetch quests with different nouns. Show consequences through changed places, stock, routes and remembered dialogue.

Build the Oasis's six districts as specified in `WORLD-STRUCTURE.md`: Palm Village, Palm Groves, Spring, Souk, Scholars' Quarter and Caravan Road. It is the standard for coherent placement, movement, learning, daily life and transitions. Then extend that standard across all seven remaining worlds, with identities and activities suited to each place.

Complete the 16 existing expansion IDs as substantial post-story destinations: Baghdad, Cordoba, Timbuktu, Damascus, Cairo, Fez, Samarkand, Granada, Star Oasis, Mountain of Words, Sea of Ink, Forest of Tales, Desert of Silence, Merchants' Island, Fortress of Secrets and the garden currently identified as `garden_of_spirits`. Preserve stable IDs. Give each four to six purposeful maps, a distinct quest arc and meaningful Arabic use. Review legacy names and concepts against the no-deity rule; the garden can concern nature and remembered stories without divine characters. Historical places require a sourced period and a clear distinction between the teaching register and historical claims. Do not describe a placeholder as a completed historical reconstruction.

Include the established main story, compatible faction choices, companion and character arcs, meaningful Arabic encounters, six profession paths, cooking, crafting, farming, fishing, riding, trading and haggling, deliveries, calligraphy, riddles, treasure hunts, stargazing, collections and a personal home. Falconry needs suitable art before it can count as delivered. Existing spells or equipment count only when they serve a coherent activity and respect the game's rules. Earned chests are never sold.

Give the five focus paths substantial optional stories: Quran, poetry, classical texts, news and everyday life. Build cross-world journeys so paths revisit familiar places with harder language and new purposes. Let the world continue after the ending through work, home, commissions, people, collections and Ramadan/Eid content. Separate finite authored stories from repeatable variations; an endless world does not mean infinite unique narrative.

### Make conversation a game activity throughout

Keep the approved first hour and one-new-letter rule. Adapt quietly for the three existing learner profiles. Teach sounds and meanings before demanding reading. Separate heard, taught, assisted practice, independent use, delayed recall and transfer to a new context.

Plan 800 to 1,200 reviewed campaign words, with reusable phrases and grammar needed to use them. The learning order remains the approved journey. Do not substitute the old 5,000-word target or a code-line target for this curriculum. Optional destinations deepen communication and add reviewed content without silently raising the main-story vocabulary requirement.

Build exchanges with several turns: a request, a response, a follow-up, clarification and an outcome. Progress from demonstrations and sentence choices towards producing a reply with less support. Use changing quantities, people, destinations and circumstances so remembering one menu position cannot stand in for understanding. Include listening with text hidden when appropriate, recording and replay, writing and reading in context.

Keep native model audio, learner recording and the option to replay beside it. Speaking practice stays on the device by default and never blocks the story. A transcript match is not an accent score. If speech recognition is considered, first test it against teacher-labelled novice Arabic; keep the game usable offline and without it. Never mark a typed or selected reply as spoken evidence.

Retain normal-play trial settings until Melusi changes them: all district words taught, 97% strong and the current perfect-answer pass rule, with calm mode. Fix false readiness, including new FSRS cards that appear strong without independent recall. Test only taught material in the modality practised. Demo mode overrides access and completion without altering normal settings. Present any learner frustration found during playtesting as evidence for a later decision, not a silent rules change.

Write fully vowelled fusha for teaching moments, correctly joined and right-to-left. Reveal complete words. Fade support only as the approved journey allows, with a way to restore it. Every Quran quotation comes verbatim from the verified local Quran text; every reference is checked. Native reviewers check dialogue, recordings and acceptable answers. Unreviewed educational content is visibly tracked in the production ledger and cannot be called release-ready.

### Build life and beauty from shared definitions

Use the approved native 16px art and faceless 16×24 cast as the scale reference. Kenmi remains the animal standard. The 52 rejected original animals stay excluded; the remaining originals need judging in context. Use approved VectoRaith architecture where suitable. Mana Seed/Seliel is prohibited. Non-commercial, unknown-rights or mismatched assets cannot enter the release merely because they were downloaded.

Use one placement definition for stills, runtime art, ground footprint, interaction points, support surfaces, held-object anchors, foreground layers and review metadata. Plates belong on tables, lanterns have supports, carried bread is world art with a grip for each direction and frame, and water stays within banks. Do not reuse enlarged inventory icons as held props.

Keep square-by-square movement, measured turns and bumps, readable doorways and safe arrival tiles. Districts extend beyond the camera; the opening remains small and guided. Whole-number pixel zoom fills phone, laptop and monitor views. Use semantic design tokens and reveal tools when useful. A player sees a clear next action without a wall of labels.

People commute, reserve working positions, carry supplies, produce outputs and remember help. Use bounded state and authored routines, not decorative wandering presented as daily life. Keep one world clock for simulation and real time for review scheduling. No lost crops or mandatory missed events while a learner reads or is away.

Use cleared environmental loops and effects with local position and indoor/outdoor transitions. Duck ambience under teaching speech. No music, faces, deity characters or romance. Recitation is never a reward cue. Avoid runtime generative AI as a content or offline-play dependency. Mint, Higgsfield, paid voices and specialist artists remain bounded options requiring explicit spending approval, not assumptions.

### Execute in complete playable additions

1. Create `docs/complete-game/progress.md`, a map/story/learning coverage ledger and the resource-use ledger. Record source-present versus playable versus reviewed content. Reconcile the three current playable pieces and save formats. Implement and exercise the owner demo before adding another gated district.
2. Produce the full route and story dependency graph, including all 24 zone IDs and the eight-world curriculum. Detail the Oasis and six contrasting scene types using existing references. Render and inspect stills from actual placement data, then use them to implement the connected opening and Oasis. Do not require a fresh owner approval for every routine addition.
3. Generalise the proven map, job, conversation, learning, audio and save definitions. Integrate the courtyard deliberately into the campaign without merging or discarding its original save silently. Build the remaining campaign worlds in learning order, including district trials, scholars and character returns as each world becomes playable.
4. Complete the post-story destinations, focus stories, profession depth, home, collections and seasonal content. Every addition must have a playable purpose and visible consequence. Finish all promised systems rather than hide unfinished ones and label the release complete.
5. Complete the ending and the continuing world. Improve performance, touch/controller access, readable Arabic, reduced motion, offline content downloads and save recovery as part of the build. Conduct learner playtests and qualified language review, then replace time estimates with measured durations and report the evidence for any learning claim.

At each checkpoint, play the new journey through real interactions and inspect its scenes while making it. Use disposable Firefox saves for fresh beginners, readers and the demo. Exercise skip-then-continue, arbitrary travel, chapter jumps, reload mid-task, returning to earlier worlds, duplicate-reward prevention and failed asset loading. Preserve the owner's browser profile. Test the ending in normal mode and the same ending reached through demo skips.

Stream and cache content by world or district as size requires; do not preload the entire media library. Preserve the last usable offline pack during an interrupted update. Local saving, export and import work without an account. Cloud saving and the companion sync require a real configured service, with the appropriate account setup, before being called complete. Keep players 13 and over in mind, with the current young-adult tone and no open chat.

Commit meaningful checkpoints locally after checking `do-not-cross`; stage only the work for that checkpoint. Keep secrets, bought/downloaded packs, generated bulk output and private raw logs out of Git. Do not push or deploy under this prompt. Publishing needs Melusi's separate approval. Keep the journal and progress file current so the next session resumes actual unfinished work instead of regenerating plans.

### Completion means the whole promise is playable

The release contains the eight complete campaign worlds, the 16 substantial post-story destinations, all connected interiors and routes, eight scholars and pages, the ending, substantial optional activities, continuing play and functioning normal/demo saves. All implemented content is reachable in owner demo, and every bypass preserves coherent story state without inventing learning evidence.

Every promised place has purposeful composition, reliable collision, useful interactions, suitable animation and sound, reviewed Arabic and a cleared asset record. Story progress, language evidence and demo completion remain distinct. Real elapsed playtime informs the final hour claim. Human assessment informs the conversational claim. No placeholder, asset count, passing test or completed manuscript collection can substitute for those outcomes.

If a paid asset, account, human review or publication permission is missing, finish the independent local work and record exactly what remains. Do not claim the game finished with a blocked part of the promised scope. Deliver one simple Firefox launcher and a short explanation of how Melusi enters Explore everything.
