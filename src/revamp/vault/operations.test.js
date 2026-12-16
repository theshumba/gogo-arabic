import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { initial, enter, tick } from './engine.js';
import {
  office,
  loadOffice,
  surge,
  act,
  atGoal,
  launch,
  keyFor,
  buy,
  equip,
  leaderBoard,
} from './operation.js';
import {
  governors,
  stepsFor,
  routes,
  buildRoom,
  start,
  stations,
  halls,
  path,
  goal,
  currentRoom,
  facing,
  angleFor,
  signals,
} from './works.js';
import { staff, sizes, outfit, jobs, safeLimit, tankSize, dodgeCost, deadline } from './shifts.js';
import {
  freshCup,
  join,
  selectWard,
  startRace,
  circuits,
  wards,
  weather,
  clubs,
  raceMove,
  readCup,
  resign,
  steer,
  stationed,
  question,
  limit,
} from './contests.js';

const clone = (s) => JSON.parse(JSON.stringify(s));
function begin(delta = {}) {
  const s = office();
  Object.assign(s.config, delta);
  return launch(s);
}
function play(s) {
  for (let i = 0; i < 300 && !s.active.done; i++) {
    const r = s.active,
      warning = surge(r);
    let move;
    if (warning.remaining === 1 && !warning.blocked && r.stamina) move = 'guard';
    // Keep one stamina in reserve for a guard after a two-point press.
    else if (r.stamina < 3) move = 'rest';
    else if (!atGoal(r)) move = facing(path(currentRoom(r).open, r.pos, goal(r))[0] - r.pos);
    else if (!r.hall) move = r.angle === angleFor(r) ? 'press' : 'tap';
    else move = signals(r)[r.progress];
    s = act(s, move);
  }
  return s;
}

it('every seeded plan leaves every valve and governor platform reachable', () => {
  expect(routes).toHaveLength(120);
  expect(new Set(routes.map((r) => r.name)).size).toBe(120);
  for (const r of routes)
    for (let i = 0; i < 8; i++)
      for (let hall = 0; hall < 3; hall++) {
        const map = buildRoom(r.id, i, hall);
        if (
          !map.open.has(start) ||
          !stations.every((v) => map.open.has(v.pos) && map.open.has(v.deck))
        )
          throw Error('No path to station ' + r.id + '/' + i + '/' + hall);
      }
  expect([...stations, ...jobs].every((v) => WORDS[v.word]?.ar)).toBe(true);
  expect(halls.every((row) => WORDS[row[2]]?.ar)).toBe(true);
});
it('machines vary by real surge, pattern and stage behaviour and all can be solved before their deadlines', () => {
  const signature = (g) =>
    [
      g.shape,
      g.fault === 0 ? 'clockwise' : g.fault === 2 ? 'opposite' : 'hold',
      ...[0, 1, 2].map((n) => stepsFor(g, n).join()),
    ].join('/');
  expect(new Set(governors.map(signature)).size).toBe(160);
  for (let n = 0; n < 480; n++) {
    const s = play(
      begin({ course: n % 120, machine: n % 160, size: sizes[n % 3], variant: n % 8, calm: false })
    );
    if (s.active.done !== 'Restored') throw Error('Unsolved operation ' + n);
    if (s.active.perfect !== 5 || s.active.spills !== 0 || s.active.safety <= 0)
      throw Error('Faulty chain ' + n);
  }
}, 20000);
it('retains old journeys, active turns and completed records, rejects damaged save data', () => {
  const base = initial();
  expect(loadOffice(base)).toEqual(office());
  const ops = act(begin(), 'up');
  const legacy = tick(enter({ ...base, ops }), 'up');
  expect(loadOffice(clone(legacy))).toEqual(ops);
  const broken = clone(legacy);
  broken.ops.active.pos = -1;
  expect(loadOffice(broken).active).toBeNull();
  const s = play(ops);
  expect(loadOffice({ ops: clone(s) })).toEqual(s);
  expect(act(s, 'rest')).toBe(s);
  expect(s.fixes).toBe(1);
  expect(s.bolts).toBe(3);
  expect(s.owned).toHaveLength(1);
  const key = keyFor(s.active);
  expect(s.best[key]).toBe(s.active.beats);
  expect(leaderBoard(s, 0)[0].key).toBe(key);
  const next = play(launch({ ...s, active: null }));
  expect(next.owned).toHaveLength(1);
  expect(next.stamp).toEqual([0]);
  expect(next.best[key]).toBeLessThanOrEqual(s.best[key]);
});
it('staff have unique people and squares, and shift choices directly affect support', () => {
  for (const size of sizes) {
    const s = begin({ size }),
      workers = staff(s.config);
    expect(workers.length + 1).toBe(size);
    expect(new Set(workers.map((w) => w.person)).size).toBe(size - 1);
    expect(new Set(workers.map((w) => w.pos)).size).toBe(size - 1);
  }
  let s = begin({ size: 40, duty: [2, 2, 2, 2] });
  for (let i = 0; i < 9; i++) s = act(s, 'rest');
  expect(s.active.jobs).toEqual([35, 35, 100, 35]);
  expect(act(s, 'crew1')).toBe(s);
  const after = act(s, 'crew2');
  expect(atGoal(after.active)).toBe(true);
  expect(after.active.jobs[2]).toBeLessThan(100);
  expect(after.active.calls).toBe(1);
});
it('kit and leader choices alter the game and obey the fixed price and two item limit', () => {
  const base = office();
  expect(buy(base, 1)).toBe(base);
  let s = { ...base, bolts: outfit.length * 6 };
  for (let i = 0; i < outfit.length; i++) s = buy(s, i);
  expect(s.bolts).toBe(0);
  s = equip(equip(equip(s, 2), 1), 7);
  expect(s.config.kit).toEqual([1, 7]);
  const r = launch(s).active;
  expect(deadline(r)).toBe(98);
  expect(tankSize(r)).toBe(12);
  expect(safeLimit(begin({ leader: 3 }).active)).toBe(8);
  expect(dodgeCost(begin({ leader: 2 }).active)).toBe(1);
  expect(surge(begin({ leader: 1 }).active).interval).toBe(10);
});
it('last-beat guard parries, dodging clears water, a miss loses safety and a wrong signal breaks the chain', () => {
  const s = begin();
  s.active.turn = 9;
  s.active.pos = [...surge(s.active).footprint][0];
  const hit = act(s, 'rest').active;
  expect(hit.spills).toBe(1);
  expect(hit.safety).toBe(s.active.safety - 1);
  const guard = act(s, 'guard').active;
  expect(guard.parries).toBe(1);
  expect(guard.stun).toBeGreaterThan(0);
  const dodge = act(s, 'dash').active;
  expect(dodge.spills).toBe(0);
  const pattern = begin();
  pattern.active.hall = 2;
  pattern.active.pos = goal(pattern.active);
  const first = act(pattern, 'tap');
  expect(first.active.chain).toBe(1);
  const bad = act(first, 'press');
  expect(bad.active.chain).toBe(0);
  expect(act(act(first, 'tap'), 'press').active.stun).toBe(4);
});
it('calm play has no tide deadline and timed play ends without a reward when time runs out', () => {
  for (const calm of [true, false]) {
    let s = begin({ calm });
    s.active.turn = deadline(s.active) - 1;
    s = act(s, 'rest');
    expect(s.active.done).toBe(calm ? '' : 'Try again');
    expect(s.bolts).toBe(0);
    expect(s.fixes).toBe(0);
  }
});

