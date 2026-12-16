import { expect, it } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { initial, nextDay, visit, neighbours, lanes, place } from '../town.js';
import { joinHousehold, updateHousehold, decodeHousehold } from '../../household/ledger.js';
import { memoryOf } from '../memories.js';
import { partner } from '../society.js';
import { voice } from './voices.js';
import { circles } from './circles.js';
import { placeCards, pickTopic } from './porch.js';
import {
  page,
  desk,
  ask,
  respond,
  remember,
  introduce,
  welcome,
  choices,
  memoryCards,
  circle,
  invite,
  identify,
  decide,
  closeCircle,
  openPages,
  conversationLine,
  tablePlan,
} from './table.js';

const start = (id = 0) => ({ ...initial(), id, day: id % 28, period: id % 3 });
const paragraph = (s, way = 0) => remember(respond(ask(s), way), voice(neighbours[s.id]).word);
const terms = (ids) => ids.map((k) => WORDS[k]);
const soundWord = (id) => WORDS[id]?.en && WORDS[id]?.tr && /[ًٌَُِ]/.test(WORDS[id]?.ar);
it('offers an individual question and reply grounded in every resident’s original memory', () => {
  const rows = neighbours.map(voice);
  expect(rows).toHaveLength(500);
  expect(new Set(rows.map((r) => r.question)).size).toBe(500);
  expect(new Set(rows.map((r) => r.answer)).size).toBe(500);
  expect(new Set(rows.map((r) => r.word)).size).toBeGreaterThan(160);
  for (const p of neighbours) {
    const v = voice(p);
    expect(soundWord(v.word), p.name).toBe(true);
    expect(v.question.endsWith('?')).toBe(true);
    expect(memoryOf(p)).not.toContain(v.answer);
    expect(
      WORDS[v.word].en
        .split(', ')
        .some((w) => v.answer.toLowerCase().includes(w.split(' (')[0].toLowerCase())),
      p.name + ' · ' + v.word + ' · ' + v.answer
    ).toBe(true);
  }
});
it('permits either social path for every person with a later greeting and a different guest, once', () => {
  for (const { id } of neighbours) {
    const base = start(id);
    expect(page(base)).toEqual({});
    expect(remember(base, voice(neighbours[id]).word)).toBe(base);
    expect(respond(base, 0)).toBe(base);
    expect(ask(ask(base))).toEqual(ask(base));
    const original = visit(base);
    for (const way of [0, 1]) {
      const scene = respond(ask(original), way);
      const d = desk(scene);
      expect(d.responses[way].length).toBe(3);
      expect(d.guest.id).toBe(partner(id, way));
      expect(d.guest.id).not.toBe(id);
      expect(d.guest.lane === d.p.lane).toBe(!way);
      if (way) expect(d.guest.name.split(' ')[1]).toBe(d.p.name.split(' ')[1]);
      expect(scene.friends[id].points).toBe(1);
      expect(respond(scene, 1 - way)).toBe(scene);
      const word = d.voice.word;
      expect(remember(scene, 'dont-know')).toBe(scene);
      const note = remember(scene, word);
      expect(note.friends[id].points).toBe(2);
      expect(remember(note, word)).toBe(note);
      expect(introduce(note, word)).toBe(note);
      const later = nextDay(note);
      expect(welcome(later)).toBe(true);
      expect(conversationLine(later, id)).toContain(d.guest.name);
      expect(tablePlan(later, id, (id + scene.day) % 3)).toContain(d.guest.name);
      for (const round of [scene, later]) {
        const cards = memoryCards(round);
        expect(new Set(cards).size).toBe(3);
        expect(cards).toContain(word);
        expect(cards.every(soundWord)).toBe(true);
        expect(new Set(terms(cards).map((w) => w.ar)).size).toBe(3);
      }
      expect(introduce(later, 'wrong')).toBe(later);
      const joined = introduce(later, word);
      expect(welcome(joined)).toBe(false);
      expect(joined.friends[d.guest.id].talk).toBe(later.day);
      expect(joined.friends[id].points).toBe(3);
      expect(introduce(joined, word)).toBe(joined);
      expect(conversationLine(joined, id)).toBe(d.responses[way][2]);
      expect(base.friends).toEqual({});
    }
  }
}, 30000);
it('lets every resident host both neighbourhood decisions without self-invitations or repeated scoring', () => {
  expect(circles).toHaveLength(lanes.length);
  expect(new Set(circles.flatMap((g) => g.paths.map((a) => a.ending))).size).toBe(50);
  for (const p of neighbours) {
    const first = start(p.id);
    expect(invite(first, 0)).toBe(first);
    const ready = paragraph(first);
    for (const branch of [0, 1]) {
      const one = invite(ready, branch);
      const { story, guests } = circle(one);
      expect(new Set([p.id, ...guests.map((g) => g.id)]).size).toBe(3);
      expect(circle(one).phase).toBe('invite');
      expect(invite(one, branch)).toBe(one);
      expect(decide(one, branch)).toBe(one);
      expect(identify(one, branch, story.paths[branch].word)).toBe(one);
      const away = { ...one, id: guests[branch].id };
      expect(circle(away).host).toBe(p.id);
      expect(invite(away, 1 - branch)).toBe(away);
      let both = invite(one, 1 - branch);
      expect(circle(both).phase).toBe('recall');
      for (const index of [1 - branch, branch]) {
        const { word, job, reply, keepsake } = story.paths[index];
        expect(guests[index].lane).toBe(p.lane);
        expect(guests[index].job).toBe(job);
        expect(keepsake).toBeTruthy();
        expect(reply.toLowerCase()).toContain(WORDS[word].en);
        const options = choices(p.id, word, index, [story.paths[1 - index].word]);
        expect(options).toContain(word);
        expect(options.every(soundWord)).toBe(true);
        expect(new Set(terms(options).map((w) => w.ar)).size).toBe(3);
        expect(identify(both, index, story.paths[1 - index].word)).toBe(both);
        both = identify(both, index, word);
        expect(identify(both, index, word)).toBe(both);
      }
      expect(circle(both).phase).toBe('decide');
      const chosen = decide(both, branch);
      expect(decide(chosen, 1 - branch)).toBe(chosen);
      expect(circle(chosen).phase).toBe('tomorrow');
      expect(closeCircle(chosen)).toBe(chosen);
      const tomorrow = nextDay(chosen);
      expect(circle(tomorrow).phase).toBe('ready');
      expect(openPages(tomorrow).due).toEqual([p.id]);
      const done = closeCircle(tomorrow);
      expect(circle(done).phase).toBe('done');
      expect(closeCircle(done)).toBe(done);
      expect(circle(done).choice).toEqual(story.paths[branch]);
      for (const n of [...guests, p]) {
        expect(done.friends[n.id].points).toBe(tomorrow.friends[n.id].points + 1);
        expect(conversationLine(done, n.id)).toBe(story.paths[branch].ending);
      }
      expect(done.inventory).toEqual(first.inventory);
      expect(done.coins).toBe(first.coins);
    }
  }
}, 30000);
it('keeps the old household and civic history intact, including when a farm day changes', () => {
  let house = joinHousehold();
  const s = {
    ...house.town,
    friends: { 0: { talk: 0, points: 19, studio: { guest: 8 } } },
    civic: { pins: [0], tableBook: { 2: { guest: 9 } } },
  };
  house = updateHousehold(house, 'town', invite(paragraph(s, 1), 0));
  const old = JSON.parse(JSON.stringify(house));
  const before = decodeHousehold(old);
  expect(before.town.civic.tableBook).toEqual(s.civic.tableBook);
  const after = updateHousehold(before, 'town', nextDay(before.town));
  expect(after.farm.day).toBe(before.farm.day + 1);
  expect(openPages(after.town).due).toEqual([0]);
  const updated = introduce(after.town, voice(neighbours[0]).word);
  expect(updated.friends[0].studio).toEqual({ guest: 8 });
  expect(updated.friends[0].points).toBe(20);
  expect(updated.civic.pins).toEqual([0]);
  expect(circle(updated).phase).toBe('invite');
  expect(before.town).toEqual(old.town);
});
it('fails closed on incomplete or impossible old notes without blocking other neighbours', () => {
  const s = paragraph(start());
  const corrupt = {
    ...s,
    friends: { ...s.friends, 1: { points: 1, conversation: { asked: 2, way: 8 } } },
    civic: {
      circles: { 0: { host: 0, last: 1, seen: 1, start: 0, proof: 3, plan: 1, finished: 0 } },
    },
  };
  expect(page(corrupt, 1)).toEqual({});
  expect(circle(corrupt).phase).toBe('new');
  expect(closeCircle(corrupt)).toBe(corrupt);
  expect(invite(corrupt, 0).civic.circles[0].seen).toBe(1);
  expect(ask({ ...corrupt, id: 1 }).friends[1].conversation).toEqual({ asked: 0 });
});
it('places every host and guest at the right shared table, with three discrete tray targets', () => {
  for (const p of neighbours) {
    const s = start(p.id);
    const o = placeCards(s, p.id, partner(p.id, 1));
    expect(o.square).toBe(place(p.id, s.day, s.period));
    expect(o.host).toBe(p);
    expect(o.guest.id).toBe(partner(p.id, 1));
    expect(o.trade).toHaveLength(3);
    expect(o.tone).toBeTruthy();
    for (const [i, { x, y }] of o.cups.entries()) expect(pickTopic(o, x, y)).toBe(i);
    expect(pickTopic(o, 130, 40)).toBe(-1);
  }
});
