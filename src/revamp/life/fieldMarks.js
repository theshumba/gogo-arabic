// These are jobs done on a plot, not permanent upgrades to a movable building.
import { activeFields } from './seasonWork.js';
export const walks = ['water', 'bloom', 'patrol'];
export const tiles = Array.from({ length: 20 }, (_, i) => i);
export const inBounds = (i) => Number.isInteger(i) && i >= 0 && i < 20;
export const distance = (a, b) =>
  Math.abs((a % 5) - (b % 5)) + Math.abs(Math.floor(a / 5) - Math.floor(b / 5));
export const nextTo = (i) => tiles.filter((j) => distance(i, j) === 1);
export function continuous(path) {
  if (
    !Array.isArray(path) ||
    !path.length ||
    path.length > 20 ||
    new Set(path).size !== path.length
  )
    return false;
  for (let i = 0; i < path.length; i++)
    if (!inBounds(path[i]) || (i && distance(path[i - 1], path[i]) !== 1)) return false;
  return true;
}
export function today(f, place) {
  return (f.fieldPaths?.day === f.day && f.fieldPaths[place]) || {};
}
export function restoreFieldPaths(f) {
  const out = { day: f.day };
  for (const place of activeFields) {
    const done = today(f, place);
    for (const id of walks) {
      const line = done[id];
      if (!continuous(line?.path) || line.path.length > (id === 'bloom' ? 17 : 11)) continue;
      const at = id === 'bloom' ? line.at : 0;
      if (id === 'bloom' && (!Number.isInteger(at) || at <= 0 || at >= line.path.length - 1))
        continue;
      if (line.path.length < 2) continue;
      (out[place] ||= {})[id] = { path: line.path.slice(), at };
    }
  }
  if (Object.keys(out).length === 1) delete f.fieldPaths;
  else f.fieldPaths = out;
}
export function fieldEffects(f, place, i) {
  const { water, bloom, patrol } = today(f, place);
  return {
    carried: !!water?.path.includes(i),
    gardenFlight: !!bloom && bloom.path.indexOf(i) > bloom.at,
    watched: !!patrol?.path.includes(i),
  };
}
