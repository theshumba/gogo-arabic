import { it, expect, describe, vi } from 'vitest';
import { webcrypto } from 'node:crypto';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { snapshot, encode, decode, restore } from '../keepsake/archive.js';
import {
  arabicWords,
  mechanicalFaults,
  placementFaults,
  harakatOf,
} from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';
import { well, pilot } from './tales/well/index.js';
import { composition } from './art/well.js';
import { blank, isEvenings, loadLog, saveLog, logKey } from './log.js';
import { action } from './play.js';
import { firstDifference, seriesEvent } from './serial.js';
import { WELL, firstEpisode, canAskJaddah, longPages } from './serialLog.js';

function words(pages) {
  return pages.flatMap(({ ar }) => ar.trim().split(/\s+/u)).length;
}
const send = (log, type, value) => seriesEvent(log, { type, value }, well);
describe('Jaddah’s long story', () => {
  it('gives each night three pages, nine Arabic replies, a keepsake and news on return', () => {
    expect(well).toHaveLength(24);
    expect(new Set(well.map((b) => b.title)).size).toBe(well.length);
    expect(new Set(well.map((b) => composition(b.number, false).k)).size).toBe(6);
    expect(composition(24, false).k).toBe(5);
    const orders = well.map((b) =>
      b.questions.map((q) => q.choices.findIndex((c) => c.ar === q.answer)).join('')
    );
    expect(new Set(orders).size).toBe(24);
    for (const order of orders) expect(order).not.toMatch(/0000|1111/);
    const summaries = well.filter((b) => b.recap);
    expect(summaries.map((b) => b.number)).toEqual([6, 12, 18, 24]);
    for (const b of summaries) {
      expect(words(b.recap)).toBe(70);
      expect(b.recap.every((s) => s.evidence[0].line.ar)).toBe(true);
      expect(new Set(b.recap.map((q) => canonical(q.ar, false))).size).toBe(5);
    }
    for (const b of well) {
      expect(b.pages).toHaveLength(3);
      expect(words(b.pages)).toBeGreaterThanOrEqual(90);
      expect(b.questions).toHaveLength(9);
      expect(b.keepsakes).toHaveLength(2);
      expect(new Set(b.keepsakes.map((q) => q.after)).size).toBe(2);
      for (const q of b.questions) {
        expect(q.ar).toMatch(/؟$/u);
        expect(q.hint).toBeTruthy();
        expect(q.choices.some((c) => q.answer === c.ar)).toBe(true);
        expect(new Set(q.choices.map((c) => canonical(c.ar, false))).size).toBe(2);
      }
    }
  });
  it('keeps the full edition on the same first night, with its own passage index', () => {
    expect(words(pilot.paragraphs)).toBe(1200);
    expect(
      well[0].questions.every((q) =>
        q.evidence.every((clip) => pilot.paragraphs.includes(clip.line))
      )
    ).toBe(true);
    const phrase = well[5].recap[0].ar;
    expect(firstDifference(canonical(phrase, false).split(' ').slice(0, 4).join(' '), phrase)).toBe(
      5
    );
    expect(pilot.chapters).toHaveLength(8);
    expect(pilot.paragraphs).toHaveLength(longPages);
    for (const [i, chapter] of pilot.chapters.entries()) {
      expect(pilot.paragraphs[chapter.start]).toMatchObject({ chapter: i, line: 0 });
      expect(pilot.paragraphs[chapter.start + chapter.length - 1]).toMatchObject({
        chapter: i,
        line: chapter.length - 1,
      });
    }
  });
  it('carries vowel marks and an English aid through both editions and each new line', () => {
    const failures = [];
    function scan({ ar, en }) {
      if (!en?.trim() || !ar?.trim() || mechanicalFaults(ar).length || !arabicWords(ar).length)
        failures.push({ ar, en });
      for (const word of arabicWords(ar)) {
        const faults = placementFaults(word),
          status = harakatOf(word).status;
        if (faults.length || status !== 'ok') failures.push({ word, faults, status });
      }
    }
    pilot.paragraphs.forEach(scan);
    for (const book of well) {
      book.pages.forEach(scan);
      for (const q of book.questions) {
        scan(q);
        q.choices.forEach(scan);
      }
      for (const m of book.keepsakes) {
        scan(m);
        scan({ ar: m.after, en: m.meaning });
      }
      book.recap?.forEach(scan);
    }
    expect(failures).toEqual([]);
  });
  it('keeps short stories in place across every save, retry, summary and ending', () => {
    let raw = null,
      log = blank();
    const store = {
      getItem: () => raw,
      setItem: (k, v) => {
        raw = v;
      },
    };
    function record(next) {
      expect(saveLog(next, log, store)).toBe(true);
      log = loadLog(store);
      expect(log).toEqual(next);
    }
    expect(canAskJaddah(null, log)).toBe(false);
    record(action(log, { type: 'visit', value: 'EVE-OAS-01' }));
    expect(canAskJaddah(null, log)).toBe(true);
    record(send(log, 'begin'));
    for (const b of well) {
      const n = b.number;
      expect(send(log, 'choose', 1)).toBe(log);
      for (let i = 0; i < 3; i++) record(send(log, 'read'));
      for (const q of b.questions) {
        record(send(log, 'reply', q.choices.find((c) => c.ar !== q.answer).ar));
        record(send(log, 'reply', canonical(q.answer, false)));
      }
      if (b.recap) {
        expect(send(log, 'choose', 1)).toBe(log);
        record(send(log, 'recap', b.recap[1].ar));
        for (const line of b.recap) record(send(log, 'recap', line.ar));
      }
      record(send(log, 'page', n));
      record(send(log, 'choose', n % 2));
      expect(log.series[WELL].marks).toHaveLength(n);
      expect(log.series[WELL].long).toBe(n);
    }
    const final = { marks: '10'.repeat(12), step: 0, summary: 0, long: 24, corrections: 220 };
    expect(log.series[WELL]).toEqual(final);
    expect(send(log, 'read')).toBe(log);
    expect(log.current).toBe('EVE-OAS-01');
    record(action(log, { type: 'next' }));
    expect(log.series[WELL]).toEqual(final);
    expect(raw).not.toContain(well[0].questions[0].answer);
  });
  it('moves a long bookmark and incomplete summary across browsers with the first short story', async () => {
    const memory = () => {
      const values = new Map();
      return {
        getItem: (k) => values.get(k) ?? null,
        setItem: (k, v) => values.set(k, v),
        removeItem: (k) => values.delete(k),
      };
    };
    const first = memory(),
      second = memory(),
      opening = freshOpeningLearning();
    opening.facts.errand = true;
    const log = action(blank(), { type: 'visit', value: 'EVE-OAS-01' });
    log.series = { [WELL]: { marks: '01101', long: 35, step: 12, summary: 2, corrections: 7 } };
    first.setItem(logKey, JSON.stringify(log));
    vi.stubGlobal('crypto', webcrypto);
    try {
      const packed = await encode(snapshot(opening, first));
      const incoming = await decode(packed);
      restore(incoming, snapshot(opening, second), () => {}, second);
      const resumed = loadLog(second);
      expect(resumed).toEqual(log);
      const next = send(resumed, 'recap', well[5].recap[2].ar);
      expect(next.series[WELL].summary).toBe(3);
      expect(saveLog(next, resumed, second)).toBe(true);
      expect(loadLog(first)).toEqual(log);
    } finally {
      vi.unstubAllGlobals();
    }
  });
  it('accepts the earlier format and rejects impossible or oversized bookmarks', () => {
    const entry = firstEpisode();
    expect(isEvenings(blank())).toBe(true);
    expect(canAskJaddah({ facts: { returnedRing: true } }, blank())).toBe(true);
    for (const fields of [
      { step: -1 },
      { step: 13 },
      { long: 51 },
      { marks: '1'.repeat(25) },
      { marks: '2' },
      { marks: '0'.repeat(24), step: 1 },
      { corrections: 65536 },
      { summary: 1 },
      { step: 12, marks: '1', summary: 1 },
      { extra: '' },
    ]) {
      expect(isEvenings({ ...blank(), series: { [WELL]: { ...entry, ...fields } } })).toBe(false);
    }
    for (const series of [null, [], { unexpected: entry }, { [WELL]: null }]) {
      expect(isEvenings({ ...blank(), series })).toBe(false);
    }
  });
});
