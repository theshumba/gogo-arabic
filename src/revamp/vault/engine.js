// Pure, replayable solo rooms. No network, UI, random clock or stored state in this module.
import { mix, worlds } from '../expedition/routes.js';
import { engines } from '../beacons/match.js';
export const key = 'gogo-revamp:vault-v1';
export const marks =
  'khubz salla maa jarra tamr tawila bab bayt bir nakhla zahra jamal sakhra furn daqiq khalf'.split(
    ' '
  );
export const moves = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
export const trials = Array.from({ length: 100 }, (_, i) => worlds[i].name + ' cistern');
export const machines = engines.map((e) => ({ ...e, name: e.name.replace(' relay', ' wheel') }));
export const initial = () => ({ course: 0, machine: 0, calm: true, bests: {}, run: null });
export const chambers = ['The sealed passage', 'The spillway', 'The great wheel'];
export const pos = (x, y) => y * 13 + x;
export const blocks = (x, y) => x < 0 || x > 12 || y < 0 || y > 8;
export const affixes = ['Still water', 'Fast current', 'Sticky clay', 'Deep water', 'Tailwind'];
export function room(s, stage) {
  const seed = mix(s.course + stage * 100 + 1),
    stones = [];
  // Each line of buttresses has a central opening and a second path determined by the seed.
  for (const y of [2, 4, 6]) {
    const gap = 1 + (mix(seed + y) % 11);
    for (let x = 1; x <= 11; x++)
      if (x !== 6 && x !== gap && mix(seed + pos(x, y)) % 3 !== 0) stones.push(pos(x, y));
  }
  const answer = (seed >>> 4) % 16;
  const signs = [marks[(answer + 1 + (seed % 6)) % 16], marks[(answer + 8 + (seed % 7)) % 16]];
  signs.splice(seed % 3, 0, marks[answer]);
  return {
    seed,
    stage,
    stones,
    signs,
    word: marks[answer],
    x: 6,
    y: 8,
    dir: 'up',
    guard: 0,
    dodge: 0,
    broken: false,
    unlocked: false,
    combo: 0,
    stun: 0,
    energy: 9,
    hearts: 5,
    turn: 0,
    steps: 0,
    hp: stage === 2 ? 18 : 0,
    flash: '',
    ended: '',
    note: 'Walk to the sign that matches the word. Use the centre passage or the side gaps.',
  };
}
export function enter(s) {
  return { ...s, run: room(s, 0) };
}
export const phase = (r) => (r.stage < 2 ? r.stage : Math.min(2, Math.floor((18 - r.hp) / 6)));
export const period = (s) =>
  10 + machines[s.machine].pulse - phase(s.run) - (s.course % 5 === 1 ? 2 : 0);
