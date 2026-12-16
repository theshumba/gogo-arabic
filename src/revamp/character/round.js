import { bonuses, loadout, origins } from './profile.js';

export const goods = ['kitab', 'qumash', 'haqiba', 'tard', 'qutn', 'ibra'];
export const cols = 15,
  rows = 10;
export const tile = (x, y) => y * cols + x;
export const xy = (p) => [p % cols, Math.floor(p / cols)];
export const desk = tile(7, 5);
export const stops = [tile(2, 3), tile(7, 3), tile(12, 3), tile(2, 7), tile(7, 7), tile(12, 7)];
export const vector = { up: -cols, left: -1, right: 1, down: cols };
export const headings = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyA: 'left',
  KeyS: 'down',
  KeyD: 'right',
};
export function floor(p) {
  const [x, y] = xy(p);
  return x >= 1 && x <= 13 && y >= 3 && y <= 7;
}
export function route(from, to) {
  if (!floor(to) || from === to) return [];
  const [a, b] = xy(from),
    [x, y] = xy(to);
  const dx = x > a ? 'right' : 'left',
    dy = y > b ? 'down' : 'up';
  const across = Array(Math.abs(x - a)).fill(dx),
    along = Array(Math.abs(y - b)).fill(dy);
  return b === 5 ? [...across, ...along] : [...along, ...across];
}
export function commission(id) {
  const zone = origins[id];
  const pick = Array.from({ length: 6 }, (_, i) => goods[(i * 5 + id) % 6]);
  const order = [
    pick[id % 6],
    pick[(id + 1 + (id % 2)) % 6],
    pick[(id + 3 + (Math.floor(id / 6) % 3)) % 6],
  ];
  // Clear aisles and queue positions stay constant. Rough floor tiles move.
  const rough = [];
  for (let y = 3; y <= 7; y++)
    for (let x = 1; x <= 13; x++) {
      const p = tile(x, y);
      if (Math.abs(p - desk) > 1 && !stops.includes(p) && (x * 13 + y * 17 + id * 19) % 11 < 2)
        rough.push(p);
    }
  return {
    zone,
    order,
    rough,
    stations: goods.map((_, i) => pick[(i + 1 + Math.floor(id / 6)) % 6]),
  };
}
export function start(p, id) {
  if (!Number.isInteger(id) || !origins[id] || !loadout(p).ok) return null;
  const skill = bonuses({ ...p, enabled: true });
  return {
    id,
    fit: p.fit,
    skill,
    speed: skill.pace + Math.max(0, skill.carry - 2),
    focus: skill.focus,
    guard: skill.safety,
    padding: skill.care,
    capacity: Math.min(3, 1 + skill.carry),
    energy: 54 + skill.stamina * 2,
    steps: 0,
    penalty: 0,
    done: '',
    hint: false,
    guided: false,
    read: 0,
    pos: desk,
    prev: desk,
    dir: 'down',
    inBag: 0,
    sent: 0,
    message: 'Fetch the first item. Tap a stall or use the arrows.',
  };
}
export const nextItem = (r) => commission(r.id).order[r.sent + r.inBag];
export const returnToDesk = (r) => r.inBag >= r.capacity || r.sent + r.inBag === 3;
export const goal = (r) =>
  returnToDesk(r) ? desk : stops[commission(r.id).stations.indexOf(nextItem(r))];
export const here = (r) => r.pos === goal(r);
export const score = (r) =>
  Math.max(1, 50 + r.energy + r.sent * r.skill.craft + r.read * 4 - r.penalty);
export function advance(r, a) {
  if (!r || r.done) return r;
  const next = { ...r, prev: r.pos, message: '' };
  if (a === 'guide') {
    next.guided = true;
    return next;
  }
  if (a === 'hint') {
    if (r.hint || returnToDesk(r)) return r;
    next.hint = true;
    if (next.focus > 0) {
      next.focus--;
      next.message = 'Your focus covered this translation.';
    } else {
      next.energy--;
      next.message = 'Translation used one step.';
    }
  } else if (a === 'collect') {
    if (r.pos === desk && r.inBag) {
      next.inBag = 0;
      next.sent += r.inBag;
      next.message = 'Delivered. Collect the next item.';
      if (next.sent === 3) {
        next.done = 'Delivered';
        next.message = 'All three items reached the counter.';
      }
    } else if (!here(r)) {
      next.message = returnToDesk(r)
        ? 'Return to the centre mat.'
        : 'Find the stall with the matching picture.';
      return next;
    } else {
      next.inBag++;
      if (!r.guided && !r.hint) next.read++;
      next.hint = false;
      next.guided = false;
      next.message = returnToDesk(next)
        ? 'Return to the centre mat.'
        : 'You can carry another item.';
    }
  } else if (Object.hasOwn(vector, a)) {
    next.dir = a;
    const pos = r.pos + vector[a];
    if (!floor(pos)) {
      next.message = 'Stay between the two rows of stalls.';
      return next;
    }
    next.pos = pos;
    next.steps++;
    if (next.speed) next.speed--;
    else next.energy--;
    if (commission(r.id).rough.includes(pos)) {
      if (next.guard > 0) {
        next.guard--;
        next.message = 'Sure footing. No extra cost.';
      } else {
        next.energy--;
        next.message = 'Rough floor. One extra step.';
      }
      if (next.inBag) {
        if (next.padding > 0) {
          next.padding--;
          next.message += ' Parcel protected.';
        } else {
          next.penalty += 2;
          next.message += ' Rewrapping costs two points.';
        }
      }
    }
  } else return r;
  if (
    next.energy <= 0 &&
    !next.done &&
    !(next.energy === 0 && next.pos === desk && next.inBag + next.sent === 3)
  ) {
    next.done = 'Try again';
    next.message = 'Try a shorter path or change your kit.';
  }
  return next;
}
export function keepScore(p, r) {
  if (!r || r.done !== 'Delivered') return p;
  return { ...p, scores: { ...p.scores, [r.id]: Math.max(p.scores[r.id] ?? 0, score(r)) } };
}
