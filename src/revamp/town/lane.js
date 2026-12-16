import { lanes, spots, neighbours, place } from './town.js';

import { districts, squareOf, doors, water, partyPositions } from './district.js';

export const columns = 80,
  rows = 44;
export const tile = (x, y) => x + columns * y;
export const xy = (p) => [p % columns, Math.floor(p / columns)];
export const stride = { left: -1, right: 1, up: -columns, down: columns };
export const direction = (d) => Object.keys(stride).find((k) => stride[k] === d);
export const near = (a, b) =>
  Math.abs((a % columns) - (b % columns)) +
    Math.abs(Math.floor(a / columns) - Math.floor(b / columns)) ===
  1;

export const districtOf = (s, id = s.id) => place(id, s.day, s.period);
export const residents = (lane) => neighbours.slice(lane * 20, lane * 20 + 20);
export const counters = [
  { name: 'Breakfast cart', stock: [1, 0], hours: [0, 1] },
  { name: 'The cool jug', stock: [7, 3], hours: [1, 2] },
  { name: 'Cloth and paper', stock: [5, 6], hours: [0, 2] },
  { name: 'The garden basket', stock: [4, 2], hours: [0, 1] },
];
export const frontDoor = (id) => (id % 20) + 1;
export const isHome = (s, id) => districtOf(s, id) === 0;
export const available = (s, index) => counters[index].hours.includes(s.period);
const cache = new Map();
export function townMap(s, lane = neighbours[s.id].lane) {
  const design = s.designs[lane] ?? {};
  const style = [0, 1, 2].includes(design.style) ? design.style : lane % 3,
    trim = [0, 1, 2].includes(design.trim) ? design.trim : lane % 3;
  const key = [lane, s.day % 4, s.period, style, trim].join('/');
  if (cache.has(key)) return cache.get(key);
  const open = new Set(),
    objects = [];
  for (let y = 1; y < rows - 1; y++) for (let x = 1; x < columns - 1; x++) open.add(tile(x, y));
  function add(type, id, x, y, w = 1, h = 1, variant = 0, dx = 0) {
    const pos = tile(x + dx, y);
    const obj = { key: type + id, type, id, x, y, w, h, variant, pos };
    objects.push(obj);
    for (let j = 1 - h; j <= 0; j++) for (let i = 0; i < w; i++) open.delete(tile(x + i, y + j));
    return obj;
  }
  const locals = residents(lane),
    district = districts[lane];
  for (let y = 1; y < rows - 1; y++)
    for (const x of [39, 40]) if (water(x, y, district) === 'channel') open.delete(tile(x, y));
  const houses = locals.map((person, i) => {
    const [x, y] = doors(i, district);
    const v = (i + style + (i >= 10 ? lane % 2 : 0) + Math.floor(i / 5)) % 3;
    const door = v === 1 ? 2 : 1;
    return add(
      'house',
      person.id,
      x,
      y,
      v === 0 ? 5 : v === 1 ? 7 : 6,
      v === 1 ? 7 : v === 2 ? 8 : 5,
      v,
      door
    );
  });
  const groups = [];
  for (const spot of [0, 1, 2, 3]) {
    const [x, y] = squareOf(spot, lane);
    const corner = district.order.indexOf(String(spot));
    const mark = district.marks[corner];
    const at = partyPositions[(lane + corner + spot) % 4];
    const counter = add('shop', spot, x - 1, y, 3, 3, spot, 1);
    const party = locals.filter((n) => districtOf(s, n.id) === spot);
    const people = party.map((person, i) =>
      add('person', person.id, x + at[i][0], y + at[i][1], 1, 1, spot)
    );
    const plan = (corner + lane + Math.floor(lane / 6)) % 6;
    const market = [
      // Landmark, table, palms, lamps, seat, flower beds. Keep the centre line open.
      [4, -6, [-11], [-7, 2], 9, [-11, 10]],
      [-7, 4, [8], [-3, 7], -11, [9, -11]],
      [3, -5, [-10, 9], [-6, 7], -11, [9, -13]],
      [-9, 5, [10], [-5, 3], -11, [9, -13]],
      [5, -6, [-11, 10], [-7, 4], -11, [9, -13]],
      [-6, 3, [-11], [-7, 6], 9, [-11, 8]],
    ][plan];
    const [display, table, trees, lamps, seat, beds] = market;
    groups.push({ name: spots[spot], people, counter, mark, lamps, plan });
    for (const dx of trees) add('palm', objects.length, x + dx, y, 3, 4);
    add('mark', spot, x + display, y, 4, 3, mark);
    add('shelf', spot, x + table, y, 3, 1, spot);
    for (const d of lamps) add('lamp', objects.length, x + d, y - 1, 1, 2);
    add('planter', objects.length, x + beds[0], y + 3, 3, 1, trim);
    add('bench', objects.length, x + seat, y + 3, 3, 1);
    if (plan === 0 || plan === 1 || plan === 5)
      add('planter', objects.length, x + beds[1], y, 3, 1, trim);
    const west = corner % 2 ? 42 : 1;
    const free = west + 32;
    if (x - west > 17) {
      add('mark', objects.length, west, y + 2, 4, 3, district.marks[(corner + 1) % 4]);
      add('planter', objects.length, west + 1, y - 2, 3, 1, trim);
    } else {
      add('mark', objects.length, free - 2, y + 2, 4, 3, district.marks[(corner + 3) % 4]);
      add('planter', objects.length, free - 2, y - 2, 3, 1, trim);
    }
  }
  const project = add('project', lane, 37, 19, 5, 3, lane % 5, 2);
  for (const y of [6, 15, 25, 36])
    for (const x of [36, 41]) add('lamp', objects.length, x, y, 1, 2);
  for (const x of [36, 41])
    for (const y of [3, 21, 32, 41]) add('planter', objects.length, x, y, 1, 1, trim);
  for (const x of [2, 12, 22, 32, 45, 55, 65, 75]) {
    if (district.paving === 'grove' || x % 2 === 0) add('palm', objects.length, x, 41, 3, 3);
    else add('mark', objects.length, x, 41, 4, 3, district.marks[(x - 45) / 10]);
    add('planter', objects.length, x, 42, 3, 1, trim);
  }
  objects.sort((a, b) => a.y - b.y || a.x - b.x);
  const byKey = Object.fromEntries(objects.map((o) => [o.key, o]));
  // Changing the frontage or a shift can seal small gaps beside a roof.
  // Only allow a saved position if it still connects to the square.
  const connected = new Set([project.pos + columns]);
  const deltas = Object.values(stride);
  for (const p of connected) for (const d of deltas) if (open.has(p + d)) connected.add(p + d);
  const map = {
    key,
    lane,
    district,
    name: lanes[lane],
    trim,
    open: connected,
    objects,
    byKey,
    project,
    groups,
    houses,
  };
  if (cache.size > 16) cache.clear();
  cache.set(key, map);
  return map;
}
export function entry(s, id = s.id) {
  const [x, y] = squareOf(districtOf(s, id), neighbours[id].lane);
  return tile(x, y + 3);
}
export const touchable = (o) =>
  [
    'person',
    'house',
    'shop',
    'project',
    'lamp',
    'palm',
    'bench',
    'mark',
    'shelf',
    'planter',
  ].includes(o?.type);
