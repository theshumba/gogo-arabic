import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningProfile, setOpeningFact } from '../../store/slices/openingSlice.js';
import { storyFor } from '../story/opening.js';

describe('the opening story', () => {
  it('asks the level question at the desk once, then leaves it alone', () => {
    const first = storyFor('look', 'bedroom', 'writing desk');
    expect(first.some((s) => s.kind === 'ask')).toBe(true);
    store.dispatch(setOpeningProfile('beginner'));
    expect(storyFor('look', 'bedroom', 'writing desk')).toBe(null);
  });
  it('has Mum greet, then send you for bread', () => {
    const steps = storyFor('talk', 'downstairs', 'umm');
    expect(steps[0]).toMatchObject({ kind: 'say', phrase: 'sabah' });
    expect(steps.find((s) => s.kind === 'reply').answer).toBe('sabahReply');
  });
  it('teaches a beginner bread with its three letters before asking for it', () => {
    store.dispatch(setOpeningFact('errand'));
    store.dispatch(setOpeningFact('greetedFatima'));
    const kinds = storyFor('talk', 'bakery', 'fatima').map((s) => s.kind);
    expect(kinds.filter((k) => k === 'letter')).toHaveLength(3);
    expect(kinds.indexOf('lesson')).toBeLessThan(kinds.indexOf('reply'));
  });
});
