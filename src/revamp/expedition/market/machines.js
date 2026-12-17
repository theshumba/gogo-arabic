// One machine for every region. A lever changes what the machine actually
// displays. A player may explore it without a move limit or any payment.
const move = (label, fn) => ({ label, fn });
const cap = (v, h = 4) => Math.max(0, Math.min(h, v));
const mod = (n, k) => ((n % k) + k) % k;
function slide(a, i, j, amount = 1, limits = [4, 4, 4]) {
  const b = [...a],
    n = Math.min(a[i], amount, limits[j] - a[j]);
  b[i] -= n;
  b[j] += n;
  return b;
}
function spin(a, offsets, n) {
  return a.map((u, i) => mod(u + offsets[i], n));
}
const rotate = ([a, b, c, d]) => [d, a, b, c];
const middle = ([a, b, c, d]) => [a, c, b, d];
const lightNames = ['Lower', 'Middle', 'Upper'];
export const machines = [
  {
    name: 'Three baskets',
    unit: 'Pears',
    start: [4, 2, 0],
    rule: 'The sorter sends one pear at a time around the three baskets. Each basket holds four.',
    levers: [
      move('Left to centre', (a) => slide(a, 0, 1)),
      move('Centre to right', (a) => slide(a, 1, 2)),
      move('Right to left', (a) => slide(a, 2, 0)),
    ],
  },
  {
    name: 'The rain tanks',
    unit: 'Water',
    start: [8, 0, 0],
    rule: 'Pour until one tank is empty or the other is full. The tanks hold eight, five and three cups.',
    levers: [
      [0, 1],
      [0, 2],
      [1, 0],
      [1, 2],
      [2, 0],
      [2, 1],
    ].map(([i, j]) =>
      move([8, 5, 3][i] + ' to ' + [8, 5, 3][j], (a) => slide(a, i, j, 8, [8, 5, 3]))
    ),
  },
  {
    name: 'Sun tower mirrors',
    unit: 'Mirror',
    start: [0, 2, 1],
    rule: 'A quarter turn of the frame turns two mirrors together. The centre mirror also has a handle of its own.',
    levers: [
      move('West frame', (a) => spin(a, [1, 1, 0], 4)),
      move('Centre', (a) => spin(a, [0, 1, 0], 4)),
      move('East frame', (a) => spin(a, [0, -1, 1], 4)),
    ],
  },
  {
    name: 'Steam under the steps',
    unit: 'Warmth',
    start: [1, 0, 0],
    rule: 'Light the first grate to add two marks of heat. Open either pipe to pass one mark onward. The vent cools every room by one. No room holds more than four.',
    levers: [
      move('Feed grate', ([a, b, c]) => [cap(a + 2), b, c]),
      move('Upper pipe', (a) => slide(a, 0, 1)),
      move('Lower pipe', (a) => slide(a, 1, 2)),
      move('Open vent', (a) => a.map((v) => cap(v - 1))),
    ],
  },
  {
    name: 'Lantern shutters',
    unit: 'Windows',
    start: [0, 0, 0, 0],
    rule: 'A cord switches a pair of windows. The little brass catch switches just the rightmost one. Light the windows in the drawing.',
    levers: [
      move('First pair', (a) => spin(a, [1, 1, 0, 0], 2)),
      move('Middle pair', (a) => spin(a, [0, 1, 1, 0], 2)),
      move('Last pair', (a) => spin(a, [0, 0, 1, 1], 2)),
      move('Catch', (a) => spin(a, [0, 0, 0, 1], 2)),
    ],
  },
  {
    name: 'The tile rack',
    unit: 'Tiles',
    start: [1, 2, 3, 4],
    rule: 'Slide the last tile to the front, swap the two middle tiles or turn the whole rack around. Match the shapes and the colours.',
    levers: [
      move('Slide', rotate),
      move('Swap middle', middle),
      move('Turn rack', (a) => [...a].reverse()),
    ],
  },
  {
    name: 'Windmill teeth',
    unit: 'Teeth',
    start: [0, 0, 0],
    rule: 'The right gear has twice as many teeth on its handle. Turn it to move two marks at once. The centre gear runs backwards when either side turns. Each wheel has six stops.',
    levers: [
      move('Left wheel', (a) => spin(a, [1, -1, 0], 6)),
      move('Free axle', (a) => spin(a, [0, 1, 1], 6)),
      move('Right wheel', (a) => spin(a, [0, -1, 2], 6)),
    ],
  },
  {
    name: 'The lamp lift',
    unit: 'Floor and lamps',
    start: [0, 0, 0, 0],
    rule: 'Travel to a floor and switch its lamp. Finish with the lift at the level shown. The lamps run from the lowest floor to the highest.',
    levers: [
      move('Go up', ([a, ...rest]) => [cap(a + 1, 2), ...rest]),
      move('Go down', ([a, ...rest]) => [cap(a - 1, 2), ...rest]),
      move('Switch lamp', (a) => a.map((n, i) => (i === a[0] + 1 ? 1 - n : n))),
    ],
  },
  {
    name: 'Wind tower',
    unit: 'Height, drift, breeze',
    start: [0, 1, 1],
    rule: 'Each flight moves with the breeze. Choose left, straight or right as well. Climb past level three to return to ground level. A turn of the vane changes only the breeze.',
    levers: [
      ...[0, 1, 2].map((k) =>
        move(['Fly left', 'Climb', 'Fly right'][k], ([h, x, v]) => [
          mod(h + 1, 4),
          cap(x + v + k - 2, 3),
          v,
        ])
      ),
      move('Turn vane', ([h, x, v]) => [h, x, (v + 1) % 3]),
    ],
  },
  {
    name: 'Letterpress',
    unit: 'Lines',
    start: [1, 2, 3, 4],
    rule: 'The printed sentence reads from the right. Move the rightmost block to the left edge or swap either end pair.',
    levers: [
      move('Send to left', ([a, b, c, d]) => [b, c, d, a]),
      move('Right pair', ([a, b, c, d]) => [b, a, c, d]),
      move('Left pair', ([a, b, c, d]) => [a, b, d, c]),
    ],
  },
  {
    name: 'Rail crane',
    unit: 'Trolleys',
    start: [1, 2, 3, 0],
    rule: 'One space on the rail is empty. The crane may lift any trolley into the gap. Numbers stay with their loads.',
    levers: [1, 2, 3].map((n) =>
      move('Lift ' + n, (a) => a.map((v) => (v === 0 ? n : v === n ? 0 : v)))
    ),
  },
  {
    name: 'Glass beds',
    unit: 'Sunlight',
    start: [0, 0, 0],
    rule: 'Open the roof to add one mark of light to all three beds. A shade cuts two marks from a single bed. The glass holds up to four marks.',
    levers: [
      move('Open roof', (a) => a.map((n) => cap(n + 1))),
      ...[0, 1, 2].map((j) =>
        move(['West shade', 'Centre shade', 'East shade'][j], (a) =>
          a.map((n, i) => (i === j ? cap(n - 2) : n))
        )
      ),
    ],
  },
];
export const equal = (a, b) => a.length === b.length && a.every((n, i) => n === b[i]);
export function search(c, start, goal = null) {
  const queue = [start],
    paths = [''],
    seen = new Set([start.join('')]),
    moves = machines[c].levers;
  for (let i = 0; i < queue.length; i++) {
    const a = queue[i];
    if (goal && equal(a, goal)) return paths[i];
    for (let j = 0; j < moves.length; j++) {
      const next = moves[j].fn(a),
        code = next.join('');
      if (seen.has(code)) continue;
      seen.add(code);
      queue.push(next);
      paths.push(paths[i] + j);
    }
  }
  return goal ? null : queue.map((a, i) => [a, paths[i]]);
}
export function reading(c, a) {
  if (c === 2) return a.map((x) => ['Up', 'Right', 'Down', 'Left'][x]).join(', ');
  if (c === 4) return a.map((x) => (x ? 'Lit' : 'Dark')).join(', ');
  if (c === 7)
    return (
      lightNames[a[0]] +
      ' floor · ' +
      a
        .slice(1)
        .map((x) => (x ? 'Lit' : 'Dark'))
        .join(', ')
    );
  if (c === 8)
    return (
      'Height ' +
      a[0] +
      ', lane ' +
      (a[1] + 1) +
      ', ' +
      ['west wind', 'still air', 'east wind'][a[2]]
    );
  if (c === 10) return a.map((n) => n || 'Space').join(', ');
  return a.join(' · ');
}
// Each target is part of its seasonal order. Read the four numeral blocks
// in a row as separate targets. The letterpress uses the same physical
// permutations to order four Arabic words on the printed sheet.
const sizes = [
  '312 132 123 024',
  '620 251 143 413',
  '121 233 203 300',
  '440 213 423 434',
  '1111 0111 1011 1000',
  '1432 3124 1423 2134',
  '145 115 532 401',
  '2100 2101 1101 0111',
  '222 021 230 020',
  '2431 3214 4231 4213',
  '1023 3102 0123 3120',
  '123 203 214 014',
].map((s) => s.split(' ').map((a) => Array.from(a, Number)));
export const target = (c, s) => sizes[c][s];
export const print = [
  ['تَفَتَّحَ زَهْرُ التُّفَّاحِ الْيَوْمَ.', 'The apple blossom opened today.'],
  ['اِفْتَحُوا النَّوَافِذَ بَعْدَ الْغُرُوبِ.', 'Open the windows after sunset.'],
  ['عَادَ التَّلَامِيذُ إِلَى الْمَدْرَسَةِ.', 'The pupils returned to school.'],
  ['غَطَّى الثَّلْجُ سَطْحَ الْمَطْبَعَةِ.', 'Snow covered the roof of the print shop.'],
];
export function typeset(s, state) {
  const order = target(9, s),
    words = print[s][0].split(' ');
  return state.map((v) => words[order.indexOf(v)]).join(' ');
}
export function turn(c, orders) {
  let a = machines[c].start;
  for (const d of orders) a = machines[c].levers[d].fn(a);
  return a;
}
export const limit = 80;
export function desk(c, s, orders) {
  const current = turn(c, orders),
    goal = target(c, s),
    solution = search(c, current, goal);
  return {
    ...machines[c],
    c,
    s,
    current,
    goal,
    solution,
    solved: solution === '',
    blocked: orders.length >= limit,
  };
}
