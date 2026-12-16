import { expect, it } from 'vitest';
import { checkHarakat, checkMechanical } from '../../../../scripts/revamp/check-arabic.mjs';
import { WORDS } from '../../../data/opening/learning.js';
import { requests, requestsById } from './list.js';
import { pairs, earlierRequest, connections } from './remember.js';
import { displayFor, paintDisplay } from './samples.js';
import { dialogue } from './form.js';
import { initial, update, restore, book } from '../work.js';
import { roomPlan, px, route } from '../shops.js';
import { requestMarker } from '../requestArt.js';
import { jobs } from '../occupations.js';
import {
  requestView,
  matchingRequest,
  nextRequest,
  checkMessage,
  entryFor,
  blocks,
  stationFor,
  wordsOf,
  restoreRequests,
  FIND,
  ASK,
  HEAR,
  WRITE,
  SEND,
  DONE,
  RECALL,
  CLOSED,
} from './desk.js';

const start = () => update(initial, 'start', 3);
const saved = (s) => restore(JSON.stringify(s));
const move = (s, op, value, id = s.requests?.open, station = requestView(s).station) =>
  update(s, 'request', { op, id, station, value });
function open(s, r) {
  const now = move(s, 'start', undefined, r.id);
  if (!r.source) return now;
  expect(requestView(now).step).toBe(FIND);
  expect(move(now, 'find', undefined, r.id, 0)).toBe(now);
  expect(move(now, 'ask', 1)).toBe(now);
  return move(now, 'find');
}
const stripped = (text) => text.replace(/[\u064b-\u0652\u0670]/gu, '');
it('keeps the pre-existing passport and in-progress workshop when leaving for an errand', () => {
  const before = update(start(), 'select', 8);
  expect(saved(before)).toEqual(before);
  const r = requests[0],
    entered = open(before, r);
  const writing = move(move(entered, 'ask', 1), 'plan');
  expect(requestView(writing).step).toBe(WRITE);
  const left = move(move(writing, 'tile', 1), 'close');
  expect(left.career).toBe(8);
  expect(saved(left).books).toEqual(before.books);
  const other = update(writing, 'select', 15);
  expect(saved(other).requests.open).toBe('');
  const back = move(saved(left), 'start', undefined, r.id);
  expect(requestView(back).entry.cards).toEqual([1]);
  expect(back.career).toBe(r.job);
  expect(nextRequest(saved(left))).toBe(r);
  expect(move(back, 'tile', 1)).toBe(back);
  expect(move(back, 'tile', 99)).toBe(back);
  expect(move(back, 'lift', 1)).toBe(back);
  expect(requestView(move(back, 'lift', 0)).entry.cards).toEqual([]);
  expect(requestView(move(back, 'another')).step).toBe(ASK);
  expect(update(initial, 'request', { op: 'list' })).toBe(initial);
});
it('lets the worker already standing at the note open it where it lies', () => {
  const r = requests.find((q) => q.source);
  const s = update(start(), 'select', r.job);
  expect(move(s, 'discover', undefined, r.id, 0)).toBe(s);
  expect(move(start(), 'discover', undefined, r.id, r.source).requests).toBeUndefined();
  const opened = move(s, 'discover', undefined, r.id, r.source);
  expect(requestView(opened).step).toBe(ASK);
  const chosen = move(opened, 'ask', 1);
  expect(move(chosen, 'discover', undefined, r.id, r.source)).toBe(chosen);
});
it('exposes two distinct questions and commissions with complete draft readings', () => {
  expect(new Set(requests.map((r) => r.id)).size).toEqual(requests.length);
  const items = [];
  for (const r of requests) {
    expect(WORDS[r.word]?.tr && WORDS[r.word]?.en && WORDS[r.word]?.ar, r.id).toBeTruthy();
    expect(r.job).not.toBe(r.echo.job);
    expect(r.family).toBeTruthy();
    expect(r.paths[0].ask.ar).not.toBe(r.paths[1].ask.ar);
    expect(r.paths[0].write.ar).not.toBe(r.paths[1].write.ar);
    expect(r.paths[0].kept).not.toBe(r.paths[1].kept);
    expect(r.paths[0].station).not.toBe(r.paths[1].station);
    expect(r.paths[0].benefit).not.toBe(r.paths[1].benefit);
    for (const x of [
      ...dialogue(r),
      ...(r.closings || []),
      ...(r.check
        ? [
            r.check.speech,
            ...(r.check.further || []).map((v) => v.speech),
            ...r.check.options.map((q) => (typeof q === 'string' ? WORDS[q] : q)),
          ]
        : []),
    ]) {
      expect(x.ar && x.en && x.tr, r.id).toBeTruthy();
      expect(x.tr).not.toMatch(/[\u00ad\u061c\u200b-\u200f\u202a-\u202e]/);
      items.push({ text: x.ar, id: r.id });
    }
    for (const p of r.paths) {
      const words = wordsOf(p.write),
        bag = blocks(p.write, r.job + r.source);
      expect(words.length).toBeGreaterThan(2);
      expect(p.write.tr.split(' ').length, r.id + ' · ' + p.write.tr).toBe(words.length);
      expect(bag[0].index).not.toBe(0);
      expect(new Set(bag.map((t) => t.index)).size).toBe(words.length);
      expect(checkMessage(p.write, p.write.ar).ok).toBe(true);
      expect(checkMessage(p.write, stripped(p.write.ar)).ok).toBe(true);
      expect(checkMessage(p.write, '').ok).toBe(false);
      expect(checkMessage(p.write, words.slice(1).join(' ')).ok).toBe(false);
    }
  }
  expect(checkMechanical(items)).toEqual([]);
  expect(Object.values(checkHarakat(items)).flat()).toEqual([]);
});
it('keeps the white counter marker fully visible for every station, trade and floor tile', () => {
  let visits = 0;
  for (const { index: id } of jobs)
    for (let spec = 0; spec < 3; spec++) {
      const plan = roomPlan(id, spec);
      for (const s of plan.stations) {
        if (!route(plan, plan.spawn, s.target)) throw Error('No way to ' + id + ' / ' + s.id);
        for (const position of plan.open) {
          const view = { id, spec, goal: s.id, position, request: true };
          const { x, y } = requestMarker(view, 6);
          if (x < 13 || x + 14 > 320 || y - 11 < 0 || y + 14 > 224)
            throw Error('Clipped marker in ' + id + ' / ' + spec);
          for (const p of [position, ...plan.crew.map((n) => n.point)]) {
            const [u, v] = px(p);
            if (u + 16 > x - 13 && u < x + 14 && v + 16 > y - 10 && v - 8 < y + 14)
              throw Error('Covered at ' + id + ' / ' + spec + ' / ' + position);
          }
          visits++;
        }
      }
    }
  expect(visits).toBeGreaterThan(100000);
});
it('uses each original desk, preserves word order on reload and pays each route and recall once', () => {
  for (const r of requests)
    for (const choice of [0, 1]) {
      const p = r.paths[choice];
      let s = open(start(), r);
      expect(requestView(s).step).toBe(ASK);
      expect(move(s, 'ask', 3)).toBe(s);
      expect(move(s, 'post')).toBe(s);
      s = move(s, 'ask', choice);
      expect(requestView(s).step).toBe(HEAR);
      s = move(s, 'plan');
      if (r.check) {
        if (r.check.route) {
          expect(r.check.route[0]).toBe(r.check.station);
          expect(r.check.route).toHaveLength(r.check.sequence.length);
          expect(r.check.route.every((k) => Number.isInteger(k) && k >= 0 && k < 8)).toBe(true);
        }
        for (const [j, v] of r.check.sequence.entries()) {
          const k = r.check.route?.[j] ?? r.check.station;
          expect(requestView(s).station).toBe(k);
          expect(move(s, 'mark', v, r.id, (k + 1) % 8)).toBe(s);
          expect(move(s, 'mark', (v + 1) % 3)).toBe(s);
          expect(move(s, 'write', p.write.ar)).toBe(s);
          expect(move(s, 'tile', 1)).toBe(s);
          s = saved(move(s, 'mark', v));
        }
      }
      expect(stationFor(r, requestView(s).entry)).toBe(p.station);
      expect(move(s, 'write', 'a private sentence')).toBe(s);
      for (let i = 0; i < wordsOf(p.write).length; i++) {
        expect(move(s, 'write')).toBe(s);
        s = saved(move(s, 'tile', i));
      }
      const folded = move(s, 'write');
      expect(folded).toEqual(move(s, 'write', stripped(p.write.ar)));
      expect(requestView(folded).step).toBe(SEND);
      expect(move(folded, 'edit')).toEqual(s);
      expect(JSON.stringify(folded)).not.toContain(p.write.ar);
      expect(move(folded, 'post', undefined, r.id, 1)).toBe(folded);
      const paid = saved(move(folded, 'post'));
      expect(requestView(paid).step).toBe(DONE);
      expect(move(paid, 'post')).toBe(paid);
      expect(move(paid, 'another')).toBe(paid);
      expect(book(paid).earned).toBe(2);
      expect(book(paid).tokens).toBe(p.benefit === 'share' ? 3 : 6);
      expect(book(paid).orders).toBe(0);
      const visit = saved(move(paid, 'visit'));
      expect(requestView(visit).step).toBe(RECALL);
      expect(visit.career).toBe(r.echo.job);
      expect(move(visit, 'recall', 1 - r.echo.question)).toBe(visit);
      const done = saved(move(visit, 'recall', r.echo.question));
      expect(requestView(done).step).toBe(CLOSED);
      expect(move(done, 'recall', r.echo.question)).toBe(done);
      expect(book(done).earned).toBe(p.benefit === 'share' ? 2 : 1);
      expect(book(done).tokens).toBe(2);
      expect(requestView(done).revisits).toBe(1);
      expect(move(done, 'close').career).toBe(0);
    }
});
it('rejects stale, invented or repeated commands and drops malformed board moves', () => {
  const state = start();
  const r = requests[0];
  const s = move(move(open(state, r), 'ask', 1), 'plan');
  expect(move(s, 'start', 0, 'invented')).toBe(s);
  expect(move(s, 'tile', 0, requests[1].id)).toBe(s);
  const entries = { bad: { step: RECALL }, [r.id]: { step: WRITE, choice: 1, cards: [2, 2] } };
  const clean = restoreRequests({ ...s.requests, entries }, r.job);
  expect(Object.keys(clean.entries)).toEqual([r.id]);
  expect(clean.entries[r.id].cards).toEqual([]);
  expect(
    restoreRequests({ ...s.requests, entries: { [r.id]: { step: HEAR, choice: 4 } } }, 0).open
  ).toBe('');
  const writing = move(s, 'write', r.paths[1].write.ar);
  const atCap = { ...writing, books: { [r.job]: { ...book(writing), earned: 120 } } };
  const after = move(atCap, 'post');
  expect(book(after).earned).toBe(120);
  expect(book(after).tokens).toBe(5);
});
it('preserves a whole directory of distinct choices across multiple active jobs', () => {
  let state = start();
  for (const [i, r] of requests.entries()) {
    state = open(state, r);
    state = move(move(state, 'ask', i % 2), 'plan');
    if (r.check) for (const stop of r.check.sequence) state = move(state, 'mark', stop);
    if (i % 2 === 0) state = move(state, 'tile', 0);
    state = saved(move(state, 'close'));
  }
  expect(Object.keys(state.requests.entries)).toHaveLength(requests.length);
  expect(state.books).toEqual({});
  for (const [i, r] of requests.entries()) {
    state = move(state, 'start', undefined, r.id);
    expect(requestView(state).entry.cards).toEqual(i % 2 === 0 ? [0] : []);
    state = move(move(state, 'write', r.paths[i % 2].write.ar), 'post');
    expect(requestView(state).step).toBe(DONE);
    state = saved(move(state, 'close'));
  }
  for (const r of requests) {
    state = move(state, 'start', undefined, r.id);
    state = move(move(state, 'visit'), 'recall', r.echo.question);
    state = saved(move(state, 'close'));
  }
  expect(requestView(state).revisits).toBe(requests.length);
  expect(requestView(state).committed).toBe(requests.length);
  expect(Object.values(state.books).every((b) => b.study === 0 && b.orders === 0)).toBe(true);
  expect(JSON.stringify(state.requests).length).toBeLessThan(requests.length * 72 + 128);
  const before = state.books;
  for (const r of requests) {
    const at = move(state, 'start', undefined, r.id);
    expect(requestView(at).step).toBe(CLOSED);
    expect(move(at, 'post').books).toEqual(before);
  }
});
it('indexes only unlocked Arabic and accepts unvowelled searches without changing the answer key', () => {
  const hidden = requests.find((q) => q.source);
  const find = (key, step) =>
    matchingRequest(hidden, step === undefined ? undefined : { step, choice: 0 }, key);
  expect(find(hidden.client).matches).toBe(false);
  expect(find(hidden.title, FIND).matches).toBe(false);
  expect(find(stripped(hidden.speech.ar), FIND).matches).toBe(false);
  expect(find(stripped(hidden.speech.ar), ASK).found).toEqual(hidden.speech);
  expect(find(stripped(hidden.paths[0].reply.ar), HEAR).matches).toBe(false);
  expect(find(stripped(hidden.paths[0].reply.ar), DONE).matches).toBe(true);
  expect(find(hidden.paths[1].reply.en, DONE).matches).toBe(false);
  expect(find(hidden.paths[1].reply.en, CLOSED).matches).toBe(true);
});
it('gives every posted route a shelf of three objects connected to that choice', () => {
  const g = { fillRect() {} };
  for (const r of requests) {
    const [a, b] = [0, 1].map((i) => displayFor(r.id, i));
    expect(a, r.id).toHaveLength(3);
    expect(b, r.id).toHaveLength(3);
    expect(b).not.toEqual(a);
    expect(paintDisplay(g, a).map((q) => q.name)).toEqual(a);
    expect(paintDisplay(g, b).map((q) => q.name)).toEqual(b);
  }
});
it('recalls an actual earlier choice across places, with no reward and no hidden-note spoilers', () => {
  const across = new Set(
    pairs.filter(([a, b]) => requestsById.get(a)?.world !== requestsById.get(b)?.world).flat()
  );
  expect(across.size).toBeGreaterThan(32);
  for (const [a, b] of pairs) {
    expect(requestsById.has(a) && requestsById.has(b), a + ' x ' + b).toBe(true);
    expect(a).not.toBe(b);
    for (const [here, previous] of [
      [a, b],
      [b, a],
    ]) {
      expect(earlierRequest(here, {})).toBe(null);
      expect(earlierRequest(here, { [previous]: { step: SEND, choice: 1 } })).toBe(null);
      const record = { step: DONE, choice: 1 };
      const seen = earlierRequest(here, { [previous]: record });
      expect(seen.request.id).toBe(previous);
      expect(seen.entry).toEqual(record);
    }
  }
});

