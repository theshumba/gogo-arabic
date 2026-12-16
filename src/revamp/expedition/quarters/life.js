// Alternate working fronts, chosen independently from the regional roof.
// Their footprints are the existing wings and forecourts. A restored plot
// adds a working lamp and a row of physical seals over the quarter's door.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { rolls, letter, thread, fronds, braid } from '../../art/craft/details.js';
import { post, flysheet, flags } from '../../art/craft/canvaswork.js';
import { cupola } from '../../art/craft/stone.js';
import { colours } from '../ports/buildings.js';
import { countMarks } from '../routes.js';

const wood = [p.ink, p.walnut, p.cedar, p.oak, p.straw];
export const fronts = ['Arcade', 'Fern room', 'Cloth gallery', 'Watch balcony', 'Letter booth'];
const glazes = [threads.lagoon, threads.plum, threads.brick, threads.olive, threads.indigo];
function structure(b, c, style, n) {
  const { r, d, l, gem, oval } = b;
  const [t, u] = colours(c),
    f = glazes[n];
  if (style === 0) {
    // The first five addresses leave the characteristic workshop exposed.
    if (n === 0) return;
    for (let x of [4, 30]) post(b, x, 28, 29, wood);
    flysheet(b, 0, 19, 35, 11, 19, f, u, n % 3);
    if (n % 2) {
      r(7, 47, 20, 7, p.walnut);
      r(8, 48, 18, 2, p.oak);
      for (let k = 0; k < 3; k++) thread(b, 8 + k * 6, 40, k % 2 ? f : t);
    } else {
      for (let x of [11, 23]) {
        r(x - 4, 46, 9, 9, p.walnut);
        r(x - 5, 45, 11, 2, p.oak);
        fronds(b, x, 45, threads.pine);
      }
    }
  } else if (style === 1) {
    // Plant room with a bent glass roof. Two heights of growing bench.
    r(3, 24, 30, 32, t[0]);
    r(4, 25, 26, 29, t[1]);
    for (let k = 0; k < 4; k++) {
      const x = 4 + 7 * k;
      r(x, 25, 6, 26, t[2]);
      r(x, 26, 1, 21, t[4]);
      l(x + 2, 32, x + 5, 29, p.mist);
    }
    cupola(b, 18, 25, 15, t, threads.lagoon);
    for (let x of [9, 21]) fronds(b, x, 45, threads.olive);
    for (let x of [15, 27]) fronds(b, x, 50, threads.pine);
    braid(b, 2, 48, 32, f, u);
  } else if (style === 2) {
    // Bolts of fabric hang from a high rail above the folding counter.
    for (const x of [4, 31]) post(b, x, 9, 47, wood);
    r(1, 10, 34, 4, p.ink);
    r(2, 11, 32, 1, p.gilt);
    for (let i = 0; i < 3; i++) {
      const a = [t, f, u][i],
        x = 7 + i * 8,
        h = 18 + ((n + i) % 3) * 3;
      r(x, 12, 7, h, a[1]);
      r(x, 12, 4, h - 2, a[3]);
      r(x + 1, 12, 1, h - 2, a[4]);
      for (let j = 0; j < 2; j++) gem(x + 3, 17 + 8 * j, 2, a[1]);
      for (let j = 1; j < 7; j += 2) r(x + j, 12 + h, 1, 2, p.straw);
    }
    r(5, 46, 26, 9, p.walnut);
    r(6, 46, 24, 2, p.gilt);
    rolls(b, 9, 45, f);
    thread(b, 22, 39, u);
  } else if (style === 3) {
    r(7, 16, 24, 40, t[0]);
    r(8, 18, 20, 36, t[2]);
    for (let i = 0; i < 3; i++) {
      const x = 10 + 6 * i;
      r(x, 19, 5, 16, t[1]);
      r(x + 1, 20, 3, 13, p.oak);
      r(x + 1, 21, 2, 9, p.gilt);
    }
    for (let k = 0; k < 16; k++) {
      r(18 - k, 3 + k, 2 * k + 1, 1, f[0]);
      r(19 - k, 3 + k, k, 1, f[3]);
      r(18, 3 + k, k, 1, f[2]);
      d(19 - k, 4 + k, p.straw);
    }
    r(1, 18, 34, 2, f[0]);
    r(2, 18, 32, 1, p.straw);
    r(4, 34, 29, 3, wood[1]);
    r(6, 35, 26, 1, p.straw);
    for (let x = 7; x <= 28; x += 5) r(x, 37, 2, 9, wood[1]);
    braid(b, 4, 45, 30, u, f);
  } else {
    // Clock and sorting slots are set back under the awning.
    r(3, 17, 30, 39, t[0]);
    r(4, 19, 26, 34, wood[2]);
    oval(18, 18, 13, 13, p.ink);
    oval(18, 18, 11, 11, f[2]);
    oval(18, 18, 9, 9, p.ivory);
    l(18, 18, 18, 11, p.walnut);
    l(18, 18, 23, 21, p.walnut);
    gem(18, 18, 1, p.red);
    for (let k of [6, 18]) {
      r(k, 30, 12, 13, p.walnut);
      r(k + 1, 31, 10, 6, t[1]);
      r(k + 1, 39, 10, 3, t[2]);
      letter(b, k + 2, 31, t);
    }
    r(4, 43, 28, 3, p.straw);
    braid(b, 3, 48, 30, f, u);
  }
}
export function finishStreet(scene, seals = 0) {
  const { background, board } = scene;
  const { world, home, pins } = board,
    { c, id } = world;
  const w = workbench({ id: world.name }, 'oasis');
  const [t, u] = colours(c);
  const style = Math.floor((id % 25) / 5),
    n = id % 5;
  // Alternate side of the wing. Preserve the lighthouse and left hand
  // millwheels. The mural and its door remain clear at every address.
  const east = c === 4 || c === 6 || n % 2;
  const offset = east ? 73 : 2;
  const ax = (home.x - 3) * 16,
    ay = home.y * 16;
  w.layer('Working frontage', ax + offset, ay - 57, 36, 57, ay, (b) => structure(b, c, style, n));
  if (seals) {
    const shown = countMarks(seals);
    w.layer('Ceramic seals', ax + 40, ay - 59, 32, 5, ay - 52, (b) => {
      b.r(0, 1, 32, 3, p.ink);
      for (let j = 0; j < shown; j++) b.gem(3 + 4 * j, 2, 1, j % 2 ? p.mist : p.gilt);
    });
    for (const pin of pins.slice(0, 4)) {
      const a = pin.x * 16 - 32,
        v = pin.y * 16;
      w.layer('Service light', a, v - 28, 18, 28, v, (b) => {
        const { r, gem, oval } = b;
        oval(8, 22, 6, 2, p.shade, 0.32);
        post(b, 7, 9, 14, wood);
        r(2, 3, 11, 13, t[0]);
        r(3, 4, 9, 11, t[2]);
        r(4, 6, 7, 7, p.straw);
        r(5, 6, 4, 6, p.ivory);
        gem(7, 2, 2, p.gilt);
      });
      if (shown >= 2)
        w.layer('Civic colours', pin.x * 16 - 20, v - 43, 56, 17, v, (b) =>
          flags(b, 1, 1, 52, 2, u, t)
        );
    }
  }
  const g = background.getContext('2d');
  for (const layer of w.extras) g.drawImage(layer.canvas, layer.x, layer.y);
  return scene;
}
