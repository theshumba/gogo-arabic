import { expect, it } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { drawSheet, refreshWardrobe, wardrobeFrame } from './world.js';
import { grid, outfit, palette, directions, presets } from './tailor.js';
import {
  cols,
  stops,
  goods,
  commission,
  here,
  goal,
  route,
  start,
  advance,
  keepScore,
  score,
} from './round.js';
import {
  key,
  defaultCharacter,
  fitted,
  origins,
  slots,
  readCharacter,
  writeCharacter,
  decode,
  bonuses,
  loadout,
  fitGear,
  item,
  wearOutfit,
  saveOutfit,
  capacity,
} from './profile.js';

const memory = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) };
};
it('leaves the original player untouched until a custom outfit is saved', () => {
  const store = memory();
  store.setItem('gogo-revamp:look', 'kufi');
  const plain = readCharacter(store);
  expect(plain.fit).toEqual(outfit(1));
  expect(plain.enabled).toBe(false);
  expect(Object.values(bonuses(plain))).toEqual(Array(7).fill(0));
  const p = { ...plain, enabled: true, fit: outfit(7) };
  expect(writeCharacter(p, store)).toBe(true);
  expect(readCharacter(store)).toEqual(p);
  expect(store.getItem('gogo-revamp:look')).toBe('kufi');
  store.setItem(key, 'broken');
  expect(readCharacter(store)).toEqual(plain);
  expect(fitted({ cover: -2, body: 1000 })).toEqual(outfit(0));
  expect(decode({ ...p, origin: 'bad', kit: ['coat'] }).origin).toBe(0);
  expect(
    writeCharacter(p, {
      setItem() {
        throw Error('blocked');
      },
    })
  ).toBe(false);
});
it('preserves six independent sets while changing communities', () => {
  let p = defaultCharacter();
  for (let i = 0; i < 6; i++) p = saveOutfit({ ...p, fit: outfit(i) }, i);
  const saved = decode({ ...p, origin: 18 });
  expect(wearOutfit(saved, 4).fit).toEqual(outfit(4));
  expect(wearOutfit(saved, 3).origin).toBe(18);
  expect(wearOutfit(saved, 4).fit).not.toBe(saved.outfits[4].fit);
});
it('all 24 community histories and 70 wearable aids have active perks, costs and tuning', () => {
  expect(origins.length).toBe(24);
  expect(new Set(origins.map((o) => o.story)).size).toBe(24);
  expect(slots.length).toBe(7);
  expect(new Set(slots.flatMap((s) => s.items.map((a) => a.label))).size).toBe(70);
  const base = { ...defaultCharacter(), enabled: true };
  for (const i of origins.keys()) {
    const stats = Object.values(bonuses({ ...base, origin: i }));
    expect(stats.reduce((a, b) => a + b)).toBe(3);
    expect(stats[origins[i].primary]).toBe(2);
  }
  for (const [slot, s] of slots.entries()) {
    expect(s.items).toHaveLength(10);
    for (const aid of s.items) {
      const p = fitGear(base, slot, aid.id);
      const enhanced = fitGear(p, slot, aid.id, 2);
      const raw = item(p, slot),
        worn = item(enhanced, slot);
      expect(raw.power).toBeGreaterThan(0);
      expect(raw.heat).toBeGreaterThan(0);
      expect(raw.main).not.toBe(raw.second);
      expect(worn.power).toBe(raw.power + 1);
      expect(worn.heat).toBe(raw.heat + 1);
      expect(worn.value).toBe(raw.value + 1);
      expect(worn.support).toBe(raw.support + 1);
      expect(bonuses(enhanced)).not.toEqual(bonuses(p));
    }
  }
  const full = slots.reduce((p, _, i) => fitGear(p, i, 9, 2), base);
  expect(loadout(full).ok).toBe(false);
  expect(writeCharacter(full, memory())).toBe(false);
  expect(bonuses(full)).toEqual(bonuses(base));
  expect(decode(full).kit).toEqual(base.kit);
});
it('all portrait, walk and gesture poses stay on an exact native grid, with a plain skin field', () => {
  let count = 0;
  for (const i of presets.keys())
    for (const dir of directions)
      for (const action of ['idle', 'walk', 'emote'])
        for (let t = 0; t < 4; t++) {
          const fit = { ...outfit(i), gesture: i % 6, pack: i % 6 };
          const pixels = grid(fit, dir, t, action, t);
          const colors = palette(fit);
          if (
            pixels.length !== 24 ||
            pixels.some((row) => row.length !== 16 || row.some((k) => k !== '.' && !colors[k]))
          )
            throw Error('Unknown pixel ' + i);
          if (dir === 'down') {
            for (let y = 7; y <= 8; y++)
              for (let x = 6; x <= 9; x++)
                if (pixels[y][x] !== 'S')
                  throw Error('Skin field marked at ' + i + ' ' + x + ' ' + y);
          }
          count++;
        }
  expect(count).toBe(384);
});
it('the scene uses a new 48 frame texture just for the player and returns to cast cleanly', () => {
  const draws = [];
  const ctx = {
    clearRect() {},
    fillRect(x, y, w, h) {
      draws.push([x, y, w, h]);
    },
  };
  const canvas = { width: 256, height: 72, getContext: () => ctx };
  drawSheet(canvas, outfit(0));
  expect(
    draws.every(([x, y, w, h]) => x >= 0 && x < 256 && y >= 0 && y < 72 && w === 1 && h === 1)
  ).toBe(true);
  const frames = [];
  const texture = {
    getCanvas: () => canvas,
    add(...args) {
      frames.push(args);
    },
    refresh() {},
  };
  const scene = {
    textures: { exists: () => frames.length > 0, createCanvas: () => texture, get: () => texture },
    playerRow: 106,
    player: {
      texture: { key: 'cast' },
      setTexture(key, frame) {
        this.texture = { key, frame };
      },
    },
    time: { now: 80 },
  };
  const walker = { motion: false, bumpMs: 0 };
  const storage = memory();
  expect(wardrobeFrame(scene, walker, 1701)).toBe(1701);
  const p = defaultCharacter();
  writeCharacter({ ...p, enabled: true }, storage);
  expect(refreshWardrobe(scene, storage)).toBe(true);
  expect(frames.length).toBe(48);
  expect(scene.player.texture.key).toBe('wardrobe-walker');
  expect(wardrobeFrame(scene, { motion: true }, 1701)).toBe(5);
  expect(wardrobeFrame(scene, walker, 1700)).toBe(20);
  writeCharacter({ ...p, enabled: true, wave: 1 }, storage);
  refreshWardrobe(scene, storage);
  expect(wardrobeFrame(scene, walker, 1700)).toBe(32);
  scene.reducedMotion = true;
  expect(wardrobeFrame(scene, walker, 1700)).toBe(20);
  writeCharacter(p, storage);
  refreshWardrobe(scene, storage);
  expect(scene.player.texture.key).toBe('cast');
});
it('every delivery route is solvable without gear. Each new customer unlocks a record.', () => {
  expect(goods.every((id) => WORDS[id].ar)).toBe(true);
  let p = defaultCharacter();
  for (const i of origins.keys()) {
    const map = commission(i);
    expect(map.stations.length).toBe(stops.length);
    expect(new Set(map.order).size).toBe(3);
    let r = start(p, i);
    for (let k = 0; k < 150 && !r.done; k++) {
      const a = here(r) ? 'collect' : route(r.pos, goal(r))[0];
      const next = advance(r, a);
      expect([0, 1, cols]).toContain(Math.abs(next.pos - r.pos));
      r = next;
    }
    expect(r.done).toBe('Delivered');
    expect(advance(r, 'up')).toBe(r);
    p = keepScore(p, r);
    expect(p.scores[i]).toBe(score(r));
  }
  expect(Object.keys(p.scores)).toHaveLength(24);
  expect(capacity(p).power).toBeGreaterThan(capacity(defaultCharacter()).power);
});
it('a free translation is consumed just once. A premature collection cannot finish the route.', () => {
  const r = start({ ...defaultCharacter(), origin: 2 }, 6);
  const next = advance(r, 'hint');
  expect(next.energy).toBe(r.energy);
  expect(next.focus).toBe(r.focus - 1);
  expect(advance(next, 'hint')).toBe(next);
  expect(advance(next, 'collect').inBag).toBe(0);
  const done = advance({ ...r, energy: 1, speed: 0 }, 'up');
  expect(done.done).toBe('Try again');
});
it('every covering, pair of shoes and stitch setting changes the starting silhouette', () => {
  for (const [field, n] of [
    ['cover', 8],
    ['foot', 4],
    ['pattern', 6],
    ['detail', 4],
  ]) {
    const shapes = new Set();
    for (let v = 0; v < n; v++) {
      const fit = { ...outfit(0), [field]: v };
      shapes.add(JSON.stringify(directions.map((dir) => grid(fit, dir))));
    }
    expect(shapes.size, field).toBe(n);
  }
});
it('walking without a translation or guide adds a reading bonus', () => {
  const base = defaultCharacter();
  const pickup = (r) => {
    for (const a of route(r.pos, goal(r))) r = advance(r, a);
    return advance(r, 'collect');
  };
  const first = start(base, 0);
  const manual = pickup(first),
    guided = pickup(advance(first, 'guide'));
  expect(manual.read).toBe(1);
  expect(guided.read).toBe(0);
  expect(score(manual) - score(guided)).toBe(4);
});
