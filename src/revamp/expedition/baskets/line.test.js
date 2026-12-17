import { it, expect } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { defaultCharacter, fitGear } from '../../character/profile.js';
import { careers } from '../../careers/guilds.js';
import { blankJob } from '../../careers/fieldwork.js';
import { allDomains } from '../../careers/practice.js';
import { operator } from './crew.js';
import { initial, sites, worlds, transit, move } from '../routes.js';
import { loads, cargo } from './orders.js';
import { send, basket, posting, pull, packMove, parseMove, linePlan, replay } from './dispatch.js';
import { hubCounts, reached, best } from './ledger.js';
const helper = operator(defaultCharacter());
const next = (st, act, crew = helper, code) =>
  send(st, { type: 'basket', act, code, index: basket(st, crew).k }, crew);
const play = (s, codes, crew = helper) => codes.reduce((a, code) => next(a, 'pull', crew, code), s);

it('reaches both labels, the right window and the lost letter at every site in every season without gear', () => {
  const found = new Set(),
    exits = new Set(),
    skies = new Set();
  let total = 0;
  for (const site of sites)
    for (const turn of [0, 6, 12, 18]) {
      const state = { ...initial(), site: site.id, turn };
      const order = posting(site, turn),
        plan = linePlan(order);
      found.add(order.ar);
      exits.add(order.level);
      skies.add(order.forecast);
      const withoutMotor = plan.route.map((c) => parseMove(c).level);
      const test = replay(order, withoutMotor, helper);
      if (!test || !test.state.mail || test.bad !== null) throw Error(site.id + ' hand route');
      const won = play(state, plan.route);
      const view = basket(won, helper);
      if (
        !view.done ||
        !view.state.mail ||
        view.order.turn !== turn ||
        won.turn !== turn + 1 ||
        won.fares !== 6 ||
        won.samples !== 1 ||
        best(view.score) !== plan.goal
      )
        throw Error(site.id + ' timing');
      total++;
    }
  expect(total).toBe(5120);
  expect(found.size).toBe(36);
  expect(exits.size).toBe(3);
  expect(skies.size).toBe(10);
}, 30000);
it('keeps two distinct, labelled loads with a different choice on each side of the lift', () => {
  expect(loads).toHaveLength(12);
  expect(cargo).toHaveLength(40);
  for (const id of cargo)
    expect(WORDS[id]).toMatchObject({
      ar: expect.any(String),
      tr: expect.any(String),
      en: expect.any(String),
    });
  for (const [, a, b] of loads.flat()) expect(a).not.toBe(b);
  const order = posting(sites[0], 0);
  expect(order.first).toBe('tuffah');
  expect(order.next).toBe('asal');
  expect(order.gate[1]).toContain('upper');
  for (const j of [1, 3]) expect(new Set(order.grid[j].map(({ word }) => word)).size).toBe(3);
});
it('cannot replace a wrong order by a fast one, or silently collect it on undo or a second click', () => {
  const original = initial(),
    p = basket(original, helper),
    path = linePlan(p.order).route;
  let s = play(original, [1, 0, 1, 1, 1, 1]);
  const outcome = basket(s, helper);
  expect(outcome.k).toBe(6);
  expect(outcome.bad).toBe(1);
  expect(outcome.done).toBe(false);
  expect(s.fares).toBe(original.fares);
  expect(s.health).toEqual({});
  expect(s.turn).toBe(0);
  expect(next(s, 'pull', helper, 0)).toBe(s);
  s = next(s, 'undo');
  expect(basket(s, helper).k).toBe(5);
  s = play(next(s, 'restart'), path.slice(0, 2));
  expect(send(s, { type: 'basket', act: 'pull', code: 0, index: 1 }, helper)).toBe(s);
  const backup = JSON.parse(JSON.stringify(s));
  s = play(backup, path.slice(2));
  expect(basket(s, helper).done).toBe(true);
  expect(next(s, 'undo')).toBe(s);
  expect(next(s, 'pull', helper, 2)).toBe(s);
  const duplicate = play(next(s, 'restart'), path);
  for (const k of ['turn', 'fares', 'samples', 'supplies']) expect(duplicate[k]).toBe(s[k]);
  expect(duplicate.health).toEqual(s.health);
});
it('stores the active ticket away from other sites and offers missed rewards once on a replay', () => {
  const start = { ...initial(), supplies: 0, turn: 5 };
  const order = posting(sites[0], 5),
    planned = linePlan(order);
  const hand = planned.route.map((c) => parseMove(c).level);
  const miss = hand.findIndex((k, i) => order.grid[i][k].mark === 'mail');
  const alternatives = [0, 1, 2].filter(
    (n) =>
      n !== hand[miss] &&
      Math.abs(n - (hand[miss - 1] ?? 1)) <= 1 &&
      Math.abs(n - hand[miss + 1]) <= 1
  );
  const path = hand.map((n, i) => (i === miss ? (alternatives[0] ?? n) : n));
  const pending = play(start, path.slice(0, 2));
  const away = move(pending, { type: 'travel', site: sites[1].id, mode: 0 });
  expect(basket(away, helper).k).toBe(0);
  const back = move(away, { type: 'travel', site: sites[0].id, mode: 0 });
  expect(basket(back, helper).order.turn).toBe(5);
  expect(basket(back, helper).k).toBe(2);
  const sent = play(back, path.slice(2));
  expect(basket(sent, helper).done).toBe(true);
  expect(reached(sent, worlds[0])).toBe(true);
  expect(hubCounts(sent, worlds[0]).done).toBe(1);
  expect(basket(next(sent, 'restart'), helper).order.time).toBe('Summer');
  const sameSeason = { ...sent, turn: 24 };
  const again = play(next(sameSeason, 'restart'), linePlan(posting(sites[0], 24)).route);
  expect(again.fares).toBe(sent.fares + Number(!!alternatives.length));
  expect(again.samples).toBe(1);
  expect(again.turn).toBe(24);
  expect(hubCounts(again, worlds[0])).toMatchObject({ letters: 1, fast: 1, done: 1 });
});
it('discounts arrival for the recipient’s entire destination without unlocking closed routes', () => {
  const s = initial(),
    win = play(s, linePlan(posting(sites[0], 0)).route),
    dest = worlds[0].sites[1];
  expect(transit(win, dest, 1).cost).toBe(transit(s, dest, 1).cost - 1);
  expect(transit(win, dest, 7).why).toBeTruthy();
  expect(transit(win, dest, 8).why).toBeTruthy();
  expect(transit(win, worlds[1].sites[0], 1).cost).toBe(transit(s, worlds[1].sites[0], 1).cost);
  expect(move(win, { type: 'travel', site: dest.id, mode: 1 }).fares).toBe(win.fares);
});
it('charges for assistance, refuses a second use and lets a player hand crank after an overheat', () => {
  const order = posting(sites[0], 0);
  let coverage = 0;
  for (let slot = 0; slot < 7; slot++)
    for (let item = 0; item < 10; item++) {
      const c = operator(fitGear({ ...defaultCharacter(), enabled: true }, slot, item));
      const state = replay(order, [], c).state;
      const code = packMove(0, false, slot);
      const result = pull(order, c, state, 0, code);
      expect(result.why).toBeUndefined();
      expect(result.used).toBe(1 << slot);
      expect(pull(order, c, result, 1, code).why).toMatch(/resting/);
      coverage++;
    }
  expect(coverage).toBe(70);
  const hot = { ...replay(order, [], helper).state, heat: helper.limit };
  expect(pull(order, helper, hot, 0, packMove(1, true)).why).toMatch(/hot/);
  expect(pull(order, helper, hot, 0, packMove(1)).heat).toBeLessThan(helper.limit);
  expect(pull(order, helper, { ...hot, charge: 0 }, 0, packMove(1, true)).why).toMatch(/charge/);
});
it('uses all three specialities of all 42 careers and upgrades practice rank without breaking the helper route', () => {
  const seen = new Set();
  let paths = 0;
  const st = initial(),
    plan = linePlan(posting(sites[0], 0)).route;
  for (const [id] of careers.entries())
    for (let focus = 0; focus < 3; focus++) {
      const passport = { background: 0, career: id, books: { [id]: { ...blankJob(), focus } } };
      const novice = operator(defaultCharacter(), passport);
      expect(novice.skill).toBe(1);
      const c = operator(defaultCharacter(), passport, { [novice.domain]: 100 });
      expect(c.skill).toBe(3);
      seen.add(c.domain);
      const delivered = play(st, plan, c);
      expect(basket(delivered, c).done).toBe(true);
      paths++;
    }
  expect(paths).toBe(126);
  expect([...seen].sort()).toEqual([...allDomains].sort());
});
it('rebuilds from a bounded move log and ignores a corrupt or obsolete ticket', () => {
  const start = initial(),
    key = start.site;
  for (const moves of [[48], [-1], [2, 0], [0, 0, 0, 0, 0, 0, 0], {}, [1.5], null]) {
    const s = { ...start, wires: { pending: { [key]: { day: 0, moves, stamp: helper.stamp } } } };
    expect(basket(s, helper).changed).toBe(true);
    expect(basket(s, helper).k).toBe(0);
  }
  const mid = play(start, [1, 0]),
    other = operator(fitGear({ ...defaultCharacter(), enabled: true }, 0, 1));
  expect(basket(mid, other).k).toBe(0);
  expect(basket(mid, helper).k).toBe(2);
  for (const score of ['1', '4', -4, Number.MAX_SAFE_INTEGER + 2, [], 192, 127])
    expect(best(score)).toBe(0);
});
import { arrivalSupplies } from '../routes.js';
import { letters } from './ledger.js';
import { returns } from './returns.js';
import { nextCustomer, correctLetter } from './dispatch.js';
import { canonical } from '../../study/text.js';
it('opens all twelve caravan stores through the 36 optional messages without saving any writing', () => {
  let s = initial();
  const known = new Set();
  for (let i = 0; i < 36; i++) {
    const ticket = basket(s, helper),
      { order } = ticket;
    const [message] = returns[order.c][order.recipient];
    expect(order.c).toBe(Math.floor(i / 3));
    expect(known.has(message)).toBe(false);
    known.add(message);
    expect(correctLetter(canonical(message, false), message)).toBe(true);
    const write = {
      type: 'basket',
      act: 'write',
      recipient: order.recipient,
      value: i % 2 ? message : canonical(message, false),
    };
    expect(send(s, write, helper)).toBe(s);
    s = play(s, linePlan(order).route);
    expect(basket(s, helper).done).toBe(true);
    expect(send(s, { ...write, value: message + ' قَطٌّ' }, helper)).toBe(s);
    expect(send(s, { ...write, recipient: 9 }, helper)).toBe(s);
    const stamped = send(s, write, helper);
    expect(stamped.turn).toBe(s.turn);
    expect(stamped.fares).toBe(s.fares);
    expect(stamped).not.toBe(s);
    expect(send(stamped, write, helper)).toBe(stamped);
    expect(JSON.stringify(stamped)).not.toContain(write.value);
    s = JSON.parse(JSON.stringify(stamped));
    expect(arrivalSupplies(0, s, worlds[order.world])).toBe(i % 3 === 2 ? 6 : 4);
    const trip = nextCustomer(s, helper);
    if (i === 35) {
      expect(trip).toBe(null);
      break;
    }
    const moved = move(s, { type: 'travel', mode: 0, site: trip.site.id });
    expect(moved.turn).toBe(s.turn + 2);
    expect(moved.fares).toBe(s.fares);
    expect(basket(moved, helper).order.who).toBe(trip.who);
    s = moved;
  }
  for (let i = 0; i < 12; i++) expect(letters(s, i)).toBe(7);
  expect(known.size).toBe(36);
});
it('accepts optional vowel signs as a set and refuses ill-formed slips', () => {
  const line = returns[0][0][0];
  expect(correctLetter('يكفي نصف ملعقة من العسل', line)).toBe(true);
  for (const bad of [
    null,
    {},
    '',
    line.replace('يَ', 'يُ'),
    line.replace('الْعَسَلِ', 'الْعَسَلَ'),
    'ر'.repeat(361),
  ])
    expect(correctLetter(bad, line)).toBe(false);
  for (const value of [-1, 8, '7', NaN])
    expect(letters({ wires: { notes: { 1: value } } }, 1)).toBe(0);
});
