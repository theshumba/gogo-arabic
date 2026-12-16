import { staff, onDuty, jobs } from '../shifts.js';
import { neighbours } from '../../town/town.js';
import { routes } from '../works.js';
import { deck } from './floor.js';

// Each watch keeps the staff and duty assignments from Crew operations.
// The two people at a bench are its caller and runner. Other workers
// rotate through the tunnels. One duty tick completes one shift of work.
export const roles = [
  ['Set brake', 'Lose all heat and set the next brake.'],
  ['Move supplies', 'Restock parts and top up other teams.'],
  ['Lay crossing', 'Open a spare bridge. If all are open, charge the other teams.'],
  ['Hold tide', 'Keep the next two crests away.'],
];
export const passages = [
  ['Slow current', 'A crest every 22 beats at first, then 21, then 20.'],
  ['Flood tide', 'A crest every 15 beats at first, then 14, then 13.'],
  ['Heavy silt', 'Workers rest one extra interval between turns.'],
  ['Cross flow', 'The tide drains two teams at once.'],
  ['Fair wind', 'A spare crossing starts open wherever possible.'],
  ['Narrow lock', 'One more crew must confirm the exit.'],
  ['Moonless', 'The crew have less time at the gate.'],
  ['Market boats', 'The shopkeepers offer two extra bolts.'],
];
export const constraints = [
  ['Clear run', 'Use the four plates at will.'],
  ['Travel pass', 'Visit the blue letter before the first adjustment.'],
  ['Steam jacket', 'After three changes, rest or call the mechanics to cool the bearings.'],
  ['Spring clamp', 'Set a brake with Guard before every second change.'],
  ['Divided watch', 'Alternate a floor plate with a call from the benches. Start on foot.'],
  ['Heavy line', 'A remote order borrows 25 power from each other team.'],
  ['Drifting controls', 'At an unguarded crest, each control advances one plate.'],
  ['Parts trolley', 'Three changes empty the trolley. Restock at the letter or call carriers.'],
  ['Slip gear', 'Set Guard to fix an adjustment. The crest rolls back any loose change.'],
  ['Return wake', 'A second wave follows the first. Guard covers three beats.'],
  ['Low lamps', 'Until you reach the letter, only the team on priority accepts remote orders.'],
  ['Inside out', 'I swaps with IV and II swaps with III after every change.'],
  [
    'Two signatures',
    'The first and last teams must confirm opposite banks. Expect two extra calls.',
  ],
  ['Foot brake', 'Every change needs a brake. Guard from a plate or have mechanics set one.'],
  ['Full roll call', 'All four teams must answer together at every gate.'],
  ['Moving carrier', 'Each pair of changes moves the controls two plates ahead.'],
];
export const law = (r) => Math.floor(r.config.machine / 10);
export const mod = (r) => routes[r.config.course].mod;
export const period = (r) => (mod(r) === 1 ? 15 : 22) - r.phase;
export const until = (r) => period(r) - (r.turn % period(r));
export const trade = (r, i) => jobs[r.config.duty[i]].name;
export function panelIndex(r, i) {
  if (law(r) === 11 && r.moves % 2) return 3 - i;
  if (law(r) === 15 && r.moves % 4 >= 2) return (i + 2) % 4;
  return (i + r.shift) % 4;
}
export const needsBrake = (r) => law(r) === 13 || (law(r) === 3 && r.moves % 2 === 1);
export function block(r, remote, plate) {
  if (law(r) === 1 && !r.pass) return 'Collect the travel pass at the blue letter.';
  if (needsBrake(r) && !r.brake) return 'Use Guard to set the brake.';
  if (law(r) === 2 && r.heat >= 3) return 'Rest or call mechanics to cool the bearings.';
  if (law(r) === 4 && remote !== !!(r.moves % 2))
    return remote ? 'Step onto a floor plate.' : 'The next change needs a crew call.';
  if (law(r) === 7 && !r.parts) return 'Return to the letter or call carriers for parts.';
  if (law(r) === 10 && !r.pass && remote && r.focus !== plate)
    return 'Give this bench priority or visit the blue letter.';
  return '';
}
export function callsAtGate(r) {
  const c = r.config,
    n =
      law(r) === 14 ? 4 : Math.min(4, r.phase + 1 + (law(r) === 12 ? 2 : 0) + Number(mod(r) === 5));
  const a = (c.machine + c.course + r.phase + c.variant) % 4;
  const seq = [
    [0, 1, 3, 2],
    [2, 0, 3, 1],
    [3, 1, 2, 0],
  ][r.phase].map((i) => (i + a) % 4);
  if (law(r) === 12)
    return [a, ...seq.filter((i) => i !== a && i !== (a + 2) % 4).slice(0, n - 2), (a + 2) % 4];
  return seq.slice(0, n);
}
export const windowSize = (r) =>
  callsAtGate(r).length + (mod(r) === 6 ? 1 : 5) + (r.config.leader === 1 ? 3 : 0);
