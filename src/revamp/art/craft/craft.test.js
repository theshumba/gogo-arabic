import fs from 'node:fs';
import { afterEach, expect, it, vi } from 'vitest';
import { BUILT_PLACES } from '../../places.js';
import { firstPlaces } from '../firstLight.js';
import { craft } from './index.js';

// Exercise native brush commands without a browser. The sibling stills.mjs
// renders the real canvases and compares all original data in muted Firefox.
function sheet() {
  const context = {
    save() {},
    restore() {},
    translate() {},
    beginPath() {},
    rect() {},
    clip() {},
    fillRect(...rect) {
      if (
        !rect.every(Number.isInteger) ||
        !this.fillStyle ||
        this.globalAlpha < 0 ||
        this.globalAlpha > 1
      )
        throw Error('Invalid pixel brush ' + rect);
    },
  };
  return { getContext: () => context };
}
afterEach(() => vi.unstubAllGlobals());
const load = (id) =>
  JSON.parse(fs.readFileSync('public/revamp/places/' + id + '/place.json', 'utf8'));
it('passes through the opening scenes exactly as received', () => {
  for (const id of firstPlaces) {
    const original = load(id);
    expect(craft(original)).toBe(original);
  }
});
it('preserves every interaction and caches only the canvas layers on repeat visits', () => {
  vi.stubGlobal('document', { createElement: sheet });
  for (const id of BUILT_PLACES.filter((id) => !firstPlaces.includes(id))) {
    const original = load(id),
      snapshot = JSON.stringify(original);
    const p = craft(original),
      base = original.objects.length;
    expect(p.objects.slice(0, base), id).toEqual(original.objects);
    expect(p.objects.length, id).toBeGreaterThan(base);
    for (const key of ['solid', 'looks', 'doors', 'water', 'people', 'start'])
      expect(p[key], id).toBe(original[key]);
    const second = craft(original);
    for (const [i, o] of p.objects.entries()) {
      if (i < base) continue;
      const repeat = second.objects[i];
      if (
        ![o.x, o.y].every(Number.isInteger) ||
        !Number.isFinite(o.depth) ||
        !o.canvas ||
        o.solid ||
        repeat === o ||
        repeat.canvas !== o.canvas
      )
        throw Error(id + ' misplaced ' + o.name);
      for (const [x, y, w, h] of o.frames)
        if (x < 0 || y < 0 || w < 1 || h < 1 || x + w > o.canvas.width || y + h > o.canvas.height)
          throw Error(id + ' drawing beyond frame of ' + o.name);
    }
    expect(JSON.stringify(original), id).toBe(snapshot);
  }
});
