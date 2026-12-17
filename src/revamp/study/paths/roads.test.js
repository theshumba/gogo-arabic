import { describe, it, expect } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { WORLDS } from '../../atlas.js';
import {
  visits,
  places,
  pictureOrder,
  addressOrder,
  sourceOrder,
  testimonyOrder,
  compose,
  checkLine,
  initial,
  pick,
  prefer,
  nextJob,
  openVisit,
  canTravel,
  parcelReceipt,
  sanitise,
} from './roads.js';
import { post } from './mail.js';
import {
  current,
  finished,
  earned,
  fresh,
  isBalcony,
  keep,
  key,
  readBalcony,
  note,
  send,
  row,
} from './archive.js';
import { canonical } from '../text.js';
import { voiceFor } from '../../shell/sound.js';
const all = { facts: { boundManuscript: true } };
const start = { facts: {} };
function stamps(s) {
  for (let i = 0; i < 4; i++) s = note(s, 'next');
  return s;
}
function ink(ar) {
  if (typeof ar !== 'string' || ar.includes('/') || /[a-z]/i.test(ar)) return false;
  return ar.split(/\s+/).every((w) => /[\u064b-\u0652]/u.test(w));
}
describe('Two paths', () => {
  it('offers a real parcel, two separate voices and a new claim at each stop', () => {
    expect(visits).toHaveLength(56);
    for (const k of ['title', 'word', 'name'])
      expect(new Set(visits.map((v) => v[k])).size).toBe(56);
    const distinct = new Set();
    for (const v of visits) {
      for (const k of [
        'order',
        'returnLine',
        'first',
        'second',
        'report',
        'extra',
        'mistake',
        'question',
      ]) {
        const [ar, en] = v[k];
        expect(ink(ar), ar).toBe(true);
        expect(en.length).toBeGreaterThan(3);
        if (!['order', 'returnLine'].includes(k)) {
          expect(distinct.has(canonical(ar, false)), v.title).toBe(false);
          distinct.add(canonical(ar, false));
        }
      }
      expect(v.voices[0]).not.toBe(v.voices[1]);
      expect(places[v.destination]).toBeDefined();
      expect(v.tag.en && v.tag.tr).toBeTruthy();
      expect(v.say[v.proof]).toBeDefined();
      expect(v.fragments.length).toBeGreaterThanOrEqual(3);
      expect(new Set(v.versions.map((a) => a[0])).size).toBe(3);
    }
    expect(post.flat(2)).toHaveLength(32);
    for (const r of post.flat(2)) expect(ink(r[1])).toBe(true);
  });
  it('keeps audio on the registered form, and offers quiet lessons even when the take is absent', () => {
    const heard = [];
    for (const id of [...visits.map((v) => v.word), ...Object.values(places).map((p) => p[2])]) {
      const w = WORDS[id],
        clip = voiceFor(id, w.ar);
      expect(w.tr).toBeTruthy();
      if (clip?.text === w.ar) {
        expect(clip.file).toMatch(/^assets\/voices\/v4\//);
        heard.push(id);
      }
    }
    expect(heard.length).toBeGreaterThan(0);
  });
  it('moves the pictures after study, spreads all right answers and offers an accessible word tray', () => {
    const positions = [new Set(), new Set(), new Set(), new Set()];
    for (const v of visits)
      for (let j = 0; j < 4; j++) {
        const a = pictureOrder(v, 0, j),
          b = pictureOrder(v, 1, j),
          c = addressOrder(v, j);
        expect(b.indexOf(v.word)).not.toBe(a.indexOf(v.word));
        expect(new Set(b).size).toBe(3);
        expect(new Set(c).size).toBe(3);
        positions[0].add(b.indexOf(v.word));
        positions[1].add(c.indexOf(v.destination));
        positions[2].add(testimonyOrder(v, j).indexOf(0));
        positions[3].add(sourceOrder(v, j).indexOf(v.proof));
        for (let lane of [0, 1]) {
          const { model, parts, tray, join } = compose(v, lane, j);
          expect([...parts].sort()).toEqual([...tray].sort());
          expect(tray.join(join), v.title).not.toBe(parts.join(join));
          expect(checkLine(parts.join(join), model)).toBe(lane ? 'exact' : 'letters');
        }
      }
    expect(positions.map((p) => p.size)).toEqual([3, 3, 3, 4]);
    expect(
      ['', 'كِتَابٌ', 'كتاب', 'كِتَابُ', 'كَلْبٌ'].map((a) => checkLine(a, 'كِتَابٌ'))
    ).toEqual(['empty', 'exact', 'letters', 'marks', 'retry']);
  });
  it('teaches the very first word without a test but never lets the traveller leave the bedroom early', () => {
    expect(initial({ read: 0 }, 'bedroom', start)).toEqual(fresh());
    expect(initial({ read: 2 }, 'bedroom', start)).toEqual(fresh(1));
    expect(visits.filter((v) => openVisit(v, start, 'bedroom')).map((v) => v.n)).toEqual([0]);
    expect(visits.filter((v) => canTravel(v, start, 'bedroom'))).toEqual([]);
    expect(pick(fresh(), 14, start, 'bedroom')).toEqual(fresh());
    expect(sanitise({ ...fresh(1, 40), inside: true }, 'bedroom', start)).toEqual(fresh(1));
    const o = { facts: {} };
    for (const [i, w] of WORLDS.entries()) {
      expect(prefer(fresh(), i, o, 'bedroom')).toBe(i * 7);
      for (const [k, d] of w.districts.entries()) {
        const v = visits[i * 7 + k];
        expect(openVisit(v, o, 'bedroom'), v.name).toBe(true);
        expect(canTravel(v, o, 'other')).toBe(false);
        o.facts[d.fact] = true;
        expect(canTravel(v, o, 'other')).toBe(true);
        expect(canTravel(v, { ...o, trial: { status: 'active' } }, 'other')).toBe(false);
      }
      expect(openVisit(visits[i * 7 + 6], o, 'bedroom')).toBe(true);
      if (i < 7) expect(prefer(fresh(), i + 1, o, 'bedroom')).toBeUndefined();
      o.facts[w.master.fact] = true;
    }
    expect(initial({ read: 1 }, 'islets', all)).toEqual(fresh(0, 45));
    expect(openVisit(visits[2], { facts: { springVisit: true } }, 'bedroom')).toBe(true);
  });
  it('lets both paths reach all sixteen endings on a single save. Unfinished towns cannot send post.', () => {
    let s = fresh();
    expect(send(s, 0)).toBe(s);
    for (let lane = 0; lane < 2; lane++) {
      s = { ...s, lane };
      for (const v of visits) {
        s = pick(s, v.n, all, 'bedroom', true);
        expect(current(s)).toBe(String(v.n + lane * 56));
        expect(s.inside).toBe(true);
        expect(row(s)).toEqual([0, 0, 0]);
        expect(send(s, 0)).toBe(s);
        s = stamps(s);
        expect(note(s, 'next')).toBe(s);
        expect(earned(s, lane, v.n)).toBe(true);
        expect(finished(s, lane, v.w).length).toBe(v.i + 1);
        expect(nextJob(s, v.n, all, 'bedroom')).toBe(v.n < 55 ? v.n + 1 : null);
        if (v.i === 6) {
          const left = send(s, 0),
            right = send(s, 1);
          expect(parcelReceipt(left, lane, v.w).ar).not.toBe(parcelReceipt(right, lane, v.w).ar);
          expect(send(left, 1)).toBe(left);
          s = v.w % 2 ? left : right;
        }
        expect(isBalcony(s), v.name).toBe(true);
      }
    }
    expect(Object.keys(s.mail)).toHaveLength(16);
    expect(Object.keys(s.rows)).toHaveLength(112);
    expect(JSON.stringify(s).length).toBeLessThan(4096);
  });
  it('keeps two bookmarks and help on the first visit, shields unreadable saves and rejects private material', () => {
    let s = note(fresh(), 'next');
    s = note(s, 'miss');
    s = note(s, 'next');
    s = note(s, 'help');
    expect(row(s)).toEqual([2, 2, 1]);
    s = pick({ ...s, lane: 1 }, 10, all, 'bedroom', true);
    expect(s.at).toEqual([0, 10]);
    expect(row({ ...s, lane: 0 })).toEqual([2, 2, 1]);
    const store = new Map(),
      db = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
    expect(keep(s, db)).toBe(true);
    expect(readBalcony(fresh(), db).book).toEqual(s);
    expect(keep({ ...s, name: 'private' }, db)).toBe(false);
    expect(
      keep(s, {
        setItem: () => {
          throw Error('full');
        },
      })
    ).toBe(false);
    store.set(key, '?');
    expect(readBalcony(fresh(), db).protected).toBe(true);
    expect(store.get(key)).toBe('?');
  });
});
it('provides an exact meaning and reading hint for every form on the beginner road', async () => {
  const { parcelWords } = await import('../slips/parcelWords.js');
  const { gloss } = await import('../slips/words.js');
  const words = new Set();
  for (const v of visits)
    for (const pair of [v.order, v.returnLine, places[v.destination]]) {
      for (const word of pair[0].split(/\s+/)) {
        const k = canonical(word);
        words.add(k);
        expect(gloss(word)?.tr, k).toBeTruthy();
        expect(gloss(word)?.en, k).toBeTruthy();
        expect(parcelWords.get(k)?.tr, k).toBeTruthy();
      }
    }
  expect(words).toEqual(new Set(parcelWords.keys()));
  expect(gloss('عَلَى').en).not.toBe(gloss('عَلَا').en);
  expect(gloss('الحمل')).toBeNull();
  expect(gloss('الْحَمَلُ').en).toBe('the lamb');
});
