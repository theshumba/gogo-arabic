// Shared invariants for authored scripts. Imported by tests only.
import { expect } from 'vitest';
import {
  arabicWords,
  mechanicalFaults,
  placementFaults,
  harakatOf,
} from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';
import { saveLog, loadLog, isEvenings } from './log.js';
import { serials } from './tales/serials.js';
const count = (rows) => rows.flatMap((row) => row.ar.trim().split(/\s+/u)).length;
export function checkReadings(id, nights, additional = []) {
  const errors = [];
  function check({ ar, en }) {
    if (!ar?.trim() || !en?.trim() || !arabicWords(ar).length || mechanicalFaults(ar).length)
      errors.push({ ar, en });
    for (const word of arabicWords(ar))
      if (harakatOf(word).status !== 'ok' || placementFaults(word).length) errors.push(word);
  }
  expect(serials[id]).toBe(nights);
  expect(nights).toHaveLength(24);
  expect(nights.filter((b) => b.recap).map((b) => count(b.recap))).toEqual([70, 70, 70, 70]);
  expect(new Set(nights.map((b) => b.title)).size).toBe(24);
  expect(new Set(nights.map((b) => b.questions[8].ar)).size).toBe(24);
  expect(new Set(nights.flatMap((b) => b.keepsakes.map((k) => k.after))).size).toBe(48);
  for (const b of nights) {
    expect(b.id).toBe(id + ':' + b.number);
    expect(b.pages).toHaveLength(3);
    expect(count(b.pages)).toBeGreaterThanOrEqual(90);
    b.pages.forEach(check);
    expect(b.questions).toHaveLength(9);
    b.questions.forEach((q) => {
      check(q);
      q.choices.forEach(check);
      q.evidence?.forEach((ref) => check(ref.line));
      expect(q.hint).toBeTruthy();
      expect(q.choices.filter((c) => c.ar === q.answer)).toHaveLength(1);
      expect(new Set(q.choices.map((c) => canonical(c.ar, false))).size).toBe(q.choices.length);
      expect(b.pages[q.page]).toBeTruthy();
    });
    expect(b.keepsakes).toHaveLength(2);
    b.keepsakes.forEach((k) => {
      check(k);
      check({ ar: k.after, en: k.meaning });
    });
    if (b.number % 6 === 0) expect(b.recap).toHaveLength(5);
    b.recap?.forEach((row) => {
      check(row);
      expect(row.evidence.length).toBeGreaterThan(0);
      row.evidence.forEach((e) => check(e.line));
    });
  }
  additional.forEach(check);
  expect(errors).toEqual([]);
}
export function notebook(initial) {
  let state = initial,
    raw = JSON.stringify(state);
  const storage = {
    getItem: () => raw,
    setItem: (_, v) => {
      raw = v;
    },
  };
  function keep(next) {
    expect(next.rev).toBe(state.rev + 1);
    expect(saveLog(next, state, storage)).toBe(true);
    state = loadLog(storage);
    expect(isEvenings(state)).toBe(true);
    expect(state).toEqual(next);
    return state;
  }
  return keep;
}
