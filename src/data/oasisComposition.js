// Oasis Village layout: five districts on a 50x36 tile map.
// Coordinates are world tiles (64px on screen, 16px in the art). Visual pieces are
// placed by their bottom-centre in continuous tile units, so a building whose
// `bottom` is 28 stands on the boundary between rows 27 and 28.
// Gameplay IDs, dialogue and rewards stay in zones.js; this file only decides where
// things are and what they look like. scripts/generate-map-from-design.mjs writes
// the Tiled map from oasisTerrain(), so collision always matches these pieces.

export const OASIS_W = 50;
export const OASIS_H = 36;
export const OASIS_SPAWN = { x: 25, y: 19 };
export const OASIS_WORD_SPAWN = { x: 25, y: 17 };
export const OASIS_EXIT_NORTH = [24, 26];
export const OASIS_ENTRIES = { from_library: { x: 25, y: 1 } };

// Art is drawn at 3x (48px per 16px of art) to match the Kenmi palms and props.
const S = 3;
const T = S / 64; // tiles per art pixel (a tile is 64 screen pixels)

// Native sizes of the VectoRaith pieces (public/assets/vectoraith/sizes.json).
const VR = {
  'house-small': [60, 75], tavern: [108, 112], 'fruit-shop': [78, 80], 'big-house': [108, 96],
  'house-b': [76, 77], mosque: [80, 112], minaret: [32, 111], 'shop-2story': [92, 125],
  'house-2story-a': [76, 107], 'house-2story-b': [76, 123], 'fish-shop': [78, 91],
  'arch-big': [80, 60], fountain: [66, 61], 'stall-blue': [46, 45], 'fruit-stall': [38, 18],
  'lamp-post': [13, 46], jars: [32, 16], banner: [16, 61], 'potted-palm': [16, 28],
  bench: [32, 16], signboard: [14, 16], 'water-tub': [14, 15], bucket: [14, 15], hedge: [31, 16],
  'crate-fruit-1': [16, 16], 'crate-fruit-2': [16, 16], 'crate-fruit-3': [16, 16],
  'crate-fruit-4': [16, 16], 'crate-fruit-5': [16, 16], cart: [45, 28], 'cart-covered': [46, 31],
  pillar: [14, 30], signpost: [16, 16], 'bunting-1': [46, 10], 'bunting-2': [46, 10],
  jetty: [28, 54], boat: [62, 26], 'net-rack': [38, 29], 'fish-rack': [30, 43],
};

// ---------------------------------------------------------------------------
// Ground: roads and the pool. Rectangles are inclusive tile ranges.
// ---------------------------------------------------------------------------
const COBBLE = [
  [24, 0, 26, 11],   // north road from the Ancient Library
  [18, 12, 32, 20],  // the well square
  [3, 15, 17, 18],   // souk street
  [12, 19, 13, 27],  // lane from the souk down to the houses
  [3, 28, 26, 29],   // residential lane
  [24, 21, 26, 27],  // south road from the square
  [27, 30, 39, 31],  // caravan road
  [36, 32, 39, 34],  // under the caravan gate
  [33, 17, 41, 18],  // path from the square to the jetty
];
const POOL = [37, 9, 46, 15];
const JETTY_WATER = [[41, 14], [41, 15]]; // water tiles the jetty covers (walkable)
const GRASS = [[35, 9], [47, 10], [35, 14], [43, 16], [45, 16], [33, 3], [44, 4], [20, 22], [1, 22]];

