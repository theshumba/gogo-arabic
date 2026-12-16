import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { neighbours } from '../town/town.js';
import { office, configFor, loadOffice } from './operation.js';
import { court, plates, approach, workerHome } from './headworks.js';
import { routes, start, stride, xy } from './works.js';
import { staff, tankSize } from './shifts.js';
import { commissions } from './commissions.js';
import { seals, seal } from './inspections.js';
import { systems, possible, prepare, solve, transform, equal } from './mechanisms.js';
import {
  rules,
  guidance,
  location,
  wave,
  solution,
  limit,
  timedLimit,
  cooldown,
  overdrive,
} from './fieldRules.js';
import { startJob, beat, walkStep, blocked, traceJob } from './service.js';
import { dispatch, districts, eventCount, benefitAt } from './events.js';
import {
  circuits,
  captains,
  entry,
  standing,
  runRival,
  rank,
  heat,
  raceValid,
} from './championships.js';
import { ledger, readLedger, enlist, release, order, choose, benefits } from './dockets.js';
import { drills, preferred, underway } from './teamwork.js';
import { fairOrder, stagesFor, honours, fairSupport } from './fairRuns.js';
import {
  assign,
  rehearse,
  model,
  topicOf,
  training,
  preview,
  explain,
  report,
  readSchool,
} from './coach.js';
import { padAction, repeat } from './deckInput.js';

const officeBoard = () => ({ ...office(), headworks: ledger() });
const options = (machine, override) => ({ ...configFor(), machine, ...override });
const open = (machine, override) => startJob(options(machine, override));
function correct(r, inspect = false) {
  if (inspect && r.phase === 2 && !r.monitor) return 'inspect';
  const move = guidance(r).action;
  return move === 'walk' ? walkStep(r) : move;
}
function finish(config, inspect = false) {
  let r = startJob(config);
  for (let n = 0; !r.done && n < 520; n++) {
    const next = beat(r, correct(r, inspect));
    if (next === r) throw Error('Stuck on ' + config.machine + ' after ' + r.record);
    r = next;
  }
  return r;
}
function complete(s, inspect = false) {
  for (let n = 0; !s.headworks.active.done && n < 520; n++)
    s = order(s, correct(s.headworks.active, inspect));
  expect(s.headworks.active.done).toBe('Restored');
  return s;
}
function reopen(s) {
  const o = loadOffice(JSON.parse(JSON.stringify({ ops: s })));
  return { ...o, headworks: readLedger(o) };
}
function atPlate(machine, overrides = {}) {
  const r = { ...open(machine), ...overrides };
  return { ...r, pos: location(r).pos };
}

