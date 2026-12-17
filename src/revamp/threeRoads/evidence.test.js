import { it, expect } from 'vitest';
import { walkTo, play } from '../../../scripts/revamp/threeRoads/playbook.mjs';
import { isRoads, done, witnesses } from './archive.js';
import { step, page } from './route.js';
import { echoes } from './ledger.js';
import { versions } from './versions.js';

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
      expect(history.length).toBe(i === -1 ? 0 : 1);
      if (i === -1) expect(page(s).order).toEqual(unpicked);
      else {
        expect(history[0].index).toEqual(i);
        expect(page(s).order.ending).not.toEqual(unpicked.ending);
      }
      expect(record.witness).toBe(i);
      for (const bad of [-2, total, 1.5, 'private', null])
        expect(
          isRoads({ ...s, records: { ...s.records, [id]: { ...record, witness: bad } } })
        ).toBe(false);
    }
  });