export function warning(s) {
  const r = s.run,
    m = machines[s.machine],
    p = period(s),
    wave = Math.floor(r.turn / p);
  const pattern = (wave + m.shift + phase(r)) % 5;
  const line = (m.cycle + wave * 3 + phase(r)) % 13;
  const cells = [];
  for (let x = 0; x < 13; x++)
    for (let y = 0; y < 9; y++) {
      if (r.stones.includes(pos(x, y))) continue;
      if (
        [
          x % 3 === line % 3,
          y % 3 === line % 3,
          (x + y) % 4 === line % 4,
          (x - y + 13) % 5 === line % 5,
          Math.abs(x - 6) % 2 === line % 2,
        ][pattern]
      )
        cells.push(pos(x, y));
    }
  return { cells, left: p - (r.turn % p) };
}
function tell(r, text) {
  r.note = text;
  return r;
}
export function tick(s, action = 'wait') {
  const before = s.run;
  if (!before || before.ended) return s;
  const r = { ...before, flash: '', turn: before.turn + 1, steps: before.steps + 1 };
  const m = machines[s.machine],
    danger = warning(s);
  r.dodge = Math.max(0, r.dodge - 1);
  r.guard = Math.max(0, r.guard - 1);
  r.stun = Math.max(0, r.stun - 1);
  if (action === 'wait' || r.turn % (s.course % 5 === 2 ? 4 : 2) === 0)
    r.energy = Math.min(9, r.energy + 1);
  const walk = (dir) => {
    const [dx, dy] = moves[dir];
    r.dir = dir;
    const x = r.x + dx,
      y = r.y + dy;
    if (blocks(x, y) || r.stones.includes(pos(x, y))) return;
    r.x = x;
    r.y = y;
  };
  if (Object.hasOwn(moves, action)) walk(action);
  if (action === 'dash' && r.energy >= 2) {
    r.dodge = 2;
    r.energy -= 2;
    walk(r.dir);
    walk(r.dir);
    if (s.course % 5 === 4) walk(r.dir);
  }
  if (action === 'guard' && r.energy >= 1) {
    r.guard = 2;
    r.energy--;
    r.flash = 'guard';
    tell(r, 'Guard holds for two beats. Time it with the surge to turn it back.');
  }
  if (r.y === 0 && !r.unlocked && [2, 6, 10].includes(r.x)) {
    const picked = r.signs[(r.x - 2) / 4];
    if (picked === r.word) {
      if (r.stage < 2) {
        return {
          ...s,
          run: { ...room(s, r.stage + 1), steps: r.steps, hearts: Math.min(5, r.hearts + 1) },
        };
      }
      r.unlocked = true;
      tell(
        r,
        'The brake is open. Stand by the wheel under the centre sign. Tap twice, then press hard.'
      );
    } else {
      r.y = 1;
      tell(r, 'That seal stayed shut. Read the other two signs.');
      r.flash = picked;
    }
  }
  const close = r.y <= 2 && Math.abs(r.x - 6) <= 1;
  if (action === 'tap' || action === 'press') {
    const heavy = action === 'press',
      cost = heavy ? 3 : 1;
    if (!r.unlocked) tell(r, 'Open the seal with the word first.');
    else if (!close) tell(r, 'Move to the brass wheel below the middle sign.');
    else if (r.energy < cost) tell(r, 'Rest for a beat to recover stamina.');
    else {
      r.energy -= cost;
      const last = heavy && r.combo >= 2;
      r.hp = Math.max(0, r.hp - (last ? 6 : heavy ? 3 : 1) - (r.stun ? 1 : 0));
      r.combo = heavy ? 0 : Math.min(2, r.combo + 1);
      r.flash = last ? 'finish' : 'hit';
      if (last) r.stun = 3;
      tell(r, last ? 'The wheel jams for three beats.' : 'The brass rim slips a notch.');
    }
  }
  if (r.unlocked && r.hp === 0) {
    r.ended = 'Restored';
    tell(r, 'Water runs through all three rooms. The garden can drink again.');
    const id = s.course + '-' + s.machine + '-' + Number(s.calm);
    return {
      ...s,
      bests: { ...s.bests, [id]: Math.min(r.steps, s.bests[id] ?? Infinity) },
      run: r,
    };
  }
  if (danger.left === 1 && !r.stun && danger.cells.includes(pos(r.x, r.y))) {
    if (action === 'guard' && r.guard) {
      r.stun = 4;
      r.energy = Math.min(9, r.energy + 3);
      r.flash = 'parry';
      tell(r, 'Perfect guard. You caught the surge and gained stamina.');
    } else if (!r.dodge && !r.guard) {
      r.hearts -= s.course % 5 === 3 ? m.force : 1;
      r.combo = 0;
      r.flash = 'splash';
      tell(r, 'A surge knocked you back. Step off the marked squares or guard next time.');
    }
  }
  if (r.hearts <= 0 || (!s.calm && r.turn >= 360)) {
    r.ended = 'Try again';
    tell(r, 'The sluice closed. Your best run is safe.');
  }
  return { ...s, run: r };
}
