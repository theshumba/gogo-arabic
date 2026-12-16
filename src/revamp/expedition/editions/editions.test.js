import { it, expect } from 'vitest';
import { sites, initial, worlds } from '../routes.js';
import { WORDS } from '../../../data/opening/learning.js';
import { country, same, pinAt } from '../country.js';
import { lanes } from '../rounds/lane.js';
import { traces, postMove } from './trails.js';
import { edition, pinned, prints } from './book.js';
import { context } from '../inside/visit.js';
const steps = { sharq: [1, 0], shamal: [0, -1], janub: [0, 1], gharb: [-1, 0] };
it('walks both printed directions in all sites and uses fully marked labels', () => {
  const nouns = new Set();
  for (const site of sites) {
    const board = lanes(country(site));
    const routes = traces(board);
    if (same(routes[0].at, routes[1].at)) throw Error(site.id);
    for (const route of routes) {
      let { x, y } = route.from;
      for (const { id, n } of route.steps) {
        const [dx, dy] = steps[id];
        if (!WORDS[id] || !WORDS['num_' + n]) throw Error(site.id);
        for (let i = 0; i < n; i++) {
          x += dx;
          y += dy;
          if (!board.clear(x, y)) throw Error(site.id + ' crosses scenery');
        }
      }
      if (!same({ x, y }, route.at) || pinAt(board, route.at, true))
        throw Error(site.id + ' hides behind a stop');
      const labels = route.choices.map(({ ids }) => ids.map((id) => WORDS[id].ar));
      if (labels.flat().some((w) => !/[\u064b-\u0652]/u.test(w)))
        throw Error(site.id + ' missing marks');
      if (new Set(labels.map((row) => row.join(' '))).size !== 3)
        throw Error(site.id + ' duplicate');
      nouns.add(labels[0][0]);
    }
  }
  expect(nouns.size).toBeGreaterThan(12);
}, 20000);
it('collects the twelve designs, rejects guesses away from the trail, and switches the active bonus', () => {
  let st = initial();
  const send = (act, value, stage) => postMove(st, { site: st.site, act, value, stage });
  const reach = (p) => {
    st = { ...st, field: { location: { site: st.site, x: p.x, y: p.y } } };
  };
  const awarded = new Set();
  for (const print of prints) {
    const site = worlds[print.c * 25].sites[0],
      b = lanes(country(site));
    st = { ...st, site: site.id };
    expect(send('wear', site.id)).toBe(st);
    for (const [i, t] of traces(b).entries()) {
      const correct = t.choices.findIndex((o) => o.k === 0);
      expect(send('trace', correct, i)).toBe(st);
      reach(t.at);
      expect(send('trace', (correct + 1) % 3, i)).toBe(st);
      st = send('trace', correct, i);
      expect(edition(st)).toBe(i + 1);
      expect(send('trace', correct, i)).toBe(st);
    }
    reach(b.inn);
    st = send('press', print.c % 2);
    expect(edition(st)).toBe(3 + (print.c % 2));
    expect(send('press', 0)).toBe(st);
    expect(pinned(st).c).toBe(print.c);
    awarded.add(pinned(st).bonus);
    const q = context(st);
    if (print.bonus === 'dial') expect(q.angles[q.order[0]]).toBe(q.target[q.order[0]]);
    else expect(q.bonuses[print.bonus]).toBe(2);
  }
  expect(awarded.size).toBe(4);
  expect(st.samples).toBe(12);
  st = send('wear', worlds[0].sites[0].id);
  expect(pinned(st).c).toBe(0);
  st = send('wear', null);
  expect(pinned(st)).toBe(null);
});
