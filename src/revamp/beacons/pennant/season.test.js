import { describe, expect, it } from 'vitest';
import {
  letterAction,
  recordSash,
  restoreCloth,
  coachFor,
  hooks,
  lineup,
  nextSlip,
  startSash,
  tagged,
  tally,
  tendency,
} from './season.js';
import { letters, slips, terms } from './letters.js';
import { edit, leave, newLeague, progress, readLeague, resume } from '../scoreboard.js';
import { ban, legal, sideCount } from '../athletes.js';
import { gameLength, lanes } from '../court.js';
import { validRules } from '../circuit/rules.js';
import { replay } from '../arena.js';

const copy = (x) => JSON.parse(JSON.stringify(x));
const score = (s, i, cmd, rest = gameLength) => {
  const l = startSash(s, i);
  const g = resume(l.active);
  return progress(l, g, cmd, rest);
};
describe('The borrowed sash', () => {
  it('has 24 individual letters, 24 pitches, four seasons, and each actual house rule', () => {
    expect(letters.length).toBe(8);
    expect(new Set(letters.map((c) => c.speaker)).size).toBe(8);
    for (const key of ['ar', 'en', 'course'])
      expect(new Set(slips.map((s) => s[key])).size).toBe(24);
    expect(new Set(slips.map((s) => s.rule + s.target)).size).toEqual(
      Object.values(terms).flat().length
    );
    for (const [i, s] of slips.entries()) {
      expect(i).toBe(s.index);
      expect(terms[s.rule][s.target][1]).toMatch(/[َُِّ]/);
      expect(s.ar.split(' ').length).toBeGreaterThan(6);
    }
  });
  it('keeps hints and first readings across leaves and makes the signed rule apply to everyone', () => {
    const start = newLeague(0);
    expect(startSash(start, 0)).toBe(start);
    expect(letterAction(start, 2, 0)).toBe(start);
    expect(lineup(start, 2)).toBeNull();
    expect(letterAction(start, 0, 12)).toBe(start);
    const hint = readLeague(copy(letterAction(start, 0, 'help')));
    const answer = letterAction(hint, 0, 0);
    expect(answer.sash[0].read).toBe(false);
    expect(letterAction(start, 0, 1).sash[0].read).toBe(false);
    const signed = letterAction(answer, 0, 2);
    const round = startSash(signed, 0);
    expect(round.active.config.rules.gates).toBe(2);
    expect(letterAction(round, 0, 1)).toBe(round);
    expect(startSash(round, 0)).toBe(round);
    const back = readLeague(copy(leave(round)));
    expect(back.sash).toEqual(signed.sash);
    expect(nextSlip(back.sash)).toBe(0);
    expect(back.ranking).toBe(900);
    expect(back.played).toBe(0);
    expect(back.sash[0].choice).toBe(2);
  });
  it('honours a signed draft, bans and a player who is also writing the letter', () => {
    for (const format of ['small', 'open', 'large']) {
      const l = edit(newLeague(7), { ranked: true, format, watching: true, rules: { second: 2 } });
      for (const id of [1, 2, 3, 4]) l.draft = ban(l.draft, id);
      const game = lineup(l, 0);
      expect(game.picks[0]).toBe(7);
      expect(game.picks[3]).not.toBe(7);
      expect(game.picks.filter((i) => l.draft.bans.includes(i))).toHaveLength(0);
      expect(game.ranked || game.watching || game.rules.second).toBeFalsy();
      expect(game.seed).toBe(193);
      expect(legal(game) && tagged(game) && validRules(game)).toBe(true);
    }
  });
  it('runs all 24 letters with the first draft, switches formats, reopens and exactly replays them', () => {
    let l = edit(newLeague(48), { ranked: true, rules: { second: 2 } });
    const d = copy(l.draft);
    for (const s of slips) {
      const i = s.index;
      expect(nextSlip(l.sash)).toBe(i);
      const agreed = letterAction(l, i, s.target);
      const first = score(agreed, i, { lane: i % 3 }, 13);
      const b = readLeague(copy(first.league));
      expect(b.active.config.rules[s.rule]).toBe(s.target);
      expect(b.active.config.format).toBe(s.format);
      expect(resume(b.active)).toEqual(first.game);
      const { game, league } = progress(b, first.game, { skill: 0 }, gameLength);
      l = readLeague(copy(league));
      expect(l.sash).toEqual(league.sash);
      expect(l.sash[i].last.visitor).toBe(game.config.picks[sideCount(s.format)]);
      expect(l.sash[i].last.blue).toBe(game.score[1]);
      expect(replay(l.results[0]).at(-1)).toEqual(game);
      expect(l.draft).toEqual(d);
      expect(l.ranking).toBe(900);
      expect(Object.keys(l.passport)).toHaveLength(0);
    }
    expect(tally(l.sash).read).toBe(24);
    expect(nextSlip(l.sash)).toBe(24);
    expect(hooks(l.sash).cloth).toHaveLength(8);
    expect(l.results.length).toBe(5);
    expect(l.played).toBe(24);
    expect(l.book[48].games).toBe(24);
    expect(l.week).toBe(0);
  });
  it('sends a rival towards a remembered ring in a solo race and pairs two on the rematch', () => {
    let l = letterAction(newLeague(), 0, 0);
    l = score(l, 0, { lane: 2 }).league;
    expect(l.sash[0].last.signal).toBe(2);
    expect(coachFor(l.sash, 0)).toMatchObject({ response: 2 });
    const repeat = resume(startSash(l, 0).active);
    expect(repeat.meet.plans[1].slots.filter((i) => i === 2).length).toBeGreaterThanOrEqual(2);
    const next = letterAction(l, 1, 0);
    const { game } = score(next, 1, {}, 1);
    expect(game.people[1].goal).toBe(lanes[2].cell);
    expect(tendency({ assists: 5, ringTime: [2, 3, 2] })).toBe(7);
    expect(tendency({ reads: 3, ringTime: [0, 4, 4] })).toBe(5);
  });
  it('keeps best points, delegates the award once and refuses a future or broken fixture', () => {
    let l = newLeague();
    for (const s of slips) {
      const i = s.index;
      l = letterAction(l, i, s.target);
      const g = resume(startSash(l, i).active);
      const win = { ...g, score: [32, 12], result: { winner: 0 }, tick: 180 };
      l = recordSash(l, win);
      l = recordSash(l, { ...win, score: [11, 15], result: { winner: 1 } });
      expect(l.sash[i].last.blue).toBe(15);
      expect(l.sash[i].best.blue).toBe(12);
      expect(tally(l.sash).points).toBe((i + 1) * 3);
    }
    const b = restoreCloth(copy(l.sash));
    expect(hooks(b).won).toHaveLength(8);
    expect(hooks(b).cups).toEqual([0, 1, 2, 3]);
    expect(restoreCloth({ 2: b[2] })).toEqual({});
    expect(
      restoreCloth({ ...b, 0: { ...b[0], last: { ...b[0].last, rival: 500 } } })[0].last
    ).toBeNull();
    const run = startSash(l, 15);
    run.active.config.agreement = 77;
    expect(readLeague(copy(run)).active).toBeNull();
    expect(readLeague({ ...l, sash: null }).sash).toEqual({});
  });
});
