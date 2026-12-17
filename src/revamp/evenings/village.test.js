import { describe, it, expect } from 'vitest';
import { canonical } from '../study/text.js';
import { blank, fresh, isEvenings } from './log.js';
import {
  firstEpisode,
  DAY,
  VILLAGE,
  TASNIM_BOOK,
  canAskTasnim,
  villageLimit,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/village.js';
import { village } from './tales/village/index.js';
import { dictionary, fileEntry, letters, nextEntry, spelling } from './tales/village/filing.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, village, VILLAGE);
const state = (log) => log.series[VILLAGE];

describe('Tasnim and the village dictionary', () => {
  it('sets out 24 quarrels and two senses of each word with two new uses', () => {
    checkReadings(VILLAGE, village, [
      ...letters,
      ...village.flatMap((b) => [b.word, ...b.senses, ...b.senses.map((s) => s.example)]),
    ]);
    expect(new Set(village.map((b) => b.word.ar)).size).toBe(24);
    expect(new Set(village.flatMap((b) => b.senses.map((s) => s.example.ar))).size).toBe(48);
    expect(
      new Set(village.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    for (const b of village) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 43]);
      expect(spelling(b.word).every(Boolean)).toBe(true);
      const one = b.senses.find((s) => s.ar === b.questions[2].answer);
      const other = b.senses.find((s) => s !== one);
      expect(one.example.ar).toBe(b.questions[2].ar);
      expect(other.ar).toBe(b.questions[5].ar);
      expect(other.example.ar).toBe(b.questions[5].answer);
    }
  });
  it('files headwords in Arabic letter order, with a second letter where the first ties', () => {
    const expected = [
      14, 17, 19, 7, 9, 23, 6, 13, 4, 3, 8, 15, 12, 20, 16, 1, 5, 10, 21, 2, 24, 18, 22, 11,
    ];
    let log = { ...blank(), series: { [DAY]: { ...firstEpisode(), marks: '0110', lined: 3 } } };
    const keep = notebook(log);
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of village) {
      move('read');
      expect(dictionary(state(log))).toHaveLength(b.number - 1);
      expect(event(log, 'read')).toBe(log);
      for (const value of [true, false, '0', -1, 2, 0.1, null])
        expect(event(log, 'head', value)).toBe(log);
      move('head', b.number % 2);
      expect(event(log, 'head', 1)).toBe(log);
      expect(dictionary(state(log)).map((d) => d.number)).toEqual(
        expected.filter((n) => n <= b.number)
      );
      move('read');
      for (const q of b.questions) move('reply', canonical(q.answer, false));
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextEntry(state(log))).toBeNull();
      move('choose', (b.number + 1) % 2);
      for (let w = nextEntry(state(log)); w; w = nextEntry(state(log))) {
        const { cursor, answer, choices, target } = w;
        expect(target.number).toBe(cursor + 1);
        const order = [...expected.slice(0, 20), 0, ...expected.slice(20)].filter(
          (n) => n <= target.number
        );
        expect(answer).toBe(order.indexOf(target.number));
        const word = (n) => (n === 0 ? 'قَلَمٌ' : village[n - 1]?.word.ar);
        const rest = order.filter((n) => n !== target.number);
        expect(choices.map((c) => c.n)).toContain(answer);
        for (const c of choices) {
          expect(c.before?.ar).toBe(word(rest[c.n - 1]));
          expect(c.after?.ar).toBe(word(rest[c.n]));
          if (c.n !== answer) expect(fileEntry(log, cursor, c.n)).toBe(log);
        }
        expect(fileEntry(log, cursor + 1, answer)).toBe(log);
        log = keep(fileEntry(log, cursor, answer));
        expect(fileEntry(log, cursor, answer)).toBe(log);
      }
      expect(state(log).filed ?? 0).toBe(villageLimit(state(log)));
    }
    expect(state(log)).toMatchObject({
      marks: '01'.repeat(12),
      senses: '10'.repeat(12),
      filed: 24,
    });
    expect(log.series[DAY].lined).toBe(3);
  });
  it('keeps private choices saved with the player, independent of the open route', () => {
    const old = blank();
    expect(canAskTasnim(null, old)).toBe(false);
    expect(canAskTasnim({ facts: { metTasnim: true } }, old)).toBe(true);
    expect(canAskTasnim(null, { ...old, files: { [TASNIM_BOOK]: fresh() } })).toBe(true);
    expect(canAskTasnim(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const senses of ['', '10', '2', ' ', 0, false, null, {}])
      expect(ok(VILLAGE, { senses, step: 2 })).toBe(false);
    for (const filed of [false, 4.3, 5, '4', -1, null])
      expect(ok(VILLAGE, { marks: '1111', senses: '0111', filed })).toBe(false);
    expect(ok(VILLAGE, { step: 2 })).toBe(false);
    expect(ok(VILLAGE, { step: 1 })).toBe(true);
    expect(ok(VILLAGE, { senses: '000', marks: '000', filed: 1 })).toBe(false);
    expect(ok(VILLAGE, { lined: 0 })).toBe(false);
    expect(ok(DAY, { filed: 0 })).toBe(false);
    expect(ok(DAY, { senses: '' })).toBe(false);
  });
});
