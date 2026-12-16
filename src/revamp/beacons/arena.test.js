import { describe, expect, it } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import {
  athletes,
  settings,
  editDraft,
  kit,
  ban,
  pick,
  legal,
  modes,
  sideCount,
} from './athletes.js';
import {
  lanes,
  camps,
  plots,
  walkable,
  routeMap,
  stepToward,
  startCells,
  gameLength,
  distance,
  siteAt,
} from './court.js';
import { tick, openCourt, replay, canUse, canBuy, laneType, strength, ceiling } from './arena.js';
import {
  newLeague,
  readLeague,
  progress,
  begin,
  edit,
  resume,
  seasonGames,
  standings,
  commend,
  leave,
  matchConfig,
} from './scoreboard.js';
import { courses, runners } from './match.js';

const fixture = (patch = {}) => ({
  ...editDraft(settings(), patch),
  course: patch.course ?? 0,
  season: 0,
});
const run = (g, n) => {
  for (let i = 0; i < n; i++) g = tick(g);
  return g;
};
const saved = (x) => JSON.parse(JSON.stringify(x));
describe('athletes and drafts', () => {
  it('uses only the original local cast, four playable skills each and real course words', () => {
    expect(athletes).toHaveLength(200);
    const lines = new Set();
    for (const a of athletes) {
      expect(runners[a.id].name).toBe(a.name);
      expect(a.skills).toHaveLength(4);
      expect(a.history.length).toBeGreaterThan(65);
      expect(a.passive).toHaveLength(2);
      const draft = pick(fixture(), 0, a.id);
      for (const [i, s] of a.skills.entries()) {
        expect(WORDS[s.word]?.ar).toBeTruthy();
        const g = openCourt(draft);
        const next = tick(g, { skill: i });
        expect(next.people[0].calls).toBe(1);
        expect(next.people[0].cd[i]).toBeGreaterThan(0);
        expect(g.people[0].cd).toEqual([0, 0, 0, 0]);
      }
      lines.add(a.skills.map((s) => s.name).join(','));
    }
    expect(lines.size).toBe(200);
    expect(new Set(athletes.map((a) => a.history)).size).toBe(200);
    for (const r of [...lanes, ...camps]) expect(WORDS[r.word]?.tr).toBeTruthy();
  });
  it('fills all roles fairly, swaps seats, excludes bans and rejects malformed drafts', () => {
    const d = settings();
    for (const offset of [0, 5])
      expect(new Set(d.picks.slice(offset, offset + 5).map((id) => athletes[id].role)).size).toBe(
        5
      );
    let x = pick(d, 0, d.picks[7]);
    expect(x.picks[7]).toBe(0);
    expect(x.picks[0]).toBe(d.picks[7]);
    for (const id of d.picks.slice(0, 4)) x = ban(x, id);
    expect(ban(x, 100)).toBe(x);
    expect(pick(x, 0, d.picks[1])).toBe(x);
    expect(x.picks.some((id) => x.bans.includes(id))).toBe(false);
    expect(legal(x)).toBeTruthy();
    expect(legal({ ...x, picks: x.picks.map(() => 1) })).toBeFalsy();
    expect(legal({ ...x, seed: -1 })).toBeFalsy();
    expect(pick(x, -1, 40)).toBe(x);
    for (const [format] of modes) expect(legal(editDraft(x, { format }))).toBeTruthy();
  });
});
describe('movement and scoring', () => {
  it('keeps each ring separate, all starts fair and every lane and camp reachable', () => {
    expect(new Set(plots.flat()).size).toBe(plots.flat().length);
    for (const [format] of modes) {
      const starts = startCells(format);
      for (const from of starts) {
        expect(walkable.has(from)).toBe(true);
        for (const target of [...camps, ...lanes])
          expect(routeMap(target.cell).has(from)).toBe(true);
      }
      if (format === 'open')
        expect(
          new Set(starts.map((p) => Math.min(...lanes.map((t) => distance(p, t.cell))))).size
        ).toBe(1);
    }
    expect(walkable.size).toBeGreaterThan(220);
    for (const lane of lanes) expect(walkable.has(lane.cell)).toBe(false);
    const from = startCells('large')[0];
    const dest = from + 3;
    const to = stepToward(from, dest, new Set([from + 1]), 0);
    expect(to).not.toBe(from + 1);
    expect(to).not.toBe(from);
  });
  it('runs a full game in each mode without overlapping athletes or leaving the field', () => {
    for (const [format] of modes)
      for (let d = 0; d < 3; d++) {
        let g = openCourt(fixture({ format, difficulty: d, watching: true }));
        expect(g.people.length).toBe(format === 'large' ? 10 : 6);
        expect(g.score.length).toBe(g.people.length / sideCount(format));
        for (let i = 0; i < gameLength; i++) {
          g = tick(g);
          if (
            g.people.some(
              (p) =>
                !walkable.has(p.pos) ||
                distance(p.prev, p.pos) > 2 ||
                p.stamina < 0 ||
                p.stamina > ceiling(p) ||
                p.coins < 0 ||
                p.bag.length > 2
            )
          )
            throw new Error('Invalid movement or equipment');
          expect(new Set(g.people.map((p) => p.pos)).size).toBe(g.people.length);
        }
        expect(g.people.every((p) => p.moves > 0 && p.calls > 0)).toBeTruthy();
        expect(g.result.top).toBeGreaterThan(0);
        expect(tick(g)).toBe(g);
      }
  });
  it('accepts short steps, holds, signalling, fast travel, shared stamina and timed support', () => {
    let g = openCourt(fixture({ badge: 1 }));
    const from = g.people[0].pos;
    g = tick(g, { step: 1 });
    expect(g.people[0].pos).toBe(from + 1);
    expect(g.people[0].cue).toBe('sharq');
    g = tick(g, { hold: true });
    expect(g.people[0].pos).toBe(from + 1);
    g = tick(g, { skill: 0, lane: 0, rally: true });
    const actor = g.people[0];
    expect(actor.sprint).toBeGreaterThan(0);
    expect(actor.via).not.toBeNull();
    expect(g.order.expires - g.tick).toBe(23);
    expect(g.people[g.order.slot].goal).toBe(lanes[0].cell);
    expect(canUse(actor, 0)).toBe(false);
    expect(tick(g, { skill: 0 }).people[0].calls).toBe(1);
    g = tick(g, { skill: 2 });
    expect(g.people[0].assists).toBeGreaterThan(0);
    expect(g.people[0].stamina).toBe(ceiling(g.people[0]));
  });
  it('captures a ring, tracks ownership, rotates surfaces and pays the double lane', () => {
    let g = openCourt(fixture({ format: 'small' }));
    const first = laneType(g, 0);
    g.people[0].pos = plots[0][0];
    g.people[0].goal = lanes[0].cell;
    g.towers[0] = { progress: 99, claim: 0, owner: null };
    g = tick(g);
    expect(g.towers[0].owner).toBe(0);
    expect(g.people[0].captures).toBe(1);
    expect(g.score[0]).toBe(3);
    g = run(g, 3);
    expect(g.score[0]).toBe(5);
    g = run(g, 26);
    expect(g.hot).toBe(1);
    expect(laneType(g, 0)).not.toBe(first);
  });
  it('lets a player choose a team plan and reassign a teammate without changing the draft', () => {
    const g = tick(openCourt(fixture({ tactic: 1 })));
    expect(g.people[1].goal).toBe(lanes[0].cell);
    expect(g.people[2].goal).toBe(lanes[2].cell);
    const called = tick(g, { lane: 1, rally: true });
    expect(called.people[called.order.slot].goal).toBe(lanes[1].cell);
    expect(called.config).toBe(g.config);
    expect(siteAt(g.people[0].pos)).toBe(-1);
  });
  it('charges fixed prices, applies the kit and never grants a duplicate or third item', () => {
    let g = openCourt(fixture());
    const p = g.people[0];
    p.coins = 100;
    const old = strength(g, p, 0);
    expect(canBuy(p, 2)).toBeTruthy();
    g = tick(g, { buy: 2 });
    expect(g.people[0].coins).toBe(100 - kit[2].price);
    expect(strength(g, g.people[0], 0)).toBe(old + 2);
    expect(canBuy(g.people[0], 2)).toBe(false);
    g = tick(g, { buy: 3 });
    g = tick(g, { buy: 4 });
    expect(g.people[0].bag).toEqual([2, 3]);
    expect(tick(g, { skill: 0 }).people[0].cd[0]).toBe(6);
  });
  it('makes weather affect refills, token hauls and stamina recovery', () => {
    const course = (name) => courses.find((c) => c.weather === name).id;
    for (const weather of ['Rain', 'Dust storm', 'Blizzard']) {
      const g = openCourt(fixture({ course: course(weather) }));
      const p = g.people[0],
        goal = weather === 'Dust storm' ? 2 : 0;
      p.pos = camps[goal].cell - 1;
      p.stamina = 0;
      const s = tick(g, { goal: camps[goal].cell });
      expect(s.people[0].stops).toBe(1);
      expect(s.stock[goal]).toBe(weather === 'Rain' ? 30 : 40);
      if (weather === 'Dust storm') expect(s.people[0].coins).toBe(50);
      if (weather === 'Blizzard') expect(run(tick(g, { hold: true }), 5).people[0].stamina).toBe(1);
    }
  });
});
describe('a local season', () => {
  it('restores in-progress orders and gives identical results on a scrubbed replay', () => {
    let league = begin(edit(newLeague(), { ranked: true }), 7),
      g = resume(league.active);
    for (let j = 0; j < 9; j++) {
      const next = progress(league, g, { lane: j % 3, skill: j % 4, rally: true }, 4);
      league = next.league;
      g = next.game;
    }
    const copy = readLeague(saved(league));
    expect(resume(copy.active)).toEqual(g);
    const done = progress(copy, g, {}, gameLength);
    expect(done.league.active).toBeNull();
    expect(done.league.played).toBe(1);
    expect(done.league.week).toBe(1);
    const frames = replay(saved(done.league.results[0]));
    expect(frames[g.tick]).toEqual(g);
    expect(frames.at(-1)).toEqual(done.game);
    expect(progress(done.league, done.game, {}, 1).league).toBe(done.league);
    expect(progress(league, frames[0], {}, 1).league).toBe(league);
    const thanks = commend(done.league, 1, 2);
    expect(commend(thanks, 2, 3)).toBe(thanks);
    expect(Object.values(thanks.kudos)).toEqual([1]);
  });
  it('keeps practice and spectator scores separate from the ranked season', () => {
    const league = begin(edit(newLeague(), { watching: true, ranked: true }), 7);
    const done = progress(league, resume(league.active), { buy: 3, skill: 1 }, gameLength);
    expect(done.league.played).toBe(0);
    expect(done.league.ranking).toBe(900);
    expect(done.league.results[0].orders).toEqual({});
    const next = begin(edit(done.league, { watching: false, ranked: false }), 0);
    expect(leave(next).week).toBe(0);
  });
  it('keeps five replays, resets standings only after all six fixtures and counts a ranked forfeit once', () => {
    let l = edit(newLeague(77), { ranked: true });
    const plan = matchConfig(l);
    expect(l.draft.picks[0]).toBe(77);
    l = leave(begin(l, 0));
    expect(leave(l)).toBe(l);
    expect(l.week).toBe(1);
    for (let i = 0; i < seasonGames - 1; i++) {
      l = begin(l, 0);
      l = progress(l, resume(l.active), {}, gameLength).league;
    }
    expect(l.year).toBe(1);
    expect(l.week).toBe(0);
    expect(l.played).toBe(6);
    expect(l.previous).toHaveLength(1);
    expect(l.results).toHaveLength(5);
    expect(l.previous[0].table).toHaveLength(7);
    expect(standings(l).every((r) => !r.points)).toBeTruthy();
    expect(matchConfig(l).season).not.toBe(plan.season);
    expect(readLeague(undefined, 77).draft.picks[0]).toBe(77);
    expect(readLeague({ ...l, active: { config: {}, tick: 99 } }).active).toBeNull();
  });
});
