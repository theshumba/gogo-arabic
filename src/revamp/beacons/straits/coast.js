// A column is one watershed, from the mountain lift to the fishing quay.
// Rival clubs travel along the same links the player sees on the coast chart.
export const clubs = [
  ['Brass Ferries', 'Keep the ferries running through the spring tides.', 'boatyard', 6],
  ['Pine Survey', 'Take the long mountain routes before the fog closes in.', 'observatory', 14],
  ['Madder Guild', 'Bring the cloth workshops into one continuous route.', 'dye shed', 4],
  ['Indigo Post', 'Open new crossings between the hills and the sea.', 'post office', 11],
];
export const regions = ['Field', 'Sea', 'Air'];
const places = [
  [
    'Fig Steps',
    'Press',
    'Help the pickers bring their baskets across the irrigation cuts.',
    'fig baskets',
    'stone steps',
    8,
  ],
  [
    'Copper Arcade',
    'Foundry',
    'Move water jars to the shaded end of the copper stalls.',
    'water jars',
    'shade screens',
    9,
  ],
  [
    'Reed School',
    'School',
    'Carry the pupils’ slate boards back from the reed beds.',
    'slate boards',
    'boardwalks',
    16,
  ],
  [
    'Carob Turn',
    'Granary',
    'Collect sacks left on the far side of the mill race.',
    'carob sacks',
    'mill gates',
    23,
  ],
  [
    'Dyers’ Alley',
    'Loom',
    'Bring the skeins inside before the next shower.',
    'red skeins',
    'drying racks',
    17,
  ],
  [
    'Citrus Wells',
    'Well',
    'Send clean well water to the grove workers.',
    'sealed flasks',
    'stone channels',
    10,
  ],
  [
    'Lantern Pier',
    'Lighthouse',
    'Bring spare lantern glass to the ferry landing.',
    'lantern panes',
    'pier rails',
    13,
  ],
  [
    'Pearl Slip',
    'Boatyard',
    'Return the boatwrights’ tools before the shallows drain.',
    'tool rolls',
    'slipways',
    21,
  ],
  [
    'Salt Fan',
    'Salt house',
    'Fetch drinking water for the crew on the salt pans.',
    'water casks',
    'landing stages',
    22,
  ],
  [
    'Twin Locks',
    'Lock tower',
    'Ferry the lock keepers’ mail across the two channels.',
    'mail sacks',
    'lock gates',
    1,
  ],
  [
    'Dusk Market',
    'Quay',
    'Get the morning catch ashore before the market closes.',
    'fish crates',
    'awning posts',
    7,
  ],
  [
    'Packet Bay',
    'Post',
    'Take the tide charts to the coastal post office.',
    'chart cases',
    'dock ladders',
    11,
  ],
  [
    'Pine Saddle',
    'Watch',
    'Return the survey notebooks from the high passes.',
    'notebooks',
    'windbreaks',
    20,
  ],
  [
    'Glass Summit',
    'Sun tower',
    'Carry new lenses to the watch on the bright ridge.',
    'lenses',
    'shutters',
    5,
  ],
  [
    'Star Terrace',
    'Observatory',
    'Collect weather readings from the three remote masts.',
    'readings',
    'weather masts',
    12,
  ],
  [
    'Bellows Cliff',
    'Windmill',
    'Bring sturdy fabric to the mill above the rapids.',
    'sail rolls',
    'mill sails',
    6,
  ],
  [
    'Amber Lift',
    'Cablehouse',
    'Drop food parcels at the top of the cable lift.',
    'food parcels',
    'rope guides',
    19,
  ],
  [
    'Cloud Steps',
    'Refuge',
    'Get dry blankets to the walkers above the fog.',
    'blankets',
    'roof panels',
    18,
  ],
];
const y = [7, 8, 7, 8, 7, 7, 12, 13, 11, 13, 11, 12, 3, 2, 3, 2, 3, 2];
export const districts = places.map(([name, landmark, job, cargo, works, surface], id) => {
  const region = Math.floor(id / 6),
    column = id % 6;
  return {
    id,
    name,
    landmark,
    job,
    cargo,
    works,
    surface,
    region,
    column,
    x: 2 + 4 * column,
    y: y[id],
    links: [
      column > 0 ? id - 1 : -1,
      column < 5 ? id + 1 : -1,
      ...(region === 0 ? [id + 6, id + 12] : [column]),
    ].filter((n) => n >= 0),
  };
});
export const cell = (x, y) => 25 * y + x;
export const xy = (n) => [n % 25, Math.floor(n / 25)];
export const offsets = [1, 25, -1, -25];
export const distance = (a, b) =>
  Math.abs((a % 25) - (b % 25)) + Math.abs(Math.floor(a / 25) - Math.floor(b / 25));