it('links 160 requested final settings to distinct reachable inspection challenges and real bilingual tickets', () => {
  expect(commissions).toHaveLength(160);
  expect(new Set(commissions.map((x) => x.name)).size).toBe(160);
  expect(new Set(commissions.map((x) => x.issue)).size).toBe(160);
  expect(
    new Set(commissions.map((x) => [x.shape, x.goal, seals[x.id].target].join('/'))).size
  ).toBe(160);
  expect(rules).toHaveLength(16);
  const states = systems.map((s, i) => {
    expect(WORDS[s.word]?.ar).toBeTruthy();
    const tree = possible(i);
    for (const { dial } of tree) {
      const moves = solve(i, dial, s.base);
      expect(moves.reduce((v, a) => transform(i, v, a), dial)).toEqual(s.base);
    }
    return tree;
  });
  for (const c of commissions) {
    const q = seals[c.id];
    expect(q.answers[q.index]).toBe(q.word);
    expect(new Set(q.answers.map((k) => WORDS[k]?.ar)).size).toBe(3);
    expect(new Set(q.answers.map((k) => WORDS[k]?.en)).size).toBe(3);
    for (const k of q.answers) expect(WORDS[k]?.tr).toBeTruthy();
    expect(states[c.shape].some((x) => equal(x.dial, c.goal))).toBe(true);
    expect(solve(c.shape, q.target, c.goal).length).toBeGreaterThan(1);
    expect(solve(c.shape, prepare(c.shape, c.goal, 2, 37), c.goal)).toHaveLength(2);
  }
});
it('connects marked plates on 120 routes in all three rooms and all eight layouts with a place for every worker', () => {
  expect(routes).toHaveLength(120);
  const tiles = Array.from({ length: 39 }, (_, i) => workerHome(i));
  expect(new Set(tiles).size).toBe(39);
  for (const course of routes.keys()) {
    const plans = new Set();
    for (let variant = 0; variant < 8; variant++) {
      const c = options(0, { course, variant, size: 40 });
      for (let phase = 0; phase < 3; phase++) {
        const map = court(c, phase);
        plans.add(map.plan);
        if (!plates.every((p) => map.open.has(p)) || tiles.some((p) => map.open.has(p)))
          throw Error('Unreachable station on ' + course);
      }
    }
    expect(plans.size).toBe(8);
  }
  const c = options(4, { course: 18 });
  const path = approach(c, 1, start, plates[1]);
  expect(path.at(-1)).toBe(plates[1]);
  expect(path.every((p, i) => Object.values(stride).includes(p - (path[i - 1] ?? start)))).toBe(
    true
  );
});
it('solves each timed instrument with inspection under every bridge plan and crew size', () => {
  let count = 0;
  for (let machine = 0; machine < 160; machine++)
    for (let variant = 0; variant < 8; variant++)
      for (const size of [10, 20, 40]) {
        const c = options(machine, {
          course: (machine * 7 + variant * 19 + size) % 120,
          variant,
          size,
          leader: (variant + machine) % 4,
          calm: false,
        });
        const r = finish(c, true);
        if (
          r.done !== 'Restored' ||
          r.monitor !== 'signed' ||
          r.splits.length !== 3 ||
          r.spills ||
          r.splits.at(-1) > timedLimit(r)
        )
          throw Error(JSON.stringify({ c, record: r.record, spills: r.spills, note: r.note }));
        count++;
      }
  expect(count).toBe(3840);
}, 60000);

