import { it, expect, vi } from 'vitest';
import { webcrypto } from 'node:crypto';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { snapshot, encode, decode, restore } from '../keepsake/archive.js';
import { done, empty, key, isEpisodes, choices, ids } from './archive.js';
import { read, write } from './walk.js';
import { books } from './stories/index.js';
import { recall } from './lamp.js';
import { answer, bookmark, resume, mail, message, nextDesk, openDesk } from './lamp.js';

const home = { facts: { boundManuscript: true } },
  road = { facts: { delivered: true } };
const finish = (id, answer = 0) => ({
  route: Array.from(choices[id], (_, i) => (i === mail.get(id).n ? String(answer) : '0')).join(''),
  stage: 0,
});
const full = () => ({ ...empty(), records: Object.fromEntries(ids.map((id) => [id, finish(id)])) });
function bag() {
  const slots = new Map();
  return {
    get length() {
      return slots.size;
    },
    key: (n) => [...slots.keys()][n],
    getItem: (k) => slots.get(k) ?? null,
    setItem: (k, v) => slots.set(k, v),
    removeItem: (k) => slots.delete(k),
  };
}
it('remembers the exact spoken decision in every finished district story', () => {
  expect([...mail.keys()]).toEqual(ids);
  expect(ids.length).toBe(56);
  const motifs = new Set();
  const echoes = new Set();
  for (const id of ids) {
    const letter = mail.get(id);
    const length = Number(choices[id][letter.n]);
    expect(length, id).toBeGreaterThan(1);
    expect(letter.echoes, id).toHaveLength(length);
    expect(letter.options, id).toHaveLength(2);
    expect(letter.options[0].badge, id).not.toEqual(letter.options[1].badge);
    for (let j = 0; j < length; j++) {
      const s = { ...empty(), records: { [id]: finish(id, j) } };
      expect(isEpisodes(s), id).toBe(true);
      expect(message(s, id).heard).toEqual(letter.echoes[j]);
      echoes.add(letter.echoes[j][0]);
      for (const pick of [0, 1]) {
        const next = answer(s, home, id, pick);
        expect(isEpisodes(next)).toBe(true);
        expect(next.records).toBe(s.records);
        expect(message(next, id).response).toEqual(letter.options[pick]);
        expect(answer(next, home, id, 1 - pick)).toBe(next);
        expect(nextDesk(next)).toBeNull();
        motifs.add(letter.options[pick].badge);
      }
    }
  }
  expect(echoes.size).toBe(154);
  expect(motifs.size).toBe(33);
});
it('follows the earlier speaker when a decision changes the conversation before the letter', () => {
  let routes = 0;
  for (const [id, note] of mail) {
    const branches = books[id].turns[note.n].variations ?? [];
    expect(Object.keys(note.variants)).toHaveLength(branches.length);
    for (const branch of branches) {
      const key = branch.from + ':' + branch.which;
      const rows = note.variants[key];
      expect(rows, id).toHaveLength(note.echoes.length);
      for (const [i, pair] of rows.entries()) {
        const bits = finish(id, i).route.split('');
        bits[branch.from] = branch.which;
        const s = { ...empty(), records: { [id]: { stage: 0, route: bits.join('') } } };
        expect(isEpisodes(s), id).toBe(true);
        expect(message(s, id).heard).toEqual(pair);
        const past = recall(s, books[id]);
        expect(past.speaker).toBe(branch.speaker);
        expect(past.text).toEqual(branch.text);
        expect(past.answers[past.chosen]).toEqual(branch.answers.filter((a) => a.ok)[i]);
        routes++;
      }
    }
  }
  expect(routes).toBe(15);
});
it('seals unfinished stories, keeps old pages unchanged and never saves arbitrary letters', () => {
  const s = empty(),
    id = ids[0];
  expect(message(s, id)).toBeNull();
  expect(answer(s, home, id, 0)).toBe(s);
  expect(isEpisodes({ ...s, lamp: { [id]: 0 } })).toBe(false);
  s.records[id] = finish(id);
  expect(answer(s, road, id, 0)).toBe(s);
  for (const bad of ['1', -1, 2, NaN, 0.5, {}, []]) {
    expect(answer(s, home, id, bad)).toBe(s);
    expect(isEpisodes({ ...s, lamp: { [id]: bad } })).toBe(false);
  }
  for (const bad of [
    null,
    undefined,
    [],
    true,
    { name: 'body' },
    { constructor: 1 },
    JSON.parse('{"__proto__":0}'),
  ])
    expect(isEpisodes({ ...s, lamp: bad })).toBe(false);
  expect(isEpisodes({ ...s, lamp: { [id]: 1 }, memo: 'unsent' })).toBe(false);
  const storage = bag();
  expect(write(s, storage)).toBe(true);
  expect(read(home, 'home', storage)).toEqual({ s, locked: false });
  expect(openDesk(s, { world: 0 }).rows[0]).toEqual([2, -1, -1, -1, -1, -1, -1]);
});
it('wraps after the last drawer, preserving each patch across a keepsake round trip', async () => {
  let s = full();
  const old = JSON.stringify(s);
  for (let k = 0; k < ids.length; k++) {
    const i = (k + 54) % 56,
      id = ids[i],
      previous = ids[(i + 55) % 56];
    expect(done(s, id)).toBe(true);
    const turn = nextDesk(s, previous);
    expect(turn).toEqual({ world: Math.floor(i / 7), index: i % 7 });
    const before = openDesk(s, turn);
    expect(before.showing.id).toBe(id);
    expect(before.filled).toBe(k);
    expect(before.waiting).toBe(56 - k);
    expect(before.complete).toBe(false);
    s = answer(s, home, id, k % 2);
    expect(openDesk(s, turn).rows[turn.world][turn.index]).toBe(k % 2);
  }
  expect(old).toBe(JSON.stringify({ ...s, lamp: undefined }));
  expect(openDesk(s, {}).complete).toBe(true);
  expect(nextDesk(s)).toBeNull();
  const storage = bag(),
    destination = bag();
  const o = freshOpeningLearning();
  o.facts.boundManuscript = true;
  expect(write(s, storage)).toBe(true);
  expect(storage.getItem(key).length).toBeLessThan(4096);
  vi.stubGlobal('crypto', webcrypto);
  try {
    const saved = await decode(await encode(snapshot(o, storage)));
    restore(saved, snapshot(freshOpeningLearning(), destination), () => {}, destination);
    expect(read(home, 'home', destination)).toEqual({ s, locked: false });
  } finally {
    vi.unstubAllGlobals();
  }
});
it('resumes a specific drawer or letter without exposing a closed page', () => {
  const s = full();
  expect(resume(s, home, 'home')).toEqual({});
  for (let i = 0; i < 56; i++) {
    const at = { world: Math.floor(i / 7), index: i % 7 };
    const entry = bookmark(at);
    expect(resume(s, home, entry)).toEqual(at);
    expect(resume(s, road, entry)).toBeNull();
    expect(resume(empty(), home, entry)).toEqual({ world: at.world });
  }
  for (const entry of ['home-1-9', 'home-8', 'home-0-3-9', 'home-a', 'STO-OAS-1', null, undefined])
    expect(resume(s, home, entry)).toBeNull();
});
