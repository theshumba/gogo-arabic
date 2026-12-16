import { terrain, lanes } from './passages.js';
import { yards } from './yards.js';
import { col, pathTo, same } from '../country.js';

export const columns = 28,
  rows = 18;
// Staff occupy the bench, shade house and dispatch desk in turn. Addresses
// mark the step outside, always at the foot of the building.
const plans = [
  [
    'Press Yard',
    'Pear wheel',
    'Store loft',
    'Apple nursery',
    'School post',
    [
      [14, 8],
      [6, 6],
      [21, 13],
      [7, 14],
    ],
    'cut',
  ],
  [
    'The Upper Landing',
    'Fern lift',
    'Reed shed',
    'Grafting beds',
    'Water post',
    [
      [12, 9],
      [21, 6],
      [5, 14],
      [20, 14],
    ],
    'reach',
  ],
  [
    'Copper Wells',
    'Catchment house',
    'Tile court',
    'Shade beds',
    'Salt road inn',
    [
      [16, 9],
      [9, 6],
      [7, 14],
      [23, 13],
    ],
    'pool',
  ],
  [
    'Drift Pass',
    'Snow shelter',
    'Sled yard',
    'Growing frames',
    'Pass office',
    [
      [11, 8],
      [5, 14],
      [19, 6],
      [20, 14],
    ],
    'cut',
  ],
  [
    'Needle Wharf',
    'Sail loft',
    'Sewing yard',
    'Quay garden',
    'Pilot house',
    [
      [14, 9],
      [6, 8],
      [19, 14],
      [22, 6],
    ],
    'pier',
  ],
  [
    'Glaze Steps',
    'Tile kilns',
    'Potters’ yard',
    'Cool house',
    'Cart office',
    [
      [15, 8],
      [23, 13],
      [8, 6],
      [6, 14],
    ],
    'pool',
  ],
  [
    'Sheaf End',
    'Seed mill',
    'Weigh house',
    'Barley strip',
    'Granary',
    [
      [12, 9],
      [5, 6],
      [22, 7],
      [16, 14],
    ],
    'reach',
  ],
  [
    'The Long Echo',
    'Tunnel mouth',
    'Lamp shop',
    'Mushroom trays',
    'Rail post',
    [
      [15, 8],
      [8, 13],
      [21, 14],
      [6, 6],
    ],
    'rail',
  ],
  [
    'Kite Terrace',
    'Wind platform',
    'Cloth bench',
    'Shelter belt',
    'Forecast room',
    [
      [14, 9],
      [7, 14],
      [22, 7],
      [6, 6],
    ],
    'pier',
  ],
  [
    'Evening Arcade',
    'Clock market',
    'Repair shop',
    'Roof allotment',
    'Letter office',
    [
      [12, 8],
      [21, 6],
      [6, 14],
      [20, 13],
    ],
    'cut',
  ],
  [
    'Slip Number Nine',
    'Dock crane',
    'Cable workshop',
    'Dock allotment',
    'Cargo office',
    [
      [16, 8],
      [7, 6],
      [22, 13],
      [6, 14],
    ],
    'rail',
  ],
  [
    'The Sunward Gallery',
    'Glasshouse',
    'Fitting bay',
    'Seed archive',
    'Transit office',
    [
      [13, 8],
      [6, 13],
      [20, 14],
      [22, 6],
    ],
    'reach',
  ],
];
export const ports = plans.map(([name, house, bench, shade, office, addresses, coast], c) => ({
  name,
  addresses,
  names: [house, bench, shade, office],
  coast,
  c,
}));
export function portMap(c) {
  const plan = ports[c];
  const { addresses } = plan;
  const water = new Set(),
    road = new Set(),
    blocks = new Set(),
    crossings = new Set(),
    plants = [];
  const pins = addresses.map(([x, y], i) => ({ x, y, i, name: plan.names[i], span: i ? 1 : 2 }));
  const [[sx, sy], [mx, my]] = lanes[c];
  const start = { x: sx, y: sy },
    mark = { x: mx, y: my };
  const clear = (x, y) =>
    x > 0 && y > 1 && x < columns - 1 && y < rows - 1 && !blocks.has(col(x, y));
  const board = { plan, pins, water, road, blocks, crossings, plants, start, mark, clear };
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < columns; x++) {
      const k = col(x, y);
      const shape = terrain(c, x, y);
      if (shape === 1) {
        water.add(k);
        blocks.add(k);
      }
      if (shape === 2) crossings.add(k);
    }
  for (const { x, y, span } of pins) {
    for (let dx = -span; dx <= span; dx++)
      for (let dy = -2; dy <= 0; dy++) {
        const k = col(x + dx, y + dy);
        water.delete(k);
        crossings.delete(k);
        if (dy < 0) blocks.add(k);
        else {
          blocks.delete(k);
          road.add(k);
        }
      }
  }
  for (const [j, [left, y, w, name, first, after]] of yards[c].entries()) {
    for (let i = left; i < left + w; i++) {
      const k = col(i, y - 1);
      if (blocks.has(k) && !water.has(k)) throw Error('Plot overlaps building ' + name);
      water.delete(k);
      crossings.delete(k);
      blocks.add(k);
    }
    const x = left + Math.floor(w / 2);
    pins.push({ x, y, i: 4 + j, left, w, name, first, after, span: Math.floor(w / 2) });
  }
  for (const { x, y } of [...pins, start, mark]) {
    const k = col(x, y);
    if (water.has(k)) {
      water.delete(k);
      crossings.add(k);
      blocks.delete(k);
    }
  }
  // Draw only the local delivery routes, leaving smaller footpaths to find.
  for (const [a, b] of [
    [start, pins[0]],
    [pins[1], pins[0]],
    [pins[2], pins[0]],
    [pins[0], pins[3]],
    [pins[4], pins[3]],
    [pins[1], pins[5]],
    [mark, pins[0]],
  ]) {
    const path = pathTo(board, a, b);
    if (!path) throw Error('Port lane closed in ' + plan.name);
    for (const { x, y } of path) road.add(col(x, y));
  }
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < columns; x++) {
      const k = col(x, y);
      const hedge = x < 2 || x >= columns - 2 || y <= 2 || y >= rows - 1 || terrain(c, x, y) === 3;
      if (!hedge && (x + 2 * c) % 6 !== 1 && (y + c) % 7 !== 1) continue;
      if (hedge && y > 0 && y < rows - 1 && x > 0 && x < columns - 1 && (x + 2 * y + c) % 4 === 1)
        continue;
      if (
        water.has(k) ||
        crossings.has(k) ||
        road.has(k) ||
        blocks.has(k) ||
        same({ x, y }, start) ||
        same({ x, y }, mark) ||
        pins.some((p) => Math.abs(p.x - x) <= p.span + 1 && Math.abs(p.y - y) <= 2)
      )
        continue;
      if (!hedge && (x * 17 + y * 7 + c) % 4 !== 0) continue;
      plants.push({ x, y });
      blocks.add(k);
    }
  return board;
}
export function atPin(board, at) {
  return board.pins.find((p) => same(p, at));
}
export function destination(board, at) {
  return (
    board.pins.find(
      (p) =>
        (p.w ? at.x >= p.left && at.x < p.left + p.w : Math.abs(p.x - at.x) <= p.span) &&
        p.y >= at.y &&
        p.y - at.y <= (p.w ? 1 : p.i ? 2 : 3)
    ) || at
  );
}
