// A suite fills a 48 px plot. Its centre and two independently useful side
// pieces are chosen by name. The order of existing rows is a save contract.
export const suiteOffset = 10000;
const build = (rows) =>
  rows.map(([title, use, material, slots = 0], id) => ({ title, use, material, slots, id }));

export const wings = {
  lamps: build([
    ['Tripod lamp', 'light', 'Beeswax'],
    ['Glass chimney', 'light', 'Glass'],
    ['Tall paper light', 'light', 'Paper'],
    ['Chain lantern', 'light', 'Cord'],
    ['Reading light', 'light', 'Glass'],
    ['Tea lights', 'light', 'Beeswax'],
    ['Floor globe', 'light', 'Glass'],
    ['Copper lantern', 'light', 'Beeswax'],
  ]),
  linen: build([
    ['Bedside chest', 'pack', 'Boards'],
    ['Folded towels', 'dress', 'Cloth'],
    ['Hanging coat', 'dress', 'Cloth'],
    ['Bedding roll', 'pack', 'Fibre'],
    ['Slipper shelf', 'dress', 'Timber'],
    ['Linen ladder', 'dress', 'Cord'],
    ['Covered basket', 'pack', 'Reed'],
    ['Sash rack', 'palette', 'Fibre'],
  ]),
  tea: build([
    ['Mint pot', 'herb', 'Clay'],
    ['Coffee urn', 'tea', 'Glass'],
    ['Low tea tray', 'tea', 'Timber'],
    ['Glass dispenser', 'tea', 'Glass'],
    ['Cup tower', 'tea', 'Clay'],
    ['Honey stand', 'food', 'Beeswax'],
    ['Date platter', 'food', 'Reed'],
    ['Tea caddy', 'tea', 'Boards'],
  ]),
  pantry: build([
    ['Tall crock', 'food', 'Clay'],
    ['Bread bin', 'bake', 'Boards'],
    ['Spoon hooks', 'cook', 'Timber'],
    ['Bottle shelf', 'food', 'Glass'],
    ['Flour barrel', 'food', 'Boards'],
    ['Stack of jars', 'food', 'Clay'],
    ['Apricot rack', 'Rack', 'Cord'],
    ['Fruit basket', 'food', 'Reed'],
  ]),
  desk: build([
    ['Scroll tube', 'read', 'Paper'],
    ['Dictionary shelf', 'read', 'Boards'],
    ['Inkwell stand', 'read', 'Glass'],
    ['Letter box', 'ornament', 'Timber'],
    ['Stack of books', 'read', 'Paper'],
    ['Classroom slate', 'ornament', 'Stone'],
    ['Print folio', 'album', 'Fibre'],
    ['Wall calendar', 'album', 'Paper'],
  ]),
  plants: build([
    ['Rose vase', 'petals', 'Clay'],
    ['Hanging mint', 'herb', 'Cord'],
    ['Orange tub', 'fruit', 'Timber'],
    ['Aster urn', 'petals', 'Petals'],
    ['Herb tower', 'herb', 'Boards'],
    ['Flower ladder', 'petals', 'Timber'],
    ['Mint trough', 'herb', 'Reed'],
    ['Climbing roses', 'petals', 'Cord'],
  ]),
  tools: build([
    ['Carving tools', 'Bench', 'Timber'],
    ['Spindle stand', 'Loom', 'Fibre'],
    ['Turned bobbins', 'Loom', 'Cord'],
    ['Mallet block', 'Bench', 'Timber'],
    ['Brush crock', 'palette', 'Clay'],
    ['Workshop trunk', 'store', 'Boards'],
    ['Sample ladder', 'craft', 'Reed'],
    ['Hand grinder', 'Mill', 'Stone'],
  ]),
  water: build([
    ['Well bucket', 'water', 'Cord'],
    ['Spouted jar', 'water', 'Clay'],
    ['Rain butt', 'water', 'Boards'],
    ['Watering can', 'water', 'Stone'],
    ['Wash bowl', 'water', 'Clay'],
    ['Reed filter', 'water', 'Reed'],
    ['Drip tank', 'water', 'Glass'],
    ['Hand pump', 'water', 'Stone'],
  ]),
  store: build([
    ['Open crate', 'store', 'Boards'],
    ['Travel case', 'journey', 'Cloth'],
    ['Spare boards', 'store', 'Timber'],
    ['High locker', 'pack', 'Boards'],
    ['Market sacks', 'sell', 'Fibre'],
    ['Basket stand', 'pack', 'Reed'],
    ['Reed rolls', 'store', 'Reed'],
    ['Seed box', 'seeds', 'Timber'],
  ]),
  street: build([
    ['Sale notice', 'sell', 'Paper'],
    ['Route marker', 'journey', 'Timber'],
    ['Street clock', 'journey', 'Glass'],
    ['Parcel post', 'sell', 'Boards'],
    ['Luggage stack', 'journey', 'Cloth'],
    ['Produce scales', 'sell', 'Stone'],
    ['Orchard sign', 'garden', 'Timber'],
    ['Meadow fence', 'ranch', 'Reed'],
  ]),
};

