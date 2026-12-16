import { activePin, exhibitions, pinLevel } from './exhibitions.js';
import { fieldNotes, readNotes } from './notes.js';
import { expect, it } from 'vitest';
import { designByShape } from '../life/furnishings.js';
import { jobs } from './occupations.js';
import { commissions } from './commissions.js';
import { blankJob, station, grade } from './fieldwork.js';
import { skillTree, allocation, limits, resourceActions, toolPrice } from './skills.js';
import { initial, key, book, stats, update, order, restore } from './work.js';
import { districtPlans, honours, districtReport } from './district.js';
import { guide, play, puzzleFor, resume } from './puzzles.js';
import { allDomains, domainFor, mastery, emptyPerks } from './practice.js';
import { notePractice, noteTotal, readPractice, readPerks } from './links.js';

const memory = () => {
  const map = new Map();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
};
const start = (background = 0) => update(initial, 'start', background);
const reload = (state) => restore(JSON.stringify(state));
const select = (s, index, spec = 0) => update(update(s, 'select', index), 'focus', spec);
const desk = (s) => station(s, book(s));
const withBook = (patch = {}, s = start()) => ({
  ...s,
  books: { ...s.books, [s.career]: { ...book(s), ...patch } },
});
const advance = (s) => update(s, 'move', guide(desk(s).puzzle));
function finish(state) {
  const { focus, completed } = book(state);
  for (let i = 0; i < 65; i++) {
    if (!stats(state).energy) state = update(state, 'rest');
    state = advance(state);
    if (book(state).completed[focus] > completed[focus]) return state;
  }
  throw Error('Puzzle unavailable at ' + state.career + '.' + focus);
}