it('implements all sixteen working conditions at the instruments', () => {
  expect(atPlate(0).pos).toBe(plates[4]);
  const carry = beat(atPlate(10), 'tap');
  expect(carry.parts).toBe(1);
  expect(beat(carry, 'dash').parts).toBe(0);
  const hot = atPlate(20, { heat: 3 });
  expect(blocked(hot, 'tap')).toMatch(/vent/);
  expect(beat(hot, 'rest').heat).toBe(0);
  const spring = atPlate(30);
  expect(blocked(spring, 'press')).toMatch(/brake/);
  expect(blocked(beat(spring, 'guard'), 'press')).toBe('');
  const separate = atPlate(40);
  const spot = location(separate);
  expect(spot.other.pos).not.toBe(spot.pos);
  expect(blocked(separate, spot.other.handle)).toMatch(/handle/);
  const loaded = atPlate(50, { stamina: 7 });
  expect(beat(loaded, 'press').stamina).toBe(3);
  expect(beat(loaded, 'tap').stamina).toBe(8);
  const shifting = atPlate(60, { pulse: 1 });
  expect(beat(shifting, 'rest').port).toBe((shifting.port + 1) % 4);
  expect(beat(shifting, 'guard').port).toBe(shifting.port);
  const loadedRack = beat(atPlate(70), 'tap');
  expect(loadedRack.parts).toBe(2);
  expect(beat({ ...loadedRack, pos: location(loadedRack).pos }, 'tap').parts).toBe(1);
  const loose = atPlate(80);
  expect(beat(beat(loose, 'tap'), 'rest').dial).toEqual(loose.dial);
  const first = beat(atPlate(90, { pulse: 1 }), 'guard');
  expect(wave(first).echo).toBe(true);
  expect(beat(first, 'rest').wave).toBe(2);
  const dark = atPlate(100);
  expect(beat({ ...dark, pos: location(dark).other.pos }, 'tap').lit).toBe(true);
  const reverse = atPlate(110, { links: 1 });
  expect(beat(reverse, 'tap').dial).toEqual(transform(0, reverse.dial, 'press'));
  const permits = beat(atPlate(120), 'tap');
  expect(beat({ ...permits, pos: location(permits).pos }, 'tap').parts).toBe(3);
  const brake = atPlate(130);
  expect(blocked(brake, 'tap')).toMatch(/brake/);
  expect(beat(beat(brake, 'guard'), 'tap').braked).toBe(false);
  const hold = atPlate(140, { dial: [3], target: [4] });
  const checked = beat(hold, 'tap');
  expect(checked.phase).toBe(0);
  expect(beat(checked, 'guard').phase).toBe(1);
  const crossing = atPlate(150, { links: 1 });
  expect(beat(crossing, 'tap').port).toBe((crossing.port + 2) % 4);
});
it('makes guards, combos, gear, dodge, waves and failed attempts matter', () => {
  const period = atPlate(0, { pulse: 1, stamina: 5 });
  const pos = [...wave(period).cells][0];
  const splash = { ...period, pos };
  expect(beat(splash, 'rest').safety).toBe(limit(splash) - 1);
  expect(beat({ ...splash, safety: 1 }, 'rest').done).toBe('Try again');
  const parry = beat(splash, 'guard');
  expect(parry.parries).toBe(1);
  expect(parry.stun).toBe(4);
  expect(parry.stamina).toBe(7);
  const chain = atPlate(0, { chain: 2 });
  expect(beat(chain, solution(chain)[0]).top).toBe(3);
  const running = open(3, { calm: false, kit: [1, 7] });
  expect(tankSize(running)).toBe(12);
  expect(timedLimit(running)).toBe(112);
  expect(overdrive({ ...running, turn: 88 })).toBe(true);
  expect(beat({ ...running, turn: 111 }, 'rest').done).toBe('Try again');
  const walk = beat(open(2, { leader: 2 }), 'up');
  const jump = beat(walk, 'dash');
  expect(jump.dodge).toBe(1);
  expect(jump.stamina).toBe(walk.stamina - 1);
  expect(xy(jump.pos)[1]).toBeLessThan(xy(walk.pos)[1]);
});
it('gives every role active work and different small, paired and full crew tactics', () => {
  for (let leader = 0; leader < 4; leader++)
    for (const size of [10, 20, 40]) {
      const r = open(1, { leader, size });
      const team = staff(r.config);
      expect(team).toHaveLength(size - 1);
      expect(new Set(team.map((x) => neighbours[x.person].name)).size).toBe(size - 1);
      const placed = { ...r, pos: leader === 0 ? location(r).pos : r.pos, safety: 2 };
      const effect = beat(placed, 'lead');
      expect(effect.cool).toBe(cooldown(r));
      expect(blocked(effect, 'lead')).toMatch(/recovering/);
      if (!leader) expect(solution(effect)).toHaveLength(solution(r).length - 1);
      if (leader === 1) expect(effect.suppress).toBe(1);
      if (leader === 2) expect(effect.pos).toBe(location(r).pos);
      if (leader === 3) expect(effect.safety).toBe(5);
    }
  const c = open(6, { size: 20, kit: [11] });
  expect(beat(c, 'crew0').jobs[1]).toBeGreaterThanOrEqual(60);
  const big = open(6, { size: 40 });
  expect(big.jobs).toEqual([100, 100, 100, 100]);
  expect(beat(big, 'crew2').guard).toBe(2);
  let s = big;
  for (let i = 0; i < 5; i++) s = beat(s, 'relay');
  expect(s.focus).toBe(-1);
  for (let i = 0; i < 10; i++) s = beat(s, 'rest');
  expect(s.labour.every((n) => n > 0)).toBe(true);
});

