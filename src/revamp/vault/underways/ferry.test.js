import { it, expect } from 'vitest';
import { waterway, course } from './channels.js';
import { sailPlan, lockOrder } from './ferry.js';
import { begin, retrace, guide, step } from './journey.js';
import { configFor, office } from '../operation.js';
import { ledger } from '../dockets.js';
import { archive, start, issue } from './register.js';

it('rows all ten channels at both tides, lifting each lock with the required shifts', () => {
  for (let i = 0; i < 10; i++) {
    for (let v = 0; v < 3; v++) {
      const config = { ...configFor(), machine: i, course: v, size: [10, 20, 40][v], variant: v };
      let r = begin(config),
        boarded = false;
      for (let n = 0; n < 1000 && !r.done; n++) {
        let action;
        if (r.ferry) {
          const f = r.ferry,
            c = waterway(config, r.phase);
          expect(c.cells.length).toBe(72);
          if (f.load !== null && !boarded) {
            expect(retrace(config, r.support, r.record)).toEqual(r);
            boarded = true;
          }
          if (f.done) {
            expect(f.shifts).toEqual(lockOrder(r));
            expect(f.landed.slice().sort()).toEqual([0, 1]);
            expect(f.pos).toBe(c.end);
          }
          action = sailPlan(r).action;
        } else if (r.between && !r.milestones[r.phase].rescue) {
          const c = waterway(config, r.phase);
          expect(course(c, c.launch, c.end, false)).toBeNull();
          action = 'sail';
        } else action = guide(r).action;
        r = step(r, action);
        if (action === 'next') expect(r.teams.every((t) => t.work === 100)).toBe(true);
      }
      expect(r.done).toBe('Restored');
      expect(r.milestones.filter((m) => m.rescue)).toHaveLength(2);
      expect(boarded).toBe(true);
    }
  }
}, 20000);
it('keeps a paid crossing closed even after going back to dry land', () => {
  const o = { ...office(), headworks: ledger() };
  let s = start({ ...o, underways: archive(o) }, configFor());
  const run = () => s.underways.active;
  const act = (a) => {
    s = issue(s, a);
  };
  for (let n = 0; n < 400 && !run().between; n++) act(guide(run()).action);
  act('sail');
  for (let n = 0; n < 180 && !run().ferry.done; n++) act(sailPlan(run()).action);
  act('leave');
  expect(run().milestones[0].rescue).toBeGreaterThan(0);
  const before = s;
  act('sail');
  expect(s).toBe(before);
  expect(s.bolts).toBe(0);
});