export const limit = (r) =>
  [180, 260, 340][r.phase] +
  (r.config.kit.includes(7) ? 18 : 0) +
  (r.aided ? 20 : 0) +
  (r.support.certificate ? 12 : 0);
export function teamName(r, i) {
  return neighbours[staff(r.config)[i].person].name;
}
export const full = (r, i) => r.teams[i].work >= 100;
const add = (team, n) => {
  team.work = Math.max(0, Math.min(100, team.work + n));
};
export function prepare(r, phase) {
  return r.config.duty.map((job, i) => {
    const kit = r.config.kit.includes([11, 6, 4, 9][job]);
    const bonus = r.support.post === 1 || r.support.certificate;
    return {
      work:
        kit || r.config.size === 40
          ? 100
          : Math.min(100, 45 + (bonus ? 30 : 0) + Number(r.config.size === 20) * 20 + phase * 5),
      calls: r.teams?.[i].calls || 0,
    };
  });
}
export function relief(r) {
  const crew = staff(r.config);
  // Older workers retain local experience between modes. The player's
  // priority concentrates effort, never prevents other shifts recovering.
  crew.forEach((worker, i) => {
    const shift = worker.shift,
      duty = { ...worker, cycle: worker.cycle + Number(mod(r) === 2) };
    if (!onDuty(duty, r.turn)) return;
    r.labour[i]++;
    const veteran = r.support.veterans.includes(i);
    const units =
      Math.round(395 / r.config.size) + (veteran ? 4 : 0) + (shift === r.focus ? 12 : 0);
    add(r.teams[shift], units);
  });
}
export function payout(r, i) {
  const j = r.config.duty[i];
  r.teams[i].work = 0;
  r.teams[i].calls++;
  if (j === 0) {
    r.heat = 0;
    r.brake = true;
    r.loose = false;
  }
  if (j === 1) r.parts = 3;
  if (j === 2 && r.spans < deck(r).bridges.length) r.spans++;
  else if (j === 1 || j === 2)
    r.teams.forEach((team, n) => {
      if (i !== n) add(team, j === 1 ? 35 : 24);
    });
  if (j === 3) r.hold = 2;
  if (r.config.size === 20) add(r.teams[(i + 1) % 4], 18);
  if (r.config.size === 40) r.guard = Math.max(r.guard, 3);
  if (r.config.size === 10 && r.focus === i) add(r.teams[i], 20);
}
export function tide(r) {
  if (r.guard) r.guard--;
  const crest =
    r.turn % period(r) === 0 || (law(r) === 9 && r.turn > 1 && r.turn % period(r) === 1);
  if (!crest) return;
  if (r.hold || r.guard) {
    if (!r.guard) r.hold--;
    r.defences++;
    return;
  }
  r.spills++;
  const drain = r.config.leader === 3 || r.config.kit.includes(2) ? 15 : 35;
  const struck = (r.phase + Math.floor(r.turn / period(r))) % 4;
  add(r.teams[struck], -drain);
  if (mod(r) === 3) add(r.teams[(struck + 1) % 4], -drain);
  if (law(r) === 6 && !r.cleared) r.shift = (r.shift + 1) % 4;
  if (law(r) === 8 && r.loose && r.history.length && !r.cleared) {
    r.dial = r.history.pop();
    r.moves--;
    r.loose = false;
    r.note = 'The return current undid a loose turn. Guard after adjusting.';
  } else
    r.note =
      'A crest drains bench ' +
      (struck + 1) +
      (mod(r) === 3 ? ' and the next bench.' : '.') +
      (law(r) === 6 ? ' The controls shifted.' : '');
}
