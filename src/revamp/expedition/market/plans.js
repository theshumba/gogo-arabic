// Left door, tall workshop, right door, two covered benches and three
// landing stones. Each local street uses its own setting-out measurements.
export const places = [
  ['Pear Steps press', 'Orchard', 'Press', 'Glasshouse', 'Bakery', 'Basket bench'],
  ['Rain court', 'Palm nursery', 'Rain wheel', 'Boathouse', 'Reed table', 'Mending bench'],
  ['The long shadow', 'Awning shop', 'Sun tower', 'Pottery', 'Well', 'Date stall'],
  ['The steam steps', 'Wood store', 'Steam house', 'Lookout', 'Sledge', 'Felt tent'],
  ['The net walk', 'Sail loft', 'Light station', 'Diving club', 'Net table', 'Fishmonger'],
  ['The red stair', 'Clay yard', 'Tile kiln', 'Glaze shop', 'Drying rack', 'Stamp table'],
  ['Three granaries', 'Barn', 'Windmill', 'Seed store', 'Threshing mat', 'Kitchen'],
  ['The echo stair', 'Map room', 'Lamp lift', 'Mineral office', 'Archive', 'Repair bench'],
  ['The mast garden', 'Silk house', 'Wind tower', 'Flying club', 'Ropewalk', 'Roof garden'],
  ['The second edition', 'Post room', 'Letterpress', 'Paper shop', 'Map table', 'Bindery'],
  ['The short siding', 'Ticket office', 'Gantry', 'Goods shed', 'Rail shop', 'Signal desk'],
  ['The little orbit', 'Seed room', 'Growing dome', 'Cabin', 'Air desk', 'Water table'],
];
const cuts = [
  [4, 13, 22, 21, 5, 6, 13, 20],
  [5, 14, 23, 20, 4, 9, 15, 23],
  [6, 13, 21, 22, 4, 3, 11, 19],
  [4, 12, 20, 22, 6, 6, 14, 21],
  [3, 12, 23, 19, 4, 5, 13, 22],
  [6, 14, 22, 23, 7, 7, 16, 21],
  [5, 13, 21, 19, 5, 4, 10, 22],
  [4, 14, 23, 22, 3, 8, 14, 18],
  [3, 13, 20, 19, 6, 5, 15, 23],
  [6, 14, 21, 21, 5, 4, 12, 18],
  [5, 12, 22, 20, 7, 6, 16, 22],
  [4, 13, 23, 22, 7, 8, 12, 19],
  [5, 14, 21, 22, 6, 3, 13, 23],
  [6, 13, 23, 19, 7, 8, 12, 17],
  [3, 12, 21, 23, 6, 4, 14, 19],
  [3, 14, 22, 20, 3, 5, 11, 23],
  [6, 14, 23, 21, 5, 9, 13, 21],
  [5, 13, 20, 21, 6, 4, 10, 19],
  [4, 12, 22, 22, 4, 7, 15, 20],
  [5, 14, 23, 19, 7, 8, 14, 20],
  [6, 13, 21, 20, 7, 3, 14, 23],
  [4, 12, 23, 21, 3, 8, 13, 22],
  [3, 13, 23, 21, 6, 6, 10, 18],
  [4, 14, 22, 23, 4, 7, 12, 21],
  [5, 13, 22, 20, 6, 5, 13, 21],
];
export const w = 27,
  h = 17,
  screen = [w * 16, h * 16];
export const cell = (x, y) => y * w + x,
  X = (n) => n % w,
  Y = (n) => Math.floor(n / w);
export const center = (n) => [X(n) * 16 + 8, Y(n) * 16 + 8];
const dy = [-1, 0, 1, 0],
  dx = [0, -1, 0, 1];
