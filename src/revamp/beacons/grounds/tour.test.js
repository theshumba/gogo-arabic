import { describe, it, expect } from 'vitest';
import {
  gameLength,
  camps,
  lanes,
  tile,
  plots,
  startCells,
  xy,
  distance,
  walkable,
  siteAt,
} from '../court.js';
import { ground, pitchOf, travel, runTo } from './maps.js';
import {
  awayGame,
  fixture,
  cleanPassport,
  nextStop,
  slate,
  tourAt,
  totals,
  trials,
} from './away.js';
import { drawFor, fixtures, scoutingTape } from './league.js';
import { routePreview } from './Paths.jsx';
import { signalFor, decoders } from '../circuit/signals.js';
import { routeCall } from './phrases.js';
import { custom } from './customs.js';
import { tread } from './feet.js';
import { stage, standardise, gateMap, eventFor } from '../circuit/rules.js';
import { begin, newLeague, resume, progress, leave, readLeague, edit } from '../scoreboard.js';
import { settings, modes, legal } from '../athletes.js';
import { openCourt, tick, replay } from '../arena.js';
const range = (n) => Array.from({ length: n }, (_, i) => i);
const all = range(100);
const save = (g) => JSON.parse(JSON.stringify(g));
const ignore = () => {};
const away = (id = 0) => openCourt(fixture(newLeague(), id));
const mirror = (t) => {
  const [x, y] = xy(t);
  return tile(24 - x, y);
};

