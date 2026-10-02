# Nine further discoveries for GoGo Arabic

This second batch adds nine resources not found in the accessible earlier records or the first 24-entry catalogue. It focuses on animation, purposeful behaviour, adventure structure and Arabic authoring. Novelty is relative to those records, not a claim that nobody has researched these topics before.

The four most useful next explorations are CanvasCycle, puzzle dependencies, BAREC and utility-based behaviour. They could make places move, give people sensible work, offer several ways forward and keep dialogue within reach. These are proposed applications, not features added to GoGo. The [application plan](integration-plan.md) places them within the existing eight-world direction.

[Open the guide](index.html) · [First batch](../deep-expansion-2026-10-02/index.html) · [Evidence](source-evidence.json) · [Novelty checks](novelty-checks.json)

## 1. CanvasCycle: living water from a painted palette

**Explore next.** Give a spring, stream or harbour continuous movement without redrawing the whole scene.

Joseph Huckaby’s renderer animates indexed palette ranges. BlendShift interpolates between palette colours. The creator explains that convincing results require art designed for cycling; choosing arbitrary colours in an existing painting can look poor.

**For GoGo:** Keep GoGo’s native pixel scale and approved pond colour. An original water detail could use a deliberately ordered colour ramp. Exported frames are the simplest first comparison; a new runtime palette renderer is optional and must earn its cost.

**First experiment:** Medium effort. Compare one still water surface, one authored frame loop and one palette-cycle loop at the same size and speed. Keep banks and props fixed. Judge shimmer, water direction, visible repetition and reduced-motion behaviour. Measure frame cost only if a runtime version is later attempted.

**Limits:** The public waterfall demo ran and two canvas captures 1.5 seconds apart differed. That verifies animation in its demo, not GoGo compatibility or phone performance. The demo’s dense scenic painting is not a replacement art direction.

**Rights:** MIT code licence inspected. The README explicitly excludes the demo artwork from reuse. No external artwork, sound or code is included in the game.

**Inspected:** README, licence, palette.js and main.js read. Public demo and screenshot inspected in muted disposable Chrome. No implementation was installed.

