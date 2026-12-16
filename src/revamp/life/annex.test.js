import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { roomPlans, furnish } from './addresses.js';
import { atAddress, roomDoors, helpBook } from './annex.js';
import { pairings, groupRoom } from './workgroups.js';
import { landmarks } from './streetMap.js';
import { fieldFor, landing, route } from './roomMotion.js';
import { findPiece, designFor, pieceName, ornaments } from './furnishings.js';
import { orderId } from './joinery.js';
import { recipes, seedBank, pantryPrices } from './catalog.js';
import { materialPrices } from './workshop.js';
import { newFarm, normalizeFarm, step } from './farm.js';
import { joinHousehold, decodeHousehold, updateHousehold } from '../household/ledger.js';

const outdoors = (f, type, i, body = {}) => step(f, { type, i, place: 'Village', ...body })[0];
const indoors = (f, site, type, i, body = {}, area = 'Village') =>
  step(f, { place: area, i: site, type: 'inside', op: { type, i, ...body } })[0];
const save = (f) => normalizeFarm(JSON.parse(JSON.stringify(f)));
const front = (f, i = 0) => atAddress(f, 'Village', i);

it('gives each site its own furnished room with valid tags, fixtures, walkable work spots and exits', () => {
  expect(Object.keys(roomPlans).sort()).toEqual([...landmarks].sort());
  const scripts = new Set(),
    layouts = new Set(),
    offenders = [];
  for (const [item, plan] of Object.entries(roomPlans)) {
    expect(plan.shapes).toHaveLength(24);
    layouts.add(plan.shapes.join('/'));
    expect(plan.shapes.some((s) => designFor(s)?.plan)).toBe(true);
    expect(plan.work).toHaveLength(3);
    expect(
      materialPrices[plan.reward] || seedBank[plan.reward] || pantryPrices[plan.reward],
      plan.reward
    ).toBeTruthy();
    const { pieces } = furnish(plan);
    for (const cell of Object.values(pieces)) {
      expect(findPiece(cell.item)?.s).toBeDefined();
      for (const prop of cell.decor || []) expect(ornaments).toContain(prop);
    }
    expect(new Set(plan.work.map((s) => s.word)).size).toBe(3);
    for (const job of plan.work) {
      const w = WORDS[job.word];
      expect(!!w?.ar && !!w?.tr && !!w?.en, job.word).toBe(true);
      expect(job.s).not.toBeNull();
      scripts.add(job.hint);
    }
    for (const [at] of pairings[item]) {
      expect(at % 6).toBeLessThan(5);
      expect(pieces[at]).toBeTruthy();
      expect(pieces[at + 1]).toBeTruthy();
    }
    const groups = groupRoom(plan, pieces);
    for (const c of Object.values(groups.pieces))
      expect(Math.abs(c.shift || 0)).toBeLessThanOrEqual(8);
    for (const mode of [pieces, groups.pieces]) {
      const field = fieldFor(mode);
      for (const area of ['Village', 'Town']) {
        const exits = roomDoors(area, item);
        expect(new Set(exits.map((d) => d.to)).size).toBe(3);
        expect(exits[1].to).toBe(area);
        // The neighbour approaches from the middle door and stands to the
        // side, so the work station and its label remain visible.
        for (let i = 0; i < 24; i++) {
          const spot = landing(i);
          if (!route(exits[1], { ...spot, x: spot.x + 16 }, field))
            offenders.push({ item, area, i, who: 'host' });
        }
        for (const door of exits) {
          for (let i = 0; i < 24; i++) {
            if (!route(door, landing(i), field)) offenders.push({ item, area, i });
          }
        }
      }
    }
  }
  expect(scripts.size).toBe(60);
  expect(layouts.size).toBe(20);
  expect(offenders).toEqual([]);
}, 15000);

