// The counter, stock, finishing station, three fitted machines, shelf
// contents, floor plan and bench arrangement are chosen by trade. These
// are real furniture names from the native 48 px homestead catalogue.
import { jobs } from './occupations.js';
import { neighbours } from '../town/town.js';
export const stationNames = [
  'Order book',
  'Stock',
  'Main bench',
  'Partner',
  'Inspection',
  'Dispatch',
  'Break table',
  'Specialist kit',
];
export const stationWords = [
  'kitab',
  'humula',
  'amalWork',
  'fariq',
  'fahs',
  'naql',
  'raha',
  'adah',
];
const inventory = [
  'Dough bench|Pantry rack|Bread barrow|Kitchen island|Fruit crate|Twin hotplate|Loaf,Honey jar,Date plate|0|15730264',
  'Trestle table|Grain hopper|Recipe drawers|Seed drawers|Packing table|Pantry rack|Loaf,Spice box,Letter|3|21743560',
  'Kitchen island|Cold cupboard|Plate rack|Twin hotplate|Stew kettle|Dining table|Water jug,Spice box,Loaf|2|72140356',
  'Tea table|Jam shelves|Sideboard|Tea counter|Fruit crate|Low banquet table|Teapot,Teacup,Date plate|5|61735204',
  'Trestle table|Pantry rack|Cold cupboard|Spice cabinet|Fruit press|Grain hopper|Fruit bowl,Honey jar,Spice box|6|14720365',
  'Dining table|Glazed china case|Plate rack|Kitchen island|Packing table|Round breakfast table|Date plate,Water jug,Fruit bowl|1|12673405',

  'Picnic table|Glass shade|Plant stand|Shelves|Rose arch|Candle mould|Honey jar,Blossom,Candle|4|72651304',
  'Trestle table|Grain hopper|Plant stand|Seed drawers|Basket tower|Roof garden|Leaf pot,Spice box,Fruit bowl|3|72401365',
  'Picnic table|Mint trough|Flower press|Planter steps|Climbing vine|Rose arch|Blossom,Cut roses,Leaf pot|0|14730265',
  'Tea table|Citrus tub|Woven hamper|Water barrel|Fruit crate|Basket tower|Date plate,Fruit bowl,Water jug|5|74201635',
  'Stone pedestal|Water barrel|Courtyard fountain|Water filter|Irrigation wheel|Blue mosaic pool|Pebble tray,Water jug,Glass flask|6|12473605',
  'Folding map desk|Basket of fodder|Reed divider|Olive planter|Water barrel|Letter desk|Book,Water jug,Leaf pot|1|17602345',
  'Trestle table|Peg rail|Basket of yarn|Basket of fodder|Tool rack|Linen press|Spice box,Thread,Cloth roll|2|21743605',
  'Folding map desk|Map cabinet|Lectern|Display easel|Lily basin|Tapestry stand|Scroll,Glass flask,Letter|4|10274365',

  'Carpenter bench|Timber rack|Tool rack|Shelves|Screen|Trestle table|Scroll,Pebble tray,Spice box|3|17243065',
  'Tile bench|Water barrel|Ceramic kiln|Glazed china case|Potter wheel|Tool chest|Water jug,Blue vase,Glass flask|0|12750364',
  'Tailor table|Basket of yarn|Spinning wheel|Drying rack|Dye vat|Tapestry stand|Thread,Cloth roll,Blossom|1|71203465',
  'Tailor table|Peg rail|Drying line|Bolt display|Screen|Basket of yarn|Cloth roll,Thread,Scroll|6|12760534',
  'Carpenter bench|Timber rack|Tile bench|Display easel|Trestle table|Tool rack|Pebble tray,Scroll,Spice box|5|71034256',
  'Tailor table|Bolt display|Peg rail|Basket of yarn|Curtained bed|Linen press|Thread,Cloth roll,Cut roses|4|16230754',
  'Trestle table|Tool rack|Carpenter bench|Tool chest|Tile bench|Tailor table|Spice box,Thread,Scroll|2|20174365',

  'Letter desk|Basket of yarn|Bookcase|Tailor table|Bolt display|Paper screen|Thread,Book,Scroll|1|21704365',
  'Letter desk|Bookcase|Scroll shelves|Book trolley|Recipe drawers|Writing slope|Book,Letter,Ink pot|4|17243605',
  'Desk|Scroll shelves|Writing slope|Pigment mill|Lectern|Letter desk|Ink pot,Scroll,Book|5|24671305',
  'Writing slope|Book trolley|Lectern|Bookcase|Letter desk|Tile bench|Book,Ink pot,Pebble tray|0|17250364',
  'Folding map desk|Bookcase|Lectern|Scroll shelves|Writing slope|Letter desk|Scroll,Book,Letter|6|27140635',
  'Letter desk|Map cabinet|Glazed china case|Display easel|Scroll shelves|Bookcase|Letter,Scroll,Glass flask|3|17264035',
  'Writing slope|Wall of herbs|Flower press|Paper screen|Pigment mill|Display easel|Ink pot,Cut roses,Scroll|2|72130465',

  'Folding map desk|Map cabinet|Display easel|Stone pedestal|Lectern|Floor lantern|Scroll,Shell,Lantern|2|72143065',
  'Tailor table|Bolt display|Drying rack|Weaving loom|Tapestry stand|Tool chest|Cloth roll,Thread,Shell|3|17250634',
  'Carpenter bench|Timber rack|Tool chest|Trestle table|Packing table|Tool rack|Pebble tray,Scroll,Shell|5|17236405',
  'Packing table|Basket tower|Woven hamper|Peg rail|Kitchen island|Travel trunk|Letter,Spice box,Water jug|6|21753064',
  'Picnic table|Travel trunk|Map cabinet|Folding map desk|Stone pedestal|Basket of fodder|Scroll,Water jug,Leaf pot|4|17064235',
  'Letter desk|Scroll shelves|Map cabinet|Recipe drawers|Packing table|Writing slope|Letter,Ink pot,Scroll|0|72104365',
  'Folding map desk|Tool rack|Map cabinet|Carpenter bench|Tile bench|Display easel|Scroll,Ink pot,Pebble tray|1|21043765',

  'Desk|Recipe drawers|Sideboard|Fruit crate|Writing slope|Letter desk|Book,Spice box,Letter|4|17206354',
  'Packing table|Grain hopper|Basket tower|Glazed china case|Fruit crate|Letter desk|Spice box,Date plate,Scroll|5|71046235',
  'Letter desk|Linen press|Travel trunk|Writing slope|Book trolley|Plant stand|Book,Letter,Water jug|6|12763405',
  'Dining table|Linen press|Wardrobe|Peg rail|Tea counter|Letter desk|Teacup,Cloth roll,Letter|1|17620354',
  'Folding map desk|Map cabinet|Display easel|Tile bench|Trestle table|Lectern|Scroll,Ink pot,Pebble tray|0|27106345',
  'Octagonal tea stand|Scroll shelves|Letter desk|Display easel|Writing slope|Bookcase|Scroll,Teacup,Ink pot|2|27143605',
  'Packing table|Cupboard|Travel trunk|Shelves|Woven hamper|Basket tower|Letter,Spice box,Cloth roll|3|12705364',
];
export const shops = inventory.map((line, index) => {
  const [counter, stock, check, a, b, c, decor, layout, order] = line.split('|');
  const job = jobs[index];
  return {
    index,
    layout: Number(layout),
    order: Array.from(order, Number),
    kit: [a, b, c],
    counter,
    stock,
    check,
    decor: decor.split(','),
    job,
  };
});
export const workshopSize = [320, 224];
export const grid = 16,
  cols = 20,
  rows = 14;
