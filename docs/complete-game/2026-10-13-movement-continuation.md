# Movement continuation, 13 October 2026

Melusi asked to continue building after the local build was marked achieved. The latest direction is the Romestead and Pokémon look, with the new bedroom still awaiting his verdict.

This next part improves the existing playable game:

- Remove the pause between grid steps while preserving the measured walking, running, turning and jumping times.
- Keep collision, landed-square saves and story interactions authoritative.
- Fade between different places after their pictures are ready, with immediate changes for reduced motion.
- Avoid serializing the full story state on every rendered frame.
- Build and serve the changes on the existing local game address, preserving normal and demo saves.

Source timing before changes: walking takes about 300 ms per square at 30 and 60 updates per second, against its configured 266.67 ms. Running takes 166.67 ms at 30 updates and 150 ms at 60, against 133.33 ms. The walker returns on landing and displays its standing frame before the next step starts.

No new places or artwork are added. The existing six owner-edited files remain outside this work. Test suites and automated game journeys stay paused; source diagnostics and compilation are available. Work remains on the local branch.

The correction is now built. Source timing at 30, 60 and 120 updates per second gives 266.67 ms per walking square and 133.33 ms per running square, with no standing frame between held steps. Landing still stops for a conversation. Room transitions adopt the existing sixteen-frame door timing for each half of the fade; cancellation retains the previous place and restores input. Controller run release survives the fade, and reduced motion changes places immediately.

The unchanged world signature serializes once across 600 identical source frames and changes when the journey changes. The local game and download worker compile at 26.6 MB. Port 3250 serves the compiled files, including the new transition code. The six owner-file hashes still match their saved checkpoint. Test suites, browser execution and automated play-throughs were skipped. Player feedback remains pending.
