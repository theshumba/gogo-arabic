# What this batch adds to the build plan

This extends the [first integration plan](../deep-expansion-2026-10-02/integration-plan.md). Correct placement, proportions, attachment points and collision still come first. The discoveries below do not make another engine, a new art direction or a larger asset batch necessary.

## Four useful additions

1. **Add dependencies to the story sketches.** Before writing more dialogue, show the required facts for each task, which tasks can happen in either order and where they converge. Begin with a small school-preparation moment using supplies, water and a reader. This is an illustrative proposal, not approved quest content. Separate the ability to complete an action from the evidence needed for its Arabic challenge. The existing quest data and Redux state remain the owners of progress; Ink presents the encounter and returns explicit commands. Save and reward behaviour must remain idempotent.
2. **Review the Arabic sentence, not only the language shown.** Build an authoring sheet keyed by the existing line ID, with original vowelled Arabic, intended concepts, grammar, help provided and educator judgement. BAREC can inform this review. Its prediction, if later used, is an advisory flag with a recorded model/version and preprocessing variant. Never convert its school-reading level directly to CEFR or use it as a mastery unlock. Never replace source text with a dediacritized analysis representation. The first trial needs no model installation.
3. **Let free workers choose among a few useful jobs.** Keep bread preparation as its existing explicit sequence. At a job boundary, filter impossible jobs, reserve an available station, then select a useful action from current stock and demand. Retain commitment through carrying, placing and serving. Log the reason a choice won. An interruption must deliberately release its reservation. This adds responsiveness without rebuilding the whole village around simulated needs.
4. **Compare a restrained water loop.** Use original native-scale art and the approved water palette. Compare ordinary frames with a palette-cycle treatment in the spring or port. Keep the painted banks fixed and offer a static/reduced-motion form. Only consider a runtime renderer after the exported-frame comparison looks better and the device cost warrants it. CanvasCycle’s demo is evidence of the technique, not artwork to reuse.

These are authoring and prototype proposals. None was implemented during this research.

## Where the ideas belong

| Existing world | Proposed moment | Discovery that helps | What must stay clear |
|---|---|---|---|
| Oasis Village | The bakery prepares for the school’s opening | Utility decisions and puzzle dependencies | A worker completes the visible job; all required tasks stay recoverable. |
| Ancient Library | Find a reference, obtain help and explain what was found | Dependency chart and BAREC | Several useful routes, with readable instructions and stable story facts. |
| Desert Marketplace | Restock a stall while customers wait | Utility decisions; PIBT only if congestion warrants it | One owner for each job and service position; no opposing movement systems. |
| Farmland | Help restore water, then see the channel serving the grove | CanvasCycle and situated word recall | Moving water stays inside the bank; return activity uses the word in a new cue. |
| Bedouin Camp | Prepare the next journey in any sensible order | Dependency chart and language review | No permanent blockage caused by an absent optional character. |
| Mountain Village | Read an instruction beside a worked cliff or watercourse | BAREC; HD Index only for difficult original material work | Vocabulary, viewing angle and texture density match the approved direction. |
| Coastal Port | Workers load, yield and return while water moves around the quay | Utility decisions, optional PIBT and water cycling | Cart footprints, boarding points and pedestrian passing space agree. |
| Royal Palace | Bring together evidence for a scholar encounter | Dependency convergence and sentence review | A meaningful culmination, with difficulty based on demonstrated learning. |

The six scene types from the first report still supply the comparisons: souk, home or school, grove, spring or cave, road or port, and scholar encounter. This table connects the new ideas to all eight worlds; it is not a commitment to add nine technologies to every world.

## Keep the optional work bounded

| Option | Dependency before trying it | Reject it when |
|---|---|---|
| PIBT crowd movement | A reproducible congestion case that simple waiting, reservations and a passing bay cannot resolve | It needs a second authority for movement, assumes cycle guarantees in a dead end, or creates conspicuous backtracking. Compare with the first report’s cooperative pathfinding, do not stack both by default. |
| Context steering | One approved ambient creature whose present loop visibly fails near obstacles | It makes the scene busy, crosses a bank, or expands into a replacement for grid-based people. Include a stationary fallback. |
| HD Index Painting | A specific original material that direct pixel painting is slow to maintain | It adds noisy dithering, soft alpha edges or mismatched light. No Photoshop purchase or small-actor conversion is part of this plan. |
| Earthlingo comparison | A need to distinguish location memory from word understanding | The test only rewards remembering a fixed object position. Its claims are design leads, not established learning outcomes. |
| Quran Muaalem | A separate pronunciation research decision and relevant teacher-labelled ordinary-Arabic examples | Recitation results are treated as general Fusha accuracy, a model label is presented as certain, or gameplay requires a new speech server without evidence that it helps. |

## Current-code connection

- `src/utils/dialogueComplexity.js`: read in this batch. Chooses primary/secondary language and transliteration visibility. It does not inspect sentence grammar or lexical difficulty.
- `src/data/questChains.js`: read in this batch. Existing chains reference quest IDs and completion rewards. Dependency authoring must build on this system, not duplicate its save state.
- `src/game/living/simulation.js`: bread/water phases and bounded stock already exist. Add any work-choice experiment around completed jobs and preserve its serializable state.
- `src/game/living/navigation.js`: four-direction breadth-first paths already exist. A candidate movement policy must preserve the world’s walkable cells and integrate current/next occupancy deliberately.
- `src/game/systems/ScheduleEvaluator.js` and `NPCManager.js`: the first batch inspected schedule availability and actor handling. Coordinate jobs with availability; do not assume schedule coordinates already drive journeys.
- `src/services/pronunciationService.js`: the first batch inspected transcript comparison. General pronunciation quality remains a separate question from matching recognized text.

Any implementation would begin with the actual files and installed-version documentation, then one measured trial. The source papers’ results are not performance promises for GoGo. No model, solver, Photoshop process or gameplay experiment was run here; only the public CanvasCycle demo and BAREC form were opened.
