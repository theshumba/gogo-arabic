import { it, expect } from 'vitest';
import { step, page } from './route.js';
import { done, isRoads } from './archive.js';
import { echoes, evidenceIndex } from './ledger.js';
import { play, walkTo } from '../../../scripts/revamp/threeRoads/playbook.mjs';

it('the author of the report and its messenger stay distinct even after moving to the next settlement', () => {
  for (const [id, event] of [
    ['ROA-TRV-1', 'OAS-7'],
    ['ROA-TRV-2', 'CMP-3'],
    ['ROA-TRV-3', 'OAS-7'],
  ]) {
    const results = [];
    for (const pick of [0, 1]) {
      const records = { [event]: { pick, step: 1 } };
      const storage = { getItem: () => JSON.stringify({ version: 1, records }) };
      const s = walkTo(id);
      const history = echoes(id, storage);
      expect(history.map((row) => row.id)).toEqual([event]);
      let next = step(s, 'read', null, evidenceIndex(id, history));
      expect(isRoads(next)).toBe(true);
      records[event].pick = 1 - pick;
      for (let i = 0; i < 60 && !done(next, id); i++) next = play(next, Boolean(i % 2));
      expect(done(next, id)).toBe(true);
      expect(echoes(id, storage, next.records[id])).toEqual(history);
      results.push(page(next).order.ending);
    }
    expect(results[0]).not.toEqual(results[1]);
  }
});
it('each part of the agreed signal is playable by sight alone or with the full labels, in either role', () => {
  const rehearsals = [];
  for (const lead of [true, false]) {
    let s = walkTo('ROA-TRV-3');
    for (let i = 0; i < 18; i++) s = play(s, lead);
    const { job } = page(s);
    expect(job.marks.length).toBe(3);
    expect(job.options.every(([ar, en]) => ar && en)).toBe(true);
    const rehearsal = job.target.map((i) => job.marks[i]);
    expect(rehearsal).toHaveLength(4);
    rehearsals.push(rehearsal);
    expect(step(s, 'read', job.target.slice(0, -1))).toBe(s);
    expect(step(s, 'read', job.target)).not.toBe(s);
  }
  expect(rehearsals[0]).not.toEqual(rehearsals[1]);
});
it('Adil hands over eight whole letters, with only three in need of an extra question', () => {
  const { job } = page(walkTo('ROA-TRV-1'), 2);
  expect(job.steps).toHaveLength(8);
  expect(job.target.filter(Boolean)).toHaveLength(3);
});
