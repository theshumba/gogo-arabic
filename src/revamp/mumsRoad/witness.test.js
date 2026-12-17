import { expect, it } from 'vitest';
import { occasions, isMumsRoad } from './archive.js';
import { accounts } from './accounts/index.js';
import { hear, witnessCount, caseStep, wordsAt, held, report, witnessesFor } from './witness.js';
import { start } from './road.js';
import { plainWords } from './script.js';
function unlock(id) {
  const active = occasions[id];
  return {
    ...start(),
    active,
    records: { [active]: { at: 2, answers: Array(12).fill(2), written: 0 } },
  };
}
it('keeps the archive table in step with playable exchanges', () => {
  expect(Object.keys(occasions)).toEqual(accounts.map((w) => w.id));
  expect(new Set(Object.values(occasions)).size).toBe(accounts.length);
});
it.each(accounts.map((w) => [w.id, w]))(
  'checks every reply and guided line in %s through reloads',
  (id, w) => {
    const before = unlock(id);
    expect(witnessesFor(before)).toEqual([id]);
    expect(hear(start(), id, 0, 'ask', 1)).toEqual(start());
    expect(isMumsRoad({ ...start(), witnesses: { [id]: [1] } })).toBe(false);
    expect(w.body.length).toBe(4);
    let count = 0,
      copy = 0;
    for (const [j, row] of w.body.entries()) {
      count += plainWords(row[1]).length;
      copy += plainWords(row[6][0]).length;
      expect(row[1]).toContain(row[5][2]);
      const [a, b] = wordsAt(w, j);
      expect(a).toBeGreaterThanOrEqual(0);
      expect(b).toBeGreaterThan(a);
      expect(plainWords(row[1]).slice(a, b + 1)).toEqual(plainWords(row[5][2]));
      expect(row[3][0]).not.toBe(row[4][0]);
      expect(row[3][2]).not.toBe(row[4][2]);
    }
    expect(count).toBeGreaterThanOrEqual(270);
    expect(copy).toBeGreaterThanOrEqual(28);
    for (const side of [1, 0]) {
      let s = before;
      function act(k, op, v) {
        const old = s;
        s = hear(s, id, k, op, v);
        expect(s).not.toBe(old);
        s = JSON.parse(JSON.stringify(s));
        expect(isMumsRoad(s)).toBe(true);
      }
      for (const [k, row] of w.body.entries()) {
        expect(witnessCount(s.witnesses?.[id])).toBe(k);
        expect(caseStep(s.witnesses?.[id])).toBe(0);
        expect(hear(s, id, k + 1, 'ask', side)).toBe(s);
        expect(hear(s, id, k, 'pen', row[6][0])).toBe(s);
        act(k, 'ask', side);
        expect(held(s.witnesses[id], k)).toBe(side);
        expect(caseStep(s.witnesses[id])).toBe(1);
        expect(hear(s, id, k, 'point', [-1, 0])).toBe(s);
        act(k, 'point', wordsAt(w, k));
        expect(caseStep(s.witnesses[id])).toBe(2);
        expect(hear(s, id, k, 'weigh', 1)).toBe(s);
        act(k, 'weigh', 0);
        expect(caseStep(s.witnesses[id])).toBe(3);
        expect(hear(s, id, k, 'pen', 'Private')).toBe(s);
        act(k, 'pen', row[6][0]);
        expect(report(w, s.witnesses[id])).toContain(row[6][0]);
        expect(report(w, s.witnesses[id])).toContain(row[3 + side][2]);
      }
      act(1, 'ask', 1 - side);
      expect(witnessCount(s.witnesses[id])).toBe(4);
      expect(held(s.witnesses[id], 1)).toBe(1 - side);
      expect(JSON.stringify(s)).not.toContain(w.body[0][6][0]);
      expect(s.records).toEqual(before.records);
    }
  }
);
it('rejects malformed, incomplete and unrecognised witness saves', () => {
  const id = accounts[0].id;
  const good = unlock(id);
  for (const witnesses of [
    null,
    [],
    { 'WIT-X': [0] },
    { [id]: [0, 4] },
    { [id]: [7, 7, 6, 6, 7] },
    { [id]: { 0: 1 } },
    { [id]: [8] },
    { [id]: ['private'] },
    { [id]: [] },
  ]) {
    expect(isMumsRoad({ ...good, witnesses })).toBe(false);
  }
});
