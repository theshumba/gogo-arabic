import { onCrossing } from './crossings.js';
import { launch, row } from './ferry.js';
import { stride, path, facing } from '../works.js';
import { deck } from './floor.js';
import { message, houses } from './calls.js';
import { plant, solve, solved, signs } from './plant.js';
import {
  block,
  prepare,
  panelIndex,
  relief,
  tide,
  law,
  mod,
  windowSize,
  roles,
  payout,
  callsAtGate,
  full,
  limit,
  until,
  needsBrake,
} from './watch.js';
const inputs = [
  'up',
  'down',
  'left',
  'right',
  'tap',
  'press',
  'crew0',
  'crew1',
  'crew2',
  'crew3',
  'rest',
  'guard',
  'undo',
  'reset',
  'relay',
  'inspect',
  'hint',
  'tick',
  'next',
  'leave',
  'retry',
  'choice0',
  'choice1',
  'choice2',
  'sail',
];
const tape = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const hand = (r) => plant(r.config.machine, r.phase, r.config.course);
export const house = (r) => houses[r.config.machine % 10];
export const control = (r, i) => hand(r).labels[panelIndex(r, i)];
export const crewNumber = (a) => (/^crew[0-3]$/.test(a) ? +a.at(-1) : -1);
export const onGate = (r) => r.pos === deck(r).exit;
function arrive(old, phase) {
  const r = {
    ...old,
    phase,
    turn: 0,
    shift: 0,
    desk: false,
    pass: false,
    parts: 3,
    gate: 0,
    window: 0,
    service: false,
    history: [],
    crossed: [],
    moves: 0,
    brake: false,
    loose: false,
    heat: 0,
    guard: 0,
    hold: 0,
    stopped: false,
    cleared: false,
    dir: 'right',
    aided: false,
    wrong: false,
    focus: 0,
    between: false,
  };
  const m = deck({ ...r, spans: 0 });
  r.spans = Math.min(m.bridges.length, Number(mod(r) === 4) + Number(r.support.post === 2));
  r.pos = m.start;
  r.prev = m.start;
  r.teams = prepare(r, phase);
  if (old.milestones[phase - 1]?.rescue)
    r.teams.forEach((t) => {
      t.work = 100;
    });
  r.dial = hand(r).initial;
  r.note = phase
    ? 'The next gate leads to ' + house(r).rooms[phase] + '.'
    : 'Step on the gold plate. Or call its bench when ready.';
  return r;
}
export function begin(config, support = { veterans: [], post: 0, certificate: false }) {
  return arrive(
    {
      config,
      support,
      done: '',
      record: '',
      labour: Array(config.size - 1).fill(0),
      milestones: [],
      beats: 0,
      spills: 0,
      defences: 0,
      restarts: 0,
      replies: 0,
      errors: 0,
      helps: 0,
      guided: false,
    },
    0
  );
}
function undo(r) {
  if (!r.history.length) {
    r.note = 'The mechanism is already at its starting point.';
    return;
  }
  r.dial = r.history.pop();
  r.moves--;
  r.loose = false;
  r.cleared = false;
  r.gate = 0;
  r.window = 0;
  r.note = 'One change undone. Crew and tide keep their time.';
}
function adjust(r, i, remote) {
  const p = hand(r);
  const reason = block(r, remote, i);
  if (reason) {
    r.note = reason;
    return;
  }
  const index = panelIndex(r, i),
    next = p.step(r.dial, index, p);
  if (next.every((n, j) => n === r.dial[j])) {
    r.note =
      [
        'That pour is blocked. Check the tank levels.',
        '',
        '',
        'The boat is against the bank or a reef.',
        'Check the hour of the next arrival.',
        'Choose a free spindle or put the coil back.',
        '',
        'The sling cannot pass the beam or the wall.',
        'The vat cannot take that change.',
        'The gap is already against that edge.',
      ][p.shape] || 'That position is held.';
    return;
  }
  r.history.push(r.dial);
  if (r.history.length > 40) r.history.shift();
  r.moves++;
  r.dial = next;
  r.brake = false;
  r.loose = true;
  r.heat = Math.min(3, r.heat + 1);
  r.parts = Math.max(0, r.parts - 1);
  if (remote) {
    if (law(r) === 5)
      r.teams.forEach((team, j) => {
        if (j !== i) team.work = Math.max(0, team.work - 25);
      });
    payout(r, i);
  } else {
    const t = r.teams[i];
    t.work = Math.min(100, t.work + 25 + (r.config.leader === 0 ? 25 : 0));
  }
  r.cleared = solved(p, r.dial);
  r.note = r.cleared
    ? 'The machine is set. Meet the crews at the east gate.'
    : p.labels[index] + ' · ' + p.readout(next);
}
function gateCall(r, i) {
  const sequence = callsAtGate(r);
  if (r.gate === sequence.length) {
    r.note = 'The gate is clear. Cross with Use.';
    return;
  }
  if (sequence[r.gate] !== i) {
    r.note = 'The crew is waiting for bench ' + (sequence[r.gate] + 1) + '.';
    return;
  }
  payout(r, i);
  if (!r.gate) r.window = windowSize(r) + 1;
  r.gate++;
  const last = r.gate === sequence.length;
  r.note = last
    ? 'All shifts holding. Use the gate.'
    : 'Holding. Call bench ' + (sequence[r.gate] + 1) + ' next.';
  if (last) r.window = 0;
}
function reach(r) {
  if (!r.cleared) {
    r.note = 'The machine still needs work. Match its target first.';
    return;
  }
  if (r.gate !== callsAtGate(r).length) {
    r.note = 'The crew must hold this gate. Call the numbered benches in order.';
    return;
  }
  r.milestones.push({
    beats: r.turn,
    aided: r.aided,
    calls: r.teams.map((t) => t.calls),
    spans: r.spans,
  });
  r.note = house(r).rooms[r.phase] + ' is running again.';
  if (r.phase === 2) r.done = 'Restored';
  else r.between = true;
}
function collect(r) {
  r.pass = true;
  r.parts = 3;
  r.service = false;
  r.desk = !r.aided;
  r.note = r.aided
    ? 'The reply is on its way. Your parts trolley is full.'
    : 'Blue dispatch · A neighbour needs a hand. Read the slip or take the pass and go.';
}
function reply(r, i) {
  const m = message(r);
  if (i !== m.answer) {
    r.note = 'Read the note again. You can uncover the English at any time.';
    r.wrong = true;
    r.errors++;
    return;
  }
  r.aided = true;
  r.desk = false;
  r.replies++;
  r.note = m.result;
  r.spans = Math.min(deck(r).bridges.length, r.spans + 1);
  for (const t of r.teams) t.work = 100;
}
function change(old, a) {
  const r = {
    ...old,
    crossed: [...old.crossed],
    prev: old.pos,
    teams: old.teams.map((t) => ({ ...t })),
    history: [...old.history],
    milestones: [...old.milestones],
    labour: [...old.labour],
  };
  if (r.ferry) return row(r, a);
  if (r.between && a === 'sail' && !r.milestones[r.phase].rescue) return launch(r);
  if (r.between) return a === 'next' ? arrive(r, r.phase + 1) : old;
  if (r.stopped)
    return a === 'retry'
      ? arrive({ ...r, restarts: r.restarts + 1, replies: r.replies - Number(r.aided) }, r.phase)
      : old;
  const i = crewNumber(a),
    m = deck(r);
  if (r.desk) {
    if (a === 'leave') {
      r.desk = false;
      r.note = 'Pass collected. The letter is still here.';
    } else if (/^choice[012]$/.test(a)) reply(r, +a.at(-1));
    else return old;
    return r;
  }
  if (a === 'hint') {
    r.guided = !r.guided;
    r.helps += Number(r.guided);
    return r;
  }
  if (a === 'press') {
    r.service = !r.service;
    r.note = r.service
      ? 'Choose a trade below for support. No plate will turn.'
      : 'Call a crew to operate its plate.';
    return r;
  }
  if (a === 'relay') {
    r.focus = (r.focus + 1) % 4;
    r.note = 'Bench ' + (r.focus + 1) + ' takes priority.';
    return r;
  }
  if (a === 'inspect' && r.pos === m.desk) {
    collect(r);
    return r;
  }
  if (a in stride) {
    const q = r.pos + stride[a];
    r.dir = a;
    r.service = false;
    if (!m.open.has(q)) {
      r.note = 'Water or stone. Follow the paving and planks.';
      return r;
    }
    r.pos = q;
    if (r.pos === m.desk)
      r.note = r.aided
        ? 'Use to replenish parts.'
        : 'Use to read a service request. The tide pauses while you read.';
    else if (r.pos === m.exit)
      r.note = r.cleared
        ? 'Call the benches in the order shown.'
        : 'Return here when the machine is ready.';
    else if (m.consoles.includes(r.pos)) r.note = 'Use · ' + control(r, m.consoles.indexOf(r.pos));
    else {
      r.note = '';
      onCrossing(r, m);
    }
  } else if (i >= 0) {
    if (!full(r, i)) {
      r.note = 'Bench ' + (i + 1) + ' is recharging. Rest or keep walking.';
      return r;
    }
    if (r.service) {
      payout(r, i);
      r.service = false;
      r.note = roles[r.config.duty[i]][1];
    } else if (r.cleared && r.pos === m.exit) gateCall(r, i);
    else if (!r.cleared) adjust(r, i, true);
    else {
      r.note = 'Join the crews at the east gate first.';
      return r;
    }
  } else if (a === 'tap' || a === 'inspect') {
    if (r.pos === m.desk) {
      collect(r);
      return r;
    }
    if (r.pos === m.exit) reach(r);
    else if (!r.cleared && m.consoles.includes(r.pos)) adjust(r, m.consoles.indexOf(r.pos), false);
    else {
      r.note = r.cleared ? 'Go to the east gate.' : 'Find a numbered plate, or call a ready bench.';
      return r;
    }
  } else if (a === 'guard') {
    r.brake = true;
    r.loose = false;
    r.guard = 4 + Number(r.config.kit.includes(5));
    r.note = 'Brake set. Protected for this beat and two more.';
  } else if (a === 'rest') {
    r.heat = 0;
    r.teams.forEach((t) => {
      t.work = Math.min(100, t.work + 18);
    });
    r.note = 'Bearings cool. All shifts recover.';
  } else if (a === 'undo' && !r.cleared) {
    undo(r);
  } else if (a === 'reset' && !r.cleared) {
    r.dial = hand(r).initial;
    r.history = [];
    r.cleared = false;
    r.window = 0;
    r.gate = 0;
    r.moves = 0;
    r.heat = 0;
    r.parts = 3;
    r.loose = false;
    r.brake = false;
    r.note = 'Only the mechanism has reset. Bridges and replies are safe.';
  } else if (a !== 'tick' || r.config.calm) return old;
  r.turn++;
  r.beats++;
  if (r.between || r.done) {
    r.milestones[r.phase].beats = r.turn;
    return r;
  }
  relief(r);
  if (r.window > 0 && !--r.window) {
    r.gate = 0;
    r.note = 'The crew let go together. Recharge the benches before the next relay.';
  }
  tide(r);
  if (!r.config.calm && r.turn >= limit(r)) {
    r.stopped = true;
    r.note = 'High water. Reopen this room when ready. Earlier rooms stay complete.';
  }
  return r;
}
export function step(r, a) {
  const code = inputs.indexOf(a);
  if (r.done || code < 0) return r;
  const next = change(r, a);
  if (next === r) return r;
  next.record = r.record + tape[code];
  return next;
}
export function retrace(config, support, record) {
  if (typeof record !== 'string' || record.length > 30000) return null;
  let r = begin(config, support);
  for (const c of record) {
    const v = step(r, inputs[tape.indexOf(c)]);
    if (v === r) return null;
    r = v;
  }
  return r;
}
const plans = new WeakMap();
function proposed(r) {
  const p = hand(r);
  if (!plans.has(p)) plans.set(p, new Map());
  const store = plans.get(p),
    k = r.dial.join(',');
  if (!store.has(k)) {
    if (store.size > 96) store.clear();
    store.set(k, solve(p, r.dial));
  }
  return store.get(k);
}
export function goal(r) {
  const m = deck(r);
  if (r.cleared) return m.exit;
  if ((law(r) === 1 && !r.pass) || (law(r) === 7 && !r.parts)) return m.desk;
  const plan = proposed(r);
  if (!plan?.length) return m.start;
  return m.consoles.find((p, i) => panelIndex(r, i) === plan[0]);
}
export function guide(r) {
  if (r.stopped) return { action: 'retry', label: 'Retry this room' };
  if (r.between) return { action: 'next', label: 'Enter the next room' };
  if (r.desk) return { action: 'leave', label: 'Keep the pass and go' };
  const m = deck(r),
    dest = goal(r);
  const walk = path(m.open, r.pos, dest);
  const i = m.consoles.indexOf(dest);
  const name = r.cleared ? 'east gate' : dest === m.desk ? 'letter' : 'plate ' + signs[i];
  const move = () => ({ action: facing(walk[0] - r.pos), label: 'Walk to ' + name, walk, dest });
  if (r.service) return { action: 'press', label: 'Return to the controls' };
  if (r.cleared && r.gate === callsAtGate(r).length)
    return r.pos !== dest ? move() : { action: 'tap', label: 'Cross the gate' };
  if (until(r) === 1 && r.guard < 2 && !r.hold)
    return { action: 'guard', label: 'Guard the crest' };
  if (r.cleared) {
    if (r.pos !== dest) return move();
    const seq = callsAtGate(r);
    if (seq.slice(r.gate).some((j) => !full(r, j)))
      return { action: 'rest', label: 'Build power for the relay' };
    return { action: 'crew' + seq[r.gate], label: 'Call bench ' + (seq[r.gate] + 1) };
  }
  if (dest === m.desk)
    return dest === r.pos ? { action: 'tap', label: 'Collect supplies' } : move();
  if (i < 0) return { action: 'reset', label: 'Restart the mechanism' };
  if (law(r) === 8 && r.loose) return { action: 'guard', label: 'Secure the setting' };
  if (law(r) === 4 && r.moves % 2)
    return full(r, i)
      ? { action: 'crew' + i, label: 'Call bench ' + (i + 1) }
      : { action: 'rest', label: 'Charge the watch' };
  if (r.pos !== dest && r.moves > 0 && walk.length >= 4 && full(r, i) && !block(r, true, i))
    return { action: 'crew' + i, label: 'Call bench ' + (i + 1) + ' · ' + control(r, i) };
  if (r.pos !== dest) return move();
  if (needsBrake(r) && !r.brake) return { action: 'guard', label: 'Set the brake' };
  if (law(r) === 2 && r.heat >= 3) return { action: 'rest', label: 'Cool the bearings' };
  return { action: 'tap', label: control(r, i) };
}
