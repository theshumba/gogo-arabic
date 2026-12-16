import { wornEdges } from './paving.js';
// A square is always 16 native pixels. All open stalls, benches, plants,
// lamps and bridge ends use the same footprint for paint, walking and touch.
export const span = 72,
  depth = 48;
export const at = (x, y) => x + span * y;
export const point = (p) => [p % span, Math.floor(p / span)];
export const stepDir = { left: -1, right: 1, up: -span, down: span };
export const facing = (a, b) => Object.keys(stepDir).find((d) => a + stepDir[d] === b);
export const waypoints = [
  [
    'The paper arch',
    'Binding table',
    [12, 17, 21, 23],
    ['kitab', 'daftar', 'misbah', 'waraqa'],
    12,
    12,
  ],
  [
    'The blue court',
    'Measuring bench',
    [10, 16, 2, 5],
    ['jarra', 'tin', 'rasm', 'khashab'],
    36,
    12,
  ],
  ['The orchard', 'Garden bench', [22, 18, 6, 1], ['nabta', 'siniyya', 'qamh', 'tuffah'], 60, 12],
  ['The weaving yard', 'Loom', [14, 4, 8, 9], ['tamr', 'ruqaa', 'suf', 'khubz'], 60, 36],
  [
    'The coach stop',
    'Dispatch desk',
    [11, 13, 3, 19],
    ['milh', 'risala', 'haqiba', 'kharita'],
    36,
    36,
  ],
  ['The landing', 'Packing bench', [15, 7, 0, 20], ['salla', 'shiraa', 'habl', 'tard'], 12, 36],
].map(([title, bench, people, goods, x, y], i) => ({ title, bench, people, goods, x, y, i }));
export const districts = waypoints.map((w) => w.title);
export const ports = waypoints.flatMap((w) => w.people);
export const region = (id) => Math.floor(ports.indexOf(id) / 4);
export const supplies = waypoints.flatMap((w) => w.goods);
export const merchantWord = (id) => supplies[ports.indexOf(id)];
export const sector = (x, y) => {
  const col = Math.min(2, Math.max(0, Math.floor(x / 24)));
  return y < 24 ? col : 5 - col;
};
// The lower lanes do not share a street plan with the sheltered northern rows.
const fronts = [
  [
    [-7, -5],
    [7, -5],
    [-6, 6],
    [6, 6],
  ],
  [
    [-6, -4],
    [6, -4],
    [-7, 7],
    [7, 7],
  ],
  [
    [-7, -6],
    [6, -3],
    [-6, 5],
    [6, 7],
  ],
  [
    [-6, -4],
    [6, -5],
    [-7, 7],
    [6, 6],
  ],
  [
    [-7, -4],
    [6, -6],
    [-6, 7],
    [7, 5],
  ],
  [
    [-6, -6],
    [7, -4],
    [-6, 6],
    [6, 5],
  ],
];
function surface(x, y) {
  if (x < 2 || x >= span - 2 || y < 2 || y >= depth - 2) return 'water';
  const u = x % 24,
    v = y % 24;
  const q = sector(x, y);
  if (u === 23 || u === 0) {
    const bridges = x < 36 ? (y < 24 ? [10, 19] : [10]) : y < 24 ? [11] : [10, 19];
    return bridges.some((n) => Math.abs(v - n) <= 1) ? 'board' : 'water';
  }
  if (v === 23 || v === 0) {
    const bridges = x < 24 ? [7] : x < 48 ? [6, 18] : [16];
    return bridges.some((n) => Math.abs(u - n) <= 1) ? 'board' : 'water';
  }
  if (q === 5 && ((v >= 21 && u > 8) || (u < 3 && v < 7))) return 'water';
  if (q === 1 && u >= 7 && u <= 17 && v >= 8 && v <= 17 && Math.abs(u - 12) + Math.abs(v - 12) >= 7)
    return 'mosaic';
  if (q === 2 && (v < 7 || v > 19 || u < 5 || u > 19)) return 'garden';
  if (q === 0 && v < 21 && v > 8 && u > 9 && u < 15) return 'mosaic';
  if (u === 22 || u === 1 || v === 22 || v === 1) return 'rim';
  if ((u === 8 || u === 16) && v === 10 + (q % 2)) return 'rough';
  if ((u === 6 || u === 18) && v === 13 + (q % 3)) return 'rough';
  if ((u === 9 || u === 15) && v === 17) return 'rough';
  if (q === 4 && v === 11) return 'track';
  if (q === 5 && (v <= 10 || v >= 18 || u < 7)) return 'pier';
  if (q === 3 && v >= 10 && v <= 20 && ((u >= 11 && u <= 13) || (v === 10 && u >= 5 && u < 20)))
    return 'runner';
  if ((u > 3 && u < 21 && v >= 8 && v <= 20) || (u >= 10 && u <= 14)) return 'paving';
  return 'garden';
}
function layout() {
  const open = new Set(),
    land = [],
    objects = [],
    cells = {},
    byKey = {};
  for (let y = 0; y < depth; y++)
    for (let x = 0; x < span; x++) {
      const p = at(x, y),
        t = surface(x, y);
      land[p] = t;
      if (t !== 'water') open.add(p);
    }
  function add(kind, id, x, y, w, h, quarter, name) {
    const left = x - Math.floor(w / 2),
      top = y - h + 1;
    const key = kind + id;
    const position = at(x, y + 1);
    const o = { kind, id, key, x, y, w, h, left, top, quarter, name, position };
    for (let j = top; j <= y; j++)
      for (let i = left; i < left + w; i++) {
        const p = at(i, j);
        if (cells[p]) throw Error('Two things on one square: ' + cells[p].key + ' and ' + key);
        cells[p] = o;
        open.delete(p);
      }
    byKey[key] = o;
    objects.push(o);
  }
  for (const q of waypoints) {
    const { x, y, i } = q;
    const put = (kind, id, dx, dy, w, h, n) => add(kind, id, x + dx, y + dy, w, h, i, n);
    for (const [j, id] of q.people.entries()) {
      const [dx, dy] = fronts[i][j];
      put('stall', id, dx, dy, 5, 5, q.goods[j]);
      put('post', 4 * i + j, dx + Math.sign(dx) * 3, dy, 1, 2, 'Bracket lamp');
      put('bed', 4 * i + j, dx - Math.sign(dx) * 3, dy - (j > 1 ? 2 : 0), 1, 1, 'Planter');
    }
    put('bench', i, 0, 1, 5, 5, q.bench);
    for (const sign of [-1, 1]) {
      const n = 2 * i + Number(sign > 0);
      put(
        i === 5 ? 'cargo' : i === 4 ? 'coach' : i === 3 ? 'rugs' : 'tree',
        n,
        sign * 2,
        -7,
        3,
        3,
        'Street fixture'
      );
      put(
        i === 5 ? 'cargo' : i === 1 ? 'column' : i === 3 ? 'rugs' : i === 0 ? 'bookcase' : 'tree',
        12 + n,
        sign * 9,
        0,
        2,
        3,
        'Lane fixture'
      );
      put('tub', n, sign * 3, 7, 1, 1, 'Potted flowers');
      put('post', 24 + n, sign * 2, 1 + 2, 1, 2, 'Hanging lamp');
      if (i === 2) put('tree', 26 + n, sign * 8, 10, 3, 3, 'Orange tree');
      else put('bed', 24 + n, sign * 9, 8, 2, 1, 'Corner planter');
    }
    put('seat', i, 0, 6, 3, 1, 'Rest and service');
  }
  const stops = objects.filter(
    (o) => o.kind === 'stall' || o.kind === 'bench' || o.kind === 'seat'
  );
  for (const obj of stops) if (!open.has(obj.position)) throw Error('Blocked stop ' + obj.key);
  objects.sort((a, b) => a.y - b.y || a.x - b.x);
  const edges = wornEdges(stops, open, land);
  for (const { square } of edges) land[square] = 'rough';
  return { open, land, objects, stops, byKey, cells, edges };
}
export const harbour = layout();
export const station = (id) => harbour.byKey['stall' + id];
export const press = (id) => harbour.byKey['bench' + region(id)];
export const restSeat = (id) => harbour.byKey['seat' + region(id)];
export const stopAt = (pos) => harbour.stops.find((o) => o.position === pos);
export const destAt = (p) => {
  const object = harbour.cells[p];
  return object && harbour.stops.includes(object) ? object.position : p;
};
export const ground = (p) => harbour.land[p];
export function view(position, w = 22, h = 13) {
  const [x, y] = point(position);
  return {
    x: Math.min(span - w, Math.max(0, x - Math.floor(w / 2))),
    y: Math.min(depth - h, Math.max(0, y - Math.floor(h / 2))),
    w,
    h,
  };
}
export const tax = (p, calm) => 1 + Number(calm && ground(p) === 'rough') * 6;
const memo = new Map();
export function path(from, to, calm = false) {
  if (!harbour.open.has(from) || !harbour.open.has(to)) return null;
  if (from === to) return [];
  const key = from + ':' + to + ':' + Number(calm);
  if (memo.has(key)) return memo.get(key).slice();
  const queue = [[from]],
    parent = new Map(),
    cost = new Map([[from, 0]]);
  // Uniform integer costs allow distance buckets. Prefer a clear corner to
  // broken paving when the player chooses the gentle route.
  for (let d = 0; d < queue.length; d++) {
    for (const p of queue[d] || []) {
      if (cost.get(p) !== d) continue;
      if (p === to) {
        const result = [];
        for (let n = to; n !== from; n = parent.get(n)) result.unshift(n);
        if (memo.size > 120) memo.clear();
        memo.set(key, result);
        return result.slice();
      }
      for (const offset of Object.values(stepDir)) {
        const q = p + offset;
        if (!harbour.open.has(q)) continue;
        const next = d + tax(q, calm);
        if ((cost.get(q) ?? Infinity) <= next) continue;
        cost.set(q, next);
        parent.set(q, p);
        (queue[next] ??= []).push(q);
      }
    }
  }
  return null;
}
