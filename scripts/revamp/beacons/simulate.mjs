// Deterministic regression across every arena course. Run without a browser.
import { strict as assert } from 'node:assert';
import {
  progress,
  resume,
  newLeague,
  begin,
  edit,
} from '../../../src/revamp/beacons/scoreboard.js';
import { courses } from '../../../src/revamp/beacons/match.js';
import { modes } from '../../../src/revamp/beacons/athletes.js';
import { gameLength, episode } from '../../../src/revamp/beacons/court.js';
import { replay } from '../../../src/revamp/beacons/arena.js';
import { signalFor } from '../../../src/revamp/beacons/circuit/signals.js';
import { budget } from '../../../src/revamp/beacons/circuit/rules.js';
const calls = new Set();
const started = performance.now();
let tapes = 0,
  events = 0;
for (const { id } of courses) {
  const league = begin(
    edit(newLeague(id), {
      watching: true,
      seed: id,
      difficulty: id % 3,
      format: modes[id % 3][0],
      rules: { income: id % 3, gates: id % 3, events: id % 5 },
    }),
    id
  );
  const full = progress(league, resume(league.active), {}, gameLength);
  const game = full.game;
  for (const [i, points] of game.score.entries())
    assert.equal(points, game.meet.points[i] + game.meet.lights[i].reduce((x, y) => x + y, 0));
  for (const p of game.people) {
    const earned = Object.values(p.earnings).reduce((a, n) => a + n, 0);
    assert.equal(p.coins, budget(game.config).start + earned - p.spending);
  }
  for (let tick = 0; tick < gameLength; tick += episode) {
    const call = signalFor({ config: { course: id, seed: 0 }, tick });
    calls.add(call.words.join('/'));
  }
  events += game.meet.history.filter((event) => event.points > 0).length;
  if (id % 10 === 0) {
    assert.deepEqual(replay(full.league.results[0]).at(-1), game);
    tapes++;
  }
}
console.log({
  matches: courses.length,
  events,
  tapes,
  defaultSignals: calls.size,
  ms: Math.round(performance.now() - started),
});