describe('Painted tournament grounds', () => {
  it('keeps all 100 obstacle maps distinct, connected, fair and passable even with every clock closed', () => {
    const keys = new Set();
    for (const id of all) {
      const m = ground(id),
        gates = [8, 16].flatMap((x) => [3, 7, 11].map((y) => tile(x, y)));
      keys.add([...m.blocked].sort().join());
      const q = [tile(1, 7)],
        seen = new Set(q);
      for (const p of q)
        for (const next of m.links.get(p)) {
          if (seen.has(next) || gates.includes(next)) continue;
          seen.add(next);
          q.push(next);
        }
      expect(q.length + 6, id + ' · connected squares').toBe(m.cells.size);
      const fixed = [
        ...gates,
        ...camps.map((c) => c.cell),
        ...decoders,
        ...modes.flatMap(([style]) => startCells(style)),
        ...plots.flat(),
        ...m.fast,
        ...m.slow,
      ];
      expect(fixed.every((p) => m.cells.has(p))).toBe(true);
      expect([...m.fast].some((p) => m.slow.has(p))).toBe(false);
      for (const s of [m.fast, m.slow, m.blocked, m.cells])
        expect([...s].every((p) => s.has(mirror(p)))).toBe(true);
      const g = away(id);
      g.config.rules.gates = 2;
      for (const period of range(6)) {
        g.tick = period * 30;
        expect(
          eventFor(g)
            .stops.flat()
            .every((p) => m.cells.has(p))
        ).toBe(true);
        const from = tile(2, 3 + 4 * (period % 3)),
          to = lanes[(period + 1) % 3].cell;
        expect(travel(g, from, to)).toBe(travel(g, mirror(from), to));
        const closed = gateMap(g).map((c) => c.cell);
        let p = from;
        for (let n = 0; n < 45; n++) {
          const t = runTo(m, p, to, new Set(closed), closed, n);
          if (t === p) break;
          if (distance(t, p) !== 1 || closed.includes(t)) throw new Error('Invalid stride ' + id);
          p = t;
        }
        expect(siteAt(p)).toBe((period + 1) % 3);
      }
    }
    expect(keys.size).toBe(100);
  });
  it('defers a beat on ridges unless sprinting and does not farm speed by oscillating', () => {
    const g = away(),
      p = g.people[0],
      m = pitchOf(g);
    const fast = [...m.fast][0],
      slow = [...m.slow][0];
    p.pos = fast;
    p.sprint = 0;
    tread(g, p, m, ignore);
    expect(p.sprint).toBe(3);
    p.pos = slow;
    tread(g, p, m, ignore);
    expect(p.recover).toBe(0);
    p.pos = fast;
    tread(g, p, m, ignore);
    expect(p.pads).toBe(1);
    p.pos = slow;
    p.sprint = 0;
    tread(g, p, m, ignore);
    expect(p.recover).toBe(1);
    const next = tick(g, { lane: 0 });
    expect(next.people[0].pos).toBe(slow);
    expect(next.people[0].sunk).toBe(1);
    expect(g.people[0].sunk).toBe(0);
    expect(tick(g, { skill: 0 }).people[0].sunk).toBe(0);
  });
  it('keeps the previous two tape formats on the legacy grid', () => {
    for (const circuit of [false, true]) {
      const old = { ...settings(), course: 42, season: 0 },
        config = circuit ? standardise(old) : old;
      const tape = {
        config,
        orders: { 0: { lane: 0 }, 5: { skill: 1 }, 41: { lane: 2, rally: true } },
        tick: 111,
      };
      const g = resume(readLeague({ ...newLeague(), active: tape }).active);
      expect(pitchOf(g)).toBeNull();
      expect(g.people.every((p) => walkable.has(p.pos))).toBe(true);
      expect(g).toEqual(replay(save(tape), 111).at(-1));
      expect(routeCall({ ...g, tick: 30 })).toBeNull();
    }
  });
  it('lets either seat preview a via order then execute the same line without consuming an extra turn', () => {
    const l = begin(edit(newLeague(), { rules: { second: 2 }, format: 'small' }), 2),
      g = resume(l.active);
    for (const seat of [0, 3]) {
      const path = routePreview(g, lanes[1].cell, camps[seat ? 1 : 0].cell, seat);
      expect(g.tick).toBe(0);
      expect(path.path).toContain(camps[seat ? 1 : 0].cell);
      const order = seat ? { two_goal: path.order.goal, two_after: path.order.after } : path.order;
      const x = progress(l, g, order, path.g.tick);
      expect(x.game).toEqual(path.g);
      expect(resume(save(x.league.active))).toEqual(x.game);
    }
  });
});
describe('Road to the cups', () => {
  it('visits all clubs and all cuts exactly once per cup, and honours bans even after a solo race', () => {
    const ids = range(10).flatMap((cup) => {
      const list = slate(cup);
      expect(new Set(list.map((k) => ground(k).garden)).size).toBe(10);
      expect(list.every((id, i) => tourAt(id) === cup && id % 10 === i)).toBe(true);
      return list;
    });
    expect(new Set(ids).size).toBe(100);
    for (const id of all) {
      const l = edit(newLeague(6), { format: id % 2 ? 'open' : 'large', bans: [0, 1, 2, 3] });
      const config = fixture(l, id);
      expect(legal(config)).toBeTruthy();
      expect(config.format).toBe(id % 2 ? 'small' : 'large');
      expect(config.picks.some((p) => l.draft.bans.includes(p))).toBe(false);
    }
  });
  it('reconstructs every pitch with route calls and real running conditions, no collisions or broken receipts', () => {
    const labels = new Set(),
      stats = new Set();
    for (const id of all) {
      let l = begin(newLeague(), id, true),
        g = resume(l.active);
      const m = pitchOf(g);
      expect(awayGame(g.config)).toBe(true);
      while (g.tick < gameLength) {
        const call = routeCall(g);
        if (g.tick % 30 === 0 && call) {
          labels.add(call.phrase);
          expect(new Set(call.choices).size).toBe(4);
          expect(call.choices[call.token]).toContain(lanes[call.lane].name);
          expect(call.stops.every((cell) => m.cells.has(cell))).toBe(true);
          expect(call.phrase).toContain('ثُمَّ');
          expect(call.pieces.every(([ar]) => /[َُِّْ]/u.test(ar))).toBe(true);
        }
        const command =
          g.tick % 30 === 0
            ? call
              ? { code: call.token }
              : { lane: g.hot }
            : g.tick % 30 === 1 && call
              ? { routeRun: true }
              : g.tick % 30 === 10
                ? { skill: 0 }
                : {};
        const old = g;
        ({ game: g, league: l } = progress(l, g, command));
        const gates = gateMap(old).map((a) => a.cell);
        const distinct = new Set(g.people.map((p) => p.pos));
        if (distinct.size !== g.people.length) throw Error('Shared cell in ' + id);
        for (const p of g.people) {
          if (!m.cells.has(p.pos) || (p.via != null && !m.cells.has(p.via)))
            throw Error('Out of bounds ' + id);
          if (p.prev !== p.pos && gates.includes(p.pos)) throw Error('Closed gate ' + id);
          if (p.coins + p.spending !== 25 + Object.values(p.earnings).reduce((n, v) => n + v, 0))
            throw Error('Supplies ' + id);
        }
      }
      const p = g.people[0];
      stats.add([g.score, p.pads, p.sunk, p.ringTime, p.deliveries].join());
      expect(l.passport[id].stamp).toBe(trials[m.garden][2](p));
      expect(l.week).toBe(0);
      expect(p.signals).toBeGreaterThanOrEqual(3);
      if (id % 19 === 0) expect(replay(save(l.results[0])).at(-1)).toEqual(g);
    }
    expect(labels.size).toBeGreaterThan(180);
    expect(stats.size).toBe(100);
  }, 18000);
  it('lets every club grant its home benefit once per runner per period', () => {
    for (const n of range(10)) {
      const g = away(n * 10),
        p = g.people[0];
      p.prev = tile(10, 3);
      p.pos = [
        camps[0].cell,
        [...ground(10).slow][0],
        tile(11, 3),
        tile(7, 3),
        tile(3, 3),
        tile(4, 6),
        tile(10, 3),
        tile(11, 3),
        camps[2].cell,
        tile(9, 3),
      ][n];
      if (n === 2) g.people[1].pos = tile(10, 3);
      p.decoded = p.delivered = p.lastPad = stage(g);
      p.skillPlayed = 2;
      custom(g, p, ignore, ignore);
      custom(g, p, ignore, ignore);
      expect(p.customs, n + ' home rule').toBe(1);
    }
  });
  it('retains the best finish, protects a live game and adapts only to completed visits', () => {
    const first = begin(newLeague(), 0, true);
    expect(leave(first).passport).toEqual({});
    const g = progress(first, resume(first.active), { lane: 0 }, 180);
    const book = save(g.league.passport);
    expect(cleanPassport({ ...book, 22: { games: 'missing' }, 99: null })).toEqual(book);
    const again = begin(readLeague(save(g.league)), 1, true);
    expect(again.active.config.response).toBe(book[0].pace);
    const active = progress(again, resume(again.active), { goal: camps[0].cell }, 78);
    expect(resume(readLeague(save(active.league)).active)).toEqual(active.game);
    const full = Object.fromEntries(
      slate(0).map((id, i) => [id, { ...book[0], points: i < 6 ? 3 : 0 }])
    );
    expect(totals(full, 0).won).toBe(true);
    expect(nextStop(full)).toBe(slate(1)[0]);
  });
  it('keeps run and read as real alternatives, and honours a completed call only once', () => {
    let g = away(22);
    g.tick = 30;
    const call = signalFor(g),
      p = g.people[0];
    p.pos = call.stops[0];
    p.goal = null;
    let after = tick(g, { hold: true });
    expect(after.people[0].parcel).toBe(1);
    after.people[0].pos = plots[call.lane][0];
    after = tick(after, { hold: true });
    expect(after.people[0].deliveries).toBe(1);
    expect(tick(after, { hold: true }).people[0].deliveries).toBe(1);
    const via = tick(g, { code: call.token });
    expect(via.people[0].reads).toBe(1);
    expect(tick(via, { routeRun: true }).people[0].goal).toBe(lanes[call.lane].cell);
  });
});
describe('A local round robin', () => {
  it('plays all fifteen side matches and reproduces the entire table by watching each score', () => {
    const cards = range(6).flatMap((w) => drawFor(w));
    expect(new Set(cards.map((m) => [m.a, m.b].join())).size).toBe(15);
    let l = edit(newLeague(), { ranked: true, format: 'small' });
    for (let w = 0; w < 6; w++) l = leave(begin(l, 5));
    const saved = readLeague(save(l)),
      season = saved.previous[0];
    expect(saved.year).toBe(1);
    const points = range(6).map(() => 3);
    for (const [week, row] of season.log.entries()) {
      for (const m of fixtures(row, week)) {
        const tape = scoutingTape(season.year, m);
        const g = replay(tape).at(-1);
        expect(g.score).toEqual(tape.score);
        const [a, b] = g.score;
        points[m.a] += a > b ? 3 : a === b ? 1 : 0;
        points[m.b] += a < b ? 3 : a === b ? 1 : 0;
      }
    }
    for (const i of range(6)) expect(season.table.find((r) => r.id === i).points).toBe(points[i]);
  });
});
