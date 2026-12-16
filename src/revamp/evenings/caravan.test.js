import { it, expect, describe } from 'vitest';
import {
  arabicWords,
  mechanicalFaults,
  placementFaults,
  harakatOf,
} from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';
import { composition } from './art/caravan.js';
import { blank, isEvenings, logKey, saveLog, loadLog } from './log.js';
import { action } from './play.js';
import { seriesEvent } from './serial.js';
import { CARAVAN, WELL, firstEpisode, canAskRashid } from './serialLog.js';
import { serials } from './tales/serials.js';
import { caravan } from './tales/caravan/index.js';
import { nextMatch, match, letters } from './tales/caravan/matching.js';

const main = (log, type, value) => seriesEvent(log, { type, value }, caravan, CARAVAN);
const file = (log) => log.series[CARAVAN];
const length = (rows) => rows.flatMap((c) => c.ar.split(' ')).length;
describe('The caravan that went home', () => {
  it('places every passenger on one departure, one return slip and one baggage list', () => {
    expect(serials[WELL]).toHaveLength(24);
    expect(serials[CARAVAN]).toBe(caravan);
    expect(caravan).toHaveLength(24);
    expect(caravan.filter((n) => n.recap).map((n) => length(n.recap))).toEqual([70, 70, 70, 70]);
    expect(new Set(caravan.map((n) => n.post)).size).toBe(6);
    for (const column of ['name', 'trade', 'cargo', 'reason']) {
      expect(new Set(caravan.map((n) => canonical(n.passenger[column].ar, false))).size).toBe(24);
    }
    const crew = new Set(caravan.map((b) => b.passenger.name.ar));
    for (const b of caravan) {
      const art = composition(b.number, false, 5);
      expect(art.seats.map((s) => s.row)).toEqual([5, 20]);
      expect(art.k).toBe(Math.floor((b.number - 1) / 4));
      expect(b.pages).toHaveLength(3);
      expect(length(b.pages)).toBeGreaterThanOrEqual(90);
      expect(b.questions).toHaveLength(9);
      expect(b.keepsakes[0].after).not.toBe(b.keepsakes[1].after);
      expect(b.questions.slice(3, 6).map((q) => q.answer)).toEqual(
        ['name', 'reason', 'cargo'].map((k) => b.passenger[k].ar)
      );
      crew.delete(b.passenger.name.ar);
      for (const q of b.questions) {
        expect(new Set(q.choices.map((c) => canonical(c.ar, false))).size).toBe(q.choices.length);
        expect(q.choices.filter((c) => q.answer === c.ar)).toHaveLength(1);
        expect(q.hint).toBeTruthy();
      }
      const roll = b.questions[6];
      if (crew.size)
        expect(roll.choices.filter((c) => crew.has(c.ar)).map((c) => c.ar)).toEqual([roll.answer]);
      else expect(roll.answer).toBe('لَمْ يَبْقَ أَحَدٌ');
      if (b.number === 1) continue;
      const earlier = b.questions[7],
        source = caravan[earlier.source.night - 1];
      expect(source.number).toBeLessThan(b.number);
      expect(earlier.answer).toBe(source.passenger.name.ar);
      expect(earlier.ar).toContain(source.passenger.cargo.ar);
    }
  });
  it('uses marked Arabic with English help in the dialogue, return slips, letters and history', () => {
    const problems = [];
    const check = ({ ar, en }) => {
      if (!en || !ar || !arabicWords(ar).length || mechanicalFaults(ar).length)
        problems.push({ ar, en });
      for (const word of arabicWords(ar)) {
        const status = harakatOf(word).status,
          issues = placementFaults(word);
        if (issues.length || status !== 'ok') problems.push({ word, status, issues });
      }
    };
    letters.forEach(check);
    for (const b of caravan) {
      b.pages.forEach(check);
      b.recap?.forEach(check);
      Object.values(b.passenger).forEach(check);
      for (const q of b.questions) {
        check(q);
        q.choices.forEach(check);
      }
      for (const m of b.keepsakes) {
        check(m);
        check({ ar: m.after, en: m.meaning });
      }
    }
    expect(problems).toEqual([]);
  });
  it('restores a long reading, a short story and every half of a bundle on the same key', () => {
    const mem = new Map(),
      store = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
    let log = blank();
    const record = (next) => {
      expect(saveLog(next, log, store)).toBe(true);
      log = loadLog(store);
      expect(isEvenings(log)).toBe(true);
    };
    expect(canAskRashid(null, log)).toBe(false);
    expect(canAskRashid({ facts: { metRashid: true } }, log)).toBe(true);
    record(action(log, { type: 'visit', value: 'EVE-OAS-07' }));
    expect(canAskRashid(null, log)).toBe(true);
    record(seriesEvent(log, { type: 'page', value: 42 }, serials[WELL]));
    record(main(log, 'begin'));
    expect(main(log, 'page', 1)).toBe(log);
    expect(match(log, 'anything')).toBe(log);
    for (const b of caravan) {
      for (let i = 0; i < 3; i++) record(main(log, 'read'));
      for (const q of b.questions) {
        const before = file(log).step;
        record(main(log, 'reply', q.choices.find((c) => c.ar !== q.answer).ar));
        expect(file(log).step).toBe(before);
        record(main(log, 'reply', canonical(q.answer, false)));
      }
      for (const line of b.recap ?? []) record(main(log, 'recap', line.ar));
      record(main(log, 'choose', b.number % 2));
      if (!b.recap) {
        expect(nextMatch(file(log))).toBeNull();
        continue;
      }
      const returned = new Set();
      for (let i = 0; i < 12; i++) {
        const bundle = nextMatch(file(log));
        expect(bundle.choices.filter((c) => c.ar === bundle.target.ar)).toHaveLength(1);
        expect(bundle.book.number).toBeLessThanOrEqual(b.number);
        expect(bundle.book.number).toBeGreaterThan(b.number - 6);
        expect(match(log, 'bad label')).toBe(log);
        returned.add(bundle.book.number);
        record(match(log, bundle.target.ar));
      }
      expect(returned.size).toBe(6);
      expect(nextMatch(file(log))).toBeNull();
    }
    expect(file(log)).toMatchObject({
      marks: '10'.repeat(12),
      step: 0,
      summary: 0,
      long: 0,
      packed: 48,
      corrections: 216,
    });
    expect(log.series[WELL].long).toBe(42);
    expect(log.current).toBe('EVE-OAS-07');
    expect(mem.has(logKey)).toBe(true);
  });
  it('rejects a future bundle, an unknown book and a passage in a short edition', () => {
    for (const [key, fields] of [
      [WELL, { packed: 0 }],
      [CARAVAN, { long: 1 }],
      [CARAVAN, { packed: 1 }],
      [CARAVAN, { marks: '10'.repeat(3), packed: 13 }],
      [CARAVAN, { marks: '10'.repeat(12), packed: 49 }],
      ['__unknown__', {}],
    ]) {
      expect(isEvenings({ ...blank(), series: { [key]: { ...firstEpisode(), ...fields } } })).toBe(
        false
      );
    }
  });
});
