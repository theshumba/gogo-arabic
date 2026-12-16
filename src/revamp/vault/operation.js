import {
  halls,
  governors,
  wheels,
  routes,
  modifiers,
  start,
  stride,
  goal,
  signals,
  currentRoom,
  angleFor,
  stationAt,
  stations,
  xy,
  activeStage,
} from './works.js';
import {
  sizes,
  leaders,
  jobs,
  outfit,
  work,
  safeLimit,
  tankSize,
  dodgeCost,
  deadline,
  has,
} from './shifts.js';

export const configFor = (legacy = {}) => ({
  course: legacy.course ?? 0,
  machine: legacy.machine ?? 0,
  calm: legacy.calm ?? true,
  variant: 0,
  leader: 0,
  size: 10,
  duty: [0, 1, 2, 3],
  kit: [],
});
export const office = (legacy = {}) => ({
  config: configFor(legacy),
  active: null,
  best: {},
  fixes: 0,
  bolts: 0,
  owned: [],
  stamp: [],
  history: [],
});
export const validConfig = (c) =>
  !!c &&
  Number.isInteger(c.course) &&
  routes[c.course] &&
  Number.isInteger(c.machine) &&
  governors[c.machine] &&
  typeof c.calm === 'boolean' &&
  Number.isInteger(c.variant) &&
  c.variant >= 0 &&
  c.variant < 8 &&
  sizes.includes(c.size) &&
  Number.isInteger(c.leader) &&
  leaders[c.leader] &&
  Array.isArray(c.duty) &&
  c.duty.length === 4 &&
  c.duty.every((i) => Number.isInteger(i) && jobs[i]) &&
  Array.isArray(c.kit) &&
  c.kit.length <= 2 &&
  new Set(c.kit).size === c.kit.length &&
  c.kit.every((i) => Number.isInteger(i) && outfit[i]);
const nat = (n) => Number.isSafeInteger(n) && n >= 0;
function validKey(key) {
  if (typeof key !== 'string') return false;
  const parts = key.split('/').map(Number),
    [course, machine, size, variant, calm] = parts;
  return (
    parts.length === 5 &&
    parts.every(nat) &&
    !!routes[course] &&
    !!governors[machine] &&
    sizes.includes(size) &&
    variant < 8 &&
    calm <= 1
  );
}
function validRun(r, owned) {
  if (
    !validConfig(r.config) ||
    r.config.kit.some((i) => !owned.includes(i)) ||
    !nat(r.hall) ||
    !halls[r.hall] ||
    !nat(r.step) ||
    r.step > (r.hall === 2 ? 2 : 1) ||
    !currentRoom(r).open.has(r.pos) ||
    !currentRoom(r).open.has(r.prev) ||
    !Object.hasOwn(stride, r.dir) ||
    !['', 'Try again', 'Restored'].includes(r.done) ||
    typeof r.prompt !== 'string'
  )
    return false;
  for (const list of [r.jobs, r.output])
    if (!Array.isArray(list) || list.length !== 4 || !list.every(Number.isFinite)) return false;
  if (
    ![
      r.turn,
      r.beats,
      r.safety,
      r.stamina,
      r.guard,
      r.dodge,
      r.suppress,
      r.stun,
      r.chain,
      r.progress,
      r.spills,
      r.parries,
      r.calls,
      r.angle,
      r.perfect,
    ].every(nat)
  )
    return false;
  if (r.done === 'Restored' && (!nat(r.bonus?.id) || !outfit[r.bonus.id] || !nat(r.bonus.bolts)))
    return false;
  return r.angle < 4 && r.progress <= (r.hall ? signals(r).length - 1 : 0);
}
export function loadOffice(legacy = {}) {
  const s = legacy.ops;
  if (
    !validConfig(s?.config) ||
    !s.best ||
    typeof s.best !== 'object' ||
    !nat(s.fixes) ||
    !nat(s.bolts) ||
    !Array.isArray(s.owned) ||
    !s.owned.every((i) => nat(i) && outfit[i]) ||
    s.config.kit.some((i) => !s.owned.includes(i)) ||
    !Array.isArray(s.history) ||
    !Array.isArray(s.stamp)
  )
    return office(legacy);
  const r = s.active;
  const best = Object.fromEntries(
    Object.entries(s.best).filter(([key, n]) => validKey(key) && nat(n))
  );
  const history = s.history
    .filter(
      (row) => validKey(row?.key) && [row.beats, row.calls, row.parries, row.spills].every(nat)
    )
    .slice(0, 20);
  return { ...s, best, history, active: r && validRun(r, s.owned) ? r : null };
}
export const mod = (r) => routes[r.config.course].mod;
export const keyFor = (r) =>
  [r.config.course, r.config.machine, r.config.size, r.config.variant, Number(r.config.calm)].join(
    '/'
  );
