// A turn is pure. Aim, reading help and tool changes never spend a beat.
// The live clock supplies a wait only if there was no action in a beat.
import { mix } from '../../expedition/routes.js';
import { gardens } from './calls.js';
import { tools, sleeves, output } from './tools.js';
import { trace } from './flight.js';
import {
  layouts,
  origin,
  hub,
  bells,
  side,
  dirs,
  add,
  flood,
  dry,
  gap,
  nextTo,
  valid,
  wide,
  high,
  cell,
  details,
} from './floor.js';

export const modes = ['In my time', 'Live', 'Plan a turn'];
export const configuration = (garden = 0, edition = 0, tool = garden, mode = 0) => ({
  garden,
  edition,
  tool,
  mode,
});
export function allowed(c) {
  return (
    !!c &&
    ['garden', 'edition', 'tool', 'mode'].every((k) => Number.isInteger(c[k]) && c[k] >= 0) &&
    !!gardens[c.garden] &&
    c.edition < 3 &&
    !!tools[c.tool] &&
    !!modes[c.mode]
  );
}
export const call = (r) => gardens[r.garden].notes[r.edition];
export const plate = (r) =>
  (r.garden * 5 + 7 * r.edition + Math.floor((r.strength - r.hp) / 10)) % 24;
export const phase = (r) =>
  r.pending.length ? 'floor' : r.sounded.length < call(r).order.length ? 'bells' : 'wheel';
export const nextBell = (r) => bells[r.labels.indexOf(Number(call(r).order[r.sounded.length]))];
export function start(c = configuration()) {
  if (!allowed(c)) return null;
  const { garden, edition, tool, mode } = c;
  const layout = layouts[garden];
  const seed = mix(garden + edition * 8911 + 219);
  const labels = [0, 1, 2];
  for (let i = 2; i > 0; i--) {
    const j = (seed >>> (5 * i)) % (i + 1);
    [labels[i], labels[j]] = [labels[j], labels[i]];
  }
  const strength = 12 + 2 * garden;
  return {
    garden,
    edition,
    tool,
    mode,
    labels,
    floor: layout.floor,
    pending: layout.jobs.slice(),
    sounded: [],
    at: origin,
    dir: 'up',
    aim: layout.jobs[0],
    lock: true,
    sleeve: 0,
    chain: 0,
    turns: 0,
    stamina: 12,
    hp: strength,
    strength,
    hearts: 8,
    guard: 0,
    stagger: 0,
    recovery: 0,
    hits: 0,
    mistakes: 0,
    parries: 0,
    dodges: 0,
    combo: 0,
    blocked: 0,
    spill: 0,
    help: false,
    english: false,
    flash: null,
    done: '',
    notice: 'The keeper has marked the broken links on the floor.',
  };
}
export function targets(r) {
  if (r.pending.length) return r.pending;
  return phase(r) === 'bells' ? bells.filter((n) => !r.sounded.includes(n)) : [hub];
}
export function danger(r) {
  const beat = r.mode === 1 ? 5 : 7;
  const period = r.hp * 2 <= r.strength ? beat - 1 : beat;
  const left = period - (r.turns % period);
  const number = Math.floor(r.turns / period);
  const kind = (r.garden + number + r.edition) % 6,
    tiles = [];
  for (let y = 0; y < high; y++)
    for (let x = 0; x < wide; x++) {
      const n = cell(x, y),
        radius = gap(n, hub);
      if (
        [
          Math.abs(x - 7) <= 1,
          Math.abs(y - 4) <= 1,
          radius === 1 || radius === 2,
          (x + 2 * y + number) % 5 < 2,
          x % 4 === number % 4 || y % 4 === number % 4,
          Math.abs(x - 7) === Math.abs(y - 4) || radius === 3,
        ][kind]
      )
        tiles.push(n);
    }
  return { left, tiles, number, kind };
}
export const energy = (r, action) =>
  action === 'press'
    ? tools[r.tool].key === 'pistol'
      ? 4
      : 3
    : action === 'dash'
      ? 2
      : action === 'guard' || action === 'tap'
        ? 1
        : 0;
export const actionNames = ['up', 'right', 'down', 'left', 'tap', 'press', 'guard', 'dash', 'rest'];
export const can = (r, cmd) =>
  !r.done &&
  actionNames.includes(cmd) &&
  energy(r, cmd) <= r.stamina &&
  (!(cmd === 'tap' || cmd === 'press') || !r.recovery);
