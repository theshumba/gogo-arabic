// Each of these halves was drawn on the actual 25 by 15 collision grid.
// The garden sets the approach. The crossing sets the central cuts. Reflect
// in both axes to leave identical routes to each beacon from either start.
import { tile, xy, directions, lanes, plots, distance, siteAt } from '../court.js';
import { gateMap } from '../circuit/rules.js';

const gardens = [
  ['Pear court', '34 44 54 47', '35 36', '45 57'],
  ['Orange walk', '32 33 35 55', '44 54', '34 57'],
  ['Vine steps', '43 44 45 57', '33 35', '53 55'],
  ['Rush bed', '37 47 42 52 54', '34 35', '43 45'],
  ['Reed pools', '34 35 36 53 54', '44 45', '37 55'],
  ['Daybreak pier', '42 43 45 55 57', '52 53', '35 37'],
  ['Copper court', '32 34 35 47 52', '43 44', '53 55'],
  ['Salt stair', '33 34 44 54 55', '45 57', '35 37'],
  ['Pine ravine', '37 43 45 53 57', '33 35', '44 47'],
  ['Frost hall', '32 35 37 47 54', '43 53', '34 55'],
];
// x,y in hexadecimal, measured in squares. The first two coordinates after
// the obstacles are short sprint mats. The last two are deep footing.
const cuts = [
  [
    'The fork',
    '85 95 a5 b5 76',
    '73 96',
    '77 94',
    'Take the middle from the side. The pools split both wings.',
  ],
  [
    'The span',
    '72 73 75 76 95',
    '77 94',
    '84 96',
    'Cross straight through the centre or skirt the ends of the short walls.',
  ],
  [
    'The pockets',
    '64 84 94 95 97',
    '73 96',
    '76 92',
    'Turn just before the centre. The final wall divides the entrances.',
  ],
  [
    'Three bridges',
    '84 85 86 95 a5 b5',
    '73 77',
    '93 97',
    'Clock gates cut the three bridges. Skirt the far edges when they close.',
  ],
  [
    'The slalom',
    '62 72 75 85 96 97',
    '76 94',
    '73 95',
    'The inner row opens above and below the centre, around a long wall.',
  ],
  [
    'The quay',
    '62 76 86 94 a5 b5',
    '77 95',
    '73 84',
    'Run along the centre apron. Reach the wings from outside the long wall.',
  ],
  [
    'The eye',
    '73 76 77 95 a5',
    '84 96',
    '75 93',
    'Use the little diagonal opening at the end of the short wall.',
  ],
  [
    'Long bend',
    '92 93 94 96 97 75',
    '84 95',
    '73 86',
    'The inner fence has two narrow entries. Turn early to get through.',
  ],
  [
    'The narrows',
    '62 64 66 85 95 97',
    '73 96',
    '77 94',
    'Take the open side of the spring, then cut around the centre block.',
  ],
  [
    'Twin islands',
    '72 75 76 94 95 a5 b5',
    '73 77',
    '84 96',
    'Follow a gate through the islands, or turn south at the open lane.',
  ],
];
const reflect = (str) => {
  const all = new Set();
  for (const pair of str.split(' ')) {
    const [x, y] = [...pair].map((k) => parseInt(k, 16));
    for (const a of [x, 24 - x]) for (const b of [y, 14 - y]) all.add(tile(a, b));
  }
  return all;
};
const designs = new Map();
export function ground(id) {
  if (designs.has(id)) return designs.get(id);
  const garden = Math.floor(id / 10),
    cut = id % 10;
  const [title, a, b, c] = gardens[garden],
    [crossing, d, e, f, advice] = cuts[cut];
  const blocked = reflect(a + ' ' + d),
    fast = reflect(b + ' ' + e),
    slow = reflect(c + ' ' + f);
  const cells = new Set();
  for (let x = 1; x < 24; x++)
    for (let y = 2; y <= 12; y++) {
      const p = tile(x, y);
      if (!blocked.has(p) && !lanes.some((l) => l.cell === p)) cells.add(p);
    }
  const links = new Map(
    [...cells].map((p) => [p, directions.map((d) => p + d).filter((t) => cells.has(t))])
  );
  const map = {
    id,
    title,
    crossing,
    advice,
    garden,
    cut,
    blocked,
    fast,
    slow,
    cells,
    links,
    fields: new Map(),
  };
  designs.set(id, map);
  return map;
}
export const hasGround = (config) => config?.grounds === 1 && config.circuit === 2;
export const pitchOf = (g) => (hasGround(g.config) ? ground(g.config.course) : null);
export const laneIndex = (to) => lanes.findIndex((l) => l.cell === to);
export const isPlayable = (m, to) => m.cells.has(to) || laneIndex(to) >= 0;
const cost = (m, cell) => (m.slow.has(cell) ? 4 : m.fast.has(cell) ? 1 : 2);

// Reverse, weighted distance map to the entire ring. Use one field for the
// team, and only redo a search when another runner cuts off the best line.
function field(m, to, gates) {
  const key = to + ':' + gates.join('.');
  if (m.fields.has(key)) return m.fields.get(key);
  const result = new Int16Array(375).fill(4096);
  const lane = laneIndex(to);
  const q = lane >= 0 ? [...plots[lane]] : [to];
  for (const t of q) result[t] = 0;
  for (const at of q) {
    const val = result[at] + cost(m, at);
    if (gates.includes(at)) continue;
    for (const next of m.links.get(at) ?? [])
      if (result[next] > val) {
        result[next] = val;
        q.push(next);
      }
  }
  if (m.fields.size > 96) m.fields.clear();
  m.fields.set(key, result);
  return result;
}
export function travel(g, from, to) {
  const m = pitchOf(g);
  return m
    ? field(
        m,
        to,
        gateMap(g).map((gate) => gate.cell)
      )[from] / 2
    : distance(from, to);
}
export function runTo(m, from, to, occupied, gates, seed) {
  const lane = laneIndex(to);
  if (to == null || from === to || (lane >= 0 && siteAt(from) === lane)) return from;
  const dist = field(m, to, gates);
  if (dist[from] >= 4096) return from;
  const choices = [];
  for (const next of m.links.get(from)) {
    if (!occupied.has(next) && dist[next] + cost(m, next) === dist[from]) choices.push(next);
  }
  if (choices.length) return choices[seed % choices.length];
  if (occupied.has(to)) return from;
  const q = [from],
    first = new Map([[from, from]]);
  for (const at of q)
    for (const next of m.links.get(at)) {
      if (first.has(next) || occupied.has(next)) continue;
      const step = at === from ? next : first.get(at);
      if (next === to || (lane >= 0 && siteAt(next) === lane)) return step;
      q.push(next);
      first.set(next, step);
    }
  return from;
}
export const nameCell = (cell) => {
  const [x, y] = xy(cell);
  return String.fromCharCode(64 + x) + (y - 1);
};
