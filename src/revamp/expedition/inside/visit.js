import { siteFor, worlds, weatherAt, surveyed, countMarks, mix } from '../routes.js';
import { country, pathTo, same } from '../country.js';
import { chapter, field, startPoint, progress } from '../fieldProgress.js';
import { portRecord } from '../ports/ledger.js';
import { mapCopies } from './benefits.js';
import { carrying } from '../editions/book.js';
import { folio } from './atlas.js';
import { job } from '../habitats.js';
import { gap, room, home, sides, point, wagonPlan } from './rooms.js';
import {
  margin,
  correct,
  rotate,
  perm,
  instrument,
  cargo,
  normaliseCart,
  pushOn,
} from './puzzles.js';

const valid = (value, count) => Number.isInteger(value) && value >= 0 && value < count;
const num = (value, count) => (valid(value, count) ? value : 0);
const day = (value, st) => (valid(value, st.turn + 1) ? value : st.turn);
const object = (value) =>
  typeof value === 'object' && value && !Array.isArray(value) ? value : {};
const stamp = (state) =>
  Number(!!state.sent) + Number(state.moved) + Number(state.aligned) + Number(state.released);
export const halls = (st) => object(st.interiors);
export function ticket(st) {
  const pos = st.below;
  return pos?.site === st.site && valid(pos.room, 6) && valid(pos.entry, 5) ? pos : null;
}
export function context(st) {
  const site = siteFor(st.site),
    world = worlds[site.world];
  const port = portRecord(st, world.c),
    story = chapter(st),
    survey = countMarks(surveyed(st, site));
  const reported = progress(st),
    restored = !!job(st).mask;
  const letter = !!(port.done & (1 << (world.id % 25)));
  const copies = mapCopies(st, world);
  const grant = !!(
    copies.permit ||
    port.project ||
    reported >= 2 ||
    survey >= 3 ||
    story.step === 4 ||
    letter
  );
  const record = object(halls(st)[site.id]);
  const old = object(record.opening);
  // A weather reading and a cargo slip must not change under the player's
  // feet when a stop on the surface advances the date.
  const snapshot = {
    day: day(old.day, st),
    port: valid(old.port, 3) ? old.port : port.choice,
    story: valid(old.story, 3) ? old.story : story.step ? story.choice + 1 : 0,
    care: typeof old.care === 'boolean' ? old.care : restored || carrying(st, 'dial'),
  };
  const weather = weatherAt(world, site, snapshot.day);
  const dials = instrument(site, weather, snapshot.port, snapshot.care);
  const shipment = cargo(site, snapshot.port, snapshot.story);
  const wagon = normaliseCart(site, record.wagon),
    moved = wagon === wagonPlan(site).goal;
  const angles =
    Array.isArray(record.angles) &&
    record.angles.length === 3 &&
    record.angles.every((k) => valid(k, 4))
      ? record.angles
      : dials.start;
  const sent = record.sent === shipment.request + 1 ? record.sent : 0;
  const permit = !!(record.permit || grant);
  const flow = num(record.flow, 4),
    released = flow === 3;
  const order = perm(mix(site.seed + snapshot.port * 131 + snapshot.story * 119 + snapshot.day));
  const bonuses = {
    label: 1 + Number(carrying(st, 'label')),
    cart: 1 + Number(carrying(st, 'cart')),
    water: 1 + Number(restored) + Number(carrying(st, 'water')),
  };
  const state = {
    site,
    world,
    bonuses,
    copies,
    weather,
    snapshot,
    port,
    story,
    survey,
    reported,
    restored,
    letter,
    grant,
    permit,
    ...dials,
    angles,
    aligned: correct({ ...dials, angles }),
    shipment,
    packed: shipment.packed,
    parcels: shipment.packed.map((item) => item.hue),
    sent,
    wagon,
    moved,
    flow,
    released,
    first: dials.damp
      ? 'east'
      : dials.dust
        ? 'west'
        : (site.seed + snapshot.port) % 2
          ? 'west'
          : 'east',
    sealOrder: order,
    tags: num(record.tags, 32),
    read: num(record.read, 64),
    plate: record.plate,
    sequence: num(record.sequence, 4),
  };
  state.marks = stamp(state);
  state.need = permit ? 2 : 3;
  state.ready = state.marks >= state.need;
  state.open = state.ready && state.sequence === 3;
  state.choice = state.open ? num(record.choice, 3) : 0;
  state.hidden = !!state.choice && countMarks(state.tags) >= 3;
  state.pinned = state.hidden ? num(record.pinned, 3) : 0;
  state.day = day(record.day, st);
  state.due = !!state.choice && !record.returned && st.turn > state.day;
  state.returned = !!record.returned;
  state.folio = state.hidden ? folio(state) : null;
  state.completed = world.sites.filter((s) => [1, 2].includes(halls(st)[s.id]?.pinned)).length;
  return state;
}
export function explore(st) {
  const pos = ticket(st);
  if (!pos) return null;
  const data = context(st);
  const n = pos.room === 5 && !data.hidden ? 4 : pos.room;
  const board = room(data.site, n, data);
  const at = board.clear(pos.x, pos.y)
    ? { x: pos.x, y: pos.y }
    : board.clear(10, 10)
      ? home()
      : { x: 10, y: 11 };
  return { pos, board, at, data };
}
const place = (site, entry, n, at) => ({ site, entry, room: n, x: at.x, y: at.y });
export function insideMove(st, action) {
  const { act, id, value } = action;
  if (action.site !== st.site) return st;
  const here = ticket(st);
  if (act === 'enter') {
    if (here || !valid(id, 5)) return st;
    const region = country(siteFor(st.site)),
      foot = startPoint(region, st);
    if (
      !same(
        region.pins.find((p) => p.id === id),
        foot
      )
    )
      return st;
    return { ...st, below: place(st.site, id, id, home()) };
  }
  if (!here) return st;
  const { at, data: q, board: b } = explore(st);
  const n = b.n;
  const placeAt = (r, p) => place(st.site, here.entry, r, p);
  const step = (r, p) => ({ ...st, below: placeAt(r, p) });
  if (act === 'leave') return { ...st, below: null };
  if (action.room !== n) return st;
  if (act === 'walk') {
    if (!valid(value, 22 * 13)) return st;
    const dest = point(value);
    if (same(at, dest) || !b.clear(dest.x, dest.y) || !pathTo(b, at, dest)) return st;
    return step(n, dest);
  }
  const object = b.get(id);
  if (!object?.id || gap(at, object) > object.range) return st;
  const update = (patch, extra = {}) => ({
    ...st,
    ...extra,
    interiors: {
      ...halls(st),
      [st.site]: { ...halls(st)[st.site], opening: q.snapshot, ...patch },
    },
  });
  const healthy = (add) => ({
    ...st.health,
    [q.world.id]: Math.min(5, (st.health[q.world.id] ?? 3) + add),
  });
  const spare = (add) => ({ ...field(st), spares: field(st).spares + add });
  if (act === 'door') {
    if (id === 'exit') {
      const exit = country(q.site).pins[Math.min(n, 4)];
      return {
        ...st,
        below: null,
        field: { ...field(st), location: { site: st.site, x: exit.x, y: exit.y } },
      };
    }
    if (id === 'left') return step(n - 1, sides[1]);
    if (id === 'right') return step(n + 1, sides[0]);
    if (id === 'passage' && q.hidden) return step(5, sides[0]);
  }
  if (act === 'read' && ['work', 'note', 'counter', 'scope', 'vault'].includes(id)) {
    if (q.read & (1 << n)) return st;
    if (n !== 0 && value !== margin(q, n).answer) return st;
    const read = q.read | (1 << n);
    const complete = (read & 31) === 31 && (q.read & 31) !== 31;
    return update(
      { read },
      {
        ...(complete ? { samples: st.samples + 1 } : {}),
        ...(read === 63 ? { field: spare(1) } : {}),
      }
    );
  }
  if (act === 'tag' && id === 'mark' && !(q.tags & (1 << n)))
    return update({ tags: q.tags | (1 << n) });
  if (n === 0) {
    if (act === 'supply' && id === 'counter' && !q.permit) {
      if (value === 1 && st.samples >= 1)
        return update({ permit: true }, { samples: st.samples - 1 });
      if (value === 2 && field(st).spares >= 1)
        return update({ permit: true }, { field: spare(-1) });
    }
    if (act === 'match' && q.read & 1 && !q.sent && id === 'parcel' + q.shipment.request) {
      return update({ sent: q.shipment.request + 1 }, { fares: st.fares + q.bonuses.label });
    }
  }
  if (n === 1 && id === 'wagon' && !q.moved) {
    if (act === 'push') {
      const dest = pushOn(b, at, q.wagon);
      if (dest == null) return st;
      const landed = dest === wagonPlan(q.site).goal;
      return update(
        { wagon: dest },
        { below: placeAt(1, point(q.wagon)), ...(landed ? { field: spare(q.bonuses.cart) } : {}) }
      );
    }
    if (act === 'reset')
      return update({ wagon: wagonPlan(q.site).start }, { below: placeAt(1, home()) });
  }
  if (n === 2 && act === 'rotate' && !q.aligned && object.kind === 'wheel') {
    const angles = rotate(q.angles, object.index, q.handed);
    return update({ angles }, correct({ ...q, angles }) ? { supplies: 6 } : {});
  }
  if (n === 3) {
    const second = q.first === 'west' ? 'east' : 'west';
    if (act === 'switch' && ((!q.flow && id === q.first) || (q.flow === 1 && id === second)))
      return update({ flow: q.flow + 1 });
    if (act === 'release' && q.flow === 2 && id === 'release') {
      return update({ flow: 3 }, { health: healthy(q.bonuses.water), supplies: 6 });
    }
  }
  if (n === 4) {
    if (act === 'seal' && object.kind === 'seal' && q.ready && !q.open) {
      const sequence =
        object.index === q.sealOrder[q.sequence]
          ? q.sequence + 1
          : object.index === q.sealOrder[0]
            ? 1
            : 0;
      return update({ sequence, permit: q.permit });
    }
    if (id === 'case' && act === 'share' && q.open && !q.choice && (value === 1 || value === 2)) {
      return update(
        { choice: value, day: st.turn, permit: q.permit },
        value === 1 ? { fares: st.fares + 2 } : { health: healthy(2), samples: st.samples + 1 }
      );
    }
  }
  if (n === 5 && id === 'map' && !q.pinned && !q.folio.solved) {
    if (act === 'turn' && valid(value, 9))
      return update({ plate: q.folio.remaining ^ q.folio.links[value] });
    if (act === 'unfold' && q.folio.remaining !== q.folio.start)
      return update({ plate: q.folio.start });
  }
  if (
    n === 5 &&
    id === 'map' &&
    act === 'pin' &&
    q.folio.solved &&
    !q.pinned &&
    (value === 1 || value === 2)
  ) {
    // A finished plate is useful on its own. Finishing every family site
    // in a world adds one more fitting without a second manual claim.
    const whole = q.completed + 1 === q.world.sites.length;
    return update(
      { pinned: value },
      { field: spare((whole ? 1 : 0) + Number(value === 1)), fares: st.fares + Number(value === 2) }
    );
  }
  if (act === 'return' && id === 'case' && q.due && (n === 4 || n === 5)) {
    return update(
      { returned: true },
      q.choice === 1 ? { field: spare(1) } : { samples: st.samples + 1, supplies: 6 }
    );
  }
  return st;
}
