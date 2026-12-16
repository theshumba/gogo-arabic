import { cell, course, xy, distance } from './coast.js';

export const conveyances = ['Garden tram', 'Lock ferry', 'Cable car'];
const cache = new Map();

function walk(board, start, finish) {
  const visits = new Set([start]);
  let layer = [start],
    n = 0;
  while (layer.length) {
    const next = [];
    for (const pos of layer) {
      if (pos === finish) return n;
      for (const k of board.links[pos])
        if (!visits.has(k)) {
          visits.add(k);
          next.push(k);
        }
    }
    n++;
    layer = next;
  }
  return Infinity;
}
// A genuine straight service line over an otherwise long bank. Keep the
// terminals away from all three scoring posts and the initial crew berths.
export function crossing(district) {
  if (cache.has(district)) return cache.get(district);
  const b = course(district),
    options = [];
  const avoid = [...b.marks, ...b.home.flat()];
  for (const { x, y, w, h, type } of b.banks)
    for (const up of [false, true]) {
      for (let i = 0; i < (up ? w : h); i++) {
        const start = up ? cell(x + i, y - 1) : cell(x - 1, y + i);
        const finish = up ? cell(x + i, y + h) : cell(x + w, y + i);
        if (!b.open.has(start) || !b.open.has(finish)) continue;
        const pads = [start, finish];
        const margin = Math.min(...pads.flatMap((p) => avoid.map((n) => distance(p, n))));
        if (margin < 2) continue;
        const walkSteps = walk(b, start, finish),
          length = distance(start, finish);
        const [sx, sy] = xy(start);
        const fit = [
          [5, 3, -18],
          [-2, 1, 3],
          [-20, 2, 3],
        ][b.d.region][type];
        const score =
          fit +
          walkSteps +
          Math.min(margin, 3) * 2 -
          length * 0.4 -
          Math.abs(2 * i - (up ? w : h) + 1) * 0.6 -
          (sy === 2 || sy === 13 || sx === 1 ? 5 : 0) -
          0.4 * (distance(start, cell(12, 7)) + distance(finish, cell(12, 7)));
        options.push({
          type,
          bank: { x, y, w, h },
          pads,
          up,
          length,
          walkSteps,
          score,
          name: conveyances[b.d.region],
        });
      }
    }
  const chosen = options.sort((a, b) => b.score - a.score)[0];
  cache.set(district, chosen);
  return chosen;
}