export const roomsOfWork = [
  [
    'Bed alcoves',
    'beds',
    'lamps',
    'linen',
    [
      ['Palm canopy', 'sleep', 'Cloth'],
      ['Chest bed', 'sleep', 'Boards'],
      ['Reading cot', 'sleep', 'Timber'],
      ['Curtain bunk', 'sleep', 'Cloth'],
      ['Reed sleeper', 'sleep', 'Reed'],
      ['Twin pillows', 'sleep', 'Fibre'],
      ['Fan headboard', 'sleep', 'Boards'],
      ['Garden awning', 'sleep', 'Cord'],
    ],
  ],
  [
    'Lounges',
    'lounge',
    'tea',
    'lamps',
    [
      ['Corner divan', 'rest', 'Cloth'],
      ['Rocking bench', 'rest', 'Timber'],
      ['Nest chair', 'rest', 'Reed'],
      ['Hanging swing', 'rest', 'Cord'],
      ['Twin stools', 'rest', 'Boards'],
      ['Round settee', 'rest', 'Fibre'],
      ['Carved settle', 'rest', 'Timber'],
      ['Floor cushions', 'rest', 'Cloth'],
    ],
  ],
  [
    'Dining corners',
    'dining',
    'pantry',
    'tea',
    [
      ['Picnic trestle', 'serve', 'Timber', 2],
      ['Round tray', 'serve', 'Clay', 2],
      ['Breakfast counter', 'serve', 'Boards', 2],
      ['Tile pedestal', 'serve', 'Tile', 2],
      ['Serving cart', 'serve', 'Timber', 2],
      ['Low feast table', 'serve', 'Reed', 2],
      ['Supper booth', 'serve', 'Cloth', 2],
      ['Courtyard buffet', 'serve', 'Boards', 2],
    ],
  ],
  [
    'Reading corners',
    'study',
    'lamps',
    'desk',
    [
      ['Open atlas', 'read', 'Paper'],
      ['Pupil desk', 'read', 'Boards', 2],
      ['Secretary', 'album', 'Timber'],
      ['Rotating library', 'read', 'Boards'],
      ['Copy stand', 'read', 'Fibre'],
      ['Practice board', 'ornament', 'Stone'],
      ['Writing table', 'read', 'Timber', 2],
      ['Map easel', 'album', 'Cord'],
    ],
  ],
  [
    'Dressing rooms',
    'closet',
    'linen',
    'desk',
    [
      ['Arched mirror', 'dress', 'Glass'],
      ['Rails and drawers', 'dress', 'Boards'],
      ['Painted screen', 'palette', 'Cloth'],
      ['Seamstress bench', 'Loom', 'Timber'],
      ['Clothes line', 'dress', 'Cord'],
      ['Lattice doors', 'dress', 'Reed'],
      ['Ribbon display', 'palette', 'Fibre'],
      ['Wardrobe alcove', 'dress', 'Timber'],
    ],
  ],
  [
    'Hearths',
    'hearth',
    'water',
    'pantry',
    [
      ['Domed bread oven', 'Oven', 'Bricks'],
      ['Soup stove', 'cook', 'Stone'],
      ['Tile cooktop', 'Hob', 'Tile'],
      ['Dairy bench', 'Churn', 'Timber'],
      ['Baking shelf', 'bake', 'Boards'],
      ['Jam kettle', 'Hob', 'Clay'],
      ['Oil press', 'Press', 'Boards'],
      ['Cool pantry', 'food', 'Stone'],
    ],
  ],
  [
    'Maker spaces',
    'shop',
    'store',
    'tools',
    [
      ['Clay kiln', 'Kiln', 'Bricks'],
      ['Hand loom', 'Loom', 'Timber'],
      ['Carving bench', 'Bench', 'Boards'],
      ['Drying cabinet', 'Rack', 'Reed'],
      ['Spindle wheel', 'Loom', 'Fibre'],
      ['Stone grinder', 'Mill', 'Stone'],
      ['Workshop press', 'Press', 'Boards'],
      ['Folding worktop', 'craft', 'Timber', 2],
    ],
  ],
  [
    'Growing corners',
    'plants',
    'plants',
    'water',
    [
      ['Orange courtyard', 'fruit', 'Clay'],
      ['Spring border', 'petals', 'Reed'],
      ['Tiered mint bed', 'herb', 'Boards'],
      ['Seedling frame', 'seeds', 'Glass'],
      ['Hive stand', 'bees', 'Beeswax'],
      ['Lily fountain', 'water', 'Stone'],
      ['Rose arbor', 'petals', 'Cord'],
      ['Grove path', 'garden', 'Timber'],
    ],
  ],
  [
    'Market stalls',
    'stall',
    'street',
    'store',
    [
      ['Produce canopy', 'sell', 'Cloth'],
      ['Spice cart', 'sell', 'Timber'],
      ['Cloth stall', 'sell', 'Fibre'],
      ['Loading desk', 'pack', 'Boards', 2],
      ['Pottery stall', 'sell', 'Clay'],
      ['Pastry cart', 'sell', 'Glass'],
      ['Seed vendor', 'seeds', 'Reed'],
      ['Flower stand', 'petals', 'Petals'],
    ],
  ],
  [
    'Porches',
    'porch',
    'desk',
    'plants',
    [
      ['Shaded veranda', 'rest', 'Cloth'],
      ['Caravan steps', 'journey', 'Timber'],
      ['Orchard gate', 'garden', 'Boards'],
      ['Honey shelter', 'bees', 'Reed'],
      ['Stable door', 'ranch', 'Cord'],
      ['Fern arch', 'garden', 'Stone'],
      ['Workshop porch', 'craft', 'Timber'],
      ['Village gateway', 'journey', 'Bricks'],
    ],
  ],
].map(([name, kind, left, right, main], id) => ({
  name,
  kind,
  left,
  right,
  main: build(main),
  id,
}));

