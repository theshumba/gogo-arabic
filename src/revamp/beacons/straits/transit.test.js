import { describe, it, expect } from 'vitest';
import { athletes } from '../athletes.js';
import { course, districts, distance } from './coast.js';
import { launch, join, register, fileResult, rollover } from './council.js';
import { startRun, advanceRun, command, orders } from './contest.js';
import { letters, label, signed } from './letters.js';
import { crossing } from './crossings.js';
import { arrange, nearest, callOff, tripOrder } from './transit.js';
import { readCoast, valid } from './logbook.js';
import { seal, mandate } from './mandates.js';
import { prep, stride, sweep, touch } from './footwork.js';

const fresh = () => join(register(), 0, false);
const guide = (g) => advanceRun(g, { guide: true });
const clone = (s) => JSON.parse(JSON.stringify(s));
function complete(x) {
  let g = x;
  for (let i = 0; !g.finished && i < 180; i++) g = guide(g);
  return g;
}
function deliver(s, district, choice) {
  const play = launch({ ...s, selected: district }, 'aid');
  const g = arrange(play.active, nearest(play.active), choice);
  return fileResult({ ...play, active: complete(g) });
}

describe('Transit and district letters', () => {
  it('locates both ends of a real detour clear of posts and berths in all 18 districts', () => {
    const titles = new Set();
    for (const { id } of districts) {
      const b = course(id),
        line = crossing(id),
        story = letters[id];
      expect(athletes[story.host]).toBeDefined();
      expect(
        line.pads.every(
          (p) => b.open.has(p) && [...b.marks, ...b.home.flat()].every((n) => distance(n, p) >= 2)
        )
      ).toBe(true);
      expect(line.walkSteps).toBeGreaterThan(line.length);
      expect(story.choices[0].post).not.toBe(story.choices[1].post);
      expect(label(story.choices[0]).ar).not.toBe(label(story.choices[1]).ar);
      titles.add(story.title);
    }
    expect(titles.size).toBe(18);
  });
  it('steers the appointed courier from either terminal and restores even on the boarding beat', () => {
    for (const start of [0, 1])
      for (const id of [0, 9, 16]) {
        const play = launch({ ...fresh(), selected: id, size: 1 }, 'aid');
        let g = arrange(play.active, start, 1);
        const line = crossing(id);
        expect(tripOrder(g, g.crew[0]).target).toBe(line.pads[start]);
        expect(callOff(g).trip).toBeNull();
        for (let i = 0; i < 60 && g.rideSlot !== 0; i++) g = advanceRun(g);
        expect(g.rideSlot).toBe(0);
        expect(g.crew[0].pos).toBe(line.pads[1 - start]);
        const saved = JSON.stringify({ ...play, active: g });
        const got = readCoast(0, 3, { getItem: () => saved });
        expect(got.failed).toBe(false);
        const last = complete(got.state.active);
        expect(last.delivered).toBe(1);
        expect(last).toEqual(complete(g));
      }
  });
  it('finishes each delivery choice on every course with one, three and five workers', () => {
    for (const id of districts.map((d) => d.id))
      for (const size of [1, 3, 5])
        for (const choice of [0, 1]) {
          const after = deliver({ ...fresh(), size }, id, choice);
          expect(after.record[0].winner).toBe(0);
          expect(after.local[id]).toBe(choice);
          expect(valid(after)).toBe(true);
          expect(after.message).toContain(letters[id].choices[choice].after);
          expect(choice ? after.travel : after.areas[id].peace).toBe(choice ? 1 : 2);
          const again = launch({ ...after, selected: id }, 'aid').active;
          expect(arrange(again, 1, 1 - choice)).toBe(again);
        }
  });
  it('gives the three linked dispatches a persistent route benefit', () => {
    let s = fresh();
    for (const id of [0, 6, 12]) s = deliver(s, id, 0);
    expect(signed(s.local, 0)).toBe(true);
    expect(signed(s.local, 1)).toBe(false);
    const next = launch({ ...s, selected: 9 }, 'aid');
    expect(next.active.crew[0].rig).toBeGreaterThanOrEqual(3);
    expect(rollover({ ...s, week: 12 }).local).toEqual(s.local);
  });
  it('does not grant a second parcel, use a shortcut mid-delivery or double-count final signatures', () => {
    const s = launch(fresh(), 'aid');
    const pending = arrange(s.active, 0, 1);
    expect(command(pending, 'cut')).toBe(pending);
    expect(arrange(pending, 1, 0)).toBe(pending);
    const done = fileResult({ ...s, active: complete(pending) });
    expect(fileResult(done)).toBe(done);
    const cut = command(s.active, 'cut');
    expect(arrange(cut, 1, 1)).toBe(cut);
  });
});

