import { countMarks, siteFor, worlds } from '../routes.js';
import { chapter, startPoint } from '../fieldProgress.js';
import { country, same } from '../country.js';
import { atPin, ports, portMap } from './places.js';
import { neighbourhoods } from './people.js';
import { orderFor } from './orders.js';

const mask = (n, bits) => (Number.isSafeInteger(n) && n >= 0 ? n & (2 ** bits - 1) : 0);
const local = (n) => (Number.isInteger(n) && n >= 0 && n < 25 ? n : null);
const object = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
const bit = (n) => 1 << n;
export const duties = [
  ['careers', 'Careers'],
  ['nature', 'Field guide'],
  ['town', 'Town square'],
];
export function portRecord(st, c) {
  const old = object(object(st.ports)[c]);
  const done = mask(old.done, 25),
    choice = [1, 2].includes(old.choice) ? old.choice : 0;
  const pending = mask(old.pending, 25) & ~done;
  return {
    done,
    pending,
    choice,
    project: choice && done && mask(old.project, 1) ? 1 : 0,
    firstDay:
      Number.isSafeInteger(old.firstDay) && old.firstDay >= 0 && old.firstDay <= st.turn
        ? old.firstDay
        : null,
    last: local(old.last),
    service: mask(old.service, 6),
    yards: mask(old.yards, 2),
    met: mask(old.met, 3),
    found: !!old.found,
    spot: old.spot,
  };
}
export function community(st, board = portMap(worlds[siteFor(st.site).world].c)) {
  const { plan } = board,
    c = plan.c;
  const world = worlds[siteFor(st.site).world],
    local = world.id % 25;
  const data = portRecord(st, c),
    people = neighbourhoods[c].people;
  const spot = data.spot;
  const at =
    Number.isInteger(spot?.x) && Number.isInteger(spot?.y) && board.clear(spot.x, spot.y)
      ? spot
      : board.start;
  const count = countMarks(data.done);
  const list = Array.from({ length: 25 }, (_, i) => {
    const n = (local + i) % 25;
    return {
      n,
      who: (n + c) % 3,
      world: worlds[c * 25 + n],
      done: !!(data.done & bit(n)),
      pending: !!(data.pending & bit(n)),
    };
  });
  const ready = list.filter((o) => o.pending),
    todo = list.filter((o) => !o.pending && !o.done);
  const staff = people.map((_, index) => {
    const who = (index + st.turn) % 3;
    const deliveries = list.filter((o) => o.done && o.who === who);
    const friends = deliveries
      .slice()
      .sort((a, b) => a.n - b.n)
      .slice(0, 2);
    const service = (data.service >> (who * 2)) & 3;
    const letter = friends.length === 2 ? friends[(c + who) % 2] : null;
    return {
      i: index + 1,
      who,
      ...people[who],
      deliveries,
      service,
      friends,
      letter,
      parcel: ready.find((o) => o.who === who),
      next: todo.find((o) => o.who === who),
    };
  });
  const previous = chapter(st, c);
  const due = !!(data.firstDay !== null && st.turn > data.firstDay && count && !data.project);
  const next = ready.length
    ? staff.find((m) => m.who === ready[0].who).i
    : !data.choice || due
      ? 0
      : todo.length
        ? staff.find((m) => m.who === todo[0].who).i
        : 0;
  return {
    plan,
    world,
    board,
    data,
    count,
    at,
    here: atPin(board, at),
    staff,
    project: neighbourhoods[c],
    list,
    next,
    todo,
    ready,
    due,
    previous,
  };
}
export function fieldRequest(st, board) {
  const { world } = board,
    order = orderFor(world.id),
    data = portRecord(st, world.c);
  const key = bit(order.local);
  return {
    order,
    person: neighbourhoods[world.c].people[order.who],
    port: ports[world.c].name,
    pin: board.pins.find((p) => p.id === order.pin),
    done: !!(data.done & key),
    pending: !!(data.pending & key),
  };
}
// The ledger belongs to this save, with one 25-bit receipt strip per port.
// Parcels may stay with the player while other journeys are in progress.
export function portMove(st, action) {
  if (st.site !== action.site) return st;
  const site = siteFor(st.site),
    world = worlds[site.world],
    c = world.c;
  const data = portRecord(st, c),
    { act, value } = action;
  const update = (patch, global = {}) => ({
    ...st,
    ...global,
    ports: { ...object(st.ports), [c]: { ...data, ...patch } },
  });
  if (act === 'collect') {
    const board = country(site);
    const { order, pin, done, pending } = fieldRequest(st, board);
    if (done || pending || !same(startPoint(board, st), pin) || value !== order.options[0].id)
      return st;
    return update({ pending: data.pending | bit(order.local) });
  }
  const { board, at, here, staff, due, previous } = community(st);
  if (act === 'walk') {
    if (
      !Number.isInteger(value?.x) ||
      !Number.isInteger(value?.y) ||
      !board.clear(value.x, value.y) ||
      same(at, value)
    )
      return st;
    return update({ spot: { x: value.x, y: value.y } });
  }
  if (act === 'find' && !data.found && same(at, board.mark))
    return update({ found: true }, { fares: st.fares + 1 });
  if (!here) return st;
  if (here.i === 0) {
    if (act === 'choose' && !data.choice && [1, 2].includes(value))
      return update({ choice: value, firstDay: data.done ? st.turn : null });
    if (act === 'finish' && due && data.choice) {
      return update(
        { project: 1 },
        {
          supplies: 6,
          fares: st.fares + (data.choice === 1 ? 2 : 0),
          samples: st.samples + (data.choice === 2 ? 2 : 0),
        }
      );
    }
  }
  if (here.i > 3) {
    const flag = bit(here.i - 4);
    if (act === 'inspect' && !(data.yards & flag)) return update({ yards: data.yards | flag });
    return st;
  }
  const resident = staff[here.i - 1];
  if (!resident) return st;
  if (act === 'meet' && !(data.met & bit(resident.who)))
    return update({ met: data.met | bit(resident.who) });
  if (act === 'lend' && resident.letter && !resident.service && [1, 2].includes(value?.kind)) {
    const reply = orderFor(resident.letter.world.id).options[0].id;
    if (value.id !== reply) return st;
    return update(
      { service: data.service | (value.kind << (resident.who * 2)) },
      value.kind === 1 ? { fares: st.fares + 1 } : { samples: st.samples + 1 }
    );
  }
  if (act === 'deliver' && local(value) !== null && resident.parcel?.n === value) {
    const n = value;
    const bonus = data.project && resident.deliveries.length % 3 === 2;
    const firstDay = data.choice ? (data.firstDay ?? st.turn) : null;
    return update(
      {
        done: data.done | bit(n),
        pending: data.pending & ~bit(n),
        last: n,
        firstDay,
        met: data.met | bit(resident.who),
      },
      {
        fares: st.fares + 1 + Number(bonus && data.choice === 1),
        samples:
          st.samples +
          Number(bonus && data.choice === 2) +
          Number(previous.step === 4 && !data.done),
        supplies: Math.min(6, st.supplies + 1),
      }
    );
  }
  return st;
}