export function equip(s, i) {
  if (s.active || !s.owned.includes(i) || !outfit[i]) return s;
  const list = s.config.kit;
  return {
    ...s,
    config: {
      ...s.config,
      kit: list.includes(i) ? list.filter((k) => k !== i) : [...list, i].slice(-2),
    },
  };
}
export function buy(s, i) {
  if (s.active || s.owned.includes(i) || !outfit[i] || s.bolts < 6) return s;
  return { ...s, owned: [...s.owned, i], bolts: s.bolts - 6 };
}
function stage(base, hall) {
  const r = {
    ...base,
    hall,
    pos: start,
    prev: start,
    dir: 'up',
    turn: 0,
    step: 0,
    angle: 0,
    progress: 0,
    chain: 0,
    shape: '',
    guard: 0,
    dodge: 0,
    suppress: 0,
    stun: 0,
    prompt: halls[hall][1],
  };
  r.angle = (angleFor(r) + 1 + (currentRoom(r).seed % 3)) % 4;
  r.stamina = tankSize(r);
  r.safety = Math.min(safeLimit(r), r.safety + 1);
  return r;
}
export function launch(s) {
  const c = s.config;
  if (s.active || !validConfig(c) || c.kit.some((id) => !s.owned.includes(id))) return s;
  const base = {
    config: c,
    beats: 0,
    safety: 99,
    output: [0, 0, 0, 0],
    jobs: [11, 6, 4, 9].map((i) => (c.kit.includes(i) ? 100 : 35)),
    calls: 0,
    parries: 0,
    perfect: 0,
    spills: 0,
    done: '',
    bonus: null,
  };
  return { ...s, active: stage(base, 0) };
}
export function surge(r) {
  const motor = governors[r.config.machine],
    spec = wheels[motor.shape];
  const interval = spec.period - activeStage(r) - Number(mod(r) === 1) * 2;
  const remaining = interval - (r.turn % interval);
  const phase = Math.floor(r.turn / interval) + motor.id + r.hall;
  const footprint = new Set();
  for (const p of currentRoom(r).open) {
    const [x, y] = xy(p);
    if (spec.pattern(x, y, phase)) footprint.add(p);
  }
  const show =
    remaining <=
    4 + 2 * Number(r.config.leader === 1) + 2 * Number(has(r, 3)) - Number(mod(r) === 6);
  return {
    footprint,
    remaining,
    interval,
    show,
    threat: footprint.has(r.pos),
    blocked: r.stun > 0 || r.suppress > 0,
  };
}
export const atGoal = (r) => r.pos === goal(r);
export const controls = { tap: 'Tap', press: 'Press', guard: 'Guard', rest: 'Rest', dash: 'Dodge' };
export function suggestion(r, warning = surge(r)) {
  if (r.done) return r.done;
  if (!warning.blocked && !r.guard && !r.dodge && warning.threat) {
    if (warning.remaining === 1)
      return r.stamina ? 'Guard now to turn the surge back.' : 'Step off the red water now.';
    if (warning.remaining === 2 && r.stamina <= 2) return 'Rest now to save stamina for a guard.';
  }
  if (!atGoal(r))
    return (
      'Reach ' + stationAt(r).name.toLowerCase() + ' ' + (r.hall === 2 ? 'platform.' : 'station.')
    );
  if (r.hall === 0)
    return r.angle === angleFor(r)
      ? 'Press to lock the valve.'
      : 'Tap to point ' + stations[angleFor(r)].name.toLowerCase() + '.';
  const action = signals(r)[r.progress];
  if (r.stamina < (action === 'press' ? 2 : 1))
    return 'Rest for stamina, then ' + controls[action].toLowerCase() + '.';
  return controls[action] + ' · ' + (r.progress + 1) + ' of ' + signals(r).length;
}
function support(r, i) {
  if (!(i >= 0 && i < 4) || r.jobs[i] < 100) return false;
  r.jobs[i] = 0;
  r.calls++;
  r.shape = 'call';
  if (i === 0) {
    r.stun = 5;
    r.suppress = 2;
  }
  if (i === 1) {
    r.stamina = tankSize(r);
    r.safety = Math.min(safeLimit(r), r.safety + 2);
  }
  if (i === 2) {
    r.pos = goal(r);
    r.prev = r.pos;
    r.dodge = 2;
  }
  if (i === 3) r.guard = 12;
  r.prompt = jobs[i].name + ' · ' + jobs[i].hint;
  return true;
}
function finish(s, r) {
  r.done = 'Restored';
  r.prompt = 'Water returns to ' + routes[r.config.course].district + '.';
  const key = keyFor(r),
    before = s.best[key] ?? Infinity;
  const bolts = 2 + Number(mod(r) === 7) * 2 + Number(r.spills === 0) + Number(!r.config.calm);
  const id = (r.config.machine + r.config.course + mod(r) + r.config.variant) % outfit.length;
  r.bonus = { id, bolts, fresh: !s.owned.includes(id), record: r.beats < before };
  return {
    ...s,
    active: r,
    best: { ...s.best, [key]: Math.min(before, r.beats) },
    fixes: s.fixes + 1,
    stamp: [...new Set([...s.stamp, r.config.course])],
    bolts: s.bolts + bolts,
    owned: r.bonus.fresh ? [...s.owned, id] : s.owned,
    history: [
      { key, beats: r.beats, calls: r.calls, parries: r.parries, spills: r.spills },
      ...s.history,
    ].slice(0, 20),
  };
}
function unlock(s, r) {
  r.step++;
  r.chain = 0;
  r.progress = 0;
  r.stun = 4;
  r.shape = 'finish';
  r.stamina = Math.min(tankSize(r), r.stamina + (r.config.leader === 0 ? 3 : 1));
  if (has(r, 8)) {
    const idx = r.jobs.indexOf(Math.min(...r.jobs));
    r.jobs[idx] = Math.min(100, r.jobs[idx] + 50);
  }
  if (r.step === (r.hall === 2 ? 3 : 2)) {
    if (r.hall === 2) {
      r.step = 2;
      return finish(s, r);
    }
    return { ...s, active: stage(r, r.hall + 1) };
  }
  r.angle = (angleFor(r) + 2) % 4;
  r.prompt =
    r.hall === 2
      ? 'The governor staggers for four beats. Check the next chain.'
      : 'Station locked. Follow the gold marker.';
  return { ...s, active: r };
}
function signal(r, a) {
  if (!atGoal(r)) {
    r.prompt = 'Stand at the marked station before working the controls.';
    return false;
  }
  if (r.hall === 0) {
    if (a === 'tap') {
      r.angle = (r.angle + 1) % 4;
      r.prompt = 'Pointer · ' + stations[r.angle].name + '.';
      r.shape = 'turn';
      return false;
    }
    if (r.angle !== angleFor(r)) {
      r.prompt = 'The two arrows do not match yet. Tap to turn the valve.';
      return false;
    }
    return true;
  }
  const list = signals(r),
    need = list[r.progress],
    cost = a === 'press' ? 2 : 1;
  if (r.stamina < cost) {
    r.prompt = 'Rest to refill stamina.';
    return false;
  }
  if (a !== need) {
    r.progress = 0;
    r.chain = 0;
    r.prompt = 'Reset the pattern. Start with ' + controls[list[0]].toLowerCase() + '.';
    return false;
  }
  r.stamina -= cost;
  r.progress++;
  r.chain++;
  r.shape = a;
  r.prompt = controls[a] + ' connected. Keep the sequence going.';
  if (r.progress === list.length) {
    r.perfect++;
    return true;
  }
  return false;
}
export function act(s, a = 'rest') {
  const before = s.active;
  if (!before || before.done) return s;
  const r = {
    ...before,
    beats: before.beats + 1,
    turn: before.turn + 1,
    prev: before.pos,
    shape: '',
    jobs: [...before.jobs],
    output: [...before.output],
  };
  const danger = surge(before);
  const step = (dir) => {
    r.dir = dir;
    const dest = r.pos + stride[dir];
    if (currentRoom(r).open.has(dest)) {
      r.pos = dest;
      return true;
    }
    return false;
  };
  if (Object.hasOwn(stride, a)) {
    if (!step(a)) {
      r.prompt = 'The way is blocked.';
      r.shape = 'bump';
    }
  } else if (a === 'dash') {
    if (r.stamina >= dodgeCost(r)) {
      r.stamina -= dodgeCost(r);
      r.dodge = 2;
      r.shape = 'dodge';
      for (let n = 0; n < 2 + Number(mod(r) === 4) + Number(has(r, 0)); n++)
        if (!step(r.dir) || atGoal(r)) break;
    } else r.prompt = 'Rest before dodging.';
  } else if (a === 'guard') {
    if (r.stamina > 0) {
      r.guard = Math.max(r.guard, 2 + Number(has(r, 5)));
      r.stamina--;
      r.shape = 'guard';
      r.prompt = 'Guard raised.';
    } else r.prompt = 'Rest for stamina before guarding.';
  } else if (a === 'tap' || a === 'press') {
    if (signal(r, a)) {
      work(r);
      return unlock(s, r);
    }
  } else if (a === 'rest') {
    r.stamina = Math.min(tankSize(r), r.stamina + 3);
    r.shape = 'rest';
  } else if (/^crew[0-3]$/.test(a)) {
    if (!support(r, Number(a.slice(-1)))) return s;
  } else return s;
  if (r.turn % (mod(r) === 2 ? 5 : 3) === 0) r.stamina = Math.min(tankSize(r), r.stamina + 1);
  work(r);
  if (danger.remaining === 1) {
    if (r.suppress) r.suppress--;
    else if (!r.stun && danger.footprint.has(r.pos)) {
      if (a === 'guard' && r.guard) {
        r.stun = 4;
        r.parries++;
        r.shape = 'parry';
        r.stamina = Math.min(tankSize(r), r.stamina + 3);
        if (has(r, 10)) r.safety = Math.min(safeLimit(r), r.safety + 1);
        r.prompt = 'Perfect guard. The governor stalls and your stamina rises.';
      } else if (!r.guard && !r.dodge) {
        r.spills++;
        r.safety = Math.max(0, r.safety - (mod(r) === 3 ? 2 : 1));
        r.prompt = 'Water washed over the deck. The current pattern resets.';
        r.progress = r.chain = 0;
        r.shape = 'splash';
      }
    }
  }
  for (const k of ['guard', 'stun', 'dodge']) r[k] = Math.max(0, r[k] - 1);
  const out = !r.config.calm && r.turn >= deadline(r);
  if (r.safety === 0 || out) {
    r.done = 'Try again';
    r.prompt = out
      ? 'The tide came in. Try calm turns or plan a shorter route.'
      : 'The deck flooded. Time a guard on the last beat.';
  }
  return { ...s, active: r };
}
export const leaderBoard = (s, byCourse) =>
  Object.entries(s.best)
    .map(([key, beats]) => {
      const [course, machine, size, variant, calm] = key.split('/').map(Number);
      return { key, beats, course, machine, size, variant, calm: !!calm };
    })
    .filter((row) => row.course === byCourse)
    .sort((a, b) => a.beats - b.beats);
export const details = (r) =>
  [modifiers[mod(r)][0], leaders[r.config.leader].name, r.config.size + ' crew'].join(' · ');
