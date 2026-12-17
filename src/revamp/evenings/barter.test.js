import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, INN, BARTER, CUSHION_BOOK, barterLimit, canAskRazan } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/barter.js';
import { barter, circleAt, nextExchange, exchange } from './tales/barter/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, barter, BARTER);
const state = (log) => log.series[BARTER];
describe('Razan’s circles of favours', () => {
  it('uses both halves of a slip and makes a fresh circle of four', () => {
    checkReadings(
      BARTER,
      barter,
      barter.flatMap((b) => [b.card, b.answer, b.stall.name, b.stall.clue])
    );
    expect(new Set(barter.map((b) => b.stall.name.ar)).size).toBe(24);
    expect(new Set(barter.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    for (const b of barter) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 85]);
      expect(b.front.answer).toBe(b.stall.request);
      expect(b.back.answer).toBe(b.stall.offer);
      expect(b.card.ar.indexOf(b.stall.offer.ar)).toBeLessThan(
        b.card.ar.indexOf(b.stall.request.ar)
      );
      expect(b.answer.ar.indexOf(b.stall.offer.ar)).toBeGreaterThan(
        b.answer.ar.indexOf(b.stall.request.ar)
      );
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages.slice(0, 2));
    }
    for (let g = 0; g < 6; g++) {
      const links = circleAt(g);
      expect(new Set(links.map((c) => c.giver.name.en)).size).toBe(4);
      links.forEach(({ giver, recipient, book }, i) => {
        expect(giver).toBe(book.stall);
        expect(recipient).toBe(links[(i + 1) % 4].giver);
        expect(giver.reason.length).toBeGreaterThan(5);
        expect(Math.floor((book.number - 1) / 4)).toBe(g);
      });
    }
  });
  it('saves each half of the reply and follows the last three circles in reverse', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', plate: 1, served: 7 };
    let log = { ...blank(), series: { [INN]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of barter) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      expect(event(log, 'ask', b.back.answer.ar)).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true]) expect(event(log, 'give', bad)).toBe(log);
      move('give', b.stall.offer.ar);
      expect(state(log).flipped).toBeUndefined();
      move('give', b.stall.request.ar);
      expect(state(log).flipped).toBe(true);
      expect(event(log, 'give', b.stall.request.ar)).toBe(log);
      expect(event(log, 'read')).toBe(log);
      move('ask', b.stall.request.ar);
      expect(state(log).step).toBe(1);
      move('ask', b.stall.offer.ar);
      expect(state(log)).not.toHaveProperty('flipped');
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextExchange(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextExchange(state(log)); w; w = nextExchange(state(log))) {
        const { cursor, book, host, prompt, answer, choices, reverse } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(reverse).toBe(cursor >= 12);
        expect(answer).not.toBe(host);
        expect(prompt).toBe(reverse ? book.stall.clue : book.stall.offer);
        expect(choices.find((p) => p.name === answer).line).toBe(
          reverse ? book.stall.offer : book.stall.clue
        );
        seen.add(book.number);
        expect(exchange(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices)
          if (c.name !== answer) expect(exchange(log, cursor, c.name.ar)).toBe(log);
        log = keep(exchange(log, cursor, answer.ar));
        expect(exchange(log, cursor, answer.ar)).toBe(log);
        if (cursor % 4 !== 3) expect(nextExchange(state(log)).host).toBe(answer);
      }
      expect(state(log).linked ?? 0).toBe(barterLimit(state(log)));
    }
    expect(seen.size).toBe(24);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), linked: 24, corrections: 48 });
    expect(log.series[INN]).toEqual(prior);
  });
  it('needs the cushion or an earlier reading and imports only reachable places', () => {
    const old = blank();
    expect(canAskRazan(null, old)).toBe(false);
    expect(canAskRazan({ facts: { makersPassed: true } }, old)).toBe(false);
    expect(canAskRazan(null, { ...old, files: { [CUSHION_BOOK]: fresh() } })).toBe(true);
    expect(canAskRazan(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const flipped of ['1', false, -1, 3, 2.7, null])
      expect(ok(BARTER, { step: 1, flipped })).toBe(false);
    expect(ok(BARTER, { step: 2, flipped: true })).toBe(false);
    expect(ok(BARTER, { step: 1, flipped: true })).toBe(true);
    expect(ok(INN, { step: 1, flipped: true })).toBe(false);
    for (const linked of [-1, null, 2.5, 5, '1'])
      expect(ok(BARTER, { marks: '1001', linked })).toBe(false);
    expect(ok(BARTER, { marks: '100', linked: 1 })).toBe(false);
    expect(ok(BARTER, { marks: '1001', linked: 4 })).toBe(true);
    expect(ok(INN, { marks: '1001', linked: 0 })).toBe(false);
  });
});
