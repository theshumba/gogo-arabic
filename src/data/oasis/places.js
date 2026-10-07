// Native, purposeful additions to the compact opening. These are places, not complete districts.
// The source relationships are the approved Sonnet grove and the existing courtyard production loop.
function ground(width, height, paths = [], water = []) {
  const rows = Array.from({ length: height }, (_, y) => Array.from({ length: width }, (_, x) => x < 2 || y < 2 || x >= width - 2 || y >= height - 2 ? 'B' : '.'));
  for (const [x, y, w, h] of paths) for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) rows[y + dy][x + dx] = '=';
  for (const [x, y, w, h] of water) for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) rows[y + dy][x + dx] = '~';
  return rows.map((row) => row.join(''));
}
const portal = (id, x, y, to, ax, ay, dir, extra = {}) => ({ id, kind: 'exit', x, y, solid: false, warp: { to, x: ax, y: ay, dir }, ...extra });
const tree = (id, x, y) => ({ id, kind: 'palm', x, y, w: 2, word: 'nakhla', look: 'A date palm shading the working path.' });
const trees = (prefix, points) => points.map(([x, y], index) => tree(`${prefix}:${index}`, x, y));
export const OASIS_MAP_IDS = {
  backlanes: 'oasis_village:palm_village:back-lanes',
  groveentry: 'oasis_village:palm_groves:grove-entry',
  grovechannel: 'oasis_village:palm_groves:irrigation-channel',
};
export const OASIS_PLACE_NAMES = { backlanes: 'The bakery workyard', groveentry: 'The Palm Groves', grovechannel: 'The water channel' };
export const OASIS_SPACES = {
  backlanes: { name: 'The bakery workyard', w: 36, h: 28, interior: false, floor: 'sand', districtId: 'oasis_village:palm_village',
    start: { x: 3, y: 15, dir: 'right' }, boundaryOpenings: [{ x: 0, y: 14, w: 4, h: 3 }, { x: 31, y: 0, w: 3, h: 4 }],
    ground: ground(36, 28, [[0, 14, 34, 3], [16, 7, 3, 14], [30, 0, 3, 17]], [[27, 20, 1, 5]]),
    objects: [
      { id: 'workshop', kind: 'house-home', x: 12, y: 4, w: 4, h: 4, word: 'bayt', look: 'The bakehouse faces its working yard.' },
      { id: 'worktable', kind: 'table', x: 17, y: 9, w: 2, word: 'tawila', work: 'supply', look: 'Yasmin mixes dough here. Flour and water belong to the next batch.' },
      { id: 'oven', kind: 'oven-out', x: 21, y: 8, w: 2, h: 2, word: 'furn', work: 'supply', look: 'The oven warms the bread after the dough has been mixed.' },
      { id: 'bread-counter', kind: 'table', x: 19, y: 12, w: 2, work: 'collect', word: 'khubz', look: 'Finished loaves rest on this table, clear of the hot oven.' },
      { id: 'well', kind: 'well', x: 7, y: 14, w: 2, work: 'water', word: 'bir', look: 'Water for the bakehouse, drawn from the village well.' },
      { id: 'store', kind: 'storage-shelf', x: 12, y: 10, w: 2, work: 'repair', look: 'Omar keeps the bakehouse supplied. The blocked channel starts in the groves.' },
      { id: 'flour', kind: 'sacks', x: 12, y: 10, w: 2, on: 'store', word: 'daqiq', look: 'Flour on the store shelf.' },
      { id: 'stall', kind: 'stall', x: 28, y: 11, w: 3, work: 'deliver', look: 'Hassan promised the neighbours bread from this stall.' },
      { id: 'rest-table', kind: 'table', x: 14, y: 21, w: 2, work: 'rest', look: 'A quiet place to share an hour or rest until morning.' },
      { id: 'garden', kind: 'garden', x: 28, y: 20, w: 4, h: 5, solid: true, look: 'The small garden shares the bakehouse water channel.' },
      { id: 'channel', kind: 'channel', x: 27, y: 20, w: 1, h: 5, word: 'maa', look: 'Water reaches this branch after the channel is cleared.' },
      ...trees('yard-palm', [[3, 5], [7, 5], [4, 23], [20, 23], [32, 19]]),
      portal('village-path', 1, 15, 'village', 20, 10, 'left'),
      portal('groves-path', 31, 3, 'groveentry', 31, 32, 'up', { gate: 'roadOpen' }),
    ], people: [{ id: 'yasmin', x: 17, y: 11, dir: 'up', work: 'supply' }, { id: 'omar', x: 12, y: 11, dir: 'up', work: 'repair' }, { id: 'hassan', x: 29, y: 12, dir: 'up', work: 'deliver' }],
    workplaces: { home: [17, 11, 'up'], mixing: [17, 10, 'up'], baking: [20, 9, 'right'], counter: [19, 13, 'up'], flour: [12, 11, 'up'], garden: [26, 22, 'right'], delivery: [29, 12, 'up'] },
  },
  groveentry: { name: 'The Palm Groves', w: 64, h: 40, interior: false, floor: 'sand', districtId: 'oasis_village:palm_groves',
    start: { x: 31, y: 24, dir: 'up' }, boundaryOpenings: [{ x: 29, y: 35, w: 5, h: 5 }, { x: 59, y: 17, w: 5, h: 5 }],
    ground: ground(64, 40, [[30, 10, 3, 30], [28, 32, 4, 3], [8, 17, 56, 3]], [[4, 20, 26, 1], [32, 20, 29, 1], [15, 21, 1, 15], [47, 21, 1, 15]]),
    objects: [
      { id: 'farm-hut', kind: 'house-home', x: 23, y: 12, w: 4, h: 4, word: 'bayt', look: 'The farmer keeps watch over the crossing.' },
      { id: 'farm-store', kind: 'house-bakery', x: 35, y: 12, w: 7, h: 6, word: 'bayt', look: 'The harvest store faces the water crossing.' },
      { id: 'harvest-shelf', kind: 'storage-shelf', x: 40, y: 18, w: 2, word: 'tawila', look: 'Harvest baskets stay dry on the shelf.' },
      { id: 'harvest-dates', kind: 'dates', x: 40, y: 18, on: 'harvest-shelf', word: 'tamr', look: 'Dates from the palms, resting above the sand.' },
      { id: 'supply-shelf', kind: 'storage-shelf', x: 23, y: 16, w: 2, look: 'Supplies for the bakehouse wait beside the crossing.' },
      { id: 'supply-sack', kind: 'sacks', x: 23, y: 16, on: 'supply-shelf', word: 'daqiq', look: 'Omar takes supplies back to the working yard.' },
      { id: 'crossing', kind: 'bridge', x: 30, y: 20, w: 2, h: 1, solid: false, ground: true, look: 'Planks cross the main irrigation channel.' },
      { id: 'main-channel-west', kind: 'channel', x: 4, y: 20, w: 26, h: 1, word: 'maa', look: 'The main channel runs between the palm rows.' },
      { id: 'main-channel-east', kind: 'channel', x: 32, y: 20, w: 29, h: 1, word: 'maa', look: 'Follow the channel east to its blocked branch.' },
      { id: 'feeder-west', kind: 'channel', x: 15, y: 21, w: 1, h: 15, word: 'maa', look: 'Water feeds the western rows.' },
      { id: 'feeder-east', kind: 'channel', x: 47, y: 21, w: 1, h: 15, word: 'maa', look: 'Water feeds the eastern rows.' },
      ...trees('grove-palm', [[5, 8], [11, 8], [17, 8], [50, 8], [56, 8], [5, 24], [10, 30], [20, 24], [25, 30], [36, 24], [41, 30], [51, 24], [56, 30]]),
      ...[[19, 23], [23, 26], [27, 23], [35, 23], [39, 26], [43, 23]].map(([x, y], index) => ({ id: `young-palm:${index}`, kind: 'palm-small', x, y, w: 2, word: 'nakhla', look: 'A young palm beside the irrigation channel.' })),
      portal('village-road', 31, 34, 'village', 11, 2, 'down'),
      portal('workyard-road', 28, 33, 'backlanes', 31, 5, 'down'),
      portal('channel-path', 62, 18, 'grovechannel', 3, 17, 'right'),
    ], people: [{ id: 'jaddah', x: 27, y: 18, dir: 'right' }],
  },
  grovechannel: { name: 'The water channel', w: 56, h: 34, interior: false, floor: 'sand', districtId: 'oasis_village:palm_groves',
    start: { x: 3, y: 17, dir: 'right' }, boundaryOpenings: [{ x: 0, y: 15, w: 5, h: 5 }],
    ground: ground(56, 34, [[0, 16, 38, 3], [27, 11, 3, 14]], [[7, 20, 40, 1], [35, 12, 1, 7], [35, 21, 1, 8]]),
    objects: [
      { id: 'sluice', kind: 'sluice', x: 35, y: 19, w: 1, h: 1, work: 'repair', look: 'The blocked wooden sluice feeds the bakehouse and its garden.' },
      { id: 'main-channel', kind: 'channel', x: 7, y: 20, w: 40, h: 1, word: 'maa', look: 'The grove water reaches this stone-lined junction.' },
      { id: 'feed-north', kind: 'channel', x: 35, y: 12, w: 1, h: 7, word: 'maa', look: 'Water approaches the closed gate.' },
      { id: 'feed-south', kind: 'channel', x: 35, y: 21, w: 1, h: 8, word: 'maa', look: 'This dry branch leads back to the bakehouse.' },
      { id: 'rest-table', kind: 'table', x: 24, y: 12, w: 2, work: 'rest', look: 'A shaded place beside the waterworks.' },
      { id: 'garden', kind: 'garden', x: 38, y: 23, w: 7, h: 6, solid: true, look: 'The repaired branch supplies these rows without risking a missed harvest.' },
      ...trees('channel-palm', [[9, 9], [16, 9], [43, 9], [49, 9], [7, 26], [16, 26], [25, 26], [49, 26]]),
      { id: 'stones', kind: 'rock', x: 30, y: 13, word: 'sakhra', look: 'Stones mark the bank, leaving the work path clear.' },
      portal('grove-path', 1, 17, 'groveentry', 60, 18, 'left'),
    ], people: [{ id: 'omar', x: 34, y: 18, dir: 'down', work: 'repair' }],
  },
};