it('finishes all 60 stops, keeping memory and sharing the reward limit across duplicate buildings', () => {
  const fresh = newFarm();
  fresh.Town = Object.fromEntries(landmarks.map((item, i) => [i, { item }]));
  let f = fresh;
  for (const i of landmarks.keys()) {
    const item = landmarks[i];
    for (let index = 0; index < 3; index++) {
      const { shift } = atAddress(f, 'Town', i);
      expect(shift.progress).toBe(index);
      expect(indoors(f, i, 'help', shift.at, { name: 'nonword' }, 'Town')).toBe(f);
      const next = indoors(f, i, 'help', shift.at, { name: shift.task.word }, 'Town');
      expect(next).not.toBe(f);
      f = save(next);
    }
    const { shift, plan } = atAddress(f, 'Town', i);
    const task = plan.work[0];
    expect(shift.complete).toBe(true);
    expect(f.roomNotes[item].times).toBe(1);
    expect(indoors(f, i, 'help', task.at, { name: task.word }, 'Town')).toBe(f);
  }
  expect(front(f).shift.complete).toBe(true);
  expect(front(outdoors(f, 'day')).shift.progress).toBe(0);
  expect(fresh.roomNotes).toEqual({});
  expect(fresh.Loft).toEqual(f.Loft);
  expect(fresh.styles).toEqual(f.styles);
  expect(JSON.stringify(f).length).toBeLessThan(180000);
});

it('keeps separate interiors in repeated houses, moves their stored work and recovers only player stock on clearing', () => {
  const original = outdoors(newFarm(), 'put', 8, { name: 'House' });
  const stored = indoors(original, 0, 'pack', 1);
  expect(stored.packed).toEqual([]);
  expect(front(stored).shift.at).toBeNull();
  expect(front(stored).shift.held).toBe(0);
  expect(indoors(stored, 0, 'discardPack', 1, { packed: 0 })).toBe(stored);
  const repacked = indoors(save(stored), 0, 'unpack', 2, { packed: 0 });
  expect(front(repacked).shift.at).toBe(2);
  const wall = indoors(repacked, 0, 'style', 2, { name: 'wallpaper', value: 8 });
  expect(front(wall).view.styles.Loft.wallpaper).toBe(8);
  expect(front(wall, 8).view.styles.Loft.wallpaper).toBe(10);
  const name = pieceName(orderId(22, 1, 4), 0, 5);
  const placed = indoors(wall, 0, 'put', 1, { name });
  const loaded = indoors(placed, 0, 'fitMaterial', 1, { name: 'Reed', amount: 2 });
  const host = indoors(loaded, 0, 'fitMaterial', 16, { name: 'Timber', amount: 1 });
  expect(front(host).view.Loft[16].locker.Timber).toBe(1);
  const moved = outdoors(save(host), 'move', 9, { from: 0 });
  expect(front(moved, 9).view.Loft[1].item).toBe(name);
  const removed = outdoors(moved, 'clear', 9);
  expect(removed.packed).toHaveLength(1);
  expect(removed.packed[0]).toMatchObject({ item: name, locker: { Reed: 2 } });
  expect(removed.materials.Timber).toBe(loaded.materials.Timber);
  const reset = indoors(moved, 9, 'restoreRoom', 9);
  expect(reset.packed).toEqual(removed.packed);
  expect(reset.materials.Timber).toBe(loaded.materials.Timber);
  expect(reset.Village[9].inside).toBeUndefined();
  expect(front(reset, 9).view.Loft).toEqual(front(original).view.Loft);
  const changed = outdoors(moved, 'rebuild', 9, { name: 'Market' });
  expect(changed.packed).toEqual(removed.packed);
  expect(front(changed, 9).view.styles.Loft.wallpaper).toBe(roomPlans.Market.style.wallpaper);
  expect(removed.Loft).toEqual(original.Loft);
  expect(removed.styles).toEqual(original.styles);
});

it('shares a real dish with a host while the private guest room keeps its own guest and table', () => {
  const f = newFarm(),
    name = recipes[0].name;
  f.dishes[name] = 2;
  f.lastMeal = { day: 1, name, place: 'Home', i: 15 };
  const served = indoors(f, 0, 'serve', 13, { name });
  expect(served.dishes[name]).toBe(1);
  expect(served.served[name]).toBe(1);
  expect(front(served).view.lastMeal).toEqual({ name, day: 1, place: 'Loft', i: 13 });
  expect(front(served).guest.table).toBe(13);
  const moved = indoors(served, 0, 'move', 15, { from: 13 });
  const loaded = save(moved);
  expect(front(loaded).guest.table).toBe(15);
  const cleared = indoors(loaded, 0, 'clearTable', 15);
  expect(front(cleared).guest.table).toBeNull();
  expect(cleared.lastMeal).toEqual(f.lastMeal);
  const ledger = joinHousehold();
  const signed = decodeHousehold(
    JSON.parse(JSON.stringify(updateHousehold(ledger, 'farm', served)))
  );
  expect(front(signed.farm).guest.table).toBe(13);
});

