// A waterway, a pair of crossing choices, seven numbered field stations and
// one meeting place per course. Ranges are inclusive, in 16 px squares.
export const width = 20,
  height = 15,
  unit = 16,
  size = [width * unit, height * unit];
export const cell = (x, y) => y * width + x;
export const xy = (p) => [p % width, Math.floor(p / width)];
export const pix = (p) => xy(p).map((n) => n * unit);
export const vectors = { up: -width, right: 1, down: width, left: -1 };
export const directions = Object.keys(vectors);
export const distance = (p, q) =>
  Math.abs((p % width) - (q % width)) + Math.abs(Math.floor(p / width) - Math.floor(q / width));
export const stepOf = (a, b) => directions.find((k) => vectors[k] === b - a);
const rectangles = (areas) => {
  const s = new Set();
  for (const [x, y, r = x, b = y] of areas)
    for (let v = y; v <= b; v++) for (let u = x; u <= r; u++) s.add(cell(u, v));
  return s;
};
const locations = [
  {
    name: 'Ribbon falls',
    home: 0,
    theme: 'falls',
    watch: 'frog',
    landmark: 'Twin cascades',
    water: [
      [7, 2, 12, 4],
      [8, 5, 11, 8],
      [8, 9, 9, 14],
      [10, 8, 18, 9],
    ],
    bridge: [
      [8, 6, 11, 6],
      [8, 11, 9, 11],
      [15, 8, 15, 9],
    ],
    beds: [
      [3, 4, 5, 4],
      [3, 8, 4, 9],
      [13, 11, 15, 11],
      [15, 5, 16, 5],
    ],
    posts: [
      [6, 6],
      [13, 5],
      [12, 12],
      [2, 10],
      [17, 11],
    ],
    trees: [
      [1, 5],
      [2, 8],
      [6, 12],
      [14, 4],
      [18, 7],
      [17, 12],
    ],
    pads: [
      [5, 6],
      [3, 11],
      [6, 9],
      [14, 6],
      [17, 4],
      [11, 11],
      [16, 12],
    ],
    start: [11, 13],
    stall: [10, 13],
    guest: [12, 8],
    host: [16, 3],
  },
  {
    name: 'The water wheel',
    home: 0,
    theme: 'mill',
    watch: 'bee',
    landmark: 'Mill house',
    water: [
      [2, 5, 17, 6],
      [12, 7, 13, 14],
      [0, 4, 3, 7],
      [12, 2, 13, 4],
    ],
    bridge: [
      [4, 5, 4, 6],
      [10, 5, 10, 6],
      [16, 5, 16, 6],
      [12, 10, 13, 10],
    ],
    beds: [
      [3, 10, 7, 10],
      [7, 8, 7, 9],
      [15, 8, 17, 8],
      [4, 3, 7, 3],
    ],
    posts: [
      [8, 4],
      [14, 4],
      [8, 11],
      [14, 12],
      [2, 11],
    ],
    trees: [
      [2, 9],
      [10, 12],
      [15, 4],
      [18, 9],
      [4, 12],
    ],
    pads: [
      [5, 8],
      [2, 12],
      [9, 9],
      [5, 4],
      [11, 3],
      [17, 11],
      [17, 4],
    ],
    start: [8, 13],
    stall: [7, 13],
    guest: [5, 10],
    host: [15, 11],
  },
  {
    name: 'Lantern quay',
    home: 1,
    theme: 'tower',
    watch: 'swan',
    landmark: 'Striped light tower',
    water: [
      [0, 1, 19, 6],
      [0, 7, 4, 8],
      [13, 7, 19, 10],
      [0, 9, 1, 14],
    ],
    bridge: [
      [2, 4, 17, 4],
      [3, 5, 3, 8],
      [8, 5, 9, 6],
      [16, 5, 16, 10],
      [14, 8, 15, 8],
      [10, 6, 11, 6],
    ],
    beds: [
      [5, 9, 7, 10],
      [10, 8, 11, 9],
      [12, 12, 14, 12],
    ],
    posts: [
      [4, 11],
      [18, 12],
      [8, 10],
      [14, 11],
      [7, 7],
    ],
    trees: [
      [2, 12],
      [18, 11],
      [9, 12],
    ],
    pads: [
      [4, 9],
      [3, 6],
      [7, 4],
      [9, 8],
      [16, 7],
      [11, 11],
      [16, 12],
    ],
    start: [7, 13],
    stall: [8, 13],
    guest: [12, 5],
    host: [5, 12],
  },
  {
    name: 'Palm arcade',
    home: 1,
    theme: 'terrace',
    watch: 'butterfly',
    landmark: 'Garden theatre',
    water: [
      [4, 5, 6, 10],
      [7, 7, 13, 8],
      [13, 5, 15, 10],
    ],
    bridge: [
      [4, 6, 6, 6],
      [13, 9, 15, 9],
      [9, 7, 9, 8],
    ],
    beds: [
      [2, 3, 6, 3],
      [12, 3, 15, 3],
      [8, 11, 10, 11],
      [16, 7, 17, 7],
    ],
    posts: [
      [3, 5],
      [12, 6],
      [7, 12],
      [17, 12],
      [1, 10],
    ],
    trees: [
      [2, 7],
      [7, 5],
      [12, 12],
      [17, 5],
      [4, 12],
    ],
    pads: [
      [3, 9],
      [5, 11],
      [8, 6],
      [11, 4],
      [11, 10],
      [16, 11],
      [16, 5],
    ],
    start: [9, 13],
    stall: [10, 13],
    guest: [13, 3],
    host: [9, 4],
  },
  {
    name: 'The shaded well',
    home: 2,
    theme: 'desert',
    watch: 'scarab',
    landmark: 'Palm court',
    water: [
      [0, 2, 7, 5],
      [3, 6, 6, 7],
      [4, 8, 5, 8],
      [11, 8, 12, 11],
      [13, 10, 17, 11],
    ],
    bridge: [
      [3, 6, 6, 6],
      [11, 9, 12, 9],
      [15, 10, 15, 11],
    ],
    beds: [
      [2, 10, 6, 10],
      [8, 5, 9, 6],
      [14, 4, 14, 6],
      [14, 8, 17, 8],
    ],
    posts: [
      [6, 12],
      [10, 7],
      [18, 6],
      [13, 12],
      [7, 8],
    ],
    trees: [
      [2, 9],
      [8, 4],
      [11, 5],
      [17, 4],
      [8, 11],
      [17, 13],
    ],
    pads: [
      [3, 12],
      [6, 8],
      [9, 9],
      [12, 7],
      [12, 3],
      [16, 6],
      [15, 12],
    ],
    start: [10, 13],
    stall: [9, 13],
    guest: [9, 6],
    host: [16, 9],
  },
  {
    name: 'Copper gorge',
    home: 2,
    theme: 'canyon',
    watch: 'vulture',
    landmark: 'Caravan arches',
    water: [
      [0, 8, 6, 9],
      [5, 4, 6, 12],
      [7, 4, 13, 5],
      [13, 4, 14, 9],
      [15, 8, 19, 9],
    ],
    bridge: [
      [3, 8, 3, 9],
      [5, 6, 6, 6],
      [5, 11, 6, 11],
      [10, 4, 10, 5],
      [13, 7, 14, 7],
      [16, 8, 16, 9],
    ],
    beds: [
      [2, 5, 3, 5],
      [9, 8, 11, 8],
      [8, 9, 8, 11],
      [14, 11, 16, 11],
    ],
    posts: [
      [7, 7],
      [4, 12],
      [12, 10],
      [16, 4],
      [9, 3],
    ],
    trees: [
      [1, 7],
      [7, 3],
      [18, 4],
      [18, 12],
      [6, 13],
    ],
    pads: [
      [3, 7],
      [4, 10],
      [7, 10],
      [10, 6],
      [12, 12],
      [16, 10],
      [17, 5],
    ],
    start: [10, 13],
    stall: [9, 13],
    guest: [3, 3],
    host: [14, 12],
  },
  {
    name: 'The floating gardens',
    home: 3,
    theme: 'rafts',
    watch: 'mouse',
    landmark: 'Sail market',
    water: [
      [0, 2, 19, 3],
      [0, 4, 1, 14],
      [6, 4, 7, 11],
      [12, 4, 13, 13],
      [18, 4, 19, 14],
      [2, 8, 11, 9],
      [14, 10, 17, 11],
    ],
    bridge: [
      [6, 5, 7, 5],
      [6, 10, 7, 10],
      [12, 7, 13, 7],
      [12, 12, 13, 12],
      [3, 8, 3, 9],
      [10, 8, 10, 9],
      [15, 10, 15, 11],
    ],
    beds: [
      [4, 6, 5, 6],
      [8, 4, 9, 4],
      [14, 8, 15, 8],
      [4, 12, 5, 12],
    ],
    posts: [
      [2, 5],
      [9, 11],
      [17, 5],
      [4, 10],
      [14, 12],
    ],
    trees: [
      [5, 5],
      [8, 12],
      [16, 7],
    ],
    pads: [
      [3, 6],
      [3, 11],
      [9, 6],
      [10, 10],
      [15, 5],
      [16, 9],
      [16, 12],
    ],
    start: [10, 13],
    stall: [11, 13],
    guest: [5, 7],
    host: [11, 5],
  },
  {
    name: 'Glasshouse run',
    home: 3,
    theme: 'glass',
    watch: 'butterfly',
    landmark: 'Orangery',
    water: [
      [8, 3, 10, 6],
      [7, 7, 11, 9],
      [8, 10, 10, 11],
    ],
    bridge: [
      [8, 5, 10, 5],
      [8, 10, 10, 10],
    ],
    beds: [
      [3, 5, 5, 6],
      [13, 5, 16, 5],
      [3, 9, 4, 11],
      [13, 8, 16, 9],
      [7, 12, 7, 12],
    ],
    posts: [
      [6, 4],
      [12, 4],
      [5, 12],
      [13, 12],
      [17, 7],
    ],
    trees: [
      [2, 4],
      [6, 9],
      [2, 11],
      [15, 12],
      [18, 5],
    ],
    pads: [
      [3, 7],
      [5, 11],
      [6, 5],
      [12, 10],
      [14, 7],
      [15, 4],
      [17, 11],
    ],
    start: [9, 13],
    stall: [8, 13],
    guest: [15, 8],
    host: [10, 12],
  },
  {
    name: 'Rain stair',
    home: 4,
    theme: 'stairs',
    watch: 'capybara',
    landmark: 'Garden terraces',
    water: [
      [0, 2, 5, 4],
      [1, 5, 4, 7],
      [2, 8, 3, 11],
      [11, 4, 17, 6],
      [12, 7, 13, 11],
      [12, 12, 19, 13],
    ],
    bridge: [
      [2, 9, 3, 9],
      [12, 8, 13, 8],
      [15, 4, 15, 6],
    ],
    beds: [
      [6, 5, 8, 5],
      [7, 9, 10, 10],
      [15, 8, 17, 8],
    ],
    posts: [
      [5, 11],
      [9, 4],
      [18, 4],
      [9, 8],
      [15, 10],
    ],
    trees: [
      [5, 7],
      [6, 11],
      [11, 3],
      [18, 11],
      [17, 3],
    ],
    pads: [
      [4, 10],
      [6, 8],
      [7, 4],
      [10, 6],
      [11, 11],
      [14, 9],
      [17, 7],
    ],
    start: [7, 13],
    stall: [8, 13],
    guest: [4, 4],
    host: [10, 12],
  },
  {
    name: 'Snow lanterns',
    home: 4,
    theme: 'snow',
    watch: 'frog',
    landmark: 'Hill lodge',
    water: [
      [4, 2, 5, 6],
      [5, 6, 14, 7],
      [14, 3, 15, 10],
      [0, 10, 6, 11],
    ],
    bridge: [
      [4, 4, 5, 4],
      [9, 6, 10, 7],
      [14, 5, 15, 5],
      [14, 9, 15, 9],
      [4, 10, 4, 11],
    ],
    beds: [
      [2, 8, 4, 8],
      [7, 9, 8, 11],
      [11, 4, 11, 5],
      [16, 11, 17, 11],
    ],
    posts: [
      [2, 5],
      [7, 5],
      [11, 9],
      [16, 6],
      [3, 12],
    ],
    trees: [
      [2, 7],
      [6, 4],
      [12, 10],
      [17, 5],
      [6, 13],
    ],
    pads: [
      [3, 4],
      [4, 9],
      [8, 4],
      [9, 8],
      [13, 4],
      [16, 9],
      [14, 12],
    ],
    start: [9, 13],
    stall: [10, 13],
    guest: [5, 5],
    host: [13, 12],
  },
  {
    name: 'The orchard cart',
    home: 5,
    theme: 'barn',
    watch: 'bee',
    landmark: 'Hay loft',
    water: [
      [1, 3, 3, 6],
      [4, 5, 8, 6],
      [11, 9, 14, 11],
      [15, 9, 19, 10],
    ],
    bridge: [
      [6, 5, 6, 6],
      [13, 9, 13, 11],
      [17, 9, 17, 10],
    ],
    beds: [
      [3, 9, 7, 9],
      [9, 4, 9, 7],
      [12, 5, 15, 5],
      [16, 12, 18, 12],
    ],
    posts: [
      [2, 10],
      [5, 4],
      [11, 7],
      [16, 4],
      [11, 12],
    ],
    trees: [
      [4, 4],
      [4, 8],
      [4, 12],
      [7, 12],
      [13, 4],
      [13, 8],
      [17, 7],
    ],
    pads: [
      [2, 8],
      [5, 11],
      [7, 4],
      [8, 8],
      [11, 4],
      [14, 12],
      [16, 6],
    ],
    start: [9, 13],
    stall: [10, 13],
    guest: [6, 9],
    host: [2, 12],
  },
  {
    name: 'The last crossing',
    home: 5,
    theme: 'ferry',
    watch: 'swan',
    landmark: 'Dusk ferry',
    water: [
      [0, 2, 19, 5],
      [5, 6, 9, 8],
      [0, 6, 2, 13],
      [11, 8, 17, 10],
      [12, 11, 13, 14],
      [18, 6, 19, 14],
    ],
    bridge: [
      [3, 4, 16, 4],
      [4, 5, 4, 6],
      [8, 5, 8, 8],
      [15, 5, 15, 6],
      [14, 8, 14, 10],
      [12, 12, 13, 12],
    ],
    beds: [
      [4, 11, 7, 11],
      [11, 6, 12, 6],
      [15, 12, 16, 12],
    ],
    posts: [
      [3, 8],
      [6, 10],
      [16, 7],
      [10, 10],
      [3, 12],
    ],
    trees: [
      [5, 10],
      [10, 7],
      [16, 13],
    ],
    pads: [
      [4, 7],
      [4, 10],
      [7, 4],
      [8, 9],
      [11, 7],
      [15, 6],
      [15, 11],
    ],
    start: [9, 13],
    stall: [10, 13],
    guest: [6, 7],
    host: [17, 11],
  },
];
function make(m, id) {
  const mark = (list) => list.map((p) => cell(...p));
  const pads = mark(m.pads),
    posts = mark(m.posts),
    trees = mark(m.trees),
    start = cell(...m.start),
    stall = cell(...m.stall),
    host = cell(...m.host),
    guest = cell(...m.guest);
  const lake = rectangles(m.water),
    bridge = rectangles(m.bridge),
    beds = rectangles(m.beds);
  const floor = rectangles([[1, 3, 18, 13]]);
  for (const p of bridge) lake.delete(p);
  for (const p of [...lake, ...beds, ...posts, ...trees, host, guest]) floor.delete(p);
  const connected = new Set([start]);
  for (const p of connected)
    for (const v of Object.values(vectors)) if (floor.has(p + v)) connected.add(p + v);
  for (const p of floor)
    if (!connected.has(p)) {
      floor.delete(p);
      beds.add(p);
    }
  return { ...m, id, posts, trees, pads, start, stall, host, guest, lake, beds, bridge, floor };
}
export const places = locations.map(make);
export function path(m, p, q, closed) {
  if (!m.floor.has(q) || closed?.has(q)) return null;
  if (p === q) return [];
  const back = new Map([[p, null]]);
  for (const from of back.keys()) {
    for (const d of Object.values(vectors)) {
      const to = from + d;
      if (!m.floor.has(to) || back.has(to) || closed?.has(to)) continue;
      back.set(to, from);
      if (to === q) {
        const line = [];
        for (let i = to; i !== p; i = back.get(i)) line.unshift(i);
        return line;
      }
    }
  }
  return null;
}
export function elements(m) {
  const at = (kind, name, i, w = 1, h = 1) => {
    const [x, y] = xy(i);
    return { name, kind, x: x + (1 - w) / 2, y: y + 1 - h, w, h };
  };
  return [
    ...m.pads.map((i, n) => at('target', 'Trail mat ' + (n + 1), i)),
    ...m.trees.map((i) => at('cover', 'Tree', i, 2, 3)),
    ...m.posts.map((i) => at('cover', 'Lamp post', i, 1, 2)),
    ...Array.from(m.beds, (i) => at('bed', 'Wildflower or fence', i)),
    at('keeper', 'Route keeper', m.host, 1, 1.5),
    at('player', 'Player', m.start, 1, 1.5),
    at('domestic', 'Family volunteer', m.stall, 2, 2),
    at('wild', m.watch, m.guest, 2, 2),
    { kind: 'backdrop', name: m.landmark, x: 0, y: 0, w: 20, h: 3 },
  ];
}
