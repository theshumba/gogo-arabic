// Local heats use the same board, pace, crew and equipment as the player.
// Captains perform recorded actions against that board. There are no
// fabricated result times, entry fees, stakes or random prize rolls.
import { neighbours } from '../town/town.js';
import { startJob, beat, walkStep, blocked } from './service.js';
import { guidance, location, wave, law } from './fieldRules.js';
import { approach } from './headworks.js';
import { stride } from './works.js';

export const circuits = [
  'The Millers’ Shield',
  'Shutters at Noon',
  'Two Wheel Relay',
  'The Windsock Cup',
  'Quarter Hour Trophy',
  'The Binders’ Bowl',
  'Lantern Parade',
  'The Porters’ Plate',
  'The Canal Measure',
  'Four Corners Rally',
];
export const styles = [
  'Checks every reading, rests before long crossings and guards early.',
  'Stays on foot. Sprints on clear stretches and guards at the last moment.',
  'Saves lifts for long trips. Uses the crew for cover and the leader for short cuts.',
];
const first = () => ({ season: 0, round: 0, points: [0, 0, 0, 0], titles: 0, last: null });
export const standing = (d, id) => d.leagues?.[id] ?? first();
export const captains = (id, season) => [
  'You',
  ...styles.map(
    (_, i) => neighbours[(id * 83 + season * 71 + i * 139 + 9) % neighbours.length].name
  ),
];
export const rank = (scores, player = 0) =>
  scores.reduce((n, v) => n + Number(v > scores[player]), 1);
const score = (r) => r.beats + 3 * r.spills;
const matches = ['machine', 'size', 'variant', 'course'];
const nat = (n) => Number.isSafeInteger(n) && n >= 0;
export function heat(id, season, round, lane, base) {
  const machine = id + 10 * ((season * 2 + round * 5 + lane * 3 + id) % 16);
  const course = (id * 21 + season * 11 + round * 29 + lane * 53) % 120;
  return {
    ...base,
    event: null,
    fair: null,
    cupRun: { id, season, round, lane },
    machine,
    course,
    size: [10, 20, 40][round],
    variant: (id + 2 * round + 5 * lane + season) % 8,
  };
}
export function entry(d, id, lane, base) {
  const { season, round } = standing(d, id);
  return heat(id, season, round, lane, base);
}
export function raceValid(d, c) {
  if (!c.cupRun) return true;
  const { id, season, round, lane } = c.cupRun;
  if (
    c.event ||
    !nat(id) ||
    !circuits[id] ||
    !nat(season) ||
    season > 1e8 ||
    !nat(round) ||
    round > 2 ||
    ![0, 1].includes(lane)
  )
    return false;
  const fresh = heat(id, season, round, lane, c);
  const next = d && standing(d, id);
  return (
    (!next || (next.round === round && next.season === season)) &&
    matches.every((k) => fresh[k] === c[k])
  );
}
const vector = (v, cap) => Array.isArray(v) && v.length === 4 && v.every((n) => nat(n) && n <= cap);
export function readLeagues(raw) {
  const leagues = {};
  for (let id = 0; id < circuits.length; id++) {
    const s = raw?.[id];
    if (
      !s ||
      !nat(s.season) ||
      s.season > 1e8 ||
      !nat(s.round) ||
      s.round >= 3 ||
      !nat(s.titles) ||
      s.titles > s.season ||
      !vector(s.points, s.round * 6)
    )
      continue;
    const { season, round, titles, points, last } = s;
    leagues[id] = { season, round, titles, points, last: null };
    if (
      last &&
      last.season === (round ? season : season - 1) &&
      last.round === (round ? round - 1 : 2) &&
      vector(last.tally, 18) &&
      vector(last.scores, Number.MAX_SAFE_INTEGER) &&
      vector(last.points, 6)
    )
      leagues[id].last = {
        season: last.season,
        round: last.round,
        tally: last.tally,
        scores: last.scores,
        points: last.points,
      };
  }
  return leagues;
}
function choice(r, i) {
  const guide = guidance(r);
  const dest = location(r).pos;
  const walking = guide.action === 'walk';
  const step = walking ? walkStep(r, dest) : guide.action;
  const danger = wave(r);
  if (i === 0) {
    if (!danger.blocked && danger.remaining === 2 && !r.guard && r.stamina >= 3) return 'guard';
    if (walking && r.turn % 7 === 0 && danger.remaining > 2) return 'rest';
    if (r.turn === 0 && r.pos === dest) return 'rest';
  }
  if (i === 1 && walking && r.stamina >= 4 && r.dir === step && !(law(r) === 1 && r.parts)) {
    const p = approach(r.config, r.phase, r.pos, dest),
      v = stride[step];
    if (p.length >= 2 && p[1] === r.pos + 2 * v) {
      const fast = beat(r, 'dash');
      if (approach(r.config, r.phase, fast.pos, dest).length < p.length - 1) return 'dash';
    }
  }
  if (i === 2) {
    if (walking && approach(r.config, r.phase, r.pos, dest).length >= 5) {
      if (r.config.leader === 2 && !blocked(r, 'lead')) return 'lead';
      if (!blocked(r, 'crew2')) return 'crew2';
    }
    if (
      step === 'guard' &&
      danger.remaining === 1 &&
      !danger.blocked &&
      !blocked(r, 'crew3') &&
      walking === false &&
      r.pos !== dest
    )
      return 'crew3';
    if (r.config.leader === 0 && (step === 'tap' || step === 'press') && !blocked(r, 'lead'))
      return 'lead';
    if (step === 'rest' && r.stamina <= 2 && !blocked(r, 'crew1') && law(r) !== 2) return 'crew1';
  }
  return step;
}
export function runRival(config, rebuilt, i) {
  for (const strategy of [i, -1]) {
    let r = startJob(config, rebuilt);
    while (!r.done && r.beats < 500) {
      const a = choice(r, strategy);
      const next = beat(r, a);
      if (next === r) break;
      r = next;
    }
    if (r.done === 'Restored')
      return { config, rebuilt, record: r.record, beats: r.beats, score: score(r), rival: i };
  }
  throw new Error('No finishing route for ' + config.machine);
}
export function podium(d, r) {
  if (!r.config.cupRun || !raceValid(d, r.config)) return d;
  const { id, season, round } = r.config.cupRun,
    s = standing(d, id);
  const scores = [score(r), ...styles.map((_, i) => runRival(r.config, r.rebuilt, i).score)];
  const points = scores.map((v) => [6, 4, 2, 1][scores.filter((n) => n < v).length]);
  const tally = s.points.map((v, i) => v + points[i]);
  const last = { season, round, tally, scores, points };
  const next =
    round === 2
      ? { ...first(), season: season + 1, titles: s.titles + Number(rank(tally) === 1), last }
      : { ...s, round: round + 1, points: tally, last };
  return { ...d, leagues: { ...d.leagues, [id]: next } };
}
