const rows = Array.from({ length: 36 }, (_, y) => Array.from({ length: 32 }, (_, x) => x < 2 || y < 2 || x >= 30 || y >= 34 ? 'B' : '.'));
for (const [x, y, w, h] of [[12, 26, 2, 10], [9, 17, 2, 11], [9, 26, 5, 2], [9, 15, 5, 2], [12, 0, 2, 18], [12, 19, 2, 9], [12, 8, 8, 2], [4, 28, 10, 2]]) for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) rows[y + dy][x + dx] = '=';
const exit = (id, x, y, to, ax, ay, dir) => ({ id, kind: 'exit', x, y, solid: false, warp: { to, x: ax, y: ay, dir } });
export const ROAD_MAP_IDS = { northroad: 'oasis_village:palm_groves:grove-path' };
export const ROAD_PLACE_NAMES = { northroad: 'The northern road' };
export const ROAD_SPACES = { northroad: {
  name: 'The northern road', w: 32, h: 36, interior: false, floor: 'sand', districtId: 'oasis_village:palm_groves',
  ground: rows.map((row) => row.join('')), start: { x: 12, y: 26, dir: 'up' },
  boundaryOpenings: [{ x: 10, y: 31, w: 6, h: 5 }, { x: 10, y: 0, w: 6, h: 5 }],
  objects: [
    { id: 'running-post', kind: 'signpost', x: 14, y: 25, activity: 'road-running', look: 'A long path is a good place to practise running.' },
    { id: 'return-ledge', kind: 'ledge', x: 11, y: 18, w: 13, h: 1, ground: true, jumpDirection: 'down', activity: 'road-ledge', look: 'A low ledge. Walk around its western end to go up; hop down on the return.' },
    { id: 'pen-top', kind: 'fence-horizontal', x: 16, y: 3, w: 8, h: 1, ground: true, look: 'The camel rests within this wooden pen.' },
    { id: 'pen-west', kind: 'fence-vertical', x: 16, y: 4, w: 1, h: 6, ground: true },
    { id: 'pen-east', kind: 'fence-vertical', x: 23, y: 4, w: 1, h: 6, ground: true },
    { id: 'pen-front-west', kind: 'fence-horizontal', x: 16, y: 10, w: 3, h: 1, ground: true },
    { id: 'pen-front-east', kind: 'fence-horizontal', x: 21, y: 10, w: 3, h: 1, ground: true },
    { id: 'camel', kind: 'camel', x: 20, y: 5, w: 3, h: 2, word: 'jamal', look: 'The camel rests beside the grove gate.' },
    { id: 'feed-stand', kind: 'storage-shelf', x: 17, y: 7, w: 2, activity: 'road-straw', look: 'Straw rests above the sand on the feed stand.' },
    { id: 'gate-straw', kind: 'on-surface', asset: 'straw', x: 17, y: 7, word: 'tibn', on: 'feed-stand', offset: 5, activity: 'road-straw', look: 'Straw for the camel, ready on the feed stand.' },
    ...[[3, 5], [4, 13], [3, 22], [5, 29], [26, 5], [27, 12], [27, 24], [24, 31]].map(([x, y], index) => ({ id: `road-palm:${index}`, kind: 'palm', x, y, w: 2, word: 'nakhla' })),
    ...[[7, 7], [6, 19], [6, 24], [24, 15], [25, 21], [20, 29]].map(([x, y], index) => ({ id: `road-rock:${index}`, kind: 'rock', x, y, word: 'sakhra' })),
    exit('grove-gate', 12, 3, 'groveentry', 31, 32, 'up'),
    exit('village-return', 12, 29, 'village', 11, 2, 'down'),
    exit('workyard-return', 4, 28, 'backlanes', 31, 5, 'down'),
  ], people: [],
} };

// Directed edge only. The walker still checks the landing against actual collision and occupancy.
export function roadTransition(map, from, direction) {
  const [dx, dy] = { down: [0, 1], left: [-1, 0], right: [1, 0], up: [0, -1] }[direction] || [0, 0];
  const x = from.x + dx, y = from.y + dy;
  const ledge = map.interactions.find((item) => item.kind === 'ledge' && item.jumpDirection === direction && x >= item.x && x < item.x + item.w && y === item.y);
  return ledge ? { x: from.x + dx * 2, y: from.y + dy * 2, kind: 'jump' } : null;
}
