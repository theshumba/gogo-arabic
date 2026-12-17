import { it, expect } from 'vitest';
import { checkHarakat, checkMechanical } from '../../../../scripts/revamp/check-arabic.mjs';
import { care, mats, rest, tuck, fittings, jobIds, words } from './hints.js';
import { breeds } from '../herd.js';

it('gives every overnight choice its own written direction and a plain answer', () => {
  const all = [...care, ...mats, ...rest, tuck, ...fittings];
  const rows = all.map(([text], i) => ({ text, id: 'shelter-' + i }));
  const checks = checkHarakat(rows);
  for (const key of ['unmarked', 'placement', 'mostlyBare', 'partlyBare', 'bareEndings'])
    expect(checks[key]).toHaveLength(0);
  expect(checkMechanical(rows)).toHaveLength(0);
  const used = new Set(jobIds.flat());
  expect(used.size).toBe(care.length);
  for (let kind = 0; kind < 7; kind++)
    for (let i = 0; i < 8; i++) {
      const details = { seat: i, chapter: i % 4, feature: i % 4 };
      const job = (step) => words(kind, { step, details, task: i % 3 });
      expect(job('care')[2]).toBe(breeds[kind].care[i % 3]);
      expect(job('fit')[0]).toBe(fittings[i % 4][0]);
      expect(job('move')[0]).toBe(mats[i][0]);
      expect(job('tuck')[0]).toBe(tuck[0]);
      expect(job('rest')[0]).toBe(rest[i % 4][0]);
    }
});
