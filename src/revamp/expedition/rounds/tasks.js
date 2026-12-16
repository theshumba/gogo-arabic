import { mix, countMarks } from '../routes.js';

// The yard has no countdown. A hint recommends one move from the current
// position and uses precisely the same legal moves as the player.
const list = (n) => Array.from({ length: n }, (_, i) => i);
const int = (n, max) => Number.isInteger(n) && n >= 0 && n < max;
const card = (value, solved, move, hint, props) => ({ value, solved, move, hint, ...props });

const terrain = [
  [0, 1, 2, 3, 7, 11, 10, 6, 5, 4, 8, 9, 13, 12],
  [12, 8, 4, 0, 1, 2, 6, 5, 9, 13, 14, 10, 11, 15],
  [15, 14, 10, 11, 7, 3, 2, 1, 0, 4, 8, 9, 5, 6],
  [3, 2, 6, 7, 11, 10, 9, 5, 4, 8, 12, 13, 14, 15],
];
const touch = (a, b) => Math.abs((a % 4) - (b % 4)) + Math.abs((a >> 2) - (b >> 2)) === 1;
function route(seed, level, current) {
  const base = terrain[seed % terrain.length],
    start = (seed >>> 3) % 3;
  const path = base.slice(start, start + 9 + level);
  if (seed & 8) path.reverse();
  const end = path.at(-1),
    points = [path[2], path[5], path[7], end];
  const blocked = list(16)
    .filter((k) => !path.includes(k))
    .slice(0, 3 + Number(level === 2));
  const next = (line, k) => {
    if (k === -1) return line.length === 1 ? line : line.slice(0, -1);
    if (!int(k, 16) || !touch(line.at(-1), k) || line.includes(k) || blocked.includes(k))
      return line;
    return [...line, k];
  };
  const value =
    Array.isArray(current) && current.length <= 16 && current[0] === path[0]
      ? current.slice(1).reduce(next, [path[0]])
      : [path[0]];
  const solved = (line) => line.at(-1) === end && points.every((k) => line.includes(k));
  function hint() {
    const queue = [value];
    for (let i = 0; i < queue.length; i++) {
      const line = queue[i];
      if (solved(line)) return line[value.length];
      if (line.at(-1) === end) continue;
      for (let k = 0; k < 16; k++) {
        const to = next(line, k);
        if (to !== line) queue.push(to);
      }
    }
    return -1;
  }
  return card(value, solved(value), (k) => next(value, k), hint, {
    points,
    blocked,
    end,
    choices: list(16),
  });
}

