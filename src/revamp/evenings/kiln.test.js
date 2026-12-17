import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, KILN, PLEDGE, CUP_BOOK, kilnLimit, canAskSalma } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/kiln.js';
import { kiln, nextCall, callOut } from './tales/kiln/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, kiln, KILN);
const state = (log) => log.series[KILN];
describe('Salma’s pottery table', () => {
  it('keeps the job the same through two speakers and directs each call to a new audience', () => {
    checkReadings(
      KILN,
      kiln,
      kiln.flatMap((b) => [
        b.original,
        b.pass.prompt,
        ...b.forms,
        ...b.sheet.calls.flatMap((c) => [c.voice, c.person, c.whole]),
      ])
    );
    expect(new Set(kiln.map((b) => b.original.ar)).size).toBe(24);
    expect(new Set(kiln.flatMap((b) => b.sheet.calls.map((c) => c.whole.ar))).size).toBe(96);
    expect(new Set(kiln.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    const transitions = [];
    for (const b of kiln) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 73]);
      expect(b.pass.who).toBe(b.actor);
      expect(b.forms).toContain(b.pass.result);
      expect(b.pass.result.ar.split(' ')[0]).toBe(
        b.pass.from === b.actor ? 'أَنَا' : b.pass.to === b.actor ? 'أَنْتِ' : 'هِيَ'
      );
      const { calls, original, replacement } = b.sheet;
      expect(calls).toHaveLength(4);
      expect(new Set(calls.map((c) => c.voice.ar)).size).toBe(4);
      expect(replacement).not.toBe(original);
      transitions.push(calls.indexOf(original) + ':' + calls.indexOf(replacement));
    }
    expect(kiln.map((b) => b.actor.en[0]).join('')).toBe('RSHRSHSHRHSRHSRHSRSHRHRS');
    expect(kiln[10].sheet.calls.map((c) => c.voice.ar.split(' ')[0])).toEqual([
      'قِسْتَ',
      'قِسْتِ',
      'قِسْتُمَا',
      'قِسْتُنَّ',
    ]);
    expect(kiln[11].sheet.calls.map((c) => c.voice.ar.split(' ')[0])).toEqual([
      'قَصَصْتَ',
      'قَصَصْتِ',
      'قَصَصْتُمَا',
      'قَصَصْتُنَّ',
    ]);
    expect(new Set(transitions).size).toBe(12);
    for (const key of transitions) expect(transitions.filter((t) => t === key)).toHaveLength(2);
  });
  it('passes the cup only after naming the actor and transfers either half of each call', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', checked: 6, stamp: 1 };
    let log = { ...blank(), series: { [PLEDGE]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of kiln) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      expect(event(log, 'pass', b.pass.result.ar)).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true]) expect(event(log, 'actor', bad)).toBe(log);
      move('actor', b.names.find((name) => name !== b.actor).ar);
      expect(state(log).turned).toBeUndefined();
      move('actor', b.actor.ar);
      expect(state(log).turned).toBe(true);
      expect(event(log, 'actor', b.actor.ar)).toBe(log);
      expect(event(log, 'read')).toBe(log);
      move('pass', b.forms.find((p) => p !== b.pass.result).ar);
      expect(state(log).step).toBe(1);
      move('pass', b.pass.result.ar);
      expect(state(log)).not.toHaveProperty('turned');
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextCall(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextCall(state(log)); w; w = nextCall(state(log))) {
        const { cursor, book, swap, answer, choices } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(answer).toBe(swap ? book.sheet.replacement.voice : book.sheet.original.person);
        expect(swap).toBe(!!(cursor % 2));
        seen.add(book.number + ':' + swap);
        expect(callOut(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(callOut(log, cursor, c.ar)).toBe(log);
        log = keep(callOut(log, cursor, answer.ar));
        expect(callOut(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).called ?? 0).toBe(kilnLimit(state(log)) * 2);
    }
    expect(seen.size).toBe(48);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), called: 48, corrections: 48 });
    expect(log.series[PLEDGE]).toEqual(prior);
  });
  it('holds a place after changing speakers and limits calls to earned groups', () => {
    const old = blank();
    expect(canAskSalma(null, old)).toBe(false);
    expect(canAskSalma({ facts: { makersPassed: true } }, old)).toBe(true);
    expect(canAskSalma(null, { ...old, files: { [CUP_BOOK]: fresh() } })).toBe(true);
    expect(canAskSalma(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const turned of ['1', false, -1, 3, 2.7, null])
      expect(ok(KILN, { step: 1, turned })).toBe(false);
    expect(ok(KILN, { step: 2, turned: true })).toBe(false);
    expect(ok(KILN, { step: 1, turned: true })).toBe(true);
    expect(ok(PLEDGE, { step: 1, turned: true })).toBe(false);
    for (const called of [-1, null, 2.5, 9, '1'])
      expect(ok(KILN, { marks: '1001', called })).toBe(false);
    expect(ok(KILN, { marks: '100', called: 1 })).toBe(false);
    expect(ok(KILN, { marks: '1001', called: 8 })).toBe(true);
    expect(ok(PLEDGE, { marks: '1001', called: 0 })).toBe(false);
  });
});
