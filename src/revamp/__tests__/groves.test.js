import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, hearOpeningWord, teachOpeningWord, answerOpeningWord, answerOpeningTrial, setOpeningProfile } from '../../store/slices/openingSlice.js';
import { DISTRICT } from '../../data/opening/learning.js';
import { GROVE_DISTRICT, GROVE_NUMBERS } from '../../data/oasis/groveCurriculum.js';
import { storyFor } from '../story/opening.js';

const run = (steps) => steps.filter((s) => s.kind === 'run').forEach((s) => s.run());
const s = () => store.getState().opening;

describe('the Palm Groves', () => {
  it('needs the road open, then Omar welcomes, teaches what was found and the numbers', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    store.dispatch(setOpeningFact('metOmarGroves'));
    expect(s().facts.metOmarGroves).toBeUndefined();          // gated on the road being open

    // open the road the honest way: the village trial
    const t0 = Date.now() - 3600_000;
    for (const id of DISTRICT.words) {
      store.dispatch(hearOpeningWord({ id, at: t0 }));
      store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
      store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `g-${id}`, context: 'test' }));
    }
    const ask = storyFor('talk', 'village-corner', 'tariq').find((x) => x.kind === 'ask');
    const steps = ask.options.find((o) => o.key === 'calm').then()[0].run();
    for (const id of s().trial.words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `gt-${id}`, context: 'trial' }));
    expect(s().facts.roadOpen).toBe(true);
    expect(steps.length).toBeGreaterThan(0);

    const hello = storyFor('talk', 'palm-groves', 'omar');
    expect(hello[0].en).toMatch(/You found the groves/);
    run(hello);
    expect(s().facts.metOmarGroves).toBe(true);

    store.dispatch(hearOpeningWord({ id: 'tibn', at: Date.now() }));
    const lessons = storyFor('talk', 'palm-groves', 'omar').filter((x) => x.kind === 'lesson').map((x) => x.word);
    expect(lessons).toEqual(['tibn']);
    store.dispatch(teachOpeningWord({ id: 'tibn', modality: 'read', at: Date.now(), context: 'test' }));
    // every found word is taught now, so Omar starts on the numbers
    const counting = storyFor('talk', 'palm-groves', 'omar').filter((x) => x.kind === 'lesson').map((x) => x.word);
    expect(counting).toEqual(GROVE_NUMBERS.slice(0, 3));
  });

  it("Jaddah's ring is found on the shelter table and given back", () => {
    expect(storyFor('talk', 'palm-groves', 'jaddah')[0].en).toMatch(/lost my ring/);
    run(storyFor('look', 'palm-groves', 'something shining'));
    expect(s().facts.foundRing).toBe(true);
    const back = storyFor('talk', 'palm-groves', 'jaddah');
    expect(back.find((x) => x.kind === 'lesson').word).toBe('khatam');
    run(back);
    expect(s().facts.returnedRing).toBe(true);
  });

  it('the water gate opens only with Shafi, and then the seedlings can be taught', () => {
    expect(storyFor('look', 'palm-groves', 'water gate')[0].en).toMatch(/Shafi/);
    store.dispatch(setOpeningFact('channelOpen'));
    expect(s().facts.channelOpen).toBeUndefined();
    run(storyFor('talk', 'palm-groves', 'shafi'));
    run(storyFor('look', 'palm-groves', 'water gate'));
    expect(s().facts.channelOpen).toBe(true);
    expect(storyFor('talk', 'palm-groves', 'hanan')[0].word).toBe('nabta');
  });

  it('the groves trial covers every district word', () => {
    expect(GROVE_DISTRICT.words).toHaveLength(20);
  });
});
