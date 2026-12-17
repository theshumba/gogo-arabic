import { describe, it, expect } from 'vitest';
import {
  arabicWords,
  mechanicalFaults,
  placementFaults,
  harakatOf,
} from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';
import { composition } from './art/doors.js';
import { blank, isEvenings, saveLog, loadLog } from './log.js';
import { SLATE, CARAVAN, WELL, DOORS, canAskHusna, firstEpisode, roomLimit } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { serials } from './tales/serials.js';
import { doors, household } from './tales/doors/index.js';
import { entry, record, path, yourLead } from './tales/doors/ledger.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, doors, DOORS);
const count = (pages) => pages.flatMap((p) => p.ar.split(' ')).length;
const file = (log) => log.series[DOORS];
function uniqueAnswer(question) {
  const { answer, choices } = question;
  expect(choices.filter((c) => c.ar === answer)).toHaveLength(1);
  expect(new Set(choices.map((c) => canonical(c.ar, false))).size).toBe(choices.length);
}
describe('Husna’s seven doors', () => {
  it('has seven distinct rooms, changing evidence and one object riddle per night', () => {
    expect(serials[DOORS]).toBe(doors);
    expect(doors).toHaveLength(24);
    expect(doors.filter((b) => b.recap).map((b) => count(b.recap))).toEqual([70, 70, 70, 70]);
    expect(doors.map((b) => b.room)).toEqual([
      ...Array.from({ length: 21 }, (_, i) => Math.floor(i / 3)),
      1,
      6,
      0,
    ]);
    expect(new Set(doors.map((b) => b.object.ar)).size).toBe(24);
    expect(new Set(doors.flatMap((b) => b.traces.map((c) => c.after))).size).toBe(48);
    expect(new Set(household.map((p) => p.stud.ar)).size).toBe(7);
    for (const b of doors) {
      const painting = composition(b.number, false, 6);
      expect(painting.seats.map((s) => s.row)).toEqual([6, 142]);
      expect(painting.k).toBe(b.room);
      expect(count(b.pages)).toBeGreaterThanOrEqual(90);
      expect(b.questions).toHaveLength(9);
      const first = b.questions.filter(
        (q) => q.choices.length === 2 && q.answer === q.choices[0].ar
      );
      expect([2, 3, 4]).toContain(first.length);
      expect(b.traces).toHaveLength(2);
      expect(b.keepsakes).toHaveLength(2);
      expect(b.questions[5].answer).toBe(b.object.ar);
      for (const q of b.questions) {
        expect(q.hint).toBeTruthy();
        uniqueAnswer(q);
      }
    }
  });
  it('provides marked Arabic and English for both sides of every exchange', () => {
    const errors = [];
    const check = ({ ar, en }) => {
      if (!en?.trim() || !ar?.trim() || !arabicWords(ar).length || mechanicalFaults(ar).length)
        errors.push({ ar, en });
      for (const w of arabicWords(ar))
        if (harakatOf(w).status !== 'ok' || placementFaults(w).length) errors.push(w);
    };
    path.forEach(check);
    household.forEach((p) => Object.values(p).forEach(check));
    for (const b of doors) {
      b.pages.forEach(check);
      b.questions.forEach((q) => {
        check(q);
        q.choices.forEach(check);
        q.evidence?.forEach((e) => check(e.line));
      });
      for (const q of [...b.keepsakes, ...b.traces]) {
        check(q);
        check({ ar: q.after, en: q.meaning });
      }
      b.recap?.forEach((q) => {
        check(q);
        expect(q.evidence.length).toBeGreaterThan(0);
        q.evidence.forEach((e) => check(e.line));
      });
    }
    expect(errors).toEqual([]);
  });
  it('allows a meeting at the store or in her other stories, then saves exactly one lead', () => {
    const log = blank();
    expect(canAskHusna(null, log)).toBe(false);
    expect(canAskHusna({ facts: { grovesPassed: true } }, log)).toBe(true);
    for (const id of [17, 22, 23])
      expect(canAskHusna(null, { files: { ['EVE-OAS-' + id]: {} } })).toBe(true);
    const one = event(log, 'begin');
    expect(canAskHusna(null, one)).toBe(true);
    expect(event(one, 'trace', 1)).toBe(one);
    const two = event(one, 'read');
    expect(event(two, 'read')).toBe(two);
    for (const bad of ['1', 1.2, 2, -1, false, undefined])
      expect(event(two, 'trace', bad)).toBe(two);
    const three = event(two, 'trace', 1);
    expect(file(three)).toMatchObject({ traces: '1', step: 2, corrections: 0 });
    expect(event(three, 'trace', 0)).toBe(three);
    expect(record(three, 'bad')).toBe(three);
  });
  it('restores all choices and positions in the house book alongside older saves', () => {
    let raw = null;
    const store = {
      getItem: () => raw,
      setItem: (_, v) => {
        raw = v;
      },
    };
    let log = {
      ...blank(),
      series: {
        [WELL]: { ...firstEpisode(), long: 43 },
        [CARAVAN]: { ...firstEpisode(), marks: '001111', packed: 9 },
        [SLATE]: { ...firstEpisode(), quotes: '003', marks: '001' },
      },
    };
    raw = JSON.stringify(log);
    const keep = (next) => {
      expect(saveLog(next, log, store)).toBe(true);
      log = loadLog(store);
      expect(isEvenings(log)).toBe(true);
      expect(file(log)).toEqual(file(next));
    };
    keep(event(log, 'begin'));
    let traces = '';
    for (const b of doors) {
      keep(event(log, 'read'));
      const choice = b.number % 2;
      keep(event(log, 'trace', choice));
      traces += choice;
      expect(file(log).traces).toBe(traces);
      expect(yourLead(file(log), b)).toBe(b.traces[choice]);
      keep(event(log, 'read'));
      for (const q of b.questions) keep(event(log, 'reply', canonical(q.answer, false)));
      for (const row of b.recap ?? []) keep(event(log, 'recap', row.ar));
      keep(event(log, 'choose', 1 - choice));
      expect(file(log).marks).toHaveLength(b.number);
      const count = b.number === 24 ? 7 : b.number % 3 === 0 ? 3 : 0;
      for (let i = 0; i < count; i++) {
        const q = entry(file(log));
        expect(q.book.number).toBeLessThanOrEqual(b.number);
        uniqueAnswer(q);
        expect(record(log, q.choices.find((c) => c.ar !== q.answer).ar)).toBe(log);
        if (q.slot === 2) expect(q.answer).toBe(yourLead(file(log), q.book).ar);
        keep(record(log, q.answer));
      }
      expect(entry(file(log))).toBeNull();
      expect(file(log).mapped ?? 0).toBe(roomLimit(file(log)));
    }
    expect(file(log).mapped).toBe(28);
    expect(log.series[WELL].long).toBe(43);
    expect(log.series[CARAVAN].packed).toBe(9);
    expect(log.series[SLATE].quotes).toBe('003');
    expect(raw).not.toContain(doors[0].traces[0].ar);
  });
  it('rejects out of sequence or cross-series fields in archive data', () => {
    const check = (id, part) =>
      isEvenings({ ...blank(), series: { [id]: { ...firstEpisode(), ...part } } });
    for (const part of [
      { traces: '0' },
      { marks: '0' },
      { step: 2 },
      { traces: null },
      { traces: 1, step: 2 },
      { marks: '0', traces: '2' },
      { mapped: 1 },
      { marks: '111', traces: '010', mapped: 4 },
      { written: 0 },
      { packed: 0 },
      { long: 1 },
      { extra: 0 },
    ])
      expect(check(DOORS, part)).toBe(false);
    for (const id of [WELL, CARAVAN, SLATE])
      for (const part of [{ mapped: 0 }, { traces: '' }]) expect(check(id, part)).toBe(false);
  });
});
