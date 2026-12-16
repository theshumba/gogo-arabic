import { it, expect } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import {
  defaultCharacter,
  readCharacter,
  writeCharacter,
  decode,
  saveOutfit,
  wearOutfit,
  bonuses,
  origins,
  skills,
  key,
} from '../profile.js';
import { directions, grid, palette, outfit } from '../tailor.js';
import { journey, limits } from '../journey.js';
import { start } from '../round.js';
import { makers } from './makers.js';
import { cards, knots } from './patterns.js';
import { sew, project, pattern, nextPull, labels, order, progress, suit, linked } from './loom.js';
import { readBook, threadChoice } from './book.js';
import { visit, visits } from './friends.js';

function weave(p, id, branch) {
  let book = project(p, id, branch, 6);
  expect(book.active.spool).toBe(6);
  const fabric = order(book.active);
  expect(new Set(fabric).size).toBe(3);
  for (const word of fabric) {
    expect(labels(book.active)).toContain(word);
    expect(new Set(labels(book.active).map((k) => WORDS[k].ar)).size).toBe(4);
    expect(WORDS[word].tr && WORDS[word].en).toBeTruthy();
    const wrong = labels(book.active).find((k) => k !== word);
    const miss = sew(book, { type: 'pick', word: wrong });
    expect(miss.active.labels).toBe(book.active.labels);
    expect(miss.active.assisted).toBe(true);
    expect(sew(book, { type: 'pull', row: 1, move: 1 })).toBe(book);
    book = readBook(sew(book, { type: 'pick', word }));
  }
  expect(pattern(book.active).full).toBe(false);
  expect(sew(book, { type: 'bind' })).toBe(book);
  for (let n = 0; n < 20; n++) {
    const cue = nextPull(book.active);
    if (!cue) break;
    const after = sew(book, { type: 'pull', ...cue });
    expect(sew(after, { type: 'undo' })).toEqual(book);
    expect(readBook(after)).toEqual(after);
    book = readBook(after);
  }
  expect(pattern(book.active).full).toBe(true);
  const final = sew(book, { type: 'bind' });
  expect(final.active).toBe(null);
  return { ...p, sewing: readBook(final) };
}
it('teaches each side first, unlocks a reversible weave after either route and records all 48 stories', () => {
  const silhouettes = new Set(),
    links = new Set();
  expect(new Set(makers.map((m) => m.story)).size).toBe(24);
  expect(new Set(makers.flatMap((m) => m.jobs.map((j) => j.reply))).size).toBe(48);
  expect(new Set(visits).size).toBe(24);
  for (const first of [0, 1]) {
    let p = { ...defaultCharacter(), enabled: true };
    for (const id of cards.keys()) {
      expect(cards[id].rows).toHaveLength(5);
      expect(cards[id].rows.every((line) => /^[012]{9}$/.test(line))).toBe(true);
      silhouettes.add(knots(suit(id)).join(''));
      silhouettes.add(knots(suit(id, 1)).join(''));
      p = weave(p, id, first);
      expect(project(p, id, 1 - first)).toBe(p.sewing);
      if (id % 2 === 0) p.scores[id] = 13;
      else p.work.records[id] = { visits: 1, best: 77, choice: 1, mask: 2 };
      const second = project(p, id, 1 - first);
      links.add(JSON.stringify(linked(second.active, 0)));
      p = weave(p, id, 1 - first);
      for (const reverse of [0, 1]) {
        p = decode({ ...p, fit: { ...p.fit, ...suit(id, reverse) } });
        const bonus = origins[id][(first + reverse) % 2 ? 'secondary' : 'primary'];
        expect(threadChoice(p).branch).toBe((first + reverse) % 2);
        const skill = skills[bonus],
          plain = { ...p, fit: outfit(3) };
        expect(bonuses(p)[skill]).toBe(bonuses(plain)[skill] + 1);
        expect(start(p, id).skill[skill]).toBe(bonuses(p)[skill]);
        expect(Object.values(bonuses(p)).reduce((n, k) => n + k, 0)).toBe(4);
        expect(limits(p)).not.toEqual(limits(plain));
      }
    }
    expect(progress(p.sewing)).toMatchObject({
      rank: 'Master of the loom',
      pairs: 24,
      total: 24,
      clean: 48,
    });
  }
  expect(silhouettes.size).toBe(48);
  expect(links.size).toBe(6);
});
it('the maker recognises your chosen branch in person only, once per trip', () => {
  for (const id of cards.keys()) {
    const p = weave(defaultCharacter(), id, id % 2);
    p.fit = { ...p.fit, ...suit(id) };
    const tag = visit(p, id);
    expect(WORDS[tag.word].en).toBeTruthy();
    expect(tag.list).toContain(tag.word);
    expect(visit(p, (id + 1) % 24)).toBeNull();
    const work = journey(p, p.work, { kind: 'begin', id }),
      answer = { kind: 'sign', word: tag.word };
    expect(journey(p, work, answer)).toBe(work);
    const met = journey(p, work, { kind: 'greet' });
    expect(journey(p, met, { kind: 'sign', word: 'wrong' })).toBe(met);
    expect(journey({ ...p, fit: outfit(3) }, met, answer)).toBe(met);
    const signed = journey(p, met, answer);
    expect(signed.seals).toBe(1 << id);
    expect(signed.active.drive).toBe(met.active.drive + 2);
    expect(signed.active.scrap).toBe(1);
    expect(journey(p, signed, answer)).toBe(signed);
    expect(decode({ ...p, work: signed }).work).toEqual(signed);
  }
});
it('keeps interrupted orders and all six saved looks in a single original key', () => {
  const old = {
    fit: { cover: 6, head: 5, body: 3, gesture: 11 },
    enabled: true,
    origin: 11,
    kit: [0],
    scores: { 3: 14 },
  };
  const starter = decode(old);
  expect(starter.fit).toMatchObject(old.fit);
  expect(starter.fit.signature).toBe(0);
  const memory = new Map(),
    storage = { setItem: (k, v) => memory.set(k, v), getItem: (k) => memory.get(k) };
  let p = starter;
  for (let i = 0; i < 6; i++) {
    p = weave(p, i, 1);
    p = saveOutfit(
      { ...p, fit: { ...p.fit, ...suit(i), wrap: i + 1, carry: i + 1, mantle: i + 1 } },
      i
    );
  }
  const active = project(p, 11, 0);
  p = {
    ...p,
    sewing: sew(active, { type: 'pick', word: order(active.active)[0] }),
    work: journey(p, p.work, { kind: 'begin', id: 18 }),
  };
  expect(writeCharacter(p, storage)).toBe(true);
  expect([...memory.keys()]).toEqual([key]);
  const restored = readCharacter(storage);
  expect(restored).toEqual(p);
  for (let i = 0; i < 6; i++) expect(wearOutfit(restored, i).fit.signature).toBe(i + 1);
  const corrupt = decode({
    ...p,
    sewing: {
      records: { 5: { first: 7 }, 43: { first: 1, best: [4, 4] } },
      active: { ...p.sewing.active, rows: [0, 0, 0, 0, -1] },
    },
  });
  expect(corrupt.fit.signature).toBe(0);
  expect(corrupt.outfits.every((o) => o.fit.signature === 0)).toBe(true);
  expect(corrupt.sewing.active).toBeNull();
  expect(corrupt.work).toEqual(p.work);
  expect(corrupt.scores).toEqual(p.scores);
});
it('uses native masks and keeps all face and support pixels clear in walking, resting and greeting frames', () => {
  let frames = 0;
  for (let id = 0; id < 24; id++)
    for (const dir of directions)
      for (const action of ['walk', 'idle', 'emote'])
        for (let i = 0; i < 4; i++)
          for (const seated of [false, true]) {
            const base = {
              ...outfit(id % 8),
              support: seated ? 11 : id % 11,
              height: id % 3,
              width: (id + 1) % 3,
              pack: id % 6,
              tools: [1, 2, 3, 4, 5, 6, 7],
              gesture: 14 + (id % 7),
              stance: 8 + (id % 7),
              idle: 8 + (id % 4),
            };
            const kit = {
              ...base,
              ...suit(id, id % 2),
              wrap: 1 + (id % 6),
              mantle: 1 + Math.floor(id / 4),
              carry: 1 + ((id + i) % 6),
            };
            const orig = grid(
              { ...base, gesture: 1, stance: 0, idle: 0 },
              dir,
              i,
              action === 'emote' ? 'idle' : action,
              i
            );
            const changed = grid(kit, dir, i, action, i),
              colors = palette(kit);
            for (let y = 0; y < 24; y++)
              for (let x = 0; x < 16; x++) {
                const token = orig[y][x],
                  v = changed[y][x];
                if (v !== '.' && !colors[v]) throw Error('Pixel ' + v);
                const face = y <= 14 - base.height + 2 * Number(seated) && 'Ss'.includes(token);
                if ((face || 'Dd'.includes(token)) && token !== v)
                  throw Error('Covered ' + [id, dir, i, action, x, y, token, v]);
              }
            frames++;
          }
  expect(frames).toBe(2304);
});

