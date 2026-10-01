# The working bakery courtyard

Build direction: `../LIVING-WORLD-BUILD.md`. This is the first playable chapter of that direction, not a completed campaign or a claim of Romestead-quality parity.

Open `Go-Go Arabic - Living Courtyard.command` on the Desktop. It rebuilds the art, starts or reuses a local Vite preview and opens Chrome. The direct development entry is `/courtyard.html`. `npm run courtyard` starts it from the terminal.

The source under `src/game/living/` contains a pure production simulation, save boundary, grid navigation and Phaser scene. `scripts/build-living-courtyard.py` composes owned Kenmi/VectoRaith art, the approved cast and approved animation samples at native pixel size. Its actual placement data also generates collision, a still and `things.json` for Stillroom. Generated assets and screenshots remain ignored. Python 3 and Pillow are required by the existing art toolchain; no paid service or new API is needed.

The opening errand supplies water, watches bread production, collects three loaves and delivers them to Hassan. Helping Omar afterwards restores automatic supplies. Resource consumption, output, deliveries and remembered help survive reload. The tea table advances the same simulation, including into a new day. The chapter uses its own save key, `gogo-living-courtyard-v1`, and does not alter campaign progress or owner review verdicts.

Lighting currently uses a native-resolution colour layer with local light pools and authored ground shadows. It does not implement Romestead’s reconstructed geometry or volumetric shadows. People have role-specific movement and contextual, authored dialogue. They do not yet have the full relationship/story-arc system described in the build direction.

Water and bread use the existing vocabulary text and pronunciation guides. Their referenced word recordings are absent from the checkout. This chapter does not display a broken audio button, invent a recording or mark a word learned in the main campaign. Voice recordings and connection to the existing learning system remain work to do.

Validation: ten focused simulation/navigation/storage tests passed; the full desktop errand, supply repair, reload and a second-day delivery passed through the local browser harness. Real touch collection and contribution, night light contrast and Arabic font rendering were exercised separately. `npm run build` passed, with the pre-existing large-chunk warning. `node scripts/verify-living-courtyard.mjs` replays the desktop journey against the running local preview. Main campaign tests and remote CI were not run.
