import { stagesFor } from './fairRuns.js';
import { coordinate } from './teamwork.js';
import { clerk, seal } from './inspections.js';
import { court, approach } from './headworks.js';
import { start, facing, stride } from './works.js';
import { equal, transform } from './mechanisms.js';
import { staff, onDuty, jobs, has, tankSize, dodgeCost } from './shifts.js';
import {
  phaseSpec,
  law,
  shape,
  physical,
  limit,
  cooldown,
  location,
  here,
  locked,
  modifier,
  cost,
  wave,
  nextBeat,
  hasTime,
  timedLimit,
  solution,
  overdrive,
} from './fieldRules.js';

export const inputCodes = {
  up: 'U',
  right: 'R',
  down: 'D',
  left: 'L',
  tap: 'T',
  press: 'P',
  rest: '_',
  guard: 'G',
  dash: 'J',
  crew0: '0',
  crew1: '1',
  crew2: '2',
  crew3: '3',
  lead: 'A',
  hint: '?',
  relay: 'B',
  inspect: 'I',
  ticket0: 'a',
  ticket1: 'b',
  ticket2: 'c',
};
export const inputNames = Object.fromEntries(Object.entries(inputCodes).map(([k, v]) => [v, k]));
const full = (c, i) => c.size === 40 || c.kit.includes([11, 6, 4, 9][i]);
export const loadAt = (c, rebuilt, i) =>
  full(c, i)
    ? 100
    : Math.min(
        100,
        30 + (rebuilt.bonus?.charge ?? 0) + 15 * rebuilt.tools + 15 * Number(!!rebuilt.certified)
      );
