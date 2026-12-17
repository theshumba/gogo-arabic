import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import {
  firstEpisode,
  FLOWERS,
  CROSSING,
  SHORTCUT_BOOK,
  crossingLimit,
  canAskMurad,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/crossing.js';
import { crossing, guests, nextGuest, placeGuest } from './tales/crossing/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, crossing, CROSSING);
const state = (log) => log.series[CROSSING];
describe('Murad and the travelling cushion', () => {
  it('distinguishes action and listener for every guest', () => {
    checkReadings(CROSSING, crossing, [
      ...crossing.flatMap((b) => b.connect.choices),
      ...guests.flatMap((s) => [s.name, s.object, s.clue]),
    ]);
    expect(
      new Set(crossing.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(guests.map((b) => b.name.ar)).size).toBe(24);
    expect(new Set(guests.map((b) => b.clue.ar)).size).toBe(24);
    expect(new Set(guests.map((b) => b.object.ar)).size).toBe(24);
    for (const b of crossing) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 169]);
      expect(seats[1].role).toBe('Murad');
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(4);
      expect(b.connect.answer).toBe(b.guest.woman ? b.woman : b.man);
      expect(b.woman.en).toBe(b.man.en);
      expect(b.woman.ar.split(' ')[0].endsWith('ي')).toBe(true);
      expect(b.questions[2].answer).toBe(b.guest.woman ? b.man.ar : b.woman.ar);
      expect(b.questions[5].answer).toBe(b.guest.name.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  it('restores every pairing and only shows guests from finished nights', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', labelled: 1 };
    let log = { ...blank(), series: { [FLOWERS]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of crossing) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true])
        expect(event(log, 'welcomeGuest', bad)).toBe(log);
      move('welcomeGuest', b.connect.choices.find((c) => c !== b.connect.answer).ar);
      expect(state(log).step).toBe(1);
      move('welcomeGuest', b.connect.answer.ar);
      expect(event(log, 'welcomeGuest', b.connect.answer.ar)).toBe(log);
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextGuest(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextGuest(state(log)); w; w = nextGuest(state(log))) {
        const { cursor, book, offset, evidence, answer, choices } = w;
        expect(book.number).toBeLessThanOrEqual(b.number);
        expect(evidence.every((e) => e.number <= b.number)).toBe(true);
        expect(answer).toBe(guests[book.number - 1 + offset].name);
        expect(new Set(choices.map((c) => c.ar)).size).toBe(4);
        expect(
          choices.every((c) => guests.slice(b.number - 4, b.number).some((s) => s.name === c))
        ).toBe(true);
        seen.add(answer.ar);
        expect(placeGuest(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(placeGuest(log, cursor, c.ar)).toBe(log);
        log = keep(placeGuest(log, cursor, answer.ar));
        expect(placeGuest(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).guests ?? 0).toBe(crossingLimit(state(log)));
    }
    expect(seen.size).toBe(24);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), guests: 24, corrections: 24 });
    expect(log.series[FLOWERS]).toEqual(prior);
  });
  it('accepts only reachable readings and guest positions', () => {
    const old = blank();
    expect(canAskMurad(null, old)).toBe(false);
    expect(canAskMurad({ facts: { campDeparturePassed: true } }, old)).toBe(true);
    expect(canAskMurad(null, { ...old, files: { [SHORTCUT_BOOK]: fresh() } })).toBe(true);
    expect(canAskMurad(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const guests of [-1, null, 1.5, 5, '1'])
      expect(ok(CROSSING, { marks: '1001', guests })).toBe(false);
    expect(ok(CROSSING, { marks: '100', guests: 1 })).toBe(false);
    expect(ok(CROSSING, { marks: '1001', guests: 4 })).toBe(true);
    expect(ok(CROSSING, { marks: '0'.repeat(23), guests: 20 })).toBe(true);
    expect(ok(CROSSING, { marks: '0'.repeat(23), guests: 21 })).toBe(false);
    expect(ok(FLOWERS, { marks: '1001', guests: 0 })).toBe(false);
  });
});
