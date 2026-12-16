import { applyMove } from './boards.js';
import { keepsake } from './keepsakes.js';
import { wordForStory } from './souvenirs.js';
import { describe, it, expect } from 'vitest';
import { jobs } from './occupations.js';
import { chapter, chapters } from './catalogue.js';
import { skillTree, allocation } from './skills.js';
import { lessons, canLearn, prior } from './lessons.js';
import { WORDS } from '../../data/opening/learning.js';
import { board, rules, evaluate } from './boards.js';
import { roomPlan, route, stride } from './shops.js';
import { initial, update, book, restore, stats } from './work.js';
import { blankJob } from './fieldwork.js';
import { service, signs, availablePartners, mastered } from './service.js';
import { capstone } from './careerMastery.js';

const pick = (career = 0, focus = 0, extra = {}) => ({
  ...initial,
  career,
  background: 0,
  books: { [career]: { ...blankJob(), focus, ...extra } },
});
const doIt = (s, type, arg) => update(s, 'workshop', { type, arg });
const view = (s) => service(s, book(s));
const load = (s) => restore(JSON.stringify(s));
const start = (
  s,
  mode = 'chapter',
  day = 0,
  choice = 0,
  duo = false,
  partner = jobs[s.career].partnerId
) => doIt(s, 'start', { mode, choice, day, duo, partner });
function solve(s) {
  for (let i = 0; i < 80; i++) {
    const d = view(s);
    if (!d.run) return s;
    if (d.label) s = doIt(s, 'word', d.label.answer);
    else if (d.desk) s = doIt(s, 'move', d.desk.playing.hint);
    else s = doIt(s, 'dispatch');
  }
  throw Error('Unfinished ' + s.career);
}
function finish(s, mode = 'chapter', day = 0, choice = 0) {
  const playing = start(s, mode, day, choice);
  if (s === playing) throw Error('Could not start ' + mode);
  return solve(playing);
}
describe('workshop book', () => {
  it('has 126 separate authored stories, rooms, crossed skill maps, kits and capstones', () => {
    expect(chapters).toHaveLength(126);
    const maps = new Set(),
      results = new Set(),
      cards = [];
    for (const k of ['title', 'tool', 'capstone', 'outcome'])
      expect(new Set(chapters.map((c) => c[k])).size).toBe(126);
    expect(new Set(chapters.flatMap((c) => c.requests)).size).toBe(378);
    for (const { id } of chapters) {
      const spec = id % 3,
        job = jobs[Math.floor(id / 3)];
      expect(chapter(job, spec).id).toBe(id);
      results.add(JSON.stringify(capstone(id).benefit));
      const tree = skillTree(job, spec);
      expect(new Set(tree.map((n) => n.skill)).size).toBe(40);
      maps.add(tree.map((n) => n.parents.join(',')).join('/'));
      expect(lessons(id)).toHaveLength(10);
      const m = roomPlan(job.index, spec);
      expect(m.crew).toHaveLength(3);
      expect(m.stations).toHaveLength(8);
      for (const st of m.stations) {
        if (!WORDS[st.word]?.ar || !route(m, m.spawn, st.target)) throw Error('Bad target ' + id);
        let x = m.spawn;
        for (const p of route(m, x, st.target)) {
          if (!m.open.has(p) || !Object.values(stride).includes(p - x))
            throw Error('Bad walk ' + id);
          x = p;
        }
      }
      for (const c of lessons(id)) {
        if (!rules[c.kind] || c.titles.length !== 4 || c.titles.some((t) => t.trim() !== t || !t))
          throw Error('Bad card ' + id);
        cards.push(c);
      }
    }
    expect(maps.size).toBe(126);
    expect(results.size).toBe(126);
    expect(cards).toHaveLength(1260);
  });
  it('has a legal shortest hint after any move in all nine mechanisms', () => {
    for (const k of Object.keys(rules))
      for (let i = 0; i < 50; i++) {
        const card = board(k, i, 1 + (i % 7));
        const v = evaluate(card, []);
        if (v.moves !== card.par || v.done) throw Error(k);
        for (const m of v.available) {
          const moves = [m];
          let d = evaluate(card, moves);
          while (!d.done) {
            const previous = d.moves;
            moves.push(d.hint);
            d = evaluate(card, moves);
            if (!d || d.moves !== previous - 1) throw Error(k + ' bad hint');
          }
          if (d.visible.join() !== card.target.join()) throw Error('Bad goal ' + k);
        }
      }
  });
  it('presents four distinct readable options across the entire cross-training roster', () => {
    for (const [id, job] of jobs.entries())
      for (const other of jobs) {
        if (other === job) continue;
        for (let n = 0; n < 7; n++) {
          const candidates = signs(job, id % 3, { partner: other.index, day: n, attempt: n % 5 });
          for (const [i, s] of candidates.entries()) {
            const words = s.choices.map((label) =>
              label
                .split('/')
                .map((w) => WORDS[w][i === 1 ? 'en' : 'ar'])
                .join()
            );
            if (words.some((w) => !w) || new Set(words).size < 4 || !s.choices.includes(s.answer))
              throw Error('Bad sign ' + id + ' ' + other.index);
          }
        }
      }
  });
  it('solves every story, trial and return visit across the professions', () => {
    for (const job of jobs)
      for (const spec of [0, 1, 2]) {
        let s = pick(job.index, spec);
        for (const mode of ['chapter', 'chapter', 'chapter', 'trial', 'daily']) {
          s = finish(s, mode, job.index + spec);
          if (view(s).r.last.score !== 3) throw Error('Not gold ' + job.index);
        }
        const r = view(s).r;
        expect(r.stamps).toEqual(Array(10).fill(3));
        expect(r.complete).toBe(3);
        expect(mastered(r)).toBe(true);
        expect(r.visits).toBe(1);
        expect(s.books[job.partnerId].earned).toBeGreaterThanOrEqual(5);
        expect(load(s)).toEqual(s);
        expect(book(s).completed).toEqual([0, 0, 0]);
        expect(book(s).orders).toBe(0);
      }
  }, 25000);
  it('retains straight-rank saves, validates crossed paths and applies each exact commission benefit', () => {
    const before = pick(6, 1, { earned: 90, ranks: [2, 1, 4, 5, 3, 1, 0, 0, 8, 4, 9, 2] });
    expect(load(before)).toEqual(before);
    let s = before;
    const tree = skillTree(jobs[6], 1);
    const crossing = tree.find((n) => n.branch !== 0 && n.tier === 4 && n.parents.includes(2));
    expect(crossing).toBeTruthy();
    expect(update(s, 'learn', 39)).toBe(s);
    const old = allocation(book(s), 1);
    s = update(s, 'learn', crossing.index);
    expect(allocation(book(s), 1)[crossing.stat]).toBe(old[crossing.stat] + crossing.amount);
    expect(prior(book(s), 1).has(crossing.index)).toBe(true);
    expect(load(s)).toEqual(s);
    const refund = update(s, 'returnSpec');
    expect(book(refund).ranks).toEqual([2, 1, 4, 5, 0, 0, 0, 0, 8, 4, 9, 2]);
    expect(stats(refund).spare - stats(s).spare).toBe(5);
    const earned = book(s).earned;
    const reset = update(s, 'respec');
    expect(stats(reset).spare).toBe(earned);
    s.books[6].learned[1] = [0, 1, 2, 39];
    expect(book(load(s)).learned).toEqual({});
  });
  it('can train all 5,040 skills, including via diagonal prerequisites, and never charges a second time', () => {
    for (const job of jobs) {
      let s = pick(job.index, 0, { earned: 120 });
      for (const spec of [0, 1, 2]) {
        s = update(s, 'focus', spec);
        const tree = skillTree(job, spec);
        for (let n = 0; n < 40; n++) {
          const known = prior(book(s), spec);
          const id = job.index * 3 + spec;
          const options = tree.filter((t) => canLearn(id, known, t.index));
          const t =
            options.find((o) => o.parents.length && !known.has(o.parents[0])) || options.at(-1);
          const next = update(s, 'learn', t.index);
          if (next === s || update(next, 'learn', t.index) !== next)
            throw Error('Checkpoint ' + t.id);
          s = next;
        }
        expect(prior(book(s), spec).size).toBe(40);
      }
      expect(load(s)).toEqual(s);
      expect(stats(s).spare).toBe(0);
      expect(stats(update(s, 'respec')).spare).toBe(120);
      expect(book(update(s, 'prestige')).learned).toEqual({});
    }
  }, 15000);
  it('keeps the other books and clears only a damaged active card', () => {
    let s = finish(pick(16, 2));
    s = start(s);
    s = doIt(s, 'word', view(s).label.answer);
    s = doIt(s, 'move', view(s).desk.playing.hint);
    expect(load(s)).toEqual(s);
    const earned = book(s).earned;
    book(s).workshops[2].run.boards[0].actions = ['bad'];
    const after = load(s);
    expect(view(after).r.run).toBeNull();
    expect(view(after).r.complete).toBe(1);
    expect(book(after).earned).toBe(earned);
    expect(after.books[jobs[16].partnerId]).toEqual(s.books[jobs[16].partnerId]);
  });
  it('uses a single daily bonus, a real partner share, mastery rank effects and free task replay', () => {
    let s = finish(pick());
    expect(start(s, 'trial')).toBe(s);
    expect(start(s, 'practice', 0, 8)).toBe(s);
    expect(availablePartners(s, jobs[0])).toHaveLength(1);
    s = solve(start(s, 'daily', 6, 0, true));
    expect(view(s).r.last.fresh).toBe(true);
    expect(view(s).r.team).toBe(1);
    const paid = view(s).r.last;
    s = finish(s, 'daily', 6);
    expect(view(s).r.last.fresh).toBe(false);
    expect(view(s).r.last.tokens).toBeLessThan(paid.tokens);
    s = finish(s, 'daily', 7);
    s = finish(s, 'practice', 7, 9);
    expect(view(s).r.visits).toBe(2);
    expect(view(s).r.week.filter(Boolean)).toHaveLength(2);
    expect(doIt(s, 'dispatch')).toBe(s);
  });
  it('applies training, resource expenses, tea and specialist kit once, no duplicate payments', () => {
    const fresh = pick(0, 0, { earned: 40 });
    let s = start(fresh);
    for (const i of [0, 10, 20, 30]) s = update(s, 'learn', i);
    s = doIt(s, 'word', view(s).label.answer);
    const { desk } = view(s);
    expect(desk.limit - desk.card.par).toBe(2);
    expect(desk.allowance).toBe(1);
    expect(desk.cost).toBe(0);
    s = doIt(s, 'hint');
    expect(view(s).grade.score).toBe(3);
    s = doIt(s, 'use');
    expect(book(s).power).toBe(3);
    expect(doIt(s, 'use')).toBe(s);
    s = solve(s);
    expect(view(s).r.last.tokens).toBe(17);
    s = start(s);
    s = doIt(s, 'kit');
    expect(doIt(s, 'kit')).toBe(s);
    s = doIt(s, 'tea');
    expect(doIt(s, 'tea')).toBe(s);
    s = doIt(s, 'word', view(s).label.answer);
    expect(view(s).desk.cost).toBe(0);
    s = doIt(s, 'cancel');
    expect(view(s).r.complete).toBe(1);
    s = doIt(start(s), 'word', view(start(s)).label.answer);
    const used = doIt(s, 'use');
    expect(book(s).power - book(used).power).toBe(2);
    expect(load(used)).toEqual(used);
  });
});