it('waits for a distinguishing mark when two options share the same letters', () => {
  const c = requestsById.get('JOU-PAL-2').check;
  expect(entryFor(c.options, 'كتب')).toEqual({ status: 'ambiguous' });
  expect(entryFor(c.options, 'كُتب')).toEqual({ status: 'found', index: 0 });
  expect(entryFor(c.options, 'كَتب')).toEqual({ status: 'found', index: 2 });
  expect(entryFor(c.options, 'كتاب')).toEqual({ status: 'unknown' });
  expect(entryFor(c.options, ' ')).toEqual({ status: 'missing' });
  expect(entryFor(c.options, [1])).toEqual({ status: 'missing' });
});
it('allows each document answer to be written, preserving a separate voice per hearing entry', () => {
  for (const r of requests) {
    const c = r.check;
    if (!c) continue;
    const rows = c.options.map((o) => (typeof o === 'string' ? WORDS[o] : o));
    for (const j of c.sequence)
      expect(entryFor(rows, rows[j].ar), r.id).toEqual({ status: 'found', index: j });
    if (!c.further) continue;
    expect(c.further, r.id).toHaveLength(c.sequence.length - 1);
    for (const cue of c.further) {
      expect(cue.who && cue.prompt, r.id).toBeTruthy();
      expect(cue.speech.ar).not.toEqual(c.speech.ar);
    }
  }
});
it('reveals the later part of a hearing only when the previous answer has been recorded', () => {
  const r = requestsById.get('PET-PAL-6');
  const next = r.check.further[0].speech;
  const third = r.check.further[1].speech;
  let s = move(move(open(start(), r), 'ask', 1), 'plan');
  const search = (phrase) => matchingRequest(r, requestView(s).entry, stripped(phrase.ar));
  expect(search(next).matches).toBe(false);
  s = saved(move(s, 'mark', r.check.sequence[0]));
  expect(search(next).found).toEqual(next);
  expect(search(third).matches).toBe(false);
  s = saved(move(s, 'mark', r.check.sequence[1]));
  expect(search(third).found).toEqual(third);
  expect(s.books).toEqual({});
});
it('connects every request across places and never offers a folded note by its title', () => {
  const byId = requestsById;
  const covered = new Set();
  for (const [a, b] of pairs) {
    const first = byId.get(a),
      next = byId.get(b);
    if (first.world !== next.world) {
      covered.add(a);
      covered.add(b);
    }
    const visible = (records) => connections(a, records, true).some((x) => x.request === next);
    expect(visible({})).toBe(!next.source);
    expect(visible({ [b]: { step: ASK } })).toBe(true);
    expect(visible({ [b]: { step: HEAR, choice: 0 } })).toBe(false);
    expect(visible({ [b]: { step: CLOSED, choice: 0 } })).toBe(false);
    if (next.source) expect(visible({ [b]: { step: FIND } })).toBe(false);
  }
  expect(requests.filter((r) => !covered.has(r.id))).toEqual([]);
});
it('keeps just the selected closing through editing, posting, second visits and safe reloads', () => {
  for (const r of requests.filter((r) => r.family === 'Letters')) {
    expect(r.closings, r.id).toHaveLength(2);
    expect(r.closings[0].ar).not.toEqual(r.closings[1].ar);
    let write = move(move(open(start(), r), 'ask', 1), 'plan');
    for (const i of r.check?.sequence || []) write = move(write, 'mark', i);

    let send = move(write, 'write', r.paths[1].write.ar);
    expect(move(send, 'closeLine', 3)).toBe(send);
    expect(move(write, 'closeLine', 0)).toBe(write);
    expect(requestView(saved(send)).entry.closing).toBeUndefined();
    expect(requestView(saved(move(send, 'post'))).entry.closing).toBeUndefined();
    send = saved(move(send, 'closeLine', 1));
    const edit = saved(move(send, 'edit'));
    expect(requestView(edit).entry.closing).toBe(1);
    expect(requestView(saved(move(edit, 'write'))).entry.closing).toBe(1);
    send = saved(move(send, 'closeLine', null));
    expect(requestView(send).entry.closing).toBeUndefined();
    const finished = saved(move(move(send, 'closeLine', 0), 'post'));
    expect(move(finished, 'closeLine', 1)).toBe(finished);
    const closed = saved(move(move(finished, 'visit'), 'recall', r.echo.question));
    expect(requestView(closed).entry.closing).toBe(0);
    expect(JSON.stringify(closed)).not.toContain(r.closings[0].ar);
    expect(closed.books).toEqual(
      move(move(move(send, 'post'), 'visit'), 'recall', r.echo.question).books
    );
  }
});
