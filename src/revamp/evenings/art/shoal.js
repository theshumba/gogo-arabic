// Deliberately shared things along a single coast. Set the tide and the
// position of the headland separately in each telling.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid } from '../../art/craft/details.js';
import { post, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
import { folio } from './folio.js';
import { sea, dawn, evening, cliff, beam, wind } from './harbour.js';
const { ink, shade, walnut, timber, straw, gilt, ivory } = p;
const { brick, indigo, plum, azure, pine, lagoon } = threads;
export const colours = [brick, azure, plum, pine, indigo, lagoon];

export function voyage(id, person, stages, sealed = false) {
  return folio(
    id,
    person,
    stages.map(([name, draw, floor, rect], k) => [
      name,
      (b, _, j, day, n) => {
        const t = day ? dawn : evening;
        sea(b, k, t, day);
        if (floor === 'wood') beam(b, 0, 93, 352, colours[k]);
        else if (floor === 'sand') beach(b, t, j);
        else {
          b.r(0, 91, 352, 8, t.sand[1]);
          for (let x = -6; x < 352; x += 23) {
            b.r(x, 91, 22, 7, t.sand[2]);
            b.r(x + 1, 91, 19, 2, t.sand[4]);
            b.d(x + 17, 95, t.sand[1]);
          }
        }
        draw(b, t, j, day, n);
      },
      floor,
      rect,
    ]),
    { hills: true, mats: colours, trim: ochre, sealed }
  );
}
function beach({ r, rand }, t, j) {
  for (let x = 0; x < 352; x++) {
    const u = Math.round(Math.sin(x * 0.08 + j) * 3 + Math.cos(x * 0.19) * 2),
      h = 90 + u;
    r(x, h, 1, 104 - h, t.sand[3]);
    r(x, h - 3, 1, 3, t.sea[3]);
    r(x, h - 2, 1, 1 + rand(2), t.sea[4]);
    r(x, h + 1, 1, 2, t.sand[2]);
    if (!rand(4)) r(x, h + 4 + rand(5), 3, 1, rand(2) ? t.sand[4] : t.sand[1], 0.55);
  }
}
export function coast(b, t, x, y, w, h, day) {
  const { r, d, rand } = b;
  cliff(b, x, y, w, h, t);
  for (let i = 8; i < w - 13; i += 13 + rand(12)) {
    const z = x + i,
      base = y + Math.round(h * Math.pow(Math.abs((2 * i) / w - 1), 2)) + 3;
    const tall = 7 + rand(14),
      wide = 11 + rand(9),
      top = base - tall;
    r(z, top, wide, tall, ink);
    r(z + 1, top + 1, wide - 2, tall - 3, t.sand[2]);
    r(z + 1, top + 1, wide - 2, 2, t.sand[4]);
    r(z + wide - 6, top, 5, tall, t.sand[1]);
    if (rand(2)) {
      r(z + 3, top - 6, 4, 7, walnut);
      r(z + 3, top - 5, 2, 5, t.sand[3]);
    }
    for (let a = z + 2; a < z + wide - 7; a += 5) {
      r(a, top + 4, 3, 4, day ? lagoon[1] : gilt);
      d(a + 1, top + 4, ivory);
    }
    for (let j = 0; j < 3; j++)
      r(z + rand(wide), y + h + 4 + rand(9), 2 + rand(6), 1, t.sand[4], 0.6);
  }
}
export function pier(b, x, y, w, v) {
  for (let i = 2; i < w - 5; i += 18) {
    post(b, x + i, y - 5, 99 - y, v);
    b.r(x + i - 2, y - 6, 8, 2, ink);
    b.r(x + i - 2, y - 7, 8, 1, gilt);
  }
  beam(b, x - 3, y, w + 6, v);
  braid(b, x, y + 4, w, v, ochre);
}
export function pole(b, x, y, h, v) {
  post(b, x, y - h, h, v);
  wind(b, x + 3, y - h, 31, v);
  for (let i = 1; i <= 3; i++) b.r(x - 2, y - 21 + 4 * i, 8, 2, ivory);
}
export function lines(b, x, y, w, drop, j, v) {
  for (let a = 0; a < w; a++) {
    const h = y + Math.round(Math.sin((Math.PI * a) / w) * drop),
      s = Math.floor(a / 15);
    b.d(x + a, h, ink);
    b.d(x + a, h + 1, gilt);
    if (a % 15 === 4 && a + 9 < w) {
      const u = (s + j) % 2 ? v : linen;
      for (let z = 0; z < 10; z++)
        b.r(x + a + z, h + 2, 1, 4 + Math.min(z, 9 - z), u[z % 5 === 0 ? 2 : 3]);
      b.d(x + a + 4, h + 5, u[1]);
    }
  }
}
export function skiff(b, x, y, w, v, loaded = 0) {
  const { r, d, oval } = b;
  oval(x + Math.floor(0.5 * w), y, Math.floor(0.49 * w), 3, shade, 0.6);
  for (let i = 0; i < loaded; i++) sitting.basket(b, x + 15 + i * 16, y - 10, colours[i]);
  for (let i = 0; i < w; i++) {
    const u = Math.abs((2 * i) / w - 1),
      y0 = y - 10 - Math.round(Math.pow(u, 3) * 9);
    const ht = y - y0 - Math.floor(Math.pow(u, 6) * 17);
    r(x + i, y0, 1, ht, ink);
    r(x + i, y0 + 1, 1, Math.max(1, ht - 2), walnut);
    r(x + i, y0 + 2, 1, Math.min(6, ht - 1), v[1]);
    d(x + i, y0 + 2, straw);
    if (u < 0.91) {
      r(x + i, y0 + 5, 1, 2, v[3]);
      if (!(i % 4)) d(x + i, y0 + 4, ivory);
    }
    if (!(i % 6)) r(x + i, y + 2 + (i % 4), 4, 1, ivory, 0.48);
  }
}
export function lightHouse(b, x, y, h, t, v, lit = true) {
  const { r, oval, d, l } = b,
    top = y - h;
  oval(x + 2, y, 21, 4, shade, 0.4);
  for (let i = 0; i < h; i++) {
    const w = 11 + Math.floor((6 * i) / h);
    const u = i > h * 0.4 && i < h * 0.65 ? v : t.sand;
    r(x - w, top + i, w * 2, 1, ink);
    r(x - w + 1, top + i, w * 2 - 2, 1, u[1]);
    r(x - w + 1, top + i, w + 2, 1, u[3]);
    r(x - w + 2, top + i, 3, 1, u[4]);
    if (i % 6 === 0) r(x - w + 1, top + i, w * 2 - 3, 1, u[0], 0.3);
    if (i % 7 === 0) d(x + w - 6, top + i, u[2]);
  }
  for (let z = top + 5; z < y - 8; z += 15) {
    r(x - 3, z, 4, 7, ink);
    r(x - 2, z + 1, 2, 5, gilt);
  }
  beam(b, x - 17, top - 2, 34, v);
  r(x - 10, top - 15, 20, 13, ink);
  r(x - 8, top - 14, 16, 11, lit ? gilt : v[1]);
  r(x - 6, top - 13, 6, 9, lit ? ivory : v[3]);
  for (let z = -7; z <= 9; z += 5) l(x + z, top - 14, x + z, top - 3, timber);
  for (let i = 0; i <= 11; i++) {
    r(x - i - 2, top - 26 + i, 5 + 2 * i, 1, ink);
    r(x - i - 1, top - 26 + i, 2 * i + 2, 1, v[2]);
    r(x - i, top - 26 + i, i + 1, 1, v[3]);
  }
  if (lit) sitting.glow(b, x, top - 9, 25);
}