it('restores a suspended ticket, protects base rewards and records one prize and new veteran per two shifts', () => {
  let s = enlist(officeBoard(), options(117));
  for (let n = 0; n < 200 && s.headworks.active.monitor !== 'reading'; n++)
    s = order(s, correct(s.headworks.active, true));
  const r = s.headworks.active;
  expect(r.monitor).toBe('reading');
  expect(blocked(r, 'rest')).toMatch(/tickets/);
  s = order(s, 'ticket' + ((seal(r).index + 1) % 3));
  expect(reopen(s)).toEqual(s);
  expect(s.headworks.active.tried).toBeGreaterThan(0);
  s = complete(s, true);
  expect(s.headworks.stamps[117]).toBe(1);
  expect(s.headworks.active.receipt.better).toBe(true);
  const prize = s.headworks.active.receipt.goods[0];
  const picked = choose(s, prize);
  expect(picked.owned).toEqual([prize]);
  expect(choose(reopen(picked), 'bolts')).toEqual(picked);
  const second = enlist(release(picked), options(117));
  expect(second.headworks.active.jobs[1]).toBe(45);
  const promoted = complete(second, true);
  expect(promoted.headworks.stamps[117]).toBe(2);
  expect(benefits(promoted.headworks, options(117)).veterans).toHaveLength(9);
  expect(promoted.stamp).toEqual([0]);
  expect(promoted.fixes).toBe(2);
  expect(promoted.headworks.total).toBe(2);
  const restored = reopen(promoted);
  expect(restored).toEqual(promoted);
  const { config, rebuilt, record } = restored.headworks.logs[0];
  expect(traceJob(config, rebuilt, record).done).toBe('Restored');
  expect(traceJob(config, rebuilt, record + 'X')).toBe(null);
  const broken = structuredClone(restored);
  broken.headworks.active.record += '!';
  broken.headworks.logs[0].config = null;
  expect(reopen(broken).headworks.active).toBe(null);
  expect(readLedger(office())).toEqual(ledger());
});
it('closes every district on each branch, links all ten local routes and rejects a stale work order', () => {
  let s = officeBoard();
  for (const area of districts) {
    const region = area.id;
    expect(WORDS[area.word].ar).toBeTruthy();
    for (let round = 0; round < 3; round++) {
      const c = options(0, { calm: false });
      const win = dispatch(s.headworks, region, round % 2, c);
      const other = dispatch(s.headworks, region, 1 - (round % 2), c);
      expect(finish(other).done).toBe('Restored');
      s = release(reopen(complete(enlist(s, win))));
      expect(enlist(s, win)).toBe(s);
    }
    expect(dispatch(s.headworks, region, 0, s.config)).toBe(null);
    for (let n = 0; n < 10; n++)
      expect(benefitAt(s.headworks, region * 10 + n)).toEqual({ tools: 2, water: 1 });
  }
  expect(eventCount(s.headworks)).toBe(12);
  expect(s.headworks.logs).toHaveLength(6);
});
it('uses recorded NPC actions on the same course and saves seasons, titles, standings and personal times', () => {
  let s = officeBoard();
  const covered = new Set();
  for (const id of circuits.keys()) {
    for (let season = 0; season < 8; season++)
      for (let round = 0; round < 3; round++)
        for (const lane of [0, 1]) {
          const c = heat(id, season, round, lane, options(0, { calm: false, leader: season % 4 }));
          expect(raceValid(null, c)).toBe(true);
          covered.add(c.machine);
          for (let i = 0; i < 3; i++) {
            const log = runRival(c, undefined, i);
            const result = traceJob(c, undefined, log.record);
            expect(result.done).toBe('Restored');
            expect(result.spills * 3 + result.beats).toBe(log.score);
          }
        }
    for (let round = 0; round < 3; round++) {
      const c = entry(s.headworks, id, round % 2, s.config);
      const fresh = enlist(s, c);
      expect(captains(id, 0)).toHaveLength(4);
      s = reopen(complete(fresh));
      const now = standing(s.headworks, id);
      expect(now.last.scores[0]).toBe(s.headworks.active.beats);
      expect(now.round).toBe((round + 1) % 3);
      if (round === 2) {
        expect(now.season).toBe(1);
        expect(now.titles).toBe(Number(rank(now.last.tally) === 1));
      }
      s = release(s);
      expect(enlist(s, c)).toBe(s);
    }
  }
  expect(covered.size).toBe(160);
  expect(s.headworks.total).toBe(30);
}, 45000);
it('accepts D-pad and analog direction, ignores drift and only repeats held movement', () => {
  expect(padAction({ axes: [0.54, 0.2] })).toBe('');
  expect(padAction({ axes: [0.7, -0.9] })).toBe('up');
  expect(padAction({ axes: [0.7, 0], buttons: { 1: { pressed: true } } })).toBe('secondary');
  const key = repeat();
  expect(key('primary', 0)).toBe(null);
  expect(key('', 25)).toBe(null);
  expect(key('primary', 35)).toBe('primary');
  expect(key('primary', 600)).toBe(null);
  expect(key('right', 610)).toBe('right');
  expect(key('right', 800)).toBe(null);
  expect(key('right', 950)).toBe('right');
});

