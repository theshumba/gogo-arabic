import { commissions } from './commissions.js';

// Public puzzle state is reconstructed from the trade, completed count and
// a short input history. A change of job never changes the current brief.
const range = (n) => Array.from({ length: n }, (_, i) => i);
function source(seed) {
  let state = seed >>> 0;
  const pick = (max) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 4294967296) * max);
  };
  function shuffle(input) {
    const a = input.slice();
    for (let k = a.length - 1; k > 0; k--) {
      const j = pick(k + 1);
      [a[k], a[j]] = [a[j], a[k]];
    }
    return a;
  }
  return { pick, shuffle };
}
const same = (a, b) => a.every((v, k) => b[k] === v);
const shift = (list, n) => list.slice(n).concat(list.slice(0, n));
const replace = (a, k, v) => a.map((x, i) => (i === k ? v : x));
export function adjacent(index, n) {
  return [index - n, index + 1, index + n, index - 1].map((v, k) =>
    v < 0 || v >= n * n || (k === 1 && v % n === 0) || (k === 3 && index % n === 0) ? null : v
  );
}
function trail(n, blocked, from, to) {
  const queue = [[from]],
    seen = new Set([from]);
  for (const path of queue) {
    const at = path.at(-1);
    if (at === to) return path.slice(1);
    for (const next of adjacent(at, n)) {
      if (next === null || blocked.includes(next) || seen.has(next)) continue;
      queue.push([...path, next]);
      seen.add(next);
    }
  }
  return null;
}
export function distanceToStop(p) {
  return trail(p.n, p.blocked, p.position, p.visited ? p.goal : p.checkpoint).length;
}
function walking(n, rng) {
  const via = Math.floor(n / 2) * n + 1 + rng.pick(n - 2),
    end = n * n - 1;
  const blocked = [];
  for (const cell of rng.shuffle(range(end - 1).map((i) => i + 1))) {
    if (cell === via) continue;
    const closed = [...blocked, cell];
    if (trail(n, closed, 0, via) && trail(n, closed, via, end)) blocked.push(cell);
    if (blocked.length >= n + 1) break;
  }
  const par = trail(n, blocked, 0, via).length + trail(n, blocked, via, end).length;
  return { n, goal: end, checkpoint: via, blocked, position: 0, visited: false, par, size: n * n };
}
const routes = [
  [0, 1, 5, 6, 10, 14, 15],
  [0, 4, 5, 9, 10, 6, 7, 11, 15],
  [0, 1, 2, 6, 5, 9, 13, 14, 10, 11, 15],
  [0, 4, 8, 9, 5, 6, 10, 14, 15],
  [0, 1, 5, 4, 8, 12, 13, 14, 10, 11, 15],
  [0, 4, 5, 6, 2, 3, 7, 11, 10, 14, 15],
];
const direction = (a, b) => 1 << adjacent(a, 4).indexOf(b);
export const turnPipe = (v) => ((v << 1) & 15) | (v >> 3);
export function connected(p) {
  const live = [];
  if (p.pipes[0] & 8) live.push(0);
  for (const current of live) {
    for (const [d, other] of adjacent(current, 4).entries()) {
      if (other === null || live.includes(other)) continue;
      if (p.pipes[current] & (1 << d) && p.pipes[other] & (1 << ((d + 2) % 4))) live.push(other);
    }
  }
  return live;
}
function channel(rng) {
  const route = routes[rng.pick(routes.length)],
    target = Array(16).fill(0);
  for (const [k, id] of route.entries()) {
    target[id] =
      (k ? direction(id, route[k - 1]) : 8) |
      (k + 1 < route.length ? direction(id, route[k + 1]) : 2);
  }
  let par = 0;
  const pipes = target.map((bit, i) => {
    if (!bit) return [3, 6, 9, 12, 5, 10][rng.pick(6)];
    const period = bit === 5 || bit === 10 ? 2 : 4;
    // Always leave at least the entry fitting open for the player.
    const distance = i === 0 ? 1 : rng.pick(period);
    par += distance;
    for (let k = 0; k < period - distance; k++) bit = turnPipe(bit);
    return bit;
  });
  return { pipes, target, route, par, size: 16, n: 4 };
}
function patterns(n, rng) {
  let par = 0;
  const fabric = [];
  const target = range(n).map(() => {
    const row = rng.shuffle(range(n));
    const distance = 1 + rng.pick(n - 1);
    fabric.push(shift(row, n - distance));
    par += distance;
    return row;
  });
  return { n, size: n, target, fabric, par };
}
function inspection(n, rng) {
  const size = n * 3;
  const before = range(size).map(() => rng.pick(6));
  const faults = rng.shuffle(range(size)).slice(0, n - 1);
  const after = before.map((v, i) => (faults.includes(i) ? (v + 1 + rng.pick(5)) % 6 : v));
  return { n, size, before, after, faults, par: faults.length };
}
function balance(advanced, rng) {
  const weights = rng.shuffle(range(12).map((n) => n + 1)).slice(0, advanced ? 8 : 6);
  const size = weights.length;
  const target = rng
    .shuffle(weights)
    .slice(0, advanced ? 4 : 3)
    .reduce((sum, v) => sum + v, 0);
  const solutions = [];
  for (let bits = 1; bits < 1 << size; bits++) {
    const items = range(size).filter((i) => bits & (1 << i));
    if (items.reduce((n, i) => n + weights[i], 0) === target) solutions.push(items);
  }
  return {
    target,
    weights,
    size,
    total: 0,
    solutions,
    par: Math.min(...solutions.map((o) => o.length)),
  };
}
function sequence(s, rng) {
  const agenda = s.kind === 'agenda';
  const order = agenda ? rng.shuffle(s.words) : s.words;
  const clues = agenda
    ? [
        order[1] + ' follows ' + order[0] + ' immediately.',
        order[2] + ' comes after ' + order[1] + '.',
        order[3] + ' is last.',
      ]
    : [];
  const labels = rng.shuffle(order);
  if (same(labels, order)) labels.reverse();
  return { clues, labels, order, par: order.length, size: order.length };
}
function sortLots(advanced, rng) {
  const span = advanced ? 4 : 3;
  const lots = rng.shuffle(range(span * 3).map((i) => i + 1)).slice(0, advanced ? 8 : 6);
  const limits = range(3).map((i) => [i * span + 1, (i + 1) * span]);
  return { lots, span, limits, size: 3, par: lots.length };
}
export function puzzleFor(job, spec, round = 0) {
  const s = commissions[job][spec];
  const random = source(((job + 1) * 73129 + (spec + 1) * 3449 + round * 29171) >>> 0);
  const advanced = round >= 3,
    n = advanced ? 5 : 4;
  let game;
  switch (s.kind) {
    case 'steps':
    case 'agenda':
      game = sequence(s, random);
      break;
    case 'sort':
      game = sortLots(advanced, random);
      break;
    case 'inspect':
      game = inspection(n, random);
      break;
    case 'weigh':
      game = balance(advanced, random);
      break;
    case 'weave':
      game = patterns(n, random);
      break;
    case 'path':
      game = walking(n, random);
      break;
    case 'flow':
      game = channel(random);
      break;
    default:
      throw Error('No table for ' + s.kind);
  }
  return {
    ...s,
    ...game,
    round,
    job,
    moves: 0,
    misses: 0,
    chosen: [],
    done: false,
    feedback: '',
    last: null,
  };
}

