import { threadChoice } from './thread/book.js';
import { sign } from './thread/friends.js';
import { origins, skills, slots, item, loadout, bonuses } from './profile.js';
import {
  harbour,
  ports,
  station,
  region,
  press,
  merchantWord,
  ground,
  stepDir,
  facing,
  stopAt,
  path,
} from './quays.js';
import { commissionFor } from './commissions.js';
import { puzzle, replay, guide } from './bench.js';
import { equipment, repair, recordUse } from './equipment.js';

// The workshop is a rehearsal with the current fit. A personal support
// or clothing choice never changes the cost of crossing a square.
export function limits(profile) {
  const stats = bonuses({ ...profile, enabled: true }),
    wear = loadout(profile);
  // A full three-slot bag cannot grow further. A carrying hem then
  // saves a step, just as it does on the short delivery route.
  const worn = threadChoice(profile);
  const woven = worn ? skills[origins[worn.id][worn.field]] : null;
  const overflow =
    (woven === 'carry' && stats.carry > 2) ||
    (woven === 'focus' && stats.focus > 4) ||
    (woven === 'craft' && stats.craft > 2);
  return {
    energy: 48 + 3 * stats.stamina,
    charge: wear.cap.power + 4,
    heat: wear.cap.heat,
    carry: Math.min(3, 1 + stats.carry),
    guard: stats.safety,
    padding: stats.care,
    focus: stats.focus,
    pace: stats.pace * 2 + Number(overflow),
    craft: stats.craft,
  };
}
export const activeEquipment = (p, work) =>
  slots.map((_, slot) => equipment(work, item(p, slot), slot));
export function beginTrip(p, work, id) {
  if (!Number.isInteger(id) || !origins[id] || work.active || !loadout(p).ok) return work;
  const cap = limits(p);
  return {
    ...work,
    active: {
      id,
      pos: station(id).position,
      dir: 'down',
      steps: 0,
      rests: 0,
      energy: cap.energy,
      drive: cap.pace,
      pads: cap.padding,
      safe: cap.guard,
      charge: cap.charge,
      heat: 0,
      straps: 0,
      assist: Math.min(4, cap.focus),
      scrap: 0,
      scuffs: 0,
      tools: 0,
      checks: 0,
      greetings: 0,
      seals: 0,
      choice: -1,
      bag: [],
      shelf: [],
      moves: [],
    },
  };
}
export const openSlots = (p, t) =>
  Math.max(0, Math.min(3, limits(p).carry + t.straps) - t.bag.length);
export function includes(t, index) {
  return t.bag.includes(index) || t.shelf.includes(index);
}
export const ready = (t) => commissionFor(t.id).needs.every((id) => t.shelf.includes(id));
export const deliveredTo = (t) => commissionFor(t.id).choices[t.choice]?.to;
export const solved = (t) => {
  const game = puzzle(t.id),
    state = replay(game, t.moves);
  return state != null && game.done(state);
};
export function usable(t) {
  if (!t || !ports.includes(t.id) || !harbour.open.has(t.pos)) return false;
  const ids = [...t.shelf, ...t.bag],
    job = commissionFor(t.id);
  return (
    ids.every((i) => job.needs.includes(i) || job.extra === i) &&
    new Set(ids).size === ids.length &&
    (!t.moves.length || ready(t)) &&
    replay(puzzle(t.id), t.moves) != null &&
    (t.choice === -1 || (ready(t) && solved(t) && !t.bag.length))
  );
}
export const stage = (t) =>
  t.choice >= 0 ? 'deliver' : ready(t) ? (solved(t) ? 'dispatch' : 'work') : 'gather';
