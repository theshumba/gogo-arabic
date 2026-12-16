import { orderAt, orderIndex } from './joinery.js';
import { suiteAt, suiteIndex } from './suites.js';

// The first 26 titles and the two finish axes are part of the original save
// format. The workshop stores a complete piece by name, including its finish.
export const finishes = [
  'Rose',
  'Coral',
  'Amber',
  'Honey',
  'Lemon',
  'Pear',
  'Olive',
  'Sage',
  'Mint',
  'Jade',
  'Lagoon',
  'Azure',
  'Cobalt',
  'Indigo',
  'Iris',
  'Plum',
  'Fig',
  'Clay',
  'Walnut',
  'Slate',
];
export const patterns = [
  'Diamonds',
  'Crosshatch',
  'Peaks',
  'Stripes',
  'Trellis',
  'Star',
  'Check',
  'Chevron',
  'Rain',
  'Ripple',
];
const joinery = { Boards: 2, Cord: 1 };
const padded = { Boards: 2, Cloth: 2 };
const woven = { Cloth: 2, Cord: 1 };
const dyed = { Cloth: 2, Pigment: 1 };
const cabinet = { Boards: 3, Resin: 1 };
const hearth = { Bricks: 3, Stone: 1 };
const glazed = { Clay: 2, Tile: 1 };
const light = { Timber: 1, Glass: 1, Beeswax: 1 };
const garden = { Clay: 1, Reed: 1, Petals: 1 };
const mill = { Stone: 2, Boards: 2 };
const tools = { Timber: 2, Cord: 2, Stone: 1 };

