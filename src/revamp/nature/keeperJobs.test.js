import { readBadges, licensed } from './benefits.js';
import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { initial, nextDay } from '../town/town.js';
import { joinHousehold, updateHousehold, decodeHousehold } from '../household/ledger.js';
import {
  fresh,
  restore,
  conditions,
  primeTide,
  encounter,
  land,
  track,
  gear,
  nextTide,
  loadField,
} from './field.js';
import { SPECIES as originals } from './species.js';
import { SPECIES } from './catalogue.js';
import { yards, targets, atTile, path, start, atStop } from './yards.js';
import { align, penOn } from './calendar.js';
import {
  practiceCare,
  takeAlong,
  harvest,
  tide,
  homeOf,
  wildlife,
  zone,
  keep,
  changeZone,
  finishVisit,
  trace,
  selectTrail,
  prepareRelease,
  invite,
  travelNeeds,
  cleanBank,
} from './wildlife.js';
import { seasonOf, pasture, care, pair } from './herd.js';
import { paddockIds, companionCare } from './companion.js';
import { placeWords, seasons } from './shifts.js';
import { request, signed, roomCount, stampJob, available } from './rooms.js';
import { surveyBoard, surveyZone, completedBanks, surveyRule, rigs, banks } from './beds.js';
import { inspectExhibits } from './aquarium.js';
import {
  begin,
  station,
  match,
  options,
  walkRoute,
  current,
  programme,
  routeFor,
  handIn,
  closeWord,
  closeWords,
  trialPace,
  ranking,
  applyCare,
  select,
  helpers,
  visitors,
  level,
  trialRival,
  trialRule,
  history,
  won,
  abandon,
  buy,
  upgrades,
  help,
} from './keeperJobs.js';
const copy = (v) => JSON.parse(JSON.stringify(v));
function see(s, id) {
  s = selectTrail(s, id);
  for (const mark of wildlife[id].route) s = trace(s, mark)[0];
  if (wildlife[id].report) {
    s = trace(s, 'keeper')[0];
    expect(available(s, id)).toBe(false);
    s = prepareRelease(restore(s));
  }
  return finishVisit(invite(s, wildlife[id].invite));
}
function arrive(t) {
  const r = current(t);
  const map = yards[r.id],
    goal = station(r).station;
  const steps = path(map, r.pos, map.spots[goal].pos);
  const next = walkRoute(t, steps);
  expect(atStop(map, current(next).pos)).toBe(goal);
  return next;
}
function deliver(t) {
  for (let i = 0; i < 16 && station(current(t)); i++) {
    const r = current(t);
    const cards = options(r);
    expect(new Set(cards.map((k) => WORDS[k].en)).size).toBe(3);
    const key = station(r).word;
    expect(cards).toContain(key);
    t = match(arrive(t), key);
    expect(current(t).index).toBe(r.index + 1);
  }
  expect(station(current(t))).toBeUndefined();
  const key = closeWord(current(t));
  expect(closeWords(current(t))).toContain(key);
  const next = handIn(t, key);
  expect(current(next)).toBe(null);
  expect(handIn(next, key)).toBe(next);
  return next;
}
it('links all twelve yards to reachable doors, real words and distinct local assignments', () => {
  expect(helpers).toEqual(paddockIds);
  expect(visitors).toHaveLength(5);
  expect(new Set(Object.values(programme).map((p) => p.badge)).size).toBe(12);
  for (const id of [...helpers, ...visitors]) {
    const yard = yards[id];
    expect(yard.open.has(start)).toBe(true);
    for (const [k, item] of Object.entries(yard.spots)) {
      expect(WORDS[targets[k][1]].ar).toBeTruthy();
      expect(atTile(yard, item.x, item.y)).toBe(item);
      expect(atStop(yard, item.pos)).toBe(k);
      expect(path(yard, start, item.pos).length).toBeGreaterThan(0);
    }
    for (const task of [...programme[id].shifts, ...seasons]) {
      for (const { station, word } of task.stops) {
        expect(placeWords[station]).toContain(word);
        expect(WORDS[word].ar).toBeTruthy();
      }
    }
  }
  for (const v of Object.values(placeWords).flat()) expect(WORDS[v].ar).toBeTruthy();
  for (const item of upgrades) expect(WORDS[item.word].ar).toBeTruthy();
});
it('a walk survives reload, rejects jumps through scenery and pays only after the keeper signs', () => {
  let book = joinHousehold();
  const s = fresh();
  const opening = book.coins;
  const keepTown = (t) => {
    book = decodeHousehold(copy(updateHousehold(book, 'town', t)));
    return book.town;
  };
  let t = keepTown(begin(book.town, s, 'duck'));
  expect(current(t).index).toBe(0);
  expect(walkRoute(t, [0])).toBe(t);
  expect(walkRoute(t, [yards.duck.spots.food.pos])).toBe(t);
  expect(match(t, station(current(t)).word)).toBe(t);
  expect(select(t, 'sheep')).toBe(t);
  expect(handIn(t, closeWord(current(t)))).toBe(t);
  expect(buy(t, 0)).toBe(t);
  const walking = keepTown(arrive(t));
  expect(current(walking).steps).toBeGreaterThan(0);
  const slip = station(current(walking)).word;
  t = keepTown(
    help(
      match(
        walking,
        options(current(t)).find((k) => k !== slip)
      )
    )
  );
  expect(current(t).misses).toBe(1);
  expect(current(t).assisted).toBe(true);
  t = keepTown(match(t, slip));
  expect(current(t).index).toBe(1);
  expect(book.farm.coins).toBe(opening);
  t = keepTown(deliver(t));
  expect(begin(t, s, 'duck')).toBe(t);
  expect(book.farm.coins).toBe(opening + 3);
  t = keepTown(nextDay(t));
  expect(book.day).toBe(2);
  expect(current(begin(t, s, 'duck')).shift).toBe(1);
  t = keepTown(buy(t, 0));
  expect(book.farm.coins).toBe(opening - 2);
  expect(buy(t, 0)).toBe(t);
  expect(current(abandon(begin(t, s, 'duck')))).toBe(null);
  expect(buy({ ...t, coins: 0 }, 1).keepers.upgrades[1]).toBeUndefined();
});
function allBanks() {
  let s = fresh();
  for (let site = 0; site < 6; site++) {
    s = restore({ ...s, site });
    for (const row of surveyBoard(s)) {
      const id = SPECIES.findIndex((_, i) => gear(i).site === site && surveyZone(i) === row.bed);
      expect(id).toBeGreaterThanOrEqual(0);
      for (let k = 0; k < 2; k++) {
        s = keep(track(cleanBank(s), id), { rig: row.bed + 1 });
        const r = encounter(s);
        expect(r.matched).toBe(true);
        s = land(s, r, r.centre)[0];
        expect(surveyBoard(s)[row.bed].done).toBe(k === 1);
      }
    }
  }
  return s;
}
it('earns every rank by tending all homes on three dates, qualifying local trials and protecting all areas', () => {
  let t = initial(),
    s = allBanks();
  const rivals = new Set();
  for (const id of [...helpers, ...visitors]) {
    if (!paddockIds.slice(0, 3).includes(id)) expect(begin(t, s, id)).toBe(t);
    s = see(s, id);
    if (!helpers.includes(id)) {
      expect(begin(t, s, id, 0)).toBe(t);
    }
    for (let i = 0; i < 3; i++) {
      const run = begin(t, s, id);
      expect(current(run)?.id, id).toBe(id);
      expect(current(run).shift).toBe(i);
      const next = deliver(copy(run));
      expect(next.coins).toBe(t.coins + 3);
      s = applyCare(s, next.keepers.last);
      expect(begin(next, s, id)).toBe(next);
      expect(level(next, id)).toBe(i + 1);
      t = next;
      if (helpers.includes(id)) {
        expect(trialRule(t, s, id, i)).toBe('');
        if (i < 2) expect(trialRule(t, s, id, i + 1)).toBeTruthy();
        const race = begin(t, s, id, i),
          r = current(race);
        expect(trialPace(r).best).toBeGreaterThan(0);
        rivals.add(trialRival(id, i).name);
        const finish = deliver(copy(race));
        expect(finish.coins).toBe(t.coins);
        expect(won(finish, id, i)).toBe(true);
        expect(history(finish, id).count).toBe(i + 1);
        t = finish;
      }
      t = nextDay(t);
    }
    if (helpers.includes(id)) {
      const run = begin(t, s, id);
      expect(seasons).toContain(routeFor(current(run)));
      const end = deliver(run);
      expect(end.coins).toBe(t.coins + 6);
      expect(end.inventory[programme[id].goods]).toBe(t.inventory[programme[id].goods] + 1);
      t = end;
    } else expect(begin(t, s, id)).toBe(t);
  }
  expect(rivals.size).toBe(21);
  expect(ranking(t, s)).toMatchObject({
    rank: 'Coast warden',
    work: 7,
    trials: 21,
    protectedSites: 5,
    surveyed: 24,
    next: null,
  });
});
it('lets a rival win, honours the bench and best time, and does not race with unmet needs', () => {
  let t = initial();
  const s = practiceCare(fresh(), 'duck');
  t = deliver(begin(t, s, 'duck'));
  expect(begin(t, travelNeeds(s), 'duck', 0)).toBe(t);
  t = buy(t, 1);
  let race = arrive(begin(t, s, 'duck', 0));
  const r = current(race);
  const wrong = options(r).find((k) => k !== station(r).word);
  race = match(race, wrong);
  expect(trialPace(current(race)).used).toBe(r.steps);
  for (let i = 0; i < 8; i++) race = match(race, wrong);
  t = deliver(race);
  expect(won(t, 'duck', 0)).toBe(false);
  t = deliver(begin(t, s, 'duck', 0));
  expect(won(t, 'duck', 0)).toBe(true);
  const best = t.keepers.scores;
  race = arrive(begin(t, s, 'duck', 0));
  t = deliver(match(match(race, wrong), wrong));
  expect(t.keepers.scores).toBe(best);
});
it('all twelve rooms keep a daily counter and issue care or local habitat work exactly once', () => {
  let s = fresh();
  expect(stampJob(s, 'frog', 0, 0)).toBe(s);
  for (const id of Object.keys(programme)) {
    s = see(s, id);
    const site = homeOf(id);
    if (visitors.includes(id)) s = changeZone({ ...s, site }, { pressure: 7 });
    s = { ...s, site: (site + 1) % 6 };
    for (let day = 0; day < 6; day++) {
      const before = s;
      const job = request(s, id, day);
      const answers = job.answers;
      expect(new Set(answers).size).toBe(3);
      for (const key of job.grid.flat()) expect(WORDS[key].en).toBeTruthy();
      s = stampJob(s, id, day, (answers[0] + 1) % 9);
      expect(request(s, id, day).record.mistakes).toBe(1);
      s = stampJob(s, id, day, 'help');
      for (const tile of answers) s = stampJob(s, id, day, tile);
      expect(signed(s, id, day)).toBe(true);
      expect(request(s, id, day).record.visits).toBe(day + 1);
      expect(stampJob(s, id, day, answers[0])).toBe(s);
      expect(s.site).toBe(before.site);
      expect(s.turn).toBe(before.turn);
      if (helpers.includes(id))
        expect(companionCare(s, id).bond).toBe(companionCare(before, id).bond + 1);
      else {
        expect(s.tended[site]).toBe(Math.min(4, before.tended[site] + 1));
        expect(zone({ ...s, site }).pressure).toBe(
          Math.max(0, zone({ ...before, site }).pressure - 4)
        );
      }
    }
  }
  expect(roomCount(s)).toBe(12);
});
it('binds old pens on first visit, advances one complete round and safely waits for missed care', () => {
  const tend = (p) => [0, 1, 2].reduce((g, i) => care(g, i), { ...p, prepared: true });
  const old = pair(tend(pasture()), 0, 3);
  let s = { ...fresh(), pastures: { 0: old, 1: pasture() } };
  const load = loadField({ getItem: () => JSON.stringify(s) });
  s = align(load, 5);
  expect(s.pastures[0].day).toBe(0);
  expect(penOn(s, 0, 5).prepared).toBe(true);
  s = align(s, 6);
  expect(s.pastures[0].day).toBe(1);
  expect(s.pastures[1].day).toBe(0);
  expect(align(s, 6)).toBe(s);
  s.pastures[0] = tend(s.pastures[0]);
  s = align(s, 7);
  expect(seasonOf(s.pastures[0])).toBe(1);
  expect(s.pastures[0].herd[4].birthSeason).toBe(1);
  s.pastures[0] = tend(s.pastures[0]);
  s = align(s, 35);
  expect(s.pastures[0].day).toBe(3);
  expect(s.pastures[0].herd[4].parents).toEqual([0, 3]);
});
it('keeps initial IDs and reaches all 360 species across all 16 gear combinations at every station', () => {
  expect(SPECIES.slice(0, 300)).toEqual(originals);
  for (const k of [0, 1]) expect(new Set(SPECIES.map((r) => r[k])).size).toBe(360);
  for (const [, k] of banks.flat()) expect(WORDS[k].ar).toBeTruthy();
  const combinations = new Set();
  let s = fresh();
  for (let id = 0; id < 360; id++) {
    s = track(s, id);
    const r = encounter(s);
    combinations.add([s.site, s.pole, s.bait].join());
    expect(r.id).toBe(id);
    expect(r.speed).toBeGreaterThan(0);
    const { tide } = conditions(s);
    expect(r.prime).toBe(tide === primeTide(id));
    s = land(s, r, r.centre)[0];
    expect(s.guide[id].last).toMatchObject({ score: 100, rig: 0, tide });
  }
  expect(combinations.size).toBe(96);
  expect(Object.keys(s.guide)).toHaveLength(360);
  expect(completedBanks(s)).toBe(0);
  expect(rigs.length).toBe(5);
});
it('factors wind, tide, tackle, habitat quality and precise lifting into conservation and museum records', () => {
  const base = track(fresh(), 300);
  expect(surveyRule(base, 300, false, 'High').spread).toBe(0);
  expect(surveyRule(base, 300, false, 'Falling').spread).toBe(3);
  const wheat = track(base, 303);
  expect(surveyRule(wheat, 303, true, 'High').pace).toBeLessThan(1);
  const lineup = [];
  let s = restore(fresh());
  for (let bed = 0; bed < 4; bed++) {
    const id = SPECIES.findIndex((_, i) => gear(i).site === 0 && surveyZone(i) === bed);
    lineup.push(id);
    s = keep(track(cleanBank(s), id), { rig: bed + 1 });
    const before = zone(s);
    const r = encounter(s);
    if (bed === 0) expect(r.spread).toBe(3);
    if (bed === 1) expect(r.pace).toBeLessThan(1);
    if (bed === 2) expect(r.size).toBe(5);
    if (bed === 3) expect(r.quiet).toBe(true);
    const score = land(s, r, r.centre)[0];
    expect(zone(score).pressure).toBe(before.pressure + Number(bed !== 3));
    s = score;
  }
  expect(
    inspectExhibits(s, gear)
      .slice(6)
      .map((r) => r.ready)
  ).toEqual([true, true, true, true]);
  const saved = nextTide({ ...s, tank: lineup });
  expect(saved.reserve.surveys).toEqual(s.reserve.surveys);
});
it('uses each earned role, checks care before granting benefits and restores badges after interrupted saves', () => {
  const role = (id) => {
    const met = takeAlong(see(fresh(), id), id);
    const before = { ...met, site: 0 };
    const after = readBadges(before, { keepers: { service: { [id]: { count: 3 } } } });
    expect(licensed(after)).toBe(id);
    expect(licensed(before)).toBe(null);
    expect(readBadges(after, initial()).reserve.badges[id]).toBeUndefined();
    return [before, after];
  };
  const duck = role('duck');
  expect(encounter(duck[1]).tolerance).toBe(encounter(duck[0]).tolerance + 2);
  const horse = role('horse').map((s) => ({ ...s, turn: 2 }));
  expect(conditions(horse[1]).weather).toBe('rih');
  expect(encounter(horse[1], true).speed).toBeLessThan(encounter(horse[0], true).speed);
  const [first, extra] = role('sheep').map(
    (s) => zone(harvest(changeZone(s, { plots: [[0, 2, false], null, null, null] }), 0)).compost
  );
  expect(extra).toBe(first + 1);
  const goose = role('goose').map((s) => encounter(track(s, 0)));
  expect(goose[1].bonus).toBe(goose[0].bonus + 3);
  const camel = role('camel').map((s) => ({ ...s, turn: 2 }));
  expect(travelNeeds(camel[1])).toBe(camel[1]);
  expect(travelNeeds(camel[0])).not.toBe(camel[0]);
  const cow = role('cow').map((s) => cleanBank(changeZone(s, { pressure: 2 })));
  expect(cow[1].tended[0]).toBe(cow[0].tended[0] + 1);
  const chicken = role('chicken');
  expect(encounter(chicken[1], true).tolerance).toBe(encounter(chicken[0], true).tolerance + 2);
  const tired = Array.from({ length: 7 }).reduce((s) => travelNeeds(s), duck[1]);
  expect(licensed(tired)).toBe(null);
  let watch = readBadges(see(fresh(), 'frog'), { keepers: { service: { frog: { count: 3 } } } });
  for (let i = 0; i < 3; i++) watch = tide(watch, { outing: true });
  expect(zone(watch).pressure).toBe(2);
});