export function approach(o) {
  if (o.type === 'person') return Object.values(stride).map((d) => o.pos + d);
  if (['house', 'shop', 'project'].includes(o.type)) return [o.pos + columns];
  const cells = [];
  for (let i = 0; i < o.w; i++) cells.push(tile(o.x + i, o.y + 1));
  for (let j = 0; j < o.h; j++) cells.push(tile(o.x - 1, o.y - j), tile(o.x + o.w, o.y - j));
  return cells;
}
export const reached = (o, p) => !!o && approach(o).includes(p);
export function path(map, from, destination) {
  if (!map.open.has(from)) return null;
  const targets =
    typeof destination === 'number' ? [destination] : destination ? approach(destination) : [];
  if (!targets.some((p) => map.open.has(p))) return null;
  const queue = [from],
    previous = new Map([[from, null]]);
  for (const pos of queue) {
    if (targets.includes(pos)) {
      const result = [];
      for (let p = pos; p !== from; p = previous.get(p)) result.unshift(p);
      return result;
    }
    for (const offset of Object.values(stride)) {
      const next = pos + offset;
      if (map.open.has(next) && !previous.has(next)) {
        previous.set(next, pos);
        queue.push(next);
      }
    }
  }
  return null;
}
export function inPerson(s, id, p) {
  const person = neighbours[id];
  if (!person || neighbours[s.id].lane !== person.lane) return false;
  const map = townMap(s);
  return map.open.has(p) && reached(map.byKey['person' + id], p);
}
