import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, KILN, INN, YARD_BOOK, innLimit, canAskUsama } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/inn.js';
import { inn, nextPlace, serveGuest } from './tales/inn/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, inn, INN);
const state = (log) => log.series[INN];
describe('Usama’s roadside table', () => {
  it('seats twenty-four arrivals and counts the middle place without occupying it', () => {
    checkReadings(
      INN,
      inn,
      inn.flatMap((b) => [b.request, b.across.first, b.across.change])
    );
    expect(new Set(inn.map((b) => b.guest)).size).toBe(24);
    expect(new Set(inn.map((b) => b.request.ar)).size).toBe(24);
    expect(new Set(inn.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(6);
    const transitions = [];
    for (const b of inn) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 63]);
      expect(b.request.ar).toContain(b.item.ar.slice(1, -1));
      expect(b.questions[5].answer).toBe(
        ['', 'الْأَوَّلَ', 'الثَّانِيَ', '', 'الرَّابِعَ', 'الْخَامِسَ'][b.target]
      );
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages.slice(0, 2));
      const { first, change, start, end } = b.across;
      expect([1, 2, 4, 5]).toContain(start);
      expect([1, 2, 4, 5]).toContain(end);
      expect(start).not.toEqual(end);
      expect(first.ar).toContain(start > 3 ? 'يَسَارِي' : 'يَمِينِي');
      expect(first.ar).toContain(start === 1 || start === 5 ? 'الطَّرَفِ' : 'الْوَسَطِ');
      expect(change.ar).toContain(end > start ? 'يَسَارِي' : 'يَمِينِي');
      expect(change.ar).toContain(
        ['', 'وَاحِدًا', 'مَكَانَيْنِ', 'ثَلَاثَةَ', 'أَرْبَعَةَ'][Math.abs(start - end)]
      );
      transitions.push(start + ':' + end);
    }
    expect(inn.map((b) => b.target).join('')).toBe('152424514215514214252514');
    expect(new Set(transitions).size).toBe(12);
    for (const key of transitions) expect(transitions.filter((t) => t === key)).toHaveLength(2);
  });
  it('checks a proposed place against the order and keeps the second request between trips', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', turned: true, called: 7 };
    let log = { ...blank(), series: { [KILN]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of inn) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      expect(event(log, 'serve')).toBe(log);
      for (const bad of [0, -1, null, 3, '2', 1.1, true])
        expect(event(log, 'place', bad)).toBe(log);
      const wrong = 6 - b.target;
      move('place', wrong);
      expect(event(log, 'serve', b.target)).toBe(log);
      move('serve', wrong);
      expect(state(log).step).toBe(1);
      move('place', b.target);
      expect(state(log).plate).toBe(b.target);
      move('serve', b.target);
      expect(state(log)).not.toHaveProperty('plate');
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextPlace(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextPlace(state(log)); w; w = nextPlace(state(log))) {
        const { cursor, book, moved, answer, prior } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(answer).toBe(moved ? book.across.end : book.across.start);
        expect(prior).toBe(moved ? book.across.start : null);
        expect(moved).toBe(!!(cursor % 2));
        seen.add(book.number + ':' + moved);
        expect(serveGuest(log, cursor + 1, answer)).toBe(log);
        for (const c of [1, 2, 3, 4, 5])
          if (c !== answer) expect(serveGuest(log, cursor, c)).toBe(log);
        log = keep(serveGuest(log, cursor, answer));
        expect(serveGuest(log, cursor, answer)).toBe(log);
      }
      expect(state(log).served ?? 0).toBe(innLimit(state(log)) * 2);
    }
    expect(seen.size).toBe(48);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), served: 48, corrections: 24 });
    expect(log.series[KILN]).toEqual(prior);
  });
  it('rejects invalid dishes and unreached sittings on transfer', () => {
    const old = blank();
    expect(canAskUsama(null, old)).toBe(false);
    expect(canAskUsama({ facts: { marketArrivalPassed: true } }, old)).toBe(true);
    expect(canAskUsama(null, { ...old, files: { [YARD_BOOK]: fresh() } })).toBe(true);
    expect(canAskUsama(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const plate of ['1', false, -1, 0, 3, 6, 2.7, null])
      expect(ok(INN, { step: 1, plate })).toBe(false);
    expect(ok(INN, { step: 2, plate: 1 })).toBe(false);
    expect(ok(INN, { step: 1, plate: 5 })).toBe(true);
    expect(ok(KILN, { step: 1, plate: 1 })).toBe(false);
    for (const served of [-1, null, 2.5, 9, '1'])
      expect(ok(INN, { marks: '1001', served })).toBe(false);
    expect(ok(INN, { marks: '100', served: 1 })).toBe(false);
    expect(ok(INN, { marks: '1001', served: 8 })).toBe(true);
    expect(ok(KILN, { marks: '1001', served: 0 })).toBe(false);
  });
});
