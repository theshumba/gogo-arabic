import { mix, worlds } from '../routes.js';
import { pathTo } from '../country.js';
import { directions } from '../walk.js';
import { neighbourhoods } from '../ports/people.js';
export const desks = [
  // steward x,y | notebook | tables | high shelves | tag | plants
  [
    [5, 5],
    [16, 6],
    [
      [3, 9],
      [10, 9],
      [17, 9],
    ],
    [
      [1, 4],
      [18, 4],
    ],
    [19, 5],
    [
      [1, 10],
      [20, 10],
    ],
  ],
  [
    [16, 6],
    [4, 5],
    [
      [3, 8],
      [7, 10],
      [14, 10],
    ],
    [[13, 4]],
    [2, 5],
    [
      [19, 4],
      [18, 4],
      [20, 10],
    ],
  ],
  [
    [7, 6],
    [16, 5],
    [
      [4, 9],
      [12, 8],
      [17, 10],
    ],
    [[1, 4]],
    [19, 6],
    [
      [1, 9],
      [19, 4],
    ],
  ],
  [
    [15, 5],
    [3, 6],
    [
      [4, 10],
      [8, 8],
      [15, 9],
    ],
    [
      [4, 4],
      [17, 4],
    ],
    [18, 9],
    [],
  ],
  [
    [4, 5],
    [17, 9],
    [
      [7, 9],
      [12, 7],
      [16, 5],
    ],
    [],
    [2, 10],
    [[19, 4]],
  ],
  [
    [16, 6],
    [5, 7],
    [
      [3, 10],
      [9, 9],
      [16, 10],
    ],
    [
      [5, 4],
      [16, 4],
    ],
    [2, 6],
    [[19, 5]],
  ],
  [
    [6, 6],
    [15, 5],
    [
      [4, 10],
      [13, 10],
      [17, 8],
    ],
    [[1, 4]],
    [17, 5],
    [
      [3, 7],
      [4, 4],
      [19, 10],
    ],
  ],
  [
    [13, 6],
    [3, 5],
    [
      [5, 9],
      [10, 7],
      [17, 9],
    ],
    [[17, 4]],
    [2, 8],
    [],
  ],
  [
    [4, 6],
    [15, 5],
    [
      [6, 9],
      [13, 9],
      [17, 7],
    ],
    [],
    [3, 10],
    [[20, 4]],
  ],
  [
    [17, 5],
    [2, 9],
    [
      [4, 6],
      [8, 8],
      [15, 9],
    ],
    [
      [1, 4],
      [17, 4],
    ],
    [19, 10],
    [
      [5, 10],
      [4, 10],
    ],
  ],
  [
    [5, 6],
    [11, 6],
    [
      [4, 10],
      [13, 9],
      [17, 6],
    ],
    [[14, 4]],
    [2, 5],
    [],
  ],
  [
    [16, 6],
    [5, 6],
    [
      [3, 9],
      [10, 8],
      [17, 9],
    ],
    [],
    [2, 5],
    [
      [19, 4],
      [1, 4],
    ],
  ],
];
export const width = 22,
  height = 13;
