# The glasshouse

After Mum’s errand begins, look at the pool at Khadija’s Spring or open Cisterns in Pause and choose Glasshouse. The three signs hang above the bells. Press one to aim. Start with the morning room. Heat the dry grass and give it a light stroke. Read what the keeper needs before you sound the bells. Walk within reach of the wheel, hit it twice and finish with a heavy stroke.

## Returning

The fourteen invitations have room numbers. Your active shift takes priority over an invitation elsewhere. A return visit to a landmark after your first win there shows a small change in the local description. The main journey keeps priority.

| District | Look at | Room |
| --- | --- | --- |
| Oasis | Pool at the spring | The spring behind the glass |
| Library | Ink in the paper store | Ink in the channels |
| Marketplace | Scale at the weigh house | The striped awning |
| Farmland | Mill in the workshop court | The flour lift |
| Camp | Second stop on the watch ground | An hour before sunset |
| Mountain | Herb beds in the healer’s court | The high orchard |
| Coast | Harbour gate | The sound of the lock |
| Palace | Pavilion in the gardens | The folding screens |
| Oasis | Water jar in the palm groves | The dry garden |
| Library | Thread at the binding bench | The bindery |
| Marketplace | Cloth in the textile room | Cloth on the roof |
| Farmland | Source at the canal junction | The first rain |
| Coast | Pole on the islets | Three lights on the pier |
| Palace | Frame in the audience hall | A place at the long table |

## What changes a shift

There are three different written messages per room. The positions of the signs are stable on a return to that shift. Meaning, first readings, missed bells and mechanical results are separate. The word list uses the existing dictionary and available registered voices. The keeper’s instructions are drafts with vowel marks. No reading speed or study hours are assumed.

Use arrows or WASD to walk. Q cycles the fittings, E toggles the aiming cursor, 1 through 4 change the sleeve, Z and X give light and heavy strokes, C guards, Space dodges and R rests. H gives advice, P pauses. F plays a plan and K undoes one planned step. Open Tools and keys to change your equipment or see controller directions.

The floor changes as you use the tools. A patch of dry grass clears together. A frozen square gives you an extra step. Electricity follows a connected channel until ice cuts it off. A heavy bare strike breaks the ice, and heat can reopen frozen water. The brass corners mark the links needed for the bells. Repair a link once. The physical state of the floor can keep changing afterwards.

Every room can be cleared with each of the fourteen tools. Reach, recovery, sweep, follow-through and the shared 24 material chart affect the result. Fountains restore strength. In Live, a half second of inaction counts as a rest. The game pauses to read the new message. In Plan a turn, choose up to five beats. A repaired last link stops the plan to let you read. The first win in each room gives two bolts in the crew workshop. Other paces, messages and replays keep their own records.

The existing cistern save holds one active glasshouse shift, a compact history of moves, any planned commands and the best scores. On return, the commands reconstruct the board. An interrupted live shift starts paused. A replay never issues an award on load.

## Local tools

Run the source checks from the project root with `node_modules/.bin/vitest run --maxWorkers=1 src/revamp/vault/glasshouse`. The room checks follow the same controls as a player, including recovery beats, cover and the water alarm. The first hook example expected square 32 and got 77 because a pillar blocked the rope. Both the blocked line and the clean crossing over water now have examples.

Use `GOGO_CHARACTER_PROOF=/tmp/gogo-world/glasshouse node scripts/revamp/vault/glasshouse/study.mjs` for native studies and the placement file. Use `GOGO_GLASS_EXTENDED=1 node scripts/revamp/vault/glasshouse/play.mjs` for all 42 orders with a fresh, muted Firefox profile.
