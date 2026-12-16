// Ten invitations, each with one fixture on every home ground. Any fixture
// can be played directly. A club remembers the human side across invitations.
import { athletes, sideCount } from '../athletes.js';
import { courses } from '../match.js';
import { ground, hasGround } from './maps.js';
import { standardise } from '../circuit/rules.js';

export const cups = [
  'Dawn relay',
  'Orchard shield',
  'Weavers’ meet',
  'Waterwheel cup',
  'Reed pennant',
  'Harbour series',
  'Coppersmiths’ plate',
  'Blue tile trophy',
  'Pass challenge',
  'Winter final',
];
// The coach's opening is public. A club can change shape during the game,
// or respond to the player's previous match in its district.
export const clubs = [
  [
    'Pear Pickers',
    0,
    'Teams here used to mark the three lanes with baskets of windfalls. At harvest the players still bring a basket for the visiting side.',
    'They cover all three lanes. Start with two runners on one ring.',
  ],
  [
    'Orange Sellers',
    4,
    'The stall holders take turns running between the arches. The last stall keeps a pitcher of cool water for the second half.',
    'They take supplies early. Race past the markets while their wings are open.',
  ],
  [
    'Trellis Club',
    1,
    'The middle lane used to be the only clear route between rows of vines. Their captains still lead a pair down the centre.',
    'Expect a pair at Crossing. Look for the quieter outside ring.',
  ],
  [
    'Mill Runners',
    2,
    'Young couriers learned these turns by counting the paddles of the mill wheel. They still change lanes together at the whistle.',
    'The group follows the moving light. Set up for its next stop.',
  ],
  [
    'Reed Weavers',
    3,
    'The reed cutters used to carry bundles home in pairs. Their relay captains have been passing on the same two-runner routine for years.',
    'Two runners chase the field event. A lone runner may have a tower to themselves.',
  ],
  [
    'White Sails',
    5,
    'When the boats arrive, apprentices can spot a free berth before the quay fills up. The club looks for empty lanes in exactly the same way.',
    'Leave a tempting opening. Send a runner back when their pair turns.',
  ],
  [
    'Copper Works',
    1,
    'The copper workers gave the court its ridged strips. Visitors often miss a step here. Their lead pair knows the quick way through.',
    'Their pair favours the middle. Save a sprint for the ridges on the way in.',
  ],
  [
    'Tile Setters',
    0,
    'The old archway has one blue tile for every runner who has captained the side. The youngest players rehearse a new pattern every week.',
    'Cover the wings. Reinforce the ring where your captain has the stronger surface.',
  ],
  [
    'Cedar Pass',
    3,
    'During the school break the relay doubles as a collection run. The runners carry letters up to families on the pass.',
    'Expect a field relay. If you miss the first mark, occupy its finishing lane.',
  ],
  [
    'Frost Windows',
    2,
    'The high windows face the afternoon sun. During winter practice the children mark the changing lane with a patch of daylight.',
    'Time a change of lane just before the next whistle.',
  ],
];
export const trials = [
  [
    'Fruit run',
    'Collect two supplies and help light a ring.',
    (p) => p.stops >= 2 && p.captures > 0,
    (p) => [Math.min(2, p.stops) + '/2 stops', Math.min(1, p.captures) + '/1 lights'],
  ],
  [
    'Clear line',
    'Visit two rings with at most one lost beat on ridges.',
    (p) => rings(p) >= 2 && p.sunk <= 1,
    (p) => [rings(p) + '/2 rings', p.sunk + ' beats lost'],
  ],
  [
    'High wire',
    'Help light a ring in two different lanes.',
    (p) => count(p.litSites) >= 2,
    (p) => [count(p.litSites) + '/2 lanes lit'],
  ],
  [
    'Paddle turn',
    'Use three sprint mats and spend 30 beats inside rings.',
    (p) => p.pads >= 3 && p.time >= 30,
    (p) => [p.pads + '/3 mats', p.time + '/30 beats'],
  ],
  [
    'Two hands',
    'Finish a field event or share a skill three times.',
    (p) => p.events > 0 || p.assists >= 3,
    (p) => [p.events + '/1 events', p.assists + '/3 helps'],
  ],
  [
    'Quay call',
    'Collect three signal boosts by reading or running.',
    (p) => p.signals >= 3,
    (p) => [p.signals + '/3 signals'],
  ],
  [
    'Quick press',
    'Use all four skills and enter a ring.',
    (p) => p.skillSet === 15 && p.time > 0,
    (p) => [count(p.skillSet) + '/4 skills', p.time + ' beats in rings'],
  ],
  [
    'Blue line',
    'Complete a route call and stand in two different rings.',
    (p) => p.deliveries > 0 && rings(p) >= 2,
    (p) => [p.deliveries + '/1 routes', rings(p) + '/2 rings'],
  ],
  [
    'Post road',
    'Finish an event or complete two route calls.',
    (p) => p.events > 0 || p.deliveries >= 2,
    (p) => [p.events + '/1 events', p.deliveries + '/2 routes'],
  ],
  [
    'Long light',
    'Spend 60 beats across all three rings.',
    (p) => p.time >= 60 && rings(p) === 3,
    (p) => [p.time + '/60 beats', rings(p) + '/3 rings'],
  ],
];
const count = (n) => n.toString(2).split('1').length - 1;
const rings = (p) => count(p.lanesSeen);
export const roundAt = (cup, leg) => 10 * ((cup + 3 * leg) % 10) + leg;
export const tourAt = (course) => (Math.floor(course / 10) - 3 * (course % 10) + 30) % 10;
export const slate = (cup) => Array.from({ length: 10 }, (_, i) => roundAt(cup, i));
export const awayGame = (config) => hasGround(config) && config.away === 1;
const natural = (n) => Number.isSafeInteger(n) && n >= 0;
export function cleanPassport(raw) {
  const passport = {};
  for (const { id } of courses) {
    const row = raw?.[id];
    if (
      !row ||
      !natural(row.games) ||
      !row.games ||
      !natural(row.points) ||
      ![0, 1, 3].includes(row.points) ||
      ![row.wins, row.draws, row.gold, row.blue, row.pace].every(natural) ||
      row.wins + row.draws > row.games ||
      row.pace > 4 ||
      typeof row.stamp !== 'boolean' ||
      !Number.isInteger(row.lead) ||
      !athletes[row.lead] ||
      !Number.isInteger(row.last) ||
      row.last < 1 ||
      row.last > 1e7
    )
      continue;
    const { games, wins, draws, points, gold, blue, pace, stamp, lead, last } = row;
    passport[id] = { games, wins, draws, points, gold, blue, pace, stamp, lead, last };
  }
  return passport;
}
export function nextStop(book, after = -1) {
  const start = after < 0 ? 0 : tourAt(after) * 10 + (after % 10) + 1;
  for (let i = 0; i < 100; i++) {
    const seq = (start + i) % 100,
      id = roundAt(Math.floor(seq / 10), seq % 10);
    if (!book?.[id]) return id;
  }
  const left = courses.map((c) => c.id).find((k) => !book[k].stamp || book[k].points < 3);
  return left ?? 0;
}
export function totals(book, cup) {
  const list = slate(cup)
    .map((id) => book?.[id])
    .filter(Boolean);
  const points = list.reduce((n, m) => n + m.points, 0),
    stamps = list.filter((row) => row.stamp).length;
  return { games: list.length, points, stamps, won: list.length === 10 && points >= 18 };
}
export function recent(book, course) {
  const club = ground(course).garden;
  return Object.entries(book ?? {})
    .filter(([id]) => Math.floor(Number(id) / 10) === club)
    .sort((a, b) => b[1].last - a[1].last)[0];
}
const memory = [
  ['your north lane', 'They will send two runners north at the start.', 0],
  ['your time at Crossing', 'They will reinforce Crossing from the opening whistle.', 1],
  ['your south lane', 'They will send two runners south at the start.', 2],
  ['your field relay', 'They will race for the first field mark.', 3],
  ['your fast switches', 'They will cover the highlighted lane first.', 4],
];
export function reply(book, course) {
  const seen = recent(book, course);
  if (!seen) return null;
  const [id, row] = seen,
    [habit, note, shape] = memory[row.pace];
  return { id: Number(id), row, habit, note, shape };
}
export function fixture(league, course) {
  const { draft: d, passport } = league;
  if (!Number.isInteger(course) || !courses[course]) return null;
  const m = ground(course),
    cup = tourAt(course),
    club = clubs[m.garden];
  const memory = reply(passport, course),
    n = sideCount(d.format);
  const format = d.format === 'open' ? 'small' : d.format;
  const size = sideCount(format);
  const roster = d.picks.slice(0, n);
  const taken = new Set([...d.bans, ...roster]);
  const seed = course * 197 + cup * 31 + 11;
  for (let k = n; k < size; k++) {
    let id = (seed + 43 * k) % 200;
    while (taken.has(id)) id = (id + 1) % 200;
    roster.push(id);
    taken.add(id);
  }
  // Each club has a fixed local pool of twenty. A banned or visiting athlete
  // sits out the home selection. Pick one of each role before repeating.
  const pool = Array.from(
    { length: 20 },
    (_, j) => 20 * m.garden + ((3 * cup + 7 * m.garden + j * 11) % 20)
  ).filter((id) => !taken.has(id));
  const opposition = [];
  while (opposition.length < size) {
    const best = pool.findIndex(
      (id) => !opposition.some((other) => athletes[id].role === athletes[other].role)
    );
    opposition.push(pool.splice(Math.max(0, best), 1)[0]);
  }
  const response = memory?.shape ?? -1;
  const rival =
    response === 3 ? 3 : response === 4 ? 2 : response === 1 ? 1 : response >= 0 ? 0 : club[1];
  return standardise({
    ...d,
    grounds: 1,
    away: 1,
    ranked: false,
    watching: false,
    rules: {},
    slate: undefined,
    signed: false,
    seed,
    format,
    course,
    route: course,
    season: cup % 4,
    leader: roster[0],
    picks: [...roster, ...opposition],
    opponent: club[0],
    rival,
    response,
  });
}
export function recordAway(league, g) {
  if (!awayGame(g.config) || !g.result || g.config.watching) return league;
  const p = g.people[0],
    course = g.config.course,
    book = league.passport ?? {},
    old = book[course];
  const [gold, blue] = g.score,
    win = gold > blue,
    tie = gold === blue;
  const pace = p.events >= 2 ? 3 : rings(p) === 3 ? 4 : p.ringTime.indexOf(Math.max(...p.ringTime));
  const saved = {
    games: (old?.games ?? 0) + 1,
    wins: (old?.wins ?? 0) + Number(win),
    draws: (old?.draws ?? 0) + Number(tie),
    points: Math.max(old?.points ?? 0, win ? 3 : tie ? 1 : 0),
    stamp: !!old?.stamp || trials[ground(course).garden][2](p),
    gold,
    blue,
    pace,
    lead: g.config.picks[sideCount(g.config.format)],
    last: Math.min(1e7, Math.max(0, ...Object.values(book).map((row) => row.last)) + 1),
  };
  return { ...league, passport: { ...book, [course]: saved } };
}
