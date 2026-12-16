import { mix } from '../routes.js';

// The nine pegs on the folding atlas operate in sets. A click flips the
// selected peg and every linked peg. Links are reversible and never random.
// Nouns are unmodified entries from the course. Each describes a map layer.
const folios = [
  [
    'School lane',
    'tree row',
    'shajara',
    'tariq',
    'row',
    'The apple trees stand along the cart road. A single drawbar joins each row.',
  ],
  [
    'Return towpath',
    'basket handles',
    'salla',
    'maa',
    'cross',
    'The handles hang from two ropes crossed over the water.',
  ],
  [
    'Shade times',
    'shade wall',
    'zill',
    'shams',
    'column',
    'The lamps are arranged from dawn to the last strip of shade.',
  ],
  [
    'Lift queue',
    'wool edge',
    'qumash',
    'nafidha',
    'diag',
    'Follow a thread to the nearest stitch in each diagonal direction.',
  ],
  [
    'Second landing',
    'boat slips',
    'qarib',
    'bawwaba',
    'bend',
    'Two ropes hold each berth, one towards land and one towards the last slip.',
  ],
  [
    'Trays on the cart',
    'press bench',
    'mikbas',
    'tariq',
    'square',
    'The press holds four corners of a tray at once.',
  ],
  [
    'The shared row',
    'seed beds',
    'badhra',
    'haql',
    'cross',
    'Each water point serves the four nearest beds.',
  ],
  [
    'Hook numbers',
    'lamp rack',
    'misbah',
    'daw',
    'mirror',
    'Each lamp appears twice across the middle of the glass.',
  ],
  [
    'Sail tracings',
    'wind chart',
    'rih',
    'nafidha',
    'diag',
    'Diagonal seams join the corner patches of adjacent sailcloth.',
  ],
  [
    'Market benches',
    'seating row',
    'saff',
    'maa',
    'row',
    'Each peg moves one short section of the seating rail.',
  ],
  [
    'First train',
    'platform clock',
    'shihna',
    'waqt',
    'bend',
    'The empty cart crosses one track and then turns along the platform.',
  ],
  [
    'Second watch',
    'sun clock',
    'nahar',
    'zill',
    'mirror',
    'The two clocks face each other across the narrow skylight.',
  ],
];
const modes = {
  row: 'Flip this peg and its immediate neighbours in the same row.',
  column: 'Flip this peg and the next peg above and below it.',
  cross: 'Flip this peg and its four nearest neighbours, up, down, left and right.',
  diag: 'Flip this peg and the four adjoining diagonal pegs.',
  bend: 'Flip this peg, the peg above it and the one to its right.',
  square: 'Flip the square of four pegs starting here and extending right and down.',
  mirror:
    'Flip this peg and its reflection across the vertical centre line. The middle column moves alone.',
};
export function neighbours(mode, index, reverse = false) {
  let mask = 0;
  for (let i = 0; i < 9; i++) {
    const x = ((i % 3) - (index % 3)) * (reverse ? -1 : 1),
      y = Math.floor(i / 3) - Math.floor(index / 3);
    if (
      i === index ||
      (mode === 'row' && !y && Math.abs(x) === 1) ||
      (mode === 'column' && !x && Math.abs(y) === 1) ||
      (mode === 'cross' && Math.abs(x) + Math.abs(y) === 1) ||
      (mode === 'diag' && Math.abs(x) === 1 && Math.abs(y) === 1) ||
      (mode === 'bend' && ((!x && y === -1) || (!y && x === 1))) ||
      (mode === 'square' && (x === 1 || x === 0) && (y === 1 || y === 0)) ||
      (mode === 'mirror' && !y && i % 3 === 2 - (index % 3))
    )
      mask |= 1 << i;
  }
  return mask;
}
const cache = new Map();
// Work backwards from the finished folio. The queue doubles as a very small
// catalogue of possible starts, so even a damaged save cannot strand a map.
function reach(mode, reverse) {
  const key = mode + Number(reverse);
  if (cache.has(key)) return cache.get(key);
  const links = Array.from({ length: 9 }, (_, i) => neighbours(mode, i, reverse));
  const dist = [0],
    hint = [],
    queue = [0];
  for (let head = 0; head < queue.length; head++) {
    const mask = queue[head];
    for (let i = 0; i < 9; i++) {
      const next = mask ^ links[i];
      if (dist[next] !== undefined) continue;
      dist[next] = dist[mask] + 1;
      hint[next] = i;
      queue.push(next);
    }
  }
  const result = { links, dist, hint, starts: queue.filter((m) => dist[m] >= 3 && dist[m] <= 6) };
  cache.set(key, result);
  return result;
}
export function folio(q) {
  const [title, part, one, two, mode, description] = folios[q.world.c];
  const flipped = q.choice === 2;
  const { links, dist, hint, starts } = reach(mode, flipped);
  const seed = mix(q.site.seed + q.choice * 853 + q.snapshot.port * 31 + q.snapshot.story * 101);
  const offset = ((seed % 3) + 1) * 7;
  const target =
    [
      0b101010101, 0b111010000, 0b000111010, 0b011010110, 0b010111010, 0b101111000, 0b111000101,
      0b001011110,
    ][(seed >>> 3) % 8] ^ (flipped ? offset : 0);
  const start = starts[seed % starts.length];
  const remaining = Number.isInteger(q.plate) && dist[q.plate] !== undefined ? q.plate : start;
  const layers = flipped ? [two, one] : [one, two];
  const rules = flipped
    ? modes[mode].replace('right and down', 'left and down').replace('its right', 'its left')
    : modes[mode];
  return {
    title,
    part,
    description,
    mode,
    rules,
    layers,
    target,
    remaining,
    start,
    links,
    hint: hint[remaining],
    visible: remaining ^ target,
    solved: !remaining,
  };
}