it('allows each joint call in either order, once per phase, and awards the designated crew badge once', () => {
  for (const d of drills) {
    for (const pair of [d.pair, [...d.pair].reverse()]) {
      const r = { ...open(0, { size: 40 }), cool: 9, safety: 3, heat: 3 };
      const first = beat(r, 'crew' + pair[0]);
      const second = beat(first, 'crew' + pair[1]);
      expect(underway(first)).toBe(true);
      expect(second.teamwork).toEqual([d.id]);
      expect(second.paired).toBe(true);
      if (d.id === 0) expect([second.cool, second.heat, second.safety]).toEqual([0, 0, limit(r)]);
      if (d.id === 1) expect(second.freeMoves).toBe(3);
      if (d.id === 2) expect(second.suppress).toBe(4);
      if (d.id === 3) expect(second.jobs[2]).toBe(100);
      if (d.id === 4) expect(limit(second)).toBe(limit(r) + 2);
      if (d.id === 5) expect(second.cool === 0 && second.jobs.every((n) => n >= 40)).toBe(true);
      let late = first;
      for (let n = 0; n < 4; n++) late = beat(late, 'rest');
      expect(underway(late)).toBe(false);
      expect(beat(late, 'crew' + pair[1]).teamwork).toEqual([]);
    }
  }
  for (const q of commissions) expect(preferred(options(q.id))?.effect).toBeTruthy();
  const c = options(0, { size: 40 });
  const run = (board) =>
    complete(preferred(c).pair.reduce((s, j) => order(s, 'crew' + j), enlist(board, c)));
  const one = run(officeBoard());
  expect(one.headworks.active.receipt.team).toBe(true);
  const two = run(release(reopen(one)));
  expect(two.headworks.active.receipt.team).toBe(false);
  expect(two.headworks.teams).toEqual({ 0: 1 });
});

it('keeps old weeks available, makes 28 fair visits with both routes and unlocks permanent crests once', () => {
  let s = officeBoard();
  const plan = (week, day, side) =>
    fairOrder({ week, day, side, friend: true, host: true }, options(0, { calm: false }));
  expect(fairSupport(s.headworks, plan(0, 4, 1))).toEqual({
    charge: 15,
    rail: 1,
    lantern: 0,
    clock: 0,
  });
  for (const week of [2, 0, 1, 3, 4]) {
    expect(enlist(s, plan(week, 6, 1))).toBe(s);
    for (const day of [4, 3, 1, 5, 0, 2, 6]) {
      const c = plan(week, day, 0);
      const alt = plan(week, day, 1);
      expect(finish(alt).done).toBe('Restored');
      const old = s;
      s = reopen(complete(enlist(s, c)));
      expect(s.headworks.active.splits).toHaveLength(stagesFor(c));
      expect(s.headworks.weeks[week][day].side).toBe(0);
      if (day !== 6) {
        expect(s.headworks.records).toEqual(old.headworks.records);
        expect(s.bolts).toBe(old.bolts + 1);
        expect(choose(s, 'bolts')).toBe(s);
      }
      s = release(s);
      expect(enlist(s, alt)).toBe(s);
    }
  }
  expect(honours(s.headworks)).toEqual([true, true, true, true]);
  expect(fairSupport(s.headworks, s.config)).toEqual({ charge: 5, rail: 1, lantern: 1, clock: 6 });
  expect(s.headworks.total).toBe(5);
});

