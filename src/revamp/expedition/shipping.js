import { mix, siteFor } from './routes.js';

const freight = [
  ['tamr', 'zabib', 'inab'],
  ['tin', 'khashab', 'hadid'],
  ['suf', 'qutn', 'qumash'],
  ['qamh', 'milh', 'daqiq'],
  ['kitab', 'qalam', 'hibr'],
  ['jarra', 'salla', 'kis'],
  ['badhra', 'zahra', 'nabta'],
  ['maqass', 'ibra', 'khayt'],
  ['qidr', 'siniyya', 'milaqa'],
  ['khubz', 'asal', 'shay'],
  ['jazar', 'basal', 'tamatim'],
  ['daftar', 'wathiqa', 'risala'],
];
export const helm = [
  { dx: 0, dy: -1, key: 'ArrowUp', label: 'North', icon: '↑' },
  { dx: -1, dy: 0, key: 'ArrowLeft', label: 'West', icon: '←' },
  { dx: 1, dy: 0, key: 'ArrowRight', label: 'East', icon: '→' },
  { dx: 0, dy: 1, key: 'ArrowDown', label: 'South', icon: '↓' },
];
const inside = (x, y) =>
  Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x <= 8 && y >= 0 && y <= 4;
export const pier = (p) => p.x === 8 && p.y === 2;
export function harbour(st, port) {
  const s = siteFor(st.site),
    seed = mix(s.seed + port.seed + 13);
  const parcels = freight[seed % freight.length],
    manifest = parcels[mix(seed + 1) % 3];
  const stops = parcels.map((id, i) => ({ id, x: 3, y: i * 2 }));
  const limit = mix(seed + 2) % 2;
  const hazards = [
    { x: 1, y: limit ? 1 : 3 },
    { x: 5, y: limit ? 2 : 4 },
    { x: 7, y: limit ? 0 : 3 },
  ];
  const currents = [
    { x: 2, y: 2, dy: limit ? 1 : -1 },
    { x: 6, y: 1 + limit, dy: limit ? -1 : 1 },
  ];
  return {
    stops,
    manifest,
    hazards,
    currents,
    port: port.id,
    site: s.id,
    trim: Boolean(st.field?.gear & 4),
  };
}
export const moored = (sea) => ({ site: sea.site, port: sea.port, x: 0, y: 2, cargo: null });
export function shipAt(sea, save) {
  return save &&
    sea.site === save.site &&
    sea.port === save.port &&
    inside(save.x, save.y) &&
    (!save.cargo || sea.stops.some((p) => p.id === save.cargo))
    ? save
    : moored(sea);
}
export const delivered = (sea, boat) => pier(boat) && boat.cargo === sea.manifest;
export function steer(sea, boat, dir) {
  if (dir === 'reset') return moored(sea);
  if (!Number.isInteger(dir) || !helm[dir]) return boat;
  const x = boat.x + helm[dir].dx;
  let y = boat.y + helm[dir].dy;
  if (!inside(x, y) || sea.hazards.some((p) => p.x === x && p.y === y)) return boat;
  const flow = !sea.trim && sea.currents.find((p) => p.x === x && p.y === y);
  if (flow) y += flow.dy;
  // A correct parcel stays in the hold. An incorrect parcel can always
  // be exchanged by sailing to another buoy, at no cost.
  const stop = sea.stops.find((p) => p.x === x && p.y === y);
  const cargo = boat.cargo === sea.manifest ? boat.cargo : stop?.id || boat.cargo;
  return { ...boat, x, y, cargo };
}

// A completed sample exchange earns a plain ship. Outfitting it at the
// station is optional and remains available to owners of older vessels.
export const plans = [
  [
    'Hull',
    'The shipwright has set aside a straight plank for the lower hull. Which tag is on it?',
    'lawh miqbad burghi',
  ],
  [
    'Rigging',
    'A loose corner of the sail needs a rope. Pick it out of the stores.',
    'habl shiraa khayt',
  ],
  ['Sail', 'The rigging is ready. Which bundle holds the sail?', 'shiraa isfin anjar'],
].map(([name, prompt, keys]) => ({ name, prompt, labels: keys.split(' ') }));

export const flags = [
  { name: 'Courier', id: 'color_red', reward: 'Earn a second fare per delivery.' },
  { name: 'Surveyor', id: 'color_blue', reward: 'Receive a spare part with each delivery.' },
  { name: 'Garden tender', id: 'color_green', reward: 'Raise habitat by one at each destination.' },
];
