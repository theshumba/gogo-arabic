// Breadth-first search stays inside the actual collision world, with room to take a step.
export function findSafeArrival({ width, height, preferred, isBlocked }) {
  const start = {
    x: Math.max(1, Math.min(width - 2, Math.floor(preferred.x))),
    y: Math.max(1, Math.min(height - 2, Math.floor(preferred.y))),
  };
  const queue = [start];
  const seen = new Set([`${start.x},${start.y}`]);
  const offsets = [[0, 1], [-1, 0], [1, 0], [0, -1]];
  for (let i = 0; i < queue.length; i++) {
    const point = queue[i];
    const neighbors = offsets.map(([x, y]) => ({ x: point.x + x, y: point.y + y }))
      .filter(({ x, y }) => x > 0 && y > 0 && x < width - 1 && y < height - 1);
    if (!isBlocked(point.x, point.y) && neighbors.some(({ x, y }) => !isBlocked(x, y))) {
      return { x: point.x * 64 + 32, y: point.y * 64 + 32 };
    }
    for (const point of neighbors) {
      const key = `${point.x},${point.y}`;
      if (!seen.has(key)) { seen.add(key); queue.push(point); }
    }
  }
  throw new Error('This place has no safe arrival. Return to the title screen to recover the demo.');
}

export function sceneArrival(scene, zone, wallGroup, x, y) {
  const walls = wallGroup?.getChildren?.() || [];
  return findSafeArrival({
    width: scene.currentMapW, height: scene.currentMapH,
    preferred: { x: x / 64, y: y / 64 },
    isBlocked: (tx, ty) => {
      const tile = scene.currentCollisionLayer?.getTileAt(tx, ty);
      if (tile?.collides) return true;
      if (zone.npcs?.some((npc) => npc.x === tx && npc.y === ty)) return true;
      // Check the whole standing square, avoiding overhang assumptions and edge overlaps.
      return walls.some(({ body }) => body && body.enable !== false &&
        tx * 64 < body.x + body.width && (tx + 1) * 64 > body.x &&
        ty * 64 < body.y + body.height && (ty + 1) * 64 > body.y);
    },
  });
}