it('adapts practice to ten instruments, retains missed readings and leaves ordinary repairs and payment untouched', () => {
  let s = officeBoard();
  for (const id of systems.keys()) {
    let best = 0;
    for (let j = 0; j < 7; j++) {
      s = assign(s, id);
      const card = s.headworks.school.bench;
      let r = model(card);
      expect(r.minimum).toBeGreaterThanOrEqual(best);
      best = r.minimum;
      for (let k = 0; k < 32 && !r.done; k++) {
        const move = solution(r)[0];
        const expected = preview(r, move);
        expect(explain(r)).toContain(move === 'tap' ? 'Tap' : 'Press');
        s = rehearse(s, move);
        r = model(s.headworks.school.bench);
        expect(systems[id].read(r.dial)).toBe(expected.value);
      }
      expect(r.done).toBe(true);
      expect(rehearse(s, 'reset')).toBe(s);
      expect(reopen(s)).toEqual(s);
    }
    const ability = topicOf(s.headworks, id);
    expect(ability.clean).toBe(7);
    expect(training(ability)).toBe(2);
    const field = enlist(s, options(id));
    expect(cooldown(field.headworks.active)).toBe(6);
  }
  expect(s.bolts).toBe(0);
  expect(s.fixes).toBe(0);
  expect(s.headworks.total).toBe(0);
  const board = { ...open(119), links: 1, done: 'Try again' };
  const copied = report(s.headworks, board);
  const miss = topicOf(copied, 9).last;
  const t = assign(s, 9, miss);
  const r = model(t.headworks.school.bench);
  expect(solution(r)).toEqual(solution(board));
  const bad = structuredClone(t.headworks.school);
  bad.bench.start = [999];
  expect(readSchool(bad).bench).toBe(null);
});

it('tracks every crew arrangement across the route grid, including live duties with one unmanned trade', () => {
  let count = 0;
  for (let i = 0; i < 160; i++) {
    const leader = i % 4,
      size = [10, 20, 40][i % 3];
    const c = options(i, {
      size,
      leader,
      variant: (i * 5) % 8,
      course: i % 120,
      calm: false,
      kit: [i % 12, (i + 7) % 12],
      duty: [leader, leader, (leader + 1) % 4, (leader + 2) % 4],
    });
    let r = startJob(c);
    while (!r.done && r.beats < 500) {
      const a = correct(r, true);
      r = beat(r, a);
      if (
        !court(c, r.phase).open.has(r.pos) ||
        r.stamina < 0 ||
        r.stamina > tankSize(r) ||
        r.safety < 0 ||
        r.safety > limit(r) ||
        !r.jobs.every((n) => n >= 0 && n <= 100)
      )
        throw Error('Invalid action on ' + i + ' at ' + r.record);
    }
    expect(r.done).toBe('Restored');
    count++;
  }
  expect(count).toBe(160);
}, 20000);

it('retains the office, old repairs and ordinary gear if the active work order is damaged', () => {
  const legacy = office({ machine: 2, course: 8 });
  legacy.owned = [5, 10];
  legacy.bolts = 24;
  legacy.fixes = 7;
  legacy.stamp = [1, 4, 7];
  legacy.config.kit = [5, 10];
  const old = loadOffice({ ops: legacy });
  const current = complete(enlist({ ...old, headworks: readLedger(old) }));
  const bad = structuredClone(current);
  bad.headworks.active.config.event = { index: 9, region: 0, side: 1 };
  const result = reopen(bad);
  expect(result.headworks.active).toBeNull();
  expect(result.headworks.total).toBe(1);
  expect(result.fixes).toBe(8);
  expect(result.stamp).toEqual([1, 4, 7, 8]);
  expect(result.config.kit).toEqual([5, 10]);
  expect(result.owned).toEqual([5, 10]);
  expect(result.bolts).toBeGreaterThan(24);
});

it('replays every campaign input with equipment, district supplies, and crew training unchanged', () => {
  let board = officeBoard();
  board.headworks.events = { 4: [0, 1, 0] };
  board.owned = [4, 11];
  board.config = options(112, { size: 20, kit: [4, 11], leader: 1, course: 40 });
  board = enlist(board);
  for (const action of ['crew0', 'crew2', 'relay', 'lead']) board = order(board, action);
  expect(board.headworks.active.teamwork).toEqual([1]);
  board = complete(board, true);
  const { record, rebuilt, config } = board.headworks.logs[0];
  const expected = structuredClone(board.headworks.active);
  const restored = traceJob(config, rebuilt, record);
  expect(restored).toEqual({ ...expected, receipt: undefined });
  expect(reopen(board).headworks.active).toEqual(expected);
});
