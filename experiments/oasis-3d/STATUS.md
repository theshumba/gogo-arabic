# Build status, 4 October 2026

Implemented: the authored 3D souk, animated faceless characters, following and rotating camera, walking/running/click-to-walk, solid buildings and furniture, canal and stair surfaces, NPC conversations, three-word delivery errand, wrong-answer retry, visible table reward, opening garden gate, journal, isolated browser save, pause/restart, sound toggle and an actual-render photograph button.

Passed in this session: JavaScript syntax checks, launcher shell syntax, all five movement tests, and HTTP 200 responses with non-empty bodies for every runtime module and asset. Those tests physically simulate the complete errand route, blocked water and walls, raised stairs, and the garden's locked/open states. They use the exported scene collision data.

Browser rendering and the interactive delivery have not yet been verified. The local preview server is running, but the computer-control tool reports `cgWindowNotFound` for Firefox and does not expose a Firefox browser connector. Melusi has been asked to open a Firefox window. No substitute browser was used and no screenshot has been fabricated.

Continue by opening `http://127.0.0.1:3156/` in Firefox, entering the souk, completing the delivery through the visible controls, testing the wrong answer, viewing the real table/gate reward, and reloading to confirm the saved state. Inspect both a close gameplay view and Overview. Read `/__state` for errors and measured frame rate, then save actual world photographs. Any visual or interaction problems found still need correction before claiming the playable result is verified.
