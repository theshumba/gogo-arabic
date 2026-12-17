import { it, expect } from 'vitest';
import { benchMail, lettersByCase } from './greenThread.js';
import { docket } from './docket.js';
import { fresh, isHearing, isInquiry } from './progress.js';
import { checkHarakat, checkMechanical } from '../../../scripts/revamp/check-arabic.mjs';
import { canonical } from '../study/text.js';

const cases = docket.filter(({ id }) => isHearing(id));
const entry = (choices = '01') => ({ marks: '0'.repeat(56), choices, now: 0 });
it('waits for the last sitting and includes only the post from hearings kept on this save', () => {
  const log = fresh();
  log.files['HRG-01'] = entry('11');
  log.files['HRG-47'] = entry('00');
  log.files['HRG-48'] = { marks: '0'.repeat(55), choices: '1', now: 0 };
  expect(isInquiry(log)).toBe(true);
  expect(benchMail(log)).toEqual([]);
  log.files['HRG-48'] = entry();
  const mail = benchMail(log);
  expect(mail.map((m) => m.id)).toEqual(['HRG-48', 'HRG-47', 'HRG-01']);
  expect(mail[0].options).toEqual([]);
  expect(mail[1].options.sort()).toEqual(['HRG-01', 'HRG-47', 'HRG-48']);
  expect(mail[2].en).toMatch(/pebble/);
  expect(mail[1].en).toMatch(/ladle/);
  log.files['HRG-47'] = entry('01');
  expect(benchMail(log)[1].en).toMatch(/pebbles/);
  expect(benchMail(log)[2]).toEqual(mail[2]);
});
it('gives both endings of every hearing a separate vowelled letter and a readable address', () => {
  const seen = new Set(),
    log = fresh(),
    lines = [];
  for (const { id } of cases) {
    expect(lettersByCase[id]).toHaveLength(2);
    for (const { ar, en } of lettersByCase[id]) {
      lines.push({ id, text: ar });
      expect(en.length).toBeGreaterThan(30);
      seen.add(canonical(ar, false));
      seen.add(en);
    }
    log.files[id] = entry();
  }
  expect(Object.keys(lettersByCase)).toHaveLength(cases.length);
  expect(seen.size).toBe(cases.length * 4);
  expect(checkMechanical(lines)).toEqual([]);
  expect(Object.values(checkHarakat(lines)).flat()).toEqual([]);
  const before = JSON.stringify(log);
  const mail = benchMail(log);
  expect(mail).toHaveLength(48);
  for (const letter of mail.slice(1)) {
    expect(new Set(letter.options).size).toBe(3);
    expect(letter.options).toContain(letter.id);
  }
  expect(JSON.stringify(log)).toBe(before);
});
