// One survey beyond the original outpost. Road cells, occupied cells,
// destinations and visible paths come from the same placement plan.
import { siteFor, worlds, mix, weatherAt } from '../routes.js';
import { profiles } from './families.js';

export const W = 60,
  H = 40,
  S = 16;
export const n = (x, y) => x + y * W;
export const xy = (cell) => [cell % W, Math.floor(cell / W)];
export const shift = (cell, x, y) => cell + x + W * y;
export const delta = (a, b) => [(b % W) - (a % W), Math.floor(b / W) - Math.floor(a / W)];
export const gap = (a, b) => {
  const [x, y] = delta(a, b);
  return Math.abs(x) + Math.abs(y);
};
export const moves = [-W, 1, W, -1];
export const directions = ['North', 'East', 'South', 'West'];
export const span = (count, fn) => Array.from({ length: count }, (_, i) => fn(i));
export const chance = (seed, salt, limit) => mix(seed + Math.imul(733, salt)) % limit;

// Clockwise from the northwest. The letters indicate outpost, specimen,
// instruments, cut, ruined window and concealed vault. The roads form a
// tree or circuit. Redundant links are fair-weather short cuts.
const plans = [
  ['OLCVDU', '01 12 23 34 45 50', '14'],
  ['ULCDVO', '01 12 14 34 45', '50 23'],
  ['OCDVUL', '01 12 23 34 50', '14 45'],
  ['LOUVDC', '50 01 14 34 23', '12 45'],
  ['LOCDVU', '12 23 34 45 50', '01 14'],
  ['DCLVOU', '01 50 45 34 23', '12 14'],
  ['ODUVCL', '50 01 14 12 34', '45 23'],
  ['UVODCL', '01 12 23 34 45', '14 50'],
  ['LDOCUV', '14 45 50 12 23', '01 34'],
  ['UCDVOL', '01 12 23 34 14 45 50', ''],
  ['CDUVLO', '01 50 45 34 12', '23 14'],
  ['LODUVC', '34 23 14 50 45', '01 12'],
];
const layoutNames = [
  'Orchard circuit',
  'River branches',
  'Sickle road',
  'High pass',
  'Lagoon walk',
  'Quarry steps',
  'Field borders',
  'Lantern bend',
  'Gust ridge',
  'City grid',
  'Bay road',
  'Shadow walk',
];
const places = {
  O: 'Trail outpost',
  C: 'Working terrace',
  D: 'Survey cut',
  U: 'Ruined arcade',
  V: 'Hidden vault',
};
export const label = (land, tag) => (tag === 'L' ? land.profile.name : places[tag]);
export const surveyPositions = [
  [-5, -1],
  [5, -1],
  [5, 3],
  [-5, 3],
];
export const grid = (centre, k, spacing = 2) =>
  shift(centre, ((k % 3) - 1) * spacing, (Math.floor(k / 3) - 1) * spacing);
