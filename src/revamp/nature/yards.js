// North buildings and south worktables are read west to east. Paths and
// solid footprints come from the same tiles as the artwork and touch map.
export const width = 24,
  height = 14,
  area = width * height;
export const cell = (x, y) => x + width * y;
export const xy = (p) => [p % width, Math.floor(p / width)];
export const shifts = { up: -width, left: -1, right: 1, down: width };
export const direction = (d) => Object.keys(shifts).find((k) => shifts[k] === d);
export const start = cell(11, 12);
export const targets = {
  home: ['Shelter', 'malja', 6, 5],
  desk: ['Notice board', 'lawha', 3, 3],
  shade: ['Shade', 'zill', 4, 4],
  wash: ['Basin', 'hawd', 3, 2],
  gate: ['Gate', 'bawwaba', 3, 3],
  food: ['Basket', 'salla', 3, 2],
  store: ['Cart', 'araba', 3, 2],
  garden: ['Garden', 'hadiqa', 3, 2],
};
// Common layout grammar, distinct approaches, stationary observation sites
// and no route through a shelter, a water feature or an animal.
export const plans = {
  duck: [
    'The reed nursery',
    'home wash desk shade',
    'food gate garden store',
    [0, 0, 0, 0],
    [
      [6, 7, 4, 1, 'stream'],
      [16, 7, 3, 1, 'rail'],
    ],
    'water',
  ],
  horse: [
    'The stable court',
    'shade home desk wash',
    'store garden food gate',
    [1, 0, 1, 0],
    [
      [5, 7, 4, 1, 'rail'],
      [15, 7, 5, 1, 'rail'],
    ],
    'barn',
  ],
  sheep: [
    'The weaving fold',
    'desk shade wash home',
    'gate store garden food',
    [0, 1, 1, 0],
    [
      [7, 7, 3, 2, 'hay'],
      [13, 7, 3, 1, 'rail'],
    ],
    'orchard',
  ],
  goose: [
    'The long pool',
    'wash desk home shade',
    'garden food store gate',
    [1, 0, 0, 1],
    [
      [3, 7, 6, 2, 'stream'],
      [16, 7, 4, 1, 'stream'],
    ],
    'water',
  ],
  camel: [
    'The caravan post',
    'home shade wash desk',
    'store gate food garden',
    [0, 1, 0, 1],
    [
      [5, 7, 3, 1, 'pots'],
      [14, 7, 3, 1, 'hay'],
    ],
    'sand',
  ],
  cow: [
    'The meadow gate',
    'desk wash shade home',
    'garden gate store food',
    [1, 0, 0, 0],
    [
      [6, 7, 3, 1, 'rail'],
      [14, 7, 5, 1, 'stream'],
    ],
    'orchard',
  ],
  chicken: [
    'Sunrise yard',
    'shade desk home wash',
    'food store gate garden',
    [0, 1, 0, 0],
    [
      [3, 7, 5, 1, 'hay'],
      [16, 7, 3, 1, 'pots'],
    ],
    'barn',
  ],
  frog: [
    'The willow blind',
    'home wash shade desk',
    'gate garden store food',
    [0, 1, 1, 0],
    [
      [4, 7, 5, 2, 'stream'],
      [14, 7, 4, 1, 'stream'],
    ],
    'water',
  ],
  swan: [
    'The ferry hide',
    'desk home shade wash',
    'garden food gate store',
    [0, 0, 0, 1],
    [
      [3, 7, 5, 1, 'rail'],
      [14, 7, 6, 2, 'stream'],
    ],
    'water',
  ],
  mouse: [
    'The hedge window',
    'home desk shade wash',
    'store food garden gate',
    [0, 1, 1, 0],
    [
      [5, 7, 4, 1, 'hay'],
      [16, 7, 4, 1, 'rail'],
    ],
    'orchard',
  ],
  capybara: [
    'The quiet pool',
    'wash shade desk home',
    'food garden gate store',
    [0, 0, 1, 0],
    [
      [4, 7, 5, 1, 'stream'],
      [15, 7, 6, 2, 'stream'],
    ],
    'water',
  ],
  vulture: [
    'The ridge lookout',
    'shade home wash desk',
    'gate store food garden',
    [1, 0, 0, 1],
    [
      [6, 7, 3, 1, 'pots'],
      [13, 7, 4, 1, 'rail'],
    ],
    'sand',
  ],
};
function build([name, north, south, offsets, obstacles, style]) {
  const open = new Set(),
    spots = {},
    cover = [];
  for (let j = 1; j < height - 1; j++) for (let i = 1; i < width - 1; i++) open.add(cell(i, j));
  function solid(id, x, y, w, h) {
    const pos = cell(x + Math.floor((w - 1) / 2), y + 1);
    const item = { id, x, y, w, h, pos };
    cover.push(item);
    for (let v = 1 - h; v <= 0; v++) for (let u = 0; u < w; u++) open.delete(cell(x + u, y + v));
    if (targets[id]) spots[id] = item;
  }
  let cursor = 2;
  north.split(' ').forEach((id, i) => {
    const [, , w, h] = targets[id];
    solid(id, cursor, 4 + offsets[i], w, h);
    cursor += w + 1;
  });
  south.split(' ').forEach((id, i) => {
    const [, , w, h] = targets[id];
    solid(id, 2 + 5 * i + Number(i > 1), 10, w, h);
  });
  for (const [x, y, w, h, id] of obstacles) {
    // A sloping north row needs a clear doorstep. Use one row of water there.
    const block = Object.values(spots).some((o) => {
      const [u, v] = xy(o.pos);
      return x <= u && u < x + w && v >= y - h + 1;
    });
    solid(id, x, y, w, block ? 1 : h);
  }
  return { name, style, open, spots, cover };
}
export const yards = Object.fromEntries(
  Object.entries(plans).map(([id, plan]) => [id, build(plan)])
);
export const atStop = (map, pos) => Object.values(map.spots).find((o) => o.pos === pos)?.id;
export const atTile = (map, x, y) =>
  map.cover.find((o) => o.x <= x && x < o.x + o.w && o.y - o.h < y && y <= o.y);
export function path(map, from, to) {
  if (!map.open.has(from) || !map.open.has(to)) return null;
  const parents = new Map([[from, null]]),
    q = [from];
  for (const p of q) {
    if (p === to) {
      const route = [];
      for (let v = to; v !== from; v = parents.get(v)) route.unshift(v);
      return route;
    }
    for (const d of Object.values(shifts)) {
      const next = p + d;
      if (!parents.has(next) && map.open.has(next)) {
        parents.set(next, p);
        q.push(next);
      }
    }
  }
  return null;
}
export function coursePath(map, stops) {
  const list = [start];
  for (const id of stops) {
    const next = path(map, list.at(-1), map.spots[id].pos);
    if (!next) return null;
    list.push(...next);
  }
  return list;
}
