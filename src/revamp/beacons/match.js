// Deterministic simulation. An input contains only a lane, a move and a round number.
// In a solo game the other team submits a plan computed from the same pre-turn state.
import { neighbours, lanes } from '../town/town.js';
import { worlds } from '../expedition/routes.js';

export const elements =
  'Thermal Kinetic Sonic Toxic Electric Radiant Gravitic Cryo Botanical Metallic Aquatic Magnetic Pneumatic Optical Seismic Acidic Ceramic Elastic Insulating Solar Wind Pressure Filtration Abrasive'.split(
    ' '
  );
// Fictional competition rules, inspired by physical interactions. Each row lists favourable
// matchups. Reverse interactions are resisted, mirrors and unlisted pairs are neutral.
const edges = [
  [7, 8, 17],
  [16, 7, 13],
  [13, 16, 17],
  [8, 9, 10],
  [10, 9, 11],
  [7, 8, 3],
  [12, 20, 1],
  [10, 8, 17],
  [14, 6, 20],
  [1, 16, 18],
  [0, 15, 23],
  [9, 1, 4],
  [3, 21, 8],
  [5, 19, 4],
  [16, 9, 18],
  [9, 8, 1],
  [0, 4, 15],
  [1, 14, 21],
  [4, 0, 2],
  [7, 18, 0],
  [3, 5, 12],
  [9, 10, 16],
  [3, 15, 23],
  [13, 9, 18],
];
export function scale(a, b) {
  if (edges[a].includes(b) === edges[b].includes(a)) return 1;
  return edges[a].includes(b) ? 1.5 : 0.75;
}
export const chart = [
  ['Lead / surface', ...elements],
  ...elements.map((e, i) => [e, ...elements.map((_, j) => scale(i, j))]),
];
export const roles = ['Courier', 'Keeper', 'Lookout', 'Mechanic', 'Captain'];
export const passives = [
  'Extra pace on quick steps',
  'Restores one more stamina on guard',
  'Double points at the supply flag',
  'Extra pace on a surge',
  'Home team starts two paces ahead',
];
export const runners = neighbours.slice(0, 200).map((n, i) => ({
  ...n,
  role: i % 5,
  element: (i * 7 + Math.floor(i / 24)) % 24,
  capacity: 6 + (i % 4),
  story: n.job + ' of ' + lanes[n.lane] + ' Lane. ' + n.line,
}));
export const courses = worlds.slice(0, 100).map((w, i) => ({
  name: w.name,
  seed: w.seed,
  terrain: [(i * 7) % 24, (i * 13 + 2) % 24, (i * 11 + 1) % 24],
  length: 21 + (i % 5) * 2,
  wind: 2 + (i % 4),
  weather: w.weather[0],
  id: i,
}));
export const engines = Array.from({ length: 150 }, (_, i) => ({
  id: i,
  name: worlds[i + 100].name + ' relay',
  pulse: 2 + (i % 5),
  shift: Math.floor(i / 5) % 3,
  force: 1 + (Math.floor(i / 15) % 2),
  cycle: Math.floor(i / 30) + 1,
}));
export const modes = ['Turns', 'Clock', 'Automatic'];
export const names = ['Step', 'Surge', 'Guard', 'Relay'];
export const cost = [0, 3, 0, 4];
export const fresh = () => ({
  runner: 0,
  course: 0,
  engine: 0,
  size: 3,
  mode: 0,
  lane: 1,
  results: {},
  wins: 0,
  credits: 0,
  boost: 0,
  game: null,
});
const blank = (stamina) => ({ track: [0, 0, 0], stamina, combo: 0, flags: 0 });
export function start(s) {
  const cap = runners[s.runner];
  const team = blank(cap.capacity);
  if (cap.role === 4) team.track[s.lane] = 2;
  if (s.boost === 1) team.stamina += 2;
  return {
    ...s,
    game: {
      round: 0,
      teams: [team, blank(7)],
      winner: null,
      report: 'Light two of the three towers first.',
      phase: 0,
    },
  };
}
export const rank = (s) =>
  ['Apprentice', 'Messenger', 'Trail leader', 'Warden', 'Beacon keeper'][
    Math.min(4, Math.floor(Object.keys(s.results).length / 4))
  ];
export const danger = (s) => (s.game.round + engines[s.engine].shift) % 3;
export const supply = (s) => (s.game.round * 2 + courses[s.course].wind) % 3;
export const surface = (s, i) =>
  (courses[s.course].terrain[i] + s.game.phase * engines[s.engine].cycle) % 24;
