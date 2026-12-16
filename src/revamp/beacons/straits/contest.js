import { coloursOf, duties, sweep, stride, touch, prep, circuit } from './footwork.js';
import { athletes, autofill } from '../athletes.js';
import { course, distance, offsets } from './coast.js';
import { conditions, affinity, grounds } from './briefing.js';
import { boardCar, connection, handOver, tripOrder } from './transit.js';
import { crossing } from './crossings.js';
import { forward, quick, slowed, courseHeading } from './navigate.js';

export const roles = [
  'Sprints last two extra beats.',
  'Add four effort while holding your own post.',
  'Restore two stamina when first collecting or delivering a load.',
  'Each skill comes back two beats sooner.',
  'Add three effort when a teammate is nearby, or in a duel.',
];
export const plans = ['Spread out', 'Follow the call', 'Protect our posts', 'Help the pilot'];
export const clockModes = ['Turns', 'Live', 'Crew guide'];
export const peaceful = (mode) => mode === 'aid' || mode === 'redress' || mode === 'works';
export const building = (mode) => mode === 'redress' || mode === 'works';
const stateFor = (id, side, pos, slot, mode) => ({
  id,
  side,
  slot,
  pos,
  from: pos,
  dir: side ? 2 : 0,
  cargo: building(mode) ? slot % 3 : -1,
  energy: athletes[id].capacity,
  cd: [0, 0, 0, 0],
  surge: 0,
  power: 0,
  duration: 0,
  rig: 0,
  delay: 0,
  work: 0,
  steps: 0,
  tags: 0,
});
export function startRun({
  district,
  mode,
  size,
  picks,
  seed,
  week,
  season,
  rival,
  club,
  rating = 0,
  level = 0,
  bonus = 0,
  bracket = false,
}) {
  const b = course(district);
  size = mode === 'race' ? 1 : size;
  const team = autofill(size === 5 ? 'large' : 'small', picks.slice(0, size), [], seed);
  const squad = size === 1 ? [team[0], team[3]] : team;
  const crew = squad.slice(0, peaceful(mode) ? size : size * 2).map((id, i) => {
    const side = Number(i >= size),
      slot = i % size;
    return stateFor(id, side, b.home[side][slot], slot, mode);
  });
  const clock = {
    aid: size === 1 ? 134 : 69,
    redress: size === 1 ? 112 : 55,
    works: size === 1 ? 108 : 54,
    relay: 54,
    race: 88,
  };
  const g = {
    district,
    mode,
    seed,
    week,
    season,
    club,
    rival,
    size,
    crew,
    limit: clock[mode] + bonus,
    rating,
    level,
    bracket,
    tick: 0,
    pilot: 0,
    plan: 0,
    points: [0, 0],
    claim: [-1, -1, -1],
    call: seed % 3,
    target: null,
    answered: 0,
    accurate: 0,
    notice: '',
    shortcuts: 0,
    finished: false,
    winner: null,
    events: [],
    wind: 0,
    rough: false,
    rideSlot: -1,
    rideFrom: 0.5,
    rideTo: 0.5,
    trip: null,
    delivered: null,
  };
  for (const a of crew) prep(g, a);
  const { wind, rough } = conditions(g);
  return { ...g, wind, rough };
}
const raceMark = (a, count) => (a.side ? 2 - count : count);
export function orders(g, a = g.crew[g.pilot]) {
  const b = course(g.district),
    { mode, points, claim } = g,
    home = b.home[a.side][0];
  const letter = tripOrder(g, a);
  if (letter) return letter;
  if (mode === 'race') {
    const mark = raceMark(a, points[a.side]);
    return points[a.side] >= 3
      ? { target: home, label: 'Bring the pennant home' }
      : { target: b.marks[mark], label: 'Touch post ' + (mark + 1) };
  }
  if (mode === 'aid' && a.cargo >= 0)
    return { target: home, label: 'Return pack ' + (a.cargo + 1) + ' to the gold diamond' };
  if (building(mode) && a.cargo < 0)
    return { target: home, label: 'Get a new bundle at the gold diamond' };
  const choices = b.marks.map((target, index) => ({
    target,
    index,
    dist: distance(a.pos, target),
  }));
  if (mode === 'relay') {
    if (a.duty === 5) return { target: home, label: 'Hold at home' };
    const duty = a.duty || 0;
    const rotate = duty === 4 || (!duty && !a.slot && g.size >= 3 && (a.side || g.plan === 0));
    const mark = rotate
      ? circuit(g, a, choices)
      : duty
        ? choices[duty - 1]
        : choices.sort((x, y) => attention(g, a, y) - attention(g, a, x))[0];
    return {
      ...mark,
      label: (claim[mark.index] === a.side ? 'Hold' : 'Take') + ' post ' + (mark.index + 1),
    };
  }
  const todo = choices.filter(
    (x) => claim[x.index] === -1 && !g.crew.some((q) => mode === 'aid' && q.cargo === x.index)
  );
  if (!todo.length) return { target: home, label: 'Wait at home for the last pack' };
  const mark = todo.sort((x, y) => priority(g, a, y) - priority(g, a, x))[0];
  return {
    ...mark,
    label: (mode === 'aid' ? 'Collect pack ' : 'Fit a bundle at post ') + (mark.index + 1),
  };
}
function priority(g, a, { dist, index }) {
  const own = a.slot % 3,
    nearer = g.crew.some(
      (q) => q !== a && q.slot % 3 === index && (g.mode === 'aid' ? q.cargo < 0 : q.cargo >= 0)
    );
  return -dist + (own === index ? 25 : 0) - (nearer ? 12 : 0);
}
function attention(g, a, { dist, index, target }) {
  const club = a.side ? g.rival : g.club,
    marked = g.call === index,
    owned = g.claim[index] === a.side;
  const plan = a.side ? [2, 1, 0, 3][club] : g.plan;
  const own = (a.side ? 2 : 0) + (a.side ? -1 : 1) * a.slot;
  const nearby = g.crew.filter((q) => q !== a && distance(q.pos, target) <= 2);
  const help = nearby.filter((q) => q.side === a.side).length,
    opposition = nearby.length - help;
  const pressure = opposition > help;
  const guard = (own + 6) % 3 === index;
  let value = Number(guard) * (plan === 0 ? 25 : 12) - dist * 0.85;
  if (marked) value += plan === 1 ? 26 : 5;
  if (!((a.lap || 0) & (1 << index))) value += Math.min(15, a.hold || 0);
  if (a.side && g.rating > 0 && g.tick % 9 >= 6 && index === (g.call + 1) % 3) value += 10;
  if (!owned) value += 7;
  if (owned && pressure) value += plan === 2 ? 18 : 8;
  if (a.side && g.rating === 2 && !owned && !opposition) value += 7;
  if (plan === 3 && a.slot > 0)
    value += Math.max(0, 12 - distance(g.crew[a.side ? g.size : g.pilot].pos, target));
  if (help >= 2) value -= 17;
  if (dist === 0 && pressure) value += 5;
  return value;
}