// Family, construction, interaction, materials and supported tabletop slots.
// Later models have a dedicated silhouette or purpose-built fittings, never
// another name for a finish. Base pieces remain free to place on old saves.
const list = [
  ['Bed', 'Beds', 'bed', 'sleep', padded],
  ['Daybed', 'Beds', 'daybed', 'rest', padded],
  ['Couch', 'Seating', 'couch', 'rest', padded],
  ['Bench', 'Seating', 'bench', 'rest', joinery],
  ['Stool', 'Seating', 'stool', 'rest', { Timber: 1 }],
  ['Chair', 'Seating', 'chair', 'rest', joinery],
  ['Armchair', 'Seating', 'armchair', 'rest', padded],
  ['Cushion', 'Seating', 'cushion', 'rest', { Cloth: 1 }],
  ['Hammock', 'Beds', 'hammock', 'rest', { Timber: 2, Cord: 2, Cloth: 1 }],
  ['Rug', 'Textiles', 'rug', 'rest', woven],
  ['Desk', 'Tables', 'desk', 'read', joinery, 3],
  ['Dining table', 'Tables', 'table', 'serve', joinery, 3],
  ['Tea table', 'Tables', 'tea', 'tea', joinery, 3],
  ['Dresser', 'Storage', 'dresser', 'dress', cabinet, 2],
  ['Wardrobe', 'Storage', 'robe', 'dress', cabinet],
  ['Bookcase', 'Study', 'books', 'read', cabinet],
  ['Cupboard', 'Storage', 'cupboard', 'food', cabinet],
  ['Chest', 'Storage', 'chest', 'pack', joinery],
  ['Cabinet', 'Storage', 'cabinet', 'pack', cabinet],
  ['Screen', 'Textiles', 'screen', 'dress', woven],
  ['Shelves', 'Storage', 'shelf', 'pack', joinery, 2],
  ['Sideboard', 'Storage', 'sideboard', 'serve', cabinet, 3],
  ['Plant stand', 'Garden', 'plant', 'water', garden],
  ['Ottoman', 'Seating', 'ottoman', 'rest', padded],
  ['Low bed', 'Beds', 'lowbed', 'sleep', padded],
  ['Window seat', 'Seating', 'window', 'read', padded],
  ['Four poster', 'Beds', 'poster', 'sleep', { Boards: 4, Cloth: 2 }],
  ['Curtained bed', 'Beds', 'canopy', 'sleep', { Boards: 3, Cloth: 3, Cord: 1 }],
  ['Palm cot', 'Beds', 'cot', 'sleep', { Reed: 4, Cord: 2 }],
  ['Sleigh bed', 'Beds', 'sleigh', 'sleep', { Boards: 3, Varnish: 1 }],
  ['Wide quilt bed', 'Beds', 'widebed', 'sleep', { Boards: 4, Cloth: 3 }],
  ['Woven camp bed', 'Beds', 'campbed', 'sleep', { Timber: 2, Reed: 3, Cord: 2 }],
  ['Roll mat', 'Beds', 'mat', 'sleep', { Reed: 3 }],
  ['Pillow nook', 'Beds', 'nook', 'rest', dyed],
  ['Reading chaise', 'Seating', 'chaise', 'read', padded],
  ['Wicker rocker', 'Seating', 'rocker', 'rest', { Reed: 4, Cord: 2 }],
  ['Ladder chair', 'Seating', 'ladder', 'rest', joinery],
  ['Painted settle', 'Seating', 'settle', 'rest', { Boards: 2, Pigment: 1 }],
  ['Corner sofa', 'Seating', 'corner', 'rest', { Boards: 3, Cloth: 3 }],
  ['Garden swing', 'Seating', 'swing', 'rest', { Timber: 3, Cord: 3 }],
  ['Stone bench', 'Seating', 'stonebench', 'rest', { Stone: 4 }],
  ['Folding stool', 'Seating', 'fold', 'rest', { Timber: 1, Cloth: 1 }],
  ['Round pouffe', 'Seating', 'pouffe', 'rest', { Cloth: 2 }],
  ['Footrest', 'Seating', 'footrest', 'rest', { Timber: 1, Cloth: 1 }],
  ['Three seat divan', 'Seating', 'divan', 'rest', padded],
  ['Cane chair', 'Seating', 'cane', 'rest', { Reed: 3, Cord: 1 }],
  ['Low banquet table', 'Tables', 'banquet', 'serve', { Boards: 3, Tile: 1 }, 3],
  ['Round breakfast table', 'Tables', 'roundtable', 'serve', joinery, 3],
  ['Trestle table', 'Tables', 'trestle', 'Bench', joinery, 3],
  ['Picnic table', 'Tables', 'picnic', 'serve', joinery, 3],
  ['Octagonal tea stand', 'Tables', 'octagon', 'tea', { Boards: 2, Tile: 1 }, 2],
  ['Stone pedestal', 'Tables', 'pedestal', 'decorate', { Stone: 2 }, 1],
  ['Nightstand', 'Tables', 'bedside', 'decorate', { Timber: 2 }, 1],
  ['Tile washstand', 'Tables', 'wash', 'water', glazed, 1],
  ['Kitchen island', 'Tables', 'island', 'cook', { Boards: 2, Tile: 2 }, 3],
  ['Game table', 'Tables', 'checkers', 'ornament', { Boards: 2, Pigment: 1 }, 1],
  ['Dough bench', 'Tables', 'knead', 'bake', { Boards: 2, Stone: 1 }, 2],
  ['Candle table', 'Tables', 'candleTable', 'light', light, 1],
  ['Travel trunk', 'Storage', 'trunk', 'pack', { Boards: 2, Cord: 2 }],
  ['Linen press', 'Storage', 'linen', 'dress', cabinet],
  ['Corner hutch', 'Storage', 'hutch', 'food', cabinet],
  ['Glazed china case', 'Storage', 'china', 'serve', { Boards: 2, Glass: 2 }],
  ['Basket tower', 'Storage', 'tower', 'pack', { Reed: 4, Cord: 2 }],
  ['Recipe drawers', 'Storage', 'drawer', 'cook', cabinet],
  ['Grain hopper', 'Storage', 'hopper', 'Mill', joinery],
  ['Seed drawers', 'Storage', 'seeds', 'seeds', cabinet],
  ['Tool rack', 'Storage', 'toolrack', 'craft', tools],
  ['Peg rail', 'Storage', 'peg', 'dress', { Timber: 2 }],
  ['Long coffer', 'Storage', 'coffer', 'pack', { Boards: 2, Varnish: 1 }],
  ['Pantry rack', 'Storage', 'pantry', 'food', joinery],
  ['Fruit crate', 'Storage', 'crate', 'food', { Timber: 2 }],
  ['Woven hamper', 'Storage', 'hamper', 'pack', { Reed: 3 }],
  ['Wardrobe mirror', 'Storage', 'mirror', 'dress', { Boards: 2, Glass: 1 }],
  ['Book trolley', 'Study', 'bookcart', 'read', joinery],
  ['Writing slope', 'Study', 'slope', 'read', { Boards: 1, Paper: 2 }],
  ['Map cabinet', 'Study', 'map', 'journey', { Boards: 2, Paper: 2 }],
  ['Scroll shelves', 'Study', 'scrolls', 'read', { Boards: 2, Paper: 3 }],
  ['Lectern', 'Study', 'lectern', 'read', { Boards: 1, Paper: 1 }],
  ['Display easel', 'Study', 'easel', 'palette', { Timber: 2, Paper: 1, Pigment: 1 }],
  ['Folding map desk', 'Study', 'mapdesk', 'journey', { Boards: 2, Paper: 2 }],
  ['Flower press', 'Study', 'botany', 'album', { Paper: 2, Petals: 2, Boards: 1 }],
  ['Collectors case', 'Study', 'case', 'album', { Boards: 1, Glass: 2 }],
  ['Letter desk', 'Study', 'letters', 'read', { Boards: 2, Paper: 2 }, 1],
  ['Clay oven', 'Kitchen', 'oven', 'Oven', hearth],
  ['Bread oven', 'Kitchen', 'breadoven', 'bake', { Clay: 3, Bricks: 3 }],
  ['Twin hotplate', 'Kitchen', 'hob', 'Hob', { Bricks: 2, Tile: 1 }],
  ['Stew kettle', 'Kitchen', 'kettle', 'cook', hearth],
  ['Tea counter', 'Kitchen', 'teapot', 'tea', { Boards: 1, Clay: 2 }],
  ['Coffee cart', 'Kitchen', 'coffee', 'tea', { Boards: 2, Clay: 1, Cord: 1 }],
  ['Spice cabinet', 'Kitchen', 'spice', 'cook', { Boards: 2, Glass: 1 }],
  ['Water cooler', 'Kitchen', 'cooler', 'tea', glazed],
  ['Dairy churn', 'Kitchen', 'churn', 'Churn', { Timber: 3, Cord: 2 }],
  ['Hand mill', 'Kitchen', 'mill', 'Mill', mill],
  ['Preserving stove', 'Kitchen', 'simmer', 'Hob', hearth],
  ['Drying rack', 'Kitchen', 'rack', 'Rack', { Timber: 2, Cord: 1 }],
  ['Fruit press', 'Kitchen', 'press', 'Press', mill],
  ['Cold cupboard', 'Kitchen', 'icebox', 'food', { Boards: 2, Tile: 2 }],
  ['Plate rack', 'Kitchen', 'plates', 'serve', { Timber: 2, Clay: 1 }],
  ['Bread barrow', 'Kitchen', 'barrow', 'sell', { Boards: 2, Reed: 1 }],
  ['Water filter', 'Kitchen', 'filter', 'water', glazed],
  ['Jam shelves', 'Kitchen', 'jam', 'sell', { Boards: 2, Glass: 2 }],
  ['Weaving loom', 'Workshop', 'loom', 'Loom', { Timber: 3, Cord: 2 }],
  ['Spinning wheel', 'Workshop', 'wheel', 'Loom', { Boards: 2, Cord: 2 }],
  ['Dye vat', 'Workshop', 'vat', 'palette', { Clay: 2, Petals: 2 }],
  ['Tailor table', 'Workshop', 'tailor', 'Loom', { Boards: 2, Cloth: 1 }, 1],
  ['Carpenter bench', 'Workshop', 'benchwork', 'Bench', tools, 1],
  ['Ceramic kiln', 'Workshop', 'kiln', 'Kiln', hearth],
  ['Potter wheel', 'Workshop', 'potter', 'Kiln', { Timber: 2, Clay: 2 }],
  ['Tile bench', 'Workshop', 'tilebench', 'Kiln', { Boards: 2, Tile: 1 }, 1],
  ['Paper screen', 'Workshop', 'paper', 'Bench', { Timber: 2, Fibre: 2 }],
  ['Glass furnace', 'Workshop', 'furnace', 'Kiln', { Bricks: 3, Sand: 3 }],
  ['Tool chest', 'Workshop', 'tools', 'craft', tools],
  ['Pigment mill', 'Workshop', 'pigment', 'Mill', mill],
  ['Timber rack', 'Workshop', 'logs', 'store', { Timber: 3, Cord: 1 }],
  ['Packing table', 'Workshop', 'packing', 'sell', { Boards: 2, Paper: 2 }, 1],
  ['Candle mould', 'Workshop', 'wax', 'craft', { Beeswax: 2, Timber: 1 }],
  ['Floor lantern', 'Lighting', 'lamp', 'light', light],
  ['Twin lamp', 'Lighting', 'twins', 'light', { Glass: 2, Timber: 2, Beeswax: 1 }],
  ['Tripod brazier', 'Lighting', 'brazier', 'light', { Stone: 2, Clay: 1, Timber: 1 }],
  ['Tall candle', 'Lighting', 'tallwax', 'light', { Beeswax: 2, Timber: 1 }],
  ['Paper lantern', 'Lighting', 'paperlamp', 'light', { Paper: 2, Reed: 1, Beeswax: 1 }],
  ['Pierced lamp', 'Lighting', 'pierced', 'light', { Clay: 2, Beeswax: 1 }],
  ['Hearth', 'Lighting', 'fire', 'light', hearth],
  ['Glass shade', 'Lighting', 'shade', 'light', { Glass: 2, Timber: 1 }],
  ['Crescent arch light', 'Lighting', 'archlamp', 'light', light],
  ['Low candle tray', 'Lighting', 'traylamp', 'light', { Beeswax: 2, Clay: 1 }],
  ['Round rug', 'Textiles', 'roundrug', 'rest', dyed],
  ['Loom runner', 'Textiles', 'runner', 'rest', woven],
  ['Striped kilim', 'Textiles', 'kilim', 'rest', dyed],
  ['Half moon mat', 'Textiles', 'halfmat', 'rest', { Reed: 2, Cloth: 1 }],
  ['Patchwork quilt', 'Textiles', 'quilt', 'rest', dyed],
  ['Tapestry stand', 'Textiles', 'tapestry', 'palette', { Cloth: 2, Timber: 1 }],
  ['Drying line', 'Textiles', 'line', 'dress', { Timber: 2, Cloth: 2, Cord: 1 }],
  ['Bolt display', 'Textiles', 'bolts', 'Loom', { Timber: 2, Cloth: 2 }],
  ['Basket of yarn', 'Textiles', 'yarn', 'Loom', { Reed: 2, Cloth: 1 }],
  ['Reed divider', 'Textiles', 'divider', 'dress', { Reed: 5, Cord: 2 }],
  ['Courtyard fountain', 'Garden', 'fountain', 'water', { Stone: 4, Tile: 2 }],
  ['Lily basin', 'Garden', 'lily', 'water', glazed],
  ['Indoor palm', 'Garden', 'palm', 'water', garden],
  ['Citrus tub', 'Garden', 'citrus', 'fruit', { Clay: 2, Timber: 1, Petals: 1 }],
  ['Mint trough', 'Garden', 'mint', 'herb', garden],
  ['Rose arch', 'Garden', 'roses', 'petals', { Timber: 3, Petals: 4, Cord: 1 }],
  ['Climbing vine', 'Garden', 'vine', 'petals', { Timber: 2, Reed: 2, Petals: 2 }],
  ['Seedling tray', 'Garden', 'seedlings', 'seeds', { Timber: 1, Clay: 1 }],
  ['Wall of herbs', 'Garden', 'herbs', 'herb', { Boards: 2, Clay: 2 }],
  ['Terrarium', 'Garden', 'terrarium', 'petals', { Glass: 2, Stone: 1, Petals: 2 }],
  ['Planter steps', 'Garden', 'pots', 'petals', garden],
  ['Mini greenhouse', 'Garden', 'glasshouse', 'seeds', { Glass: 3, Timber: 2 }],
  ['Honey spinner', 'Garden', 'honey', 'bees', { Timber: 2, Clay: 2 }],
  ['Water barrel', 'Garden', 'barrel', 'water', { Timber: 2, Cord: 2 }],
  ['Roof garden', 'Garden', 'roof', 'garden', { Timber: 3, Clay: 2 }],
  ['Basket of fodder', 'Garden', 'feeder', 'ranch', { Reed: 3, Fibre: 2 }],
  ['Potted date palm', 'Garden', 'dates', 'fruit', { Clay: 2, Reed: 1 }],
  ['Olive planter', 'Garden', 'olive', 'fruit', garden],
  ['Irrigation wheel', 'Garden', 'irrigation', 'water', mill],
  ['Blue mosaic pool', 'Garden', 'pool', 'rest', { Stone: 2, Tile: 3 }],
];
// Symmetric round or narrow objects have no meaningful side elevation.
const fixed = new Set([
  'stool',
  'cushion',
  'ottoman',
  'fold',
  'pouffe',
  'footrest',
  'pedestal',
  'bedside',
  'candleTable',
  'tower',
  'hopper',
  'toolrack',
  'peg',
  'crate',
  'hamper',
  'lamp',
  'twins',
  'brazier',
  'tallwax',
  'paperlamp',
  'pierced',
  'shade',
  'archlamp',
  'traylamp',
  'yarn',
]);
export const designs = list.map(([shape, group, model, use, cost, slots = 0], s) => ({
  shape,
  group,
  model,
  use,
  cost,
  slots,
  s,
  rotates: !fixed.has(model),
  free: s < 26,
}));
export const shapes = designs.map((it) => it.shape);
export const designGroups = [...new Set(designs.map((it) => it.group))];
export const designByShape = Object.fromEntries(designs.map((it) => [it.shape, it]));
export const ornaments = [
  'Book',
  'Scroll',
  'Ink pot',
  'Letter',
  'Teacup',
  'Teapot',
  'Water jug',
  'Coffee pot',
  'Loaf',
  'Fruit bowl',
  'Honey jar',
  'Date plate',
  'Blossom',
  'Leaf pot',
  'Cut roses',
  'Candle',
  'Lantern',
  'Spice box',
  'Thread',
  'Cloth roll',
  'Blue vase',
  'Shell',
  'Pebble tray',
  'Glass flask',
];
export const wallPieces = [
  'Bare',
  'Window',
  'Shutters',
  'Lantern',
  'Palm print',
  'Moon print',
  'Hanging basket',
  'Sunset print',
  'Tiled shelf',
  'Lattice',
  'Wall carpet',
  'Clock',
  'Kitchen ribbons',
];
export const floorings = [
  'Boards',
  'Bordered planks',
  'Mosaic',
  'Checker tiles',
  'Flagstones',
  'Parquet',
];
// New three-piece arrangements are decoded only when selected. A household
// never constructs the million possible recolours just to show one shelf.
export const designFor = (s) =>
  Number.isInteger(s) ? designs[s] || suiteAt(s) || orderAt(s) : undefined;