export const suiteSize = 8 * 8 * 8;
export const suiteCount = roomsOfWork.length * suiteSize;
export const suiteId = (family, centre, left, right) =>
  suiteOffset + family * suiteSize + centre * 64 + left * 8 + right;
const centres = new Map(
  roomsOfWork.flatMap((family) => family.main.map((main) => [main.title, { family, main }]))
);
export function suiteIndex(title) {
  if (typeof title !== 'string') return undefined;
  const [name, a, b, extra] = title.split(' / ');
  const entry = centres.get(name);
  if (!entry || extra !== undefined) return undefined;
  const { family, main } = entry;
  const left = wings[family.left].findIndex((w) => w.title === a);
  const right = wings[family.right].findIndex((w) => w.title === b);
  return left < 0 || right < 0 ? undefined : suiteId(family.id, main.id, left, right);
}
export function suiteAt(s) {
  const index = s - suiteOffset;
  if (!Number.isInteger(s) || index < 0 || index >= suiteCount) return undefined;
  const family = roomsOfWork[Math.floor(index / suiteSize)];
  const main = family.main[Math.floor(index / 64) % 8];
  const left = wings[family.left][Math.floor(index / 8) % 8],
    right = wings[family.right][index % 8];
  const cost = { Boards: 1 };
  for (const { material } of [main, left, right]) cost[material] = (cost[material] || 0) + 1;
  return {
    s,
    family,
    main,
    left,
    right,
    cost,
    group: family.name,
    model: 'suite-' + index,
    shape: main.title + ' / ' + left.title + ' / ' + right.title,
    use: main.use,
    slots: main.slots,
    free: false,
    rotates: true,
  };
}
export const partsOf = (design) =>
  design?.main ? [design.main, design.left, design.right] : design ? [design] : [];
export const supports = (design, use) => partsOf(design).some((part) => part.use === use);

export const fitSlots = ['main', 'left', 'right'];
export function availableParts(family, slot) {
  if (slot === 'main') return family.main;
  return slot === 'left' || slot === 'right' ? wings[family[slot]] : [];
}
export function refit(design, slot, index) {
  if (!design?.main || !fitSlots.includes(slot) || !Number.isInteger(index)) return null;
  const fresh = availableParts(design.family, slot)[index];
  const old = design[slot];
  if (!fresh || fresh === old) return null;
  const next = { ...design, [slot]: fresh };
  const newDesign = suiteAt(suiteId(next.family.id, next.main.id, next.left.id, next.right.id));
  const recycle = old.material === fresh.material;
  return {
    newDesign,
    take: recycle ? null : fresh.material,
    returning: recycle ? null : old.material,
  };
}