export const cardinal = ['east', 'south', 'west', 'north'];
// The collision mask is also the footprint of every obstacle in the painting.
// x = 1..23, y = 2..13. The usable envelope always includes the home lanes.
const skeletons = [
  [
    [6, 2, 2, 4],
    [6, 9, 2, 4],
    [16, 4, 2, 3],
    [16, 10, 2, 4],
    [11, 6, 3, 2],
  ],
  [
    [4, 4, 6, 2],
    [14, 9, 7, 2],
    [13, 2, 2, 4],
    [8, 9, 2, 5],
    [18, 3, 3, 2],
  ],
  [
    [4, 6, 4, 2],
    [9, 3, 2, 3],
    [10, 9, 3, 3],
    [14, 4, 4, 2],
    [17, 8, 2, 4],
    [5, 11, 2, 3],
  ],
  [
    [5, 3, 2, 7],
    [9, 11, 5, 2],
    [16, 6, 4, 2],
    [13, 2, 2, 6],
    [18, 11, 2, 3],
  ],
  [
    [4, 5, 5, 2],
    [7, 9, 6, 2],
    [11, 3, 4, 2],
    [16, 7, 5, 2],
    [15, 11, 2, 3],
  ],
  [
    [5, 2, 2, 4],
    [4, 9, 3, 2],
    [9, 4, 3, 4],
    [13, 9, 2, 4],
    [15, 3, 5, 2],
    [18, 8, 2, 3],
  ],
];
const posts = [
  [
    [4, 10],
    [12, 3],
    [20, 8],
  ],
  [
    [6, 8],
    [11, 7],
    [19, 6],
  ],
  [
    [6, 4],
    [12, 7],
    [20, 11],
  ],
  [
    [8, 7],
    [11, 4],
    [15, 10],
  ],
  [
    [6, 11],
    [12, 7],
    [18, 4],
  ],
  [
    [6, 7],
    [12, 11],
    [17, 6],
  ],
];
// Five starts either side, lead nearest the centre lane. Crew may pass each other.
const berths = [7, 4, 11, 13, 2];
const cache = new Map();
export function course(id) {
  if (cache.has(id)) return cache.get(id);
  const d = districts[id],
    index = (d.column + 2 * d.region) % 6;
  const mirror = d.region === 1,
    flip = d.region === 2;
  const point = (x, y) => cell(mirror ? 24 - x : x, flip ? 15 - y : y);
  const marks = posts[index].map(([x, y]) => point(x, y));
  if (mirror) marks.reverse();
  const open = new Set(),
    banks = [],
    fast = new Set(),
    soft = new Set();
  for (let y = 2; y < 14; y++) for (let x = 1; x < 24; x++) open.add(cell(x, y));
  skeletons[index].forEach(([x, y, w, h], i) => {
    const a = mirror ? 25 - x - w : x,
      b = flip ? 16 - y - h : y;
    banks.push({ x: a, y: b, w, h, type: (d.column + i) % 3 });
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) open.delete(cell(a + k, b + j));
  });
  const home = [2, 22].map((x) => berths.map((y) => cell(x, y)));
  for (const n of open) {
    if (marks.includes(n) || home[0].includes(n) || home[1].includes(n)) continue;
    const [x, y] = xy(n),
      drift = Math.floor((x + d.column * 2) / 5);
    if (y === 3 + ((drift * 3 + id) % 9) || y === 11 - ((drift * 3 + id) % 8)) fast.add(n);
    else if ((x + 2 * d.column) % 10 === 5 || ((x + 2 * d.column) % 10 === 6 && (y + id) % 4 < 3))
      soft.add(n);
  }
  const links = Array.from({ length: 375 }, (_, n) =>
    offsets.map((i) => n + i).filter((m) => open.has(m))
  );
  const board = { d, marks, home, open, fast, soft, banks, links };
  cache.set(id, board);
  return board;
}
