import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { store } from '../../store/store.js';
import reducer, { completeWorkTurn, setOpeningFact } from '../../store/slices/openingSlice.js';
import { trades, workVisit, workDone } from '../story/work.js';
import { PALACE_STORY } from '../story/palace.js';
import { nextMorning } from '../story/morning.js';

describe('After page eight', () => {
  it('keeps older conversations until the book is bound and prevents skipped or repeated turns', () => {
    const fresh = reducer(undefined, { type: 'init' });
    const start = completeWorkTurn({ trade: 'cook', turn: 0 });
    expect(reducer(fresh, start)).toBe(fresh);
    expect(reducer(fresh, setOpeningFact('boundManuscript'))).toBe(fresh);
    const plain = [{ kind: 'line' }];
    expect(workVisit(fresh, 'souk-bakery', 'suha', plain)).toBe(plain);
    const bound = reducer(
      { ...fresh, facts: { royalMasterPassed: true } },
      setOpeningFact('boundManuscript')
    );
    expect(reducer(bound, completeWorkTurn({ trade: 'builder', turn: 4 }))).toBe(bound);
    const opened = reducer(bound, start);
    expect(opened.work.cook).toBe(1);
    expect(reducer(opened, start)).toBe(opened);
    const speak = PALACE_STORY['manuscript-hall'].talk.sakina;
    expect(JSON.stringify(speak(bound))).not.toMatch(/sandals|loaf/);
    expect(
      JSON.stringify(speak({ facts: { ...bound.facts, guidedSami: true, toldKhadija: true } }))
    ).toMatch(/loaf.*sandals/);
  });

  it('places all 18 distinct orders on the same save and resumes each choice independently', () => {
    let o = { ...store.getState().opening, facts: { boundManuscript: true } };
    const requests = new Set();
    for (let turn = 0; turn < 9; turn++)
      for (const trade of trades) {
        const place = JSON.parse(readFileSync('public/revamp/places/' + trade.to + '/place.json'));
        expect(place.people.some((p) => p.id === trade.person)).toBe(true);
        expect(nextMorning(o, trade.to)).toContain(trade.who);
        const ask = workVisit(o, trade.to, trade.person, [])[0];
        const steps = ask.options.find((q) => q.key === 'job').then();
        expect(steps.length).toBe(4 - (turn % 3));
        const { step } = steps[0];
        expect(step.options.length).toBeGreaterThanOrEqual(3);
        expect(new Set(step.options.map((x) => x.key)).size).toBe(step.options.length);
        expect(step.options.filter((x) => x.correct)).toHaveLength(1);
        expect(step.ar).toMatch(/[ً-ْ]/);
        if (turn % 3 === 0) requests.add(step.ar);
        o = reducer(o, completeWorkTurn({ trade: trade.id, turn }));
      }
    expect(requests.size).toBe(18);
    expect(workDone(o)).toBe(18);
    for (const t of trades) {
      const options = workVisit(o, t.to, t.person, [])[0].options;
      expect(options.some((q) => q.key === 'job')).toBe(false);
      expect(options.find((q) => q.key === 'book').then()).toHaveLength(3);
    }
  });
});
