import { pathTo } from '../country.js';

// Commuters take exactly the same paths as the player. Their positions are
// cosmetic. The new rota is already saved even if the panel is closed early.
export function changeShift(board, before, after, time) {
  return after.map((member) => {
    const last = before.find((p) => p.who === member.who);
    const from = board.pins[last.i],
      to = board.pins[member.i];
    return {
      row: member.row,
      began: time + member.who * 90,
      from,
      to,
      points: [from, ...pathTo(board, from, to)],
    };
  });
}
export function commuters(routes, time) {
  const walking = [];
  for (const { row, points, began, from, to } of routes) {
    const tick = (time - began) / 102;
    if (tick >= points.length - 1) continue;
    if (tick < 0) {
      walking.push({ row, x: from.x, y: from.y, dir: 'down', step: 0, to });
      continue;
    }
    const index = Math.floor(tick),
      a = points[index],
      b = points[index + 1],
      fraction = tick - index;
    const dir = a.x !== b.x ? (a.x < b.x ? 'right' : 'left') : a.y < b.y ? 'down' : 'up';
    walking.push({
      row,
      x: a.x + fraction * (b.x - a.x),
      y: a.y + fraction * (b.y - a.y),
      dir,
      step: 1 + Math.floor(fraction * 3),
      to,
    });
  }
  return walking.sort((a, b) => a.y - b.y);
}
