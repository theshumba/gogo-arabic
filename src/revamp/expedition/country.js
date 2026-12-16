import { chart, mix, worlds } from './routes.js';
import { projects } from './habitats.js';
import { directions } from './walk.js';

// The booklet and the walk have different scales. Landmark indices, marks and
// survey costs belong to the site, independent of which view was used.
export const WIDTH = 38;
export const HEIGHT = 24;
export const col = (x, y) => x + WIDTH * y;
export const same = (p, q) => p?.x === q?.x && p?.y === q?.y;
export const crossings = [
  ['horse', 'Orchard bridleway', 'Saddle up', 'The old cart road is firm under the hooves.'],
  [
    'ferry',
    'Rain ferry',
    'Board the ferry',
    'Leaves cluster against the upstream side of the hull.',
  ],
  [
    'horse',
    'Salt road',
    'Ride across',
    'The white rim of the old salt pan disappears under the sand.',
  ],
  ['cable', 'Glacier cable', 'Take the cabin', 'A blue seam in the ice passes under the cabin.'],
  ['ferry', 'Pearl crossing', 'Board the ferry', 'The first wake curls back towards the landing.'],
  ['cable', 'Kiln lift', 'Take the cabin', 'Old quarry carts lie half buried below.'],
  ['horse', 'Drovers’ way', 'Saddle up', 'Grain heads brush against the stirrups.'],
  ['rail', 'Lantern line', 'Board the train', 'A long echo comes out of the tunnel.'],
  ['glider', 'High slipway', 'Launch glider', 'The cloud layer breaks into little islands.'],
  ['rail', 'Evening tram', 'Ride the tram', 'Market lanterns form a line below the viaduct.'],
  ['rail', 'Dock railway', 'Board the train', 'The wheels slow over the old riveted span.'],
  ['shuttle', 'Ring shuttle', 'Take the shuttle', 'The next observation deck comes into view.'],
];

const key = (p) => col(p.x, p.y);
// Four-way routing on the exact same occupied cells used for depth sorting.
// Return null for a blocked destination, [] for standing at the destination.
export function pathTo(board, from, to) {
  if (!board.clear(to.x, to.y)) return null;
  const prev = new Map([[key(from), null]]),
    q = [from];
  for (let i = 0; i < q.length; i++) {
    const p = q[i];
    if (same(p, to)) {
      const result = [];
      for (let v = p; v && !same(v, from); v = prev.get(key(v))) result.push({ x: v.x, y: v.y });
      return result.reverse();
    }
    for (const d of directions) {
      const x = p.x + d.dx,
        y = p.y + d.dy,
        n = col(x, y);
      if (prev.has(n) || !board.clear(x, y)) continue;
      prev.set(n, p);
      q.push({ x, y });
    }
  }
  return null;
}

