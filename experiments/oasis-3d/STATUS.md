# Build status, 4 October 2026

Implemented: the authored 3D souk, animated faceless characters, following and rotating camera, walking/running/click-to-walk, solid buildings and furniture, canal and stair surfaces, NPC conversations, three-word delivery errand, wrong-answer retry, visible table reward, opening garden gate, journal, isolated browser save, pause/restart, sound toggle and an actual-render photograph button.

Passed in this session: JavaScript syntax checks, launcher shell syntax, all five movement tests, and HTTP 200 responses with non-empty bodies for every runtime module and asset. Those tests physically simulate the complete errand route, blocked water and walls, raised stairs, and the garden's locked/open states. They use the exported scene collision data.

Firefox now renders the actual world successfully. The missing SkeletonUtils dependency was found during the first browser load and added. The module/asset check now follows all eight runtime modules. The measured scene has run around 119–120 FPS on this Mac with an empty runtime error list. Entering the world, the following camera, movement across the first bridge and the first word collection have been observed.

The first visual inspection found upper stalls embedded in their terrace. Their source geometry and counters have been raised to the real ground height. The date vendor now displays dates. Guided walking has also been adjusted to stop beside a neighbour instead of overlapping them.

The remaining interactive delivery checks use a separate local origin at port 3157 so they cannot overwrite Melusi's prototype progress on port 3156. Those checks are pending a clear turn with the Firefox controls. No photograph from the actual game has been saved yet. Phone controls remain untested.