export function play(p, i) {
  if (!Number.isInteger(i) || i < 0 || i >= p.size || p.done) return p;
  const next = { ...p, last: i, moves: p.moves + 1, feedback: '' };
  const missed = (message) => ({ ...next, misses: p.misses + 1, feedback: message });
  switch (p.kind) {
    case 'steps':
    case 'agenda': {
      if (p.chosen.includes(i)) return p;
      const action = p.labels[i];
      if (action !== p.order[p.chosen.length]) {
        return missed(
          p.kind === 'agenda'
            ? 'The timetable rules out that slot.'
            : 'A step is missing before ' + action.toLowerCase() + '.'
        );
      }
      next.chosen = [...p.chosen, i];
      next.done = next.chosen.length === p.order.length;
      break;
    }
    case 'sort': {
      const lot = p.lots[p.chosen.length];
      const [a, b] = p.limits[i];
      if (lot < a || lot > b) return missed(lot + ' is outside ' + a + ' to ' + b + '.');
      next.chosen = [...p.chosen, i];
      next.done = next.chosen.length === p.lots.length;
      break;
    }
    case 'inspect': {
      if (p.chosen.includes(i)) return p;
      if (!p.faults.includes(i)) return missed('That mark already matches.');
      next.chosen = [...p.chosen, i];
      next.done = next.chosen.length === p.faults.length;
      break;
    }
    case 'weigh': {
      const remove = p.chosen.includes(i);
      next.chosen = remove ? p.chosen.filter((k) => k !== i) : [...p.chosen, i];
      next.total = p.total + (remove ? -1 : 1) * p.weights[i];
      next.done = next.total === p.target;
      if (next.total > p.target)
        next.feedback =
          'Over by ' + (next.total - p.target) + '. Tap a highlighted box to take it out.';
      break;
    }
    case 'weave': {
      if (same(p.fabric[i], p.target[i])) return p;
      next.fabric = replace(p.fabric, i, shift(p.fabric[i], 1));
      next.done = next.fabric.every((row, k) => same(row, p.target[k]));
      break;
    }
    case 'path': {
      if (i === p.position || p.blocked.includes(i) || !adjacent(p.position, p.n).includes(i))
        return p;
      next.position = i;
      next.visited = p.visited || i === p.checkpoint;
      next.done = next.visited && i === p.goal;
      if (!next.visited && i === p.goal) next.feedback = 'Visit ' + p.via + ' before finishing.';
      break;
    }
    case 'flow': {
      next.pipes = replace(p.pipes, i, turnPipe(p.pipes[i]));
      next.done = !!(next.pipes[15] & 2) && connected(next).includes(15);
      break;
    }
  }
  return next;
}
export function guide(p) {
  if (p.done) return null;
  switch (p.kind) {
    case 'steps':
    case 'agenda':
      return p.labels.indexOf(p.order[p.chosen.length]);
    case 'sort':
      return Math.floor((p.lots[p.chosen.length] - 1) / p.span);
    case 'inspect':
      return p.faults.find((i) => !p.chosen.includes(i));
    case 'weave':
      return p.fabric.findIndex((row, k) => !same(row, p.target[k]));
    case 'path':
      return trail(p.n, p.blocked, p.position, p.visited ? p.goal : p.checkpoint)[0];
    case 'flow':
      return p.route.find((k) => p.pipes[k] !== p.target[k]);
    case 'weigh': {
      const changes = p.solutions.map((ids) => [
        ...p.chosen.filter((i) => !ids.includes(i)),
        ...ids.filter((i) => !p.chosen.includes(i)),
      ]);
      return changes.sort((a, b) => a.length - b.length)[0][0];
    }
    default:
      return null;
  }
}
export const resume = (job, spec, round, moves = []) =>
  moves.reduce(play, puzzleFor(job, spec, round));
