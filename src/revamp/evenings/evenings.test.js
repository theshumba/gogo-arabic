import { composition as home } from './art/return.js';
import { composition as court } from './art/court.js';
import { composition as harbour } from './art/harbour.js';
import { composition as peaks } from './art/peaks.js';
import { composition as camp } from './art/canvas.js';
import { composition as green } from './art/green.js';
import { composition as yard } from './art/yard.js';
import { describe, it, expect } from 'vitest';
import {
  harakatOf,
  mechanicalFaults,
  placementFaults,
  arabicWords,
} from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';
import { eveningPlaces } from '../story/rooftops.js';
import { stopAt } from '../story/activities.js';
import { neighbours } from './tales/neighbours.js';
import { books, library } from './catalogue.js';
import { blank, counts, fresh, isEvenings, loadLog, logKey, saveLog, storyId } from './log.js';
import { action, attempt, invitation, openTo, progress, spoken, nextDoor } from './play.js';
import { composition } from './art/twilight.js';
import { composition as gallery } from './art/gallery.js';
import { shelves } from './play.js';

const record = () => {
  let data = null;
  return {
    getItem: (key) => (key === logKey ? data : null),
    setItem(key, value) {
      if (key === logKey) data = value;
    },
  };
};
const act = (log, type, value) => action(log, { type, value });
const file = (log) => log.files[log.current];
describe('Evening stories', () => {
  it('follows the list of 16 invitations and 8 street finds with no early locks on other stories', () => {
    expect(books.map((b) => b.id)).toEqual(
      Object.entries(counts).flatMap(([code, count]) =>
        Array.from({ length: count }, (_, i) => storyId(i + 1, code))
      )
    );
    expect(new Set(books.map((b) => b.title)).size).toBe(books.length);
    expect(invitation({}, null)).toEqual(books[0]);
    for (const b of books) {
      expect(openTo({}, b.id)).toBe(b.number <= 16);
      if (b.number <= 16) continue;
      const { place, object, clue } = eveningPlaces[b.id];
      expect(clue).toBeTruthy();
      expect(stopAt(place, object)).toMatchObject({ id: 'evenings', entry: b.id });
      const log = blank();
      expect(act(log, 'visit', b.id)).toBe(log);
      const found = act(log, 'street', b.id);
      expect(openTo(found.files, b.id)).toBe(true);
      expect(isEvenings(found)).toBe(true);
      expect(act(found, 'street', b.id)).toBe(found);
      expect(invitation(found.files, b.id)).toEqual(b);
    }
  });
  it('contains a complete speaker-specific manuscript for each story', () => {
    for (const b of books) {
      expect(Object.values(library[b.id]).every(Boolean)).toBe(true);
      expect(b.words).toHaveLength(3);
      expect(b.pages).toHaveLength(8);
      expect(b.turns).toHaveLength(6);
      expect(b.endings).toHaveLength(2);
      expect(new Set(b.endings.map((e) => e.consequence)).size).toBe(2);
      for (const t of b.turns) {
        expect(t.question.ar).toMatch(/؟$/);
        expect(Object.values(t.question).every(Boolean)).toBe(true);
        if (b.world === 'OAS') expect(t.task).toBeTruthy();
        expect(t.repair && t.en).toBeTruthy();
        expect([...t.order].sort().join('')).toBe('0123');
        expect(new Set(t.choices.map((s) => canonical(s, false))).size).toBe(4);
        expect([0, 1, 2]).toContain(t.swap);
        expect(spoken(t, '012')).toBe(t.ar);
        expect(attempt(t, '012')).toEqual({ ok: true, result: 'exact' });
        expect(attempt(t, '', ' ' + canonical(t.ar, false) + ' .').ok).toBe(true);
        const wrong = '012'.replace(String(t.swap), '3');
        expect(attempt(t, wrong)).toEqual({ ok: false, message: t.repair });
      }
      for (const day of [false, true]) {
        const c = {
          OAS: composition,
          LIB: gallery,
          MKT: yard,
          FRM: green,
          CMP: camp,
          MTN: peaks,
          CST: harbour,
          PAL: court,
          HOM: home,
        }[b.world](b.number, day, 106);
        expect(c.k).toBeGreaterThanOrEqual(0);
        expect(c.seats[0].row).toEqual(106);
        if (
          ([
            'EVE-LIB-15',
            'EVE-FRM-07',
            'EVE-CMP-01',
            'EVE-CMP-14',
            'EVE-CMP-21',
            'EVE-MTN-21',
            'EVE-MTN-24',
            'EVE-CST-03',
            'EVE-PAL-07',
            'EVE-PAL-24',
            'EVE-HOM-13',
            'EVE-HOM-14',
            'EVE-HOM-17',
            'EVE-HOM-22',
            'EVE-HOM-20',
            'EVE-HOM-24',
          ].includes(b.id) &&
            day) ||
          (['EVE-HOM-01', 'EVE-HOM-02', 'EVE-HOM-20'].includes(b.id) && !day)
        )
          expect(c.seats.length).toBe(1);
        else expect(c.seats[1].row).toBeGreaterThan(0);
      }
    }
  });
  it('checks all shown Arabic fields including decoys and replies for marks and punctuation', () => {
    const errors = [];
    for (const b of books) {
      for (const line of [
        ...neighbours[b.id].news,
        ...(b.proof?.note.claims || []),
        ...(b.proof?.note.sequence || []),
        ...(b.proof?.note.manifest || []),
        ...(b.proof?.note.trays || []),
        ...(b.proof?.note.edits || []).flatMap(({ ar, en, draft, choices }) => [
          { ar, en },
          draft,
          ...choices,
        ]),
        ...(b.proof?.note.repair ? [{ ar: b.proof.note.repair, en: b.proof.note.replace }] : []),
        ...(b.proof?.note.path || []).flatMap((p) => p.choices),
        ...(b.proof?.note.voices || []).flatMap((v) => [v, { ar: v.role, en: v.name }]),
        ...(b.proof?.note.lead ? [b.proof.note.lead] : []),
        ...(b.proof ? [b.proof.note, { ar: b.proof.note.question, en: b.proof.goal }] : []),
        ...b.pages,
        ...b.words,
        ...b.endings,
        ...b.turns,
        ...b.turns.map((t) => t.question),
      ]) {
        expect(line.en).toBeTruthy();
        for (const ar of [line.ar, ...(line.choices || []), ...(line.reply ? [line.reply] : [])]) {
          expect(ar).toBeTruthy();
          const issues = mechanicalFaults(ar);
          if (issues.length) errors.push([b.id, ar, issues]);
          const words = arabicWords(ar);
          if (!words.length) errors.push([b.id, ar]);
          for (const word of words) {
            const faults = placementFaults(word),
              status = harakatOf(word).status;
            if (faults.length || status !== 'ok') errors.push([b.id, word, status, faults]);
          }
        }
      }
    }
    expect(errors).toEqual([]);
  });
  it('carries a decision back and forth between each pair without unlocking street finds early', () => {
    for (const book of books) {
      const pair = nextDoor(book.id, {});
      expect(pair.news).toBeNull();
      expect(!!pair.clue).toBe(pair.book.number > 16);
      expect(nextDoor(pair.book.id, {}).book.id).toBe(book.id);
      const news = [0, 1].map((ending) =>
        nextDoor(book.id, { [pair.book.id]: { ...fresh(), page: 8, turn: 6, ending } })
      );
      expect(news[0].news.ar).not.toEqual(news[1].news.ar);
      expect(news[0].clue).toBeNull();
    }
  });
  it('preserves every choice and all partial answers over a full journey', () => {
    const store = record();
    let log = loadLog(store);
    const step = (type, value) => {
      const next = act(log, type, value);
      if (next !== log) {
        if (!saveLog(next, log, store)) throw Error('Save failed at ' + log.current + ' ' + type);
        log = loadLog(store);
      }
    };
    for (const b of books) {
      step(eveningPlaces[b.id] ? 'street' : 'visit', b.id);
      expect(progress(file(log))).toBe('Read 1 of 8');
      step('end', 1);
      step('tile', '0');
      step('answer', b.turns[0].ar);
      expect(file(log)).toEqual(fresh());
      for (let p = 0; p < 8; p++) {
        step('help');
        step('next');
      }
      for (let t = 0; t < 6; t++) {
        step('help');
        step('tile', '0');
        step('tile', '0');
        expect(file(log).slate).toBe('0');
        step('undo');
        step('tile', '3');
        step('tile', '1');
        step('tile', '0');
        step('answer');
        expect(file(log).turn).toBe(t);
        expect(file(log).slate).toBe('');
        if (t % 2) step('answer', canonical(b.turns[t].ar, false));
        else {
          for (const d of '012') step('tile', d);
          step('answer');
        }
        expect(file(log).turn).toBe(t + 1);
      }
      if (b.proof) {
        expect(progress(file(log), b)).toBe(
          b.world === 'HOM'
            ? 'Between the lines · 1 of 3'
            : b.world === 'PAL'
              ? 'Above the line · 1 of 6'
              : b.world === 'CST'
                ? 'Quay register · 1 of 4'
                : b.world === 'MTN'
                  ? 'Terrace call · 1 of 3'
                  : b.world === 'CMP'
                    ? 'At the fire · 1 of 3'
                    : b.world === 'FRM'
                      ? 'Field notes'
                      : b.world === 'MKT'
                        ? 'Witness account'
                        : 'Find the line'
        );
        if (b.world === 'MKT') {
          expect(b.proof.note.claims).toHaveLength(3);
          expect(new Set(b.proof.note.claims.map((c) => canonical(c.ar, false))).size).toBe(3);
          expect(b.proof.note.repairs).toHaveLength(2);
          expect(b.proof.note.repairs.every(Boolean)).toBe(true);
        }
        expect(new Set(b.proof.options).size).toBe(3);
        if (b.proof.note.sequence) {
          expect(b.proof.note.sequence).toHaveLength(3);
          expect(b.proof.note.meaning).toMatch(/\?$/);
          expect(b.proof.options.join('')).not.toBe('012');
          expect(b.proof.right).toBe('012');
          for (const s of ['0', '02', '001', '021', '102', '120', '201', '210']) step('prove', s);
        } else if (b.proof.note.voices) {
          expect(b.proof.note.voices).toHaveLength(3);
          expect(new Set(b.proof.note.voices.map((v) => v.role)).size).toBe(3);
          expect(b.proof.note.voices.every((v) => v.hint && b.pages[v.page])).toBe(true);
          expect([...b.proof.right].sort().join('')).toBe('012');
        } else if (b.proof.note.edits) {
          expect(b.proof.note.edits).toHaveLength(3);
          expect(b.proof.right).toHaveLength(6);
          for (const e of b.proof.note.edits) {
            expect(e.hint && b.pages[e.page]).toBeTruthy();
            expect(new Set(e.original.map((v) => canonical(v, false))).size).toBe(3);
            const change = e.original[e.part];
            expect(
              new Set([change, ...e.choices.map((v) => v.ar)].map((v) => canonical(v, false))).size
            ).toBe(4);
            const corrected = [...e.original];
            corrected[e.part] = e.choices[e.right].ar;
            expect(corrected.join(' ') + '.').toBe(e.ar);
          }
        } else if (b.proof.note.path) {
          expect(b.proof.note.path).toHaveLength(3);
          expect(new Set(b.proof.right).size).toBe(2);
          if (b.world === 'HOM') {
            const pages = b.proof.note.path.map((p) => p.page);
            expect(new Set(pages).size).toBe(3);
            expect(pages.every((i) => b.pages[i])).toBe(true);
          }
          for (const p of b.proof.note.path) {
            expect(p.choices[p.right].ar).toBe(p.ar);
            expect(new Set(p.choices.map((o) => canonical(o.ar, false))).size).toBe(2);
            expect(p.hint).toBeTruthy();
          }
        } else if (b.proof.note.manifest) {
          expect(b.proof.note.manifest).toHaveLength(4);
          expect([...new Set(b.proof.right)].sort()).toEqual([0, 1, 2]);
          for (const p of b.proof.note.manifest) {
            expect(b.pages[p.page]).toBeTruthy();
            expect(p.hint).toBeTruthy();
          }
        } else expect(b.proof.options).toContain(b.proof.right);
        expect(b.pages[b.proof.page].ar).toContain(b.proof.quote);
        const prev = log;
        for (const i of b.proof.options.filter((n) => n !== b.proof.right)) step('prove', i);
        step('end', 0);
        expect(log).toBe(prev);
        if (b.proof.note.sequence) {
          for (const wrong of ['021', '102', '120', '201', '210']) {
            for (const digit of wrong) step('card', digit);
            expect(file(log).slate).toBe(wrong);
            step('prove', wrong);
            expect(file(log).slate).toBe(wrong.startsWith('0') ? '0' : '');
            if (file(log).slate) step('card', '0');
          }
          for (const digit of '012') step('card', digit);
        }
        if (Array.isArray(b.proof.right)) {
          const emit = b.proof.note.edits
            ? 'amend'
            : b.proof.note.manifest
              ? 'file'
              : b.proof.note.path
                ? 'relay'
                : 'speaker';
          for (const [i, n] of b.proof.right.entries()) {
            const before = log;
            step(emit, (n + 1) % (b.proof.note.path ? 2 : 3));
            step('prove', n);
            expect(log).toBe(before);
            step(emit, n);
            expect(file(log).slate).toBe(
              i === b.proof.right.length - 1 ? '' : '01234'.slice(0, i + 1)
            );
          }
        }
        step('prove', b.proof.right);
      }
      expect(progress(file(log), b)).toBe('Last question');
      step('end', b.number % 2);
      step('end', (b.number + 1) % 2);
      expect(file(log)).toEqual({
        page: 8,
        turn: 6,
        slate: '',
        ending: b.number % 2,
        typed: 42,
        repair: 63,
        help: 16383,
        ...(b.proof ? { proven: true } : {}),
      });
      expect(progress(file(log))).toBe('Retold');
    }
    expect(Object.keys(log.files)).toHaveLength(books.length);
    expect(isEvenings(log)).toBe(true);
    expect(JSON.stringify(log)).not.toMatch(/[ء-ي]/u);
  });
  it('does not overwrite a changed or invalid journal', () => {
    const store = record();
    const log = blank(),
      next = act(log, 'visit', books[0].id);
    expect(saveLog(next, log, store)).toBe(true);
    expect(saveLog(act(log, 'visit', books[1].id), log, store)).toBe(false);
    expect(loadLog(store)).toEqual(next);
    const invalid = (change) => ({ ...next, files: { [next.current]: { ...fresh(), ...change } } });
    for (const change of [
      { page: 9 },
      { slate: '0' },
      { typed: 1 },
      { ending: 1 },
      { page: 8, slate: '00' },
      { page: 8, slate: '4' },
      { text: 'x' },
    ])
      expect(isEvenings(invalid(change))).toBe(false);
    store.setItem(logKey, 'damaged');
    expect(loadLog(store).locked).toBe(true);
    expect(saveLog(next, log, store)).toBe(false);
    expect(store.getItem(logKey)).toBe('damaged');
  });
});