it('retains a pre-commission ledger, a paused job and a second paused specialism', () => {
  const legacy = {
    earned: 170,
    orders: 164,
    spent: 1,
    tokens: 252,
    sequence: 164,
    study: 10,
    rest: 20,
    gear: [5, 3, 1],
    ranks: Array(12).fill(8),
  };
  let s = reload({ ...start(), books: { 0: legacy } });
  expect(book(s)).toMatchObject({ ...blankJob(), ...legacy });
  expect(stats(s)).toMatchObject({ level: 40, spare: 24 });
  s = advance(s);
  const first = desk(s).puzzle;
  s = advance(select(s, 0, 2));
  expect(desk(reload(s)).puzzle).toEqual(desk(s).puzzle);
  s = select(reload(select(s, 4, 1)), 0, 0);
  expect(desk(s).puzzle).toEqual(first);
  s = finish(s);
  expect(book(s).earned).toBe(170);
  expect(book(s).orders).toBe(164);
  expect(book(s).dispatches[2].moves).toHaveLength(1);
  expect(book(s).dispatches[0]).toBeUndefined();
});
it('ignores broken books, impossible inputs and already settled puzzle histories', () => {
  const ok = advance(start());
  const bad = reload({
    ...ok,
    claimed: { unknown: 2, care: -1, industry: 1 },
    books: { ...ok.books, 3: {}, 999: book(ok) },
  });
  expect(bad.books).toEqual(ok.books);
  expect(bad.claimed).toEqual({ industry: 1 });
  const moves = [];
  let p = desk(start()).puzzle;
  while (!p.done) {
    moves.push(guide(p));
    p = play(p, moves.at(-1));
  }
  for (const seq of [[26], [-1], [24], Array(182).fill(0), moves]) {
    const s = reload(withBook({ orders: 2, dispatches: { 0: { moves: seq } } }));
    expect(desk(s).puzzle.moves).toBe(0);
    expect(book(s).orders).toBe(2);
  }
});
it('has three different playable projects, matching art and a working partner for every job', () => {
  const ids = new Set(),
    uses = new Set();
  expect(jobs.length).toBeGreaterThanOrEqual(42);
  expect(new Set(commissions.flat().map((c) => c.brief)).size).toBe(jobs.length * 3);
  for (const j of jobs) {
    expect(jobs[j.partnerId].title).toBe(j.partner);
    expect(j.partnerId).not.toBe(j.index);
    expect(designByShape[j.bench]).toBeTruthy();
    expect(resourceActions[j.resource]).toBeTruthy();
    expect(new Set(commissions[j.index].map((c) => c.kind)).size).toBe(3);
    for (let spec = 0; spec < 3; spec++) {
      uses.add(domainFor(j, spec));
      const tree = skillTree(j, spec);
      expect(tree).toHaveLength(40);
      for (const t of tree) {
        if (t.parent && !ids.has(t.parent)) throw Error('Unknown parent ' + t.parent);
        ids.add(t.id);
        const b = blankJob();
        b.ranks[t.slot] = t.tier - 1;
        const before = allocation(b, spec)[t.stat];
        b.ranks[t.slot]++;
        if (allocation(b, spec)[t.stat] !== before + t.amount)
          throw Error('Unapplied node ' + t.id);
      }
    }
  }
  expect(uses).toEqual(new Set(allDomains));
  expect(ids.size).toBe(jobs.length * 3 * 40);
});
it('reconstructs solvable beginner, advanced and master boards at gold across the catalogue', () => {
  for (const j of jobs)
    for (let spec = 0; spec < 3; spec++)
      for (const round of [0, 1, 3, 4, 6, 19]) {
        const start = puzzleFor(j.index, spec, round);
        let p = start;
        const moves = [];
        for (let i = 0; !p.done && i < 60; i++) {
          moves.push(guide(p));
          p = play(p, moves.at(-1));
        }
        if (!p.done || p.misses || p.moves > p.par || !resume(j.index, spec, round, moves).done)
          throw Error('Unsolved ' + j.title + ' / ' + spec + ' / ' + round);
      }
});
it('keeps mistakes, energy, quality, rest and hints local to the current shift', () => {
  let s = start(1);
  const p = desk(s).puzzle,
    wrong = (guide(p) + 1) % p.size;
  s = update(s, 'move', wrong);
  expect(desk(s).puzzle.misses).toBe(1);
  expect(stats(s).energy).toBe(7);
  s = update(s, 'clue');
  expect(update(s, 'clue')).toBe(s);
  const { puzzle, run, info } = desk(s);
  expect(grade(puzzle, run, info).stars).toBe(1);
  for (let n = 0; n < 7; n++) s = update(s, 'move', wrong);
  expect(stats(s).energy).toBe(0);
  expect(advance(s)).toBe(s);
  s = update(s, 'rest');
  expect(desk(s).puzzle.moves).toBe(8);
  s = update(s, 'resetProject');
  expect(desk(s).run.hints).toBe(1);
  s = finish(s);
  expect(book(s).ratings[0]).toBe(2);
  expect(book(s).orders).toBe(0);
  expect(order(s)).toEqual(order(start(1)));
});
it('spends each signature once, allows ultimates after three jobs and caps tool costs', () => {
  for (const resource of Object.keys(resourceActions)) {
    const j = jobs.find((j) => j.resource === resource);
    let s = select(start(3), j.index);
    expect(update(s, 'ultimate')).toBe(s);
    s = update(s, 'signature');
    expect(desk(s).info.power).toBe(0);
    expect(desk(s).run.boost).toBe(true);
    expect(update(s, 'signature')).toBe(s);
    s = finish(s);
    expect(book(s).last.signature).toBe(true);
    s = finish(finish(s));
    expect(desk(s).info.level).toBe('Journeyman');
    expect(update(s, 'ultimate')).toBe(s);
    s = update(s, 'answer', order(s).right);
    s = update(s, 'ultimate');
    expect(desk(s).run.ultimate).toBe(true);
    s = finish(s);
    expect(book(s).last.ultimate).toBe(true);
    s = finish(finish(s));
    expect(desk(s).info.level).toBe('Master');
  }
  let s = withBook({ tokens: 36 });
  s = update(update(s, 'equip', 2), 'equip', 1);
  expect(book(s)).toMatchObject({ tokens: 0, tools: 3, equipped: 1 });
  s = update(s, 'equip', 2);
  expect(desk(s).info.cap).toBe(6);
  expect(book(update(s, 'equip', 0)).tools).toBe(3);
});
it('records every district workshop once, keeps town bonuses after respec and rewards partners', () => {
  let s = start(4);
  expect(honours(s)).toEqual(Array(6).fill(false));
  for (const plan of districtPlans) {
    expect(new Set(plan.orders.map((t) => t.job.index)).size).toBe(7);
    for (const { job, spec } of plan.orders) {
      expect(job.district).toBe(plan.d);
      s = finish(select(s, job.index, spec));
    }
    expect(districtReport(reload(s), plan.d)).toMatchObject({ complete: true, total: 7 });
  }
  s = select(s, 0);
  const before = book(select(s, jobs[0].partnerId)).earned;
  expect(desk(s).info.joined).toBe(true);
  s = withBook({ earned: 10 }, s);
  for (let n = 0; n < 10; n++) s = update(s, 'train', 0);
  s = update(finish(s), 'respec');
  expect(book(select(s, jobs[0].partnerId)).earned).toBe(before + 1);
  expect(honours(s)).toEqual(Array(6).fill(true));
  const { info } = desk(s);
  expect(info.skill).toMatchObject({ rest: 1, recharge: 1, fee: 2, grace: 2, help: 1 });
  expect(toolPrice(info, 1)).toBe(8);
  expect(toolPrice(info, 2)).toBe(20);
});
it('uses actual totals safely after undo, then spends practice XP once across matching trades', () => {
  const store = memory();
  for (const d of allDomains) {
    expect(noteTotal(d, 12, store)).toBe(true);
    expect(noteTotal(d, 10, store)).toBe(false);
    expect(noteTotal(d, 12, store)).toBe(false);
    expect(noteTotal(d, 15, store)).toBe(true);
    expect(notePractice(d, 3, store)).toBe(true);
    expect(readPractice(store)[d]).toBe(18);
  }
  expect(notePractice('other', 1, store)).toBe(false);
  expect(notePractice('care', -1, store)).toBe(false);
  expect(mastery(18)).toEqual({ rank: 4, next: 25 });
  expect(mastery(500)).toEqual({ rank: 10, next: null });
  const from = start();
  expect(update(from, 'claim', { domain: 'riding', total: 9 })).toBe(from);
  let s = update(from, 'claim', { domain: 'cooking', total: 18 });
  expect(book(s).earned).toBe(6);
  expect(order(s)).toEqual(order(from));
  s = select(reload(s), jobs.find((j) => j.title === 'Cook').index);
  expect(update(s, 'claim', { domain: 'cooking', total: 18 })).toBe(s);
  expect(desk(s).info.practice.rank).toBe(4);
});
it('delivers bounded account perks without counterfeiting order completions', () => {
  const store = memory();
  let s = start();
  const perks = () => {
    store.setItem(key, JSON.stringify(s));
    return readPerks(store);
  };
  expect(perks()).toEqual(emptyPerks());
  for (let n = 0; n < 5; n++) {
    for (const job of jobs)
      for (let spec = 0; spec < 3; spec++) s = finish(select(s, job.index, spec));
    if (n === 1) expect(new Set(Object.values(perks()))).toEqual(new Set([1]));
  }
  expect(Object.values(s.books).every((b) => b.orders === 0 && b.sequence === 0)).toBe(true);
  for (const job of jobs) {
    s = select(s, job.index);
    for (let k = 0; k < 12; k++) for (let q = 0; q < 5; q++) s = update(s, 'train', k);
  }
  expect(new Set(Object.values(perks()))).toEqual(new Set([2]));
  expect(
    readPerks({
      getItem() {
        throw Error('denied');
      },
    })
  ).toEqual(emptyPerks());
});
it('applies a soft cap, a hard cap and account-wide prestige without losing kit or old progress', () => {
  let s = withBook({
    earned: 120,
    gear: [5, 5, 1],
    tokens: 100,
    completed: [10, 4, 6],
    ranks: Array(12).fill(10),
  });
  const { raw, cap } = stats(s);
  expect(cap).toBe(Math.min(60, 40 + Math.floor((raw - 40) / 2)));
  for (let i = 1; i <= limits.prestige; i++) {
    s = update(withBook({ earned: 120 }, s), 'prestige');
    expect(book(s)).toMatchObject({
      earned: 0,
      prestige: i,
      tokens: 100,
      completed: [10, 4, 6],
      gear: [5, 5, 1],
    });
    expect(stats(select(s, 30)).cap).toBe(12 + i);
    expect(stats(s).spare).toBe(0);
  }
  s = withBook({ earned: 120 }, s);
  expect(update(s, 'prestige')).toBe(s);
});

