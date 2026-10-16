import { describe, it, expect, vi } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, hearOpeningWord, teachOpeningWord, answerOpeningWord, answerOpeningTrial } from '../../store/slices/openingSlice.js';
import { DISTRICT, openingProgress } from '../../data/opening/learning.js';
import { storyFor } from '../story/opening.js';

describe('the Oasis trial with Shaykh Tariq', () => {
  it('waits for the bread, counts words, then opens the road on a perfect trial', () => {
    expect(storyFor('talk', 'village-corner', 'tariq')[0].en).toMatch(/bread/);
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    expect(storyFor('talk', 'village-corner', 'tariq')[1].en).toMatch(/0 of the village's 16 words/);

    const t0 = Date.now() - 3600_000;
    for (const id of DISTRICT.words) {
      store.dispatch(hearOpeningWord({ id, at: t0 }));
      store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
      store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `a-${id}`, context: 'test' }));
    }
    vi.useFakeTimers({ now: t0 + 61_000 });
    expect(openingProgress(store.getState().opening, t0 + 61_000).ready).toBe(true);
    const ask = storyFor('talk', 'village-corner', 'tariq').find((s) => s.kind === 'ask');
    const start = ask.options.find((o) => o.key === 'calm').then();
    const steps = start[0].run();
    const trial = store.getState().opening.trial;
    expect(trial.status).toBe('active');
    expect(steps.filter((s) => s.kind === 'quiz')).toHaveLength(16);
    for (const id of trial.words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: t0 + 62_000, token: `t-${id}`, context: 'trial' }));
    expect(store.getState().opening.trial.status).toBe('passed');
    expect(store.getState().opening.facts.roadOpen).toBe(true);
    expect(steps.at(-1).run()[1].en).toMatch(/road north is open/);
    vi.useRealTimers();
  });
});