export const warning = (s) => (s.game.round + 1) % engines[s.engine].pulse === 0;
export const plan = (s, side) => {
  const t = s.game.teams[side],
    c = courses[s.course];
  const valid = [0, 1, 2].filter((i) => t.track[i] < c.length);
  const score = (i) =>
    t.track[i] + (i === supply(s) ? 2 : 0) - (warning(s) && i === danger(s) ? 3 : 0);
  const lane = valid.sort((i, j) => score(j) - score(i))[0];
  return {
    round: s.game.round,
    lane,
    move: t.stamina >= 3 ? 1 : warning(s) && lane === danger(s) ? 2 : 0,
  };
};
function play(s, side, input) {
  const { lane, move } = input,
    c = courses[s.course],
    e = engines[s.engine];
  const captain = runners[side ? (s.engine * 7 + 13) % 200 : s.runner],
    before = s.game.teams[side];
  const t = { ...before, track: [...before.track] };
  const flag = lane === supply(s);
  const block = warning(s) && danger(s) === lane;
  const boost = !side ? s.boost : 0;
  const chain = move === 1 ? Math.min(3, before.combo + 1) : move === 2 ? 0 : before.combo;
  let pace = [
    3 + (captain.role === 0 ? 1 : 0),
    7 + chain + (captain.role === 3 ? 1 : 0),
    block ? 6 : 1,
    4,
  ][move];
  if (block && move !== 2) pace = Math.max(0, pace - e.force - 1 - s.game.phase);
  if (flag) {
    pace += captain.role === 2 ? 2 : 1;
    t.flags++;
  }
  const advance = Math.round(pace * scale(captain.element, surface(s, lane)));
  t.track[lane] += advance;
  if (move === 3) for (let k = 0; k < 3; k++) if (k !== lane) t.track[k] += 3;
  if (boost === 2 && block && move === 2) t.track[lane] += 2;
  t.stamina = Math.min(
    captain.capacity + (boost === 1 ? 2 : 0),
    before.stamina - cost[move] + [1, 0, 3 + (captain.role === 1 ? 1 : 0), 0][move]
  );
  t.combo = chain;
  // Remaining runners distribute themselves along open lanes. A large team faces an equally large crew.
  const helpers = s.size - 1;
  for (let j = 0; j < helpers; j++) {
    const i = (s.game.round + j + side) % 3;
    if (t.track[i] < c.length && (j < 4 || (j + s.game.round) % 6 === 0)) t.track[i]++;
  }
  t.track = t.track.map((n) => Math.min(c.length, n));
  return t;
}
export function resolve(s, a, b) {
  const g = s.game;
  if (!g || g.winner !== null) return s;
  for (const [i, x] of [a, b].entries())
    if (
      !x ||
      x.round !== g.round ||
      ![0, 1, 2].includes(x.lane) ||
      ![0, 1, 2, 3].includes(x.move) ||
      cost[x.move] > g.teams[i].stamina ||
      g.teams[i].track[x.lane] >= courses[s.course].length
    )
      return s;
  const teams = [play(s, 0, a), play(s, 1, b)];
  const len = courses[s.course].length;
  const scores = teams.map((t) => t.track.filter((v) => v >= len).length);
  const round = g.round + 1;
  const phase = Math.min(2, Math.floor((Math.max(...teams.flatMap((t) => t.track)) * 3) / len));
  let winner = null;
  if (Math.max(...scores) >= 2 || round >= 18) {
    const [l, r] = teams.map(
      (t, i) => scores[i] * 1000 + t.track.reduce((x, y) => x + y) * 10 + t.flags
    );
    winner = l === r ? 2 : l > r ? 0 : 1;
  }
  const report =
    names[a.move] +
    ' on ' +
    ['north', 'middle', 'south'][a.lane] +
    '. Rival chose ' +
    names[b.move].toLowerCase() +
    ' on ' +
    ['north', 'middle', 'south'][b.lane] +
    '.';
  let next = {
    ...s,
    game: { round, phase, winner, report, teams },
    lane: teams[0].track[a.lane] === len ? teams[0].track.findIndex((v) => v < len) : a.lane,
  };
  if (next.lane < 0) next.lane = 0;
  if (winner === 0) {
    const key = [s.course, s.engine, s.size].join('-');
    next = {
      ...next,
      wins: s.wins + 1,
      credits: s.credits + 3 + teams[0].flags,
      results: { ...s.results, [key]: Math.min(s.results[key] ?? 99, round) },
    };
  }
  return next;
}
export function advance(s, move) {
  if (!s.game || s.game.winner !== null) return s;
  return resolve(
    s,
    move === undefined ? plan(s, 0) : { round: s.game.round, lane: s.lane, move },
    plan(s, 1)
  );
}
