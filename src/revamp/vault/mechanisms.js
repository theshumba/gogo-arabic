// Each of the ten instruments has its own state and two physical controls.
// A complete directed search is cheap here. The largest panel has 256 states.
// This also makes help recover from any wrong move, without a reset or timer.
const rotated = (a) => [...a.slice(1), a[0]];
const bits = (a) => a.map((v) => (v ? 'On' : 'Off')).join(' · ');
const compass = ['N', 'E', 'S', 'W'];
export const systems = [
  {
    name: 'Meter drum',
    word: 'maa',
    tap: 'Add one',
    press: 'Add three',
    tip: 'The scale goes from 0 to 10 and then back to 0. Passing the target can be quicker than inching ahead.',
    base: [0],
    read: ([n]) => n + ' marks',
    move: ([n], p) => [(n + (p ? 3 : 1)) % 11],
  },
  {
    name: 'Shutter rack',
    word: 'bab',
    tap: 'Flip the first',
    press: 'Move first to end',
    tip: 'Flip the left shutter, then move it to the other end. A whole turn brings the rack back in order.',
    base: [0, 1, 0, 0],
    read: bits,
    move: (a, p) => (p ? rotated(a) : [1 - a[0], ...a.slice(1)]),
  },
  {
    name: 'Coupled wheels',
    word: 'islah',
    tap: 'Left +1',
    press: 'Left −1, right +1',
    tip: 'Each wheel rolls from 4 to 0. Get the right wheel in place first. Taps can then fix the left one.',
    base: [0, 0],
    read: ([a, b]) => 'Left ' + a + ' · Right ' + b,
    move: ([a, b], p) => [(a + (p ? 4 : 1)) % 5, (b + Number(p)) % 5],
  },
  {
    name: 'Wind vane',
    word: 'rih',
    tap: 'Turn with wind',
    press: 'Reverse wind',
    tip: 'There are six stops around the rim. Match both the stop and the wind direction.',
    base: [1, 0],
    read: ([n, d]) => n + 1 + ' · ' + (d ? 'anticlockwise' : 'clockwise'),
    move: ([n, d], p) => (p ? [n, 1 - d] : [(n + (d ? 5 : 1)) % 6, d]),
  },
  {
    name: 'Tower clock',
    word: 'waqt',
    tap: 'Add 15 minutes',
    press: 'Add 2 hours',
    tip: 'Four quarter turns make an hour. After twelve the hour hand comes back to one.',
    base: [0, 0],
    read: ([h, m]) => (h || 12) + ':' + ['00', '15', '30', '45'][m],
    move: ([a, b], p) => [(a + (p ? 2 : Number(b === 3))) % 12, p ? b : (b + 1) % 4],
  },
  {
    name: 'Letter press',
    word: 'kitab',
    tap: 'Top to bottom',
    press: 'Swap top pair',
    tip: 'Read from the top down. Rotate two neighbouring blocks to the top to swap them.',
    base: [0, 1, 2, 3],
    read: (a) => a.map((n) => n + 1).join(' · '),
    move: (a, p) => (p ? [a[1], a[0], a[2], a[3]] : rotated(a)),
  },
  {
    name: 'Lamp register',
    word: 'fanus',
    tap: 'Send dark',
    press: 'Send light',
    tip: 'Every signal pushes the other lamps one place left. Read the target from left to right.',
    base: [0, 0, 1, 1, 0],
    read: bits,
    move: (a, p) => [...a.slice(1), Number(p)],
  },
  {
    name: 'Counterweights',
    word: 'mizan',
    tap: 'Lift left',
    press: 'Swap sides',
    tip: 'Lift the left weight one mark. At 5 it drops back to 0. Swap it across when the right side needs a lift.',
    base: [0, 1],
    read: ([a, b]) => 'Left ' + a + ' · Right ' + b,
    move: ([a, b], p) => (p ? [b, a] : [(a + 1) % 6, b]),
  },
  {
    name: 'Three sluices',
    word: 'hawd',
    tap: 'Left to middle',
    press: 'Rotate left',
    tip: 'Tap pours one measure from the first basin to the second. Rotate the basins to choose a different pair.',
    base: [3, 1, 2],
    read: (a) => a.join(' · '),
    move: ([a, b, c], p) => (p ? [b, c, a] : a ? [a - 1, b + 1, c] : [a, b, c]),
  },
  {
    name: 'Four crossings',
    word: 'masar',
    tap: 'Turn top left',
    press: 'Move plates clockwise',
    tip: 'The pipes read across each row. Tap rotates only the top left arrow. Press cycles the plates without turning their arrows.',
    base: [0, 1, 2, 3],
    read: ([a, b, c, d]) => compass[a] + ' ' + compass[b] + ' / ' + compass[c] + ' ' + compass[d],
    move: ([a, b, c, d], p) => (p ? [c, a, d, b] : [(a + 1) % 4, b, c, d]),
  },
];
export const transform = (shape, a, button) => systems[shape].move(a, button === 'press');
export const equal = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const reach = new Map();
const code = (a) => a.join('.');
function spread(shape, from) {
  const key = shape + '/' + code(from);
  if (reach.has(key)) return reach.get(key);
  const seen = new Map([[code(from), { dial: from, actions: [] }]]);
  for (const { dial, actions } of seen.values())
    for (const action of ['tap', 'press']) {
      const next = transform(shape, dial, action),
        k = code(next);
      if (!seen.has(k)) seen.set(k, { dial: next, actions: [...actions, action] });
    }
  if (reach.size > 256) reach.clear();
  reach.set(key, seen);
  return seen;
}
export const solve = (shape, from, to) => spread(shape, from).get(code(to))?.actions;
export const possible = (shape, from = systems[shape].base) => [...spread(shape, from).values()];
// Final settings are written by hand on each job card. Build earlier
// dial states backwards at a known distance to make practice progressive.
const reverseCache = new Map();
function inward(shape) {
  if (!reverseCache.has(shape)) {
    const vertices = possible(shape).map(({ dial }) => dial);
    const links = new Map(vertices.map((d) => [code(d), []]));
    for (const d of vertices)
      for (const button of ['tap', 'press']) links.get(code(transform(shape, d, button))).push(d);
    reverseCache.set(shape, links);
  }
  return reverseCache.get(shape);
}
export function prepare(shape, to, depth, seed) {
  const links = inward(shape),
    seen = new Set([code(to)]);
  let front = [to];
  for (let n = 0; n < depth; n++) {
    const next = [];
    for (const v of front)
      for (const u of links.get(code(v))) {
        const key = code(u);
        if (!seen.has(key)) {
          seen.add(key);
          next.push(u);
        }
      }
    if (!next.length) break;
    front = next;
  }
  return front[seed % front.length];
}
