import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { initial, neighbours, lanes, nextDay, visit } from './town.js';
import { memoryOf } from './memories.js';
import {
  townMap,
  entry,
  approach,
  reached,
  touchable,
  stride,
  path,
  tile,
  columns,
  counters,
} from './lane.js';
import { projects } from './projects.js';
import { districts } from './district.js';
import {
  partner,
  recipient,
  plan,
  finish,
  story,
  stage,
  greet,
  give,
  readMail,
  mailDue,
  thankYou,
  enrol,
  cardWords,
  carry,
  pin,
  links,
  tracked,
  worksite,
  cup,
  hosting,
  shop,
  expectedVisit,
  recollection,
  bond,
} from './society.js';
import { joinHousehold, updateHousehold, decodeHousehold } from '../household/ledger.js';

const reload = (book) => decodeHousehold(JSON.parse(JSON.stringify(book)));
const at = (s, k) => approach(townMap(s).byKey[k]).find((p) => townMap(s).open.has(p));

it('keeps 500 individual beginnings, outcomes and local or family contacts', () => {
  const histories = neighbours.flatMap((n) => memoryOf(n));
  expect(histories.every((x) => x.length > 15)).toBe(true);
  expect(new Set(histories).size).toBe(1000);
  expect(projects.length).toBe(25);
  expect(districts.map((d) => d.name)).toEqual(lanes);
  for (const { id, name, lane } of neighbours) {
    expect(neighbours[partner(id, 0)].lane).toBe(lane);
    expect(neighbours[partner(id, 1)].lane).not.toBe(lane);
    expect(neighbours[partner(id, 1)].name.split(' ')[1]).toBe(name.split(' ')[1]);
    for (const choice of [0, 1]) {
      const s = enrol(visit({ ...initial(), id }), id, choice);
      const words = cardWords(s, id);
      expect(words).toContain(plan(s, id).word);
      expect(new Set(words.map((w) => WORDS[w].en)).size).toBe(3);
      expect(words.every((w) => WORDS[w].ar && WORDS[w].tr)).toBe(true);
    }
  }
});
it('keeps a clear floor route to every door, stall, neighbour and project on all rotas and frontages', () => {
  for (let lane = 0; lane < lanes.length; lane++)
    for (let day = 0; day < 4; day++)
      for (let period = 0; period < 3; period++)
        for (let style = 0; style < 3; style++) {
          const s = { ...initial(), id: lane * 20, day, period, designs: { [lane]: { style } } };
          const map = townMap(s),
            start = entry(s);
          const reached = new Set([start]);
          const deltas = Object.values(stride);
          for (const p of reached)
            for (const delta of deltas) if (map.open.has(p + delta)) reached.add(p + delta);
          expect(reached.size).toBe(map.open.size);
          const occupied = new Set();
          for (const o of map.objects) {
            for (let y = o.y + 1 - o.h; y <= o.y; y++)
              for (let x = o.x; x < o.x + o.w; x++) {
                const pos = tile(x, y);
                if (occupied.has(pos))
                  throw Error('Overlapping street features on ' + map.key + ' at ' + pos);
                occupied.add(pos);
              }
            if (touchable(o) && !approach(o).some((p) => reached.has(p)))
              throw Error('Unreachable ' + o.key + ' on ' + map.key);
          }
          expect(
            map.groups.every(
              (g) => g.people.length === 5 && g.people.every((p) => map.open.has(entry(s, p.id)))
            )
          ).toBe(true);
        }
}, 15000);
it('carries a chosen request only at the correct contact, with a delayed reply across a saved household day', () => {
  let b = joinHousehold();
  const change = (next) => {
    b = reload(updateHousehold(b, 'town', next));
  };
  const start = b.town;
  expect(enrol(start, 0, 0)).toBe(start);
  change(enrol(visit(start), 0, 1));
  const owner = 0,
    guest = recipient(b.town, owner),
    word = plan(b.town, owner).word;
  expect(tracked(b.town)).toBe(owner);
  expect(links(b.town).carry).toEqual([owner]);
  const s = { ...b.town, id: guest },
    map = townMap(s),
    goal = map.byKey['person' + guest],
    route = path(map, entry(s), goal);
  const final = route.at(-1) ?? entry(s);
  expect(reached(goal, final)).toBe(true);
  expect(carry(s, owner, guest, goal.pos, word)).toBe(s);
  expect(carry(s, owner, guest, final, 'wrong')).toBe(s);
  expect(carry(s, owner, owner, final, word)).toBe(s);
  change(carry(s, owner, guest, final, word));
  expect(stage(b.town, owner)).toBe('tomorrow');
  expect(carry(b.town, owner, guest, final, word)).toBe(b.town);
  expect(b.town.friends[guest].introductions).toBe(1);
  change({ ...b.town, id: owner });
  expect(finish(b.town, owner)).toBe(b.town);
  change(nextDay(b.town));
  expect(b.farm.day).toBe(2);
  expect(links(b.town).reply).toEqual([owner]);
  change(finish(b.town, owner));
  expect(stage(b.town, owner)).toBe('done');
  expect(tracked(b.town)).toBeNull();
  expect(finish(b.town, owner)).toBe(b.town);
  expect(recollection(b.town, owner)).not.toBe(recollection(start, owner));
  expect(b.town.friends[owner].points).toBe(6);
  expect(worksite(b.town, 0).votes).toEqual([0, 1]);
  expect(story(b.town, 0)).toEqual({ choice: 1, started: 0, carried: 0, finished: 1 });
});
it('accepts both designs and shows the four permanent stages of a street project', () => {
  let s = initial();
  for (let id = 0; id < 20; id++) {
    s = enrol(visit({ ...s, id }), id, id % 2);
    const guest = recipient(s, id);
    s = { ...s, id: guest };
    s = carry(s, id, guest, at(s, 'person' + guest), plan(s, id).word);
  }
  s = nextDay(s);
  for (let id = 0; id < 20; id++) {
    s = finish({ ...s, id }, id);
    expect(worksite(s, 0).tier).toBe(id < 4 ? 1 : id < 11 ? 2 : id < 19 ? 3 : 4);
  }
  expect(worksite(s, 0)).toMatchObject({ merged: true, votes: [10, 10], total: 20, next: null });
  expect(worksite(s, 1).tier).toBe(0);
});
it('remembers free birthday cards, favourite gifts, thank-you notes and pins without extra inventory', () => {
  let s = initial();
  expect(greet(s, 1, 0)).toBe(s);
  s = pin(greet(s, 0, 0), 0);
  expect(greet(s, 0, 1)).toBe(s);
  expect(mailDue(s, 0)).toBe(false);
  expect(thankYou(s, 0)).toContain('card');
  s = give(s);
  expect(give(s)).toBe(s);
  expect(s.inventory[0]).toBe(0);
  expect(s.friends[0].points).toBe(5);
  expect(bond(s, 0)).toBe('Friend');
  s = reload(joinHousehold(null, nextDay(s))).town;
  expect(s.civic.pins).toEqual([0]);
  expect(thankYou(s, 0)).toContain('dates');
  expect(mailDue(s, 0)).toBe(true);
  s = readMail(s, 0);
  expect(readMail(s, 0)).toBe(s);
  expect(mailDue(s, 0)).toBe(false);
});
it('only welcomes a visitor at an invited open door and shares the table once a day', () => {
  const fresh = initial();
  const position = at(fresh, 'house0');
  expect(hosting(fresh, 0, position)).toBe(false);
  let s = give(visit(fresh));
  expect(hosting(s, 0, position)).toBe(true);
  expect(hosting(s, 0, position + columns)).toBe(false);
  expect(hosting({ ...s, period: 1 }, 0, position)).toBe(false);
  expect(expectedVisit({ ...s, period: 1 }, 0)).toEqual({ day: 2, period: 2 });
  expect(cup(s, 0, position, 1)).toBe(s);
  s = cup(s, 0, position, 0);
  expect(cup(s, 0, position, 0)).toBe(s);
  expect(s.friends[0].visits).toBe(1);
  expect(s.inventory).toEqual(give(visit(fresh)).inventory);
});
it('uses the shared price, stock and shop timetable with no remote purchases', () => {
  for (let i = 0; i < counters.length; i++)
    for (let period = 0; period < 3; period++) {
      const s = { ...initial(), period };
      const pos = at(s, 'shop' + i);
      const item = counters[i].stock[0];
      expect(shop(s, pos + columns, i, item, true)).toBe(s);
      const next = shop(s, pos, i, item, true);
      if (counters[i].hours.includes(period)) {
        expect(next.coins).toBeLessThan(s.coins);
        expect(shop(next, pos, i, item, false)).toEqual(s);
      } else expect(next).toBe(s);
    }
});

