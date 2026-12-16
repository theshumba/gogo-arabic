import { it, expect } from 'vitest';
import { resumeTrial, challengeLabel } from '../story/resume.js';
import reducer, { shelveOpeningTrial } from '../../store/slices/openingSlice.js';

it('resumes on the next unanswered word without replacing a timer or a miss', () => {
  const t = {
    id: 'saved',
    status: 'active',
    district: 'village',
    words: ['khubz', 'jarra', 'maa'],
    missed: ['khubz'],
    deadline: 30000,
    index: 1,
  };
  expect(challengeLabel(t)).toContain('2 / 3');
  const steps = resumeTrial(t, 1000)[0].options[0].then();
  expect(steps.map((s) => s.word).filter(Boolean)).toEqual(['jarra', 'maa']);
  expect(t.missed).toEqual(['khubz']);
  expect(t.deadline).toBe(30000);
  expect(resumeTrial(t, 30001)[0].en).toMatch(/Time ran out/);
  const s = { ...reducer(undefined, { type: 'init' }), trial: t };
  expect(reducer(s, shelveOpeningTrial('stale')).trial.id).toBe(t.id);
  const left = reducer(s, shelveOpeningTrial('saved'));
  expect(left.facts.roadOpen).toBeFalsy();
  expect(left.trial).toBeNull();
  expect(resumeTrial({ ...t, status: 'passed' })).toEqual([]);
});
