import { stagesFor } from './fairRuns.js';
import { seal, clerk } from './inspections.js';
import { mix } from '../expedition/routes.js';
import { commissions } from './commissions.js';
import { points, court, approach } from './headworks.js';
import { routes, wheels, xy } from './works.js';
import { systems, solve, equal, prepare } from './mechanisms.js';
import { has, tankSize, safeLimit } from './shifts.js';

export const rules = [
  ['Open circuit', 'The deck controls connect directly to the dial. Follow the gold plate.'],
  [
    'Carry the seal',
    'Collect a seal on the outer walk with Tap. A dodge drops it. The lift carries it safely.',
  ],
  [
    'Steam pocket',
    'At three heat the panel stops. Rest to vent. Tap adds one heat. Press adds two.',
  ],
  ['Spring catch', 'Guard before every Press to hold down the catch. Taps still work freely.'],
  [
    'Divided handles',
    'Tap and Press operate from different plates. Gold shows a short solution. Blue shows the other handle.',
  ],
  [
    'Loaded lift',
    'Press takes four stamina. Each Tap restores one. Save stamina for the next surge.',
  ],
  [
    'Floating key',
    'The first unblocked surge of a phase shifts the controls one station clockwise. Guard or call mechanics to keep them still.',
  ],
  [
    'Supply rack',
    'Tap the outer rack for two parts. Each control uses a part. Return to the rack when both are gone.',
  ],
  [
    'Loose pawl',
    'Resting right after a move undoes it. Guard or take a step to secure the setting first.',
  ],
  [
    'Return wave',
    'A second wave crosses the deck on the beat after each surge. One well-timed Guard covers both.',
  ],
  [
    'Night watch',
    'One beat of warning until you light the blue lantern with Tap. A lamp from the workshop also helps.',
  ],
  [
    'Swapped plates',
    'The handles exchange jobs after each successful adjustment. Read the active labels.',
  ],
  [
    'Split permit',
    'Collect both permits with Tap before touching the controls. Either order works.',
  ],
  ['Hand brake', 'Each adjustment needs a fresh Guard at the controls. Move away and you let go.'],
  [
    'Inspection hold',
    'Match the target and then Guard on the plate to seal it. A missed surge can still knock it loose.',
  ],
  [
    'Rail carriage',
    'The panel rolls to the opposite plate after every two inputs. Keep a lift ready.',
  ],
];
export const phases = ['Test the intake', 'Balance the feed', 'Set the main governor'];
export const leadSkills = [
  ['Fine adjustment', 'At the panel, take one step toward the target without spending stamina.'],
  ['Read the current', 'Cancel the next surge and hold the machinery for four beats.'],
  ['Service lift', 'Travel to the gold plate with your supplies intact.'],
  ['Relief shift', 'Restore three safety points and fill your stamina.'],
];
export const company = [
  ['Small watch', 'Fast recovery. Your role recharges in eight beats.'],
  ['Paired shifts', 'Each shift call charges the next trade by 30. Roles recharge in ten beats.'],
  [
    'Full works',
    'Four shifts start ready. A call keeps the deck safe for three beats. Roles recharge in twelve.',
  ],
];
export const law = (r) => commissions[r.config.machine].rule;
export const shape = (r) => commissions[r.config.machine].shape;
export const system = (r) => systems[shape(r)];
export const limit = (r) =>
  safeLimit(r) + r.rebuilt.water + (r.rebuilt.bonus?.rail ?? 0) + Number(!!r.rail) * 2;
export const hasTime = (r) => !r.config.calm;
export const cooldown = (r) =>
  (r.config.size === 10 ? 8 : r.config.size === 20 ? 10 : 12) - (r.rebuilt.trained ?? 0);
export const modifier = (r) => routes[r.config.course].mod;
export const timedLimit = (r) =>
  [100, 130, 165][r.phase] +
  Number(has(r, 7)) * 12 +
  (r.rebuilt.bonus?.clock ?? 0) +
  Number(!!r.monitor) * 65 +
  (law(r) === 4 ? 75 : 0) +
  (law(r) === 7 ? 55 : 0) -
  (r.config.event?.index === 2 && r.phase === 2 ? 20 : 0);
