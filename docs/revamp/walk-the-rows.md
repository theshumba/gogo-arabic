# Walk the rows

In Homestead, open Garden, then Walk the rows under the map. Change field at the top to visit the kitchen beds, fruit grove, bee garden or ranch. These are the actual twenty plots on each field. The foraging path stays wild.

Each morning brings one request of each kind to fields with the right materials. Tap neighbouring squares, drag through them or focus the board and use the arrows. Tap an earlier square or use Backspace to retrace the line. Start again clears the unconfirmed line. Only the last confirmation changes the household. Completed lines stay in the save and on their plots through this day, even if the player moves equipment. The next rest applies them and opens a new set. Household Undo restores the previous state.

The request names the row from the top and the column from the left in draft Arabic. Both sets of numerals are on the board. Read each stage alone, show its meaning, mark the requested plot or ask for just the next step. The short lines and controls add no estimated hours. There is no timer or audio requirement.

## What changes

**Water run** favours dry and unconnected beds. The path leaves a sluice or barrel, or starts at a field corner if there is neither. A growing crop receives water for the rest and wakes up wet once more. A fruit tree gets the extra support of a watered frame, once even if it already has one. Heat leaves no spare steps.

**Flower trail** starts at a hive. Go through the named, uncut flowers before the crop. Only beds beyond those flowers get the pollination benefit. Crops keep the ordinary pollinated harvest bonus, trees benefit in their season. The hive can take one immediate comb of the actual flower variety if there is room. Full hives keep their current stock. Collect it by origin through the normal honey controls.

**Leaf patrol** prioritises present pests and the next rest's predicted risks. Find the bed, then distinguish holes, a winding line and yellow spots by the keeper’s description. Confirming the correct leaf clears pests on the growing beds crossed and guards the route until the next rest. A wrong leaf costs nothing. This is a game rule.

## Reproduce locally

Run the existing farm and household suites, then use these browser passes separately. They start their own isolated local server and use the silent Firefox wrapper with fresh profiles.

```sh
nice -n 15 node_modules/.bin/vitest run --maxWorkers=1 src/revamp/life src/revamp/household src/revamp/keepsake
GOGO_ESTATE_PROOF=/tmp/gogo-world/farmers node scripts/revamp/life/path-study.mjs
nice -n 15 node scripts/revamp/life/path-play.mjs
nice -n 15 node scripts/revamp/life/path-play.mjs --mouse
```

The browser starts with the first errand unlocked. The starter farm has eleven possible routes. Both runs place a hive and flowers on the ranch and finish the twelfth route. Checks cover the displayed coordinates, blocked jumps, returning to a prior step, a wrong leaf, keyboard, drag, taps, save, reload, a night’s rest and Undo. The farm tests also cover each position of a single hive, flower and crop on the grid.