import {
  lessons,
  teach,
  nextLesson,
  progress,
  arrangement,
  nextShift,
  professions,
} from './workshop.js';
it('respects the mentor shift, the word order, the previous lesson and a single daily turn per teacher', () => {
  for (const job of professions) {
    const { id } = neighbours.find((n) => n.job === job);
    let s = { ...initial(), id, friends: { [id]: { points: 5 } } };
    for (let i = 0; i < 3; i++) {
      const lesson = nextLesson(s, job);
      const words = lessons[lesson].words;
      expect(lessons[lesson].index).toBe(i);
      expect(words.every((w) => WORDS[w].ar && WORDS[w].tr)).toBe(true);
      expect(new Set(words.map((w) => WORDS[w].en)).size).toBe(3);
      const slot = nextShift(s, id);
      s = { ...s, ...slot };
      const pos = at(s, 'person' + id);
      expect(teach(s, id, pos, lesson, arrangement(lesson, id))).toBe(s);
      expect(teach(s, id, pos, lesson + 1, words)).toBe(s);
      expect(teach(s, id, 0, lesson, words)).toBe(s);
      const before = s;
      s = teach(s, id, pos, lesson, words);
      expect(s).not.toBe(before);
      expect(teach(s, id, pos, lesson, words)).toBe(s);
      if (i < 2) expect(teach(s, id, pos, lesson + 1, lessons[lesson + 1].words)).toBe(s);
      s = reload(joinHousehold(null, nextDay(s))).town;
    }
    expect(nextLesson(s, job)).toBe(-1);
    expect(progress(s, job)).toBe(3);
    expect(s.friends[id].points).toBe(11);
  }
});

