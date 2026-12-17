import { expect, it } from 'vitest';
import { stories } from './stories/index.js';
import {
  expected,
  ids,
  ready,
  canOpen,
  empty,
  after,
  isRoads,
  roadsCount,
  done,
  key,
} from './archive.js';
import { read, write, step, page, cross } from './route.js';
import { afterword, echoes } from './ledger.js';
import { play, walkTo } from '../../../scripts/revamp/threeRoads/playbook.mjs';
import { stopAt } from '../story/activities.js';
import { plainWords } from '../mumsRoad/script.js';
import { journalKey } from '../thread/journal.js';

const memory = (value = null) => ({
  getItem: (k) => (k === key ? value : null),
  setItem: (k, v) => {
    expect(k).toBe(key);
    value = v;
  },
});
it('reserves the three roads for the completed manuscript, and does not infer earlier choices', () => {
  expect(ready({ facts: { errand: true } })).toBe(false);
  expect(ready({ facts: { boundManuscript: true } })).toBe(true);
  expect(ids).toEqual(stories.map((s) => s.id));
  expect(isRoads(empty())).toBe(true);
  expect(roadsCount(empty())).toBe(0);
  expect(read('ROA-TRD-6', memory()).s).toEqual(empty());
  expect(echoes('ROA-TRD-1', memory())).toEqual([]);
  const withPick = (pick) => ({
    getItem: (k) =>
      k === journalKey
        ? JSON.stringify({ version: 1, records: { 'MKT-3': { step: 1, pick } } })
        : null,
  });
  expect(echoes('ROA-TRD-1', withPick(1))[0].text).toMatch(/recount/u);
  expect(echoes('ROA-TRD-1', withPick(0))[0].text).toMatch(/bill/u);
});
it('cannot carry private text, wrong answers or fictitious chapters', () => {
  const s = empty(),
    id = s.active;
  for (const record of [
    { at: 1, picks: '', trail: [], notes: 'secret' },
    { at: 1, picks: '0', trail: [] },
    { at: 4, picks: '1', trail: [] },
    { at: 8, picks: '0000', trail: [1] },
    { at: 48, picks: '0'.repeat(24), trail: [2] },
    { at: 48, picks: '0'.repeat(24), trail: Array(4) },
    { at: 48, picks: '0'.repeat(24), trail: [1, 0, 1, 2, 0] },
    null,
  ]) {
    const bad = { ...s, records: { [id]: record } };
    expect(isRoads(bad)).toBe(false);
    expect(write(bad, memory())).toBe(false);
    expect(read(id, memory(JSON.stringify(bad))).locked).toBe(true);
  }
  expect(isRoads({ ...s, active: 'ROA-TRD-7' })).toBe(false);
  expect(isRoads({ ...s, records: { 'ROA-TRD-3': { at: 0, picks: '', trail: [] } } })).toBe(false);
  expect(read(id, memory('{')).locked).toBe(true);
  expect(read(id, {}).locked).toBe(true);
  expect(write(s, {})).toBe(false);
});
it('crosses the open path before rounding a worktop', () => {
  const left = { x: 64, y: 116 },
    right = { x: 256, y: 148 };
  expect(cross(left, right, 0)).toMatchObject(left);
  expect(cross(left, right, 350)).toMatchObject({ dir: 'right', y: 132 });
  expect(cross(left, right, 3400)).toMatchObject({ dir: 'down', x: 256 });
  expect(cross(left, right, 3500)).toEqual(right);
});
for (const story of stories)
  it(story.id + ' · reaches all 6 stops, keeps choices and counts a single ending', () => {
    const { id, place, object, action } = story;
    expect(stopAt(place, object)).toEqual({ id: 'threeRoads', entry: id, label: action });
    const next = after(id);
    const first = walkTo(id);
    expect(first.active).toBe(id);
    expect(isRoads(first)).toBe(true);
    expect(afterword(first, id)).toBeNull();
    expect(canOpen(empty(), id)).toBe(id.endsWith('1'));
    expect(canOpen(first, next)).toBe(false);
    expect(step(first, 'go', next)).toBe(first);
    const tails = [];
    for (const choose of [false, true]) {
      let s = first,
        n = 0;
      const storage = memory();
      const totals = { talk: 0, read: 0, written: 0, jobs: 0, notes: 0 };
      const seen = new Set();
      function words(s) {
        expect(seen.has(s)).toBe(false);
        seen.add(s);
        return plainWords(s).length;
      }
      while (!done(s, id)) {
        const { kind, at, r, talk, part, n: row, job, prompt } = page(s);
        expect(r.picks.length).toBe(expected(at));
        expect(step(s, 'write', 'private words')).toBe(s);
        if (kind === 'read' && !r.fixed) {
          totals.read += words(part.document[row][0]);
          if (row === 2) {
            totals.jobs++;
            expect(job?.title).toBeTruthy();
            expect(step(s, 'read', null)).toBe(s);
            expect(step(s, 'read', [])).toBe(s);
            if (job.kind === 'relay' || job.kind === 'door' || job.kind === 'watch') {
              expect(job.target.length).toBe(job.steps.length * (job.take ?? 1));
              for (const i of job.target.keys()) {
                const arr = [...job.target];
                arr[i] = (arr[i] + 1) % job.options.length;
                expect(step(s, 'read', arr)).toBe(s);
              }
            }
            if (job.kind === 'order') expect(step(s, 'read', [...job.target].reverse())).toBe(s);
            if (job.kind === 'dispatch' || job.kind === 'set')
              expect(step(s, 'read', [...job.target].reverse())).not.toBe(s);
          }
        }
        if (kind === 'talk') {
          totals.talk += words(talk.ar);
          expect(step(s, 'talk', 2)).toBe(s);
          expect(step(s, 'talk', 1) === s).toBe(!talk.options[1].good);
        }
        if (kind === 'write') {
          totals.notes++;
          totals.written += words(part.line[0]);
          expect(step(s, 'write', part.line[0].replace(/\p{Mark}/gu, ''))).not.toBe(s);
        }
        if (kind === 'final')
          expect(step(s, 'final', (prompt.right + 1) % prompt.choices.length)).toBe(s);
        const t = play(s, choose);
        expect(t).not.toBe(s);
        expect(write(t, storage), id + ' ' + n).toBe(true);
        expect(storage.getItem(key)).not.toMatch(/\p{Script=Arabic}/u);
        s = read(id, storage).s;
        expect(s).toEqual(t);
        expect(n++).toBeLessThan(120);
      }
      expect(totals.jobs).toBe(6);
      expect(totals.notes).toBe(6);
      expect(totals.read).toBeGreaterThanOrEqual(490);
      expect(totals.talk).toBeGreaterThanOrEqual(900);
      expect(totals.written).toBeGreaterThanOrEqual(63);
      expect(s.records[id].picks.length).toBe(24);
      expect(roadsCount(s)).toBe(roadsCount(first) + 1);
      expect(step(s, 'read')).toBe(s);
      expect(page(s, 0).kind).toBe('read');
      expect(page(s).kind).toBe('end');
      if (next) expect(canOpen(s, next)).toBe(true);
      tails.push(afterword(s, id));
    }
    expect(tails[1]).not.toEqual(tails[0]);
  });