it('uses the described direction for a carousel and the four corners of a tray', () => {
  const six = [1, 2, 3, 4, 5, 6];
  expect(applyMove('R', six, 2)).toEqual([1, 2, 5, 3, 4, 6]);
  expect(applyMove('M', six, 0)).toEqual([4, 1, 3, 5, 2, 6]);
});
it('awards one distinct native keepsake per story and validates the wall against finished chapters', () => {
  const patterns = new Set();
  for (const { id } of chapters) {
    const pixels = Array(256).fill('');
    const g = {
      save() {},
      translate() {},
      restore() {},
      fillRect(x, y, w, h) {
        for (let j = y; j < y + h; j++)
          for (let i = x; i < x + w; i++) {
            if (i < 0 || i > 15 || j < 0 || j > 15 || !g.fillStyle)
              throw Error('Invalid miniature ' + id);
            pixels[j * 16 + i] = g.fillStyle;
          }
      },
    };
    keepsake(g, id);
    patterns.add(pixels.join());
    const job = jobs[Math.floor(id / 3)];
    for (const n of [0, 1, 2]) expect(WORDS[wordForStory(job, id % 3, n)].ar).toBeTruthy();
  }
  expect(patterns.size).toBe(126);
  let s = finish(finish(finish(pick())));
  expect(s.shelf).toEqual([0]);
  expect(update(s, 'shelf', 1)).toBe(s);
  expect(load({ ...s, shelf: [2, 0, 0, -1, 3, 'invalid'] }).shelf).toEqual([0]);
  s = update(s, 'shelf', 0);
  expect(load(s).shelf).toEqual([]);
});
it('keeps the active hint across a return and can restore mastery through three bronze trials', () => {
  let s = finish(finish(finish(pick())));
  for (let i = 0; i < 3; i++) {
    s = start(s, 'trial');
    const { answer, choices } = view(s).label;
    for (let k = 0; k < 5; k++)
      s = doIt(
        s,
        'word',
        choices.find((c) => c !== answer)
      );
    s = doIt(s, 'word', answer);
    while (view(s).step.station === 2) {
      s = load(doIt(s, 'hint'));
      expect(view(s).desk.log.advice).toBe(true);
      expect(doIt(s, 'hint')).toBe(s);
      s = doIt(s, 'move', view(s).desk.playing.hint);
    }
    s = solve(s);
    expect(view(s).r.medal).toBe(1);
    expect(view(s).master).toBe(i === 2);
  }
});
