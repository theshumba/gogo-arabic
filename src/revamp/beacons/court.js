// One compact playing field. The simulation and painter share tile positions.
export const cols = 25,
  rows = 15,
  square = 16;
export const tile = (x, y) => x + y * cols;
export const xy = (p) => [p % cols, Math.floor(p / cols)];
export const rowOf = (p) => Math.floor(p / cols);
export const distance = (a, b) => Math.abs(rowOf(a) - rowOf(b)) + Math.abs((a % cols) - (b % cols));
export const lanes = [
  { name: 'North', word: 'shamal', cell: tile(12, 3) },
  { name: 'Crossing', word: 'maabar', cell: tile(12, 7) },
  { name: 'South', word: 'janub', cell: tile(12, 11) },
];
export const camps = [
  { name: 'West spring', word: 'maa', cell: tile(6, 5), type: 'spring' },
  { name: 'East spring', word: 'maa', cell: tile(18, 9), type: 'spring' },
  { name: 'West market', word: 'suq', cell: tile(6, 9), type: 'market' },
  { name: 'East market', word: 'suq', cell: tile(18, 5), type: 'market' },
];
export const bases = [tile(1, 7), tile(23, 7)];
export const directions = [-cols, 1, cols, -1];
export const frameLength = (1000 * 16) / 60;
export const gameLength = 180;
export const episode = 30;
export const walkable = new Set();
export const palms = [
  [4, 1],
  [20, 1],
  [8, 1],
  [16, 1],
  [4, 14],
  [20, 14],
  [8, 14],
  [16, 14],
];
export const streams = [
  [9, 5],
  [9, 9],
  [13, 5],
  [13, 9],
];
export const water = new Set(
  streams.flatMap(([x, y]) => [tile(x, y), tile(x + 1, y), tile(x + 2, y)])
);
for (let x = 1; x < cols - 1; x++)
  for (let y = 2; y < rows - 1; y++) {
    const point = tile(x, y);
    if (
      !water.has(point) &&
      !palms.some(([a, b]) => tile(a, b) === point) &&
      !lanes.some((l) => l.cell === point)
    )
      walkable.add(point);
  }
const connections = Array.from({ length: cols * rows }, (_, p) =>
  directions.map((d) => p + d).filter((dest) => walkable.has(dest) && distance(p, dest) === 1)
);
export const neighbours = (p) => connections[p] ?? [];
// Leave the stepping stones between lanes neutral. A tile can only belong to
// one tower, and nobody fighting for possession has to stand behind it.
export const plots = lanes.map((l) =>
  [...walkable].filter(
    (cell) =>
      Math.abs(rowOf(cell) - rowOf(l.cell)) <= 1 &&
      Math.abs((cell % cols) - (l.cell % cols)) <= 2 &&
      cell % cols !== l.cell % cols
  )
);
export const siteAt = (cell) => plots.findIndex((p) => p.includes(cell));
export const startCells = (format) =>
  format === 'open'
    ? [tile(6, 7), tile(18, 7), tile(6, 3), tile(18, 11), tile(6, 11), tile(18, 3)]
    : [2, 22].flatMap((x) =>
        (format === 'small' ? [7, 3, 11] : [7, 3, 11, 5, 9]).map((y) => tile(x, y))
      );
const paths = new Map();
export function routeMap(to) {
  if (paths.has(to)) return paths.get(to);
  const q = walkable.has(to) ? [to] : [...neighbours(to)];
  const field = new Map(q.map((p) => [p, 0]));
  for (const cell of q)
    for (const next of neighbours(cell)) {
      if (field.has(next)) continue;
      field.set(next, field.get(cell) + 1);
      q.push(next);
    }
  paths.set(to, field);
  return field;
}
export function stepToward(from, to, occupied, seed, lane = -1) {
  if (from === to || to == null) return from;
  const field = routeMap(to);
  const best = field.get(from);
  if (!best) return from;
  const options = neighbours(from).filter((cell) => !occupied.has(cell) && field.get(cell) < best);
  if (options.length) return options[seed % options.length];
  // A rival may be holding the next tile. Find a clear line to any other free
  // scoring tile, rather than walking back and forth at a busy crossing.
  if (lane < 0 && occupied.has(to)) return from;
  const q = [from],
    first = new Map([[from, from]]);
  for (const current of q)
    for (const neighbour of neighbours(current)) {
      if (first.has(neighbour) || occupied.has(neighbour)) continue;
      const step = current === from ? neighbour : first.get(current);
      if (neighbour === to || (lane >= 0 && plots[lane].includes(neighbour))) return step;
      first.set(neighbour, step);
      q.push(neighbour);
    }
  return from;
}
export const isTarget = (cell) =>
  Number.isInteger(cell) && (walkable.has(cell) || lanes.some((l) => l.cell === cell));
export function alternateTile(lane, from, occupied, index) {
  const choices = plots[lane].filter((p) => !occupied.has(p) || p === from);
  const offset = (p) => (p + index * 13) % 5;
  return (
    choices.sort(
      (a, b) => (routeMap(a).get(from) - routeMap(b).get(from)) * 8 + offset(a) - offset(b)
    )[0] ?? from
  );
}