it('keeps every motif distinct in front and profile at walking scale with an aid', () => {
  for (const dir of ['down', 'left', 'right'])
    for (const support of [0, 6, 7, 11]) {
      const seen = new Set();
      for (const id of cards.keys())
        for (const reverse of [0, 1]) {
          const fit = { ...outfit(0), ...suit(id, reverse, 0), support };
          seen.add(
            grid(fit, dir, 1, 'walk')
              .map((row) => row.join(''))
              .join('/')
          );
        }
      expect(seen.size).toBe(48);
    }
});
it('stays playable after long sessions and refuses broken rows or movement history', () => {
  const p = defaultCharacter();
  let sewn = project(p, 5, 0);
  for (const word of order(sewn.active)) sewn = sew(sewn, { type: 'pick', word });
  const clean = sewn;
  for (let n = 0; n < 120; n++)
    sewn = sew(sewn, { type: 'pull', row: n % 5, move: n % 2 ? 1 : -1 });
  expect(sewn.active.previous.length).toBe(48);
  expect(readBook(sewn)).toEqual(sewn);
  for (let n = 0; n < 48; n++) sewn = sew(sewn, { type: 'undo' });
  expect(sew(sewn, { type: 'undo' })).toBe(sewn);
  expect(sewn.active.moves).toBe(72);
  expect(readBook({ ...sewn, active: { ...sewn.active, previous: [13] } }).active.previous).toEqual(
    []
  );
  for (const patch of [
    { id: 30 },
    { rows: [1, 2, 3, 4, 9] },
    { branch: 7 },
    { labels: -3 },
    { rows: [0, 0, 0, 0, 0] },
    { moves: Infinity },
    { spool: -1 },
  ]) {
    expect(readBook({ ...clean, active: { ...clean.active, ...patch } }).active).toBeNull();
  }
  expect(sew(sewn, { type: 'return' })).toEqual({ active: null, records: {} });
});