it('uses the actual district, prior master, earned facts or a found story on restore', () => {
  expect(shelves({}, 'bedroom', {})).toEqual({ local: 'OAS', earned: ['OAS'] });
  expect(shelves({ facts: { royalMasterPassed: true } }, 'bedroom', {}).earned).not.toContain(
    'HOM'
  );
  for (const flag of ['boundManuscript', 'heardMumRoad'])
    expect(shelves({ facts: { [flag]: true } }, 'bedroom', {}).local).toBe('HOM');
  expect(shelves({}, 'bedroom', { 'EVE-HOM-21': fresh() }).earned).toContain('HOM');
  expect(shelves({}, 'library', {}).local).toBe('OAS');
  expect(shelves({}, 'script-class', {}).local).toBe('LIB');
  expect(shelves({}, 'palace-gate', {}).local).toBe('PAL');
  expect(shelves({}, 'harbour-quay', {}).local).toBe('CST');
  expect(shelves({}, 'mountain-arrival', {}).local).toBe('MTN');
  expect(shelves({}, 'camp-arrival', {}).local).toBe('CMP');
  expect(shelves({}, 'farm-square', {}).local).toBe('FRM');
  expect(shelves({}, 'evening-square', {}).local).toBe('MKT');
  expect(shelves({ facts: { libraryMasterPassed: true } }, null, {}).earned).toEqual([
    'OAS',
    'LIB',
    'MKT',
  ]);
  for (const fact of [
    'oasisMasterPassed',
    'libraryEntranceReady',
    'libraryMasterPassed',
    'boundManuscript',
  ])
    expect(shelves({ facts: { [fact]: true } }, null, {}).earned).toContain('LIB');
  expect(shelves(null, 'bedroom', { 'EVE-LIB-19': fresh() }).earned).toContain('LIB');
  const file = { ...fresh(), page: 8, turn: 6, ending: 0 };
  const valid = (id, file) => isEvenings({ ...blank(), current: id, files: { [id]: file } });
  expect(valid(storyId(1), file)).toBe(true);
  expect(valid(storyId(1), { ...file, proven: true })).toBe(false);
  expect(valid(storyId(1, 'LIB'), file)).toBe(false);
  expect(valid(storyId(1, 'LIB'), { ...file, proven: true })).toBe(true);
  expect(valid(storyId(1, 'LIB'), { ...file, turn: 5, ending: null, proven: true })).toBe(false);
});
it('changes seats for the visitor from the Palace and for the mother at the kitchen window', () => {
  expect(harbour(9, true, 0, 'Shakir').seats[1].row).toBe(256);
  expect(harbour(9, true, 0, 'Salwa').seats[1].row).toBe(220);
  expect(harbour(22, true, 0, 'Hani').seats[1].row).toBe(243);
  expect(harbour(22, true, 0, 'Lubaba').seats[1].row).toBe(255);
});

it('keeps only exact prefixes of the clerk’s six actions and rejects them in other stories', () => {
  const valid = (id, slate, turn = 6, extra = {}) =>
    isEvenings({
      ...blank(),
      current: id,
      files: { [id]: { ...fresh(), page: 8, turn, slate, ...extra } },
    });
  const id = 'EVE-PAL-09';
  for (const slate of ['', '0', '01', '012', '0123', '01234']) expect(valid(id, slate)).toBe(true);
  for (const slate of ['4', '1', '023', '012345', '0132', '021', '0x', '01233'])
    expect(valid(id, slate)).toBe(false);
  expect(valid(id, '01234', 4)).toBe(false);
  expect(valid(id, '01234', 6, { proven: true })).toBe(false);
  for (const key of [
    'EVE-MTN-01',
    'EVE-LIB-01',
    'EVE-CST-22',
    'EVE-CMP-03',
    'EVE-FRM-12',
    'EVE-OAS-22',
  ])
    expect(valid(key, '01234')).toBe(false);
});