describe('Clubs, steering and seasons', () => {
  it('distinguishes building stride, a crosswind turn and thermal lift', () => {
    const g = startRun({
      district: 0,
      mode: 'relay',
      size: 3,
      picks: [0],
      seed: 1,
      club: 0,
      rival: 1,
      week: 0,
      season: 0,
    });
    const a = g.crew[0];
    for (let i = 0; i < 3; i++) stride(g, a, 0, 52, 53, false);
    expect(sweep(g, a, 1)).toBe(true);
    expect(sweep(g, a, 2)).toBe(false);
    g.district = 6;
    g.wind = 2;
    prep(g, a);
    stride(g, a, 2, 53, 52, false);
    stride(g, a, 2, 53, 52, false);
    expect(sweep(g, a, 3)).toBe(true);
    expect(sweep(g, a, 0)).toBe(false);
    g.district = 12;
    prep(g, a);
    stride(g, a, 3, 110, [...course(12).fast][0], false);
    expect(a.meter).toBe(3);
    expect(sweep(g, a, 1)).toBe(false);
  });
  it('counts all three distinct marks to finish a lap and can assign a post or a circuit', () => {
    const first = launch({ ...fresh(), contest: true }, 'relay').active;
    const g = command(first, 'duty', 3);
    expect(orders(g).target).toBe(course(g.district).marks[2]);
    const a = g.crew[0];
    expect(touch(g, a, 0)).toBe(0);
    expect(touch(g, a, 0)).toBe(0);
    expect(touch(g, a, 1)).toBe(0);
    expect(touch(g, a, 2)).toBe(9);
    expect(a.lap).toBe(4);
    expect(a.laps).toBe(1);
    expect(complete(command(first, 'duty', 4)).crew[0].laps).toBeGreaterThan(0);
    expect(first.crew[0].lap).toBe(0);
  });
  it('earns all four seasonal seals with peaceful runs and allows only one grant per season', () => {
    let s = fresh();
    for (const line of [
      [0, 1, 2],
      [6, 7, 8],
      [12, 0, 6],
      [13, 14, 15],
    ]) {
      expect(mandate(s).won).toBe(false);
      for (const district of line) {
        const play = launch({ ...s, selected: district }, 'aid');
        s = fileResult({ ...play, active: complete(play.active) });
      }
      expect(mandate(s).won).toBe(true);
      const grant = seal(s, 1);
      expect(grant.travel).toBe(s.travel + 2);
      expect(seal(grant, 0)).toBe(grant);
      s = rollover({ ...grant, week: 12 });
    }
    expect(s.seals).toBe(15);
    expect(s.travel).toBe(10);
    expect(valid(s)).toBe(true);
  });
  it('allows the equivalent competition objective without counting unrelated flags', () => {
    const s = clone(fresh());
    for (const id of [0, 1, 4]) s.areas[id].owner = s.club;
    s.contest = true;
    expect(mandate(s).won).toBe(false);
    s.areas[2].owner = s.club;
    expect(mandate(s).won).toBe(true);
  });
});