[Creator repository](https://github.com/jhuckaby/canvascycle) · [Live demo](https://www.effectgames.com/demos/canvascycle/) · [Palette source](https://github.com/jhuckaby/canvascycle/blob/main/canvascycle/palette.js)

## 2. Ron Gilbert: tasks with several ways forward

**Explore next.** Give players useful alternatives while a delivery, journey or conversation is waiting.

Gilbert’s dependency charts expose prerequisites and points where several puzzle threads converge. His later Return to Monkey Island chart also records that whole sections were cut for pacing. More branches are not automatically better.

**For GoGo:** Design a small school-preparation moment with three parallel threads: obtain supplies, arrange water and find the reader. A shared opening event needs all three. Offer a helpful hint or another available thread when one is blocked. Keep required learning evidence separate from simply owning an item.

**First experiment:** Small authoring effort. Draw the dependency graph, then walk every possible completion order and an absent-character case. Check essential items cannot be permanently lost and saved completion cannot grant rewards twice. This is a proposed story illustration, not new approved quest content.

**Limits:** GoGo already has quest chains. The contribution is a clear authoring view of dependencies and pacing, not a replacement quest engine. The interactive diagram in this guide demonstrates order independence only; it does not validate production quest code.

**Rights:** Creator articles and drawings are reference material. No reuse licence for their illustrations or story content was established; they are linked, not bundled.

**Inspected:** 2014 article and its key/oil dependency drawing inspected. Creator’s 2022 article on the earlier Return to Monkey Island chart read.

[Dependency method](https://grumpygamer.com/puzzle_dependency_charts/) · [Pacing and cut puzzles](https://grumpygamer.com/rtmi_pdc/)

## 3. BAREC: review the difficulty of a whole Arabic sentence

**Explore next.** Catch dialogue whose grammar or vocabulary is harder than the surrounding activity.

BAREC supplies sentence-level annotation guidelines, a corpus with 19 reading levels and an analysis interface. Its scale derives from Taha/Arabi21 reading levels. This is distinct from the already-catalogued SAMER lexicon’s word-level treatment.

**For GoGo:** Use the guidelines as an authoring aid for school, market and scholar lines. Record vocabulary, sentence structure, assumed knowledge and teacher judgement beside a stable line ID. The existing dialogueComplexity.js switches the displayed language and translation support; it does not assess or simplify the Arabic sentence.

**First experiment:** Medium effort. Have an Arabic educator rate a small set of existing lines, including short but conceptually difficult requests and fully vowelled beginner text. Compare any model flags with those judgements. Preserve the original Arabic and harakat; any preprocessing belongs in a separate analysis copy.

**Limits:** The live form rendered but no text was submitted and no predictions were tested. The school-reading scale is not a verified CEFR conversion or beginner mastery score. Repository Lex/D3Tok preprocessing removes diacritics, so these representations must never overwrite display text. Exact paper reproduction can require an LDC-licensed morphology database.

**Rights:** Analyzer code MIT verified. Corpus card states CC BY-SA 4.0. Those terms do not clear separately supplied morphology databases or every model dependency. No corpus, model weights or SAMER data were downloaded into the game.

**Inspected:** Demo paper, annotation guidelines, live empty form, dataset card, analyzer README/licence/requirements and preprocess.py inspected.

[Project](https://barec.camel-lab.com/) · [Demo paper](https://aclanthology.org/2025.emnlp-demos.74/) · [Annotation guidelines](https://aclanthology.org/2025.law-1.30/) · [Analyzer source](https://github.com/CAMeL-Lab/barec_analyzer) · [Corpus card](https://huggingface.co/datasets/CAMeL-Lab/BAREC-Corpus-v1.0)

## 4. David “Rez” Graham: villagers choose useful work

**Explore next.** Let the same villager respond sensibly to an empty shelf, waiting customer or unfinished job.

An Introduction to Utility Theory describes scoring available actions on a consistent scale. Its inertia section covers sticking with a chosen action, cooldowns and deciding again when an interaction queue empties, reducing rapid switching between similarly scored choices.

**For GoGo:** Keep the courtyard’s explicit bread-making phases. Add a small choice only when a worker is free: prepare a batch, restock, serve or rest. Job eligibility and ownership come before preference. A villager holding a jug should finish placing it before reconsidering ordinary work.

**First experiment:** Medium effort. Write a table for four observable situations, then compare the intended choice with a tiny decision function. Trace decision reasons and completion. Include stock exhausted, station occupied and an urgent interruption. Apply it at job boundaries, not every rendered frame.

**Limits:** This is a design technique, not an AI service or downloaded decision engine. More factors can obscure behaviour. Existing simulation phases already solve part of the problem, so a full needs simulation is unnecessary.

**Rights:** Public chapter inspected as a reference. No licence to import its example source or redistribute the chapter was established; implement a small original policy if needed.

**Inspected:** Full chapter text read, especially scoring, action selection and inertia. Its author is David “Rez” Graham, not Dave Mark. No sample application was run.

[Author chapter](https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter09_An_Introduction_to_Utility_Theory.pdf)

## 5. PIBT: villagers yield without abandoning their destination

**Compare later.** Make crowded crossings recover when one person is blocking another.

Priority Inheritance with Backtracking plans one step at a time. The journal-version source reserves next positions, recursively asks blocking agents to move and raises elapsed priority while an agent has not reached its goal. Its finite-arrival guarantee depends on the graph’s cycle structure.

**For GoGo:** Compare this with the cooperative-reservation approach in the first report for a busy souk or port. Keep one movement authority. Author passing bays and service positions from the same placement data used for collision. The basic solver assumes single-node agents, so carts and larger creatures need separate treatment.

**First experiment:** Large effort if adopted. First use tiny scene-derived cases: a junction, opposite doorway traffic, a queue and a dead-end lane. Compare completion, edge swaps, longest wait and visible backtracking against the current approach. An algorithm that looks busy but unnatural is not a success.

**Limits:** Every adjacent node pair must belong to a simple cycle for the stated guarantee. GoGo’s dead ends and single-file passages need special handling. C++17 implementation was read, not compiled or benchmarked; the existing JavaScript grid code is not a drop-in target.

**Rights:** MIT licence verified for pibt2. Third-party maps, fonts and dependencies have separate provenance. No solver or benchmark map was imported.

**Inspected:** Author project page, repository README, licence, pibt.cpp and header read. Used journal-version pibt2 rather than its older archived predecessor.

[Author explanation](https://kei18.github.io/pibt2/) · [Journal-version repository](https://github.com/Kei18/pibt2) · [Solver source](https://github.com/Kei18/pibt2/blob/public/pibt2/src/pibt.cpp)

## 6. Dan Fessler: editable pixel-material recipes

**Compare later.** Keep control of colour ramps while developing larger rocks, cliffs or background surfaces.

HD Index Painting uses grayscale paint, optional dithering, posterization and gradient mapping to retain a controlled palette. Fessler explicitly warns about multiple-ramp complexity, transparency and small canvases. His layer illustration separates colour-ramp groups and locks the painted silhouette’s alpha.

**For GoGo:** If a larger cave wall or mountain background needs original material work, compare this process with direct pixel painting at the intended native resolution. Preserve the existing light direction and owned-asset proportions. Do not use it to resize art, generate characters or replace the approved Kenmi animal treatment.

**First experiment:** Medium optional art trial. Author one rock surface in the existing palette and compare seam control, texture noise and editing time. Use the method only if the material is difficult to maintain with ordinary pixel tools. No new purchase is justified by the tutorial alone.

**Limits:** The technique is not a shortcut for tiny 16-pixel actors or evidence that filtered paintings will match GoGo. The linked PSD was not downloaded or opened, and Photoshop availability was not established.

**Rights:** Public tutorial and example images are references; a redistribution or shipped-asset licence was not verified. No Chasm material is included.

**Inspected:** Tutorial, published layer-stack illustration and rock example visually inspected. No authoring session was run.

[Creator tutorial](https://danfessler.com/blog/hd-index-painting-in-photoshop/)

## 7. Andrew Fray: give ambient creatures safe directions

**Compare later.** Let existing fish or birds move toward something interesting while respecting nearby obstacles.

Context steering keeps directional interest and danger separate. In the chapter’s basic example, dangerous directions are masked before selecting the best remaining interest. This avoids the contradictory averaged vectors that can occur when combining ordinary steering forces.

**For GoGo:** Consider the method only for free-moving ambient animals inside an authored water or flight region. Keep villagers on their existing grid system. Use existing approved creatures. A fish’s permitted region must respect the painted bank, and a safe no-movement fallback must exist.

**First experiment:** Medium optional trial. Compare one current swim loop with a small directional-interest model near a bank and attraction point. Add a fully blocked case. Reject bank crossings, excessive turning and distracting activity beside Arabic reading.

**Limits:** The chapter’s movement-constraint claims depend on correct sensing and representation. Discrete direction sampling does not by itself guarantee collision-free motion in GoGo. No steering code was written or executed.

**Rights:** Public chapter used as a design reference. No sample-code or illustration redistribution licence established.

**Inspected:** Chapter text read, including interest/danger maps, masked selection and the racing application. No source implementation was imported.

[Author chapter](https://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter18_Context_Steering_Behavior-Driven_Steering_at_the_Macro_Scale.pdf)

## 8. Earthlingo: make a place help recall a word

**Reference only.** Explore how a familiar object and its location can support a later language task.

The developer describes an explorable vocabulary game where world objects are linked to words, with Arabic among its supported languages. The store’s improved-recall statement is a developer claim, not learning evidence established in this investigation.

**For GoGo:** Keep the useful association: meet a word beside its object, hear it during an action, then retrieve it somewhere else. For example, a container first encountered at home could later be requested at a market stall. Test transfer so the player cannot succeed only by remembering a fixed screen position.

**First experiment:** Small design comparison, medium content work. Specify an encounter, a supported use and a new-context recall moment for one existing word. Compare with GoGo’s current encounter flow. No need to install the other game for this planning exercise.

**Limits:** Official site, store description and town screenshot were inspected; the game was not played. Arabic audio, dialect/register, vowel marks and teaching accuracy remain unverified. Its 3D city, combat and character appearance are not visual or content directions for GoGo.

**Rights:** Commercial game material remains reference-only. Free access does not confer asset, dialogue or audio reuse rights.

**Inspected:** Creator site and publisher-authored Steam description read; official town picture opened. No account, download or play session.

[Creator site](https://earthlingo.io/) · [Developer description](https://store.steampowered.com/app/1071240/earthlingo?l=english)

## 9. Quran Muaalem: pronunciation research beyond text matching

**Research watch.** Learn from a system that represents heard sounds and their characteristics explicitly.

The project uses a Quran-specific phonetic script and multi-level CTC. Its revised 2026 paper reports a real-error evaluation on 159 recordings from one verse and notes expert-male training data and articulation limitations. These are narrow results, not proof of general Arabic pronunciation assessment.

**For GoGo:** Use it to inform future feedback requirements: distinguish short/long vowels, dropped sounds and uncertainty. Preserve an educator-reviewed target and an abstain result when audio is unclear. A future general Fusha exercise needs its own relevant recordings and evaluation.

**First experiment:** Large specialist research task. Only after a separate speech workstream is chosen, compare consented, teacher-labelled ordinary Arabic recordings across speakers and microphones. Do not replace pronunciationService.js from a model card or a low phoneme-error headline.

**Limits:** No weights were downloaded, no audio submitted and no inference run. The model card has incomplete template sections. The repository’s older temporary demo is explicitly expired. Browser/offline feasibility and accuracy for GoGo’s audience are unestablished.

**Rights:** Code MIT licence inspected; the v3_2 model card declares MIT. This does not establish rights to each recitation in a training corpus. No corpus or voice recording has been copied.

**Inspected:** English README, code licence, engine settings, v3_2 model card and v2 paper read. Settings point to v3_2 while an older README badge links v3_0; any future evaluation must pin the exact model.

[Project source](https://github.com/obadx/quran-muaalem) · [Revised paper](https://arxiv.org/abs/2509.00094v2) · [Model card](https://huggingface.co/obadx/muaalem-model-v3_2)

## Kept out of the new count

SAMER, Chants of Sennaar, Heaven’s Vault, A Short Hike, Pixelorama, ReadAlong and the first batch’s 24 entries were already present. The Arabic string بارق also occurred inside older audio filenames for a place name; that is not a prior BAREC research reference. The related SAMER lexicon’s published terms permit internal research/evaluation and restrict redistribution and modification, so it is not a ready-to-ship vocabulary feed. [Publisher’s terms](https://camel.abudhabi.nyu.edu/samer-readability-lexicon/).

No learning-outcome claim is based on testimonials, store ratings or a model’s headline score. The game, dependencies, owner review records and saves were untouched. No purchases, new assets, push or deployment. Gameplay trials, model inference and physical-device performance remain unrun.
