import { tools } from './tools.js';
import { add, bells, hub, valid, point, cell, dry, gap } from './floor.js';

export const solid = (floor, n) =>
  n === hub || bells.includes(n) || floor[n] === '#' || floor[n] === ':';
export function line(source, end) {
  if (!valid(source) || !valid(end) || source === end) return [];
  const [x, y] = point(source),
    [a, b] = point(end),
    size = gap(source, end);
  return Array.from({ length: size }, (_, i) =>
    cell(Math.round(x + ((a - x) * (i + 1)) / size), Math.round(y + ((b - y) * (i + 1)) / size))
  );
}
function ring(source, size) {
  const cells = [];
  for (let dx = -size; dx <= size; dx++)
    for (let dy = -size; dy <= size; dy++)
      if (Math.max(Math.abs(dx), Math.abs(dy)) === size) cells.push(add(source, dx, dy));
  return cells.filter(valid);
}
function barrier(floor, tooth, through) {
  return (
    floor[tooth] === '#' ||
    floor[tooth] === ':' ||
    (!through && (bells.includes(tooth) || tooth === hub))
  );
}
function cast(r, aim, reach, through = false) {
  const steps = [];
  for (const n of line(r.at, aim).slice(0, reach)) {
    steps.push(n);
    if (barrier(r.floor, n, through)) break;
  }
  return steps;
}
export function extension(from, to, d) {
  const [x, y] = point(from),
    [a, b] = point(to),
    n = gap(from, to);
  if (!n) return from;
  for (let i = d; i > 0; i--) {
    const p = cell(x + Math.round(((a - x) * i) / n), y + Math.round(((b - y) * i) / n));
    if (p !== -1) return p;
  }
  return from;
}
const fit = (r, a) => a.filter((n) => n !== r.at && valid(n) && !['#', ':'].includes(r.floor[n]));
const hit = (r, n, reach) => gap(r.at, n) <= reach && cast(r, n, reach).at(-1) === n;
const sides = (n, dx, dy, w) => [add(n, dy * w, -dx * w), add(n, -dy * w, dx * w)];
// A stroke is a list of contacts, separate from its outward and return
// path. A returning tool may touch a gear twice, but only one bell can
// sound in a beat. A spectator could draw the path without changing a run.
export function trace(r, heavy = false) {
  const { key, reach } = tools[r.tool];
  const { at, aim } = r;
  const d = gap(at, aim);
  if (!d) return { cells: [], path: [], move: at, guard: 0, multiple: 1 };
  const [x, y] = point(at),
    [u, v] = point(aim);
  const dx = Math.abs(u - x) >= Math.abs(v - y) ? Math.sign(u - x) : 0,
    dy = dx ? 0 : Math.sign(v - y);
  const ahead = extension(at, aim, reach);
  const ray = cast(r, aim, reach);
  const end = ray.at(-1);
  const arc = (distance) =>
    ring(at, distance).filter((n) => {
      const [a, b] = point(n);
      return (a - x) * dx + (b - y) * dy > 0 && hit(r, n, reach);
    });
  let cells = [],
    path = ray.slice(),
    move = at,
    guard = 0,
    multiple = 1;
  switch (key) {
    case 'sword':
      cells = [...ray, ...arc(1), ...(heavy ? [...arc(2), ...sides(at, dx, dy, 1)] : [])];
      break;
    case 'spear':
      path = cast(r, ahead, reach, true);
      cells = path.slice();
      break;
    case 'bow': {
      cells = [end];
      if (heavy)
        for (const target of sides(aim, dx, dy, 1))
          if (valid(target)) {
            const strand = cast(r, target, reach);
            cells.push(strand.at(-1));
            path.push(at, ...strand);
          }
      break;
    }
    case 'crossbow':
      if (heavy) path = cast(r, ahead, reach, true);
      cells = heavy ? path.slice() : [end];
      break;
    case 'pistol':
      cells = [end];
      multiple = heavy ? 3 : 1;
      break;
    case 'shield':
      guard = 2;
      cells = heavy ? ring(at, 1) : [end, ...arc(1)];
      if (heavy && d === 2 && hit(r, aim, reach)) cells.unshift(end);
      break;
    case 'hammer':
      cells = [end, ...ring(end, 1).filter((n) => heavy || gap(at, n) === 1)];
      break;
    case 'whip': {
      cells = [end];
      if (heavy) {
        const nearest = [...r.pending, ...bells, hub]
          .filter((n) => n !== end && hit(r, n, reach))
          .sort((a, b) => gap(a, end) - gap(b, end))[0];
        if (nearest !== undefined) {
          cells.push(nearest);
          path.push(nearest);
        }
      } else for (const n of sides(end, dx, dy, 1)) if (valid(n) && hit(r, n, reach)) cells.push(n);
      break;
    }
    case 'chain':
      cells = [end, ...ring(at, 1)];
      for (const j of heavy ? [2, 3] : [2])
        cells.push(...ring(at, j).filter((n) => hit(r, n, reach)));
      break;
    case 'gloves':
      cells = [end];
      multiple = 2;
      if (heavy && dry(r.floor, end)) move = end;
      break;
    case 'drone':
      path = line(at, aim).slice(0, reach);
      cells = [path.at(-1)];
      if (heavy) {
        const n = [...r.pending, ...bells, hub]
          .filter((n) => n !== cells[0] && gap(n, at) <= reach)
          .sort((a, b) => gap(a, cells[0]) - gap(b, cells[0]))[0];
        if (n !== undefined) {
          path.push(...line(cells[0], n));
          cells.push(n);
        }
      }
      break;
    case 'grenade': {
      path = line(at, aim).slice(0, reach);
      const middle = path.at(-1);
      cells = [middle, ...ring(middle, 1), ...(heavy ? ring(middle, 2) : [])];
      break;
    }
    case 'hook': {
      cells = [end];
      if (r.pending.includes(end) || solid(r.floor, end) || r.floor[end] === 'g') {
        for (const n of ray.slice(0, -1)) {
          if (dry(r.floor, n)) move = n;
          else if (!heavy) break;
        }
      }
      break;
    }
    case 'return': {
      cells = ray.slice();
      const mid = ray[Math.floor(ray.length / 2)];
      const bend =
        sides(mid, dx, dy, heavy ? 2 : 1).find((n) => valid(n) && dry(r.floor, n)) ?? mid;
      const back = [...line(end, bend), ...line(bend, at)];
      for (const n of back) {
        if (['#', ':'].includes(r.floor[n])) break;
        path.push(n);
        cells.push(n);
      }
      multiple = 2;
      break;
    }
  }
  cells = fit(r, [...new Set(cells)]);
  // A wide sweep striking two plates still takes the nearest to the aim.
  if (cells.includes(aim)) cells = [aim, ...cells.filter((n) => n !== aim)];
  return { cells, path, move, guard, multiple };
}
