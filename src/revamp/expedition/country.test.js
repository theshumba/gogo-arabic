import { expect, it } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { sites, worlds, chart } from './routes.js';
import { country, bearings, pathTo, pinAt, same, col } from './country.js';
import { fieldNotes } from './fieldNotes.js';
import { stories } from './stories.js';
import { harbour } from './shipping.js';
import { instrument } from './fieldProgress.js';
const delta = { shamal: [0, -1], janub: [0, 1], sharq: [1, 0], gharb: [-1, 0] };
it('keeps all approaches, footbridges, landing cells and cache instructions walkable', () => {
  const layouts = new Set(),
    vehicles = new Set();
  for (const site of sites) {
    const b = country(site);
    layouts.add([...b.blocks].join(','));
    vehicles.add(b.vehicle[0]);
    for (const stop of b.pins) {
      const path = pathTo(b, b.inn, stop);
      if (!path) throw Error(site.id + ' has no path to ' + stop.name);
      let from = b.inn;
      for (const p of path) {
        if (!b.clear(p.x, p.y) || Math.abs(from.x - p.x) + Math.abs(from.y - p.y) !== 1)
          throw Error('Invalid path ' + site.id);
        if (b.water.has(col(p.x, p.y)) && p.y !== b.bridge)
          throw Error('Walked in water ' + site.id);
        from = p;
      }
      if (!same(from, stop) || pinAt(b, from) !== stop) throw Error('Overlapping stops ' + site.id);
    }
    const p = { ...b.record };
    for (const [dir, count] of bearings(b)) {
      if (!WORDS[dir] || !WORDS['num_' + count]) throw Error('Invalid bearing ' + site.id);
      for (let n = 0; n < count; n++) {
        p.x += delta[dir][0];
        p.y += delta[dir][1];
        if (!b.clear(p.x, p.y)) throw Error('Cannot follow the hidden marker ' + site.id);
      }
    }
    if (pinAt(b, p) || pinAt(b, p, true) !== b.cache)
      throw Error('Box location incorrect ' + site.id);
  }
  expect(vehicles.size).toBe(6);
  expect(layouts.size).toBe(1280);
}, 30000);

it('uses the project lexicon and never collides within a set of alternatives', () => {
  const cards = sites.flatMap(chart);
  expect(new Set(cards.map((p) => p.question)).size).toBe(160);
  expect(new Set(cards.flatMap((p) => p.options)).size).toBe(270);
  expect(Object.keys(fieldNotes).length).toBe(64);
  expect(stories.length).toBe(12);
  const readings = new Set(),
    checks = [
      ...Object.values(fieldNotes).map((row) => row.labels),
      ...stories.flatMap((c) => c.branches.flatMap((b) => [b.pick, b.handOver])),
      ...cards.map((p) => p.options),
    ];
  for (const site of sites) {
    if (!fieldNotes[worlds[site.world].type]) throw Error(site.id);
    const s = { site: site.id, turn: 2 };
    const meter = instrument(s);
    readings.add(meter.kind);
    if (meter.words.some((w) => !WORDS[w]?.ar)) throw Error('Missing instrument labels');
    checks.push(harbour(s, sites[0]).stops.map((p) => p.id));
  }
  expect(readings.size).toBe(4);
  for (const labels of checks) {
    const definitions = labels.map((k) => WORDS[k]);
    for (const key of ['ar', 'tr', 'en']) {
      if (
        definitions.some((w) => !w?.[key]) ||
        new Set(definitions.map((w) => w[key])).size !== labels.length
      )
        throw Error('Indistinguishable ' + key + ' alternatives ' + labels.join(' '));
    }
  }
});
