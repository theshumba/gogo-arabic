import { staff } from '../shifts.js';
import { neighbours } from '../../town/town.js';
// The shorefolk wait ON the high dry squares. Row alongside, never onto
// one. Each lock genuinely divides a basin. Before the second bell the
// flood runs the other way through the same town.
export const channels = [
  [
    'Copper stairs',
    '..A..#..#..B',
    '.##v.#..#...',
    '.....G>...#.',
    '..#..#..#...',
    '.S#>.#<.#..E',
    '.....#......',
  ],
  [
    'Doorstep quay',
    'A...#...#..B',
    '..#.#.#.#...',
    'S.#v#.#...#.',
    '..#...#..v#.',
    '###G########',
    '....>......E',
  ],
  [
    'Slate tunnel',
    '...B.#.....E',
    '.###.#.###..',
    '...v.G>..#..',
    '.#...#.#....',
    '.#.#.#.#.##.',
    'S..#A#....<.',
  ],
  [
    'The post islands',
    'S..>...#...A',
    '.##..#.#.##.',
    '.B#..#vG....',
    '..#.##.#.##.',
    '..#....#....',
    '....#..#..E.',
  ],
  [
    'Lantern reach',
    '..B....#....',
    '##v###.#.A#.',
    'S...#..G..#.',
    '.##.#..#>.#.',
    '....#..#....',
    '.#....<#.E..',
  ],
  [
    'The sailcloth cut',
    'A...#...>.E.',
    '..#.#.#.###.',
    '..#>#.#..B..',
    'S.#.G.#.##..',
    '..#.#.#...#.',
    '....#.<.#...',
  ],
  [
    'Library pools',
    'S..#B.#....E',
    '.v.#..#.##..',
    '.#....#.A#..',
    '...##.G>....',
    '##..#.#.##..',
    '...<..#.....',
  ],
  [
    'The double crane',
    '.A..#.....#E',
    '.#..#..##.#.',
    '.#.v#..B..#.',
    '.#.>G.#.#...',
    '.#..#.#.##..',
    'S...#...<...',
  ],
  [
    'Orchard canal',
    'S#....#....B',
    '.#.##.#.#.#.',
    '.#...vG.#...',
    '..>#..#.##..',
    '##.#A.#...#.',
    '...#..#.E...',
  ],
  [
    'Under the tracks',
    'S....#..>..E',
    '##.#.#.#.##.',
    '...#.#.#...A',
    '.#.#.G.#.#..',
    '.#^#.#.#.##.',
    'B..#.#..<...',
  ],
];
export const currents = { '<': 'left', '>': 'right', '^': 'up', v: 'down' };
export const delta = { up: -12, right: 1, down: 12, left: -1 };
export const point = (q) => [24 + 32 * (q % 12), 32 + 32 * Math.floor(q / 12)];
export function waterway(config, phase) {
  const [name, ...rows] = channels[config.machine % 10];
  const cells = phase
    ? rows
        .map((row) =>
          [...row]
            .reverse()
            .map((c) => ({ '<': '>', '>': '<', v: '^', '^': 'v' })[c] || c)
            .join('')
        )
        .join('')
    : rows.join('');
  const loc = (c) => cells.indexOf(c);
  return {
    name,
    cells,
    launch: loc('S'),
    sluice: loc('G'),
    end: loc('E'),
    pick: [loc('A'), loc('B')],
  };
}
export function adjacent(q, d) {
  const v = q + delta[d];
  if (v < 0 || v >= 72 || (d === 'right' && v % 12 === 0) || (d === 'left' && v % 12 === 11))
    return -1;
  return v;
}
export const along = (p, q) => Object.keys(delta).some((d) => adjacent(p, d) === q);
export const clear = (c, q, open) =>
  q >= 0 && q < 72 && !'#AB'.includes(c.cells[q]) && (open || c.cells[q] !== 'G');
export function course(c, q, goal, open = true) {
  const wait = [q],
    seen = new Map([[q, []]]);
  for (const p of wait) {
    const route = seen.get(p);
    if (c.pick.includes(goal) ? along(p, goal) : p === goal) return route;
    for (const d of Object.keys(delta)) {
      const t = adjacent(p, d);
      if (clear(c, t, open) && !seen.has(t)) {
        seen.set(t, [...route, d]);
        wait.push(t);
      }
    }
  }
  return null;
}
export const rescueTitles = [
  ['The jar maker', 'The flour porter'],
  ['The locksmith', 'The shopkeeper'],
  ['The stone cutter', 'The surveyor'],
  ['The postwoman', 'The river pilot'],
  ['The clock keeper', 'The ticket clerk'],
  ['The rope maker', 'The seamstress'],
  ['The librarian', 'The bookbinder'],
  ['The dock porter', 'The crane driver'],
  ['The dyer', 'The cloth seller'],
  ['The stationmaster', 'The railway clerk'],
];
export const landingWord = [
  'jarra',
  'miftah',
  'sakhra',
  'risala',
  'waqt',
  'habl',
  'kitab',
  'sunduq',
  'qumash',
  'daftar',
];

// Anyone waiting ashore must be distinct from the working crew.
export function passenger(r, i) {
  const busy = new Set(staff(r.config).map((w) => w.person));
  const start = 2 * ((r.config.course * 17 + r.config.machine * 13 + r.phase * 19 + 53 * i) % 250);
  const gender =
    (r.config.machine % 10 === 3 && i === 0) || (r.config.machine % 10 === 5 && i === 1) ? 0 : i;
  for (let j = 0; j < 250; j++) {
    const id = (start + 2 * j + gender) % 500;
    if (!busy.has(id)) return neighbours[id];
  }
}
