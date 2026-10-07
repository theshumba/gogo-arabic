// Four remaining planned Groves places. Shared art, collision, support and interaction bounds.
const districtId = 'oasis_village:palm_groves';
function ground(w, h, paths, water = []) {
  const rows = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => x < 2 || y < 2 || x >= w - 2 || y >= h - 2 ? 'B' : '.'));
  for (const [x, y, width, height, cell] of [...paths.map((p) => [...p, '=']), ...water.map((p) => [...p, '~'])]) for (let dy = 0; dy < height; dy++) for (let dx = 0; dx < width; dx++) rows[y + dy][x + dx] = cell;
  return rows.map((row) => row.join(''));
}
const portal = (id, x, y, to, ax, ay, dir) => ({ id, kind: 'exit', x, y, solid: false, warp: { to, x: ax, y: ay, dir } });
const palm = (id, x, y) => ({ id, kind: 'palm', x, y, w: 2, word: 'nakhla', activity: 'grove-word', look: 'A mature date palm above the watered rows.' });
export const GROVE_MAP_IDS = { datefarm: `${districtId}:date-farm`, groveshelter: `${districtId}:grove-shelter`, farmerhut: `${districtId}:farmer-hut`, datestore: `${districtId}:date-storehouse` };
export const GROVE_PLACE_NAMES = { datefarm: "Omar's date farm", groveshelter: 'The sheltered grove path', farmerhut: "Omar's hut", datestore: 'The date storehouse' };
export const GROVE_SPACES = {
  datefarm: { name: GROVE_PLACE_NAMES.datefarm, districtId, w: 40, h: 32, interior: false, floor: 'sand', start: { x: 19, y: 22, dir: 'up' },
    boundaryOpenings: [{ x: 17, y: 27, w: 5, h: 5 }, { x: 0, y: 13, w: 5, h: 5 }],
    ground: ground(40, 32, [[18, 6, 3, 26], [0, 14, 34, 3]], [[5, 19, 13, 1], [21, 19, 14, 1], [29, 20, 1, 7]]),
    objects: [
      { id: 'seedling-table', kind: 'table', x: 15, y: 11, w: 2, word: 'tawila', look: 'Seedlings are ready for the watered rows.' },
      { id: 'seedling', kind: 'on-surface', asset: 'seedling', x: 15, y: 11, on: 'seedling-table', offset: 9, word: 'nabta', activity: 'grove-seedling', look: 'A small plant on Omar’s planting table.' },
      { id: 'farm-jug-shelf', kind: 'storage-shelf', x: 23, y: 11, w: 2, word: 'tawila', look: 'Water jars stand above the sand.' },
      { id: 'farm-water', kind: 'waterjar', x: 23, y: 11, on: 'farm-jug-shelf', word: 'maa', activity: 'grove-word', look: 'Water for the seedlings.' },
      { id: 'watering-gate', kind: 'sluice', x: 29, y: 18, activity: 'grove-water', look: 'This branch waters the young plants after the blocked channel is repaired.' },
      { id: 'date-bench', kind: 'table', x: 24, y: 15, w: 2, word: 'tawila', look: 'A shaded counting bench keeps the harvest clean.' },
      { id: 'order-basket', kind: 'on-surface', asset: 'date-basket', x: 24, y: 15, on: 'date-bench', offset: 8, word: 'tamr', activity: 'grove-count', look: 'Count an order by ear before carrying it to the storehouse.' },
      { id: 'west-channel', kind: 'channel', x: 5, y: 19, w: 13, word: 'maa' },
      { id: 'east-channel', kind: 'channel', x: 21, y: 19, w: 14, word: 'maa' },
      { id: 'farm-bridge', kind: 'bridge', x: 18, y: 19, w: 3, solid: false, ground: true },
      { id: 'seedling-feed', kind: 'channel', x: 29, y: 20, h: 7, word: 'maa' },
      { id: 'seedling-rows', kind: 'garden', x: 31, y: 21, w: 4, h: 5, word: 'nabta', activity: 'grove-seedling' },
      ...[[5, 7], [10, 7], [29, 7], [34, 7], [6, 23], [13, 25], [23, 25]].map(([x, y], i) => palm(`farm-palm:${i}`, x, y)),
      { id: 'farm-sand', kind: 'sand-patch', x: 12, y: 17, solid: false, ground: true, word: 'raml', activity: 'grove-word', look: 'Dry sand beside the planting path.' },
      { id: 'palm-label', kind: 'signpost', x: 9, y: 10, word: 'nakhla', activity: 'grove-label', look: 'Read the label beside the palm row.' },
      { id: 'dates-label', kind: 'signpost', x: 26, y: 15, word: 'tamr', activity: 'grove-label', look: 'Read the label beside the counting bench.' },
      { id: 'sand-label', kind: 'signpost', x: 11, y: 17, word: 'raml', activity: 'grove-label', look: 'Read the label beside the dry sand.' },
      portal('grove-return', 19, 24, 'groveentry', 31, 8, 'down'),
      portal('shelter-path', 3, 15, 'groveshelter', 32, 14, 'left'),
    ], people: [{ id: 'omar', x: 21, y: 14, dir: 'left', activity: 'grove-farmer' }],
  },
  groveshelter: { name: GROVE_PLACE_NAMES.groveshelter, districtId, w: 36, h: 28, interior: false, floor: 'sand', start: { x: 32, y: 14, dir: 'left' },
    boundaryOpenings: [{ x: 31, y: 12, w: 5, h: 5 }], ground: ground(36, 28, [[8, 13, 28, 3], [11, 9, 3, 13]]),
    objects: [
      { id: 'shelter-table', kind: 'table', x: 12, y: 10, w: 2, word: 'tawila', activity: 'grove-word', look: 'Jaddah rested here on her last walk.' },
      { id: 'lost-ring', kind: 'on-surface', asset: 'ring', x: 12, y: 10, on: 'shelter-table', offset: 11, word: 'khatam', activity: 'grove-ring', look: 'A ring caught beside the table’s woven runner.' },
      { id: 'shade-rug', kind: 'rug', colour: 'red', x: 11, y: 11, w: 4, h: 2, solid: false },
      ...[[7, 8], [17, 8], [23, 11], [6, 19], [18, 20], [28, 20]].map(([x, y], i) => palm(`shelter-palm:${i}`, x, y)),
      { id: 'bank-stones', kind: 'rock', x: 24, y: 19, word: 'sakhra', look: 'Low stones leave the resting path clear.' },
      portal('farm-return', 32, 14, 'datefarm', 4, 15, 'right'),
    ], people: [],
  },
  farmerhut: { name: GROVE_PLACE_NAMES.farmerhut, districtId, w: 12, h: 10, interior: true, floor: 'wood', ground: Array(10).fill('.'.repeat(12)), start: { x: 6, y: 7, dir: 'up' },
    objects: [
      { id: 'article-board', kind: 'mumsign', x: 6, y: 1, wall: true, activity: 'grove-article', look: 'Omar’s wall board compares familiar words with the word for “the”.' },
      { id: 'farmer-bed', kind: 'bed', x: 2, y: 3, h: 2, look: 'Omar’s rest between working days.' },
      { id: 'farmer-books', kind: 'bookshelf', x: 9, y: 2, look: 'A quiet shelf for notes and reading.' },
      { id: 'farmer-table', kind: 'table', x: 5, y: 4, w: 2, word: 'tawila', activity: 'grove-word' },
      { id: 'number-notes', kind: 'on-surface', asset: 'journal', x: 5, y: 4, on: 'farmer-table', offset: 11, activity: 'grove-numbers', look: 'Practise the ten counting words before filling an order.' },
      { id: 'farmer-shelf', kind: 'storage-shelf', x: 8, y: 6, w: 2, word: 'tawila' },
      { id: 'trial-notes', kind: 'on-surface', asset: 'journal', x: 9, y: 6, on: 'farmer-shelf', offset: 18, activity: 'grove-trial', look: 'Omar’s Groves word trial is available here as well as at the farm.' },
      { id: 'farmer-jar', kind: 'waterjar', x: 8, y: 6, on: 'farmer-shelf', word: 'jarra', activity: 'grove-word' },
      { id: 'farmer-exit', kind: 'doormat', x: 6, y: 8, solid: false, warp: { to: 'groveentry', x: 23, y: 17, dir: 'down' } },
    ], people: [],
  },
  datestore: { name: GROVE_PLACE_NAMES.datestore, districtId, w: 16, h: 12, interior: true, floor: 'tile', ground: Array(12).fill('.'.repeat(16)), start: { x: 8, y: 8, dir: 'up' },
    objects: [
      { id: 'order-shelf', kind: 'storage-shelf', x: 7, y: 4, w: 2, word: 'tawila', activity: 'grove-deliver', look: 'Place Omar’s counted order on this clear shelf.' },
      { id: 'finished-basket', kind: 'on-surface', asset: 'date-basket', x: 7, y: 4, on: 'order-shelf', offset: 8, word: 'tamr', activity: 'grove-deliver' },
      { id: 'reserve-shelf', kind: 'storage-shelf', x: 2, y: 3, w: 2, word: 'tawila' },
      { id: 'reserve-dates', kind: 'dates', x: 2, y: 3, on: 'reserve-shelf', word: 'tamr', activity: 'grove-word' },
      { id: 'jar-shelf', kind: 'storage-shelf', x: 11, y: 3, w: 2 },
      { id: 'store-jar', kind: 'waterjar', x: 11, y: 3, on: 'jar-shelf', word: 'jarra', activity: 'grove-word' },
      { id: 'store-rug', kind: 'rug', colour: 'red', x: 6, y: 6, w: 4, h: 2, solid: false },
      { id: 'store-exit', kind: 'doormat', x: 8, y: 9, solid: false, warp: { to: 'groveentry', x: 37, y: 18, dir: 'down' } },
    ], people: [],
  },
};
