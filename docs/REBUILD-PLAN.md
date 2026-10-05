# Rebuild plan: from the approved stills to the game (29 Sep 2026)

Target: the look and flow in `docs/stills/` (approved by Melusi). Feel numbers: `docs/FEEL-GAPS.md`. Research: `docs/research/`.

## Why you could walk through things in the old Oasis

- Objects only block a small box at their base: `MapLoader.js` line 1754 gives every colliding object a 40×20 px box unless told otherwise, however big the building is. Almost nothing in `oasisComposition.js` sets its own size, so most of a building's footprint is walkable.
- The player glides freely by physics (`Player.js`, speed 200), so they can clip corners and slide along or into edges instead of being stopped square by square.
- Fix: square-by-square movement where every square is either walkable or not, and every building, tree, rock, fence and water square is marked blocked in the map itself. Doors are the only way into buildings. A bump sound and a short walk on the spot when you walk into something, as in Emerald.

## Repos and where each one is used

| Repo | Use in Gogo Arabic | Status |
|---|---|---|
| `Annoraaq/grid-engine` (Apache-2.0) | Square-by-square movement for the player and every character: collision by square, facing, turning in place, walking to a tapped square (built-in pathfinding), characters wandering in a box and following. Fixes walking through things. | Not installed. Version 2.48.2 targets Phaser 3.88 (we are on 3.90, likely fine); newer versions need Phaser 4. Test in a spike first. |
| `mapeditor/tiled` | Build every map (bedroom, downstairs, village, route, shop) in Tiled with separate layers: ground, collision, doors, people, things to inspect, triggers. Replaces hand-typed coordinates. Phaser loads Tiled maps directly. | Free desktop app. |
| `phaser3-rex-plugins` (rexrainbow) | Text box typing (word-by-word reveal, right-to-left mode), the touch talk button, optional joystick for older players, small state machines for scripted moments. | Already installed. |
| `inkjs` (inkle) | All dialogue and story steps written as Ink scripts: lines, choices, conditions, story flags. The opening (mum, Tariq, Fatima's bread) becomes an Ink story. | Already installed. |
| `pret/pokeemerald`, `pret/pokeplatinum` | Reference numbers only: step 16 frames, turn 8 frames, bump, door 16 frames, text 8/4/1, wander pauses 32 to 128 frames, town sizes, opening density. Nothing copied. | Measured, in FEEL-GAPS.md. |
| `huderlem/poryscript` | Model for how event scripts should read (readable steps compiled to commands). Reference only. | Reference. |
| `Tuxemon/Tuxemon` | Whole-game reference for Tiled maps plus data files plus scripted events in an open monster RPG. | Reference. |
| `ACreTeam/ac-decomp`, Stardew schedule data | How characters' daily routines are structured (time, place, square, facing, action). Reference for later "village life". | Reference. |
| Antura and the Letters (open source) | Proven Arabic-learning flow for children; study how letters and words are introduced. | Reference. |
| `howler` | Place sounds, footsteps per surface, bump and door sounds (no music). | Already installed. |

## Build order

1. Spike: grid-engine on one test room, confirm it works with Phaser 3.90, walking into walls stops you with a bump.
2. The bedroom and downstairs as Tiled maps with correct collision and one door, using the chosen character style.
3. The text box from the stills (Arabic with vowel marks, English below, word-by-word reveal, three speeds).
4. The village (about 20×12 squares) and the route, doors into the shop, Tariq blocking the road.
5. The bread moment and the two-word choice, driven by an Ink script.
6. Touch: tap a square to walk there, tap a person to talk, one talk button.
7. Screen clean-up: nothing on screen until each piece is needed; bag, journal, map and menu unlock after the first trip.

## Jev (TypeSafe)

Jev answers structured questions about a situation with choices, scores and confidence (see Reedr's `src/lib/ai/jev-client.ts`). Recommended use: at build time, as a checker on our own content, never on players' data.

**Decision, 5 Oct 2026: not used for Gogo.** Melusi wanted Jev for visual judgement, and it only reads text. The notes below stay for reference.

Checked 5 Oct 2026: generally available since 20 Sep through `console.typesafe.ai`, text input only, $0.042 per million input tokens with output free (TypeSafe's published rate, as listed by Vercel's AI Gateway and others), so checking the whole game's text costs cents. Untested on Arabic: before trusting it, run a calibration set of known fusha lines against the old campaign's dialect lines and see whether it separates them. Gogo needs its own `TYPESAFE_API_KEY` (an owner step). Highest-value first use: flag dialect in existing dialogue for a person to confirm.
- Score every dialogue line for young readers (length, simplicity) and flag long ones.
- Check each opening step introduces only one new thing.
- Judge vocabulary order for a beginner (common, useful words first).
- Compare stills or options when a design choice is close.
Not recommended in the live game: children's inputs would go to an outside service (COPPA and UK Children's Code), it adds per-use cost (Melusi rejected extra AI charges for Reedr's journals), and it would break offline play. Jev is not an authority on Arabic grammar or on Quran references; those are checked against `asset-library/data/quran` and by a person.
