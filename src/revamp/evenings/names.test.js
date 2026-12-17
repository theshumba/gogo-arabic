import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import { firstEpisode, FLOWERS, NAMES, SPOON_BOOK, namesLimit, canAskNahla } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/names.js';
import { names, signs, slipsInOrder, messageAt, nextName, setName } from './tales/names/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, names, NAMES);
const state = (log) => log.series[NAMES];
describe('Nahla and the borrowed names', () => {
  it('recovers a sentence by copying twenty-four different names', () => {
    checkReadings(NAMES, names, [
      ...signs,
      ...slipsInOrder.flatMap((s) => [s.name, s.clue]),
      messageAt(24),
    ]);
    expect(new Set(names.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(slipsInOrder.map((b) => b.name.ar)).size).toBe(24);
    expect(new Set(slipsInOrder.map((b) => b.clue.ar)).size).toBe(24);
    for (const b of names) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 142]);
      expect(seats[1].role).toBe('Nahla');
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(3);
      expect(b.connect.answer).toBe(b.card.name);
      expect(b.questions[2].answer).toBe(b.card.first.ar);
      expect(b.questions[5].answer).toBe(b.card.last.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
    expect(messageAt(0).ar).toBe('');
    expect(messageAt(4).ar).toBe('اِسْمِي');
    expect(messageAt(8).pending).toBe(signs.find((s) => s.en === 'Mīm').glyph);
    expect(messageAt(24)).toEqual({
      ar: 'اِسْمِي تَحْتَ مَقْعَدِ الضَّيْفِ عِنْدَ الْبَابِ',
      en: 'My name is under the seat of the guest by the door',
      pending: '',
    });
  });
  it('restores every pairing and only shows initials from finished nights', () => {
    const prior = { ...firstEpisode(), step: 1, marks: '1000', labelled: 1 };
    let log = { ...blank(), series: { [FLOWERS]: prior } };
    const keep = notebook(log),
      seen = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of names) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [-1, null, 3, '2', 1.1, true])
        expect(event(log, 'copyName', bad)).toBe(log);
      move('copyName', b.connect.choices.find((c) => c !== b.connect.answer).ar);
      expect(state(log).step).toBe(1);
      move('copyName', b.connect.answer.ar);
      expect(event(log, 'copyName', b.connect.answer.ar)).toBe(log);
      expect(state(log).step).toBe(2);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextName(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextName(state(log)); w; w = nextName(state(log))) {
        const { cursor, book, answer, choices } = w;
        expect(book.number).toBe(cursor + 1);
        expect(answer).toBe(slipsInOrder[cursor].name);
        expect(new Set(choices.map((c) => c.ar)).size).toBe(4);
        expect(
          choices.every((c) => slipsInOrder.slice(b.number - 4, b.number).some((s) => s.name === c))
        ).toBe(true);
        seen.add(answer.ar);
        expect(setName(log, cursor + 1, answer.ar)).toBe(log);
        for (const c of choices) if (c !== answer) expect(setName(log, cursor, c.ar)).toBe(log);
        log = keep(setName(log, cursor, answer.ar));
        expect(setName(log, cursor, answer.ar)).toBe(log);
      }
      expect(state(log).initials ?? 0).toBe(namesLimit(state(log)));
    }
    expect(seen.size).toBe(24);
    expect(state(log)).toMatchObject({ marks: '10'.repeat(12), initials: 24, corrections: 24 });
    expect(log.series[FLOWERS]).toEqual(prior);
  });
  it('accepts only reachable readings and guest positions', () => {
    const old = blank();
    expect(canAskNahla(null, old)).toBe(false);
    expect(canAskNahla({ facts: { campWelcomePassed: true } }, old)).toBe(true);
    expect(canAskNahla(null, { ...old, files: { [SPOON_BOOK]: fresh() } })).toBe(true);
    expect(canAskNahla(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const initials of [-1, null, 1.5, 5, '1'])
      expect(ok(NAMES, { marks: '1001', initials })).toBe(false);
    expect(ok(NAMES, { marks: '100', initials: 1 })).toBe(false);
    expect(ok(NAMES, { marks: '1001', initials: 4 })).toBe(true);
    expect(ok(NAMES, { marks: '0'.repeat(23), initials: 20 })).toBe(true);
    expect(ok(NAMES, { marks: '0'.repeat(23), initials: 21 })).toBe(false);
    expect(ok(FLOWERS, { marks: '1001', initials: 0 })).toBe(false);
  });
});