it('normalises bad nested fields, rejecting invalid locations, non-player rooms and nested commands', () => {
  const f = newFarm();
  expect(indoors(f, 0, 'day', 0)).toBe(f);
  expect(indoors(f, 0, 'inside', 0)).toBe(f);
  expect(indoors(f, 8, 'move', 0, { from: 2 })).toBe(f);
  expect(indoors(f, 0, 'pack', 24)).toBe(f);
  f.Village[0].inside = {
    pieces: { 0: { item: 'unknown' }, 24: { item: pieceName(0, 1, 2) } },
    locker: 'invalid',
    style: { hang: [999], floor: -3 },
    lastMeal: { name: 'nothing', i: 1, day: 999 },
  };
  f.roomNotes = {
    House: { day: 7, progress: 5, times: -4 },
    Missing: { day: 1, progress: 3, times: 1 },
  };
  const n = normalizeFarm(f);
  expect(n.roomNotes).toEqual({});
  expect(front(n).view.Loft).toEqual({});
  expect(front(n).view.styles.Loft).toEqual(roomPlans.House.style);
  expect(n.Village[0].inside).not.toHaveProperty('lastMeal');
  expect(n.packed).toEqual([]);
});

it('retains the learned tags in the work diary after rest, partial repeats and replacement', () => {
  const original = outdoors(newFarm(), 'put', 8, { name: 'House' });
  const entry = (f) => helpBook(f, 'Village', 9).find((r) => r.plan.item === 'House');
  expect(entry(original).door.i).toBe(8);
  expect(entry(original).words).toEqual([]);
  const first = indoors(original, 0, 'help', 1, { name: 'risala' });
  const second = indoors(first, 8, 'help', 0, { name: 'kitab' });
  expect(entry(second).progress).toBe(2);
  const tomorrow = outdoors(second, 'day');
  expect(entry(tomorrow).progress).toBe(0);
  const restart = save(indoors(tomorrow, 8, 'help', 1, { name: 'risala' }));
  expect(entry(restart).words).toEqual(['risala', 'kitab']);
  expect(entry(restart).progress).toBe(1);
  const noHome = outdoors(outdoors(restart, 'clear', 8), 'clear', 0);
  expect(entry(noHome).door).toBeUndefined();
  expect(entry(noHome).words).toEqual(['risala', 'kitab']);
  const across = helpBook(noHome, 'Village', 9).find((r) => r.plan.item === 'Market');
  expect(across.door.place).toBe('Town');
  expect(across.door.host.id).toBe(atAddress(noHome, 'Town', across.door.i).host.id);
});

it('unlinks a counter in the live view and relinks it only when its fittings return', () => {
  const original = newFarm(),
    room = front(original),
    counter = room.view.counters[0];
  const left = counter.at;
  expect(room.view.Loft[left].railRight).toBe(true);
  const packed = indoors(original, 0, 'pack', left);
  expect(front(packed).view.counters).not.toContainEqual(counter);
  const apart = indoors(packed, 0, 'unpack', 2, { packed: 0 });
  expect(front(apart).view.counters).not.toContainEqual(counter);
  const together = save(indoors(apart, 0, 'move', left, { from: 2 }));
  expect(front(together).view.counters).toContainEqual(counter);
  const loose = indoors(together, 0, 'arrange', 3);
  expect(front(loose).view.counters).toEqual([]);
  const rolled = save(indoors(loose, 0, 'textile', 3));
  expect(front(rolled).view.textile).toBe(false);
  expect(front(rolled).view.Loft[left]).not.toHaveProperty('railRight');
  expect(front(indoors(rolled, 0, 'arrange', 3)).view.counters).toContainEqual(counter);
  expect(front(original).view.counters).toEqual(room.view.counters);
});