const inRect = (x, y, [x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
export const isOasisWater = (x, y) => inRect(x, y, POOL);
const isCobble = (x, y) => COBBLE.some(r => inRect(x, y, r));

// ---------------------------------------------------------------------------
// Buildings: [piece, left, bottom, id?]. The id names the door interactable.
// Left edges are chosen so every door lands in the middle of a tile.
// ---------------------------------------------------------------------------
const DOOR_X = { 'house-small': 21, 'house-b': 21, tavern: 54 };
const BUILDINGS = [
  // The small souk, facing the street
  ['fruit-shop', 3.2, 15], ['shop-2story', 7.4, 15], ['fish-shop', 12.2, 15],
  // The well square
  ['house-2story-a', 18.4, 12], ['mosque', 28.4, 12], ['minaret', 32.6, 12],
  // Residential lanes, north row (doors on the lane)
  ['house-small', 3.516, 28, 'door-scholar-house'], ['big-house', 6.6, 28],
  ['house-b', 14.516, 28, 'door-merchant-house'], ['house-small', 18.8, 28],
  // Residential lanes, south row (backs to the lane)
  ['house-b', 3.4, 35], ['house-small', 8.2, 35], ['house-b', 14.4, 35], ['house-small', 19, 35],
  // The caravan gate: adventurers' guild and the gate itself
  ['tavern', 27.97, 27, 'door-oasis-guild'], ['arch-big', 36.1, 35],
];

// ---------------------------------------------------------------------------
// Props. vr(piece, centreX, bottom, extra) and kenmi(key, centreX, bottom, extra).
// `block` marks the tile under the prop's foot as solid.
// ---------------------------------------------------------------------------
const vr = (piece, x, y, extra = {}) => ({ piece, x, y, ...extra });
const kenmi = (key, x, y, extra = {}) => ({ key: `kenmi-${key}`, x, y, ...extra });
const palm = (x, y, small = false) => kenmi(`desert-props-palm-tree-${small ? 2 : 1}`, x, y, { cropIndex: 0, block: true });

const PALMS = [
  // Belt round the edges
  [1.5, 3], [1.5, 7, 1], [1.5, 11], [1.5, 14.5, 1], [1.5, 26], [1.2, 29.5, 1],
  [48.5, 18], [48.5, 21.5, 1], [48.5, 25], [48.5, 28.5, 1], [48.5, 32], [44.5, 34.8, 1], [41.5, 34.8],
  [34.5, 34.8, 1], [31.5, 34.8], [23.5, 34.8, 1],
  // The palm grove north of the pool
  [34.5, 3], [37.5, 2.5, 1], [40.5, 3], [43.5, 2.5, 1], [46.5, 3],
  [36, 6], [39, 5.5, 1], [42, 6], [45, 5.5, 1], [48, 6.5],
  // Round the pool
  [36.2, 9.5, 1], [47.8, 9.5], [36, 15.5], [47.8, 14.5, 1], [38.5, 8.3, 1], [44.5, 8.3],
  // Framing the north road and the square
  [22.5, 2.5], [28.5, 2.5, 1], [22.5, 9.5, 1], [17.5, 11.5], [17, 21.5, 1], [33.5, 21],
];

const PROPS = [
  // --- The well square ---
  vr('fountain', 25.5, 15.5, { blockRect: [24, 13, 26, 15] }),
  kenmi('base-outdoor-decoration-well', 20.5, 14.9, { block: true }),
  vr('lamp-post', 18.6, 13), vr('lamp-post', 32.4, 13.2), vr('lamp-post', 18.6, 20.8), vr('lamp-post', 32.4, 20.8),
  vr('bench', 21.5, 18.6), vr('bench', 29.5, 18.6),
  vr('potted-palm', 29.5, 12.4), vr('potted-palm', 31.3, 12.4), vr('potted-palm', 19.8, 12.4),
  vr('signpost', 27.5, 21), vr('jars', 22.6, 12.4),
  // --- The small souk ---
  vr('stall-blue', 5, 21, { block: true }), vr('fruit-stall', 13.9, 15.5),
  vr('crate-fruit-1', 3.6, 21.6), vr('crate-fruit-2', 4.5, 21.8), vr('crate-fruit-3', 6.6, 22.4),
  vr('crate-fruit-4', 10.9, 21.8), vr('crate-fruit-5', 9.4, 22.3), vr('jars', 11, 23.3),
  vr('crate-fruit-2', 8.5, 15.4), vr('crate-fruit-4', 9.5, 15.4), vr('jars', 4.3, 15.4),
  vr('bunting-1', 5.3, 16.6, { depth: 20000 }), vr('bunting-2', 9.6, 16.8, { depth: 20000 }),
  vr('bunting-1', 14, 16.6, { depth: 20000 }),
  vr('banner', 17.5, 14.9), vr('banner', 17.5, 20.3),
  kenmi('desert-props-desert-rugs', 7.5, 22.4, { cropIndex: 2 }),
  kenmi('desert-props-desert-pots-sacks', 12, 14.9, { cropIndex: 1 }),
  kenmi('desert-props-desert-pots-sacks', 2.6, 20.4, { cropIndex: 3 }),
  vr('cart', 15.8, 22.6, { block: true }),
  // --- Residential lanes ---
  vr('potted-palm', 3.4, 28.1), vr('potted-palm', 16.7, 28.1), vr('water-tub', 12.6, 26.6),
  vr('bucket', 11.5, 27.9), vr('hedge', 22.5, 28.1), vr('hedge', 8.6, 30.8),
  kenmi('desert-props-desert-pots-sacks', 21.2, 30.6, { cropIndex: 0 }),
  kenmi('desert-props-desert-pots-sacks', 13.5, 30.5, { cropIndex: 4 }),
  kenmi('base-outdoor-decoration-water-troughs', 11.8, 34.3, { frame: [32, 16, 16, 16] }),
  kenmi('base-outdoor-decoration-hay-bales', 13.3, 34.4, { frame: [16, 0, 32, 16] }),
  // --- The pool and palm grove ---
  vr('jetty', 41.5, 16.35, { depth: 0.6 }),
  vr('boat', 44, 12.9, { depth: 0.6 }),
  vr('net-rack', 38.4, 17.1, { block: true }), vr('fish-rack', 45.5, 17.6, { block: true }),
  kenmi('desert-props-outdoor-decor-animations-desert-grass-1-anim', 36.5, 10.6),
  kenmi('desert-props-outdoor-decor-animations-desert-grass-2-anim', 47.2, 11.8),
  kenmi('desert-props-outdoor-decor-animations-desert-grass-3-anim', 36.2, 14.4),
  kenmi('desert-props-outdoor-decor-animations-desert-grass-1-anim', 44.2, 17.4),
  kenmi('desert-props-outdoor-decor-animations-desert-grass-2-anim', 33.6, 4.2),
  kenmi('desert-props-fallen-palm-leaves', 41, 7.4),
  kenmi('desert-props-fallen-palm-leaves', 35.2, 7.8),
  // --- The caravan gate ---
  kenmi('base-buildings-buildings-tent-tent-big', 39, 25, { blockRect: [38, 22, 39, 24] }),
  kenmi('base-buildings-buildings-tent-tent-big', 43.6, 24.6, { blockRect: [42, 22, 44, 23] }),
  kenmi('base-outdoor-decoration-water-troughs', 40.7, 28, { frame: [16, 0, 32, 16], block: true }),
  kenmi('base-outdoor-decoration-hay-bales', 45.2, 24.6, { frame: [16, 0, 32, 16], block: true }),
  kenmi('base-outdoor-decoration-hay-bales', 46.4, 25.4, { frame: [0, 0, 16, 16] }),
  kenmi('desert-props-fire-pit', 34.6, 24.4, { frames: { w: 16, h: 16, row: 0, col: 1, count: 6, rate: 8 } }),
  kenmi('desert-props-desert-rugs', 34.8, 25.6, { cropIndex: 4 }),
  kenmi('desert-props-water-sack-on-stick', 36.2, 24),
  kenmi('desert-props-desert-pots-sacks', 36.4, 25.3, { cropIndex: 2 }),
  kenmi('desert-props-desert-pots-sacks', 46, 29.6, { cropIndex: 1 }),
  vr('cart-covered', 45.2, 32.3, { block: true }), vr('cart', 33.6, 33.2, { block: true }),
  vr('jars', 28.3, 29.3),
  kenmi('desert-props-cactus', 27.6, 33.6, { cropIndex: 6 }), kenmi('desert-props-desert-rocks', 29.4, 33.4, { cropIndex: 2 }),
  kenmi('desert-props-acacia-tree', 45.5, 20.8, { cropIndex: 0, block: true }),
  kenmi('desert-props-desert-bones', 46.4, 33.6, { cropIndex: 1 }),
  // --- The old ruins (north-west) ---
  kenmi('desert-temple-desert-obelisk-1', 4.5, 5.2, { block: true }),
  kenmi('desert-temple-desert-obelisk-2', 11, 4.6, { block: true }),
  kenmi('desert-temple-desert-obelisk-small-1', 7, 8.2, { block: true }),
  kenmi('desert-temple-desert-obelisk-small-2', 13.2, 8, { block: true }),
  kenmi('desert-temple-desert-obelisk-small-1', 8, 4.4, { block: true }),
  kenmi('desert-temple-desert-obelisk-small-2', 3, 9.4, { block: true }),
  kenmi('desert-props-desert-rocks', 9, 3.4, { cropIndex: 2 }),
  kenmi('desert-props-desert-rocks', 14.3, 5.2, { cropIndex: 2 }),
  kenmi('desert-props-desert-rocks', 5.8, 9.6, { cropIndex: 2 }),
  kenmi('desert-props-desert-bones', 6.2, 2.8, { cropIndex: 2 }),
  kenmi('desert-props-desert-bones', 14.8, 2.6, { cropIndex: 0 }),
  kenmi('desert-props-dead-tree', 16.4, 6, { block: true }),
  kenmi('desert-props-cactus', 2.6, 12.5, { cropIndex: 3 }),
  kenmi('desert-props-acacia-tree', 20, 6.8, { cropIndex: 0, block: true }),
];

// Animals, animated from their Kenmi sheets (frame size, row, frame count).
const CAMEL = 'kenmi-desert-animals-camel-camel';
const CHICKEN = 'kenmi-base-animals-chicken-chicken';
const ANIMALS = [
  { key: `${CAMEL}-1`, x: 39.2, y: 27.3, frames: { w: 48, h: 32, row: 2, count: 10, rate: 5 } },
  { key: `${CAMEL}-2`, x: 43.4, y: 27.1, flipX: true, frames: { w: 48, h: 32, row: 2, count: 10, rate: 4, start: 5 } },
  { key: `${CAMEL}-3`, x: 42.6, y: 30.6, frames: { w: 48, h: 32, row: 7, count: 8, rate: 3 } },
  { key: `${CAMEL}-1`, x: 38.5, y: 22.8, flipX: true, frames: { w: 48, h: 32, row: 0, count: 2, rate: 1.5 } },
  { key: `${CHICKEN}-01`, x: 11.6, y: 31.6, frames: { w: 32, h: 32, row: 2, count: 8, rate: 6 } },
  { key: `${CHICKEN}-02`, x: 12.8, y: 32.9, flipX: true, frames: { w: 32, h: 32, row: 2, count: 8, rate: 5, start: 3 } },
  { key: `${CHICKEN}-03`, x: 10.6, y: 33.4, frames: { w: 32, h: 32, row: 0, count: 2, rate: 2 } },
  { key: `${CHICKEN}-01`, x: 22.4, y: 25.6, flipX: true, frames: { w: 32, h: 32, row: 2, count: 8, rate: 6, start: 4 } },
];

export const OASIS_RIPPLES = [[39.5, 11.2, 0], [43.5, 14.2, 3], [45.2, 10.4, 6], [38.6, 14, 2], [41.8, 9.9, 5], [40.2, 12.6, 7]];

// ---------------------------------------------------------------------------
// Gameplay positions (tile coordinates). Door positions come from the buildings.
// ---------------------------------------------------------------------------
const doorTile = ([piece, left, bottom]) => [Math.floor(left + DOOR_X[piece] * T), bottom];

export const OASIS_POSITIONS = {
  'guide-amira': [23, 17], 'scholar-yusuf': [7, 29], 'merchant-fatima': [10, 20], 'student-khalid': [32, 28],
  'sign-oasis': [23, 4], 'sign-market': [16, 19], 'sign-study': [3, 29],
  'bookshelf-scholar': [6, 28], 'bookshelf-student': [27, 28],
  'chest-ruins': [9, 6], 'chest-hidden': [2, 33],
  'fountain-oasis-1': [27, 15], 'lantern-oasis-1': [23, 7], 'lantern-oasis-2': [27, 7],
  'statue-oasis-1': [5, 7], 'stall-oasis-1': [8, 20], 'barrel-oasis-1': [7, 21], 'pot-oasis-1': [11, 20],
  'crate-oasis-1': [34, 27], 'painting-oasis-1': [5, 28], 'barrel-oasis-2': [17, 28],
  'lantern-oasis-3': [29, 28], 'pot-oasis-2': [35, 28],
  'inscription-oasis-1': [2, 31], 'inscription-oasis-2': [20, 16], 'inscription-oasis-3': [3, 20],
  ...Object.fromEntries(BUILDINGS.filter(b => b[3]).map(b => [b[3], doorTile(b)])),
};

// Interactables whose default marker would be wrong here get their own look.
// 'hidden' keeps the interaction but draws nothing (the fountain is a building-sized piece).
export const OASIS_INTERACTABLE_SPRITES = {
  'fountain-oasis-1': 'hidden',
  'sign-oasis': { key: 'vr-signpost' }, 'sign-market': { key: 'vr-signpost' }, 'sign-study': { key: 'vr-signpost' },
  'bookshelf-scholar': { key: 'vr-signboard' }, 'bookshelf-student': { key: 'vr-signboard' },
  'lantern-oasis-1': { key: 'vr-lamp-post' }, 'lantern-oasis-2': { key: 'vr-lamp-post' },
  'lantern-oasis-3': { key: 'vr-lamp-post' }, 'stall-oasis-1': { key: 'vr-fruit-stall' },
  'painting-oasis-1': { key: 'vr-banner' },
};

export const OASIS_GATHERING_POSITIONS = {
  spot_oasis_herbs_01: [47, 13], spot_oasis_herbs_02: [35, 4], spot_oasis_water_01: [41, 14],
  spot_oasis_papyrus_01: [36, 12], spot_oasis_herbs_03: [22, 31], spot_oasis_animal_01: [12, 32],
  spot_oasis_ore_01: [12, 4],
};

export const OASIS_STEP_TRIGGERS = {
  'oasis-welcome': { x: 24, y: 18, width: 3, height: 1 },
  'marketplace-hint': { x: 17, y: 15, width: 1, height: 4 },
  'ruins-echo': { x: 7, y: 10, width: 4, height: 1 },
};

export const OASIS_SUB_AREAS = [
  { id: 'well-square', name: 'The Well Square', nameArabic: 'ساحة البئر', x: 18, y: 12, width: 15, height: 9 },
  { id: 'market-square', name: 'The Souk', nameArabic: 'السوق', x: 2, y: 11, width: 16, height: 12 },
  { id: 'oasis-shore', name: 'Oasis Shore', nameArabic: 'شاطئ الواحة', x: 33, y: 2, width: 16, height: 17 },
  { id: 'residential', name: 'Residential Quarter', nameArabic: 'الحي السكني', x: 2, y: 23, width: 22, height: 12 },
  { id: 'caravan-gate', name: 'The Caravan Gate', nameArabic: 'بوابة القوافل', x: 27, y: 21, width: 22, height: 14 },
  { id: 'ruins', name: 'Ancient Ruins', nameArabic: 'الأطلال القديمة', x: 2, y: 1, width: 16, height: 10 },
];

export function placeOasisContracts(items, positions = OASIS_POSITIONS) {
  return items.map((item) => {
    const placed = positions[item.id] ? { ...item, x: positions[item.id][0], y: positions[item.id][1] } : item;
    return OASIS_INTERACTABLE_SPRITES[item.id] ? { ...placed, sprite: OASIS_INTERACTABLE_SPRITES[item.id] } : placed;
  });
}

// ---------------------------------------------------------------------------
// Runtime objects for MapLoader.placeObjects. x/y are offset by half a tile
// because placeObjects centres on a tile; with footAnchor the y is the foot.
// ---------------------------------------------------------------------------
const hash = (x, y) => ((x * 73856093) ^ (y * 19349663)) >>> 0;

function toObject(p) {
  const { piece, key, x, y, ...rest } = p;
  delete rest.block;
  delete rest.blockRect;
  return { key: piece ? `vr-${piece}` : key, x: x - 0.5, y: y - 0.5, renderScale: S, footAnchor: true, collide: false, ...rest };
}

function buildingRect([piece, left, bottom]) {
  const [w, h] = VR[piece];
  return { x0: left, x1: left + w * T, y0: bottom - h * T, y1: bottom };
}

export function composeOasisObjects() {
  const objects = [];
  for (const b of BUILDINGS) {
    const r = buildingRect(b);
    objects.push(toObject({ piece: b[0], x: (r.x0 + r.x1) / 2, y: r.y1 }));
  }
  for (const [x, y, small] of PALMS) objects.push(toObject(palm(x, y, small)));
  for (const p of PROPS) objects.push(toObject(p));
  for (const a of ANIMALS) objects.push(toObject(a));
  objects.push(...groundDressing());
  return objects;
}

// Sparse tufts and stones on open sand, deterministic so every load looks the same.
function groundDressing() {
  const { collision } = oasisTerrain();
  const taken = new Set();
  const mark = (x0, y0, x1, y1) => {
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) taken.add(`${x},${y}`);
  };
  for (const b of BUILDINGS) { const r = buildingRect(b); mark(r.x0 - 1, r.y0, r.x1, r.y1); }
  for (const [x, y] of PALMS) mark(x - 1.5, y - 2, x + 1, y);
  for (const p of [...PROPS, ...ANIMALS]) mark(p.x - 1.5, p.y - 1.5, p.x + 1, p.y);
  for (const [x, y] of [...Object.values(OASIS_POSITIONS), ...Object.values(OASIS_GATHERING_POSITIONS)]) mark(x - 1, y - 1, x + 1, y + 1);
  for (const [x, y] of GRASS) mark(x, y, x + 1, y + 1);
  const out = [];
  for (let y = 2; y < OASIS_H - 1; y++) {
    for (let x = 2; x < OASIS_W - 1; x++) {
      const h = hash(x, y);
      if (h % 100 >= 9 || taken.has(`${x},${y}`) || collision[y * OASIS_W + x]) continue;
      if (isCobble(x, y) || isOasisWater(x, y) || isCobble(x, y + 1) || isOasisWater(x, y + 1)) continue;
      const nearWater = [[0, -2], [0, 2], [-2, 0], [2, 0]].some(([dx, dy]) => isOasisWater(x + dx, y + dy));
      const pick = h % 7;
      const px = x + ((h >> 8) % 10) / 10, py = y + 1 - ((h >> 12) % 5) / 10;
      if (nearWater || pick < 3) {
        out.push(toObject(kenmi('desert-props-desert-grass-props', px, py, { cropIndex: pick % 3, renderScale: 2 })));
      } else if (pick < 5) {
        out.push(toObject(kenmi('desert-props-dead-bush', px, py, { cropIndex: pick % 2, renderScale: 2 })));
      } else {
        out.push(toObject(kenmi('desert-props-desert-rocks', px, py, { cropIndex: [0, 1, 3][h % 3], renderScale: 2 })));
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Terrain for the Tiled map: ground codes (0 sand, 1 cobble, 2 water), grass
// patches, and the collision grid. Buildings block their whole footprint except
// the top row of roof, so the player can pass just behind a building.
// ---------------------------------------------------------------------------
export function oasisTerrain() {
  const ground = new Uint8Array(OASIS_W * OASIS_H);
  const collision = new Uint8Array(OASIS_W * OASIS_H);
  const at = (x, y) => y * OASIS_W + x;
  const block = (x, y) => { if (x >= 0 && y >= 0 && x < OASIS_W && y < OASIS_H) collision[at(x, y)] = 1; };
  for (let y = 0; y < OASIS_H; y++) {
    for (let x = 0; x < OASIS_W; x++) {
      if (isOasisWater(x, y)) { ground[at(x, y)] = 2; block(x, y); } else if (isCobble(x, y)) ground[at(x, y)] = 1;
      const edge = x === 0 || y === 0 || x === OASIS_W - 1 || y === OASIS_H - 1;
      if (edge && !(y === 0 && x >= OASIS_EXIT_NORTH[0] && x <= OASIS_EXIT_NORTH[1])) block(x, y);
    }
  }
  for (const [x, y] of JETTY_WATER) collision[at(x, y)] = 0;
  for (const b of BUILDINGS) {
    const r = buildingRect(b);
    for (let y = Math.ceil(r.y0 + 0.5); y < r.y1; y++) {
      for (let x = Math.floor(r.x0 + 0.25); x < Math.ceil(r.x1 - 0.25); x++) block(x, y);
    }
  }
  // The caravan arch: solid pillars, open passage.
  collision[at(37, 33)] = 0; collision[at(38, 33)] = 0; collision[at(37, 34)] = 0; collision[at(38, 34)] = 0;
  for (const [x, y] of PALMS) block(Math.floor(x), Math.ceil(y) - 1);
  for (const p of PROPS) {
    if (p.block) block(Math.floor(p.x), Math.ceil(p.y) - 1);
    if (p.blockRect) { const [x0, y0, x1, y1] = p.blockRect; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) block(x, y); }
  }
  return { ground, collision, grass: GRASS.filter(([x, y]) => !isOasisWater(x, y) && !isCobble(x, y)) };
}
