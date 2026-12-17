import { capacity, care, seasonOf, stage } from '../herd.js';
import { preference, recordOf, roundSeason } from './habits.js';
const range = (n, size) => Number.isInteger(n) && n >= 0 && n < size;
const pick = (n, size, f = 0) => (range(n, size) ? n : f);
const slots = (f) => Array.from({ length: capacity }, (_, i) => f(i));

// Beds and fittings belong to the house. A plaque travels with its animal.
// Empty spaces are always available to a new arrival, even on old saves.
export function loft(p, kind) {
  const data = p.loft || {};
  const used = new Set();
  const order = slots((i) => {
    const who = data.order?.[i];
    if (!range(who, p.herd.length) || used.has(who)) return null;
    used.add(who);
    return who;
  });
  for (const { id } of p.herd)
    if (!used.has(id)) {
      let free = order.indexOf(null);
      if (free !== -1) order[free] = id;
    }
  const furnishing = slots((i) => pick(data.furnishing?.[i], 4, null));
  const fabric = slots((i) => pick(data.fabric?.[i], 4, kind % 4));
  return {
    pages: pick(data.pages, 16),
    day: p.day,
    rotation: roundSeason(p),
    order,
    furnishing,
    fabric,
    focus: pick(data.focus, p.herd.length),
    style: pick(data.style, 4, kind % 4),
    light: pick(data.light, 3, 1),
  };
}
export function homePicture(p, kind, focus = null) {
  const { order, furnishing, fabric, style, light, focus: selected } = loft(p, kind);
  const items = order.map((id, pos) => {
    const a = p.herd[id];
    if (!a) return null;
    return {
      id,
      coat: pick(a.coat, 3),
      bed: !a.needs[2],
      fed: !a.needs[0],
      young: stage(p, a) === 'Young',
      rested: recordOf(p, a).atHome,
      feature: furnishing[pos],
      weave: fabric[pos],
      soothe: Number(!a.needs[1]),
    };
  });
  return {
    kind,
    style,
    light,
    season: seasonOf(p),
    focus: order.indexOf(focus ?? selected),
    items,
  };
}
export function nextVisit(p, kind, id) {
  const room = loft(p, kind);
  const a = p.herd[id];
  if (!a) return null;
  const task = a.needs.indexOf(true);
  const bed = room.order.indexOf(id);
  const history = recordOf(p, a);
  const details = preference(p, kind, a);
  const step = history.atHome
    ? 'rest'
    : task >= 0
      ? 'care'
      : bed !== details.seat
        ? 'move'
        : room.furnishing[bed] !== details.feature
          ? 'fit'
          : 'tuck';
  return { a, task, bed, step, history, details, room };
}
export function manage(p, kind, action) {
  if (!action || !range(kind, 7)) return p;
  const { type, id } = action;
  const room = loft(p, kind);
  if (type === 'focus' && range(id, p.herd.length)) room.focus = id;
  else if (type === 'light' && range(id, 3)) room.light = id;
  else if (type === 'style' && range(id, 4)) room.style = id;
  else {
    const a = p.herd[room.focus];
    if (!a) return p;
    const task = nextVisit(p, kind, a.id);
    const { bed, step } = task;
    if (type === 'fabric' && range(id, 4)) room.fabric[bed] = id;
    else if (type === 'care' && range(id, 3) && step === 'care' && task.task === id)
      return { ...care(p, id, a.id), loft: room };
    else if (type === 'move' && range(id, capacity) && bed !== id) {
      const other = p.herd[room.order[id]];
      if (task.history.atHome || (other && recordOf(p, other).atHome)) return p;
      [room.order[bed], room.order[id]] = [room.order[id], room.order[bed]];
    } else if (type === 'fit' && range(id, 4) && !task.history.atHome) room.furnishing[bed] = id;
    else if (type === 'tuck' && step === 'tuck') {
      const old = task.history;
      const nights = {
        count: old.count + 1,
        last: p.day,
        seasons: old.seasons | (1 << seasonOf(p)),
        kept: old.kept | (1 << task.details.chapter),
      };
      const herd = p.herd.slice();
      herd[a.id] = { ...a, nights, trust: Math.min(30, a.trust + 1) };
      return { ...p, herd, loft: room };
    } else return p;
  }
  return { ...p, loft: room };
}