function measure(seed, level, current) {
  const [a, b, target] = [
    [
      [2, 3, 1],
      [2, 5, 3],
      [3, 5, 2],
    ],
    [
      [2, 5, 4],
      [3, 5, 1],
      [3, 4, 2],
    ],
    [
      [3, 5, 4],
      [4, 7, 2],
      [3, 7, 5],
    ],
  ][level][seed % 3];
  const scale = a + 1;
  const value = int(current, scale * (b + 1)) ? current : 0;
  const done = (n) => n % scale === target || Math.floor(n / scale) === target;
  function moves(n) {
    const left = n % scale,
      right = Math.floor(n / scale);
    const l = Math.min(left, b - right),
      r = Math.min(a - left, right);
    return [a + scale * right, left + b * scale, right * scale, left, n + l * a, n - r * a];
  }
  function hint() {
    const path = [{ n: value, k: null }],
      seen = new Set([value]);
    for (const state of path) {
      if (done(state.n)) return state.k;
      moves(state.n).forEach((n, k) => {
        if (!seen.has(n)) {
          seen.add(n);
          path.push({ n, k: state.k ?? k });
        }
      });
    }
    // A damaged record can contain a pair no pour could have produced.
    return 2;
  }
  return card(value, done(value), (k) => moves(value)[k] ?? value, hint, {
    jars: [
      [a, value % scale],
      [b, Math.floor(value / scale)],
    ],
    target,
    choices: ['Fill A', 'Fill B', 'Empty A', 'Empty B', 'A to B', 'B to A'],
  });
}
function balance(seed, level, current) {
  const count = 5 + level;
  const weights = list(count).map((k) => 1 + (mix(seed + 361 * k) % 8));
  const split = weights.slice(0, Math.floor(count / 2)).reduce((a, b) => a + b, 0);
  const rest = weights.slice(Math.floor(count / 2)).reduce((a, b) => a + b, 0);
  weights.push(Math.max(split, rest) + 1 - split, Math.max(split, rest) + 1 - rest);
  const marks = weights
    .map((w, k) => [w, mix(seed + k)])
    .sort((a, b) => a[1] - b[1])
    .map((pair) => pair[0]);
  const value = int(current, 1 << marks.length) ? current : 0,
    target = Math.max(split, rest) + 1;
  const load = (n) => marks.reduce((a, w, k) => a + (n & (1 << k) ? w : 0), 0);
  function hint() {
    let best = -1,
      score = 20;
    for (let n = 1; n < 1 << marks.length; n++) {
      const dist = countMarks(value ^ n);
      if (dist < score && load(n) === target) {
        best = n;
        score = dist;
      }
    }
    return list(marks.length).find((k) => (value ^ best) & (1 << k));
  }
  return card(
    value,
    load(value) === target,
    (k) => (int(k, marks.length) ? value ^ (1 << k) : value),
    hint,
    { choices: marks, left: load(value), target }
  );
}
function clock(seed, level, current) {
  const span = 8 + level,
    start = (seed >>> 2) % 3;
  const a = 1 + (level % 2) + (seed % 2),
    b = 1 + ((seed >>> 4) % 3);
  const goal = [start, start + a, start + a + b];
  const bit = (k) => 1 << k;
  const total = goal.reduce((m, k) => m | bit(k), 0);
  const blocked = list(span)
    .filter((i) => !goal.includes(i))
    .sort((a, b) => mix(seed + a) - mix(seed + b))
    .slice(0, 2);
  const choices = list(span).map((i) => 7 + i);
  const value = int(current, 1 << span) && !blocked.some((i) => current & bit(i)) ? current : 0;
  const move = (k) => (int(k, span) && !blocked.includes(k) ? value ^ bit(k) : value);
  function hint() {
    return list(span).find((k) => (value ^ total) & bit(k));
  }
  return card(value, value === total, move, hint, {
    choices,
    blocked,
    start: choices[start],
    a,
    b,
  });
}
const index = (x, y) => x + 5 * y;
function frame(seed, level, current) {
  const size = level === 0 ? 2 : 3,
    side = 6 - size;
  const cells = list(25).map((k) => mix(seed + 197 * k) % (level === 2 ? 3 : 2));
  const region = (n) => {
    const origin = index(n % side, Math.floor(n / side));
    return list(size * size).map((i) => origin + index(i % size, Math.floor(i / size)));
  };
  const counts = list(side * side).map((n) =>
    region(n).reduce((a, k) => a + Number(cells[k] === 1), 0)
  );
  // Never accept a target with no marks. A dense field gets a single extra
  // mark, rather than relying on a missing colour in the drawing.
  if (!counts.some((n) => n > 0)) return frame(mix(seed + 1), level, current);
  const target = Math.max(...counts);
  const first = counts.findIndex((n) => n < target);
  const value = int(current, side * side) ? current : Math.max(0, first);
  const hint = () => {
    const x = value % side,
      y = Math.floor(value / side);
    const best = counts.indexOf(target),
      tx = best % side,
      ty = Math.floor(best / side);
    return tx < x ? 1 : tx > x ? 2 : ty < y ? 0 : 3;
  };
  const move = (k) => {
    if (!int(k, 4)) return value;
    const x = (value % side) + [0, -1, 1, 0][k],
      y = Math.floor(value / side) + [-1, 0, 0, 1][k];
    return int(x, side) && int(y, side) ? y * side + x : value;
  };
  return card(value, counts[value] === target, move, hint, {
    choices: ['Up', 'Left', 'Right', 'Down'],
    cells,
    size,
    target,
    current: counts[value],
    region: region(value),
  });
}

const tools = { route, measure, balance, clock, frame };
export function desk(kind, seed, level, current) {
  return tools[kind](seed, level, current);
}
