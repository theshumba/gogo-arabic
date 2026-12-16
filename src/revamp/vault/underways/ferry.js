import {
  adjacent,
  along,
  clear,
  course,
  currents,
  delta,
  rescueTitles,
  waterway,
} from './channels.js';
import { full, payout, relief, mod } from './watch.js';
export function launch(r) {
  const c = waterway(r.config, r.phase);
  return {
    ...r,
    between: false,
    service: false,
    guard: 0,
    ferry: {
      landed: [],
      pos: c.launch,
      previous: c.launch,
      load: null,
      open: false,
      dir: 'right',
      time: 0,
      secured: 0,
      bolts: 0,
      done: false,
      shifts: [],
      missed: 0,
    },
    note: 'Two neighbours are waiting. Row beside either of their raised landings.',
  };
}
export const manifest = (r) => rescueTitles[r.config.machine % 10];
export const flowRate = (r) => (mod(r) === 1 ? 4 : 6) - r.phase;
export const driftIn = (r) => flowRate(r) - (r.ferry.time % flowRate(r));
export const lockOrder = (r) =>
  Array.from(
    { length: r.phase + 2 },
    (_, i) => (r.config.course + r.config.machine + i + r.phase) % 4
  );
export function nextBerth(r) {
  const f = r.ferry,
    c = waterway(r.config, r.phase);
  if (f.load !== null) return c.end;
  return c.pick
    .filter((p, j) => !f.landed.includes(j))
    .sort((a, b) => course(c, f.pos, a).length - course(c, f.pos, b).length)[0];
}
export function sailPlan(r, target = nextBerth(r)) {
  const f = r.ferry,
    c = waterway(r.config, r.phase);
  if (f.done) return { action: 'leave', label: 'Return to dry land', route: [] };
  const found = course(c, f.pos, target, f.open) ?? course(c, f.pos, target) ?? [];
  const gate = found.findIndex(
    (d, i) => found.slice(0, i + 1).reduce(adjacent, f.pos) === c.sluice
  );
  const parts = found.slice(0, !f.open && gate >= 0 ? gate : found.length);
  const route = [];
  let n = f.pos;
  for (const d of parts) {
    n = adjacent(n, d);
    route.push(n);
  }
  const i = lockOrder(r)[f.shifts.length];
  if (!parts.length && !f.open && gate === 0) {
    return {
      route,
      ...(full(r, i)
        ? { action: 'crew' + i, label: 'Ring bench ' + (i + 1) }
        : { action: 'rest', label: 'Let the shift recover' }),
    };
  }
  if (parts.length && driftIn(r) === 1 && currents[c.cells[route[0]]] && !f.secured)
    return { route, action: 'guard', label: 'Drop the anchor' };
  if (parts.length) return { route, action: parts[0], label: 'Row ' + parts[0] };
  return { route, action: 'tap', label: f.load === null ? 'Take aboard' : 'Land passenger' };
}
export function row(r, a) {
  const f = { ...r.ferry, previous: r.ferry.pos };
  r.ferry = f;
  const c = waterway(r.config, r.phase),
    i = +a.at(-1),
    seq = lockOrder(r);
  const nearby = c.pick.findIndex((p, n) => !f.landed.includes(n) && along(f.pos, p));
  if (a === 'leave') {
    r.between = true;
    r.ferry = null;
    r.note = f.done
      ? 'Both neighbours are ashore. The next watch starts with full benches.'
      : 'Another launch will finish the crossing.';
    return r;
  }
  if (f.done) return r;
  if (a === 'tap') {
    if (f.load !== null && f.pos === c.end) {
      r.note = manifest(r)[f.load] + ' steps ashore.';
      f.landed = [...f.landed, f.load];
      f.load = null;
      if (f.landed.length === 2) {
        f.done = true;
        r.milestones[r.phase] = { ...r.milestones[r.phase], rescue: f.time + 1 };
      }
    } else if (nearby >= 0 && f.load === null) {
      f.load = nearby;
      r.note = manifest(r)[nearby] + ' is aboard. Take the passenger to the striped dock.';
    } else
      r.note =
        f.load === null
          ? 'Row beside a waiting neighbour.'
          : 'There is room for one. Take them to the striped dock.';
  } else if (Object.hasOwn(delta, a)) {
    const q = adjacent(f.pos, a);
    f.dir = a;
    if (clear(c, q, f.open)) {
      f.pos = q;
      r.note = '';
    } else {
      r.note =
        q === c.sluice ? 'Call the lock crew in order.' : 'The launch must stay on open water.';
      return r;
    }
  } else if (a.startsWith('crew')) {
    if (!along(f.pos, c.sluice) || f.open) {
      r.note = 'The crew will lift the lock when you row up to it.';
      return r;
    }
    if (seq[f.shifts.length] !== i) {
      r.note = 'Call bench ' + (seq[f.shifts.length] + 1) + ' first.';
      return r;
    }
    if (!full(r, i)) {
      r.note = 'Let the bench recover. Rest for a beat.';
      return r;
    }
    payout(r, i);
    f.shifts = [...f.shifts, i];
    f.open = f.shifts.length === seq.length;
    r.note = f.open
      ? 'The water gate is open.'
      : 'One crew in place. Call bench ' + (seq[f.shifts.length] + 1) + '.';
  } else if (a === 'guard') {
    f.secured = 4;
    r.note = 'Anchor line holds the launch through the next three beats.';
  } else if (a === 'rest') {
    r.teams.forEach((t) => {
      t.work = Math.min(100, t.work + 24);
    });
    r.note = 'The boat crew catch their breath.';
  } else if (a !== 'tick' || r.config.calm) return r;
  r.beats++;
  r.turn++;
  f.time++;
  relief(r);
  const d = currents[c.cells[f.pos]];
  if (d && !f.done && !f.secured && driftIn(r) === flowRate(r)) {
    const q = adjacent(f.pos, d);
    if (clear(c, q, f.open)) {
      f.pos = q;
      f.missed++;
      r.note = 'The current carries you ' + d + '. Anchor before the next pulse.';
    }
  }
  if (f.secured) f.secured--;
  return r;
}
