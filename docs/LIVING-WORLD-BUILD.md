# Building towards Romestead’s depth

Owner direction, 1 October 2026: Melusi loved the research and wants Codex to carry the work, including art preparation, implementation and iteration. Bring him in for consequential choices, payment, credentials or account connections. Routine decisions do not need a new approval. This supersedes older requirements to stop for approval after every stage; local-only publishing rules and art/content restrictions remain.

## The intended result

An Arabic-learning world with the visual coherence, purposeful places and connected activities that make Romestead compelling. Kenmi remains the standard for animal appeal. This is a multi-build ambition, not a claim that one session can match a commercial game or establish perfection.

Keep the approved native pixel look, faceless cast, single pixel size, grid movement and gentle learning. Keep music, romance and deity characters out. Use verified existing Arabic vocabulary and audio. The world must work without runtime AI or paid generation.

## Approach selected

Develop the existing Phaser foundation in successive complete places. A replacement custom engine would create substantial work before proving better art or play. A static picture alone would not establish working routines, consequences or persistence. The selected approach builds an actual playable courtyard and reusable simulation, then connects further places to the same rules.

The first chapter lives at `/courtyard.html` in the existing Vite project with its own local save. This provides a direct, reversible way to play the new world while its art and simulation develop. It is not yet the main campaign or a replacement of the previous village. Its source belongs under `src/game/living/`, not a disconnected throwaway HTML demo. Native art is generated from owned pieces and the approved sample drawings, with placement metadata and collision authored together.

## First chapter: the bakery courtyard

A focal bakery and oven face a clear shared courtyard. A well, flour store, garden and neighbouring market stall explain the work. Three named people have distinct roles and short contextual lines. Their positions respond to tasks, instead of merely blinking into availability on a schedule.

The player collects water, supplies the bakery, sees preparation become baking, collects bread and delivers it to the neighbour. Supplies are consumed exactly once, outputs appear only after production, and returning after helping gets a different response. A later batch can run without repeating the first errand after the water supply has been repaired. The neighbour’s stall gains a visible bread display.

Start with two existing words: water and bread, shown with their existing vowel marks, transliteration, English and pronunciation guides. The referenced word recordings were found missing during implementation; add verified recordings before claiming the audio learning moment is complete. No unintroduced recall gate. This first chapter introduces words but does not pretend to update the full campaign’s spaced-repetition record.

The worker loop and player contribution must remain causally linked. Day and night affect work; resting advances simulation consistently. Sleep does not duplicate rewards. Save and reload preserve inventory, production, work stage and memories. Malformed or unavailable browser storage must leave the chapter playable and communicate when saving is unavailable.

## Implementation boundaries

- Pure simulation module: serializable state, bounded time advancement, production, inventories, unlocks, day routines and character memories. No dependency on Phaser or browser storage.
- World data and builder: one set of object positions, footprints, interaction points and lights, used for runtime and still metadata. Ground and standing objects remain separate for correct depth during movement.
- Phaser scene: grid movement, pathfinding for taps and workers, collision, animation, camera, spatial light treatment and interaction events.
- Small page shell: nearest action, dialogue, current objective and save status. Learning cards appear within relevant interactions, not a dashboard covering the world.
- Save adapter: separate versioned key, validation and graceful write failure. Existing campaign saves are not migrated in this first chapter.

Use the installed Phaser source documentation before new APIs. No new dependency or account is necessary for this chapter. PixelLab and AutoSprite remain optional future art trials, not prerequisites. Do not generate another animal batch.

## Build order

1. Compose the native scene and render a still from the actual placement data. Inspect paths, silhouettes, collision footprints, focal point and occlusion.
2. Implement and exercise the production and contribution loop, including repeat interactions, sleep, interrupted batches and reload.
3. Render the same scene interactively with grid navigation, characters travelling to their work, purposeful effects and readable day/night light.
4. Connect the existing vocabulary/audio, dialogue memory and direct local launcher.
5. Exercise the full journey through real interactions on desktop and touch. Record exact results and remaining limitations.
6. Expand the tested rules into linked places, starting with garden supply, then market demand, then a journey that changes home.

## The longer build queue

Each item is a direction, not an assertion that the system is already implemented.

1. **Working place:** the bakery chapter and its durable simulation.
2. **People:** stable roles, preferences, promises, relationships and memories that alter dialogue and behaviour. Prefer authored arcs to random generated chatter.
3. **Connected town:** gardens, water, storage, crafting, deliveries and markets share resources and visible state. Introduce depth gradually and automate repetitive chores after learning.
4. **Visual depth:** better material clusters, object-ground contact, layered scenery, clean occlusion, local light and animation driven by activity. Prototype additional lighting techniques before applying them broadly.
5. **Exploration:** distinct authored destinations, routes and discoveries that change home, with readable landmarks and persistent consequences.
6. **Learning depth:** connect the place-based moments to existing heard/learned vocabulary, difficulty and review systems. Comprehension makes something happen in the world.
7. **Campaign integration:** migrate proven scene definitions and systems deliberately into the main journey, preserving existing saves and verifying transitions.
8. **Scale and polish:** expand to further districts after each place holds together; performance, accessibility, sound effects and content accuracy remain part of building.

## What requires Melusi

A major change to the approved look or engine, spending money, connecting an unavailable account or supplying a secret, publishing, or a choice that materially changes the product. A necessary qualified language review remains distinct from asking him to manually produce content. Never ask him to cut sprites, place objects, write code or operate the build tools on Codex’s behalf.

## Status

First playable chapter implemented locally: production, deliveries, restored supplies, contextual memory, grid walking, tap navigation, day/night light and a separate persistent save. Ten focused tests pass; the desktop journey, reload, next-day delivery and touch interactions were exercised in disposable Chrome. The full production build passes with the existing large-bundle warning. Remote CI has not been run.

Owner rejection, 1 October: the courtyard does not meet the visual or feel target. Correct scale, grounded placement, carried objects, supported lighting, surface attachments and collision across the whole scene before further expansion. Passing the previous journey did not establish these qualities. Current limits: one courtyard, simple authored routines, initial light pools rather than reconstructed 3D lighting, no sound yet, and no full campaign integration. The broader ambition remains active.

Research: `docs/research/romestead-and-pixel-worlds-2026-10-01/index.html`. Continue from actual implementation and the latest journal, rather than starting another asset-count exercise.
