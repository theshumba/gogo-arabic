import { describe, expect, it } from 'vitest';
import { openCourt, replay, tick } from '../arena.js';
import { athletes, settings, editDraft, legal, kit, sideCount, modes } from '../athletes.js';
import {
  begin,
  edit,
  matchConfig,
  newLeague,
  progress,
  readLeague,
  resume,
} from '../scoreboard.js';
import { courses } from '../match.js';
import { lanes, tile, gameLength, walkable, plots, episode, camps } from '../court.js';
import {
  advantage,
  gateMap,
  standardise,
  validRules,
  secondSeat,
  eventFor,
  stage,
  groundAt,
  budget,
  bonusValue,
} from './rules.js';
import { costOf, focus, contact, timeTrial, openPeriod } from './circuit.js';
import { signalFor } from './signals.js';
import { WORDS } from '../../../data/opening/learning.js';
import { plays, checkPlay, preparePlays, half } from './captains.js';
import { notebooks } from './notebooks.js';
import { meetingKey, runDraft, ranking, signedDraft } from './draft.js';
import { queueOrder } from './controls.js';
import { annotate, landmarks, trail } from './history.js';
import { formations, mood, targets } from './tactics.js';

const copy = (data) => JSON.parse(JSON.stringify(data));
const config = (patch = {}, id = 0) =>
  standardise({ ...editDraft(settings(id, 19), { course: 0, season: 1, ...patch }) });
const fresh = (patch = {}, id = 0) => openCourt(config(patch, id));
const none = () => {};
const fill = (p, n) => (p.stamina += n);
const earning = (p) => Object.values(p.earnings).reduce((a, b) => a + b, 0);
function pickSlate(cfg) {
  let draft = runDraft(cfg);
  while (!draft.complete) {
    const id = ranking(cfg, draft.sides[0], draft.taken, draft.history.length)[0].id;
    draft = runDraft(cfg, [...draft.moves, id]);
  }
  return { key: meetingKey(cfg), moves: draft.moves, picks: draft.picks, bans: draft.bans };
}

describe('Captain notebooks and a fair two-sided draft', () => {
  it('assigns a different play, story and exact kit of four skills to each of the 200 local runners', () => {
    expect(new Set(plays.map((p) => p.title)).size).toBe(200);
    expect(new Set(plays.map((p) => [p.goal, p.gift].join('/'))).size).toBe(200);
    expect(new Set(notebooks).size).toBe(200);
    for (const a of athletes) {
      expect(notebooks[a.id]).not.toBe(a.line);
      expect(advantage[a.job][1]).toBeTruthy();
      const p = plays[a.id];
      expect(p.title).toBeTruthy();
      const g = fresh({}, a.id);
      expect(g.people[0].id).toBe(a.id);
      for (let i = 0; i < a.skills.length; i++) {
        const next = tick(g, { skill: i });
        expect(next.people[0].skillSet).toBe(1 << i);
        expect(g.people[0].skillSet).toBe(0);
      }
    }
  });
  it('permits two bans per side, no duplicates, one first pick then pairs, with genuine CPU turns', () => {
    for (const [format] of modes) {
      const cfg = config({ format, ranked: true });
      const first = runDraft(cfg, [0]);
      expect(first.bans).toHaveLength(3);
      expect(runDraft(cfg, [0, 0]).history).toEqual(first.history);
      const slate = pickSlate(cfg);
      const picks = { ...cfg, picks: slate.picks, bans: slate.bans };
      expect(legal(picks)).toBe(true);
      expect(signedDraft(picks, slate)).toBe(true);
      expect(signedDraft({ ...picks, course: 11 }, slate)).toBe(false);
      expect(signedDraft({ ...picks, picks: [...slate.picks].reverse() }, slate)).toBe(false);
      expect(slate.bans).toHaveLength(4);
      expect(slate.moves).toHaveLength(2 + sideCount(format));
      expect(new Set(slate.picks.concat(slate.bans)).size).toBe(slate.picks.length + 4);
    }
  });
  it('applies a signed ranked line-up until a pitch change', () => {
    const league = edit(newLeague(), { ranked: true });
    const cfg = matchConfig(league);
    const slate = pickSlate(cfg);
    const d = edit(league, { picks: slate.picks, bans: slate.bans, slate });
    expect(matchConfig(d).signed).toBe(true);
    expect(matchConfig(d).picks).toEqual(slate.picks);
    expect(matchConfig({ ...d, week: 1 }).signed).toBe(false);
  });
  it('lets a captain earn one team play in each half and never on a teammate', () => {
    const g = fresh();
    const captain = g.people[0];
    captain.pos = plots[1][0];
    for (let i = 0; i < 16; i++) checkPlay(g, captain, { ...captain }, fill, none);
    expect(captain.stars).toBe(1);
    expect(g.people.every((p) => (p.team === 0 ? p.power === 4 : p.power === 0))).toBe(true);
    g.tick = half;
    preparePlays(g, captain);
    expect(captain.progress).toBe(0);
    for (let i = 0; i < 8; i++) checkPlay(g, captain, { ...captain }, fill, none);
    expect(captain.stars).toBe(2);
    expect(g.meet.history.map((m) => m.label)).toEqual(['First tray', 'First tray']);
  });
});

