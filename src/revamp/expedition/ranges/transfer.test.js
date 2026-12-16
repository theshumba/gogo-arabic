import { it, expect, vi } from 'vitest';
import { webcrypto } from 'node:crypto';
import { snapshot, encode, decode } from '../../keepsake/archive.js';
import { freshOpeningLearning } from '../../../data/opening/learning.js';
import { saveKey, initial } from '../routes.js';
import { rangeMove, survey } from './log.js';

it('carries a partly read pair of marks through a portable journey file', async () => {
  vi.stubGlobal('crypto', webcrypto);
  try {
    let st = initial();
    st = rangeMove(st, { site: st.site, act: 'enter' });
    const { clue } = survey(st);
    st = rangeMove(st, {
      site: st.site,
      act: 'walk',
      cell: clue.L.cells[clue.L.answer],
      then: 'note',
    });
    expect(survey(st).r.read).toBe(1);
    const storage = { getItem: (key) => (key === saveKey ? JSON.stringify(st) : null) };
    const body = await encode(snapshot(freshOpeningLearning(), storage));
    const file = await decode(body);
    const copy = JSON.parse(file.fields['expeditions-v1']);
    expect(copy).toEqual(st);
    const q = survey(copy);
    expect(q.here).toBe('L');
    const second = rangeMove(copy, {
      site: copy.site,
      act: 'walk',
      cell: q.clue.L.cells[q.clue.L.answer],
      then: 'note',
    });
    expect(survey(second).goal).toBe('C');
  } finally {
    vi.unstubAllGlobals();
  }
});