it('annotates each kind of board as soon as the fourth Practice node is trained', () => {
  const tested = new Set();
  for (const job of jobs)
    for (let spec = 0; spec < 3; spec++) {
      const kind = commissions[job.index][spec].kind;
      if (tested.has(kind)) continue;
      tested.add(kind);
      let s = withBook({ earned: 4 }, select(start(), job.index, spec));
      for (let i = 0; i < 4; i++) {
        expect(desk(s).info.annotated).toBe(false);
        s = update(s, 'train', spec * 4 + 2);
      }
      expect(desk(s).info.annotated).toBe(true);
      expect(skillTree(job, spec).find((t) => t.slot === spec * 4 + 2 && t.tier === 4).title).toBe(
        fieldNotes[kind][0]
      );
      let p = desk(s).puzzle;
      while (!p.done) {
        expect(readNotes(p)).not.toMatch(/undefined|NaN/);
        p = play(p, guide(p));
      }
    }
  expect(tested).toEqual(new Set(Object.keys(fieldNotes)));
});

it('suspends and resumes separate standard and exhibition boards, even across a settled job', () => {
  const locked = start();
  expect(update(locked, 'exhibit', true)).toBe(locked);
  let s = withBook({ earned: 12, completed: [1, 1, 1] });
  s = advance(s);
  const workshop = desk(s).puzzle;
  s = advance(update(s, 'exhibit', true));
  const exhibition = desk(s).puzzle;
  expect(exhibition.round).toBeGreaterThan(workshop.round);
  s = update(reload(s), 'exhibit', false);
  expect(desk(s).puzzle).toEqual(workshop);
  s = update(finish(s), 'exhibit', true);
  expect(desk(s).puzzle).toEqual(exhibition);
  s = finish(s);
  expect(book(s).last).toMatchObject({ goalMet: false, exhibit: true, stars: 2 });
  expect(book(s).showcase).toEqual([2, 0, 0]);
  expect(update(s, 'pin', 0)).toBe(s);
  const regular = desk(update(s, 'exhibit', false));
  expect(regular.puzzle.round).toBe(workshop.round + 1);
});
it('lets all 42 exhibits earn gold, pin one bonus at a time and keep it across prestige', () => {
  expect(new Set(exhibitions.map((e) => e.stamp.join('-'))).size).toBe(jobs.length);
  expect(new Set(exhibitions.map((e) => e.title)).size).toBe(jobs.length);
  let s = start();
  for (const j of jobs) {
    s = select(s, j.index);
    for (let k = 0; k < 4; k++) s = update(s, 'answer', order(s).right);
  }
  for (const j of jobs) {
    s = select(s, j.index);
    for (let k = 0; k < 3; k++) s = finish(update(s, 'focus', k));
    s = update(s, 'exhibit', true);
    expect(book(s).exhibit).toBe(true);
    for (let k = 0; k < 3; k++) {
      s = update(s, 'focus', k);
      for (let q = 0; q < 4; q++) s = update(s, 'train', k * 4 + 2);
      if (desk(s).goal.goal.startsWith('Use ')) s = update(s, 'signature');
      s = reload(finish(s));
      expect(book(s).last).toMatchObject({ exhibit: true, goalMet: true, stars: 3 });
    }
    expect(pinLevel(book(s))).toBe(3);
    s = update(s, 'pin', j.index);
    expect(activePin(s)).toMatchObject({ id: j.index, tier: 3 });
    const { stat } = activePin(s);
    expect(desk(s).info.skill[stat]).toBe(desk(update(s, 'pin', null)).info.skill[stat] + 3);
    expect(book(s).orders).toBe(4);
  }
  s = update(withBook({ earned: 120 }, s), 'prestige');
  expect(activePin(reload(s)).tier).toBe(3);
  expect(activePin(update(s, 'pin', null))).toBeNull();
  expect(activePin(reload({ ...s, pin: 999 }))).toBeNull();
});
