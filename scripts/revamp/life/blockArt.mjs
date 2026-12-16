// Draw saved sites and cast at native scale for local visual studies.
// Uses only the PNG decoder in the existing Playwright dependency. No browser.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { scene, place } from './estateProof.mjs';
import { landscape } from '../../../src/revamp/life/landscape.js';
import { spaces, sites } from '../../../src/revamp/life/catalog.js';
const { PNG } = createRequire(import.meta.url)(
  '../../../node_modules/playwright-core/lib/utilsBundle.js'
);
const png = (name) =>
  PNG.sync.read(readFileSync(new URL('../../../public/' + name, import.meta.url)));
export const art = Object.fromEntries(
  [...new Set(Object.values(sites).map((row) => row[0]))].map((id) => [
    id,
    png('revamp/places/' + id + '/objects.png'),
  ])
);
art.people = png('assets/opening/people.png');
export function surface(w, h) {
  const g = scene(w, h);
  const colour = [];
  g.drawImage = (src, sx, sy, width, height, x, y, tw, th) => {
    if (tw !== width || th !== height) throw Error('Keep artwork at native scale');
    const old = g.fillStyle;
    for (let i = 0; i < height; i++)
      for (let j = 0; j < width; j++) {
        const at = ((sy + i) * src.width + sx + j) * 4,
          code = src.data.readUInt32BE(at);
        if (!(code & 255)) continue;
        g.fillStyle = colour[code] ||= '#' + code.toString(16).padStart(8, '0');
        g.fillRect(x + j, y + i, 1, 1);
      }
    g.fillStyle = old;
  };
  return g;
}
export function prior(farm, area) {
  const [cols, rows, w, h] = spaces[area];
  const g = surface(cols * w, rows * h),
    things = [];
  const plot = landscape(g, farm, area, art, false);
  for (let i = 0; i < rows * cols; i++) {
    const x = (i % cols) * w,
      y = Math.floor(i / cols) * h,
      cell = farm[area][i];
    g.save();
    g.translate(x, y);
    plot(cell, i, w, h);
    g.restore();
    if (cell) {
      const [, , , sw, sh] = sites[cell.item];
      things.push(place(cell.item, 'previous', x + (w - sw) / 2, y + h - 16 - sh, sw, sh));
    }
  }
  return { g, things };
}
