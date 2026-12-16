import { neighbours } from '../town/town.js';
import { mix } from '../expedition/routes.js';
import { tile } from './works.js';
export const sizes = [10, 20, 40];
export const jobs = [
  {
    name: 'Mechanics',
    signal: 'Stop the wheel',
    hint: 'Stagger the machine and cancel two surges.',
    word: 'islah',
  },
  {
    name: 'Carriers',
    signal: 'Bring water',
    hint: 'Refill stamina and recover two safety points.',
    word: 'maa',
  },
  {
    name: 'Surveyors',
    signal: 'Find a shortcut',
    hint: 'Move to the next station by the service lift.',
    word: 'masar',
  },
  {
    name: 'Riggers',
    signal: 'Hold the gate',
    hint: 'Keep the team safe for twelve beats.',
    word: 'habl',
  },
];
export const leaders = [
  { name: 'Engineer', benefit: 'A precise finish restores three stamina.' },
  { name: 'Guide', benefit: 'Preview surges two beats earlier.' },
  { name: 'Courier', benefit: 'Dodging costs only one stamina.' },
  { name: 'Steward', benefit: 'Begin with two extra safety points.' },
];
export const shifts = ['North bank', 'East bank', 'South bank', 'West bank'];
export const crewAt = (idx, count) => {
  const lane = idx % 4,
    column = [1, 25, 2, 24][lane];
  const place = Math.floor(idx / 4);
  const n = Math.ceil((count - 1 - lane) / 4);
  return tile(column, Math.round(8 + (place - (n - 1) / 2) * (n >= 9 ? 1 : 2)));
};
export function staff(config) {
  const { size, duty, course } = config;
  const captain = mix(routesKey(config)) % neighbours.length;
  return Array.from({ length: size - 1 }, (_, i) => {
    const citizen = neighbours[(captain + i * 37) % neighbours.length];
    const shift = i % 4,
      job = duty[shift],
      cycle = 5 + (mix(citizen.id + course) % 5);
    return {
      person: citizen.id,
      shift,
      job,
      cycle,
      offset: mix(i + course) % cycle,
      pos: crewAt(i, size),
    };
  });
}
const routesKey = (c) => c.machine * 41 + c.course * 39 + c.variant;
export const onDuty = (worker, turn) => (turn + worker.offset) % worker.cycle === 0;
export function work(r) {
  const crew = staff(r.config);
  const unit = 150 / r.config.size;
  for (const worker of crew)
    if (onDuty(worker, r.turn)) {
      const i = worker.job;
      r.jobs[i] = Math.min(100, r.jobs[i] + unit);
      r.output[i]++;
    }
}
export const outfit = [
  ['Grip soles', 'Dodge one square further.'],
  ['Water flask', 'Carry three more stamina.'],
  ['Padded coat', 'Begin with one more safety point.'],
  ['Survey lamp', 'See the next surge two beats sooner.'],
  ['Lift key', 'Surveyors start with a full lift.'],
  ['Steel clasp', 'Guard holds for one extra beat.'],
  ['Canvas sling', 'Carriers start with a full water supply.'],
  ['Travel clock', 'Add twelve beats to the deadline.'],
  ['Tool belt', 'Finish a chain to replenish the least charged shift.'],
  ['Looped rope', 'Riggers start ready.'],
  ['Turn counter', 'Each perfect guard restores an extra safety point.'],
  ['Grease tin', 'Mechanics start ready.'],
];
export const has = (r, id) => r.config.kit.includes(id);
export const safeLimit = (r) => 6 + Number(r.config.leader === 3) * 2 + Number(has(r, 2));
export const tankSize = (r) => 9 + Number(has(r, 1)) * 3;
export const dodgeCost = (r) => (r.config.leader === 2 ? 1 : 2);
export const deadline = (r) => [86, 80, 96][r.hall] + Number(has(r, 7)) * 12;