function reset(r, phase) {
  const stage = phaseSpec(r.config, phase);
  Object.assign(r, stage, {
    phase,
    turn: 0,
    prev: start,
    pos: start,
    dir: 'up',
    guard: 0,
    stun: 0,
    dodge: 0,
    suppress: 0,
    pulse: 1,
    wave: 0,
    echo: false,
    shape: '',
    call: null,
    chain: 0,
    links: 0,
    loose: null,
    parts: 0,
    partner: null,
    partnerTurn: 0,
    paired: false,
    freeMoves: 0,
    lit: false,
    heat: 0,
    braked: false,
    shifted: false,
    cool: 0,
    stamina: tankSize(r),
    safety: Math.min(limit(r), r.safety + 2),
    note: 'Follow the gold plate. Read the target before changing the controls.',
  });
  r.pulse = nextBeat(r);
  return r;
}
export function startJob(config, rebuilt = { tools: 0, water: 0 }) {
  return reset(
    {
      config,
      rebuilt,
      done: '',
      record: '',
      beats: 0,
      safety: 99,
      parries: 0,
      spills: 0,
      inefficient: 0,
      top: 0,
      commands: 0,
      teamwork: [],
      rail: false,
      monitor: '',
      tried: 0,
      uses: 0,
      focus: -1,
      calls: 0,
      hints: 0,
      warps: 0,
      floods: 0,
      jobs: [0, 1, 2, 3].map((i) => loadAt(config, rebuilt, i)),
      output: [0, 0, 0, 0],
      labour: Array(config.size - 1).fill(0),
      splits: [],
      rewinds: 0,
    },
    0
  );
}
function work(r) {
  const people = staff(r.config);
  const charge = 154 / r.config.size;
  for (let i = 0; i < people.length; i++) {
    const worker = people[i];
    if (!onDuty(worker, r.turn)) continue;
    const role = worker.job;
    r.jobs[role] = Math.min(
      100,
      r.jobs[role] +
        charge *
          (r.focus < 0 ? 1 : r.focus === worker.shift ? 2 : 0.75) *
          (r.rebuilt.veterans?.includes(i) ? 1.25 : 1)
    );
    r.output[role]++;
    r.labour[i]++;
  }
}
function lift(r) {
  r.pos = location(r).pos;
  r.prev = r.pos;
  r.dodge = 2;
  r.warps++;
  r.braked = false;
}
function call(r, i) {
  r.calls++;
  r.jobs[i] = 0;
  r.call = i;
  r.shape = 'call';
  r.note = jobs[i].hint;
  if (i === 0) {
    r.stun = 5;
    r.suppress = 2;
  }
  if (i === 1) {
    r.safety = Math.min(limit(r), r.safety + 2);
    r.stamina = tankSize(r);
  }
  if (i === 2) lift(r);
  if (i === 3) r.guard = Math.max(r.guard, 12);
  if (r.config.size === 20) r.jobs[(i + 1) % 4] = Math.min(100, r.jobs[(i + 1) % 4] + 30);
  if (r.config.size === 40) r.guard = Math.max(r.guard, 3);
  coordinate(r, i, limit(r));
}
function restore(r) {
  r.splits = [...r.splits, r.turn];

  if (r.phase < stagesFor(r.config) - 1) {
    reset(r, r.phase + 1);
    r.note = 'Reading accepted. Cross the new bridge layout.';
  } else {
    r.done = 'Restored';
    r.note =
      stagesFor(r.config) < 3
        ? 'The fair line is open.'
        : 'All three readings are steady. The water is running.';
  }
}
function adjust(r, a, free) {
  const p = here(r),
    rule = law(r);
  if (p.clerk) {
    r.monitor = 'reading';
    r.note = 'The clerk has three tickets. Match the word to collect yours.';
    return false;
  }
  if (p.task) {
    if (rule === 1 || rule === 7) r.parts = rule === 7 ? 2 : 1;
    else if (rule === 10) r.lit = true;
    else r.parts |= p.port === (r.port + 1) % 4 ? 1 : 2;
    r.note = rule === 10 ? 'Lantern lit. Watch the water.' : 'Collected. Follow the next plate.';
    r.shape = 'take';
    return false;
  }
  if (!free) {
    r.stamina -= cost(r, a);
    if (r.freeMoves) r.freeMoves--;
  }
  const previous = r.dial,
    better = solution(r).length;
  r.dial = transform(shape(r), previous, physical(r, a));
  const improved = solution(r).length < better;
  if (!improved) r.inefficient++;
  r.chain = improved ? r.chain + 1 : 0;
  r.top = Math.max(r.chain, r.top);
  r.links++;
  r.commands++;
  if (rule === 8) r.loose = previous;
  if (rule === 2) r.heat += a === 'press' ? 2 : 1;
  if (rule === 5 && a === 'tap') r.stamina = Math.min(tankSize(r), r.stamina + 1);
  if (rule === 7) r.parts--;
  if (rule === 13 || (rule === 3 && a === 'press')) r.braked = false;
  r.shape = a;
  r.note = improved
    ? 'Closer to the target.'
    : 'The panel moved. Look for another route to the target.';
  if (improved && r.config.leader === 0 && equal(r.dial, r.target))
    r.stamina = Math.min(tankSize(r), r.stamina + 3);
  if (r.chain > 0 && r.chain % 3 === 0) {
    r.stun = Math.max(r.stun, 5);
    r.note = 'Three clean moves. The machine pauses for four beats.';
    if (has(r, 8)) {
      const i = r.jobs.indexOf(Math.min(...r.jobs));
      r.jobs[i] = Math.min(100, r.jobs[i] + 50);
    }
  }
  if (equal(r.dial, r.target)) {
    if (r.monitor === 'sample') {
      r.monitor = 'signed';
      r.target = r.final;
      r.note = 'Inspection recorded. Match the final reading to earn your seal.';
      if (rule === 15 && r.links % 2 === 0) r.port = (r.port + 2) % 4;
      return false;
    }
    if (rule !== 14) return true;
    r.note = 'Target matched. Guard here to seal it.';
  } else if (rule === 15 && r.links % 2 === 0) {
    r.port = (r.port + 2) % 4;
    r.note = 'The rail carriage crossed to the opposite plate.';
  }
  return false;
}
function incident(r, w, a) {
  if (w.remaining !== 1) return;
  r.wave++;
  r.echo = law(r) === 9 && !w.echo;
  if (!r.echo) r.pulse = r.turn + nextBeat(r);
  if (r.suppress) {
    r.suppress--;
    return;
  }
  if (r.stun) return;
  r.floods++;
  if (law(r) === 6 && !r.shifted) {
    r.shifted = true;
    if (!r.guard) {
      r.port = (r.port + 1) % 4;
      r.note = 'The key moved clockwise to the next plate.';
    }
  }
  if (!w.cells.has(r.pos)) return;
  if (a === 'guard' && r.guard) {
    r.stun = 5;
    r.parries++;
    r.shape = 'parry';
    r.stamina = Math.min(tankSize(r), r.stamina + 3);
    if (has(r, 10)) r.safety = Math.min(limit(r), r.safety + 1);
    r.note = 'Perfect guard. The wheel stalls and stamina returns.';
  } else if (!r.guard && !r.dodge) {
    r.spills++;
    r.chain = 0;
    r.shape = 'splash';
    r.safety = Math.max(0, r.safety - (modifier(r) === 3 ? 2 : 1));
    if (law(r) === 14 && equal(r.dial, r.target)) r.dial = transform(shape(r), r.dial, 'press');
    r.note = 'A surge reached you. Guard before the next one or step clear.';
  }
}
export function blocked(r, a) {
  if (!r || r.done || !Object.hasOwn(inputCodes, a)) return 'That action is unavailable.';
  if (a === 'inspect' && (r.phase !== 2 || r.monitor || r.links || r.parts))
    return 'Choose an inspection before the first adjustment or collection in phase three.';
  if (a.startsWith('ticket'))
    return clerk(r) && !(r.tried & (1 << Number(a.at(-1)))) ? '' : 'That ticket is closed.';
  if (clerk(r) && a !== 'hint') return 'Read the three tickets first.';
  if (a === 'guard' && !r.stamina) return 'Rest to guard again.';
  if (a === 'dash' && r.stamina < dodgeCost(r)) return 'Rest to dodge again.';
  if (a === 'tap' || a === 'press') return locked(r, a);
  if (a === 'lead') {
    if (r.cool) return 'Your role is recovering.';
    if (r.config.leader === 0) {
      const move = solution(r)[0],
        spot = here(r);
      if (!spot || spot.task || !move || (spot.handle && spot.handle !== move))
        return 'Stand at the gold controls first.';
      return locked({ ...r, stamina: tankSize(r) }, move);
    }
  }
  if (a.startsWith('crew') && r.jobs[Number(a.at(-1))] < 100) return 'That shift is still at work.';
  return '';
}
export function beat(before, a) {
  if (blocked(before, a)) return before;
  if (a === 'hint')
    return before.hints ? before : { ...before, hints: 1, record: before.record + '?' };
  if (a === 'inspect')
    return {
      ...before,
      monitor: 'fetch',
      final: before.target,
      record: before.record + inputCodes[a],
      note: 'Follow the gold plate to the clerk and Tap for a ticket.',
    };
  if (a.startsWith('ticket')) {
    const i = Number(a.at(-1)),
      card = seal(before);
    const r = { ...before, record: before.record + inputCodes[a] };
    if (i !== card.index) {
      r.tried |= 1 << i;
      r.note = 'A different ticket. Try the next one.';
    } else {
      const matched = equal(before.dial, card.target);
      r.monitor = matched ? 'signed' : 'sample';
      r.target = matched ? before.final : card.target;
      r.note = matched
        ? 'Inspection recorded. Finish the main reading.'
        : 'Ticket accepted. Match the inspection reading first.';
    }
    return r;
  }
  const r = {
    ...before,
    record: before.record + inputCodes[a],
    prev: before.pos,
    beats: before.beats + 1,
    shape: '',
    call: null,
    jobs: [...before.jobs],
    output: [...before.output],
    labour: [...before.labour],
    turn: before.turn + 1,
  };
  const rule = law(r),
    danger = wave(before);
  const move = (d) => {
    r.dir = d;
    const dest = r.pos + stride[d];
    if (!court(r.config, r.phase).open.has(dest)) return false;
    r.pos = dest;
    r.braked = false;
    return true;
  };
  let finish = false;
  if (a !== 'rest') r.loose = null;
  if (Object.hasOwn(stride, a)) {
    if (!move(a)) {
      r.shape = 'bump';
      r.note = 'This way is blocked.';
    } else r.note = r.pos === location(r).pos ? 'Plate reached.' : 'Follow the gold plate.';
  } else if (a === 'dash') {
    r.dodge = 2;
    r.stamina -= dodgeCost(r);
    r.shape = 'dodge';
    if (rule === 1 && r.parts) {
      r.parts = 0;
      r.note = 'A dodge dropped the seal. Pick it up again.';
    }
    const n = 2 + Number(has(r, 0)) + Number(modifier(r) === 4);
    for (let i = 0; i < n; i++) if (!move(r.dir) || here(r)) break;
  } else if (a === 'guard') {
    r.stamina--;
    r.guard = Math.max(r.guard, 2 + Number(has(r, 5)));
    r.shape = 'guard';
    r.note = 'Guard raised.';
    if ((rule === 3 || rule === 13) && here(r)) {
      r.braked = true;
      r.note = 'Brake held. Use the controls.';
    }
    if (rule === 14 && equal(r.dial, r.target) && here(r)) finish = true;
  } else if (a === 'rest') {
    r.stamina = Math.min(tankSize(r), r.stamina + 3);
    r.heat = 0;
    r.note = 'Stamina restored.';
    if (r.loose) {
      r.dial = r.loose;
      r.loose = null;
      r.chain = 0;
      r.rewinds++;
      r.note = 'The loose pawl slipped back one move.';
    }
  } else if (a === 'relay') {
    r.focus = ((r.focus + 2) % 5) - 1;
    r.note =
      r.focus < 0
        ? 'All shifts are working evenly.'
        : 'Shift ' +
          (r.focus + 1) +
          ' is working at double pace. Other shifts work at three quarters.';
  } else if (a.startsWith('crew')) call(r, Number(a.at(-1)));
  else if (a === 'lead') {
    r.uses++;
    r.cool = cooldown(r) + 1;
    if (r.config.leader === 0) finish = adjust(r, solution(r)[0], true);
    if (r.config.leader === 1) {
      r.stun = 5;
      r.suppress = Math.max(1, r.suppress);
      r.note = 'The next surge will pass under the bridge.';
    }
    if (r.config.leader === 2) {
      lift(r);
      r.note = 'The lift delivered you to the gold plate.';
    }
    if (r.config.leader === 3) {
      r.stamina = tankSize(r);
      r.safety = Math.min(limit(r), r.safety + 3);
      r.note = 'Relief shift arrived.';
    }
  } else finish = adjust(r, a, false);
  work(r);
  if (finish) {
    restore(r);
    return r;
  }
  if (r.turn % (modifier(r) === 2 ? 5 : 3) === 0) r.stamina = Math.min(tankSize(r), r.stamina + 1);
  incident(r, danger, a);
  for (const k of ['guard', 'dodge', 'stun', 'cool']) r[k] = Math.max(0, r[k] - 1);
  if (!overdrive(before) && overdrive(r)) r.pulse = Math.min(r.pulse, r.turn + nextBeat(r));
  if (!r.safety || (hasTime(r) && r.turn >= timedLimit(r))) {
    r.done = 'Try again';
    r.note = !r.safety
      ? 'The deck is under water. The crew will clear it.'
      : 'High tide closed the deck. Try calm turns or use the crew lift.';
  }
  return r;
}
export const walkStep = (r, to = location(r).pos) => {
  const path = approach(r.config, r.phase, r.pos, to);
  return path?.length ? facing(path[0] - r.pos) : null;
};
export function traceJob(config, rebuilt, record) {
  let r = startJob(config, rebuilt);
  for (const symbol of record) {
    const next = beat(r, inputNames[symbol]);
    if (next === r) return null;
    r = next;
  }
  return r;
}
