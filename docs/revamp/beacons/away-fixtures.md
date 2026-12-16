# Away fixtures and the local league

After the opening errand, choose **Beacon trials**, **Team arena**, then **Away fixtures**. Choose a pitch and rehearse the opening line by selecting a lane or tapping a square. Start the fixture in calm turns or live play. The team in gold uses the first players in your draft. A solo draft brings two extra teammates. The host supplies its own local roster and respects bans.

## The trip

Each invitation visits ten clubs. Play all ten and reach 18 points for the cup. A pitch keeps your best result across rematches, with three points for a win and one for a draw. The home club gives a separate stamp for the captain’s challenge, even when the visitors lose. Finishing the match records both. Leaving early keeps any existing record. Away games leave your ranked rating unchanged.

The next club remembers how you played at its last home game. A dominant lane draws a pair there at the start. Three lanes draw a response to the moving light. Two completed field events draw a relay. The preview announces the reaction. The coach may change the formation after the first period.

## On the pitch

The 100 designs assemble ten hand-drawn home approaches and ten hand-placed crossings. Each invitation visits every combination of one district and one crossing assigned to it. All ten invitations together cover all 100 combinations. Each 25 by 15 plan mirrors the obstacles and footing in both axes. Two teams starting opposite each other have equal walking costs to each tower. A race with six independent runners retains its own starting positions.

The game uses the same cells for collision, gate closure, scoring, bot routing, the replay and the pitch painting. Double arrows start a sprint lasting three beats, with five beats between mat boosts. The three ridges cost a recovery beat unless the runner sprints. The public local convention applies once per runner per 30 beats. It is shown on the invitation and under the stamp counter.

Use **Plan a run** to rehearse up to 30 beats with the other runners moving. Choose a tower and optionally a stop, then **Start this run**. Rehearsal leaves the save alone. The order costs one beat and continues on subsequent beats. A different lane, stop or step replaces it.

The second, fourth and sixth calls use draft vowelled formal Arabic. A route has a stop and a destination. Meet both in order before the period ends to restore two stamina and raise strength for ten beats. Any matching stop counts, including an empty market or spring. A correct reading or a blue diamond unlocks **Run this route**. The same trip also works manually. Revisit all six calls in the post-match practice area. The new sentences still need a qualified language review.

## Ranked seasons

A seven-side table has six player fixtures and fifteen other club fixtures. Each club has an eight-runner pool from the existing roster. The season rotates the opening captain. Bans and a signed draft take precedence. Side matches run all 180 beats with the arena's watched-game rules. In a free-for-all week these side matches use three per team. The other clubs play the seventh week during your bye at the end of the sixth player match.

Open **Standings** and expand **Scout the other clubs**. A scouting replay reconstructs its result from the saved pair and season. Notes made while scouting last only for that viewing. Normal replay notes and the kept tape still use the existing save. Earlier seasons without simulated side fixtures retain their old points.

## Maintainer notes

The arena lives under the existing Beacon save. The new fields are the bounded passport, each week's list of completed side matches, and compact order parameters. Only fixtures with grounds version 1 use the new terrain and calls. Existing active games and saved replays retain their old playing surface and navigation. Keep the rules of a recorded version stable when extending the simulation.

Regenerate local comparisons and playthrough stills with a disposable silent Firefox instance. Run one browser script at a time. The two scripts use the local play server on 3187 and write under /tmp/gogo-pitches. The comparisons include the 100-pitch atlas, three old and new sheets and native square positions in things.json.

```sh
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/beacons --maxWorkers=1
nice -n 15 node node_modules/vite/bin/vite.js --config scripts/revamp/vite.play.config.mjs --port 3187
# From a second shell
nice -n 15 node scripts/revamp/beacons/pitches.mjs
nice -n 15 node scripts/revamp/beacons/tour.mjs
```
