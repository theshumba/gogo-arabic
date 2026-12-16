// A pastry stamp is always placed by its first floured square, reading
// from the top left. A letter is a connected serving, a dot a folded edge.
const papers = [
  'AABB/A.DD/CCDD',
  'AAAB/CCBB/CDDD',
  'AABB/CA.B/CCDD',
  'ABBB/AA.C/DDCC',
  'ABBC/A.BC/ADDD',
  '.AAB/CAAB/CCDB',
  'A.BB/AACB/DDCC',
  'ABBC/AACC/.DDD',
  'AABC/ABBC/DDEC',
  '.AAB/CCAB/CEDD',
  'A.BB/ACDB/ACDE',
  'AABC/ADBC/.DEE',
];
const pitchers = [
  [8, 5, 3],
  [7, 4, 3],
  [9, 5, 4],
  [10, 7, 4],
  [7, 5, 3],
  [8, 6, 5],
  [9, 7, 3],
  [10, 6, 5],
];
const seedOf = (name) =>
  Array.from(name).reduce((h, c) => (Math.imul(31, h) + c.charCodeAt(0)) >>> 0, 5381);
const same = (a, b) => a.every((n, i) => b[i] === n);
export const trayLimit = 48;
const order = (points) => points.sort(([x, y], [a, b]) => y - b || x - a);
function stamp(template, turn) {
  let p = template.map(([x, y]) => [x, y]);
  for (let n = 0; n < turn; n++) p = p.map(([x, y]) => [-y, x]);
  const [u, v] = order(p)[0];
  return p.map(([x, y]) => [x - u, y - v]);
}
export function stamped(board, state, turn = 0) {
  const shape = board.stamps[state.pieces.length];
  return shape ? stamp(shape, turn) : [];
}
function sheet(seed) {
  let rows = papers[seed % papers.length].split('/');
  if (seed & 128) rows.reverse();
  if (seed & 64) rows = rows.map((s) => Array.from(s).reverse().join(''));
  const page = Array.from(rows.join('')),
    letters = [...new Set(page.filter((s) => s !== '.'))];
  const shapes = letters.map((letter) =>
    page.flatMap((c, i) => (c === letter ? [[i % 4, Math.floor(i / 4)]] : []))
  );
  const stamps = shapes
    .map((p, i) => stamp(p, (seed >> (i * 2 + 8)) & 3))
    .sort((a, b) => b.length - a.length);
  return {
    kind: 'tray',
    initial: { pieces: [], slots: page.map((s) => (s === '.' ? -1 : 0)) },
    stamps,
  };
}
function pour(cap, levels, from, to) {
  if (from === to || !(levels[from] > 0) || !(levels[to] < cap[to])) return null;
  const n = Math.min(levels[from], cap[to] - levels[to]),
    out = [...levels];
  out[from] -= n;
  out[to] += n;
  return out;
}
function reach(cap, start, target = null) {
  const queue = [{ levels: start, moves: [] }],
    seen = new Set([start.join('/')]);
  for (const { levels, moves } of queue) {
    if (target && same(levels, target)) return moves;
    for (let a = 0; a < 3; a++)
      for (let b = 0; b < 3; b++) {
        const result = pour(cap, levels, a, b);
        if (!result || seen.has(result.join('/'))) continue;
        seen.add(result.join('/'));
        queue.push({ levels: result, moves: [...moves, [a, b]] });
      }
  }
  return target ? null : queue;
}
function measures(seed) {
  const cap = pitchers[seed % pitchers.length],
    initial = [cap[0], 0, 0];
  const targets = reach(cap, initial).filter(
    ({ moves, levels }) => moves.length >= 3 && moves.length <= 7 && levels[1] && levels[2]
  );
  const target = targets[(seed >>> 5) % targets.length];
  return { kind: 'pour', cap, initial, target: target.levels, shortest: target.moves.length };
}
export function prepFor(recipe) {
  const seed = seedOf(recipe.name);
  return recipe.category === 'Bakery'
    ? sheet(seed)
    : recipe.category === 'Drinks'
      ? measures(seed)
      : null;
}
export function ready(board, state) {
  return board.kind === 'tray'
    ? state.pieces.length === board.stamps.length
    : same(state, board.target);
}
function lay(state, shape, cell) {
  const slots = [...state.slots],
    affected = [];
  for (const [dx, dy] of shape) {
    const x = (cell % 4) + dx,
      at = cell + dx + dy * 4;
    if (x < 0 || x > 3 || slots[at] !== 0) return null;
    slots[at] = state.pieces.length + 1;
    affected.push(at);
  }
  return { slots, pieces: [...state.pieces, affected] };
}
export function prepMove(board, state, move) {
  if (
    !Array.isArray(move) ||
    move.length !== 2 ||
    !move.every(Number.isInteger) ||
    ready(board, state)
  )
    return null;
  const [a, b] = move;
  if (board.kind === 'pour') return pour(board.cap, state, a, b);
  if (a < 0 || a >= 12 || b < 0 || b >= 4) return null;
  return lay(state, stamped(board, state, b), a);
}
function fit(board, state, stuck = new Set()) {
  if (ready(board, state)) return [];
  const key = state.slots.reduce((mask, a, i) => (a ? mask | (1 << i) : mask), 0);
  if (stuck.has(key)) return null;
  const tried = new Set();
  for (let b = 0; b < 4; b++) {
    const shape = stamped(board, state, b),
      signature = shape.join('/');
    if (tried.has(signature)) continue;
    tried.add(signature);
    for (let a = 0; a < 12; a++) {
      if (state.slots[a]) continue;
      const result = lay(state, shape, a);
      if (!result) continue;
      const path = fit(board, result, stuck);
      if (path) return [[a, b], ...path];
    }
  }
  stuck.add(key);
  return null;
}
export function prepHint(board, state) {
  return board.kind === 'tray' ? fit(board, state) : reach(board.cap, state, board.target);
}
export function replayPrep(board, moves) {
  if (!board || !Array.isArray(moves) || moves.length > trayLimit) return null;
  let state = board.initial;
  for (const move of moves) {
    state = prepMove(board, state, move);
    if (!state) return null;
  }
  return state;
}
export function solvedPrep(recipe, log) {
  if (log?.meal !== recipe.name) return false;
  const board = prepFor(recipe),
    state = replayPrep(board, log.moves);
  return !!state && ready(board, state);
}
