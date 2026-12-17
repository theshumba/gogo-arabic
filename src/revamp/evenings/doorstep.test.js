import { describe, it, expect } from 'vitest';
import {
  arabicWords,
  mechanicalFaults,
  placementFaults,
  harakatOf,
} from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';
import { composition } from './art/doorstep.js';
import { blank, fresh, isEvenings, saveLog, loadLog } from './log.js';
import {
  SLATE,
  CARAVAN,
  WELL,
  DOORS,
  HOURS,
  DOORSTEP,
  SAFIYA_TENT,
  canAskSafiya,
  firstEpisode,
  sortingLimit,
  guessNights,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { serials } from './tales/serials.js';
import { doorstep } from './tales/doorstep/index.js';
import {
  predictions,
  nextSlip,
  sortSlip,
  friends,
  labels,
  result,
} from './tales/doorstep/notes.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, doorstep, DOORSTEP);
const count = (pages) => pages.flatMap((p) => p.ar.split(' ')).length;
const file = (log) => log.series[DOORSTEP];
describe('Safiya’s parcel', () => {
  it('tells a single mystery at six stops and cites only events already read', () => {
    expect(serials[DOORSTEP]).toBe(doorstep);
    expect(doorstep).toHaveLength(24);
    expect(doorstep.filter((b) => b.recap).map((b) => count(b.recap))).toEqual([70, 70, 70, 70]);
    expect(new Set(doorstep.map((b) => b.thing.ar)).size).toBe(24);
    expect(new Set(doorstep.map((b) => b.questions[2].ar)).size).toBe(24);
    expect(new Set(doorstep.map((b) => b.questions[8].ar)).size).toBe(24);
    expect(new Set(doorstep.flatMap((b) => b.keepsakes.map((k) => k.after))).size).toBe(48);
    expect(labels.map((_, i) => doorstep.filter((b) => b.slip.label === i).length)).toEqual([
      8, 8, 8,
    ]);
    for (const b of doorstep) {
      for (const day of [false, true]) {
        const painting = composition(b.number, day, 4);
        expect(painting.seats.map((s) => s.row)).toEqual([4, 23]);
        expect(painting.k).toBe(Math.floor((b.number - 1) / 4));
      }
      expect(count(b.pages)).toBeGreaterThanOrEqual(90);
      expect(b.questions).toHaveLength(9);
      expect(b.keepsakes).toHaveLength(2);
      expect(b.questions[2].answer).toBe(b.thing.ar);
      expect(b.pages[b.slip.page]).toBeTruthy();
      expect(b.slip.note).toBeTruthy();
      for (const q of b.questions) {
        expect(q.hint).toBeTruthy();
        expect(q.choices.filter((c) => c.ar === q.answer)).toHaveLength(1);
        expect(new Set(q.choices.map((c) => canonical(c.ar, false))).size).toBe(q.choices.length);
      }
    }
  });
  it('keeps vowel marks, English aids and recap citations', () => {
    const errors = [];
    const check = ({ ar, en }) => {
      if (!en?.trim() || !ar?.trim() || !arabicWords(ar).length || mechanicalFaults(ar).length)
        errors.push({ ar, en });
      for (const w of arabicWords(ar))
        if (harakatOf(w).status !== 'ok' || placementFaults(w).length) errors.push(w);
    };
    friends.forEach(check);
    labels.forEach(check);
    for (const b of doorstep) {
      check(b.thing);
      check(b.slip);
      b.pages.forEach(check);
      b.questions.forEach((q) => {
        check(q);
        q.choices.forEach(check);
      });
      b.keepsakes.forEach((q) => {
        check(q);
        check({ ar: q.after, en: q.meaning });
      });
      b.recap?.forEach((q) => {
        check(q);
        expect(q.evidence.length).toBeGreaterThan(0);
        q.evidence.forEach((e) => check(e.line));
      });
    }
    expect(errors).toEqual([]);
  });
  it('requires finding the tent, or a restored record of the serial', () => {
    const log = blank();
    expect(canAskSafiya({ facts: { boundManuscript: true } }, log)).toBe(false);
    expect(canAskSafiya(null, { files: { 'EVE-OAS-23': fresh() } })).toBe(false);
    expect(canAskSafiya(null, { files: { [SAFIYA_TENT]: fresh() } })).toBe(true);
    expect(canAskSafiya(null, event(log, 'begin'))).toBe(true);
    expect(sortSlip(log, 1, 0)).toBe(log);
  });
  it('keeps six unbiased predictions and 24 sorted notes beside all five older records', () => {
    let log = {
      ...blank(),
      files: { [SAFIYA_TENT]: fresh() },
      current: SAFIYA_TENT,
      series: {
        [WELL]: { ...firstEpisode(), long: 43 },
        [CARAVAN]: { ...firstEpisode(), marks: '001111', packed: 9 },
        [SLATE]: { ...firstEpisode(), quotes: '003', marks: '001' },
        [DOORS]: { ...firstEpisode(), marks: '0111', traces: '0010', mapped: 2 },
        [HOURS]: { ...firstEpisode(), marks: '00110000', jobs: 7, step: 1, hand: 24 },
      },
    };
    let raw = JSON.stringify(log);
    const storage = {
      getItem: () => raw,
      setItem: (_, v) => {
        raw = v;
      },
    };
    const keep = (next) => {
      expect(next.rev).toBe(log.rev + 1);
      expect(saveLog(next, log, storage)).toBe(true);
      log = loadLog(storage);
      expect(isEvenings(log)).toBe(true);
      expect(file(log)).toEqual(file(next));
    };
    keep(event(log, 'begin'));
    for (const b of doorstep) {
      expect(result(file(log))).toBe(false);
      keep(event(log, 'read'));
      expect(result(file(log))).toBe(b.number === 24);
      if (guessNights.includes(b.number)) {
        expect(event(log, 'read')).toBe(log);
        for (const invalid of [5, -1, '2', null, 1.5])
          expect(event(log, 'guess', invalid)).toBe(log);
        const index = guessNights.indexOf(b.number),
          answer = [0, 4, 1, 0, 2, 3][index];
        keep(event(log, 'guess', answer));
        expect(predictions(file(log)).at(-1)).toEqual({
          number: b.number,
          friend: friends[answer],
        });
        expect(event(log, 'guess', 3)).toBe(log);
      } else {
        expect(event(log, 'guess', 4)).toBe(log);
        keep(event(log, 'read'));
      }
      keep(event(log, 'read'));
      for (const q of b.questions) keep(event(log, 'reply', canonical(q.answer, false)));
      for (const row of b.recap ?? []) keep(event(log, 'recap', row.ar));
      expect(nextSlip(file(log))).toBe(null);
      keep(event(log, 'choose', b.number % 2));
      if (b.number % 4 === 0)
        for (let j = 0; j < 4; j++) {
          const { number, slip } = nextSlip(file(log));
          expect(number).toBe(b.number - 3 + j);
          expect(sortSlip(log, number, (slip.label + 1) % 3)).toBe(log);
          expect(sortSlip(log, number + 1, slip.label)).toBe(log);
          keep(sortSlip(log, number, slip.label));
          expect(sortSlip(log, number, slip.label)).toBe(log);
        }
      expect(nextSlip(file(log))).toBeNull();
      expect(file(log).sorted ?? 0).toBe(sortingLimit(file(log)));
    }
    expect(result(file(log))).toBe(true);
    expect(file(log)).toMatchObject({ sorted: 24, guesses: '041023', corrections: 0 });
    expect(log.files[SAFIYA_TENT]).toEqual(fresh());
    expect(log.series[HOURS].hand).toBe(24);
    expect(raw).not.toContain(doorstep[0].slip.ar);
  });
  it('rejects impossible guess sequences and unearned progress', () => {
    const check = (id, part) =>
      isEvenings({ ...blank(), series: { [id]: { ...firstEpisode(), ...part } } });
    for (const part of [
      { guesses: 0 },
      { guesses: '0' },
      { marks: '000', guesses: '0', step: 1 },
      { marks: '000', step: 2 },
      { marks: '0000' },
      { marks: '0000', guesses: '5' },
      { marks: '0000', guesses: '4', sorted: 5 },
      { marks: '0'.repeat(23), guesses: '33333' },
      { sorted: 0.5 },
      { sorted: 1 },
      { traces: '' },
      { jobs: 0 },
    ])
      expect(check(DOORSTEP, part)).toBe(false);
    for (const id of [WELL, CARAVAN, SLATE, DOORS, HOURS])
      for (const part of [{ guesses: '' }, { sorted: 0 }]) expect(check(id, part)).toBe(false);
  });
});