describe('Live clock and cooperative controls', () => {
  it('preserves legacy fixtures and keeps league overrides out of ranked play', () => {
    const old = {
      config: { ...settings(2), course: 0, season: 0 },
      tick: 23,
      orders: { 0: { step: 1 } },
    };
    const stored = readLeague({ ...newLeague(), active: old });
    expect(resume(stored.active).meet).toBeUndefined();
    expect(resume(stored.active)).toEqual(replay(old, 23).at(-1));
    expect(validRules({ ...old.config, circuit: 2 })).toBe(false);
    expect(validRules({ ...old.config, circuit: 3 })).toBe(false);
    const cfg = config({ ranked: true, rules: { second: 2, events: 0, lights: 2, income: 2 } });
    expect(secondSeat(cfg)).toBe(-1);
    expect(cfg.rules.events).toBe(1);
    expect(bonusValue({ config: cfg })).toBe(2);
    expect(validRules({ ...cfg, rules: { ...cfg.rules, second: 2 } })).toBe(false);
    expect(validRules(config({ watching: true, rules: { second: 2 } }))).toBe(true);
  });
  it('keeps two keyboard seats independent in every available format', () => {
    for (const [format] of modes)
      for (const second of [1, 2]) {
        const g = fresh({ format, rules: { second } });
        const seat = secondSeat(g.config);
        if (format === 'open' && second === 1) {
          expect(seat).toBe(-1);
          continue;
        }
        const input = [
          { step: 1 },
          { two_step: 1 },
          { skill: 0 },
          { two_skill: 0 },
          { two_step: second === 2 ? -1 : 1 },
        ].reduce(queueOrder, {});
        const out = tick(g, input);
        expect(out.people[0].pos).toBe(g.people[0].pos + 1);
        expect(out.people[seat].pos).toBe(g.people[seat].pos + (second === 2 ? -1 : 1));
        expect(out.people[seat].calls).toBe(1);
        expect(out.people[0].calls).toBe(1);
        expect(out.people[seat].team).toBe(second === 1 ? 0 : 1);
      }
  });
  it('uses the selected market fund, first-item discount and a reconcilable receipt', () => {
    const id = athletes.find((a) => a.job === 'Weaver').id;
    const g = fresh({ rules: { income: 2 } }, id),
      p = g.people[0];
    expect(p.coins).toBe(40);
    expect(costOf(p, 0)).toBe(kit[0].price - 5);
    const next = tick(g, { buy: 0, hold: true });
    expect(costOf(next.people[0], 4)).toBe(kit[4].price);
    expect(next.people[0].spending).toBe(15);
    expect(next.people[0].coins).toBe(25);
    expect(p.spending).toBe(0);
  });
  it('keeps moving barriers solid, lets someone already there leave, and opens the former path', () => {
    const g = fresh();
    const gate = gateMap(g)[0].cell;
    g.people[0].pos = gate - 1;
    expect(tick(g, { step: 1 }).people[0].pos).toBe(gate - 1);
    g.tick = 10;
    expect(tick(g, { step: 1 }).people[0].pos).toBe(gate);
    g.tick = 0;
    g.people[0].pos = gate;
    expect(tick(g, { step: -1 }).people[0].pos).toBe(gate - 1);
  });
  it('supports up to three formation calls for each human side without changing a past frame', () => {
    const g = fresh({ format: 'small', rules: { second: 2 } });
    let next = tick(g, { shape: 6, route1: 2, route2: 2, carrier: 0, two_shape: 4 });
    expect(next.meet.plans[0].slots).toEqual([1, 2, 2]);
    expect(next.meet.plans[1].shape).toBe(4);
    expect(g.meet.plans[0].changes).toBe(0);
    for (let i = 0; i < 4; i++) next = tick(next, { shape: i });
    expect(next.meet.plans[0].changes).toBe(3);
    expect(next.meet.plans[0].shape).toBe(1);
    expect(next.meet.plans[1].changes).toBe(1);
  });
  it('responds to a lead, a late deficit and an unguarded ring in expert play', () => {
    const g = fresh({ difficulty: 2 });
    g.tick = 100;
    g.score = [31, 20];
    expect(mood(g, 1)[0]).toBe(2);
    g.tick = 151;
    expect(mood(g, 1)[0]).toBe(3);
    g.score = [20, 20];
    expect(mood(g, 1)[0]).toBe(5);
    g.towers.forEach((t) => (t.owner = 1));
    expect(mood(g, 1)[0]).toBe(0);
    for (let i = 0; i < formations.length; i++)
      expect(targets(i, 2).every((l) => lanes[l])).toBe(true);
  });
});

