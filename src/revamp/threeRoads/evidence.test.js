import { it, expect } from 'vitest';
import { walkTo, play } from '../../../scripts/revamp/threeRoads/playbook.mjs';
import { isRoads, done, witnesses } from './archive.js';
import { step, page } from './route.js';
import { echoes, evidenceIndex } from './ledger.js';
import { versions } from './versions.js';

it('keeps each part of an invitation with a missing witness and a later change of mind', () => {
  const id = 'ROA-TEA-1';
  const storage = (records) => ({ getItem: () => JSON.stringify({ version: 1, records }) });
  for (const y of [-1, 0, 1])
    for (const l of [-1, 0, 1]) {
      const pick = (value) => (value === -1 ? { step: 0 } : { step: 1, pick: value });
      const earlier = echoes(
        id,
        storage({ 'OAS-4': pick(y), 'OAS-5': pick(l), 'LIB-1': pick(0), 'PAL-1': pick(1) })
      );
      const value = evidenceIndex(id, earlier);
      expect(value).toBe((y + 1) * 3 + l);
      const record = step(walkTo(id), 'read', null, value).records[id];
      const newer = echoes(id, storage({ 'OAS-4': pick(1), 'OAS-5': pick(0) }), record);
      expect(newer).toEqual(earlier.filter((e) => e.id.startsWith('OAS-')));
    }
});
for (const [id, total] of Object.entries(witnesses))
  it(id + ' · freezes only the earlier decision that the player actually saw', () => {
    const opening = walkTo(id);
    const unpicked = page(opening).order;
    expect(Object.keys(versions[id])).toHaveLength(total);
    for (let i = -1; i < total; i++) {
      const begin = step(opening, 'read', null, i);
      let s = begin;
      for (let j = 0; j < 80 && !done(s, id); j++) s = play(s);
      expect(done(s, id)).toBe(true);
      expect(isRoads(s)).toBe(true);
      const record = s.records[id];
      const history = echoes(id, { getItem: () => null }, record);
      expect(evidenceIndex(id, history)).toBe(i);
      if (id === 'ROA-TEA-1') expect(history.length).toBe(Number(i >= 2) + Number((i + 1) % 3 > 0));
      else expect(history.length).toBe(i === -1 ? 0 : 1);
      if (i === -1) expect(page(s).order).toEqual(unpicked);
      else {
        if (id !== 'ROA-TEA-1') expect(history[0].index).toEqual(i);
        expect(page(s).order.ending).not.toEqual(unpicked.ending);
      }
      expect(record.witness).toBe(i);
      for (const bad of [-2, total, 1.5, 'private', null])
        expect(
          isRoads({ ...s, records: { ...s.records, [id]: { ...record, witness: bad } } })
        ).toBe(false);
    }
  });