export const cacheSquares = (centre) => surveyPositions.map(([x, y]) => shift(centre, x, y));
export const squares = (centre) => span(9, (k) => grid(centre, k));
function masks(c, x, y, r) {
  // Beyond the named rooms, each region cuts its own ridges, shorelines,
  // cultivation strips, fjords or paved blocks before the paths are laid.
  const w = x + 2 * Math.sin(y * 0.31 + r),
    h = y + 3 * Math.cos(x * 0.28 + r);
  const ring = (cx, cy) => Math.hypot((w - cx) * 0.8, h - cy);
  switch (c) {
    case 0:
      return Math.abs(w - 20) < 1.6 || Math.abs(h - 19) < 1.4;
    case 1:
      return Math.abs(w - Math.sin(y * 0.17) * 7 - 20) < 3 || Math.abs(w + h * 0.6 - 49) < 2;
    case 2:
      return Math.abs(w - 37) < 2 || ring(19, 21) < 4;
    case 3:
      return Math.abs(h - 21) < 2.6 || Math.abs(h * 0.78 - w + 22) < 1.8;
    case 4:
      return Math.min(...[9, 30, 51].flatMap((a) => [10, 30].map((b) => ring(a, b)))) > 7;
    case 5:
      return ring(29, 20) < 6 || Math.abs(w + h - 56) < 2;
    case 6:
      return Math.abs(y - 19) < 1.6 || x === 19 || x === 40;
    case 7:
      return Math.abs(h + Math.sin(w * 0.42) * 2 - 20) < 2.7 || Math.abs(w - 41) < 2;
    case 8:
      return Math.abs(w - 40) < 5 || Math.abs(h - 20) < 3 || Math.abs(w - 18) < 4;
    case 9:
      return [17, 18, 41, 42].includes(x) || [19, 20].includes(y);
    case 10:
      return (y >= 17 && y <= 22) || x === 16 || x === 44;
    default:
      return Math.abs(ring(30, 19) - 12) < 2.8 || ring(30, 19) < 5.3;
  }
}
function shape(site) {
  const world = worlds[site.world],
    c = world.c,
    profile = profiles.get(world.type);
  const rand = (salt, high) => chance(site.seed, salt, high);
  const [order, links, options] = plans[c],
    perm = rand(4, 6),
    flip = rand(14, 2) ? 1 : -1;
  const pins = {},
    stops = [],
    road = new Set(),
    quick = new Set(),
    deck = new Set(),
    water = new Set(),
    blocks = new Set(),
    props = [],
    bare = new Set();
  const centres = [
    [9, 10],
    [30, 10],
    [50, 10],
    [50, 29],
    [30, 29],
    [9, 29],
  ];
  const title = layoutNames[c];
  for (const [k, [a, b]] of centres.entries()) {
    const tag = order[(perm + 6 + k * flip) % 6];
    const dx = rand(k * 7 + 85, 5) - 2,
      dy = rand(k * 7 + 112, 5) - 2;
    const centre = n(a + dx, b + dy);
    pins[tag] = centre;
    stops.push(centre);
    for (let x = -6; x <= 6; x++) for (let y = -6; y <= 5; y++) bare.add(shift(centre, x, y));
  }
  const box = (kind, cell, width, height, tag) => {
    const [x, y] = xy(cell);
    const half = Math.floor(width / 2);
    for (let dx = -half; dx <= half; dx++)
      for (let dy = 0; dy < height; dy++) blocks.add(n(x + dx, y - dy));
    props.push({ kind, tag, cell, x, y, width, height });
  };
  // Every building front stands one row behind the approach square.
  box('tent', pins.O - W, 5, 3, 'O');
  box('feature', pins.L - W, 5, 3, 'L');
  box('ruin', pins.U - W, 5, 2, 'U');
  box('archive', pins.V - W, 5, 3, 'V');
  box('gantry', pins.D - 4 * W, 5, 1, 'D');
  box('bench', pins.C - 4 * W, 5, 1, 'C');
  for (const tag of ['O', 'V'])
    for (const dx of [-5, 5])
      box(tag === 'O' ? 'screen' : 'pillar', shift(pins[tag], dx, -1), 1, 1, tag);
  const visited = new Set();
  function connect(pair, optional) {
    const [a, b] = [...pair].map(Number);
    const start = stops[a],
      end = stops[b];
    const [x, y] = xy(start),
      [u, v] = xy(end);
    const northSouth = Math.abs(y - v) > 8;
    const j = rand(a * 31 + b + 5, 5) - 2;
    const mid = Math.floor((northSouth ? y + v : x + u) / 2) + j;
    let at = start;
    function draw(cell) {
      if (!blocks.has(cell)) {
        if (optional) {
          if (!road.has(cell) && !bare.has(cell)) quick.add(cell);
        } else road.add(cell);
        visited.add(cell);
      }
    }
    // Route around the back of a building along one flank. Join the
    // entrance line before the run towards the second end.
    const side = rand(71 + a + b, 2) ? 3 : -3;
    const checkpoints = northSouth
      ? [
          [x + side, y],
          [x + side, mid],
          [u + side, mid],
          [u + side, v],
          [u, v],
        ]
      : [
          [mid, y],
          [mid, v],
          [u, v],
        ];
    draw(start);
    for (const [xx, yy] of checkpoints) {
      const to = n(xx, yy);
      while (at !== to) {
        const [i, h] = xy(at);
        at += i !== xx ? Math.sign(xx - i) : Math.sign(yy - h) * W;
        draw(at);
      }
    }
  }
  for (const pair of links.split(' ')) connect(pair, false);
  for (const pair of options.split(' ').filter(Boolean)) connect(pair, true);
  const twist = rand(82, 50) / 12;
  const trim = new Set(),
    cover = new Set(),
    marsh = new Set();
  const density = [37, 53, 23, 33, 24, 46, 28, 49, 34, 30, 34, 48][c];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const cell = n(x, y),
        outer = x < 1 || x > W - 2 || y < 1 || y > H - 2;
      if (bare.has(cell) || blocks.has(cell)) continue;
      const noise = rand(4000 + cell, 100),
        wet = masks(c, x, y, twist);
      if (wet || quick.has(cell)) {
        water.add(cell);
        if (visited.has(cell)) {
          deck.add(cell);
          continue;
        }
        blocks.add(cell);
        continue;
      }
      if (visited.has(cell)) continue;
      const area = rand(9081 + n(x >> 2, y >> 2), 40);
      if (!outer && noise > density - 22 + area) {
        if (noise % 8 === 0) marsh.add(cell);
        continue;
      }
      const tall =
        noise % 3 !== 0 &&
        !visited.has(cell - W) &&
        !bare.has(cell - W) &&
        !visited.has(cell - 2 * W);
      blocks.add(cell);
      if (tall) cover.add(cell);
      else trim.add(cell);
    }
  // Low borders keep the thresholds legible. No decorative solid is ever
  // added without adding the corresponding map square to blocks.
  for (const tag of Object.keys(pins)) {
    const centre = pins[tag];
    for (let a = -5; a <= 5; a += 2) {
      const top = shift(centre, a, -6),
        bottom = shift(centre, a, 5);
      if (!visited.has(top) && rand(7100 + top, 3)) {
        blocks.add(top);
        trim.add(top);
      }
      if (!visited.has(bottom) && rand(8100 + bottom, 2)) {
        blocks.add(bottom);
        trim.add(bottom);
      }
    }
  }
  return {
    site,
    world,
    profile,
    title,
    road,
    water,
    deck,
    quick,
    blocks,
    cover,
    marsh,
    bare,
    trim,
    props,
    pins,
    sensors: cacheSquares(pins.L),
    hollows: cacheSquares(pins.U),
    plate: squares(pins.C),
    dig: squares(pins.D),
  };
}
const cache = new Map();
export function landFor(id) {
  const site = siteFor(id);
  if (!cache.has(site.id)) {
    if (cache.size >= 5) cache.delete(cache.keys().next().value);
    cache.set(site.id, shape(site));
  }
  return cache.get(site.id);
}
export const lowLight = (weather) => ['Fog', 'Blizzard', 'Spore cloud'].includes(weather);
export function conditions(st, land, record) {
  const today = weatherAt(land.world, land.site, st.turn);
  const health = st.health[land.world.id] ?? 3;
  const raised = record?.choice === 1 || !!record?.returned;
  const open = raised || health === 5 || today.weather === 'Clear';
  return { ...today, open, health, raised, dim: lowLight(today.weather) };
}
export function clear(land, weather, cell) {
  if (!Number.isInteger(cell) || cell < 0 || cell >= W * H) return false;
  return !land.blocks.has(cell) && (weather.open || !land.quick.has(cell));
}
export function pathTo(land, weather, from, to) {
  if (!clear(land, weather, from) || !clear(land, weather, to)) return null;
  const prev = new Int16Array(W * H).fill(-1);
  prev[from] = from;
  const q = [from];
  for (const at of q) {
    if (at === to) {
      const list = [];
      for (let t = at; t !== from; t = prev[t]) list.push(t);
      return list.reverse();
    }
    for (const d of moves) {
      const next = at + d;
      if (prev[next] !== -1 || !clear(land, weather, next) || gap(at, next) !== 1) continue;
      prev[next] = at;
      q.push(next);
    }
  }
  return null;
}
export const area = (land, at) =>
  Object.keys(land.pins).find((tag) => {
    const [x, y] = delta(land.pins[tag], at);
    return Math.abs(x) <= 6 && y >= -6 && y <= 5;
  });