export const sides = ['up', 'left', 'down', 'right'];
export const points = [
  'West door',
  'North door',
  'East door',
  'Lower right',
  'Lower left',
  'West crossing',
  'Middle crossing',
  'East crossing',
  'Keeper',
];
export function street(world, season, done = 0) {
  const { id, c } = world,
    local = id % 25;
  const order = cuts[local],
    title = places[c][0];
  const stations = order.concat([13]).map((x, i) => {
    const y = i < 3 ? 6 : i < 5 ? 14 : i < 8 ? 9 : 14;
    const name = i < 5 ? places[c][i + 1] : points[i];
    // The drawing uses the top of the entrance stone as the real foot of
    // its building. Only the flagged porches can trigger an interaction.
    const width = i === 1 ? 7 : i < 3 ? 5 : i < 5 ? 5 : i === 8 ? 3 : 1;
    const height = i === 1 ? 6 : i < 3 ? 4 : i < 5 ? 3 : i === 8 ? 2 : 0;
    return {
      x,
      y,
      id: i,
      name,
      n: cell(x, y),
      left: x - (width >> 1),
      top: y - height,
      width,
      height,
    };
  });
  // The verge is part of the map. It never swallows a landing, walkway
  // or door. A planted bed can be approached from below in any season.
  const verges = [],
    border = new Set();
  function line(from, to, y, depth, k) {
    if (to < from) return;
    verges.push({ x: from, y, w: to - from + 1, h: depth, k });
    for (let j = 0; j < depth; j++) for (let i = from; i <= to; i++) border.add(cell(i, y + j));
  }
  const [a, n, z, e, d] = order;
  line(1, a - 2, 6, 1, 0);
  line(a + 2, n - 3, 6, 1, 1);
  line(n + 3, z - 2, 6, 1, 2);
  line(z + 2, 25, 6, 1, 3);
  line(1, d - 3, 11, 3, 4);
  line(d + 3, 10, 12, 2, 5);
  line(16, e - 3, 12, 2, 6);
  line(e + 3, 25, 11, 3, 7);
  const open = new Set(),
    bridge = order.slice(5);
  const wide = bridge[(c + season + local) % 3],
    restored = done === 15;
  for (let y = 6; y <= 15; y++)
    for (let x = 1; x <= 25; x++) {
      if (y === 9 && !bridge.some((a) => Math.abs(x - a) <= (restored || a === wide ? 1 : 0)))
        continue;
      if (stations.some((s) => y >= s.top && y < s.y && x >= s.left && x < s.left + s.width))
        continue;
      if (!border.has(cell(x, y))) open.add(cell(x, y));
    }
  return {
    world,
    local,
    season,
    title,
    stations,
    open,
    bridge,
    wide,
    restored,
    done,
    verges,
    start: stations[8].n,
  };
}
export function next(board, n, i) {
  const p = cell(X(n) + dx[i], Y(n) + dy[i]);
  return board.open.has(p) ? p : n;
}
export const bearing = (a, b) =>
  a < b ? (b - a === 1 ? 'right' : 'down') : a - b === 1 ? 'left' : 'up';
export const stationAt = (board, n) => board.stations.find((p) => p.n === n);
export function approach(board, x, y) {
  for (const s of board.stations) {
    if ((x === s.x && y === s.y) || (y >= s.top && y < s.y && x >= s.left && x < s.left + s.width))
      return s.n;
    if (y === 9 && x >= s.x - 1 && x <= s.x + 1 && s.y === 9) return s.n;
  }
  const at = cell(x, y);
  return board.open.has(at) ? at : -1;
}
export function steps(board, from, to) {
  if (!board.open.has(from) || !board.open.has(to)) return null;
  const prev = new Map([[from, -1]]),
    queue = [from];
  for (const n of queue) {
    if (n === to) {
      let out = [];
      for (let j = to; j !== from; j = prev.get(j)) out.push(j);
      return out.reverse();
    }
    for (let i = 0; i < 4; i++) {
      const k = next(board, n, i);
      if (prev.has(k)) continue;
      prev.set(k, n);
      queue.push(k);
    }
  }
  return null;
}
