import { it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { neighbours, returnVisit } from '../story/returnVisits.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { applyOpeningAnswer } from '../../data/opening/learning.js';
it('offers a due word in all twelve early districts and respects the same review afterwards', () => {
  const at = Date.now();
  for (const [district, place, key, name, terms] of neighbours) {
    const p = JSON.parse(readFileSync('public/revamp/places/' + place + '/place.json'));
    expect(p.people.find((a) => a.id === key)?.name).toBe(name);
    const t = NATIVE_TRIALS[district];
    expect(t.words).toEqual(expect.arrayContaining(terms.split(' ')));
    const word = terms.split(' ')[0];
    const o = {
      attempts: [],
      facts: {},
      words: Object.fromEntries(
        t.words.map((id) => [
          id,
          {
            primary: 'read',
            taughtAt: at - 90000,
            modalities: { read: { taughtAt: at - 90000, dueAt: id === word ? at : at + 90000 } },
          },
        ])
      ),
    };
    const ordinary = [{ kind: 'line', en: 'hello' }];
    const visit = () => returnVisit(o, place, key, ordinary, at);
    expect(visit()).toBe(ordinary);
    o.facts[t.fact] = true;
    const prompt = visit().at(-1);
    expect(prompt.kind, district).toBe('ask');
    expect(prompt.options[0].then()[0].word).toBe(word);
    expect(
      applyOpeningAnswer(o, {
        id: word,
        modality: 'read',
        correct: true,
        at,
        token: 'visit',
        context: 'visit.' + district,
      })
    ).toBe(true);
    expect(visit()).toBe(ordinary);
  }
});
