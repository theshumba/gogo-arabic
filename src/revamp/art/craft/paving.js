import { paint as p, threads } from './pixel.js';
import { medallion } from './surfaces.js';

// A paving area is only the open apron of an existing district surface.
// Avoid the solid edge, crop beds, doors, and tidal squares.
const squares = {
  'library-court': [[161, 179, 382, 138]],
  'script-court': [[129, 163, 382, 58]],
  'observatory-court': [[161, 194, 318, 44]],
  'archive-gate': [[146, 210, 348, 90]],
  'makers-court': [[131, 195, 378, 120]],
  'exchange-plaza': [[131, 195, 378, 120]],
  'evening-square': [[98, 193, 444, 151]],
  'council-court': [[131, 195, 378, 120]],
  'healer-court': [[70, 150, 182, 64]],
  'hearth-lane': [[66, 194, 507, 89]],
  'workshop-court': [[99, 195, 442, 120]],
  'weavers-court': [[84, 163, 446, 153]],
  'harbour-quay': [[52, 277, 201, 120]],
  'palace-gate': [
    [35, 134, 249, 248],
    [355, 134, 249, 248],
  ],
  'chancery-court': [
    [50, 165, 230, 187],
    [358, 165, 230, 187],
  ],
  'gallery-court': [
    [50, 149, 230, 228],
    [358, 149, 230, 228],
  ],
  'consultation-court': [
    [50, 132, 230, 235],
    [358, 132, 230, 235],
  ],
};
function border(w, [x, y, width, height], tone) {
  const { layer, accent: u } = w;
  // Thin strips avoid caching the large, transparent middle of each plaza.
  for (const sign of [0, 1]) {
    layer('Paving border', x, y + sign * (height - 7), width, 7, -65100, (b) => {
      const { r, gem } = b;
      r(0, 1, width, 5, tone[1], 0.65);
      r(0, sign ? 5 : 1, width, 1, p.gilt);
      for (let i = 3; i < width - 2; i += 16) {
        gem(i, 3, 2, tone[3]);
        gem(i, 3, 1, p.gilt);
      }
    });
    layer('Corner stones', x + sign * (width - 7), y, 7, height, -65099, (b) => {
      const { r, gem } = b;
      r(1, 0, 5, height, tone[1], 0.68);
      r(sign ? 5 : 1, 0, 1, height, p.gilt);
      for (let i = 3; i < height - 2; i += 16) gem(3, i, 1, tone[4]);
      for (let i of [3, height - 4]) {
        gem(3, i, 3, u[1]);
        gem(3, i, 2, p.gilt);
      }
    });
  }
}
function around(w, o) {
  const { layer, primary: t, accent: u } = w;
  const [, , width, height] = o.frame;
  const x = o.x + width / 2,
    y = o.y + height - 12;
  layer(
    'Fountain apron',
    x - 45,
    y - 32,
    90,
    57,
    -61000,
    ({ oval, d, r }) => {
      for (const [i, col] of [t[0], p.straw, t[2], p.gilt, u[1]].entries())
        oval(45, 27, 43 - i * 2, 23 - i, col, i === 0 ? 0.35 : 0.85);
      for (let j = 0; j < 32; j++) {
        const a = (Math.PI * j) / 16;
        const dx = 45 + Math.round(Math.cos(a) * 39),
          dy = 27 + Math.round(Math.sin(a) * 20);
        r(dx - 1, dy, 3, 1, t[4]);
        d(dx, dy, p.ivory);
      }
    },
    o
  );
}
// From one side of the map to another, the actual exits remain the only
// thresholds. Impressions in sand, tracks and tile bands use no collision.
function roadheads(w) {
  const { place, world, layer, primary: t, accent: u } = w;
  for (const lower of [false, true]) {
    const exits = place.doors.filter(
      (d) => d.y === (lower ? place.height - 1 : 0) && d.x > 0 && d.x < place.width - 1
    );
    if (exits.length < 3) continue;
    const start = Math.min(...exits.map((d) => d.x));
    const x = start * 16;
    const width = 16 * exits.length;
    const length = ['palace', 'library', 'camp', 'mountain'].includes(world) ? 74 : 52;
    const y = lower ? w.height - length : 0;
    if (
      place.water.some(
        ([i, j]) => i >= start && i < start + exits.length && j * 16 >= y && j * 16 < y + length
      )
    )
      continue;
    if (place.id === 'harbour-quay' && !lower) continue;
    layer('Foot of the road to ' + exits[0].to, x, y, width, length, -68000, (b) => {
      const { d, r, rand, gem } = b;
      const row = (i) => (lower ? length - 1 - i : i);
      const cut = ['palace', 'library', 'market', 'coast'].includes(world);
      if (cut) {
        const raised = world === 'palace';
        const lines = raised ? 4 : 2;
        for (let j = 0; j < lines; j++) {
          const dy = row(j * 10 + 14);
          const start = raised ? 2 + j : 4 + j * 5;
          r(start, dy, width - start * 2, 1, p.timber, 0.7);
          r(start, row(j * 10 + 15), width - start * 2, 1, p.straw, 0.68);
          for (let i = start; i < width - start; i += 9) {
            r(i, row(j * 10 + 8), 8, 4, p.gilt, 0.22);
            d(i + 1, row(j * 10 + 9), p.ivory, 0.42);
          }
        }
        for (const offset of [3, width - 7])
          for (let i = 0; i < length - 16; i += 9) {
            r(offset, row(i + 4), 4, 3, t[2], 0.6);
            r(offset, row(i + 4), 4, 1, t[4], 0.55);
            d(offset + 2, row(i + 7), p.gilt);
          }
        if (raised) {
          const cx = width / 2,
            cy = row(50);
          gem(cx, cy, 11, u[1]);
          gem(cx, cy, 9, p.gilt);
          gem(cx, cy, 7, t[2]);
          gem(cx, cy, 4, p.straw);
        }
      } else if (world === 'farm' || world === 'oasis') {
        for (let sign of [-1, 1]) {
          for (let i = 1; i < length; i++) {
            const n = width / 2 + sign * 12 + Math.round((i * i) / 380);
            if (rand(6)) r(n, row(i), 2, 1, p.walnut, 0.27);
            if (rand(5)) r(n - 1, row(i), 1, 1, p.gilt, 0.54);
            if (i % 3 === 0) d(n + 2, row(i), p.cedar);
          }
        }
      } else {
        const snowy = world === 'mountain';
        for (let i = 0; i < length; i++) {
          const h = Math.floor(rand(6) + 6 * (1 - i / length));
          for (let edge of [0, width - h])
            r(edge, row(i), h, 1, snowy ? p.frost : p.gilt, snowy ? 0.56 : 0.37);
        }
        for (let i = 3; i < length - 4; i += 8) {
          const n = Math.round(width * 0.6 + Math.sin(i / 24) * 6) + (i % 16 === 3 ? -3 : 3);
          r(n, row(i), 3, 2, p.walnut, 0.33);
          d(n + 2, row(i), p.straw);
          r(n + 1, row(i + 3), 2, 1, p.walnut, 0.29);
        }
      }
    });
  }
}
export function paving(w) {
  const { place, primary: t, accent: u } = w;
  roadheads(w);
  const tone = place.id === 'gallery-court' ? threads.plum : t;
  for (const area of squares[place.id] || []) border(w, area, tone);
  for (const o of place.objects) if (o.kind === 'fountain') around(w, o);
  if (place.id === 'makers-court') {
    w.layer('Inset pottery near the kiln', 278, 209, 84, 84, -64300, (b) => {
      medallion(b, 42, 42, 40, threads.brick, u);
      const { r, oval } = b;
      oval(42, 44, 13, 11, p.timber);
      oval(42, 42, 12, 11, p.oak);
      r(35, 27, 14, 10, p.cedar);
      r(31, 27, 22, 4, p.walnut);
      r(31, 28, 22, 1, p.straw);
      r(30, 38, 25, 4, u[1]);
      r(30, 39, 25, 1, p.straw);
      r(35, 52, 14, 4, p.timber);
    });
  }
}