export function destination(p, t) {
  if (t.choice >= 0) return station(deliveredTo(t));
  const job = commissionFor(t.id),
    supplier = job.needs.find((i) => !includes(t, i));
  if (supplier == null || !openSlots(p, t)) return press(t.id);
  return station(supplier);
}
export function canCollect(p, t, id) {
  const job = commissionFor(t.id);
  return (
    t.choice === -1 &&
    (job.needs.includes(id) || id === job.extra) &&
    !includes(t, id) &&
    openSlots(p, t) > 0
  );
}
export function labels(t, id) {
  const group = region(id);
  if (!ports.includes(id)) return [];
  const items = ports.slice(group * 4, group * 4 + 4);
  const offset = (id + t.id + 1) % 4;
  return [...items.slice(offset), ...items.slice(0, offset)].map(merchantWord);
}
function recover(t, cap) {
  return {
    ...t,
    energy: cap.energy,
    rests: t.rests + 1,
    heat: Math.max(0, t.heat - 4),
    charge: Math.min(cap.charge, t.charge + 2),
  };
}
function step(t, dir, cap) {
  const pos = t.pos + stepDir[dir];
  if (!Object.hasOwn(stepDir, dir) || !harbour.open.has(pos)) return t;
  let next = { ...t, dir, pos, steps: t.steps + 1 };
  if (next.drive) next.drive--;
  else {
    if (next.energy === 0) next = recover(next, cap);
    next.energy--;
  }
  if (next.steps % 10 === 0) next.heat = Math.max(0, next.heat - 1);
  if (ground(pos) === 'rough') {
    if (next.safe) next.safe--;
    else {
      if (next.energy === 0) next = recover(next, cap);
      next.energy--;
      if (t.choice !== -1 || t.bag.length) {
        if (next.pads) next.pads--;
        else next.scuffs++;
      }
    }
  }
  return next;
}
export function walking(p, t, route) {
  let next = t;
  const cap = limits(p);
  for (const square of route) {
    const dir = facing(next.pos, square);
    if (!dir || !harbour.open.has(square)) return t;
    next = step(next, dir, cap);
  }
  return next;
}
export const routeTo = (work, stop) => path(work.active.pos, stop.position, work.careful);
export function tripScore(t) {
  // Learning hints and the route guide are always free.
  return Math.max(
    1,
    220 +
      Math.min(12, Math.floor(t.energy / 4)) +
      Number(t.shelf.includes(commissionFor(t.id).extra)) * 15 -
      t.steps -
      t.scuffs * 3 -
      t.rests * 12
  );
}
export function serviceCost(work, tool) {
  if (!tool?.wear || work.stock[tool.material] < 1) return null;
  const stock = work.stock.slice();
  stock[tool.material]--;
  return { ...repair(work, tool.uid), stock };
}
export function unavailable(p, t, tool) {
  if (!tool) return 'Fit an aid first.';
  if (tool.wear >= tool.life) return 'Service due at any blue bench.';
  if (tool.cost > t.charge) return 'Recharge at a bench or take a break.';
  if (tool.heat > 0 && tool.heat + t.heat > limits(p).heat) return 'Rest to cool the pack.';
  if (tool.effect === 'cool' && t.heat === 0) return 'Already cool.';
  if (tool.effect === 'rest' && t.energy >= limits(p).energy) return 'Energy is full.';
  if (tool.effect === 'room' && (t.straps >= 2 || t.choice >= 0)) return 'No extra space needed.';
  if (tool.effect === 'align' && (t.assist >= 8 || t.choice >= 0 || solved(t)))
    return 'No more help needed.';
  if (tool.effect === 'recover' && t.scrap >= 4) return 'Offcut pocket full.';
  if (tool.effect === 'stride' && t.drive >= 75) return 'Enough steps in reserve.';
  if (tool.effect === 'wrap' && t.pads >= 75) return 'Fully cushioned.';
  if (tool.effect === 'steady' && t.safe >= 75) return 'Plenty of protection left.';
  return '';
}
function activate(p, work, slot) {
  const t = work.active;
  const tool = activeEquipment(p, work)[slot];
  if (unavailable(p, t, tool)) return work;
  const active = {
    ...t,
    charge: t.charge - tool.cost,
    heat: t.heat + tool.heat,
    tools: t.tools + 1,
  };
  const n = tool.amount;
  switch (tool.effect) {
    case 'cool':
      active.heat = Math.max(0, t.heat - n);
      break;
    case 'rest':
      active.energy = Math.min(limits(p).energy, t.energy + n);
      break;
    case 'room':
      if (openSlots(p, t) + t.bag.length >= 3) active.pads = Math.min(99, t.pads + 3);
      active.straps++;
      break;
    case 'steady':
      active.safe += n;
      break;
    case 'stride':
      active.drive = Math.min(99, t.drive + n);
      break;
    case 'recover':
      active.scrap = Math.min(4, t.scrap + n);
      break;
    case 'wrap':
      active.pads += n;
      active.scuffs = Math.max(0, active.scuffs - 1);
      break;
    case 'align':
      active.assist = Math.min(8, t.assist + n);
      break;
    default:
      return work;
  }
  return { ...recordUse(work, tool), active };
}
export function earnings(p, t) {
  const gain = [0, 0, 0, 0];
  const job = commissionFor(t.id);
  if (!job?.choices[t.choice]) return gain;
  gain[job.choices[t.choice].material] += 2 + t.scrap;
  gain[(t.id + 1) % 4] += 1 + Math.min(2, limits(p).craft);
  if (t.shelf.includes(job.extra)) gain[(t.id + 2) % 4] += 2;
  return gain;
}
function fulfil(p, work) {
  const t = work.active;
  const next = deliveredTo(t);
  if (next === undefined || t.pos !== station(next).position || !ready(t) || !solved(t))
    return work;
  const old = work.records[t.id];
  const r = {
    choice: t.choice,
    mask: (old?.mask || 0) | (1 << t.choice),
    visits: Math.min(999999, (old?.visits || 0) + 1),
    best: Math.max(old?.best || 0, tripScore(t)),
  };
  const gain = earnings(p, t);
  return {
    ...work,
    active: null,
    next,
    stock: work.stock.map((n, i) => Math.min(99999, n + gain[i])),
    records: { ...work.records, [t.id]: r },
  };
}
// All effects pass through this boundary. Invalid or repeated actions are
// no-ops, including an attempted handover before the parcel is prepared.
export function journey(p, work, command) {
  const t = work.active,
    kind = command.kind;
  if (kind === 'begin') return beginTrip(p, work, command.id);
  if (!t) return work;
  if (kind === 'leave') return { ...work, active: null };
  if (!usable(t)) return work;
  const place = stopAt(t.pos);
  const change = (patch) => ({ ...work, active: { ...t, ...patch } });
  if (kind === 'step') {
    const next = step(t, command.dir, limits(p));
    return next === t ? work : { ...work, active: next };
  }
  if (kind === 'go') {
    const route = path(t.pos, command.pos, work.careful);
    if (!route?.length) return work;
    return { ...work, active: walking(p, t, route) };
  }
  if (kind === 'sign' && place?.kind === 'stall') return sign(p, work, place.id, command.word);
  if (kind === 'greet' && place?.kind === 'stall') {
    const bit = 1 << place.id;
    if (t.greetings & bit) return work;
    return {
      ...work,
      contacts: work.contacts | bit,
      active: {
        ...t,
        greetings: t.greetings | bit,
        assist: Math.min(8, t.assist + Number(t.choice === -1 && !solved(t))),
      },
    };
  }
  if (kind === 'use') return activate(p, work, command.slot);
  if (kind === 'rest') {
    const cap = limits(p);
    if (t.heat === 0 && t.charge >= cap.charge && t.energy >= cap.energy) return work;
    return { ...work, active: recover(t, cap) };
  }
  if (kind === 'service' && place?.kind === 'seat') {
    let next = work;
    for (const tool of activeEquipment(p, work)) if (tool) next = repair(next, tool.uid);
    const cap = limits(p);
    if (next === work && !t.scuffs && !t.heat && t.energy >= cap.energy && t.charge >= cap.charge)
      return work;
    const refreshed = recover(t, cap);
    return { ...next, active: { ...refreshed, charge: limits(p).charge, heat: 0, scuffs: 0 } };
  }
  if (kind === 'deliver') return fulfil(p, work);
  if (t.choice !== -1) return work;
  if (
    kind === 'collect' &&
    place?.kind === 'stall' &&
    canCollect(p, t, place.id) &&
    command.word === place.name
  )
    return change({ bag: [...t.bag, place.id], checks: t.checks + 1 });
  if (t.pos !== press(t.id).position) return work;
  if (kind === 'unload' && t.bag.length) return change({ shelf: [...t.shelf, ...t.bag], bag: [] });
  if (!ready(t) || t.bag.length) return work;
  const game = puzzle(t.id);
  if (kind === 'choose' && solved(t) && [0, 1].includes(command.index))
    return change({ choice: command.index });
  if (kind === 'undo' && t.moves.length) return change({ moves: t.moves.slice(0, -1) });
  if (kind === 'reset' && t.moves.length) return change({ moves: [] });
  if (kind === 'move') {
    const moves = [...t.moves, command.index];
    if (replay(game, moves) != null) return change({ moves });
  }
  if (kind === 'assist' && t.assist > 0 && !solved(t)) {
    const hint = guide(game, t.moves);
    if (hint?.route.length)
      return change({
        assist: t.assist - 1,
        moves: [...t.moves.slice(0, t.moves.length - hint.undo), hint.route[0]],
      });
  }
  return work;
}