export const pos = (x, y) => y * cols + x;
export const xy = (p) => [p % cols, Math.floor(p / cols)];
export const px = (p) => xy(p).map((v) => v * grid);
export const spawn = pos(9, 12);
export const stride = { left: -1, right: 1, up: -cols, down: cols };
export const direction = (n) => Object.keys(stride).find((k) => stride[k] === n);
const plans = [
  [
    [2, 4],
    [9, 4],
    [17, 4],
    [2, 8],
    [10, 8],
    [17, 8],
    [4, 11],
    [15, 11],
  ],
  [
    [3, 4],
    [8, 4],
    [16, 4],
    [3, 7],
    [11, 8],
    [16, 7],
    [5, 11],
    [14, 11],
  ],
  [
    [2, 4],
    [11, 4],
    [16, 4],
    [3, 7],
    [8, 8],
    [16, 8],
    [3, 11],
    [13, 11],
  ],
  [
    [4, 4],
    [10, 4],
    [15, 4],
    [2, 8],
    [12, 8],
    [17, 7],
    [4, 11],
    [16, 11],
  ],
  [
    [2, 4],
    [9, 4],
    [17, 4],
    [5, 7],
    [11, 8],
    [17, 7],
    [2, 11],
    [15, 11],
  ],
  [
    [2, 4],
    [7, 4],
    [16, 4],
    [2, 7],
    [9, 8],
    [15, 7],
    [5, 11],
    [17, 11],
  ],
  [
    [4, 4],
    [10, 4],
    [16, 4],
    [2, 7],
    [8, 8],
    [16, 8],
    [3, 11],
    [14, 11],
  ],
];
const cache = new Map();
export function roomPlan(id, spec = 0) {
  const key = id * 3 + spec;
  if (cache.has(key)) return cache.get(key);
  const shop = shops[id],
    { job, layout, order } = shop;
  const pieces = [
    'Writing slope',
    shop.stock,
    job.bench,
    shop.counter,
    shop.check,
    'Packing table',
    'Tea table',
    shop.kit[spec],
  ];
  const open = new Set(),
    objects = [],
    stations = [];
  for (let y = 3; y < 13; y++) for (let x = 1; x < 19; x++) open.add(pos(x, y));
  for (const [n, [x, y]] of plans[layout].entries()) {
    const k = order[n];
    const st = {
      id: k,
      x,
      y,
      name: stationNames[k],
      word: stationWords[k],
      piece: pieces[k],
      target: pos(x, y + 1),
      tiles: [],
    };
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 0; i++) {
        const p = pos(x + j, y + i);
        open.delete(p);
        st.tiles.push(p);
      }
    stations[k] = st;
    objects.push(st);
  }
  const crew = [];
  for (const k of [0, 3, 5]) {
    const s = stations[k];
    const near = [s.x < 10 ? 2 : -2, s.x < 10 ? -2 : 2];
    const point = near
      .flatMap((n) => [pos(s.x + n, s.y), pos(s.x + n, s.y - 1)])
      .find((p) => open.has(p) && !objects.some((o) => p === o.target));
    if (point == null) continue;
    const actor = neighbours[(id * 39 + k * 71 + spec * 149 + 8) % neighbours.length];
    crew.push({ k, point, actor, dir: point % cols > s.x ? 'left' : 'right' });
    open.delete(point);
  }
  const trinkets = [];
  const seed = shop.index + spec;
  const choices = [
    [1, 10],
    [18, 10],
    [1, 6],
    [18, 6],
    [6, 4],
    [13, 4],
    [1, 12],
    [18, 12],
    [6, 10],
    [13, 10],
    [4, 8],
    [15, 8],
    [7, 4],
    [12, 4],
    [6, 7],
    [13, 7],
    [5, 3],
    [14, 3],
    [7, 11],
    [12, 11],
  ];
  // Keep the working aisles open, and never stand a plant on a target tile.
  for (let n = 0; n < choices.length && trinkets.length < 8; n++) {
    const [x, y] = choices[(n * 7 + seed * 3) % choices.length];
    const p = pos(x, y);
    if (
      !open.has(p) ||
      objects.some((o) => o.target === p) ||
      crew.some((o) => o.point === p - cols)
    )
      continue;
    open.delete(p);
    const reached = new Set([spawn]);
    for (const k of reached)
      for (const d of Object.values(stride)) if (open.has(k + d)) reached.add(k + d);
    if (open.size !== reached.size) {
      open.add(p);
      continue;
    }
    trinkets.push(p);
  }
  const result = { shop, open, objects, stations, crew, spawn, trinkets };
  cache.set(key, result);
  return result;
}
export function route(plan, start, to) {
  if (start === to) return [];
  if (!plan.open.has(to)) return null;
  const links = new Map([[start, null]]);
  for (const p of links.keys())
    for (const d of Object.values(stride)) {
      const q = p + d;
      if (!plan.open.has(q) || links.has(q)) continue;
      links.set(q, p);
      if (q === to) {
        const trail = [];
        for (let k = q; k !== start; k = links.get(k)) trail.unshift(k);
        return trail;
      }
    }
  return null;
}