export function explainSkill(id, k) {
  const { fx } = athletes[id].skills[k];
  const items = [];
  if (fx.sprint) items.push(fx.sprint + (athletes[id].role === 0 ? 2 : 0) + ' fast beats');
  if (fx.power)
    items.push(
      '+' + fx.power + ' effort and protection from slow ground for ' + fx.duration + ' beats'
    );
  if (fx.restore) items.push('+' + fx.restore + ' stamina');
  if (fx.reset != null) items.push('ready skill ' + (fx.reset + 1));
  if (fx.refresh) items.push('ready the first three skills');
  if (fx.restock) items.push('refill stamina and clear the delay');
  if (fx.share) items.push(fx.share >= 30 ? 'whole crew' : 'share within ' + fx.share + ' squares');
  return items.join(' · ');
}
function usable(a, k) {
  const skill = athletes[a.id].skills[k];
  return skill && a.cd[k] === 0 && a.energy >= skill.cost;
}
function performSkill(g, a, k) {
  if (!usable(a, k)) return false;
  const person = athletes[a.id],
    { fx, cost, cd } = person.skills[k];
  a.energy -= cost;
  a.cd[k] = cd - (person.role === 3 ? 2 : 0);
  for (const q of g.crew) {
    if (
      q !== a &&
      !(q.side === a.side && fx.share && (fx.share >= 30 || distance(q.pos, a.pos) <= fx.share))
    )
      continue;
    if (fx.sprint) {
      q.surge = Math.max(q.surge, fx.sprint + (athletes[q.id].role === 0 ? 2 : 0));
      q.delay = 0;
    }
    if (fx.power) {
      q.power = Math.max(q.power, fx.power);
      q.duration = Math.max(q.duration, fx.duration);
      q.delay = 0;
    }
    if (fx.restore) q.energy = Math.min(athletes[q.id].capacity, q.energy + fx.restore);
    if (fx.restock) {
      q.energy = athletes[q.id].capacity;
      q.delay = 0;
    }
    if (fx.reset != null) q.cd[fx.reset] = 0;
    if (fx.refresh) q.cd.fill(0, 0, 3);
  }
  return true;
}
function copy(g) {
  return {
    ...g,
    crew: g.crew.map((a) => ({ ...a, cd: [...a.cd] })),
    points: [...g.points],
    claim: [...g.claim],
    events: [...g.events],
  };
}
// Cards are instant actions, even in turn mode. Moving is the only clock.
export function command(g, kind, value) {
  if (g.finished) return g;
  if (kind === 'pilot' && Number.isInteger(value) && value >= 0 && value < g.size)
    return {
      ...g,
      pilot: value,
      target: null,
      notice: 'You have the controls for ' + athletes[g.crew[value].id].name + '.',
    };
  if (kind === 'duty' && Number.isInteger(value) && duties[value] && g.mode === 'relay') {
    const h = copy(g);
    h.crew[h.pilot].duty = value;
    return { ...h, notice: duties[value], target: null };
  }
  if (kind === 'plan' && plans[value])
    return { ...g, plan: value, notice: 'Crew order · ' + plans[value] };
  if (kind === 'target' && (value === null || course(g.district).open.has(value)))
    return { ...g, target: value, notice: '' };
  const next = copy(g),
    a = next.crew[g.pilot],
    b = course(g.district);
  if (kind === 'skill' && Number.isInteger(value) && performSkill(next, a, value)) {
    const skill = athletes[a.id].skills[value];
    next.notice = skill.name + ' · ' + explainSkill(a.id, value) + '.';
  } else if (kind === 'rig' && a.energy >= 2 && !a.rig) {
    a.energy -= 2;
    a.rig = b.d.region ? 4 : 3;
    a.delay = 0;
    next.notice = grounds[b.d.region][5];
  } else if (
    kind === 'cut' &&
    !g.trip &&
    g.delivered == null &&
    g.clean !== false &&
    g.mode !== 'redress' &&
    !g.bracket &&
    g.shortcuts === 0
  ) {
    a.surge = Math.max(a.surge, 6);
    a.delay = 0;
    next.shortcuts = 1;
    next.notice = 'Six fast beats. Restore the closed lane after this run.';
  } else return g;
  return next;
}
function coach(g, a, goal) {
  const distanceLeft = distance(goal, a.pos);
  const level = a.side ? g.rating : 1;
  // Club captains save their finishing skill for a close race or a busy ring.
  const race = g.mode === 'race',
    close = g.limit - g.tick < 12;
  const decision = (g.tick + a.slot * 3 + g.seed) % [5, 3, 2][level] === 0;
  if (!decision || (!level && g.tick < 4)) return;
  if (
    usable(a, 2) &&
    (a.energy < 3 || (g.size > 1 && g.crew.some((q) => q.side === a.side && q.energy < 2)))
  ) {
    performSkill(g, a, 2);
    return;
  }
  if (
    level > 0 &&
    usable(a, 3) &&
    (close || (race && g.points[a.side] >= 2) || (!race && distanceLeft <= 1 && g.tick > 11))
  ) {
    performSkill(g, a, 3);
    return;
  }
  if ((distanceLeft > 3 || a.delay) && !a.surge && usable(a, 0)) {
    performSkill(g, a, 0);
    return;
  }
  if (g.mode === 'relay' && distanceLeft < 2 && usable(a, 1) && !a.duration) {
    performSkill(g, a, 1);
    return;
  }
  if (level > 0 && a.energy >= 3 && !a.rig && g.rough && distanceLeft > 4) {
    a.energy -= 2;
    a.rig = 3;
    a.delay = 0;
  }
}
function report(g, label) {
  g.events.unshift({ tick: g.tick + 1, label });
  if (g.events.length > 6) g.events.length = 6;
}
function token(g, a) {
  const b = course(g.district),
    i = b.marks.indexOf(a.pos),
    home = a.pos === b.home[a.side][0];
  const role = athletes[a.id].role;
  if (i >= 0) {
    const bonus = touch(g, a, i);
    if (bonus) {
      g.points[a.side] += bonus;
      report(g, athletes[a.id].name + ' completed a lap. +' + bonus + ' points.');
    }
  }
  if (i >= 0 && !a.side && g.services?.includes(0))
    a.energy = Math.min(athletes[a.id].capacity, a.energy + 2);
  function credit(text) {
    a.tags++;
    g.points[a.side]++;
    if (role === 2) a.energy = Math.min(athletes[a.id].capacity, a.energy + 2);
    report(g, athletes[a.id].name + ' ' + text);
  }
  if (g.mode === 'aid') {
    if (home && a.cargo !== -1) {
      g.claim[a.cargo] = a.side;
      credit('brought pack ' + (a.cargo + 1) + ' home.');
      a.cargo = -1;
    } else if (i >= 0 && g.claim[i] < 0 && a.cargo === -1 && !g.crew.some((q) => q.cargo === i)) {
      a.cargo = i;
      report(g, athletes[a.id].name + ' has pack ' + (i + 1) + '.');
      if (role === 2) a.energy = Math.min(athletes[a.id].capacity, a.energy + 2);
    }
  } else if (building(g.mode)) {
    if (home && a.cargo === -1) a.cargo = 0;
    else if (i >= 0 && a.cargo >= 0 && g.claim[i] < 0) {
      a.cargo = -1;
      g.claim[i] = 0;
      credit('finished work at post ' + (i + 1) + '.');
    }
  } else if (g.mode === 'race') {
    const n = g.points[a.side];
    if (n === 3 && home) credit('crossed the finish.');
    if (n < 3 && i === raceMark(a, n)) credit('touched post ' + (i + 1) + '.');
  }
}
function move(g, a, goal, heading, guided) {
  const b = course(g.district);
  a.from = a.pos;
  a.via = null;
  a.bump = null;
  if (a.delay) {
    a.delay--;
    return;
  }
  let allowance = a.surge > 0 ? 2 : 1;
  for (let k = 0; k < allowance; k++) {
    const dir = guided ? courseHeading(g, a, goal) : heading;
    if (dir == null || !Number.isInteger(dir) || dir < 0 || dir > 3) break;
    const n = forward(g, a, dir);
    if (n == null) {
      if (!k) a.bump = dir;
      if (a === g.crew[g.pilot]) g.notice = 'A bank blocks this route. Choose another square.';
      break;
    }
    if (k) a.via = a.pos;
    const ride = !k && sweep(g, a, dir);
    if (!k && (quick(g, a, a.pos, dir) || ride)) allowance = 2;
    const covered = b.d.region === 2 && (a.meter || 0) > 0;
    stride(g, a, dir, a.pos, n, ride);
    a.dir = dir;
    if (n - a.pos !== offsets[dir]) a.rig = 0;
    a.steps++;
    a.pos = n;
    if (n === b.home[a.side][0]) a.energy = athletes[a.id].capacity;
    token(g, a);
    if (!covered && slowed(g, a, n)) {
      if (a.shelter > 0) a.shelter--;
      else {
        a.delay = 1;
        break;
      }
    }
    // Stop on the requested landing. A quick strip may never skip a handoff.
    if (n === goal || b.marks.includes(n) || n === b.home[a.side][0]) break;
  }
}
export function effort(g, a, i) {
  const d = distance(a.pos, course(g.district).marks[i]);
  if (d > 1) return 0;
  const role = athletes[a.id].role;
  const team =
    role === 4 &&
    (g.size === 1 ||
      g.crew.some((q) => q !== a && q.side === a.side && distance(q.pos, a.pos) <= 3));
  const m = affinity(g, a, i).multiplier;
  const strength =
    10 * m +
    (coloursOf(g, a) === 2 && g.claim[i] === a.side ? 2 : 0) +
    (role === 1 && g.claim[i] === a.side ? 4 : 0) +
    (team ? 3 : 0) +
    (a.duration ? a.power : 0);
  return Math.round(strength * (d === 0 ? 1 : 0.42));
}
function relay(g) {
  for (let i = 0; i < 3; i++) {
    const total = [0, 0];
    for (const a of g.crew) {
      const power = effort(g, a, i);
      total[a.side] += power;
      if (power) a.work++;
    }
    const win = total[0] === total[1] ? g.claim[i] : Number(total[1] > total[0]);
    if (win < 0) continue;
    if (g.claim[i] !== win) {
      g.claim[i] = win;
      report(g, (win === 0 ? 'Gold' : 'Blue') + ' raised the flag at post ' + (i + 1) + '.');
    }
    g.points[win] += 1 + Number(i === g.call);
  }
}
function finish(g) {
  const [home, away] = g.points;
  const coop = peaceful(g.mode);
  const goal = coop ? 3 : g.mode === 'race' ? 4 : Infinity;
  if (g.tick < g.limit && (Math.max(home, away) < goal || (coop && g.trip?.choice >= 0))) return;
  g.finished = true;
  g.winner = coop ? Number(home < goal) : home === away ? -1 : Number(away > home);
  // Cup dead heats are settled on possession, then on the previous call.
  if (g.winner === -1 && g.bracket) {
    const diff = g.claim.reduce((s, v) => s + (v === 0 ? 1 : v === 1 ? -1 : 0), 0);
    g.winner = diff === 0 ? g.claim[g.call] : Number(diff < 0);
    if (g.winner < 0) g.winner = 0;
  }
}
export function advanceRun(game, action = {}) {
  if (game.finished) return game;
  const g = copy(game),
    b = course(g.district);
  g.notice = '';
  g.rideSlot = -1;
  g.rideFrom = g.rideTo ?? 0.5;
  const goals = g.crew.map((a) => orders(g, a).target);
  const pilot = g.crew[g.pilot];
  const manual = !action.guide;
  if (action.dir != null || action.hold) g.target = null;
  if (g.target != null) goals[g.pilot] = g.target;
  for (const [i, a] of g.crew.entries()) if (i !== g.pilot || !manual) coach(g, a, goals[i]);
  for (const [i, a] of g.crew.entries()) {
    const steer =
      i !== g.pilot || !manual || (!action.hold && action.dir == null && g.target != null);
    if (a === pilot && a.delay) g.notice = grounds[b.d.region][1] + ' slowed you for one beat.';
    const invited = g.trip?.slot === i && !g.trip.boarded;
    const manualStep = i === g.pilot && (action.dir != null || action.hold);
    const link = invited
      ? g.trip.start
      : steer && !(i === g.pilot && g.target !== null)
        ? connection(g, a, goals[i])
        : -1;
    if (link >= 0 && !manualStep && !a.delay && boardCar(g, a, i, link)) continue;
    const target = link >= 0 && !invited ? crossing(g.district).pads[link] : goals[i];
    move(g, a, target, action.dir, steer);
    handOver(g, a, i);
  }
  if (pilot.pos === g.target && !(g.trip?.slot === g.pilot && !g.trip.boarded)) g.target = null;
  if (g.mode === 'relay') relay(g);
  g.tick++;
  for (const a of g.crew) {
    a.hold = a.pos === a.from ? (a.hold || 0) + 1 : 0;
    a.refill = Math.max(0, (a.refill || 0) - 1);
    a.cd = a.cd.map((v) => Math.max(0, v - 1));
    for (const k of ['rig', 'surge', 'duration']) if (a[k] > 0) a[k]--;
    if (!a.duration) a.power = 0;
    const favourable = affinity(g, a, g.call).multiplier;
    const every = favourable > 1 ? 4 : favourable === 1 ? 6 : 8;
    if (g.tick % every === 0) a.energy = Math.min(athletes[a.id].capacity, a.energy + 1);
  }
  finish(g);
  if (!g.finished) {
    if (g.tick % 9 === 0) g.call = (g.call + 1) % 3;
    const { wind, rough } = conditions(g);
    g.wind = wind;
    g.rough = rough;
  }
  return g;
}