export const tile = (x, y) => y * width + x;
export const point = (cell) => ({ x: cell % width, y: Math.floor(cell / width) });
export const roomNames = ['Outpost', 'Ruins', 'Lookout', 'Spring', 'Vault', 'Hidden annex'];
export const doors = ['Outpost', 'Ruins', 'Lookout', 'Spring', 'Vault'];
export const names = [
  ['Press office', 'Mill steps', 'Sun clock', 'Mill cistern', 'Seed archive', 'First orchard'],
  ['Basket house', 'Towpath court', 'Rain window', 'Reed pool', 'Dye archive', 'Splice loft'],
  ['Shade house', 'Salt ramp', 'Night dial', 'Well head', 'Route archive', 'Half-letter room'],
  ['Weaving room', 'Old lift', 'Snow window', 'Warm pools', 'Winter archive', 'Hem room'],
  ['Ticket hall', 'Drydock', 'Tide dial', 'Freshwater cut', 'Ferry archive', 'Boat school'],
  ['Kiln office', 'Clay court', 'Vent tower', 'Cooling channel', 'Glaze archive', 'Test kiln'],
  [
    'Seed house',
    'Granary yard',
    'Season dial',
    'Irrigation well',
    'Harvest archive',
    'Borrowed row',
  ],
  ['Hook room', 'Stone ramp', 'Mirror hall', 'Cave stream', 'Lamp archive', 'Reflector gallery'],
  [
    'Canvas loft',
    'Airship cradle',
    'Bearing dial',
    'Rain collector',
    'Chart archive',
    'Chart classroom',
  ],
  ['Seat office', 'Market arcade', 'Closing clock', 'Wash court', 'Stall archive', 'Open table'],
  ['Freight office', 'Rail depot', 'Shift clock', 'Reservoir', 'Cargo archive', 'Platform office'],
  ['Watch room', 'Service ramp', 'Orbit dial', 'Condensation well', 'Time archive', 'Twin windows'],
];
export const colourPairs = [
  ['olive', 'brick'],
  ['pine', 'lagoon'],
  ['brick', 'azure'],
  ['indigo', 'mulberry'],
  ['azure', 'lagoon'],
  ['mulberry', 'brick'],
  ['olive', 'plum'],
  ['lagoon', 'indigo'],
  ['azure', 'mulberry'],
  ['plum', 'brick'],
  ['indigo', 'brick'],
  ['plum', 'lagoon'],
];
export const home = () => ({ x: 10, y: 10 });
export const sides = [
  { x: 2, y: 7 },
  { x: 19, y: 7 },
];
export const roomFor = (site, n) => names[worlds[site.world].c][n];
export function wagonPlan(site) {
  const k = mix(site.seed + 816),
    flip = !!(k & 1),
    y = 6 + ((k >> 1) & 1);
  const mirror = (x, row) => tile(flip ? 21 - x : x, row);
  const columns = [
    [4, 5],
    [17, 5],
    [4, 10],
    [17, 10],
  ];
  const broken = [
    [
      [10, 6],
      [10, 7],
      [12, 8],
      [12, 9],
    ],
    [
      [9, 8],
      [9, 7],
      [11, 5],
      [11, 6],
      [13, 9],
    ],
    [
      [11, 8],
      [10, 8],
      [12, 7],
      [12, 6],
      [7, 6],
    ],
    [
      [9, 6],
      [9, 7],
      [11, 8],
      [11, 9],
      [13, 7],
    ],
    [
      [10, 7],
      [10, 8],
      [10, 9],
      [13, 6],
      [13, 8],
    ],
    [
      [9, 8],
      [10, 7],
      [12, 6],
      [12, 7],
      [14, 10],
    ],
  ][(k >>> 3) % 6];
  return {
    start: mirror(7, 8 + ((k >>> 6) & 1)),
    goal: mirror(14, y),
    columns,
    blocks: broken.map(([x, y]) => point(mirror(x, y))),
  };
}
export const activeWater = (site, state) => (site.seed & 1) ^ (state.flow & 1);
const within = (n, min, max) => Number.isInteger(n) && n >= min && n < max;
export function covers(o, x, y) {
  return x >= o.x && y >= o.y && x < o.x + o.w && y < o.y + o.h;
}
export function gap(a, b) {
  const dx = Math.max(0, b.x - a.x, a.x - b.x - (b.w || 1) + 1);
  const dy = Math.max(0, b.y - a.y, a.y - b.y - (b.h || 1) + 1);
  return dx + dy;
}
export function route(board, from, to) {
  if (!to) return null;
  if (!to.id) return pathTo(board, from, to);
  if (gap(from, to) <= to.range) return [];
  const paths = [];
  for (let x = to.x - to.range; x < to.x + to.w + to.range; x++)
    for (let y = to.y - to.range; y < to.y + to.h + to.range; y++) {
      if (gap({ x, y }, to) > to.range || !board.clear(x, y)) continue;
      const steps = pathTo(board, from, { x, y });
      if (steps) paths.push(steps);
    }
  return paths.sort((a, b) => a.length - b.length)[0] ?? null;
}
export function beside(board, at, dir) {
  const step = directions.find((d) => d.name === dir);
  const items = board.things.filter((o) => o.id && gap(at, o) <= o.range);
  return (
    items.find((o) => gap(at, o) === 0) ||
    items.find((o) => step && covers(o, at.x + step.dx, at.y + step.dy)) ||
    items[0]
  );
}
// The same footprints drive both the painting and the four-way search.
// Unlike the large field, these doors have individual arrival tiles.
export function room(site, n, state = {}) {
  const world = worlds[site.world],
    c = world.c,
    seed = mix(site.seed + n * 631),
    things = [],
    blocked = new Set();
  const name = names[c][n];
  const add = (kind, x, y, w = 1, h = 1, id = null, label = null, solid = true, extra = {}) => {
    if (solid)
      for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) blocked.add(tile(i, j));
    things.push({ kind, x, y, w, h, id, label, solid, range: solid ? 1 : 0, ...extra });
  };
  const clear = (x, y) => within(x, 1, 21) && within(y, 4, 12) && !blocked.has(tile(x, y));
  add('exit', 10, 11, 2, 1, 'exit', 'Steps to ' + roomNames[Math.min(4, n)], false);
  if (n > 0) add('left', 1, 7, 1, 1, 'left', 'Door to ' + names[c][n - 1]);
  if (n < 4) add('right', 20, 7, 1, 1, 'right', 'Door to ' + names[c][n + 1]);
  const info = (x, y) => add('note', x, y, 2, 1, 'note', 'Read the work order');
  const token = (x, y) => add('mark', x, y, 1, 1, 'mark', 'Inspect the copper tag');
  if (n === 0) {
    const who = neighbourhoods[c].people[(site.world + site.v) % 3];
    const [[x, y], read, tables, shelves, tag, plants] = desks[c];
    add('steward', x, y, 1, 1, null, null, true, { row: who.row });
    add('counter', x - 1, y + 1, 3, 1, 'counter', 'Talk to ' + who.name, true, { who: who.name });
    add('work', 9, 4, 4, 1, 'work', name);
    for (const [x, y] of shelves) add('shelf', x, y, 3, 1);
    info(...read);
    token(...tag);
    for (let i = 0; i < 3; i++)
      add('parcel', ...tables[i], 2, 1, 'parcel' + i, 'Check parcel ' + (i + 1), true, {
        index: i,
      });
    for (const p of plants) add('planter', ...p);
  } else if (n === 1) {
    const plan = wagonPlan(site);
    for (const [x, y] of plan.columns) add('column', x, y);
    for (const { x, y } of plan.blocks) add('block', x, y);
    const goal = point(plan.goal),
      box = point(state.wagon ?? plan.start);
    add('socket', goal.x, goal.y, 1, 1, null, null, false);
    add('wagon', box.x, box.y, 1, 1, 'wagon', 'Push the cart');
    info(2, 9);
    token(19, 5);
    add('arch', 8, 4, 6, 1, 'work', 'Read the old arch');
    add('vine', 1, 4, 2, 1);
    add('vine', 19, 10, 2, 1);
  } else if (n === 2) {
    add('dial', 8, 4, 6, 1, 'work', 'Read the upper dial');
    add('shelf', 1, 4, 3, 1);
    info(2, 6);
    token(3, 10);
    const cells = [
      [
        [6, 7],
        [10, 9],
        [15, 7],
      ],
      [
        [6, 9],
        [11, 6],
        [15, 9],
      ],
      [
        [5, 8],
        [11, 8],
        [17, 8],
      ],
      [
        [6, 6],
        [10, 8],
        [15, 10],
      ],
    ][seed % 4];
    for (let i = 0; i < 3; i++)
      add('wheel', ...cells[i], 1, 1, 'wheel' + i, 'Turn pointer ' + (i + 1), true, { index: i });
    add('scope', 17, 5, 2, 1, 'scope', 'Look across ' + world.name);
    add('shelf', 18, 10, 2, 1);
  } else if (n === 3) {
    // Two sluices on separate islands. Closing the lower race creates
    // a high ford. Both banks stay reachable without resetting the room.
    const top = activeWater(site, state),
      open = state.flow >= 2;
    for (let x = 7; x <= 14; x++)
      for (let y = 4; y < 12; y++) {
        const land = x >= 10 && x <= 11 && y >= 5;
        const ford = (x < 10 || x > 11) && (y === 6 || y === 9);
        if (land) continue;
        if (ford && (open || ((x < 10 ? top : !top) ? y === 6 : y === 9)))
          add('ford', x, y, 1, 1, null, null, false);
        else add('water', x, y);
      }
    info(2, 5);
    token(18, 10);
    add('sluice', 5, 7, 1, 1, 'west', 'West sluice');
    add('sluice', 16, 7, 1, 1, 'east', 'East sluice');
    add('valve', 10, 5, 2, 1, 'release', 'Lift the centre gate');
    add('vine', 16, 4, 3, 1);
    add('vine', 2, 10, 2, 1);
    add('spring', 17, 5, 2, 1, 'work', 'Read the spring gauge');
  } else if (n === 4) {
    add('vault', 8, 4, 6, 1, 'vault', 'Inspect the vault door');
    add('shelf', 1, 4, 3, 1);
    add('shelf', 18, 4, 3, 1);
    info(3, 6);
    token(18, 6);
    for (let i = 0; i < 3; i++)
      add('seal', 5 + i * 5, 9, 2, 1, 'seal' + i, 'Press seal ' + (i + 1), false, { index: i });
    for (const x of [2, 19]) add('column', x, 10);
    add('case', 15, 6, 2, 1, 'case', 'Open the archive case');
    add('panel', 20, 7, 1, 1, 'passage', 'Inspect the side panel');
  } else {
    add('work', 9, 4, 4, 1, 'work', 'Read the final plate');
    add('shelf', 2, 4, 3, 1);
    add('shelf', 17, 4, 3, 1);
    add('map', 8, 7, 6, 2, 'map', 'Fit the district atlas');
    add('case', 17, 8, 2, 1, 'case', 'Inspect the restoration');
    info(3, 8);
    for (const x of [2, 19]) add('planter', x, 10);
  }
  return {
    site,
    world,
    c,
    seed,
    n,
    name,
    things,
    clear,
    blocked,
    get: (id) => things.find((o) => o.id === id),
  };
}
