import { SPRING_OUTLETS } from './springRoute.js';
// Native placement contracts, derived from the approved fresh Opus Spring and cave.
const districtId = 'oasis_village:spring';
export const SPRING_MAP_IDS = { springpool: `${districtId}:spring-pool`, waterfallledge: `${districtId}:waterfall-ledge`, reedbanks: `${districtId}:reed-banks`, caveentry: `${districtId}:waterfall-cave-entry`, cavepool: `${districtId}:waterfall-cave-pool` };
export const SPRING_PLACE_NAMES = { springpool: 'The Spring', waterfallledge: 'The waterfall ledge', reedbanks: 'The reed banks', caveentry: 'Behind the waterfall', cavepool: 'The echo pool' };
function ground(w, h, paths, water = [], walls = []) {
  const rows = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => x < 2 || y < 2 || x >= w - 2 || y >= h - 2 ? 'B' : '.'));
  for (const [x, y, width, height, cell] of [...walls.map((p) => [...p, '#']), ...paths.map((p) => [...p, '=']), ...water.map((p) => [...p, '~'])]) for (let dy = 0; dy < height; dy++) for (let dx = 0; dx < width; dx++) rows[y + dy][x + dx] = cell;
  return rows.map((row) => row.join(''));
}
const exit = (id, x, y, to, ax, ay, dir, extra = {}) => ({ id, kind: 'exit', x, y, solid: false, warp: { to, x: ax, y: ay, dir }, ...extra });
const art = (id, asset, x, y, w = 1, h = 1, extra = {}) => ({ id, kind: 'native-art', asset, x, y, w, h, ...extra });
const tree = (id, x, y) => ({ id, kind: 'palm', x, y, w: 2, word: 'nakhla' });
const cliff = (w, y = 2) => Array.from({ length: Math.ceil((w - 4) / 2) }, (_, i) => art(`cliff:${i}`, 'spring-cliff', 2 + i * 2, y, 2, 5, { ground: true, solid: false }));
const waterPath = 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations';
export const SPRING_ART = {
  ...Object.fromEntries(['red','green','blue','blue-open'].map((id) => [`spring-outlet-${id}`, { w: 16, h: 16, original: 'scripts/build-spring-assets.py:generate_study' }])),
  'spring-fish': { w: 16, h: 16, source: 'base/tiles/water/fish-animated-tile.png', crop: [0, 0, 16, 16], removeBackground: true },
  ...Object.fromEntries(['moon','colours','fish-study','position-above','position-below','position-behind'].map((id) => [id.startsWith('position-') ? id : `spring-${id}`, { w: 48, h: 48, original: 'scripts/build-spring-assets.py:generate_study' }])),
  ...Object.fromEntries(['red','blue','green','yellow','white','black'].map((id) => [`cloth-${id}`, { w: 12, h: 10, original: 'scripts/build-spring-assets.py:generate_study' }])),
  'spring-falls': { w: 288, h: 80, frames: 3, source: 'desert/tiles/desert-cliff-waterfall-2.png' },
  'spring-cliff': { w: 32, h: 80, source: 'desert/tiles/desert-cliff-waterfall-2.png' },
  'spring-cattail': { w: 16, h: 16, source: `${waterPath}/water-plants/cattail-1-anim.png`, crop: [0, 0, 16, 16] },
  'spring-lily': { w: 16, h: 16, source: `${waterPath}/water-plants/lillypad-green-1-anim.png`, crop: [0, 0, 16, 16] },
  'spring-stone': { w: 16, h: 16, source: `${waterPath}/water-rocks/rock-3-water-anim.png`, crop: [0, 0, 16, 16] },
  'spring-duck': { w: 32, h: 32, source: 'base/animals/duck/duck-01.png', crop: [0, 0, 32, 32] },
  'spring-frog': { w: 32, h: 32, source: 'base/animals/frog/frog-01.png', crop: [0, 0, 32, 32] },
  'cave-arch': { w: 32, h: 36, source: 'base/tiles/cave/cave-doorway-1.png', crop: [0, 12, 32, 36] },
  'cave-stone': { w: 16, h: 16, source: 'base/outdoor-decoration/cave-decorations.png', crop: [0, 16, 16, 16] },
  'cave-falls': { w: 96, h: 16, frames: 3, source: 'desert/tiles/desert-cliff-waterfall-2.png' },
};
const outlet = (map) => SPRING_OUTLETS.filter((o) => o.map === map).map((o) => art(`route-outlet:${o.id}`, `spring-outlet-${o.colour}`, o.x, o.y, 1, 1, { activity: 'spring-route-outlet', outlet: o.id, ground: o.id === 'cave' }));
const stones = Array.from({ length: 11 }, (_, i) => art(`stepping-stone:${i}`, 'spring-stone', 38, 8 + i, 1, 1, { solid: false, ground: true }));
export const SPRING_SPACES = {
  springpool: { name: SPRING_PLACE_NAMES.springpool, districtId, w: 64, h: 40, interior: false, floor: 'sand', start: { x: 31, y: 23, dir: 'up' },
    boundaryOpenings: [{ x: 0, y: 22, w: 5, h: 5 }, { x: 59, y: 24, w: 5, h: 5 }],
    ground: ground(64, 40, [[0, 23, 33, 3], [30, 20, 3, 15], [39, 8, 4, 12], [32, 24, 32, 3]], [[24, 6, 15, 13], [38, 19, 1, 1]], [[2, 2, 60, 5]]).map((row, y) => y >= 8 && y <= 18 ? row.slice(0, 38) + '=' + row.slice(39) : row),
    objects: [
      { id: 'spring-water', kind: 'pond', x: 24, y: 6, w: 15, h: 13, ground: true, word: 'maa', activity: 'spring-word', look: 'The double waterfall reaches this pool. Follow the dry bank and eastern stones.' },
      ...cliff(64).filter((p) => p.x < 28 || p.x > 34),
      art('double-waterfall', 'spring-falls', 28, 2, 6, 5, { frames: 3, animated: true, solid: false, ground: true }),
      ...stones,
      { id: 'stones-outlet-feed', kind: 'channel', x: 38, y: 19, w: 1, h: 1, ground: true },
      ...outlet('springpool'),
      ...[[24, 17], [25, 7], [37, 16], [36, 19]].map(([x, y], i) => art(`pool-reed:${i}`, 'spring-cattail', x, y, 1, 1, { ground: true, solid: false })),
      art('pool-duck', 'spring-duck', 28, 14, 2, 2, { ground: true, solid: false, look: 'A Kenmi duck swims away from the stepping stones.' }),
      art('pool-lily', 'spring-lily', 32, 15, 1, 1, { ground: true, solid: false }),
      art('fish-below-stones', 'spring-fish', 37, 15, 1, 1, { ground: true, solid: false }),
      { id: 'fish-notes', kind: 'signpost', x: 40, y: 18, activity: 'spring-study', study: 'springpool', look: 'A fish swims in the water below the stones. Study the bank words from this dry marker.' },
      { id: 'spring-notes-table', kind: 'table', x: 22, y: 25, w: 2 },
      { id: 'bank-notes', kind: 'on-surface', asset: 'journal', x: 22, y: 25, on: 'spring-notes-table', offset: 11, activity: 'spring-study', study: 'springpool' },
      { id: 'khadija-table', kind: 'table', x: 19, y: 22, w: 2, word: 'tawila', activity: 'spring-delivery', look: 'A clear table for the water jar. Khadija keeps supplies above the sand.' },
      { id: 'spring-delivered-jar', kind: 'waterjar', x: 19, y: 22, on: 'khadija-table', word: 'maa', activity: 'spring-delivery' },
      ...[[16, 15], [44, 13], [19, 30], [47, 29], [54, 17], [10, 20]].map(([x, y], i) => tree(`spring-palm:${i}`, x, y)),
      { id: 'spring-camel', kind: 'camel', x: 43, y: 18, w: 3, h: 2, word: 'jamal', activity: 'spring-word', look: 'A camel rests on the dry bank.' },
      { id: 'spring-rock', kind: 'rock', x: 24, y: 23, word: 'sakhra', activity: 'spring-word' },
      exit('channel-return', 2, 24, 'grovechannel', 51, 17, 'left'),
      exit('reed-path', 61, 25, 'reedbanks', 3, 15, 'right'),
      exit('stone-route', 40, 8, 'waterfallledge', 6, 18, 'up'),
    ], people: [{ id: 'khadija', x: 21, y: 23, dir: 'left', activity: 'spring-healer' }],
  },
  waterfallledge: { name: SPRING_PLACE_NAMES.waterfallledge, districtId, w: 36, h: 26, interior: false, floor: 'sand', start: { x: 6, y: 18, dir: 'up' },
    boundaryOpenings: [{ x: 4, y: 21, w: 5, h: 5 }], ground: ground(36, 26, [[5, 11, 3, 15], [5, 11, 24, 3]], [[13, 16, 12, 5], [24, 15, 1, 1]], [[2, 2, 32, 5]]),
    objects: [
      ...cliff(36),
      { id: 'ledge-pool', kind: 'pond', x: 13, y: 16, w: 12, h: 5, ground: true, word: 'birka', activity: 'spring-word' },
      { id: 'ledge-outlet-feed', kind: 'channel', x: 24, y: 15, w: 1, h: 1, ground: true },
      ...outlet('waterfallledge'),
      { id: 'ledge-view', kind: 'signpost', x: 10, y: 13, activity: 'spring-discovery', discovery: 'ledge', look: 'The stepping stones connect the pool to this quiet ledge. The cave entrance is east along the cliff.' },
      { id: 'moon-notes-table', kind: 'table', x: 18, y: 10, w: 2 },
      { id: 'moon-notes', kind: 'on-surface', asset: 'journal', x: 18, y: 10, on: 'moon-notes-table', offset: 11, activity: 'spring-study', study: 'waterfallledge' },
      art('cave-mouth', 'cave-arch', 27, 6, 2, 3, { solid: false, ground: true }),
      exit('cave-door', 27, 8, 'caveentry', 9, 10, 'up'),
      exit('pool-return', 6, 19, 'springpool', 38, 18, 'down'),
      { id: 'ledge-stone', kind: 'rock', x: 30, y: 17 },
      ...[[3, 18], [28, 20]].map(([x, y], i) => tree(`ledge-palm:${i}`, x, y)),
    ], people: [],
  },
  reedbanks: { name: SPRING_PLACE_NAMES.reedbanks, districtId, w: 40, h: 30, interior: false, floor: 'sand', start: { x: 3, y: 15, dir: 'right' },
    boundaryOpenings: [{ x: 0, y: 13, w: 5, h: 5 }], ground: ground(40, 30, [[0, 14, 32, 3], [13, 8, 3, 15]], [[22, 7, 12, 15], [17, 20, 5, 1], [17, 21, 1, 1]]),
    objects: [
      { id: 'reed-feed', kind: 'channel', x: 17, y: 20, w: 5, h: 1, ground: true },
      { id: 'reed-bed-feed', kind: 'channel', x: 17, y: 21, w: 1, h: 1, ground: true },
      { id: 'reed-route-bed', kind: 'garden', x: 17, y: 22, w: 3, h: 2, activity: 'spring-route-garden' },
      { id: 'reed-pool', kind: 'pond', x: 22, y: 7, w: 12, h: 15, ground: true, word: 'birka', activity: 'spring-word' },
      ...[[22, 9], [22, 12], [22, 18], [24, 22], [32, 22], [33, 9], [33, 18]].map(([x, y], i) => art(`reed:${i}`, 'spring-cattail', x, y, 1, 1, { ground: true, solid: false })),
      art('reed-frog', 'spring-frog', 25, 18, 2, 2, { ground: true, solid: false, look: 'A frog sits beside a lily, clear of the working shelf.' }),
      art('reed-lily', 'spring-lily', 26, 18, 1, 1, { ground: true, solid: false }),
      { id: 'drying-shelf', kind: 'storage-shelf', x: 15, y: 11, w: 2, word: 'tawila', look: 'Clean jars dry on the shelf after filling.' },
      { id: 'spring-water-jar', kind: 'waterjar', x: 15, y: 11, on: 'drying-shelf', word: 'maa', activity: 'spring-supply', supply: 'maa', look: 'Water for Khadija, kept above the sand.' },
      { id: 'reed-table', kind: 'table', x: 9, y: 11, w: 2, word: 'tawila' },
      { id: 'reed-plant', kind: 'on-surface', asset: 'seedling', x: 9, y: 11, on: 'reed-table', offset: 9, word: 'nabta', activity: 'spring-supply', supply: 'nabta', look: 'A plant on the worktable. Listen to which supply Khadija asked for.' },
      ...Array.from({ length: 3 }, (_, i) => ({ id: `colour-bench:${i}`, kind: 'table', x: 8 + i * 2, y: 17, w: 2, activity: 'spring-study', study: 'reedbanks' })),
      ...['red','blue','green','yellow','white','black'].map((id, i) => ({ id: `cloth:${id}`, kind: 'on-surface', asset: `cloth-${id}`, x: 8 + i, y: 17, on: `colour-bench:${Math.floor(i / 2)}`, offset: i % 2 ? 16 : 2, activity: 'spring-word', word: `color_${id}` })),
      { id: 'colour-notes-table', kind: 'table', x: 15, y: 17, w: 2 },
      { id: 'colour-notes', kind: 'on-surface', asset: 'journal', x: 15, y: 17, on: 'colour-notes-table', offset: 11, activity: 'spring-study', study: 'reedbanks' },
      ...[[6, 7], [14, 22], [6, 22], [35, 24], [35, 5]].map(([x, y], i) => tree(`reed-palm:${i}`, x, y)),
      exit('spring-return', 2, 15, 'springpool', 59, 25, 'left'),
    ], people: [],
  },
  caveentry: { name: SPRING_PLACE_NAMES.caveentry, districtId, w: 18, h: 14, interior: true, floor: 'cave', start: { x: 9, y: 10, dir: 'up' },
    ground: ground(18, 14, [[8, 2, 3, 10]], [[3, 5, 4, 4]]),
    objects: [
      { id: 'outer-cave-water', kind: 'pond', x: 3, y: 5, w: 4, h: 4, ground: true, word: 'birka', activity: 'spring-word' },
      art('outer-arch', 'cave-arch', 9, 0, 2, 3, { ground: true, solid: false }),
      { id: 'cave-notes-table', kind: 'table', x: 12, y: 5, w: 2 },
      { id: 'behind-falls-notes', kind: 'on-surface', asset: 'journal', x: 12, y: 5, on: 'cave-notes-table', offset: 11, activity: 'spring-discovery', discovery: 'cave', look: 'The falls are on the southern side. The arch ahead leads to the quiet echo pool.' },
      art('outer-stone:0', 'cave-stone', 8, 5), art('outer-stone:1', 'cave-stone', 14, 9),
      ...Array.from({ length: 7 }, (_, i) => art(`outer-curtain:${i}`, 'cave-falls', 2 + i * 2, 12, 2, 1, { ground: true, solid: false, frames: 3, animated: true })),
      exit('inner-cave-door', 9, 2, 'cavepool', 11, 11, 'up'),
      exit('ledge-return', 9, 11, 'waterfallledge', 27, 10, 'down'),
    ], people: [],
  },
  cavepool: { name: SPRING_PLACE_NAMES.cavepool, districtId, w: 22, h: 16, interior: true, floor: 'cave', start: { x: 11, y: 11, dir: 'up' },
    ground: ground(22, 16, [[10, 2, 3, 12]], [[3, 5, 5, 5]]),
    objects: [
      ...outlet('cavepool'),
      { id: 'echo-water', kind: 'pond', x: 3, y: 5, w: 5, h: 5, ground: true, word: 'maa', activity: 'spring-echo', look: 'A quiet place behind the falls. Try a model word and replay yourself if you wish.' },
      { id: 'echo-table', kind: 'table', x: 14, y: 5, w: 2 },
      { id: 'echo-notes', kind: 'on-surface', asset: 'journal', x: 14, y: 5, on: 'echo-table', offset: 11, activity: 'spring-echo' },
      art('inner-stone:0', 'cave-stone', 8, 11), art('inner-stone:1', 'cave-stone', 17, 9),
      ...Array.from({ length: 9 }, (_, i) => art(`inner-curtain:${i}`, 'cave-falls', 2 + i * 2, 14, 2, 1, { ground: true, solid: false, frames: 3, animated: true })),
      exit('outer-cave-return', 11, 13, 'caveentry', 9, 4, 'down'),
    ], people: [],
  },
};