export const pieceName = (s, p, f) => [designFor(s)?.shape, patterns[p], finishes[f]].join(' · ');
export function pieceAt(s, p, f) {
  const design = designFor(s);
  if (!design || !patterns[p] || !finishes[f]) return undefined;
  return {
    s,
    p,
    f,
    shape: design.shape,
    pattern: patterns[p],
    finish: finishes[f],
    name: pieceName(s, p, f),
  };
}
export function findPiece(name) {
  if (typeof name !== 'string') return undefined;
  const [shape, pattern, finish, extra] = name.split(' · ');
  const s = designByShape[shape]?.s ?? suiteIndex(shape) ?? orderIndex(shape),
    p = patterns.indexOf(pattern),
    f = finishes.indexOf(finish);
  if (s == null || p < 0 || f < 0 || extra !== undefined) return undefined;
  return pieceAt(s, p, f);
}
// Preserve legacy indexed catalogue callers. The game asks for one piece at
// a time, allowing production bundlers to omit this eager compatibility list.
export const furniture = /* @__PURE__ */ designs.flatMap(({ s }) =>
  patterns.flatMap((_, p) => finishes.map((_, f) => pieceAt(s, p, f)))
);
export const roomNames = ['Home', 'Hearth', 'Studio', 'Loft', 'Veranda'];
export const interior = (place) => roomNames.includes(place);
export const roomLabels = {
  Home: 'Front room',
  Hearth: 'Hearth room',
  Studio: 'Workroom',
  Loft: 'Guest room',
  Veranda: 'Sun room',
};
export const wallHeight = 48;
export const defaultStyles = {
  Home: { wallpaper: 10, floor: 17, wall: 0, ground: 0, hang: [3, 1, 4, 3, 1, 6] },
  Hearth: { wallpaper: 1, floor: 2, wall: 8, ground: 2, hang: [3, 9, 1, 8, 1, 6] },
  Studio: { wallpaper: 12, floor: 18, wall: 4, ground: 1, hang: [1, 6, 7, 1, 9, 3] },
  Loft: { wallpaper: 14, floor: 17, wall: 9, ground: 5, hang: [3, 1, 5, 10, 2, 3] },
  Veranda: { wallpaper: 9, floor: 10, wall: 6, ground: 3, hang: [6, 1, 1, 1, 1, 6] },
};
export function styling(farm, place) {
  const chosen = place === 'Home' ? farm : farm.styles?.[place] || defaultStyles[place];
  const { wallpaper, floor, wall, ground } = chosen;
  return { wallpaper, floor, wall, ground, hang: chosen.hang || defaultStyles[place].hang };
}
