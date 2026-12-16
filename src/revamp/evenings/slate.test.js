import { pieces } from './tales/slate/pieces.js';
import { describe, it, expect } from 'vitest';
import {
  arabicWords,
  mechanicalFaults,
  placementFaults,
  harakatOf,
} from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';
import { composition } from './art/slate.js';
import { blank, isEvenings, saveLog, loadLog } from './log.js';
import { SLATE, CARAVAN, WELL, canAskTariq, firstEpisode } from './serialLog.js';
import { seriesEvent } from './serial.js';
import { serials } from './tales/serials.js';
import { slate, tags, kinds } from './tales/slate/index.js';
import { nextLine, writePiece, pages } from './tales/slate/desk.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, slate, SLATE);
const words = (pages) => pages.flatMap((p) => p.ar.split(' ')).length;
const file = (log) => log.series[SLATE];
describe('The boy who sold questions', () => {
  it('has individually priced questions, first-hand evidence and visitors in six places', () => {
    expect(serials[SLATE]).toBe(slate);
    expect(slate).toHaveLength(24);
    expect(slate.filter((n) => n.recap).map((n) => words(n.recap))).toEqual([70, 70, 70, 70]);
    for (const entries of [
      slate.map((b) => b.sale),
      slate.map((b) => b.why),
      slate.map((b) => b.visitor.wish),
      slate.map((b) => b.visitor.model),
    ])
      expect(new Set(entries.map((c) => canonical(c.ar, false))).size).toBe(24);
    for (const b of slate) {
      const scene = composition(b.number, false, 6);
      expect(scene.seats.map((s) => s.row)).toEqual([6, 3]);
      expect(scene.k).toBe(Math.floor((b.number - 1) / 4));
      expect(words(b.pages)).toBeGreaterThanOrEqual(90);
      expect(b.pages[1].ar).toContain(b.sale.ar);
      expect(b.pages[1].en).toContain(b.sale.en);
      expect(b.questions).toHaveLength(9);
      expect(b.questions.slice(3, 6).map((q) => q.answer)).toEqual([
        b.sale.ar,
        tags[b.tag].ar,
        kinds[b.tag].ar,
      ]);
      expect(b.questions[8].answer).toBe(b.visitor.strips.map((c) => c.ar).join(' '));
      expect(b.questions[8].evidence[0].line.ar).not.toContain(b.questions[8].answer);
      expect(b.keepsakes[0].after).not.toBe(b.keepsakes[1].after);
      for (const q of b.questions) {
        expect(q.hint).toBeTruthy();
        expect(q.choices.filter((c) => c.ar === q.answer)).toHaveLength(1);
        expect(new Set(q.choices.map((c) => canonical(c.ar, false))).size).toBe(q.choices.length);
      }
    }
  });
  it('supports marked Arabic and English throughout the visit, reading and practice', () => {
    const errors = [];
    const scan = ({ ar, en }) => {
      if (!en?.trim() || !ar?.trim() || !arabicWords(ar).length || mechanicalFaults(ar).length)
        errors.push({ ar, en });
      for (const word of arabicWords(ar)) {
        const status = harakatOf(word).status,
          issues = placementFaults(word);
        if (status !== 'ok' || issues.length) errors.push({ word, status, issues });
      }
    };
    for (const b of slate) {
      b.pages.forEach(scan);
      b.visitor.strips.forEach(scan);
      scan(b.why);
      for (const q of b.questions) {
        scan(q);
        q.choices.forEach(scan);
        q.evidence?.forEach((ref) => scan(ref.line));
      }
      for (const c of b.keepsakes) {
        scan(c);
        scan({ ar: c.after, en: c.meaning });
      }
      b.recap?.forEach((q) => {
        scan(q);
        expect(q.evidence.length).toBeGreaterThan(0);
        q.evidence.forEach((ref) => scan(ref.line));
      });
    }
    pieces.flat(2).forEach(scan);
    pages.forEach((m) => {
      scan(m);
      scan({ ar: m.who, en: m.name });
    });
    expect(errors).toEqual([]);
  });
  it('leaves the price hidden until the first prediction and accepts a mismatch without penalty', () => {
    const log = blank();
    expect(canAskTariq(null, log)).toBe(false);
    expect(canAskTariq({ facts: { roadOpen: true } }, log)).toBe(true);
    expect(canAskTariq(null, { ...log, files: { 'EVE-OAS-09': {} } })).toBe(true);
    const one = event(log, 'begin');
    expect(canAskTariq(null, one)).toBe(true);
    expect(event(one, 'quote', 1)).toBe(one);
    const two = event(one, 'read');
    expect(event(two, 'read')).toBe(two);
    for (const bad of ['1', 1.2, 4, -1, false, undefined])
      expect(event(two, 'quote', bad)).toBe(two);
    const three = event(two, 'quote', 3);
    expect(file(three)).toMatchObject({ quotes: '3', step: 2, corrections: 0 });
    expect(event(three, 'quote', 1)).toBe(three);
    expect(writePiece(three, slate[0].visitor.strips[0].ar)).toBe(three);
  });
  it('carries every prediction, summary and half-written question alongside older tales', () => {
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
    let quotes = '';
    const seen = new Set();
    for (const b of slate) {
      keep(event(log, 'read'));
      const quote = b.number % 4;
      quotes += quote;
      keep(event(log, 'quote', quote));
      expect(file(log).quotes).toBe(quotes);
      keep(event(log, 'read'));
      for (const q of b.questions) keep(event(log, 'reply', canonical(q.answer, false)));
      for (const row of b.recap ?? []) keep(event(log, 'recap', row.ar));
      keep(event(log, 'choose', b.number % 2));
      expect(file(log).marks).toHaveLength(b.number);
      for (let i = 0; i < (b.recap ? 18 : 0); i++) {
        const q = nextLine(file(log));
        expect(q.book.number).toBeLessThanOrEqual(b.number);
        expect(q.choices).toHaveLength(3);
        expect(new Set(q.choices.map((c) => canonical(c.ar, false))).size).toBe(3);
        expect(q.choices.filter((c) => c.ar === q.answer)).toHaveLength(1);
        expect(q.earlier).toHaveLength(i % 3);
        expect(writePiece(log, q.choices.find((c) => c.ar !== q.answer).ar)).toBe(log);
        keep(writePiece(log, q.answer));
        if (q.unit === 2) seen.add(q.book.id);
      }
      expect(nextLine(file(log))).toBeNull();
    }
    expect(seen.size).toBe(24);
    expect(log.series[WELL].long).toBe(43);
    expect(log.series[CARAVAN].packed).toBe(9);
    expect(file(log).written).toBe(72);
    expect(raw).not.toContain(slate[0].visitor.model.ar);
  });
  it('rejects a manufactured quote or a future letter on any save', () => {
    const check = (id, part) =>
      isEvenings({ ...blank(), series: { [id]: { ...firstEpisode(), ...part } } });
    for (const part of [
      { quotes: '0' },
      { marks: '0' },
      { step: 2 },
      { quotes: null },
      { quotes: 12, step: 2 },
      { marks: '0', quotes: '4' },
      { written: 1 },
      { marks: '111111', quotes: '011222', written: 19 },
      { packed: 0 },
      { extra: 0 },
      { long: 1 },
    ])
      expect(check(SLATE, part)).toBe(false);
    for (const id of [WELL, CARAVAN])
      for (const part of [{ written: 0 }, { quotes: '' }]) expect(check(id, part)).toBe(false);
  });
});
