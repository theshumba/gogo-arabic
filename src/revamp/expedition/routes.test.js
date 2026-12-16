import { expect, it } from 'vitest';
import {
  worlds,
  sites,
  surveyed,
  chart,
  move,
  initial,
  csv,
  totalMarks,
  siteFor,
  transit,
} from './routes.js';
import { WORDS } from '../../data/opening/learning.js';
it('maps all commissioned climate variants with no duplicate keys or names', () => {
  expect(new Set(worlds.map((w) => w.name)).size).toBe(300);
  expect(new Set(worlds.map((w) => w.cluster)).size).toBe(12);
  expect(new Set(sites.map((s) => s.id)).size).toBe(1280);
  expect(new Set(sites.map((s) => s.name)).size).toBe(1280);
  const byType = new Map();
  for (const s of sites) {
    const t = worlds[s.world].type;
    byType.set(t, 1 + (byType.get(t) || 0));
    expect(s.low).toBeLessThan(s.high);
    for (const p of chart(s)) {
      if (!p.options.every((o) => WORDS[o]?.ar && WORDS[o]?.tr)) throw Error(p.title);
    }
  }
  expect(new Set(byType.values())).toEqual(new Set([20]));
  for (const key of ['worlds', 'biomes']) {
    const lines = csv(key).split('\r\n');
    expect(lines.length).toBe(key === 'worlds' ? 301 : 1281);
    expect(lines.some((line) => line.includes('undefined'))).toBe(false);
  }
});
it('protects closed vaults, avoids repeat rewards, earns a ship and visits every site', () => {
  let st = initial();
  const survey = (s, p) => move(s, { type: 'survey', index: p.i, answer: p.right, collect: true });
  const first = chart(siteFor(st.site));
  expect(survey(st, first[4])).toBe(st);
  expect(move(st, { type: 'survey', index: 1, answer: 'wrong' })).toBe(st);
  expect(transit(st, sites.at(-1), 7).why).toBeTruthy();
  for (const s of sites) {
    st = move(st, { type: 'travel', site: s.id, mode: 0 });
    for (const pin of chart(s)) {
      st = move(st, { type: 'rest' });
      st = survey(st, pin);
      if (survey(st, pin) !== st) throw Error('Repeated survey');
    }
    if (surveyed(st, s) !== 31) throw Error('Blocked route');
  }
  expect(totalMarks(st)).toBe(6400);
  expect(move(st, { type: 'build' }).ship).toBe(true);
}, 30000);