function guide(cup) {
  for (let i = 0; i < limit && !cup.race.done; i++) {
    const r = cup.race;
    const q = question(r);
    const signal = ['tap', 'press', 'guard'][q.choices.indexOf(q.id)];
    const brace = wards[r.id].kind !== 2 && weather(r).remaining === 1;
    cup = raceMove(cup, stationed(r) ? signal : brace ? 'guard' : steer(r));
  }
  return cup;
}
it('clubs are opt-in. Leaving mid-race gives neither side territory', () => {
  const cup = freshCup();
  expect(startRace(cup)).toBe(cup);
  const active = startRace(join(cup, 0));
  expect(selectWard(active, 2)).toBe(active);
  expect(readCup(clone(active))).toEqual(active);
  expect(join(active, 2)).toBe(active);
  expect(resign(active)).toEqual(cup);
});
it('guided travel and correct Arabic signals can win all 18 sites for each club', () => {
  expect(wards).toHaveLength(18);
  for (const c of circuits)
    expect(c.words.every((id) => WORDS[id]?.ar && WORDS[id]?.en)).toBe(true);
  for (const i of clubs.keys()) {
    let cup = join(freshCup(), i);
    for (const w of wards) {
      cup = guide(startRace(selectWard(cup, w.id)));
      expect(cup.race.done).toBe('Route secured');
      expect(cup.race.correct).toBe(3);
      expect(cup.owners[w.id]).toBe(i);
      expect(cup.records[w.id + '/0']).toBe(cup.race.beats);
      expect(raceMove(cup, 'up')).toBe(cup);
      cup = { ...cup, race: null };
    }
    expect(cup.wins).toBe(18);
    expect(new Set(cup.owners)).toEqual(new Set([i]));
  }
});
it('an unattended defence goes to the other club. A wrong reading costs a beat and a boost takes time to recharge', () => {
  let cup = startRace(join(freshCup(), 0));
  for (let i = 0; i < limit && !cup.race.done; i++) cup = raceMove(cup, 'rest');
  expect(cup.race.done).toBe('Rival takes the route');
  expect(cup.owners[0]).toBe(cup.race.rival);
  cup = raceMove(startRace(join(freshCup(), 0)), 'dash');
  expect(cup.race.player.boost).toBe(7);
  expect(raceMove(cup, 'dash')).toBe(cup);
  for (let n = 0; n < 50 && !stationed(cup.race); n++)
    cup = raceMove(cup, weather(cup.race).remaining === 1 ? 'guard' : steer(cup.race));
  const q = question(cup.race),
    wrong = ['tap', 'press', 'guard'][q.choices.findIndex((id) => id !== q.id)];
  const after = raceMove(cup, wrong);
  expect(after.race.beats).toBe(cup.race.beats + 1);
  expect(after.race.slips).toBe(1);
  expect(after.race.player.score).toBe(0);
});
