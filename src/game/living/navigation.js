export const tileKey = ([x, y]) => `${x},${y}`;
export function makeGrid(world) {
  return {
    width: world.width / world.tile,
    height: world.height / world.tile,
    blocked: new Set(world.blocked.map(tileKey)),
  };
}
export function walkable(grid, [x, y]) {
  return (
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x >= 0 &&
    y >= 0 &&
    x < grid.width &&
    y < grid.height &&
    !grid.blocked.has(`${x},${y}`)
  );
}
export function pathTo(grid, start, target) {
  if (!walkable(grid, start) || !walkable(grid, target)) return [];
  const queue = [start],
    previous = new Map([[tileKey(start), null]]);
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i];
    if (tileKey(p) === tileKey(target)) {
      const path = [];
      let key = tileKey(p);
      while (previous.get(key) !== null) {
        path.unshift(key.split(',').map(Number));
        key = previous.get(key);
      }
      return path;
    }
    for (const next of [
      [p[0] + 1, p[1]],
      [p[0], p[1] + 1],
      [p[0] - 1, p[1]],
      [p[0], p[1] - 1],
    ]) {
      const key = tileKey(next);
      if (walkable(grid, next) && !previous.has(key)) {
        previous.set(key, tileKey(p));
        queue.push(next);
      }
    }
  }
  return [];
}

export function nearestFreeTile(grid, preferred, occupied = new Set()) {
  const queue = [preferred],
    seen = new Set();
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i],
      key = tileKey(p);
    if (seen.has(key) || !walkable(grid, p)) continue;
    seen.add(key);
    if (!occupied.has(key)) return [...p];
    queue.push([p[0] + 1, p[1]], [p[0] - 1, p[1]], [p[0], p[1] + 1], [p[0], p[1] - 1]);
  }
  return null;
}
