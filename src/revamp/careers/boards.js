// A card is a small reversible mechanism. Explore from the target on
// incoming edges so every card has a proven solution and every position
// (even after an arbitrary detour) has a shortest hint. No timer.
export const rules = {
  S: ['Swap', 'Swap a tile with the one to its right.'],
  R: ['Carousel', 'Move the last of the three tiles to the front. The first two slide right.'],
  F: ['Fold', 'Reverse every tile from the left edge through the tile you choose.'],
  L: ['Slide', 'Slide a tile into the adjacent gap. No diagonals.'],
  M: ['Tray', 'Turn the four tiles around a corner clockwise.'],
  W: ['Portions', 'Pass one unit to the next stack. The last stack passes to the first.'],
  D: [
    'Dials',
    'Turn this dial and the next forward one step. After 4 comes 1. The last turns with the first.',
  ],
  P: ['Print', 'Stamp or clear this square and its neighbours in the same row.'],
  C: ['Cross', 'Change the chosen square and its neighbours above, below, left and right.'],
};
const caches = new Map();
const key = (v) => v.join('');
const opposite = (a, b) =>
  Math.abs((a % 3) - (b % 3)) + Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) === 1;
export function choices(k, v) {
  const all = v.map((_, i) => i);
  switch (k) {
    case 'S':
      return all.slice(0, -1);
    case 'R':
      return all.slice(0, -2);
    case 'F':
      return all.slice(1);
    case 'L':
      return all.filter((i) => opposite(i, v.indexOf(0)));
    case 'M':
      return all.filter((i) => i < v.length - 3 && i % 3 !== 2);
    case 'W':
      return all.filter((i) => v[i] > 0);
    default:
      return all;
  }
}
export function applyMove(k, v, i, reverse = false) {
  const w = v.slice(),
    j = (i + 1) % v.length;
  if (k === 'S' || k === 'L') {
    const other = k === 'L' ? v.indexOf(0) : j;
    [w[i], w[other]] = [v[other], v[i]];
  } else if (k === 'W') {
    w[i]--;
    w[reverse ? (i + v.length - 1) % v.length : j]++;
  } else if (k === 'R' || k === 'M') {
    const cycle = k === 'R' ? [i, i + 1, i + 2] : [i, i + 1, i + 4, i + 3];
    for (const [n, idx] of cycle.entries())
      w[idx] = v[cycle[(n + (reverse ? 1 : cycle.length - 1)) % cycle.length]];
  } else if (k === 'F') w.splice(0, i + 1, ...w.slice(0, i + 1).reverse());
  else if (k === 'D') {
    for (const idx of [i, j]) w[idx] = (w[idx] + (reverse ? 3 : 1)) % 4;
  } else {
    for (let n = 0; n < v.length; n++)
      if (n === i || (opposite(n, i) && (k === 'C' || Math.floor(n / 3) === Math.floor(i / 3))))
        w[n] = 1 - w[n];
  }
  return w;
}
function master(k, hard) {
  const id = k + Number(hard);
  if (caches.has(id)) return caches.get(id);
  const n = ['L', 'M', 'P', 'C'].includes(k) ? 6 : hard ? 6 : 5;
  const dest = Array.from({ length: n }, (_, i) => {
    if (k === 'W') return i === 0 ? 2 : 1;
    if (k === 'L' && i === 5) return 0;
    if (k === 'P' || k === 'C') return 1;
    if (k === 'D') return 0;
    return i + 1;
  });
  const levels = [[dest]],
    from = new Map([[key(dest), { moves: 0, hint: null }]]);
  for (const layer of levels) {
    const moves = levels.length,
      next = [];
    for (const v of layer)
      for (const i of choices(k, v)) {
        const w = applyMove(k, v, i, true);
        const hash = key(w);
        if (from.has(hash)) continue;
        const hint = k === 'W' ? (i + v.length - 1) % v.length : k === 'L' ? v.indexOf(0) : i;
        from.set(hash, { moves, hint });
        next.push(w);
      }
    if (next.length) levels.push(next);
  }
  const out = { dest, levels, from };
  caches.set(id, out);
  return out;
}
const jitter = (n) => Math.imul(n ^ 712473, 0x9e3779b1) >>> 0;
export function board(kind, seed, depth = 1) {
  const hard = depth >= 4,
    { dest, levels } = master(kind, hard);
  const par = Math.min(levels.length - 1, depth);
  const layer = levels[par],
    start = layer[jitter(seed) % layer.length];
  // Change the marks, not the rules. This is a bijection for each face.
  const labels = dest.slice();
  for (let i = dest.length - 1; i > 0; i--) {
    const j = jitter(i * i * 111 + seed) % (i + 1);
    if (kind !== 'L' || (labels[i] && labels[j])) [labels[i], labels[j]] = [labels[j], labels[i]];
  }
  const pattern = dest.map((_, i) => jitter(seed * 13 + i * 73) >>> 29);
  function marks(v) {
    if (kind === 'P' || kind === 'C') return v.map((x, i) => (x + pattern[i]) % 2);
    if (kind === 'D') return v.map((x, i) => 1 + ((x + pattern[i]) % 4));
    if (kind === 'W') return v;
    return v.map((x) => (x ? labels[x - 1] : 0));
  }
  return { kind, start, target: marks(dest), marks, par, hard };
}
export function evaluate(card, moves) {
  let v = card.start;
  for (const i of moves) {
    if (!choices(card.kind, v).includes(i)) return null;
    v = applyMove(card.kind, v, i);
  }
  const state = master(card.kind, card.hard).from.get(key(v));
  return {
    ...state,
    visible: card.marks(v),
    available: choices(card.kind, v),
    done: state.moves === 0,
  };
}
export function describe(kind, i) {
  if (kind === 'M') return i === 0 ? 'Turn left block' : 'Turn right block';
  if (kind === 'F') return 'Flip first ' + (i + 1);
  if (kind === 'R') return 'Turn ' + (i + 1) + ' to ' + (i + 3);
  if (kind === 'S') return 'Swap ' + (i + 1) + ' & ' + (i + 2);
  if (kind === 'W') return 'Pass from ' + (i + 1);
  return (kind === 'L' ? 'Slide ' : kind === 'D' ? 'Turn dial ' : 'Press ') + (i + 1);
}
