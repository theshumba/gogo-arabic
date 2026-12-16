import fs from 'node:fs';
import { afterEach, expect, it, vi } from 'vitest';
import { worldOf } from '../../atlas.js';
import { BUILT_PLACES } from '../../places.js';
import { firstPlaces } from '../firstLight.js';
import { workbench } from './pixel.js';
import { district } from './districts.js';

afterEach(() => vi.unstubAllGlobals());

it('paints every later outdoor map without changing a target, cell or condition', () => {
  let rects = [];
  const context = {
    save() {},
    restore() {},
    translate() {},
    beginPath() {},
    rect() {},
    clip() {},
    fillRect(x, y, width, height) {
      if (width && height && this.globalAlpha > 0.69) rects.push([x, y, width, height]);
      if (
        ![x, y, width, height].every(Number.isInteger) ||
        !this.fillStyle ||
        this.globalAlpha < 0 ||
        this.globalAlpha > 1
      )
        throw Error(
          'Invalid paint command ' +
            [x, y, width, height, this.fillStyle, this.globalAlpha].join(',')
        );
    },
  };
  vi.stubGlobal('document', {
    createElement: () => {
      rects = [];
      return { getContext: () => context, rects };
    },
  });
  let maps = 0;
  for (const id of BUILT_PLACES) {
    if (firstPlaces.includes(id)) continue;
    const place = JSON.parse(fs.readFileSync('public/revamp/places/' + id + '/place.json', 'utf8'));
    if (!place.outdoor) continue;
    maps++;
    const before = JSON.stringify(place);
    const w = workbench(place, worldOf(id).id);
    district(w);
    expect(w.extras.length, id).toBeGreaterThan(0);
    expect(JSON.stringify(place), id).toBe(before);
    for (const o of w.extras) {
      if (!o.canvas || o.solid || ![o.x, o.y].every(Number.isInteger) || !Number.isFinite(o.depth))
        throw Error(id + ' invalid placement of ' + o.name);
      // No opaque addition may cover a face or trunk on first arrival.
      // Include residents whose story condition starts later as well.
      for (const a of [...place.people, place.start]) {
        if (o.depth < a.y * 16 + 16) continue;
        const x = a.x * 16 + 4 - o.x,
          y = a.y * 16 - 6 - o.y;
        if (
          o.canvas.rects.some(
            ([xx, yy, wi, he]) => xx < x + 8 && xx + wi > x && yy < y + 17 && yy + he > y
          )
        )
          throw Error(id + ' ' + o.name + ' covers ' + (a.name || 'arrival'));
      }
      if (o.when)
        expect(
          place.objects.some((obj) => obj.when === o.when),
          id + ' ' + o.name
        ).toBe(true);
    }
  }
  expect(maps).toBeGreaterThanOrEqual(45);
});