export const aimTip = (r) => {
  const { source } = layouts[r.garden];
  const target = r.pending.includes(r.aim) ? r.aim : r.pending[0];
  if (target == null) return null;
  const type = source[target];
  // A pin iced over by an earlier sweep must be warmed first.
  if (type === 'P' && r.floor[target] === 'i')
    return ['Frozen pin', 'Heat', 'Thaw this pin before sending a pulse.'];
  return details[type];
};
export function select(r, cmd) {
  if (typeof cmd !== 'string' || r.done) return r;
  if (cmd === 'lock') {
    const a = targets(r);
    const aim = a.includes(r.aim) && r.lock ? a[(a.indexOf(r.aim) + 1) % a.length] : a[0];
    return { ...r, lock: true, aim };
  }
  if (cmd === 'free') return { ...r, lock: false };
  if (cmd === 'help') return { ...r, help: true };
  if (cmd === 'english') return { ...r, english: true };
  const parsed = cmd.match(/^(aim|sleeve|tool|lock)@(0|[1-9]\d{0,2})$/);
  if (!parsed) return r;
  const [, kind, raw] = parsed,
    n = Number(raw);
  if (kind === 'lock' && targets(r).includes(n)) return { ...r, aim: n, lock: true };
  if (kind === 'aim' && valid(n)) return { ...r, aim: n, lock: false };
  if (kind === 'sleeve' && sleeves[n]) return { ...r, sleeve: n };
  if (kind === 'tool' && tools[n]) return { ...r, tool: n };
  return r;
}
function walk(r, d, jump) {
  const [dx, dy] = dirs[d],
    to = add(r.at, dx, dy);
  const steps = jump ? 2 : 1;
  r.dir = d;
  for (let i = 0; i < steps; i++) {
    const tile = add(r.at, dx, dy);
    if (!dry(r.floor, tile)) break;
    r.at = tile;
  }
  if (!jump && r.at === to && r.floor[to] === 'i') {
    const second = add(to, dx, dy);
    if (dry(r.floor, second)) r.at = second;
    r.notice = 'The ice carries you one extra step if the next square is open.';
  }
  if (!r.lock) r.aim = valid(add(r.at, dx, dy)) ? add(r.at, dx, dy) : r.at;
  if (jump) r.dodges++;
}
function alter(r, heavy, flight) {
  const { cells } = flight,
    changes = [],
    pulse = [];
  const board = r.floor.split(''),
    required = layouts[r.garden].source;
  const atStart = r.pending;
  function set(n, value, mark) {
    if (n === r.at && value === 'w') return;
    if (board[n] !== value) {
      changes.push(n);
      board[n] = value;
    }
    if (mark && required[n] === mark) r.pending = r.pending.filter((a) => a !== n);
  }
  for (const n of cells) {
    const t = r.floor[n];
    if (r.sleeve === 1) {
      if (t === 'g') {
        const patch = new Set([n]);
        for (const k of patch) for (const v of nextTo(k)) if (r.floor[v] === 'g') patch.add(v);
        for (const v of patch) set(v, '_', 'G');
      }
      if (t === 'i' && required[n] !== 'I') set(n, 'pP'.includes(required[n]) ? 'p' : 'w');
    }
    if (r.sleeve === 2) {
      if (t === 'w' || t === 'p') set(n, 'i', 'W');
      if (t === 't') set(n, '.', 'T');
    }
    if (r.sleeve === 3) {
      for (const k of flood(r.floor, n)) {
        if (!pulse.includes(k)) pulse.push(k);
        if (r.floor[k] === 'p') set(k, 'p', 'P');
      }
    }
    if (!r.sleeve && heavy && t === 'i')
      set(n, 'pP'.includes(required[n]) ? 'p' : 'iI'.includes(required[n]) ? '.' : 'w', 'I');
  }
  r.floor = board.join('');
  const fixed = atStart.length - r.pending.length;
  if (fixed)
    r.notice = r.pending.length
      ? fixed + ' linked. ' + r.pending.length + ' left on the floor.'
      : 'All lines are open. Read the keeper’s message and sound the bells in order.';
  else if (atStart.length)
    r.notice = changes.length
      ? 'The floor has changed. Look for the brass corners.'
      : 'No link here. Check your reach and the sleeve you are using.';
  return { changes, pulse };
}
function ringBell(r, cells) {
  const hit = cells.find((n) => bells.includes(n));
  if (hit == null) {
    r.notice = 'Strike one of the three bells under the words.';
    return;
  }
  if (r.sounded.includes(hit)) {
    r.notice = 'That bell has already sounded. Look for the next word.';
    return;
  }
  if (hit !== nextBell(r)) {
    r.mistakes++;
    r.notice = 'That is a different word. Your earlier bells are safe.';
    return;
  }
  r.sounded = [...r.sounded, hit];
  r.stamina = 12;
  r.notice =
    phase(r) === 'wheel'
      ? 'The shutters are open. Strike the wheel twice, then use a heavy stroke.'
      : 'The bell answers. Read on for the next word.';
}
function drive(r, heavy, flight) {
  if (!flight.cells.includes(hub)) {
    r.notice = 'The stroke missed the wheel. Check your aim and reach.';
    return;
  }
  const tool = tools[r.tool];
  const finisher = heavy && r.chain >= 2;
  const power =
    tool.power * flight.multiple + (heavy ? 2 : 0) + (finisher ? 6 : 0) + (r.stagger ? 2 : 0);
  const amount = Math.max(1, Math.round(power * output(r.tool, r.sleeve, plate(r))));
  r.hp = Math.max(0, r.hp - amount);
  r.chain = heavy ? 0 : Math.min(2, r.chain + 1);
  r.hits++;
  if (finisher) {
    r.stagger = 4;
    r.combo++;
  }
  r.notice =
    (finisher ? 'Finisher. The wheel stops for four beats. ' : '') +
    'Resistance falls by ' +
    amount +
    '.';
}
export function step(old, cmd) {
  if (!old || old.done) return old;
  if (!actionNames.includes(cmd)) return select(old, cmd);
  if (!can(old, cmd)) return old;
  const alarm = danger(old);
  const r = {
    ...old,
    turns: old.turns + 1,
    guard: Math.max(0, old.guard - 1),
    stagger: Math.max(0, old.stagger - 1),
    recovery: Math.max(0, old.recovery - 1),
    stamina: old.stamina - energy(old, cmd),
    notice: '',
    flash: { cmd, from: old.at },
  };
  if (Object.hasOwn(dirs, cmd) || cmd === 'dash') {
    walk(r, cmd === 'dash' ? r.dir : cmd, cmd === 'dash');
    if (cmd !== 'dash') r.stamina = Math.min(12, r.stamina + 1);
    if (r.floor[r.at] === '+') {
      r.stamina = 12;
      r.hearts = Math.min(8, r.hearts + 1);
      r.notice = 'A seat by the fountain. You have recovered your breath.';
    } else if (r.at === old.at && cmd !== 'dash')
      r.notice = 'You cannot step there. Aim at the square to inspect it.';
  } else if (cmd === 'rest') {
    r.stamina = Math.min(12, r.stamina + 4);
    r.notice = 'You wait for a beat and catch your breath.';
  } else if (cmd === 'guard') {
    r.guard = 2;
    r.notice = 'Guard raised for two beats.';
  } else {
    const heavy = cmd === 'press';
    const flight = trace(r, heavy);
    const before = phase(r);
    if (r.aim !== r.at) r.dir = side(r.at, r.aim);
    r.recovery = tools[r.tool].recovery;
    r.guard = Math.max(r.guard, flight.guard);
    const change = alter(r, heavy, flight);
    if (dry(r.floor, flight.move)) r.at = flight.move;
    if (before === 'bells') ringBell(r, flight.cells);
    if (before === 'wheel') drive(r, heavy, flight);
    r.flash = { ...r.flash, ...flight, ...change, aim: old.aim, sleeve: r.sleeve, tool: r.tool };
    if (r.lock && !targets(r).includes(r.aim)) r.aim = targets(r)[0];
  }
  if (!r.hp) {
    r.done = 'restored';
    r.notice = gardens[r.garden].after;
    return r;
  }
  if (alarm.left === 1 && !old.stagger && !r.stagger && alarm.tiles.includes(r.at)) {
    r.flash.surge = alarm.tiles;
    if (cmd === 'guard') {
      r.stagger = 4;
      r.stamina = 12;
      r.parries++;
      r.flash.parry = true;
      r.notice = 'Perfect guard. The wheel stalls and your breath returns.';
    } else if (r.guard || cmd === 'dash') {
      r.blocked++;
      r.notice = cmd === 'dash' ? 'You slip past the surge.' : 'Your guard held.';
    } else {
      r.chain = 0;
      r.spill++;
      r.hearts--;
      r.flash.splash = true;
      r.notice = 'A surge caught you. Step off the striped stones or guard on the last beat.';
    }
  }
  if (!r.hearts || (r.mode === 1 && r.turns >= 320) || r.turns >= 1200) {
    r.done = 'again';
    r.notice = !r.hearts
      ? 'The keeper draws the shutters. Come back with a full flask.'
      : 'The keeper has ended this shift. Your best round is safe.';
  }
  return r;
}
