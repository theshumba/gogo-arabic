// Each short loop
// has one obvious entrance and landmarks visible from the first square.
export const width = 20,
  height = 12;
export const start = 210;
export const tile = (x, y) => x + y * width;
export const xy = (i) => [i % width, Math.floor(i / width)];
export const distance = (a, b) =>
  Math.abs((a % width) - (b % width)) + Math.abs(Math.floor(a / width) - Math.floor(b / width));
export const features = {
  palm: ['Palm', 'nakhla'],
  rock: ['Rock', 'sakhra'],
  well: ['Well', 'maa'],
  tree: ['Tree', 'shajara'],
  flowers: ['Flowers', 'zahra'],
  sign: ['Sign', 'ishara'],
  garden: ['Garden', 'hadiqa'],
  keeper: ['Keeper', 'riaya'],
  pool: ['Pond', 'maa'],
};
export const clues = ['palm', 'rock', 'well', 'tree', 'flowers', 'sign'];
export const grounds = [
  {
    name: 'The reed beds',
    trees: 'oak',
    light: 'dawn',
    pond: [6, 2, 8, 5],
    falls: true,
    spots: [
      [3, 4],
      [16, 8],
      [2, 7],
      [15, 3],
      [8, 8],
      [5, 9],
      [14, 9],
      [12, 9],
    ],
    homes: [
      [4, 6],
      [15, 6],
    ],
    guests: ['duck', 'frog'],
    hint: 'A pair of webbed prints trail away from the water.',
  },
  {
    name: 'The painted pier',
    trees: 'birch',
    light: 'sunset',
    pond: [11, 1, 8, 7],
    boat: true,
    spots: [
      [6, 5],
      [10, 7],
      [4, 3],
      [2, 8],
      [8, 3],
      [13, 9],
      [5, 9],
      [8, 8],
    ],
    homes: [
      [4, 6],
      [16, 9],
    ],
    guests: ['horse', 'swan'],
    hint: 'Sand still fills the grooves of a horseshoe.',
  },
  {
    name: 'Sandy shallows',
    trees: 'palm',
    light: 'gold',
    pond: [1, 4, 7, 6],
    spots: [
      [8, 6],
      [13, 3],
      [16, 7],
      [3, 2],
      [9, 9],
      [12, 7],
      [15, 3],
      [15, 9],
    ],
    homes: [
      [11, 3],
      [17, 9],
    ],
    guests: ['camel', 'vulture'],
    hint: 'Broad oval marks press into the warm sand.',
  },
  {
    name: 'The outer buoys',
    trees: 'fruit',
    light: 'blue',
    pond: [4, 1, 12, 5],
    boat: true,
    spots: [
      [2, 4],
      [3, 9],
      [17, 4],
      [13, 8],
      [6, 7],
      [16, 8],
      [7, 9],
      [10, 6],
    ],
    homes: [
      [4, 7],
      [17, 6],
    ],
    guests: ['goose', 'mouse'],
    hint: 'The keeper heard honking over the sound of the ferry.',
  },
  {
    name: 'The stone steps',
    trees: 'oak',
    light: 'sunset',
    pond: [11, 2, 7, 5],
    falls: true,
    spots: [
      [17, 8],
      [3, 6],
      [6, 8],
      [7, 3],
      [10, 4],
      [9, 8],
      [3, 3],
      [12, 9],
    ],
    homes: [
      [6, 5],
      [14, 4],
    ],
    guests: ['sheep', 'capybara'],
    hint: 'A wisp of fleece has caught on a slat.',
  },
  {
    name: 'The old ferry',
    trees: 'fruit',
    light: 'dawn',
    pond: [2, 2, 8, 6],
    boat: true,
    spots: [
      [12, 4],
      [5, 9],
      [16, 4],
      [18, 8],
      [10, 7],
      [8, 9],
      [14, 8],
      [12, 6],
    ],
    homes: [
      [12, 8],
      [14, 6],
    ],
    guests: ['cow', 'chicken'],
    hint: 'A split hoof has left a mark in the soft bank.',
  },
];
export const landmarks = [...clues, 'garden', 'keeper'];
function makeMap(g) {
  const [x, y, w, h] = g.pond;
  const solids = new Set(),
    water = [],
    garden = [],
    items = {};
  for (let i = 0; i < width * height; i++) {
    const [a, b] = xy(i);
    if (a === 0 || a === width - 1 || b === 0 || b === height - 1) solids.add(i);
    if (a >= x && a < x + w && b >= y && b < y + h) {
      water.push(i);
      solids.add(i);
    }
  }
  g.spots.forEach(([a, b], i) => {
    const id = landmarks[i];
    const target = tile(a, b);
    solids.add(target);
    items[id] = target;
    if (id === 'well') {
      solids.add(target + 1);
      solids.add(target - width);
      solids.add(target - width + 1);
    }
    if (id === 'garden')
      for (const spot of [target, target + 1, target + width, target + width + 1]) {
        solids.add(spot);
        garden.push(spot);
      }
  });
  const homes = g.homes.map(([a, b]) => tile(a, b));
  homes.forEach((i) => solids.add(i));
  return { ...g, solids, water, garden, items, homes };
}
export const maps = grounds.map(makeMap);
export function atFeature(map, i) {
  if (map.garden.includes(i)) return 'garden';
  if ([map.items.well - width, map.items.well + 1, map.items.well - width + 1].includes(i))
    return 'well';
  if (map.water.includes(i)) return 'pool';
  return landmarks.find((id) => map.items[id] === i);
}
export const neighboursOf = (i) =>
  [i + 1, i + width, i - 1, i - width].filter(
    (j) => j >= 0 && j < width * height && distance(i, j) === 1
  );
// Walk to a square or to an open adjacent square if the requested object is solid.
export function pathTo(map, from, to) {
  if (map.water.includes(to))
    to = map.water
      .filter((t) => neighboursOf(t).some((n) => !map.solids.has(n)))
      .sort((a, b) => distance(a, to) - distance(b, to))[0];
  if (!Number.isInteger(to) || to < 0 || to >= width * height || map.solids.has(from)) return null;
  const goal = map.solids.has(to) ? neighboursOf(to) : [to];
  const previous = new Map([[from, null]]),
    queue = [from];
  for (const i of queue) {
    if (goal.includes(i)) {
      const path = [];
      for (let j = i; j !== from; j = previous.get(j)) path.unshift(j);
      return path;
    }
    for (const j of neighboursOf(i))
      if (!map.solids.has(j) && !previous.has(j)) {
        previous.set(j, i);
        queue.push(j);
      }
  }
  return null;
}
