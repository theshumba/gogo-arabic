import { it, expect } from 'vitest';
import { signs, starts, onPaper, hinge } from './beginnings.js';
import { exhibit } from '../models.js';

it('gives each beginning its chosen clue, question and picture while keeping page three intact', () => {
  const leaves = new Set();
  for (const [sign, clue] of signs.entries()) {
    expect(exhibit('INQ-04', clue.part).answer).toBe(clue.position);
    for (const [start, line] of starts.entries()) {
      const paper = onPaper({ start, sign, writing: '  تَحْتَ السَّطْحِ.  ' });
      expect(paper.trim().split('\n\n').slice(1)).toEqual([
        line.ar,
        'تَحْتَ السَّطْحِ.',
        clue.ar,
        '٣',
        hinge.ar,
        'مِنْ بَاسِمٍ',
        clue.ask,
      ]);
      leaves.add(paper);
      expect(onPaper({ start, sign, writing: '  ' })).not.toContain('تَحْتَ السَّطْحِ.');
    }
  }
  expect(leaves.size).toBe(9);
});