export function country(site) {
  const world = worlds[site.world],
    c = world.c;
  const seed = site.seed;
  const rand = (i, n) => mix(seed + Math.imul(617, i)) % n;
  const reflect = site.world !== 0 && !!rand(80, 2);
  const xAt = (x) => (reflect ? WIDTH - 1 - x : x);
  const bridge = rand(76, 2) ? 21 : 2;
  const seam = Array.from({ length: HEIGHT }, (_, y) => {
    const offset = Math.abs(y - 12) < 3 ? 0 : Math.round(Math.sin(y * 0.6 + rand(25, 10)) * 1.4);
    return [17 + offset, 20 + offset];
  });
  const blocks = new Set(),
    road = new Set(),
    water = new Set(),
    art = [],
    pins = [];
  const clear = (x, y) =>
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x > 0 &&
    x < WIDTH - 1 &&
    y > 0 &&
    y < HEIGHT - 1 &&
    !blocks.has(col(x, y));
  const board = {
    site,
    world,
    reflect,
    seed,
    clear,
    blocks,
    road,
    water,
    bridge,
    seam,
    art,
    pins,
    vehicle: crossings[c],
  };
  for (let y = 0; y < HEIGHT; y++) {
    const [start, end] = seam[y];
    for (let x = start; x <= end; x++) {
      water.add(col(x, y));
      if (y !== bridge) blocks.add(col(x, y));
      else road.add(col(x, y));
    }
  }
  function object(type, x, y, wide, depth, tag) {
    art.push({ type, x, y, tag });
    for (let dx = -Math.floor(wide / 2); dx <= Math.floor(wide / 2); dx++) {
      for (let dy = 0; dy < depth; dy++) blocks.add(col(x + dx, y - dy));
    }
  }
  function stop(id, name, x, y, type, width = 3, depth = 2) {
    const p = { x: xAt(x), y, id, name };
    if (type) object(type, p.x, p.y - 1, width, depth, id);
    pins.push(p);
    return p;
  }
  const markers = chart(site);
  const flipNear = site.world !== 0 && rand(14, 2);
  const flipFar = rand(15, 2);
  const houseX = 5 + rand(2, 3),
    archX = 11 + rand(4, 3),
    towerX = 25 + rand(6, 2),
    vaultX = 32 + rand(10, 2);
  stop(0, markers[0].kind, flipNear ? archX : houseX, 7 + rand(3, 2), 'house');
  stop(1, markers[1].kind, flipNear ? houseX : archX, 6 + rand(5, 2), 'arch');
  stop(2, markers[2].kind, flipFar ? vaultX : towerX, 7 + rand(7, 2), 'tower');
  stop(3, markers[3].kind, 25 + rand(8, 2), 17 + rand(9, 2), 'pool');
  stop(4, markers[4].kind, flipFar ? towerX : vaultX, 7 + rand(11, 2), 'vault');
  board.inn = stop('inn', 'Field station', 10 + rand(13, 2), 14, 'stall');
  board.west = stop('west', 'West landing', reflect ? 22 : 15, 12, null);
  board.east = stop('east', 'East landing', reflect ? 15 : 22, 12, null);
  board.source = stop(
    'source',
    'Observation plot',
    4 + rand(27, 3),
    17 + rand(28, 2),
    'gauge',
    1,
    1
  );
  board.haven = stop('haven', projects[c].name, 29 + rand(52, 3), 13, 'haven', 3, 2);
  board.record = stop('record', 'Survey desk', 31 + rand(29, 3), 17 + rand(30, 2), 'desk', 3, 1);
  // The path and entrance are clear. Props and canopies are kept off the
  // marked squares. A ferry, bridleway or viaduct is a distinct vehicle lane.
  for (let x = 15; x <= 22; x++) if (x !== 15 && x !== 22) blocks.add(col(x, 12));
  for (const p of [board.west, board.east]) {
    object('signal', p.x, 11, 1, 1, p.id);
  }
  const connect = (from, to) => {
    const route = pathTo(board, from, to);
    if (!route) throw Error('Broken survey route ' + site.id);
    for (const p of [from, ...route]) road.add(key(p));
  };
  const [house, arch, tower, pool, vault] = pins;
  const left = reflect ? board.east : board.west,
    right = reflect ? board.west : board.east;
  for (const [a, b] of [
    [house, arch],
    [board.inn, house],
    [arch, left],
    [board.inn, left],
    [board.source, board.inn],
    [board.source, house],
    [left, right],
    [right, tower],
    [tower, vault],
    [pool, right],
    [vault, board.record],
    [board.haven, board.record],
    [board.haven, right],
    [board.record, pool],
  ])
    connect(a, b);
  // A hidden survey marker is offset from the desk by a genuine compass
  // bearing. The loose grass trail is walkable but never inked as a road.
  const sx = board.record.x,
    sy = board.record.y;
  const candidates = [
    { x: sx, y: sy + 3 },
    { x: xAt(35), y: sy + 2 },
    { x: xAt(29), y: sy + 2 },
    { x: xAt(35), y: sy + 3 },
  ];
  board.cache = { ...candidates[rand(44, 4)], id: 'cache', name: 'Hidden box' };
  const reserve = new Set([key(board.cache)]);
  for (let y = sy + 1; y <= board.cache.y; y++) reserve.add(col(sx, y));
  for (let x = Math.min(sx, board.cache.x); x <= Math.max(sx, board.cache.x); x++)
    reserve.add(col(x, board.cache.y));
  // Low ground patches, boulder bands and groves are generated per site.
  // Smaller props cannot seal a doorway or sever a path.
  const ecologyRand = rand(45, 100);
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const n = col(x, y);
      if (blocks.has(n) || road.has(n) || reserve.has(n) || water.has(n)) continue;
      if (y >= 10 && y <= 13 && x >= 14 && x <= 23) continue;
      if (pins.some((p) => Math.abs(x - p.x) <= 2 && y >= p.y - 2 && y <= p.y + 1)) continue;
      const edge = x <= 1 || x >= WIDTH - 2 || y === 0 || y >= HEIGHT - 1;
      const gust = mix(seed + col(x >> 2, y >> 2));
      if (!edge && rand(1000 + n, 100) > 13 + (gust % 42)) continue;
      const tall =
        (edge || rand(n + 150, 100) < 50) &&
        !road.has(n - WIDTH) &&
        !road.has(n - 2 * WIDTH) &&
        !reserve.has(n - WIDTH) &&
        !art.some((p) => p.x === x && p.y === y - 1);
      const type = tall ? 'crown' : rand(n + ecologyRand, 3) ? 'rock' : 'shrub';
      object(type, x, y, 1, 1);
    }
  }
  art.sort((a, b) => a.y - b.y || a.x - b.x);
  return board;
}
export const pinAt = (board, p, uncovered = false) =>
  board.pins.find((pin) => same(pin, p)) ||
  (uncovered && same(board.cache, p) ? board.cache : null);
export function bearings(board) {
  const dx = board.cache.x - board.record.x,
    dy = board.cache.y - board.record.y;
  return [
    [dy > 0 ? 'janub' : 'shamal', Math.abs(dy)],
    [dx > 0 ? 'sharq' : 'gharb', Math.abs(dx)],
  ].filter(([, n]) => n > 0);
}