import { words, discover, detail, collected } from './discoveries.js';
it('connects every street detail to real curriculum text and keeps first sightings', () => {
  let s = initial();
  for (let lane = 0; lane < 25; lane++) {
    for (const item of townMap(s, lane).objects) {
      if (item.type === 'person') continue;
      expect(WORDS[detail(item).word].tr).toBeTruthy();
      s = discover(s, item, lane);
      expect(discover(s, item, lane)).toBe(s);
    }
  }
  expect(collected(s)).toEqual(words);
  expect(s.civic.words.bab).toEqual({ lane: 0, day: 0 });
});

import { roots, tale, findObject } from './families.js';
it('opens each family history through real introductions, an inspectable object and a close friendship', () => {
  expect(roots.length).toBe(25);
  expect(new Set(roots.flatMap((f) => f.people.map((n) => n.id))).size).toBe(500);
  expect(new Set(roots.flatMap((f) => f.parts)).size).toBe(100);
  for (const f of roots) {
    let s = initial();
    expect(tale(s, f).open).toBe(0);
    for (const n of f.people.slice(0, 3)) s = visit({ ...s, id: n.id });
    expect(tale(s, f).open).toBe(2);
    const travel = findObject(s, f.word);
    const map = townMap(travel);
    const object = map.byKey[travel.civic.target];
    expect(detail(object).word).toBe(f.word);
    expect(path(map, entry(travel), object)).toBeTruthy();
    s = discover(s, object, map.lane);
    expect(tale(s, f).open).toBe(3);
    for (let d = 0; d < 11; d++) s = visit(nextDay(s));
    expect(tale(s, f).open).toBe(4);
  }
});
