// Offer one possible step. This is also a check that every room can be
// played with its own tool. A suggested path is never applied to a save.
import { tools, sleeves } from './tools.js';
import { aimTip, can, danger, phase, step, nextBell } from './round.js';
import { trace } from './flight.js';
import { hub, bells, dirs, gap, point, dry, add } from './floor.js';
function path(r, target, heavy) {
  const positions = new Map([[r.at, []]]);
  const distance = tools[r.tool].reach;
  for (const [at, way] of positions) {
    if (
      gap(at, target) <= distance &&
      trace({ ...r, at, aim: target }, heavy).cells.includes(target)
    )
      return way;
    const choices = Object.keys(dirs).sort(
      (a, b) => gap(add(at, ...dirs[a]), target) - gap(add(at, ...dirs[b]), target)
    );
    for (const key of choices) {
      const [x, y] = dirs[key];
      let n = add(at, x, y);
      if (!dry(r.floor, n)) continue;
      if (r.floor[n] === 'i' && dry(r.floor, add(n, x, y))) n = add(n, x, y);
      if (!positions.has(n)) positions.set(n, [...way, key]);
    }
  }
  return null;
}
export const coordinate = (n) => {
  const [x, y] = point(n);
  return String.fromCharCode(65 + x) + (y + 1);
};
export function advice(r) {
  if (!r || r.done) return null;
  const alarm = danger(r),
    wave = alarm.left === 1 && !r.stagger;
  const watch = (cmd, text, target) => {
    const next = step(r, cmd);
    if (wave && next.turns !== r.turns && next.spill > r.spill && can(r, 'guard'))
      return {
        cmd: 'guard',
        text: 'Guard now. A surge will reach you on this beat.',
        target: r.at,
      };
    return { cmd, text, target };
  };
  const area = phase(r);
  const target =
    area === 'floor'
      ? r.aim && r.pending.includes(r.aim)
        ? r.aim
        : r.pending[0]
      : area === 'bells'
        ? nextBell(r)
        : hub;
  const tip = aimTip(r);
  const heavy = area === 'floor' ? tip[0] === 'Ice' : area === 'wheel' && r.chain >= 2;
  const destination =
    area === 'floor' ? tip[0] : area === 'wheel' ? 'Wheel' : 'Bell ' + (bells.indexOf(target) + 1);
  const way = path(r, target, heavy);
  if (!way) {
    const swap = r.tool === 10 ? 11 : 10;
    return {
      cmd: 'tool@' + swap,
      text: 'Switch to the ' + tools[swap].name.toLowerCase() + ' to get over the wall.',
      target,
    };
  }
  if (way.length)
    return watch(
      way[0],
      'Move ' +
        way[0] +
        ' to reach ' +
        destination.toLowerCase() +
        ' at ' +
        coordinate(target) +
        '.',
      target
    );
  if (r.aim !== target)
    return {
      cmd: 'aim@' + target,
      text: 'Aim at ' + destination.toLowerCase() + ' on ' + coordinate(target) + '.',
      target,
    };
  if (area === 'floor' && tip[1] !== sleeves[r.sleeve].name) {
    const sleeve = sleeves.find((t) => t.name === tip[1]);
    return { cmd: 'sleeve@' + sleeve.id, text: 'Choose ' + tip[1] + '. ' + tip[2], target };
  }
  const cmd = heavy ? 'press' : 'tap';
  if (!can(r, cmd))
    return watch(
      'rest',
      r.recovery ? 'Wait while the tool resets.' : 'Rest to regain stamina.',
      target
    );
  return watch(
    cmd,
    (heavy ? 'Heavy' : 'Light') +
      ' stroke on ' +
      destination.toLowerCase() +
      ' at ' +
      coordinate(target) +
      '.',
    target
  );
}