describe('Reading, running and reviewing the meet', () => {
  it('shows only recorded vocabulary with four distinct paired translations on every surface', () => {
    const venues = new Set();
    for (const course of courses) {
      const g = fresh({ course: course.id });
      venues.add(groundAt(g.config));
      for (let i = 0; i < 6; i++) {
        g.tick = i * episode;
        const s = signalFor(g);
        expect(s.words.every((id) => WORDS[id]?.ar && WORDS[id]?.tr)).toBe(true);
        expect(new Set(s.choices).size).toBe(4);
        const translation = s.words
          .join(' ')
          .split(' thumma ')
          .map((pair) =>
            pair
              .split(' ')
              .reverse()
              .map((id) => WORDS[id].en)
              .join(' ')
          )
          .join(' → ');
        expect(s.choices[s.token]).toBe(translation);
        const event = eventFor(g);
        expect(event.stops.flat().every((cell) => walkable.has(cell))).toBe(true);
        expect(gateMap(g).every((a) => walkable.has(a.cell))).toBe(true);
      }
    }
    expect(venues.size).toBe(4);
  });
  it('gives the same boost for understanding the call or stepping onto either diamond', () => {
    const g = fresh(),
      s = signalFor(g);
    const read = tick(g, { code: s.token, hold: true });
    expect(read.people[0].reads).toBe(1);
    const wrong = tick(g, { code: (s.token + 1) % 4, hold: true });
    expect(tick(wrong, { code: s.token }).people[0].signals).toBe(0);
    wrong.people[0].pos = s.cells[0] - 1;
    const track = tick(wrong, { step: 1 });
    expect(track.people[0].reads).toBe(0);
    expect(track.people[0].signals).toBe(1);
    expect(track.people[0].earnings.signals).toBe(read.people[0].earnings.signals);
    expect(tick(track, { hold: true }).people[0].signals).toBe(1);
    expect(g.people[0].signals).toBe(0);
  });
  it('settles each of six distinct events once and requires all three beats on the trial clock', () => {
    const g = fresh(),
      p = g.people[0];
    for (let i = 0; i < 6; i++) {
      g.tick = i * episode;
      openPeriod(g);
      const e = eventFor(g);
      expect(e.k).toBe(i);
      for (const stop of e.stops) {
        p.pos = stop[0];
        contact(g, p, e, none, fill);
      }
      if (e.k === 2) {
        timeTrial(g, e, none);
        timeTrial(g, e, none);
        expect(g.meet.winner).toBeNull();
        timeTrial(g, e, none);
      }
      if (e.destination !== -1) {
        expect(focus(g, p)).toBe(lanes[e.destination].cell);
        p.pos = plots[e.destination][0];
        contact(g, p, e, none, fill);
      }
      contact(g, p, e, none, fill);
      expect(g.meet.winner).toBe(0);
      expect(g.meet.history).toHaveLength(i + 1);
      expect(p.events).toBe(i + 1);
    }
    expect(p.earnings.events).toBe(60);
  });
  it('replays every format and reconstructs the same gates, ledger, private markers and orders', () => {
    for (const [format] of modes) {
      let l = begin(
        edit(newLeague(52), { format, rules: { second: 2, gates: 2, income: 0 }, difficulty: 2 }),
        43
      );
      let g = resume(l.active);
      const seen = [];
      for (let i = 0; i < gameLength; i++) {
        const order =
          i % 15 === 0
            ? { lane: stage(g) % 3, skill: 1, two_lane: 1, two_skill: 0 }
            : i % 22 === 0
              ? { code: signalFor(g).token, two_goal: camps[2].cell }
              : i === 35
                ? { shape: 3 }
                : i === 61
                  ? { goal: tile(12, 4) }
                  : {};
        ({ game: g, league: l } = progress(l, g, order));
        seen.push(
          g.people.every(
            (p) =>
              walkable.has(p.pos) && p.coins === budget(g.config).start + earning(p) - p.spending
          )
        );
        if (i === 97) expect(resume(readLeague(copy(l)).active)).toEqual(g);
        expect(new Set(g.people.map((p) => p.pos)).size).toBe(g.people.length);
      }
      expect(seen.every(Boolean)).toBeTruthy();
      const frames = replay(l.results[0]);
      expect(frames.at(-1)).toEqual(g);
      expect(landmarks(frames).length).toBeGreaterThan(2);
      expect(trail(frames, 0, 90).length).toBeGreaterThan(0);
      const tagged = annotate(l, 0, 20, 0, 0);
      expect(tagged.results[0].notes.length).toBe(1);
      const saved = readLeague(copy({ ...tagged, saved: tagged.results[0] }));
      expect(saved.saved.notes[0].at).toBe(20);
      expect(annotate(saved, -1, gameLength + 1, 0, 1)).toBe(saved);
    }
  });
});
describe('Season records', () => {
  it('keeps personal bests for both local runners, without bot stats or playback awards', () => {
    const l = begin(edit(newLeague(), { format: 'small', rules: { second: 1 } }), 20);
    const g = resume(l.active);
    const result = progress(l, g, { code: signalFor(g).token }, 180);
    const saved = readLeague(copy(result.league));
    expect(Object.keys(saved.book).length).toBe(2);
    expect(saved.book[g.people[0].id].reads).toBe(1);
    expect(saved.book[g.people[1].id].games).toBe(1);
    const watch = begin(edit(saved, { watching: true }), 40);
    const after = progress(watch, resume(watch.active), {}, 180);
    expect(after.league.book).toEqual(saved.book);
    const game = after.game;
    for (const [team, total] of game.score.entries()) {
      const rings = game.meet.lights[team].reduce((a, b) => a + b, 0);
      expect(rings + game.meet.points[team]).toBe(total);
    }
  });
  it('rejects a broken captain entry without losing a game in progress', () => {
    const l = begin(newLeague(), 0);
    const damaged = readLeague(copy({ ...l, book: { 2: { ribbons: 123 }, untouched: 1 } }));
    expect(damaged.book).toEqual({});
    expect(resume(damaged.active).tick).toBe(0);
  });
});
