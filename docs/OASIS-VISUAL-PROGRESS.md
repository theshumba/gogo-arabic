# GoGo Arabic visual direction

Working branch: `feat/oasis-visual-direction`. Local only; no push or deployment authorized.

Milestone: first playable oasis, awaiting owner visual approval. The remaining seven worlds must wait for that approval.

Integration: merge `3153bd32` incorporates Devin PRs #2 to #6 through `da8b1523`, preserving the existing sandbox/routing commit. The package-script conflict was resolved by retaining both capture commands. PR #1 remains separate; its canvas-bound reporting and opt-in performance overlay were selectively incorporated, with new HUD styling. No remote PR was merged.

World composition: `src/data/oasisComposition.js` is the current oasis placement source, applied by `zones.js` and the existing map generation command. It supersedes the old oasis design's composition and density limits. IDs, dialogue content, door destinations, unlock flags, quests and rewards remain intact. The pool moves east, buildings frame arrival, palms use measured crops at their own scale, and ground dressing stays deterministic. Other worlds retain Devin's appearances until visual approval.

Interface: semantic parchment/wood/gold tokens, compact edge HUD with secondary tools in More, matching React dialogue and lesson surfaces. Canvas-bound positioning preserves the fitted game viewport.

Functional repairs: authored NPC positions survive day/night schedules; off-hours NPCs can reactivate. The intro cannot duplicate its first word. First interaction waits for lazy dialogue, including Amira's legacy chunk. Portrait asset ids resolve to existing PNGs. Keyboard dialogue reveals, then advances once. Streak XP is claimed atomically, including legacy pending rewards. Welcome, dialogue and reward notices are sequenced. Leaving the world or an interior releases external listeners before physics teardown. The save screen's close button is connected.

Evidence: 64 focused world/dialogue tests and 91 HUD/quiz/player/save/portrait tests passed in the lead session, plus the worker's input regression tests. Production build passes with existing chunk-size and mixed-import warnings. Focused lint has no errors and existing warnings. Browser checks use installed Chrome in disposable profiles, never user saves. Scripts: `scripts/verify-oasis-journey.mjs` and `scripts/verify-oasis-return.mjs`. Full-interface captures: `docs/world-shots/oasis-direction/`. Preview: `http://127.0.0.1:3117/`.

Connected journey: fresh character creation, keyboard movement, first word, Amira's existing teaching dialogue, real FSRS cards/XP, slot save, reload retaining progress, then walking to Fatima's home and back to its moved doorway. Both 1440x900 and 1024x768 were exercised. World reachability checks cover all NPCs, doors and gathering spots. Initial browser failures exposed missing dialogue, duplicate key handling and stale scene listeners; those causes were repaired, not hidden by accepting either outcome.

Final browser result: fresh movement 70 world pixels; real first-word and Amira teaching cards; two learned words and 150 XP retained after save/reload; no browser exceptions. The returning journey entered `merchant_house_interior` and returned to its moved outdoor entrance. Small-screen dialogue and main-control bounds passed. Latest lifecycle/dialogue regressions: 19 tests passed. The live preview tab is retained in Chrome.

Limits: existing interiors retain their old artwork and layout. Returning play preserves progress but uses the oasis arrival position, not the last walked pixel. Slot saving and automatic persistence are connected; manual slot restoration still lacks its route handler and was not claimed working. `src/services/api.js` has no production imports found for its register/login/profile/card/quest clients; cloud auth/save and server connectivity were not completed or verified. No full all-world regression suite was run.

Next: owner approves or revises the oasis visual direction, then upgrade the remaining existing worlds in bounded batches. No push or deployment without explicit approval.

Protected: unrelated untracked `landing/` was present at session start and is untouched. Existing player storage is not cleared. Browser testing uses disposable data and a new localhost port.
