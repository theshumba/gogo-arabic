// The four pedals have a physical meaning in each house. Only the mechanism
// responds to a pedal. Changing the floor plan cannot scramble the puzzle.
import { mix } from '../../expedition/routes.js';
export const signs = ['I', 'II', 'III', 'IV'];
const directions = ['North', 'East', 'South', 'West'];
const rotate = (a, d, n) => (a + d + n) % n;
const show = (a) => a.join(' · ');
const key = (a) => a.join(',');
const describe = ([q]) => 'Column ' + ((q % 9) + 1) + ', row ' + (Math.floor(q / 9) + 1);
const walk = (q, d) => q + [-9, 1, 9, -1][d];
const good = (q, d, blocked) =>
  q >= 0 &&
  q < 45 &&
  !(d === 1 && q % 9 === 0) &&
  !(d === 3 && q % 9 === 8) &&
  !blocked.includes(q);
export const reefs = [
  [3, 11, 14, 20, 25, 30, 34, 41],
  [0, 17, 22, 28, 41],
  [1, 8, 14, 17, 18, 20, 21, 30, 37, 43],
];
export const ribs = [
  [2, 7, 29, 31],
  [6, 10, 11, 14, 22, 33, 34, 40],
  [2, 8, 9, 11, 12, 14, 16, 18, 21, 29, 32, 33, 43],
];
function travel([pos], d, { blocks }, slide) {
  let q = pos;
  do {
    const t = walk(q, d);
    if (!good(t, d, blocks)) break;
    q = t;
  } while (slide);
  return [q];
}
// First mirror is nearest the source. Each brass frame can also sit edge on.
export const mirrors = [11, 15, 29, 33];
export const mirrorNames = ['clear', '/', '⧵'];
export function beam(values) {
  let q = 9,
    d = 1;
  const visited = new Set(),
    path = [q],
    turns = [];
  while (!visited.has(4 * q + d)) {
    visited.add(4 * q + d);
    const i = mirrors.indexOf(q);
    if (i >= 0 && values[i]) {
      d = values[i] === 1 ? [1, 0, 3, 2][d] : [3, 2, 1, 0][d];
      turns.push(i);
    }
    const next = walk(q, d);
    if (!good(next, d, [])) return { path, turns, end: q, d };
    q = next;
    path.push(q);
  }
  return { path, turns, end: -1, d: 0 };
}
export function tops(a) {
  return signs.map((_, i) => a.slice(1).indexOf(i));
}
const works = [
  {
    name: 'The copper stills',
    labels: ['Large to middle', 'Middle to small', 'Small to large', 'Middle to large'],
    tip: 'Pour until the receiving tank fills or the source runs dry. The numbers show measures held and tank size.',
    setup: (phase) => {
      const caps = [
        [6, 4, 1],
        [8, 5, 3],
        [10, 7, 4],
      ][phase];
      return { caps, initial: [caps[0], 0, 0] };
    },
    read: (a, b) => a.map((n, i) => n + '/' + b.caps[i]).join(' · '),
    step: (a, i, b) => {
      const [s, t] = [
          [0, 1],
          [1, 2],
          [2, 0],
          [1, 0],
        ][i],
        n = Math.min(a[s], b.caps[t] - a[t]);
      const v = a.slice();
      v[s] -= n;
      v[t] += n;
      return v;
    },
  },
  {
    name: 'The five shutters',
    labels: ['Shutters 1 & 2', 'Shutters 2 & 3', 'Shutters 3 & 4', 'Shutters 4 & 5'],
    tip: 'Exchange adjacent leaves. Each leaf carries one to five gold studs. Restore their order across the five arches.',
    setup: () => ({ initial: [1, 2, 3, 4, 5] }),
    step: (a, i) => {
      const r = a.slice();
      [r[i], r[i + 1]] = [r[i + 1], r[i]];
      return r;
    },
    read: show,
  },
  {
    name: 'The quarry clutch',
    labels: ['Left pair', 'Right pair', 'Reverse drive', 'Shift clutch'],
    tip: 'The driving gear turns forward while its neighbour goes back. Reverse changes direction. Shift alternates between turning together and turning in opposite directions. Only the three numbers matter.',
    setup: (phase) => ({ initial: [0, 0, 0, 0, 0], teeth: [4, 5, 6][phase] }),
    step: ([l, c, r, d, s], i, { teeth: n }) => {
      if (i === 2) return [l, c, r, 1 - d, s];
      if (i === 3) return [l, c, r, d, 1 - s];
      const v = d ? -1 : 1;
      return [rotate(l, i ? 0 : v, n), rotate(c, s ? v : -v, n), rotate(r, i ? v : 0, n), d, s];
    },
    read: (a) => show(a.slice(0, 3)),
  },
  {
    name: 'The wind basin',
    labels: directions,
    tip: 'Blow the dispatch boat along a straight line. It only stops against a reef or the bank. Bring it to the striped mooring.',
    setup: (phase) => ({ blocks: reefs[phase], initial: [36] }),
    step: (a, i, b) => travel(a, i, b, true),
    read: describe,
  },
  {
    name: 'The midnight exchange',
    labels: ['Forward one', 'Forward four', 'Wind back two', 'Admit ferry'],
    tip: 'Move the hour hand to the first unlit arrival and admit that ferry. Each admission moves the hand on an hour. Follow the timetable from left to right.',
    setup: (phase, seed) => ({
      initial: [0, 0],
      arrivals: Array.from({ length: phase + 1 }, (_, i) => mix(seed + i) % 12),
    }),
    step: ([h, n], i, b) =>
      i === 3
        ? h === b.arrivals[n]
          ? [rotate(h, 1, 12), n + 1]
          : [h, n]
        : [rotate(h, [1, 4, -2][i], 12), n],
    read: ([h, n], b) =>
      n === b.arrivals.length ? 'All ferries in' : (h || 12) + ' o’clock · ' + n + ' in',
  },
  {
    name: 'The rope loft',
    labels: ['Spindle I', 'Spindle II', 'Spindle III', 'Spindle IV'],
    tip: 'Lift the smallest coil on a spindle. Pick another spindle to lay it there, or pick the same one to put it back. A wide coil cannot rest on a smaller one.',
    setup: (phase) => ({ initial: [-1, ...Array(phase + 2).fill(0)] }),
    step: (a, i) => {
      const t = tops(a),
        r = a.slice();
      if (a[0] < 0) {
        if (t[i] !== -1) r[0] = i;
      } else if (t[i] === -1 || t[i] >= t[a[0]]) {
        r[t[a[0]] + 1] = i;
        r[0] = -1;
      }
      return r;
    },
    read: (a) =>
      a
        .slice(1)
        .map((i) => signs[i])
        .join(' · '),
  },
  {
    name: 'The daylit archive',
    labels: ['Upper left', 'Upper right', 'Lower left', 'Lower right'],
    tip: 'Light enters from the left. Each mirror turns from clear to a rising slash, then a falling slash, then clear. Reach the lit window with exactly the marked number of reflections.',
    setup: () => ({ initial: [0, 0, 0, 0] }),
    step: (a, i) => a.map((v, k) => (k === i ? (v + 1) % 3 : v)),
    read: (a) => {
      const { end, d, turns } = beam(a);
      return (
        directions[d] +
        ' ' +
        (d % 2 ? Math.floor(end / 9) + 1 : (end % 9) + 1) +
        ' · ' +
        turns.length +
        ' reflections'
      );
    },
  },
  {
    name: 'The quay crane',
    labels: ['Hoist', 'Run east', 'Lower', 'Run west'],
    tip: 'Guide the sling through the spaces between the wooden braces. Lift the red parcel before going on to the striped landing.',
    setup: (phase) => ({ blocks: ribs[phase], initial: [0, 0], pick: 35 }),
    step: ([q, got], i, b) => {
      const [p] = travel([q], i, b, false);
      return [p, Number(!!got || p === b.pick)];
    },
    read: (a) => describe(a) + (a[1] ? ' · loaded' : ' · empty'),
  },
  {
    name: 'The dyers’ vats',
    labels: ['Red dye', 'Blue dye', 'Stir in clear water', 'Drain one dipper'],
    tip: 'Red or blue adds one measure. A clear rinse washes away one of each colour present. A dipper takes from the fuller side, red first in a tie. One vat holds the whole mixture.',
    setup: (phase) => ({ initial: [0, 0], capacity: phase + 5 }),
    step: ([r, b], i, { capacity: c }) => {
      if (i < 2) return r + b >= c ? [r, b] : i ? [r, b + 1] : [r + 1, b];
      return [
        Math.max(0, r - Number(i === 2 || r >= b)),
        Math.max(0, b - Number(i === 2 || b > r)),
      ];
    },
    read: ([r, b], p) => r + ' red · ' + b + ' blue · ' + (p.capacity - r - b) + ' clear',
  },
  {
    name: 'The rolling wharf',
    labels: ['Gap north', 'Gap east', 'Gap south', 'Gap west'],
    tip: 'Move the gap one space. The neighbouring parcel rolls in to fill it. Read the upper track first, then the lower track. A dot is the gap.',
    setup: () => ({ initial: [1, 2, 3, 4, 5, 0] }),
    step: (a, i) => {
      const h = a.indexOf(0),
        j = h + [-3, 1, 3, -1][i];
      if (j < 0 || j >= 6 || (i === 1 && j % 3 === 0) || (i === 3 && j % 3 === 2)) return a;
      const r = a.slice();
      r[h] = r[j];
      r[j] = 0;
      return r;
    },
    read: (a) =>
      a
        .map((n) => n || '·')
        .join(' ')
        .replace(/^(.{5}) /, '$1  /  '),
  },
];
export function solved(b, a) {
  switch (b.shape) {
    case 2:
      return key(a.slice(0, 3)) === key(b.goal.slice(0, 3));
    case 4:
      return a[1] === b.arrivals.length;
    case 6:
      return b.read(a) === b.read(b.goal);
    default:
      return key(a) === key(b.goal);
  }
}
function spread(b, from, until) {
  const seen = new Map([[key(from), { a: from, way: [] }]]);
  for (const p of seen.values()) {
    if (until?.(p.a)) return p.way;
    for (let i = 0; i < 4; i++) {
      const v = b.step(p.a, i, b),
        k = key(v);
      if (!seen.has(k)) seen.set(k, { a: v, way: [...p.way, i] });
    }
  }
  return until ? null : [...seen.values()];
}
const cache = new Map();
export function plant(machine, phase, course = 0) {
  const number = machine + 160 * (phase + course * 3);
  if (cache.has(number)) return cache.get(number);
  const shape = machine % 10,
    seed = mix(7862 + number * 17),
    kind = works[shape];
  const b = { shape, ...kind, ...kind.setup(phase, seed) };
  if (shape === 4) b.goal = [0, b.arrivals.length];
  else if (shape === 5) b.goal = [-1, ...Array(phase + 2).fill(1 + (seed % 3))];
  else if (shape === 7) {
    // First find a reachable pickup. The loaded sling then has its own
    // leg through the beams, ending away from both the start and cargo.
    const sling = { ...b, pick: -1 };
    const from = spread(sling, b.initial).filter(
      ({ way }) => way.length >= 5 + phase && way.length <= 8 + phase
    );
    b.pick = from[seed % from.length].a[0];
    const land = spread(sling, [b.pick, 1]).filter(
      ({ way, a }) => a[0] !== 0 && way.length >= 4 + phase && way.length <= 7 + phase
    );
    b.goal = land[(seed >>> 8) % land.length].a;
  } else if (shape === 6)
    b.goal = [
      [
        [2, 0, 1, 0],
        [0, 2, 0, 2],
      ][seed % 2],
      [
        [0, 2, 1, 1],
        [0, 2, 2, 1],
        [2, 0, 2, 1],
        [2, 0, 2, 2],
      ][seed % 4],
      [
        [2, 1, 2, 1],
        [2, 2, 2, 1],
      ][seed % 2],
    ][phase];
  else {
    const all = spread(b, b.initial);
    const levels = [0.35, 0.6, 0.85];
    const max = all.at(-1).way.length;
    const floor = Math.max(2, Math.round(levels[phase] * max));
    const eligible = all.filter(
      ({ a, way }) =>
        way.length >= floor &&
        way.length <= floor + 2 &&
        (shape !== 2 || a.slice(0, 3).some(Boolean))
    );
    b.goal = eligible[seed % eligible.length].a;
  }
  b.target = shape === 4 ? b.arrivals.map((v) => v || 12).join(' → ') : b.read(b.goal, b);
  b.readout = (a) => {
    const text = b.read(a, b);
    if (shape === 2)
      return text + ' · ' + (a[3] ? 'reverse' : 'forward') + ' · ' + (a[4] ? 'linked' : 'opposed');
    if (shape === 5) return text + (a[0] >= 0 ? ' · lifting from ' + signs[a[0]] : '');
    return text;
  };
  if (cache.size >= 120) cache.clear();
  cache.set(number, b);
  return b;
}
export function solve(b, from) {
  return spread(b, from, (a) => solved(b, a));
}
