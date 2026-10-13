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
