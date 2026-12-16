// These two beds are on the flat aprons already reserved behind the
// landmark. Both choices preserve all paths. The aprons never block feet.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { colours } from './objects.js';
import { xy } from './land.js';

function border(b, land, choice, stamp) {
  const { r, l, oval, gem, d, rand } = b;
  const [t, u] = colours(land);
  const flowers = [
    threads.brick,
    threads.mulberry,
    threads.olive,
    threads.azure,
    threads.plum,
    threads.brick,
    threads.olive,
    threads.lagoon,
    threads.azure,
    threads.olive,
    threads.indigo,
    threads.plum,
  ][land.world.c];
  const side = choice === 1 ? threads.azure : threads.olive;
  // Timber planks interleaved with the original crossing, or an outer
  // green verge. Both routes lead into the existing walkable threshold.
  for (const a of [13, 173]) {
    const x = a + 11;
    if (choice === 1) {
      r(x - 12, 34, 24, 31, p.ink);
      for (let y = 35; y <= 60; y += 5) {
        r(x - 11, y, 22, 4, p.cedar);
        r(x - 11, y, 19, 1, p.straw);
        d(x - 9, y + 2, p.ink);
        d(x + 8, y + 2, p.ink);
      }
      for (const v of [-10, 10]) r(x + v, 33, 2, 31, p.oak);
    } else {
      for (let i = 0; i < 38; i++) {
        const j = rand(2) ? 1 : -1,
          dx = x + j * (10 + rand(8)),
          y = 39 + rand(24);
        l(dx, y, dx + j * 2, y - 4, threads.pine[1]);
        l(dx + 1, y, dx + 2, y - 5, threads.olive[3]);
        if (i % 4 === 0) d(dx + 1, y - 4, p.ivory);
      }
    }
    oval(x, 40, 22, 5, p.ink, 0.36);
    r(x - 19, 21, 38, 21, p.ink);
    r(x - 18, 22, 36, 19, p.walnut);
    r(x - 18, 22, 36, 3, side[4]);
    r(x - 17, 27, 34, 10, threads.olive[1]);
    for (let k = -2; k <= 2; k++) {
      const j = x + 6 * k,
        h = 33 - rand(5);
      r(j, h - 7, 1, 36 - h + 7, threads.olive[3]);
      for (let i = 0; i < 3; i++) {
        l(j, h - 3 + i * 3, j - 3, h - 6 + i * 3, threads.olive[2]);
        l(j + 1, h - 2 + i * 3, j + 3, h - 5 + i * 3, threads.olive[3]);
      }
      if (choice === 2 || k % 2 === 0) {
        gem(j, h - 8, 4, flowers[0]);
        gem(j, h - 9, 3, flowers[2]);
        gem(j, h - 10, 2, flowers[3]);
        d(j + 1, h - 10, p.ivory);
      }
    }
    r(x - 18, 37, 36, 3, side[2]);
    r(x - 18, 37, 36, 1, side[4]);
    for (let i = 0; i < 4; i++) gem(x - 12 + i * 8, 39, 2, stamp & (1 << i) ? p.gilt : side[1]);
    for (let j of [-17, 16]) {
      r(x + j, 13, 2, 27, p.walnut);
      r(x + j, 14, 1, 24, p.straw);
      gem(x + j, 12, 3, p.ink);
      gem(x + j, 12, 2, p.ivory);
    }
    if (choice === 2)
      for (let k = 0; k < 7; k++) {
        const j = x - 17 + k * 5;
        r(j, 8, 5, 6, k % 2 ? t[2] : p.ivory);
        r(j, 8, 4, 1, t[4]);
        r(j + 1, 14, 3, 2, k % 2 ? t[1] : p.oak);
      }
    if (choice === 1) {
      for (let k = 0; k < 6; k++) {
        r(x - 19 + 7 * k, 10, 4, 9, p.ink);
        r(x - 18 + 7 * k, 10, 2, 8, u[3]);
      }
      r(x - 19, 10, 39, 2, p.walnut);
      r(x - 19, 10, 39, 1, p.straw);
    }
  }
}
export function returnPicture(scene, record) {
  if (!record.choice) return scene;
  const { land, surface } = scene;
  const [x, y] = xy(land.pins.L),
    w = workbench({ id: land.site.id + '-beds' }, 'oasis');
  w.layer('Sheltered plots', 0, 0, 208, 88, 0, (b) =>
    border(b, land, record.choice, record.stamp || 0)
  );
  surface.getContext('2d').drawImage(w.extras[0].canvas, x * 16 - 96, y * 16 - 88);
  return { ...scene, restored: true };
}
