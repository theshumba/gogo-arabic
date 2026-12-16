// A physical room is generated from one route, one lock pattern and one survey.
// Keep spawn, console and bridge lines clear. All route seeds are reproducible.
import { mix, worlds } from '../expedition/routes.js';
import { trials } from './engine.js';

export const cols = 27,
  rows = 17,
  grid = 16;
export const tile = (x, y) => cols * y + x;
export const xy = (p) => [p % cols, Math.floor(p / cols)];
export const distance = (a, b) =>
  Math.abs((a % cols) - (b % cols)) + Math.abs(Math.floor(a / cols) - Math.floor(b / cols));
export const stride = { up: -cols, right: 1, down: cols, left: -1 };
export const facing = (d) => Object.keys(stride).find((dir) => stride[dir] === d);
export const start = tile(13, 14),
  core = tile(13, 8);
export const stations = [
  { name: 'North', word: 'shamal', pos: tile(13, 3), deck: tile(13, 6) },
  { name: 'East', word: 'sharq', pos: tile(20, 8), deck: tile(15, 8) },
  { name: 'South', word: 'janub', pos: tile(13, 13), deck: tile(13, 10) },
  { name: 'West', word: 'gharb', pos: tile(6, 8), deck: tile(11, 8) },
];
export const halls = [
  ['The intake', 'Prime both valves and line up the pointers.', 'maa'],
  ['The gallery', 'Pass the short signals between the watch stations.', 'ishara'],
  ['The governor', 'Settle the machine in three stages.', 'islah'],
];
export const modifiers = [
  ['Quiet flow', 'The sluices run at a steady interval.'],
  ['High water', 'Surges come two beats earlier.'],
  ['Silt', 'Stamina recovers more slowly.'],
  ['Cross current', 'Unblocked surges cost an extra safety point.'],
  ['Tailwind', 'A dodge travels up to three squares.'],
  ['Narrow channel', 'Additional stone blocks close the side paths.'],
  ['Low light', 'One less beat to see a surge coming.'],
  ['Market day', 'Two spare bolts on completion.'],
];
export const routes = worlds.slice(0, 120).map((w, id) => ({
  id,
  name: trials[id] ?? w.name + ' cistern',
  seed: mix(w.seed + id),
  mod: id % modifiers.length,
  district: w.name,
}));
const build = (name, shape, clue, period, pattern) => ({ name, shape, clue, period, pattern });
export const wheels = [
  build('Tide drum', 'drum', 'Every third column rises.', 10, (x, y, k) => (x + k) % 3 === 0),
  build('Gate pump', 'pump', 'Rows rise from the top.', 11, (x, y, k) => (y + 3 * k) % 4 === 0),
  build(
    'Canal screw',
    'screw',
    'The current cuts diagonally.',
    9,
    (x, y, k) => (x + y + k) % 3 === 0
  ),
  build(
    'Rain mill',
    'sails',
    'Eight spokes cross the galleries.',
    12,
    (x, y, k) => Math.abs(x - 13) % 4 === k % 4 || Math.abs(y - 8) % 5 === k % 5
  ),
  build(
    'Clock lift',
    'clock',
    'Ripples travel out from the governor.',
    10,
    (x, y, k) => (Math.abs(x - 13) + Math.abs(y - 8) + k) % 4 === 0
  ),
  build(
    'Stone press',
    'press',
    'Alternating blocks of paving sink.',
    11,
    (x, y, k) => (Math.floor(x / 2) + Math.floor(y / 2) + k) % 3 === 0
  ),
  build(
    'Signal cage',
    'cage',
    'Twin borders close in.',
    12,
    (x, y, k) => Math.max(Math.abs(x - 13), Math.abs(y - 8)) % 3 === k % 3
  ),
  build(
    'Well winch',
    'winch',
    'A broad stripe cuts across the floor.',
    9,
    (x, y, k) => (x - y + k + 25) % 6 < 2
  ),
  build(
    'Split sluice',
    'sluice',
    'Opposite halves of the paving rise.',
    12,
    (x, y, k) => x < 13 === (k % 2 === 0)
  ),
  build(
    'Junction wheel',
    'wheel',
    'A square wave sweeps the centre.',
    10,
    (x, y, k) => (x * 3 + Math.floor(y / 3) + k) % 5 < 2
  ),
];
export const programs = [
  { name: 'Twin taps', steps: ['tap', 'tap', 'press'] },
  { name: 'Double catch', steps: ['press', 'tap', 'press'] },
  { name: 'Slow return', steps: ['tap', 'press', 'tap'] },
  { name: 'Long hold', steps: ['tap', 'tap', 'tap', 'press'] },
];
export const faults = [
  ['Backflow', 'Each release moves one station clockwise.'],
  ['Reverse belt', 'Start phase two with a press, then read the sequence backwards.'],
  ['Twin drums', 'Switch to the opposite station after each release.'],
  ['Loose spring', 'Add a tap before the final signal in phases two and three.'],
];
// A governor has a surge function, a brake sequence and a second-stage
// constraint. These affect play, shape and timing independently.
export const governors = Array.from(
  { length: wheels.length * programs.length * faults.length },
  (_, id) => {
    const shape = id % 10,
      pattern = Math.floor(id / 10) % 4,
      fault = Math.floor(id / 40);
    return {
      id,
      name: worlds[id + 100].name + ' · ' + wheels[shape].name,
      shape,
      pattern,
      fault,
      seed: mix(1451 + id),
    };
  }
);
export const activeStage = (run) => (run.hall === 2 ? run.step : 0);
export function stepsFor(machine, stage) {
  const base = programs[machine.pattern].steps;
  if (stage === 0) return base;
  const steps = [...base];
  if (machine.fault === 1 && stage === 1) {
    steps.reverse();
    steps.unshift('press');
  }
  if (stage === 2) steps.push('press');
  if (machine.fault === 3) steps.splice(-1, 0, 'tap');
  return steps;
}
const accessible = (cells) => {
  const seen = new Set([start]);
  for (const cell of seen)
    for (const d of Object.values(stride)) if (cells.has(cell + d)) seen.add(cell + d);
  return seen;
};
const maps = new Map();
export function buildRoom(course, variation, hall) {
  const key = [course, variation, hall].join('-');
  if (maps.has(key)) return maps.get(key);
  const seed = mix(routes[course].seed + variation * 377 + hall * 137);
  const cells = new Set(),
    blocks = [],
    channels = [];
  const chance = routes[course].mod === 5 ? 7 : 5;
  const origin = mix(seed + 201) % 4;
  for (let y = 2; y <= 14; y++)
    for (let x = 4; x <= 22; x++) {
      const cell = tile(x, y);
      if (Math.abs(x - 13) <= 1 && Math.abs(y - 8) <= 1) continue;
      cells.add(cell);
      const protectedLine = [6, 11, 13, 15, 20].includes(x) || [3, 6, 8, 10, 13, 14].includes(y);
      if (protectedLine || mix(seed + cell) % 13 >= chance) continue;
      cells.delete(cell);
      if (mix(seed + cell * 19) % 3 === 0) channels.push(cell);
      else blocks.push(cell);
    }
  const open = accessible(cells);
  for (const c of cells) if (!open.has(c)) blocks.push(c);
  const index = (seed >>> 2) % 4;
  const order = hall === 2 ? [index, index, index] : [origin, (origin + 1 + (seed % 3)) % 4];
  const result = { seed, open, blocks, channels, order, theme: (course + hall) % 4 };
  if (maps.size > 48) maps.clear();
  maps.set(key, result);
  return result;
}
export const currentRoom = (r) => buildRoom(r.config.course, r.config.variant, r.hall);
export function stationIndex(r) {
  const m = governors[r.config.machine],
    a = currentRoom(r).order;
  if (r.hall < 2) return a[r.step];
  const off = m.fault === 0 ? 1 : m.fault === 2 ? 2 : 0;
  return (a[0] + r.step * off) % 4;
}
export const stationAt = (r) => stations[stationIndex(r)];
export const goal = (r) => (r.hall === 2 ? stationAt(r).deck : stationAt(r).pos);
export const angleFor = (r) => ((currentRoom(r).seed % 4) + 1 + r.step * 2) % 4;
export function signals(r) {
  if (r.hall === 2) return stepsFor(governors[r.config.machine], r.step);
  const seed = mix(currentRoom(r).seed + r.step);
  return Array.from({ length: 3 + r.step }, (_, i) => ((seed >> i) & 1 ? 'tap' : 'press'));
}
export function path(open, from, to) {
  if (!open.has(to) || !open.has(from)) return null;
  const queue = [from],
    prev = new Map([[from, null]]);
  for (const here of queue) {
    if (here === to) {
      const result = [];
      for (let p = to; p !== from; p = prev.get(p)) result.unshift(p);
      return result;
    }
    for (const d of Object.values(stride)) {
      const next = here + d;
      if (!open.has(next) || prev.has(next)) continue;
      prev.set(next, here);
      queue.push(next);
    }
  }
  return null;
}
