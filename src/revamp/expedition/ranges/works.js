// Eight small physical models. Plate indices correspond to actual squares
// on the terrace. The helper searches the same transitions as a foot press.
import { chance, span } from './land.js';
import { mix } from '../routes.js';

const directions = ['North', 'East', 'South', 'West'];
const step = (cell, dir) =>
  [
    cell < 3 ? -1 : cell - 3,
    cell % 3 === 2 ? -1 : cell + 1,
    cell >= 6 ? -1 : cell + 3,
    cell % 3 === 0 ? -1 : cell - 1,
  ][dir];

const sequence = (seed, length) =>
  span(length, (i) => i).sort((a, b) => mix(seed + a * 191) - mix(seed + b * 191));
const flip = (n, i) => n ^ (1 << i);
const lit = (n, i) => (n >> i) & 1;
const padList = span(9, (i) => i);
function plus(bits, i, axis = 0) {
  if (axis) {
    // Cable troughs use linked rows or columns. Spaced nursery rows
    // meet only at the corners. The original channels share four edges.
    for (const j of padList) {
      const dx = Math.abs((i % 3) - (j % 3)),
        dy = Math.abs(Math.floor(i / 3) - Math.floor(j / 3));
      if (
        (axis === 1 && dy === 0) ||
        (axis === 2 && dx === 0) ||
        (axis === 3 && dx === dy && dx <= 1)
      )
        bits = flip(bits, j);
    }
    return bits;
  }
  for (let k = 0; k < 4; k++) {
    const j = step(i, k);
    if (j >= 0) bits = flip(bits, j);
  }
  return flip(bits, i);
}
function turn(a, i) {
  const indices = i < 3 ? [3 * i, 3 * i + 1, 3 * i + 2] : [i - 3, i, i + 3];
  const x = [...a];
  indices.forEach((j, k) => {
    x[j] = a[indices[(k + 1) % 3]];
  });
  return x.join('');
}
const sunPaths = [
  [0, 1, 4, 3, 6, 7, 8],
  [0, 3, 4, 1, 2, 5, 8],
  [0, 3, 6, 7, 4, 1, 2, 5, 8],
  [0, 1, 2, 5, 4, 3, 6, 7, 8],
  [0, 1, 4, 7, 8],
  [0, 3, 4, 5, 8],
];
const chains = [
  [0, 1, 2, 5, 4, 3, 6, 7, 8],
  [6, 7, 8, 5, 4, 3, 0, 1, 2],
  [0, 3, 6, 7, 4, 1, 2, 5, 8],
  [2, 1, 0, 3, 4, 5, 8, 7, 6],
  [4, 1, 0, 3, 6, 7, 8, 5, 2],
  [4, 5, 8, 7, 6, 3, 0, 1, 2],
];
export function model(land, day = 0) {
  const kind = land.profile.rule;
  // Four seasonal editions of each family's five sites. The map, orders
  // and working rules depend only on the variant and first survey day.
  const season = Math.floor(land.site.v / 5);
  const form = (land.profile.c + land.profile.id + season) % 4;
  const seed = mix(land.site.seed + day * 71 + land.profile.id * 11);
  const pick = (i, n) => chance(seed, i, n);
  let data,
    initial,
    controls = padList;
  const order = sequence(seed, 9);
  switch (kind) {
    case 'sap': {
      const pair = [
        [5, 3],
        [7, 4],
        [4, 3],
        [7, 5],
        [8, 5],
      ][pick(14, 5)];
      const [a, b] = form === 2 ? pair.slice().reverse() : pair;
      const targets = span(a - 1, (i) => i + 1).filter((n) => n !== b);
      data = { a, b, goal: targets[pick(24, targets.length)], full: form === 1 || form === 3 };
      initial = 0;
      controls = [0, 2, 3, 5, 6, 8];
      break;
    }
    case 'plots': {
      const target = [341, 186, 325, 495, 56, 170, 273, 84, 292, 383][pick(1, 10)];
      data = { target, axis: form };
      const change = (v, i) => plus(v, i, form);
      initial = order.slice(0, 3 + pick(2, 4)).reduce(change, target);
      if (initial === target) initial = change(initial, order[1]);
      break;
    }
    case 'light': {
      const path = sunPaths[pick(41, sunPaths.length)];
      const route = path
        .slice(0, -1)
        .map((i, k) => [0, 1, 2, 3].find((dir) => step(i, dir) === path[k + 1]));
      initial = span(9, (i) => pick(i + 81, 4));
      path.slice(0, -1).forEach((i, k) => {
        initial[i] = k % 2 === 0 ? (route[k] + 1 + pick(k + 58, 3)) % 4 : route[k];
      });
      initial = initial.join('');
      data = { path, route, anticlockwise: form === 1 || form === 2 };
      controls = path.slice(0, -1);
      break;
    }
    case 'scale': {
      const weights = order.slice(0, 6).map((w) => w + 1);
      const goal = weights[0] + weights[1] + weights[3];
      data = { weights, goal, three: form !== 0 };
      initial = 0;
      controls = [0, 1, 2, 6, 7, 8];
      break;
    }
    case 'track': {
      const path = chains[pick(31, chains.length)];
      const begin = pick(23, 3);
      const path2 = path.slice(begin, begin + 6 + pick(24, 4 - begin));
      const selected = pick(71, 2) ? path2 : path2.slice().reverse();
      data = {
        path: selected,
        check: form === 0 ? -1 : Math.ceil(((selected.length - 2) * form) / 4),
      };
      initial = '';
      break;
    }
    case 'tide': {
      data = { wind: sequence(seed, 4), shoal: [1, 3, 4, 5, 7][pick(93, 5)] };
      initial = 6 + 10 * form;
      controls = [1, 5, 7, 3, 4];
      break;
    }
    case 'sort': {
      const pattern = ['012', '120', '201'][pick(19, 3)];
      const target = form % 2 ? pattern.repeat(3) : [...pattern].map((v) => v.repeat(3)).join('');
      controls = [0, 1, 2, 3, 4, 5];
      initial = target;
      for (const k of sequence(seed, 6).slice(0, 3 + pick(56, 3))) initial = turn(initial, k);
      if (initial === target) initial = turn(initial, form % 2 ? 0 : 3);
      data = { target };
      break;
    }
    case 'sequence':
      data = { path: order.slice(0, 4 + pick(22, 4)), fromRight: form >= 2 };
      initial = '';
      break;
  }
  return { kind, seed, data, initial, controls };
}
export const litAt = lit;
const weightCount = (state) => state.toString(2).replaceAll('0', '').length;
export const quota = (m, state) => m.data.weights.reduce((n, w, i) => n + lit(state, i) * w, 0);
export const basins = (state) => [Math.floor(state / 10), state % 10];
export function beam(m, state) {
  const path = [0];
  for (let i = 0; i < m.data.route.length; i++) {
    const cell = m.data.path[i];
    if (Number(state[cell]) !== m.data.route[i]) break;
    path.push(m.data.path[i + 1]);
  }
  return path;
}
export function solved(m, state) {
  const { kind, data: d } = m;
  switch (kind) {
    case 'sap':
      return Math.floor(state / 10) === d.goal && state % 10 === (d.full ? d.b : 0);
    case 'plots':
    case 'sort':
      return state === d.target;
    case 'scale':
      return quota(m, state) === d.goal && (!d.three || weightCount(state) === 3);
    case 'track':
      return state.length === d.path.length && Number(state.at(-1)) === d.path.at(-1);
    case 'sequence':
      return state.length === d.path.length;
    case 'light':
      return beam(m, state).at(-1) === 8;
    case 'tide':
      return state % 10 === 2;
  }
  return false;
}
export function press(m, state, i) {
  if (!m.controls.includes(i) || solved(m, state)) return state;
  const { kind, data: d } = m;
  switch (kind) {
    case 'sap': {
      const [a, b] = basins(state);
      const ab = Math.min(a, d.b - b),
        ba = Math.min(b, d.a - a);
      return {
        0: d.a * 10 + b,
        2: a * 10 + d.b,
        3: (a - ab) * 10 + b + ab,
        5: (a + ba) * 10 + b - ba,
        6: b,
        8: a * 10,
      }[i];
    }
    case 'scale':
      return flip(state, m.controls.indexOf(i));
    case 'plots':
      return plus(state, i, d.axis);
    case 'light':
      return (
        state.slice(0, i) +
        ((Number(state[i]) + (d.anticlockwise ? 3 : 1)) % 4) +
        state.slice(i + 1)
      );
    case 'sequence':
      return i === d.path[state.length] ? state + i : state;
    case 'track': {
      if (!d.path.includes(i) || state.includes(String(i))) return state;
      if (d.check >= 0 && (state.length === d.check) !== (i === d.path[d.check])) return state;
      if (!state.length) return i === d.path[0] ? String(i) : state;
      if (i === d.path.at(-1) && state.length < d.path.length - 1) return state;
      const last = Number(state.at(-1));
      return [0, 1, 2, 3].some((dir) => step(last, dir) === i) ? state + i : state;
    }
    case 'tide': {
      const phase = Math.floor(state / 10);
      const dir = m.controls.indexOf(i),
        at = state % 10;
      const valid = (t) => t >= 0 && t !== d.shoal;
      const next = dir === 4 ? at : step(at, dir);
      if (!valid(next)) return state;
      const drift = step(next, d.wind[phase]);
      const to = next === 2 || !valid(drift) ? next : drift;
      return ((phase + 1) % 4) * 10 + to;
    }
    case 'sort':
      return turn(state, i);
  }
  return state;
}
// A retained order list is a proof that the puzzle state was reachable.
// A disconnected track can be backed out one plate at a time.
export function playback(m, saved) {
  let state = m.initial,
    orders = '';
  if (typeof saved === 'string')
    for (const ch of saved.slice(0, 90)) {
      if (!/[0-8]/.test(ch)) break;
      const next = press(m, state, Number(ch));
      if (next === state) break;
      state = next;
      orders += ch;
    }
  return { state, orders, done: solved(m, state) };
}
export function hint(m, state) {
  if (solved(m, state)) return null;
  if (m.kind === 'sequence') return m.data.path[state.length];
  if (m.kind === 'light') return beam(m, state).at(-1);
  const q = [{ v: state, first: null }],
    seen = new Set([state]);
  for (const { v, first } of q) {
    for (const k of m.controls) {
      const next = press(m, v, k);
      if (seen.has(next)) continue;
      if (solved(m, next)) return first ?? k;
      seen.add(next);
      q.push({ v: next, first: first ?? k });
    }
  }
  return -1;
}
const arrows = ['↑', '→', '↓', '←'];
const tokens = ['◆', '●', '▴'];
export function plates(m, v) {
  const d = m.data;
  return padList.map((i) => {
    const index = m.controls.indexOf(i);
    switch (m.kind) {
      case 'sap':
        return ['A+', '·', 'B+', '→', '·', '←', 'A−', '·', 'B−'][i];
      case 'scale':
        return index < 0 ? '·' : (lit(v, index) ? '−' : '+') + d.weights[index];
      case 'light':
        return i === 8 ? '◎' : index < 0 ? '·' : arrows[Number(v[i])];
      case 'plots':
        return lit(v, i) ? '◆' : '○';
      case 'sequence':
        return v.includes(String(i)) ? '✓' : String(i + 1);
      case 'sort':
        return tokens[Number(v[i])];
      case 'track':
        return v.includes(String(i))
          ? '✓'
          : i === d.path[0]
            ? 'A'
            : i === d.path.at(-1)
              ? 'B'
              : d.path.includes(i)
                ? '○'
                : '×';
      case 'tide':
        return i === v % 10 ? '◆' : i === d.shoal ? '×' : i === 2 ? 'B' : '○';
    }
  });
}
export function instruction(m, v) {
  const d = m.data;
  switch (m.kind) {
    case 'sap':
      return [
        'Two basins',
        'Fill, pour or empty. A pour stops when the receiving basin is full. Leave ' +
          d.goal +
          (d.full ? ' in A and fill B.' : ' in A and empty B.'),
        'A ' + basins(v)[0] + '/' + d.a + ' · B ' + basins(v)[1] + '/' + d.b,
      ];
    case 'track':
      return [
        'Continuous line',
        'Start at A. Mark each open circle exactly once, moving one square sideways or vertically. Finish at B.' +
          (d.check >= 0
            ? ' Stop ' +
              (d.check + 1) +
              ' must be square ' +
              (d.path[d.check] + 1) +
              ' counting from top left.'
            : ''),
        v.length + ' of ' + d.path.length + ' stops',
      ];
    case 'sequence':
      return [
        'Ordered posts',
        'Press the numbers in order, reading the strip from the ' +
          (d.fromRight ? 'right.' : 'left.'),
        v.length + ' of ' + d.path.length + ' posts',
      ];
    case 'light':
      return [
        'Light trail',
        'Turn each arrow ' +
          (d.anticlockwise ? 'anticlockwise' : 'clockwise') +
          ' to point at the next mirror. Light enters at the top left and must reach the ring.',
        'Lit ' + beam(m, v).length + '/' + d.path.length,
      ];
    case 'tide':
      return [
        'Drift model',
        'Steer the diamond to B. Move first, then drift one step. The edges and the cross block drift. Wait to let the current carry you.',
        'Next drift · ' + directions[d.wind[Math.floor(v / 10)]],
      ];
    case 'plots':
      return [
        'Linked beds',
        'Match the pattern on the strip. A press switches ' +
          [
            'that bed and its neighbours sharing an edge.',
            'that entire row.',
            'that entire column.',
            'that bed and its neighbours sharing only a corner.',
          ][d.axis],
        'Lit ' + String(v.toString(2).split('1').length - 1) + ' marks',
      ];
    case 'scale':
      return [
        'Test weights',
        'Match the load by adding or removing weights.' +
          (d.three ? ' Use exactly three weights.' : ''),
        quota(m, v) +
          ' of ' +
          d.goal +
          ' units' +
          (d.three ? ' · ' + weightCount(v) + '/3 weights' : ''),
      ];
    case 'sort':
      return [
        'Shelf slides',
        'Slide a row left or a column up. An item reaching the end wraps around. Match the sample strip.',
        m.data.target[0] === m.data.target[1]
          ? 'Match all three rows.'
          : 'Match all three columns.',
      ];
  }
}
export function controls(m, v) {
  const labels = plates(m, v);
  return m.controls.map((i, k) => {
    const name =
      {
        sap: ['Fill A', 'Fill B', 'A into B', 'B into A', 'Empty A', 'Empty B'],
        scale:
          m.kind === 'scale'
            ? m.controls.map((_, j) => (lit(v, j) ? 'Lift ' : 'Add ') + m.data.weights[j])
            : [],
        tide: ['North', 'East', 'South', 'West', 'Wait'],
        sort: ['Top left', 'Middle left', 'Bottom left', 'Left up', 'Centre up', 'Right up'],
      }[m.kind]?.[k] ?? labels[i];
    return { i, name };
  });
}
