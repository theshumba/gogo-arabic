// A small stage for the Library's four notebooks. All drawing stays on
// the shared tile grid. The two chairs and table keep actual cast scale.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { textile, braid, letter, rolls } from '../../art/craft/details.js';
import { sitting } from './twilight.js';
const { sky, houses, parapet, light, stool, roll, sunlight, twilight } = sitting;
const { indigo, plum, olive, brick, lagoon, azure } = threads;
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
export const shades = [indigo, lagoon, brick, azure, olive, plum];
export function sill(b, x, y, w, h, t) {
  const { r, d } = b;
  r(x, y, w, h, ink);
  r(x + 2, y + 1, w - 4, h - 2, t[1]);
  for (let a = x + 4; a < x + w - 4; a += 5) {
    r(a, y + 3, 3, h - 8, t[3]);
    d(a, y + 5, ivory);
    r(a, y + h - 8, 2, 2, t[4]);
  }
  for (let j = 0; j < 2; j++) {
    const a = y + Math.round(((j + 1) * h) / 3);
    r(x + 1, a, w - 2, 2, walnut);
    r(x + 1, a, w - 2, 1, oak);
  }
  r(x - 2, y + h - 3, w + 4, 4, ink);
  r(x - 1, y + h - 3, w + 2, 2, straw);
}
export function arch(b, x, y, radius, height, t, u) {
  const { r, oval, d } = b;
  for (let [i, v] of [ink, t[3], t[4], u[2], u[0]].entries()) {
    let a = radius - 2 * i;
    oval(x, y, a, a, v);
    r(x - a, y, a * 2 + 1, height, v);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 11;
    d(
      x + Math.round((radius - 4) * Math.cos(a)),
      y - Math.round((radius - 4) * Math.sin(a)),
      ivory
    );
  }
}
export function table(b, x, y, w, h, t) {
  const { r, d } = b;
  r(x + 2, y + 4, w, h + 2, ink, 0.38);
  for (let xx of [x + 3, x + w - 8]) {
    r(xx, y + 4, 6, h + 1, ink);
    r(xx + 1, y + 5, 4, h - 1, timber);
    r(xx + 2, y + 4, 1, h - 3, oak);
  }
  r(x, y, w, 14, ink);
  r(x + 1, y + 1, w - 2, 7, oak);
  r(x + 1, y + 8, w - 2, 5, cedar);
  r(x + 2, y + 1, w - 4, 2, straw);
  r(x + 1, y + 9, w - 2, 2, walnut);
  for (let i = x + 5; i < x + w - 3; i += 7) {
    d(i, y + 10, gilt);
    r(i, y + 4, 1, 3, cedar);
  }
  if (t) braid(b, x + 9, y + 8, w - 18, t, olive);
}
export function spine(b, x, y, w, h, t) {
  const { r, d } = b;
  r(x, y - h, w, h + 1, ink);
  r(x, y - h, w - 1, h, t[1]);
  r(x + 1, y - h + 1, 2, h - 2, t[2]);
  r(x, y - h + 2, w - 1, 1, t[4]);
  r(x, y - 3, w - 1, 1, straw);
  d(x + 1, y - h + 4, ivory);
}
export function closed(b, x, y, w, t) {
  const { r } = b;
  r(x, y, w, 7, ink);
  r(x + 1, y + 1, w - 2, 5, t[2]);
  r(x + 1, y + 2, w - 5, 3, ivory);
  r(x + 2, y + 4, w - 7, 1, straw);
  r(x + w - 3, y + 2, 1, 3, t[4]);
}
export function book(b, x, y, t, leaf = 0) {
  const { r, d } = b;
  r(x - 12, y - 16, 25, 21, ink);
  r(x - 11, y - 15, 23, 18, t[2]);
  for (let xx of [x - 10, x + 1]) {
    r(xx, y - 15, 10, 16, gilt);
    r(xx, y - 15, 10, 14, ivory);
    for (let j = 0; j < 4; j++) {
      r(xx + 1, y - 13 + j * 3, 7 - (j % 2), 1, j === 0 ? t[2] : oak);
      d(xx + 6, y - 12 + j * 3, straw);
    }
  }
  r(x, y - 15, 1, 18, walnut);
  r(x + 3 + 2 * leaf, y - 17, 2, 20, t[1]);
  d(x + 3 + 2 * leaf, y - 16, t[3]);
}
export function stands(b, x, y, s, t) {
  const { r } = b;
  r(x, y - 15, s * 7 + 6, 17, ink);
  r(x + 1, y - 14, s * 7 + 4, 15, t[0]);
  for (let i = 0; i < s; i++)
    spine(b, x + 3 + 7 * i, y - 1, 6, 10 + (i % 3) * 2, shades[(i + 2) % 6]);
  r(x - 1, y, s * 7 + 8, 5, walnut);
  r(x - 1, y, s * 7 + 8, 2, oak);
}
export function lantern(b, x, y, t, s = 0) {
  b.r(x, s, 1, y - s, ink);
  light(b, x, y, t);
}
function underfoot(b, t, k, kind) {
  const { r, d, gem, rand } = b;
  const v =
    kind === 'wood' ? [ink, walnut, timber, cedar, straw] : kind === 'stone' ? t.brick : t.wall;
  r(0, 89, 352, 55, v[1]);
  if (kind === 'sand') {
    r(0, 89, 352, 55, v[3]);
    for (let i = 0; i < 165; i++) {
      const x = rand(350),
        y = 90 + rand(54);
      r(x, y, 3 + rand(6), 1, v[1], 0.28);
      d(x, y + 1, v[4]);
    }
    return;
  }
  for (let j = 0; j < 6; j++) {
    const y = 89 + j * 10;
    for (let x = -rand(15); x < 352; ) {
      const w = kind === 'wood' ? 30 + rand(35) : 20;
      r(x, y, w - 1, 9, v[2]);
      r(x, y, w - 2, 7, v[3], 0.65);
      r(x + 1, y, w - 3, 1, v[4], 0.65);
      d(x + 2, y + 2, v[1]);
      d(x + 3 + rand(11), y + 4, v[4]);
      if (kind === 'inlay' || (kind === 'stone' && j % 3 === 0)) {
        gem(x + 10, y + 4, 3, shades[k][1]);
        gem(x + 10, y + 4, 2, v[3]);
        d(x + 10, y + 4, gilt);
      }
      if (kind === 'wood') r(x + rand(8) + 6, y + rand(4) + 2, rand(14) + 4, 1, timber);
      x += w;
    }
  }
}
// Six settings. A chapter can share its space across nights while showing
// that particular night’s object, era or witness in the picture.
export function folio(id, host, stages, style = {}) {
  function composition(book, morning, row = 0) {
    const k = Math.floor((book - 1) / 4),
      [name, , , [x, y, w, h]] = stages[k];
    const [role, code] = Array.isArray(host[0]) ? host[(book - 1) % host.length] : host;
    return {
      book,
      morning,
      k,
      seats: [
        { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
        { role, x: 208, y: 119, row: code, dir: 'left' },
      ],
      landmarks: [
        {
          name,
          kind: 'setting',
          x: x / 16,
          y: y / 16,
          w: w / 16,
          h: h / 16,
          note: role + ' · Night ' + book,
        },
      ],
    };
  }
  function scene({ k, morning, book: n }) {
    const [, paint, kind] = stages[k];
    const t = morning ? sunlight : twilight,
      v = (style.mats ?? shades)[k];
    const w = workbench({ id: id + k }, 'library');
    w.layer(id, 0, 0, 352, 144, 0, (b) => {
      sky(b, k, morning, t);
      if (!style.hills) {
        houses(b, k, morning, t);
        parapet(b, t);
      }
      underfoot(b, t, k, kind);
      paint(b, t, (n - 1) % 4, morning, n);
      textile(b, 102, 94, 150, 45, v, style.trim ?? olive);
      for (let [x, u] of [
        [129, indigo],
        [194, v],
      ]) {
        roll(b, x, 114, u, 28);
        roll(b, x + 1, 108, u, 26);
      }
      stool(b, 176, 120);
      if (style.sealed) {
        letter(b, 164, 102, brick);
        rolls(b, 180, 109, v);
      } else book(b, 176, 108, v, (n - 1) % 4);
      if (!morning) b.r(0, 0, 352, 144, indigo[0], 0.065);
    });
    return w.extras[0].canvas;
  }
  return { composition, scene };
}
