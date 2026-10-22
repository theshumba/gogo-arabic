import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { DISTRICT } from '../../data/opening/learning.js';
import { GROVE_DISTRICT } from '../../data/oasis/groveCurriculum.js';
import { SPRING_DISTRICT } from '../../data/oasis/springCurriculum.js';
import { storyFor } from '../story/opening.js';

const s = () => store.getState().opening;
function passDistrict(words, district) {
  const t0 = Date.now() - 3600_000;
  for (const id of words) {
    store.dispatch(hearOpeningWord({ id, at: t0 }));
    store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
    store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `${district}-${id}`, context: 'test' }));
  }
  store.dispatch(leaveOpeningTrial());
  store.dispatch(startOpeningTrial({ at: Date.now(), token: `trial-${district}`, calm: true, words: [...words], district }));
  for (const id of words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `t-${district}-${id}`, context: 'trial' }));
}
// Play a moment, answering each price question with the price in the line just before it.
function play(steps, wrongFirst = false) {
  let lastEn = '';
  for (const step of steps || []) {
    if (step.kind === 'run') step.run();
    if (step.en && step.kind !== 'ask') lastEn = step.en;
    if (step.kind === 'ask') {
      const price = lastEn.match(/(\d+) dirhams/)?.[1];
      const right = step.options.find((o) => o.key === `p${price}`) || step.options[0];
      if (wrongFirst) { const wrong = step.options.find((o) => o !== right); play(wrong.then().slice(0, 2)); wrongFirst = false; }
      play(right.then?.());
    }
  }
}

describe('the Souk', () => {
  it("Hassan's price card: three sellers, a price each, then thanks", () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    passDistrict(DISTRICT.words, undefined);
    passDistrict(GROVE_DISTRICT.words, 'groves');
    store.dispatch(setOpeningFact('metKhadija'));
    passDistrict(SPRING_DISTRICT.words, 'spring');
    expect(s().facts.springPassed).toBe(true);

    play(storyFor('talk', 'souk', 'hassan'), true);
    expect(s().facts.metHassanSouk).toBe(true);
    expect(s().facts.price_asal).toBe(true);
    play(storyFor('talk', 'souk', 'maryam'));
    play(storyFor('talk', 'souk', 'spicer'));
    expect(s().facts.price_qumash && s().facts.price_sabun).toBe(true);
    const card = storyFor('talk', 'souk', 'hassan');
    expect(card.filter((x) => x.kind === 'lesson').map((x) => x.word)).toEqual(['thaman', 'shukran']);
    play(card);
    expect(s().facts.priceCard).toBe(true);
  });
});
