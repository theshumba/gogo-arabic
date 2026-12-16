import { expect, it } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { initial, sites, move, worlds } from './routes.js';
import { job, projects, solved, suggest, adjust } from './habitats.js';
import { fieldMove } from './fieldProgress.js';

const tend = (st, act, value, trail) =>
  fieldMove(st, { site: st.site, pin: 'haven', act, value }, trail);
const hint = (j) =>
  j.kind === 'sort' ? { left: suggest(j), right: j.labels.indexOf(suggest(j)) } : suggest(j);
it('offers reachable, repeatable puzzle rules across every site and all four seasons', () => {
  for (const p of projects)
    for (const id of [p.tag, ...(p.items || [])]) {
      expect(WORDS[id]?.ar).toBeTruthy();
      expect(WORDS[id]?.tr).toBeTruthy();
    }
  let n = 0;
  for (const site of sites) {
    for (let turn = 0; turn < 24; turn += 6) {
      const op = job({ turn, site: site.id });
      if (solved(op)) throw Error('Already solved ' + site.id);
      let steps = 0;
      while (!solved(op) && steps++ < 30) op.tiles = adjust(op, suggest(op));
      if (!solved(op)) throw Error('No solution ' + site.id);
      n++;
    }
  }
  expect(n).toBe(5120);
});
it('saves the unfinished work, restores habitat, and gives one next-day parcel per season', () => {
  for (let c = 0; c < projects.length; c++) {
    const site = worlds[c * 25].sites[0];
    let st = move(initial(), { type: 'travel', site: site.id, mode: 0 });
    for (let season = 0; season < 4; season++) {
      st = { ...st, turn: 6 * season, health: { [site.world]: 1 } };
      expect(tend(st, 'restore')).toBe(st);
      expect(tend(st, 'collectCare')).toBe(st);
      st = tend(st, 'adjust', hint(job(st)));
      expect(job(JSON.parse(JSON.stringify(st))).tiles).toEqual(job(st).tiles);
      st = tend(st, 'adjust', 'reset');
      expect(job(st).tiles).toEqual(job(st).start);
      while (!solved(job(st))) st = tend(st, 'adjust', hint(job(st)));
      st = tend(st, 'restore', null, { graze: true });
      expect(st.health[site.world]).toBe(3);
      expect(tend(st, 'collectCare')).toBe(st);
      expect(tend(st, 'restore')).toBe(st);
      st = tend(move(st, { type: 'rest' }), 'collectCare');
      expect(st.samples).toBe(season + 1);
      expect(tend(st, 'collectCare')).toBe(st);
    }
    expect(job(st).mask).toBe(15);
  }
});
