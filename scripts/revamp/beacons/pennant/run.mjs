import { gameLength } from '../../../../src/revamp/beacons/court.js';
import { replay } from '../../../../src/revamp/beacons/arena.js';
import { newLeague, progress, resume } from '../../../../src/revamp/beacons/scoreboard.js';
import { hooks, letterAction, startSash } from '../../../../src/revamp/beacons/pennant/season.js';
import { slips } from '../../../../src/revamp/beacons/pennant/letters.js';
import { strict as assert } from 'node:assert';
import { pathToFileURL } from 'node:url';

// Calm turns, just the visible lane buttons, a teammate and four skills.
// Use public game rules to check the trophies are attainable on one run.
export function runPlan(l, i) {
  let best;
  for (let strategy = 0; strategy < 108; strategy++) {
    let league = startSash(l, i);
    let game = resume(league.active);
    const six = game.config.format === 'open';
    const rally = !six && Boolean(Math.floor(strategy / 3) % 2);
    const steps = [];
    while (game.tick < gameLength) {
      const no = steps.length,
        span = [8, 6, 9, 7, 5, 12][Math.floor(strategy / 18)],
        period = Math.floor(no / span);
      const cmd =
        no % span === 0
          ? { lane: (strategy + (Math.floor(strategy / 6) % 3) * period) % 3, rally }
          : no % span === 2
            ? { skill: 1 }
            : no % span === 5
              ? { skill: 3 }
              : no % span === 1
                ? { skill: 0 }
                : no % span === 7
                  ? { skill: 2 }
                  : {};
      steps.push(cmd);
      ({ game, league } = progress(league, game, cmd, 4));
    }
    const diff = game.score[0] - game.score[1];
    if (!best || diff > best.diff) best = { league, steps, rally, score: game.score, diff };
    if (best.diff > 0) break;
  }
  return best;
}
export function path() {
  let league = newLeague();
  const margins = [];
  for (const slip of slips) {
    const { index: i, target: t } = slip;
    const paper = letterAction(league, i, t);
    const round = runPlan(paper, i);
    league = round.league;
    assert.deepEqual(replay(league.results[0]).at(-1).score, round.score);
    margins.push(round.diff);
  }
  console.log('Friendly margins over Blue', margins);
  console.log(hooks(league.sash));
  assert.equal(hooks(league.sash).won.length, 8);
  assert.equal(hooks(league.sash).cups.length, 4);
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) path();
