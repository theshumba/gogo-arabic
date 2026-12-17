import { roomAt, rooms } from '../tales/doors/house.js';
export { roomAt, rooms };
// A family house, seven kinds of work. The trim and number of brass
// studs identify each room independently. One door opens on the final page.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { textile, braid, thread, letter, rolls, fronds } from '../../art/craft/details.js';
import { flysheet, post, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const {
  sky,
  houses,
  roll,
  wall,
  pier,
  windowBox,
  basket,
  light,
  stool,
  pottery,
  glow,
  sunlight,
  twilight,
} = sitting;
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { lagoon, indigo, azure, plum, mulberry, brick, pine, olive } = threads;
const shades = [pine, azure, ochre, brick, olive, lagoon, plum];
const doors = [167, 263, 82, 200, 295, 40, 176];
function arch(b, x, y, w, h, c) {
  b.oval(x, y, w, w, c);
  b.r(x - w, y, 2 * w + 1, h, c);
}
function transom(b, x, k) {
  const { r, d, gem, l } = b;
  const u = shades[k];
  if (k === 1) {
    braid(b, x - 26, 19, 53, u, ochre);
    for (let i = -29; i < 30; i += 58) {
      r(x + i - 1, 22, 3, 38, indigo[1]);
      for (let j = 0; j < 6; j++) gem(x + i, 22 + j * 5, 2, j % 2 ? u[3] : gilt);
      r(x + i - 2, 54, 5, 7, u[2]);
      r(x + i - 2, 53, 5, 1, gilt);
    }
  }
  if (k === 2 || k === 3) {
    const palette = k === 2 ? ochre : brick;
    for (let i = 0; i < 3; i++) {
      const w = 25 + i * 3;
      r(x - w, 21 + i * 3, 2 * w + 1, 4, ink);
      r(x - w + 1, 22 + i * 3, 2 * w - 1, 2, palette[2]);
      r(x - w + 1, 22 + i * 3, 2 * w - 1, 1, gilt);
    }
    for (const h of [-22, 22]) {
      r(x + h - 2, 29, 5, 10, timber);
      r(x + h - 2, 29, 2, 10, straw);
    }
  }
  if (k === 4) {
    r(x - 31, 26, 63, 3, walnut);
    for (let j = -29; j <= 29; j += 3) {
      const y = 25 + Math.round(2 * Math.sin(0.35 * j));
      b.oval(x + j, y, 4, 3, pine[0]);
      b.oval(x + j, y - 1, 4, 2, olive[(j + 29) % 2 ? 2 : 3]);
      d(x + j, y - 2, olive[4]);
    }
    for (const h of [-30, 30]) {
      l(x + h, 24, x + h, 57, pine[0]);
      for (let j = 0; j < 7; j++)
        gem(x + h + (j % 2) * 3 - 1, 29 + 4 * j, 2, j % 2 ? pine[2] : olive[3]);
    }
  }
  if (k === 5 || k === 6) {
    for (let i = 0; i < 15; i++) {
      const a = x + Math.round(25 * Math.cos((i * Math.PI) / 14)),
        y = 44 - Math.round(25 * Math.sin((i * Math.PI) / 14));
      gem(a, y, 3, u[0]);
      gem(a, y, 2, i % 2 ? u[3] : u[1]);
      d(a, y, gilt);
    }
    if (k === 6)
      for (const s of [-1, 1]) {
        r(x + s * 32, 22, 1, 24, walnut);
        light(b, x + s * 32, 44, ochre);
      }
  }
}
function panels(b, x, k) {
  const { r, l, d, gem } = b,
    u = shades[k];
  if (k === 1) {
    for (const a of [x - 11, x + 11]) {
      r(a - 5, 45, 11, 33, indigo[0]);
      r(a - 4, 44, 9, 32, u[2]);
      for (let j = 49; j < 77; j += 9) {
        gem(a, j, 4, indigo[1]);
        gem(a, j, 2, j % 2 ? ochre[3] : u[4]);
      }
    }
  }
  if (k === 2) {
    for (let j = 46; j < 72; j += 6) {
      r(x - 18, j, 37, 5, timber);
      r(x - 17, j, 35, 1, straw);
      r(x - 17, j + 2, 35, 2, oak);
    }
    for (const h of [-15, 15]) r(x + h, 46, 2, 24, walnut);
    r(x + 9, 49, 6, 11, ivory);
    r(x + 10, 54, 4, 1, timber);
    r(x + 11, 50, 2, 2, brick[2]);
  }
  if (k === 3) {
    for (let a = 0; a < 4; a++) {
      const c = [ink, oak, straw, timber][a];
      l(x - 17, 48 + a, x - 2, 69 - a, c);
      l(x + 17, 48 + a, x + 2, 69 - a, c);
    }
  }
  if (k === 4) {
    r(x - 18, 41, 37, 17, pine[0]);
    for (let i = -16; i <= 16; i += 4) {
      r(x + i, 41, 2, 16, olive[3]);
      d(x + i, 44, gilt);
    }
    for (const h of [42, 54]) r(x - 17, h, 35, 1, straw);
  }
  if (k === 5) {
    for (let j = 47; j <= 67; j += 5)
      for (let i = -15; i < 16; i += 5) {
        gem(x + i, j, 2, azure[1]);
        d(x + i, j, ivory);
      }
  }
  if (k === 6) {
    for (const h of [-10, 10]) {
      arch(b, x + h, 49, 6, 19, plum[0]);
      arch(b, x + h, 49, 5, 16, gilt);
      for (let j = 47; j < 66; j += 5) {
        gem(x + h, j, 3, mulberry[2]);
        d(x + h, j, ivory);
      }
      for (const i of [-3, 3]) r(x + h + i, 46, 1, 18, plum[1]);
    }
  }
}
function door(b, x, k, t, open) {
  const { r, d, oval, gem } = b,
    u = shades[k],
    v = t.wall;
  oval(x + 4, 86, 32, 4, ink, 0.45);
  arch(b, x, 45, 28, 39, v[0]);
  arch(b, x, 45, 27, 39, v[3]);
  arch(b, x, 45, 24, 38, u[0]);
  arch(b, x, 45, 22, 37, u[3]);
  arch(b, x, 45, 20, 36, ink);
  r(x - 29, 82, 59, 4, v[1]);
  r(x - 28, 82, 57, 2, v[4]);
  r(x - 25, 83, 51, 1, v[2]);
  for (const side of [-1, 1]) {
    const a = x + side * 24;
    r(a - 1, 42, 3, 39, u[1]);
    r(a, 43, 1, 37, u[4]);
    r(a - 4, 39, 9, 4, u[0]);
    r(a - 3, 40, 7, 1, gilt);
    r(a - 3, 77, 7, 5, u[0]);
    r(a - 3, 78, 7, 2, u[2]);
  }
  gem(x, 18, 5, u[0]);
  gem(x, 18, 4, u[2]);
  gem(x, 18, 2, ivory);
  if (open) {
    arch(b, x, 45, 18, 35, lagoon[2]);
    r(x - 18, 51, 37, 29, t.wall[2]);
    r(x - 18, 60, 37, 11, t.wall[1]);
    r(x - 18, 71, 37, 9, t.wall[4]);
    r(x - 18, 50, 37, 2, straw);
    for (const a of [-14, -5, 4, 13]) r(x + a, 56, 4, 11, ink);
    r(x + 6, 48, 1, 21, pine[0]);
    fronds(b, x + 6, 45, pine);
    r(x - 19, 38, 7, 43, u[1]);
    r(x - 18, 39, 4, 41, u[2]);
    d(x - 14, 62, gilt);
  } else {
    arch(b, x, 45, 18, 35, u[1]);
    for (let i = -17; i < 18; i += 6) {
      const top = 45 - Math.floor(Math.sqrt(18 * 18 - Math.max(i * i, (i + 4) * (i + 4))));
      r(x + i, top, 5, 79 - top, u[2]);
      r(x + i, top, 1, 78 - top, u[3]);
    }
    for (const y of [43, 71]) {
      r(x - 18, y, 37, 4, walnut);
      r(x - 17, y, 35, 1, straw);
      for (let i = -15; i < 17; i += 6) d(x + i, y + 2, gilt);
    }
    panels(b, x, k);
    r(x, 44, 1, 36, ink);
    for (const h of [-5, 5]) {
      oval(x + h, 60, 3, 3, walnut);
      oval(x + h, 59, 2, 2, gilt);
      d(x + h, 59, u[0]);
    }
  }
  transom(b, x, k);
  // One through seven studs, always in the same high contrast place.
  r(x - 16, 28, 33, 8, ink);
  r(x - 15, 29, 31, 6, walnut);
  for (let i = 0; i <= k; i++) {
    gem(x + i * 4 - k * 2, 32, 1, gilt);
    d(x + i * 4 - k * 2, 31, ivory);
  }
}
function pavement(b, t, k) {
  const { r, d, rand } = b,
    v = t.wall;
  r(0, 79, 352, 65, v[1]);
  for (let y = 79; y < 144; y += 8) {
    const width = [16, 28, 22, 39, 18, 16, 20][k];
    for (let x = y % 16 > 7 ? -Math.floor(width / 2) : 0; x < 352; x += width) {
      r(x, y, width - 1, 7, k === 3 ? timber : v[2]);
      r(x, y, width - 1, 2, k === 3 ? cedar : v[3]);
      d(x + rand(width), y + 3, v[3]);
      r(x + 2, y + 4, rand(7) + 2, 1, v[1], 0.3);
      if (k === 5) b.gem(x + 8, y + 3, 1, lagoon[3]);
    }
  }
  r(0, 77, 352, 7, shade, 0.33);
}
function shelf({ r, d }, x, y, w, u) {
  r(x - 2, y, w + 5, 6, ink, 0.54);
  r(x - 2, y - 4, w + 5, 6, ink);
  r(x - 1, y - 3, w + 3, 4, oak);
  r(x, y, w, 1, u[1]);
  r(x, y - 3, w, 1, gilt);
  for (const a of [x + 3, x + w - 6]) {
    r(a, y + 1, 4, 5, ink);
    r(a + 1, y + 1, 2, 4, u[2]);
    d(a + 1, y + 3, gilt);
  }
}
function lamp(b, x, y, day, top = 0) {
  b.r(x, top, 1, y - top, walnut);
  light(b, x, y, ochre);
  if (!day) glow(b, x, y + 3, 17);
}
function shoes({ oval, r, d }, x, y, u) {
  for (const a of [x - 4, x + 4]) {
    oval(a + 1, y - 4, 4, 4, ink, 0.45);
    oval(a, y - 5, 3, 5, walnut);
    oval(a, y - 6, 3, 4, oak);
    r(a - 2, y - 9, 5, 4, u[2]);
    d(a, y - 6, gilt);
    r(a - 3, y - 9, 2, 3, u[3]);
  }
}
function vestibule(b, t, day) {
  const { r } = b;
  wall(b, -5, -4, 362, 89, t, pine);
  for (const x of [21, 329]) windowBox(b, x, 32, t, brick);
  for (const x of [118, 216]) pier(b, x, t, brick);
  for (const x of [49, 249]) {
    r(x, 17, 53, 62, ink);
    r(x + 2, 19, 49, 57, walnut);
    for (let i = 0; i < 3; i++) {
      const y = 35 + i * 18;
      shelf(b, x, y, 53, pine);
      shoes(b, x + 13, y - 3, shades[i + (x > 100 ? 3 : 0)]);
      if (x < 100 || i !== 2) shoes(b, x + 37, y - 3, shades[i + 2]);
    }
    lamp(b, x + 25, 12, day, 1);
  }
  textile(b, 4, 95, 85, 41, brick, lagoon);
  shoes(b, 27, 118, pine);
  shoes(b, 64, 118, azure);
  pottery(b, 270, 111, plum);
  basket(b, 316, 127, false);
}
function loom(b, t, day) {
  const { r, d } = b;
  wall(b, 209, -5, 150, 91, t, azure);
  windowBox(b, 321, 31, t, indigo);
  lamp(b, 218, 23, day);
  for (const x of [9, 111]) post(b, x, 7, 92, mulberry);
  r(5, 9, 112, 6, ink);
  r(6, 10, 110, 2, gilt);
  r(6, 12, 110, 2, timber);
  for (let x = 18; x < 106; x += 3) {
    r(x, 14, 1, 63, straw);
    d(x, 14, ivory);
  }
  textile(b, 18, 39, 87, 48, azure, brick);
  for (const y of [31, 80]) {
    r(12, y, 97, 5, ink);
    r(12, y, 96, 2, oak);
  }
  r(13, 81, 95, 3, mulberry[2]);
  r(14, 81, 92, 1, mulberry[4]);
  for (const x of [20, 35, 50, 65, 80, 95])
    thread(b, x, 97, [lagoon, brick, azure][((x - 20) / 15) % 3]);
  textile(b, 274, 95, 74, 43, mulberry, ochre);
  for (const [i, u] of [indigo, lagoon, brick].entries()) roll(b, 288, 118 - i * 8, u, 49);
  basket(b, 265, 129, false);
}
function dates(b, t, day) {
  const { r, d, oval, rand } = b;
  wall(b, -4, -3, 198, 90, t, brick);
  windowBox(b, 151, 30, t, ochre);
  for (let x = 199; x < 350; x += 45) post(b, x, 4, 84, ochre);
  for (const y of [26, 52, 78]) {
    shelf(b, 202, y, 130, ochre);
    for (const x of [221, 267, 307]) basket(b, x, y - 4, true);
  }
  for (const x of [6, 272]) {
    const y = 102;
    oval(x + 29, y + 14, 33, 6, shade, 0.5);
    r(x, y - 9, 58, 26, ink);
    r(x + 1, y - 8, 56, 24, cedar);
    for (let i = 2; i < 57; i += 7) r(x + i, y - 7, 2, 20, timber);
    for (let j = 0; j < 63; j++) {
      const a = x + 3 + rand(51),
        v = y - 16 + rand(15);
      oval(a, v, 3, 3, walnut);
      oval(a, v - 1, 2, 2, rand(2) ? brick[2] : timber);
      d(a - 1, v - 1, straw);
    }
    braid(b, x, y, 58, brick, ochre);
    letter(b, x + 23, y + 4, lagoon);
  }
  lamp(b, 32, 39, day, 7);
}

function timberLoft(b, t, day) {
  const { r, l, d } = b;
  wall(b, 150, 13, 130, 72, t, brick);
  for (let x = 0; x < 352; x++) {
    const y = Math.floor(Math.abs(180 - x) * 0.19);
    r(x, 0, 1, y, walnut);
    r(x, y, 1, 7, ink);
    r(x, y + 1, 1, 5, cedar);
    d(x, y + 1, gilt);
    if (x % 9 === 0) r(x, 0, 1, y, timber);
  }
  for (const x of [49, 300]) post(b, x, 27, 70, brick);
  for (const x of [14, 111]) {
    for (let i = 0; i < 4; i++) {
      const a = x + i * 6;
      for (let s = 0; s < 6; s++)
        l(a + s, 91, a + 9 + s, 40 + (i % 3) * 6, [ink, timber, oak, straw, oak, walnut][s]);
    }
  }
  lamp(b, 84, 40, day, 24);
  for (const x of [6, 258]) {
    for (const y of [98, 108, 118, 128]) {
      const w = 64 + (y % 3) * 6;
      r(x, y, w, 9, ink);
      r(x + 1, y + 1, w - 2, 7, oak);
      r(x + 2, y + 1, w - 4, 2, straw);
      for (let i = 7; i < 48; i += 14) r(x + i, y + 4, 6, 1, timber);
      r(x + 6, y + 1, 3, 7, brick[1]);
      r(x + 55, y + 1, 3, 7, brick[1]);
    }
  }
  for (const x of [257, 335]) post(b, x, 59, 42, lagoon);
  shelf(b, 255, 58, 81, lagoon);
  r(273, 43, 42, 5, oak);
  r(274, 44, 41, 2, straw);
  for (let x = 275; x < 315; x += 4) r(x, 43, 1, 3, walnut);
  r(273, 48, 8, 6, timber);
}
function roof(b, t) {
  const { r, d, oval, rand } = b;
  r(0, 65, 352, 15, t.wall[0]);
  r(0, 66, 352, 11, t.wall[2]);
  r(0, 65, 352, 2, t.wall[4]);
  wall(b, 245, 11, 112, 74, t, pine);
  for (const x of [5, 45, 85, 125, 165]) {
    b.l(x, 65, x + 25, 31, oak);
    b.l(x + 39, 65, x + 15, 31, walnut);
  }
  for (const x of [7, 189]) post(b, x, 18, 71, pine);
  r(4, 24, 191, 4, walnut);
  r(4, 24, 191, 1, straw);
  for (let x = 8; x < 193; x += 3) {
    const y = 20 + Math.round(3 * Math.sin(x * 0.1));
    oval(x, y, 6, 4, t.palm[0]);
    oval(x, y - 1, 5, 4, t.palm[2 + rand(2)]);
    d(x - 1, y - 4, t.palm[4]);
    if (x % 5 === 0) {
      const drop = 10 + rand(16);
      r(x, y + 4, 1, drop, t.palm[1]);
      for (let i = 4; i < drop; i += 4) {
        const a = x + (i % 8 ? -2 : 2);
        oval(a, y + i + 2, 2, 2, t.palm[2]);
        d(a, y + i, t.palm[4]);
      }
    }
  }
  for (const [x, y, u] of [
    [16, 94, plum],
    [51, 106, brick],
    [83, 94, azure],
    [28, 132, pine],
    [297, 129, mulberry],
    [329, 114, ochre],
  ]) {
    pottery(b, x, y, u);
    r(x, y - 35, 1, 20, olive[1]);
    fronds(b, x, y - 33, t.palm);
    for (const dx of [-8, -3, 6]) {
      oval(x + dx, y - 32 + rand(6), 3, 3, brick[2]);
      d(x + dx, y - 32, gilt);
    }
  }
}
function clay(b, t, day) {
  const { r, oval } = b;
  wall(b, -2, 9, 98, 76, t, lagoon);
  wall(b, 206, -4, 158, 90, t, azure);
  for (const y of [20, 50, 80]) {
    for (let x = 216; x < 340; x += 16) {
      r(x, y - 17, 15, 28, lagoon[2]);
      b.gem(x + 7, y, 5, azure[1]);
      b.gem(x + 7, y, 3, lagoon[3]);
    }
  }
  for (const y of [43, 76]) {
    shelf(b, 218, y, 116, lagoon);
    for (let x = 233; x < 335; x += 36) pottery(b, x, y - 5, y === 43 ? ochre : plum);
  }
  for (const x of [107, 201]) post(b, x, 15, 71, lagoon);
  flysheet(b, 98, -7, 113, 19, 68, lagoon, linen);
  lamp(b, 114, 29, day, 15);
  textile(b, 8, 93, 78, 43, lagoon, brick);
  for (const [x, y, u] of [
    [28, 129, plum],
    [49, 117, ochre],
    [64, 125, azure],
  ])
    pottery(b, x, y, u);
  oval(300, 126, 30, 8, shade, 0.42);
  r(284, 107, 32, 19, walnut);
  r(287, 108, 16, 18, cedar);
  for (const [y, w, c] of [
    [112, 32, ink],
    [111, 31, timber],
    [108, 31, straw],
    [107, 25, cedar],
    [106, 20, oak],
    [105, 15, timber],
  ])
    oval(300, y, w, 6, c);
  pottery(b, 300, 106, brick);
}
function lanterns(b, t, day) {
  const { r, d, gem, oval } = b;
  for (let x = 0; x < 353; x += 15) {
    const y = 4 + Math.floor(Math.sin(x) * 3);
    r(x, 0, 15, y + 9, walnut);
    r(x + 1, 0, 13, y + 7, plum[1]);
    d(x + 1, y + 5, plum[4]);
  }
  for (const x of [30, 124, 227, 321]) post(b, x, 3, 91, plum);
  wall(b, 124, 6, 104, 80, t, plum);
  braid(b, 0, 4, 352, plum, lagoon);
  for (const x of [52, 80, 108, 250, 278, 306]) {
    const big = x === 80 || x === 278,
      y = big ? 46 : 32,
      u = big ? ochre : plum;
    r(x, 8, 1, y, ink);
    if (!big) lamp(b, x, y, day, 11);
    else {
      oval(x, y, 11, 16, u[0]);
      oval(x, y, 10, 15, oak);
      oval(x, y, 8, 13, gilt);
      gem(x, y, 7, ivory);
      for (const i of [-8, -4, 4, 8]) r(x + i, y - 10, 1, 21, u[1]);
      for (const i of [-11, 10]) {
        r(x - 9, y + i - 1, 19, 4, walnut);
        r(x - 7, y + i, 15, 1, straw);
      }
      gem(x, y + 16, 3, walnut);
      d(x, y + 15, gilt);
      if (!day) glow(b, x, y, 26);
    }
  }
  for (const x of [16, 262]) {
    textile(b, x, 99, 75, 39, plum, lagoon);
    rolls(b, x + 12, 121, plum);
    letter(b, x + 33, 117, pine);
    r(x + 48, 113, 20, 8, ink);
    r(x + 49, 114, 18, 6, gilt);
    r(x + 51, 115, 14, 4, walnut);
    light(b, x + 58, 103, ochre);
  }
}
const stages = [vestibule, loom, dates, timberLoft, roof, clay, lanterns];
export function composition(book, morning, row = 0) {
  const k = roomAt(book);
  return {
    book,
    morning,
    k,
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      { role: 'Husna', x: 208, y: 119, row: 142, dir: 'left' },
    ],
    landmarks: [
      {
        name: rooms[k],
        x: (doors[k] - 30) / 16,
        y: 13 / 16,
        w: 60 / 16,
        h: 73 / 16,
        kind: 'door',
        note: k + 1 + ' brass studs',
      },
    ],
  };
}
export function scene({ book, morning, k }) {
  const t = morning ? sunlight : twilight,
    u = shades[k];
  const w = workbench({ id: 'rooms' + k }, 'market');
  w.layer('Seven doors', 0, 0, 352, 144, 0, (b) => {
    sky(b, k % 6, morning, t);
    houses(b, k % 6, morning, t);
    pavement(b, t, k);
    stages[k](b, t, morning);
    door(b, doors[k], k, t, book === 24 && morning);
    textile(b, 100, 92, 152, 46, u, ochre);
    roll(b, 128, 113, u, 29);
    roll(b, 194, 113, plum, 29);
    roll(b, 129, 107, u, 27);
    roll(b, 195, 107, plum, 27);
    stool(b, 176, 121);
    if (book % 3 === 1) letter(b, 171, 101, u);
    else if (book % 3 === 2) rolls(b, 172, 106, u);
    else {
      b.oval(176, 102, 8, 5, walnut);
      b.oval(176, 101, 7, 4, gilt);
      b.oval(176, 101, 5, 2, u[0]);
      for (const x of [172, 176, 180]) b.d(x, 101, gilt);
    }
    if (!morning) b.r(0, 0, 352, 144, indigo[0], 0.11);
  });
  return w.extras[0].canvas;
}
