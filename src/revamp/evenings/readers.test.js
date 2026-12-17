import { describe, it, expect } from 'vitest';
import { blank, fresh, isEvenings } from './log.js';
import {
  firstEpisode,
  LETTERS,
  READERS,
  BASIM_BOOK,
  canAskBasim,
  readerLimit,
} from './serialLog.js';
import { seriesEvent } from './serial.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { composition } from './art/readers.js';
import { readers, ratings, locate, nextLeaf } from './tales/readers/index.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, readers, READERS);
const state = (log) => log.series[READERS];

describe('Forty copies and one more', () => {
  it('puts every passage back in its own account and keeps the lie separate from mistakes', () => {
    checkReadings(READERS, readers, [...Object.values(ratings), ...readers.map((b) => b.topic)]);
    expect(new Set(readers.map((b) => b.claim.ar)).size).toBe(24);
    expect(new Set(readers.map((b) => b.rating))).toEqual(new Set(Object.values(ratings)));
    expect(
      new Set(readers.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    for (const b of readers) {
      expect(composition(b.number, false, 9).seats.map((s) => s.row)).toEqual([9, 26]);
      expect(b.source.line).toBe(b.pages[b.leaf]);
      expect(b.source.line.ar).toContain(b.quote.ar);
      expect(b.questions[2].answer).toBe(b.quote.ar);
      expect(b.questions[5].answer).toBe(b.rating.ar);
      expect(b.questions[2].choices.filter((c) => b.source.line.ar.includes(c.ar))).toHaveLength(1);
    }
  });
  it('transfers private marks, independent retellings and a six-part index', () => {
    const old = { ...firstEpisode(), step: 1, marks: '0101', scheduled: 2, joined: true };
    let log = { ...blank(), series: { [LETTERS]: old } };
    const keep = notebook(log),
      used = new Set();
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of readers) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const v of [true, false, 2, -1, '0', null]) expect(event(log, 'flag', v)).toBe(log);
      move('flag', b.number % 3 === 0 ? 1 : 0);
      expect(event(log, 'flag', 0)).toBe(log);
      move('read');
      for (const q of b.questions) move('reply', q.answer);
      for (const r of b.recap ?? []) move('recap', r.ar);
      expect(nextLeaf(state(log))).toBeNull();
      move('choose', b.number % 2);
      for (let w = nextLeaf(state(log)); w; w = nextLeaf(state(log))) {
        const { cursor, volume, next } = w;
        expect(volume).toHaveLength(4);
        expect(volume).toContain(next);
        expect(next.number).toBeLessThanOrEqual(b.number);
        used.add(next.number);
        for (const c of volume) if (c !== next) expect(locate(log, cursor, c.number)).toBe(log);
        expect(locate(log, cursor + 1, next.number)).toBe(log);
        log = keep(locate(log, cursor, next.number));
        expect(locate(log, cursor, next.number)).toBe(log);
      }
      expect(state(log).located ?? 0).toBe(readerLimit(state(log)));
    }
    expect(used.size).toBe(24);
    expect(state(log)).toMatchObject({
      marks: '10'.repeat(12),
      dots: '001'.repeat(8),
      located: 24,
      corrections: 0,
    });
    expect(log.series[LETTERS]).toEqual(old);
  });
  it('validates dot count and keeps later pages under wraps', () => {
    const old = blank();
    expect(canAskBasim(null, old)).toBe(false);
    expect(canAskBasim({ facts: { cataloguePassed: true } }, old)).toBe(true);
    expect(canAskBasim(null, { ...old, files: { [BASIM_BOOK]: fresh() } })).toBe(true);
    expect(canAskBasim(null, event(old, 'begin'))).toBe(true);
    const ok = (id, data) =>
      isEvenings({ ...old, series: { [id]: { ...firstEpisode(), ...data } } });
    for (const dots of ['', '11', '2', 1, false, null, {}])
      expect(ok(READERS, { dots, step: 2 })).toBe(false);
    for (const located of [false, 4.3, 5, '4', -1, null])
      expect(ok(READERS, { marks: '1111', dots: '0110', located })).toBe(false);
    expect(ok(READERS, { step: 2 })).toBe(false);
    expect(ok(READERS, { step: 1 })).toBe(true);
    expect(ok(READERS, { joined: true })).toBe(false);
    expect(ok(LETTERS, { dots: '' })).toBe(false);
    expect(ok(LETTERS, { located: 0 })).toBe(false);
  });
});