export const overdrive = (r) => hasTime(r) && timedLimit(r) - r.turn <= 24;
export function phaseSpec(config, phase) {
  const c = commissions[config.machine];
  const seed = mix(
    routes[config.course].seed + config.machine * 701 + config.variant * 89 + phase * 413
  );
  const target =
    phase === stagesFor(config) - 1 ? c.goal : prepare(c.shape, c.goal, phase + 1, seed);
  const dial = prepare(
    c.shape,
    target,
    phase + 2 + Number(config.size === 40 && phase === 2),
    mix(seed)
  );
  const port = phase === 0 && config.machine === 0 ? 2 : (seed + phase) % 4;
  return { target, dial, port };
}
export function shuffled(r) {
  return law(r) === 11 && r.links % 2 === 1;
}
export function physical(r, a) {
  return shuffled(r) ? (a === 'tap' ? 'press' : 'tap') : a;
}
const mapTo = (port, outer) => ({
  name: points[port].name + (outer ? ' walk' : ' deck'),
  word: points[port].word,
  pos: points[port][outer ? 'outer' : 'inner'],
  port,
  outer,
});
export function solution(r) {
  const commands = solve(shape(r), r.dial, r.target);
  if (!shuffled(r) && law(r) !== 11) return commands;
  return commands.map((a, i) => ((r.links + i) % 2 === 1 ? (a === 'tap' ? 'press' : 'tap') : a));
}
export function location(r) {
  const rule = law(r);
  if (r.monitor === 'fetch' || clerk(r))
    return { ...mapTo(seal(r).port, true), task: 'Read the ticket', clerk: true };
  const main = mapTo(r.port, r.phase === 0);
  const rack = mapTo((r.port + 1) % 4, true);
  const second = mapTo((r.port + 3) % 4, true);
  const task = (p, label, other) => ({ ...p, task: label, other });
  if (rule === 1 && !r.parts) return task(rack, 'Take the seal');
  if (rule === 7 && !r.parts) return task(rack, 'Take two parts');
  if (rule === 12 && r.parts < 3) {
    if (r.parts === 0) {
      const d = (p) => approach(r.config, r.phase, r.pos, p.pos).length;
      const left = d(rack) <= d(second);
      return task(left ? rack : second, 'Take a permit', left ? second : rack);
    }
    return task(r.parts === 1 ? second : rack, 'Take the other permit');
  }
  if (rule === 4) {
    const press = mapTo((r.port + 1) % 4, r.phase === 0);
    const next = solution(r)[0];
    const p = next === 'press' ? press : main,
      other = next === 'press' ? main : press;
    return { ...p, handle: next, other: { ...other, handle: next === 'press' ? 'tap' : 'press' } };
  }
  if (rule === 10 && !r.lit) return { ...main, other: { ...rack, task: 'Light the lantern' } };
  return main;
}
export function here(r) {
  const job = location(r);
  return r.pos === job.pos ? job : r.pos === job.other?.pos ? job.other : null;
}
export function cost(r, a) {
  if (r.freeMoves || here(r)?.task || (law(r) === 5 && a === 'tap')) return 0;
  return a === 'tap' ? 1 : law(r) === 5 ? 4 : 2;
}
export function locked(r, a) {
  const plate = here(r),
    rule = law(r);
  if (!plate) return 'Reach a marked plate first.';
  if (plate.task) return a === 'tap' ? '' : 'Tap to ' + plate.task.toLowerCase() + '.';
  if (plate.handle && plate.handle !== a)
    return 'Use the other handle here or cross to the second plate.';
  if (rule === 14 && equal(r.dial, r.target)) return 'Guard to sign off this phase.';
  if (rule === 2 && r.heat >= 3) return 'Rest once to vent the steam.';
  if (!r.freeMoves && !r.braked && (rule === 13 || (rule === 3 && a === 'press')))
    return 'Guard on this plate to hold the brake.';
  if (r.stamina < cost(r, a)) return 'Rest to regain stamina.';
  return '';
}
export function wave(r) {
  const rule = law(r),
    motor = wheels[shape(r)],
    crisis = overdrive(r);
  const interval = Math.max(
    5,
    motor.period -
      r.phase -
      Number(modifier(r) === 1) * 2 -
      Number(r.config.event?.index === 1) -
      Number(crisis) * 2
  );
  const echo = rule === 9 && r.echo;
  const remaining = echo ? 1 : Math.max(1, r.pulse - r.turn);
  const reveal =
    (rule === 10 && !r.lit ? 1 : 4) +
    Number(r.config.leader === 1) * 2 +
    Number(has(r, 3)) * 2 +
    (r.rebuilt.bonus?.lantern ?? 0) -
    Number(modifier(r) === 6);
  const show = remaining <= Math.max(1, reveal);
  const cells = new Set();
  if (show) {
    const k = r.wave + r.phase + r.config.machine + Number(echo);
    for (const p of court(r.config, r.phase).open) {
      const [x, y] = xy(p);
      if (motor.pattern(x, y, k) || (crisis && motor.pattern(x, y, k + 1))) cells.add(p);
    }
  }
  return { interval, remaining, show, cells, echo, blocked: !!(r.stun || r.suppress), crisis };
}
export const nextBeat = (r) => wave(r).interval;
export function dueGuard(r, danger = wave(r)) {
  return danger.remaining === 1 && !danger.blocked && !r.guard && !r.dodge;
}
export function guidance(r) {
  if (r.done) return { action: null, text: r.note };
  if (clerk(r)) return { action: 'ticket' + seal(r).index, text: 'Pick the matching ticket.' };
  const job = location(r),
    danger = wave(r);
  if (dueGuard(r, danger)) {
    if (r.stamina) return { action: 'guard', text: 'Guard now. The water rises on this beat.' };
    if (r.jobs[3] >= 100) return { action: 'crew3', text: 'Ask riggers to hold the water.' };
    if (r.jobs[0] >= 100) return { action: 'crew0', text: 'Call mechanics to stop the wave.' };
  }
  if (!danger.blocked && danger.remaining === 2 && r.stamina <= 1 && !r.guard && !r.dodge)
    return { action: 'rest', text: 'Rest now so you can guard on the next beat.' };
  if (job.pos !== r.pos)
    return { action: 'walk', text: 'Reach the ' + job.name.toLowerCase() + '.' };
  if (job.task) return { action: 'tap', text: job.task + ' with Tap.' };
  const command = solution(r)[0];
  if (!command) return { action: 'guard', text: 'Guard now to seal the reading.' };
  if (law(r) === 2 && r.heat >= 3) return { action: 'rest', text: 'Rest to vent the steam.' };
  const brake =
    !r.freeMoves && !r.braked && (law(r) === 13 || (law(r) === 3 && command === 'press'));
  if (r.stamina < cost(r, command) + Number(brake) + 1 && r.stamina < tankSize(r)) {
    if (law(r) === 8 && r.loose && r.stamina)
      return { action: 'guard', text: 'Guard before you rest to hold the last setting.' };
    return { action: 'rest', text: 'Rest for stamina. Keep one point for a guard.' };
  }
  if (brake) return { action: 'guard', text: 'Guard here to hold the brake.' };
  return {
    action: command,
    text: (command === 'tap' ? 'Tap' : 'Press') + ' · ' + system(r)[physical(r, command)],
  };
}
