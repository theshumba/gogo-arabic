// Six places remembered by the teacher. Each price stays off the table
// until the morning account. The last room repeats the first copper basin.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { textile, braid, thread, rolls, letter, fronds } from '../../art/craft/details.js';
import { flysheet, post, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const {
  sky,
  houses,
  roll,
  wall,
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
const rugs = [plum, pine, brick, lagoon, indigo, mulberry];
function tiles(b, t, k) {
  const { r, rand, d } = b,
    v = t.wall;
  r(0, 73, 352, 71, v[2]);
  for (let y = 73; y < 144; y += 8) {
    const w = [22, 12, 32, 20, 16, 26][k];
    for (let x = y % 16 > 8 ? -w / 2 : 0; x < 352; x += w) {
      r(x, y, w, 1, v[1]);
      r(x, y, 1, 8, v[1]);
      r(x + 1, y + 1, w - 2, 6, v[3], rand(3) ? 0.45 : 0.25);
      r(x + 1, y + 1, 4 + rand(w - 4), 1, v[3]);
      d(x + rand(w), y + rand(7), v[4]);
    }
  }
  r(0, 73, 352, 7, shade, 0.3);
}
function counter(b, x, y, w, t) {
  const { r } = b;
  r(x - 2, y + 1, w + 7, 5, ink, 0.45);
  for (const xx of [x + 3, x + w - 8]) {
    r(xx, y - 13, 6, 16, ink);
    r(xx + 1, y - 13, 4, 15, timber);
    r(xx + 1, y - 13, 1, 15, straw);
  }
  braid(b, x, y - 11, w, t, ochre);
  r(x - 1, y - 15, w + 2, 6, ink);
  r(x, y - 14, w, 4, oak);
  r(x, y - 14, w, 1, gilt);
  r(x, y - 10, w, 1, cedar);
}
function basin({ oval, r, d }, x, y, u) {
  oval(x + 2, y + 1, 22, 4, shade, 0.48);
  oval(x, y - 6, 19, 7, ink);
  oval(x, y - 6, 18, 6, cedar);
  r(x - 11, y - 2, 21, 1, gilt);
  r(x - 16, y - 5, 6, 3, straw);
  r(x + 7, y - 6, 8, 4, timber);
  oval(x, y - 8, 21, 6, walnut);
  oval(x, y - 9, 20, 6, straw);
  oval(x, y - 9, 18, 5, ink);
  oval(x, y - 8, 17, 4, u[1]);
  oval(x, y - 7, 15, 3, u[2]);
  r(x - 11, y - 8, 21, 1, u[3]);
  r(x + 4, y - 6, 6, 1, u[4]);
  d(x - 7, y - 10, ivory);
}
function lamp(b, x, y, day) {
  b.r(x, 0, 1, y, walnut);
  light(b, x, y, ochre);
  if (!day) glow(b, x, y + 2, 16);
}
function canopy(b, t, day) {
  wall(b, -9, 3, 95, 79, t, plum);
  windowBox(b, 29, 39, t, lagoon);
  wall(b, 262, 0, 94, 82, t, brick);
  windowBox(b, 311, 37, t, plum);
  for (const x of [61, 247]) post(b, x, 24, 74, brick);
  flysheet(b, 41, 0, 227, 33, 87, brick, linen);
  braid(b, 53, 37, 204, brick, ochre);
  for (const x of [84, 212]) {
    b.r(x, 41, 1, 14, ink);
    light(b, x, 57, ochre);
    if (!day) glow(b, x, 58, 13);
  }
  counter(b, 11, 106, 88, brick);
  basin(b, 51, 92, azure);
  rolls(b, 16, 92, pine);
  textile(b, 261, 91, 89, 48, lagoon, ochre);
  basket(b, 282, 117, true);
  pottery(b, 318, 112, brick);
  thread(b, 307, 119, plum);
  thread(b, 315, 117, azure);
}
function dye(b, t, day) {
  const { r, d, oval } = b;
  for (const x of [12, 235, 337]) post(b, x, 7, 79, lagoon);
  for (const x of [5, 207]) {
    r(x, 9, 139, 5, walnut);
    r(x, 10, 139, 1, straw);
  }
  for (const [x, u, l] of [
    [22, plum, 44],
    [59, lagoon, 65],
    [96, brick, 47],
    [243, azure, 41],
    [286, mulberry, 61],
  ]) {
    r(x - 1, 9, 35, l + 1, u[0]);
    for (let i = 0; i < 33; i++) {
      const z = [3, 2, 3, 2, 1, 2, 3, 3][i % 8];
      r(x + i, 10, 1, l, u[z]);
      d(x + i, 12, u[4]);
      r(x + i, 9 + l, 1, 1 + (i % 2), gilt);
    }
    braid(b, x, 1 + l, 33, u, linen);
    b.gem(x + 16, 25, 8, u[0]);
    b.gem(x + 16, 25, 5, u[4]);
    b.gem(x + 16, 25, 3, u[2]);
  }
  for (const [x, y, u] of [
    [72, 101, indigo],
    [37, 122, mulberry],
    [273, 104, lagoon],
  ]) {
    oval(x + 3, y, 25, 6, shade, 0.4);
    r(x - 18, y - 24, 37, 24, ink);
    r(x - 17, y - 23, 35, 22, timber);
    for (let i = -16; i < 17; i += 6) r(x + i, y - 20, 2, 18, oak);
    r(x - 17, y - 9, 35, 1, ink);
    r(x - 17, y - 8, 35, 1, gilt);
    basin(b, x, y - 15, u);
    b.l(x + 2, y - 23, x + 12, y - 50, walnut);
    b.l(x + 1, y - 23, x + 11, y - 50, gilt);
    r(x - 8, y - 18, 2, 6, u[3]);
    d(x - 8, y - 11, u[4]);
  }
  counter(b, 300, 134, 49, indigo);
  thread(b, 310, 110, mulberry);
  thread(b, 325, 110, azure);
  r(217, 14, 1, 15, walnut);
  light(b, 217, 31, ochre);
  if (!day) glow(b, 217, 33, 15);
}
function kite(b, x, y, u) {
  const { r, gem, d, l } = b;
  for (let i = 0; i < 29; i++) {
    const a = x + Math.floor(6 * Math.sin(i * 0.18)),
      v = y + 9 + i;
    d(a, v, ivory);
    if (i % 9 === 1) {
      gem(a - 2, v, 2, u[2]);
      gem(a + 2, v, 2, u[4]);
    }
  }
  gem(x, y, 12, ink);
  gem(x, y, 11, u[2]);
  for (let i = 0; i < 10; i++) {
    const h = 11 - i;
    r(x + i, y - h + 1, 1, h, u[3]);
    r(x - i, y, 1, h, u[4]);
  }
  l(x - 10, y, x + 10, y, ivory);
  l(x, y - 11, x, y + 11, gilt);
}
function stairs(b, t, day) {
  const { r, l, oval } = b,
    v = t.wall;
  r(0, 71, 352, 9, v[1]);
  r(0, 71, 352, 3, v[4]);
  for (let i = 0; i < 12; i++) {
    const y = 15 + i * 7,
      w = 9 + i * 9;
    r(0, y, w, 102 - y, ink);
    r(0, y + 1, w - 1, 100 - y, v[2]);
    r(0, y + 1, w - 1, 1, v[4]);
    r(w - 8, y + 2, 5, 3, v[3]);
    r(w - 3, y + 6, 2, 3, v[1]);
  }
  l(0, 7, 110, 92, ink);
  l(1, 7, 111, 92, straw);
  for (const [x, y] of [
    [11, 14],
    [39, 35],
    [68, 58],
    [98, 80],
  ])
    post(b, x, y, 23, azure);
  for (const [x, y, u] of [
    [132, 18, brick],
    [235, 28, olive],
    [184, 39, azure],
  ])
    kite(b, x, y, u);
  wall(b, 273, 28, 80, 62, t, pine);
  r(295, 19, 20, 11, walnut);
  r(296, 19, 18, 9, cedar);
  for (let x = 297; x < 314; x += 4) r(x, 20, 2, 7, ink);
  const X = 305,
    Y = 44;
  for (let i = 0; i < 4; i++) {
    const dx = [1, 1, -1, -1][i],
      dy = [-1, 1, 1, -1][i];
    for (let j = 0; j < 35; j++) {
      const x = X + j * dx,
        y = Y + j * dy;
      l(x, y, x - 9 * dy, y + 9 * dx, j % 7 === 0 ? timber : ivory);
      b.d(x, y, ink);
    }
  }
  oval(X, Y, 5, 5, ink);
  oval(X, Y, 4, 4, brick[2]);
  oval(X - 1, Y - 1, 2, 2, gilt);
  textile(b, 268, 105, 87, 33, indigo, brick);
  for (const x of [274, 298, 333]) thread(b, x, 111, plum);
  counter(b, 8, 127, 63, brick);
  light(b, 50, 101, ochre);
  if (!day) glow(b, 50, 104, 14);
}

function loaf({ oval, r }, x, y) {
  oval(x, y + 1, 10, 6, walnut);
  oval(x, y, 9, 5, oak);
  oval(x - 1, y - 1, 8, 4, straw);
  for (let i = -5; i <= 4; i += 4) {
    r(x + i, y - 3, 1, 5, cedar);
    r(x + i + 1, y - 3, 1, 4, ivory);
  }
}
function bake(b, t, day) {
  const { r, oval, rand } = b,
    v = t.brick;
  wall(b, 0, -1, 352, 79, t, lagoon);
  for (const x of [135, 180, 225]) windowBox(b, x, 30, t, brick);
  lamp(b, 105, 41, day);
  lamp(b, 257, 35, day);
  r(38, 0, 27, 43, v[0]);
  r(40, 0, 23, 43, v[2]);
  r(41, 0, 7, 43, v[3]);
  braid(b, 35, 4, 33, brick, ochre);
  for (const [x, y, w, c] of [
    [52, 68, 45, ink],
    [52, 68, 43, v[2]],
    [48, 67, 39, v[3]],
    [40, 64, 31, v[4]],
  ]) {
    oval(x, y, w, 41, c);
    r(x - w, y, w * 2 + 1, 93 - y, c);
  }
  for (let i = 0; i < 67; i++) {
    const x = 14 + rand(72),
      y = 34 + rand(48);
    if (Math.hypot(x - 52, y - 65) < 37) r(x, y, 3 + rand(6), 2, v[1], 0.25);
  }
  for (const [w, c] of [
    [28, ink],
    [27, v[1]],
    [25, oak],
    [22, walnut],
    [20, shade],
    [16, brick[1]],
    [12, brick[2]],
  ]) {
    oval(52, 75, w, w, c);
    r(52 - w, 75, w * 2 + 1, 14, c);
  }
  for (let x = 40; x < 66; x += 3) {
    const h = rand(8) + 4;
    r(x, 88 - h, 3, h, brick[3]);
    r(x, 92 - h, 2, h - 4, gilt);
  }
  glow(b, 52, 81, 24);
  braid(b, 3, 91, 99, brick, ochre);
  for (let j = 0; j < 3; j++) {
    const y = 39 + 20 * j;
    counter(b, 276, y, 66, lagoon);
    for (let i = 0; i < 3; i++) loaf(b, 288 + i * 21, y - 18);
  }
  counter(b, 265, 122, 81, brick);
  for (const x of [277, 298, 321]) loaf(b, x, 104);
  basket(b, 50, 131, false);
  pottery(b, 78, 121, lagoon);
}
function seal(b, x, y, u) {
  b.r(x - 5, y - 4, 11, 5, ink);
  b.r(x - 4, y - 4, 9, 3, u[3]);
  b.r(x - 2, y - 10, 5, 6, walnut);
  b.oval(x, y - 11, 4, 3, u[1]);
  b.oval(x - 1, y - 12, 2, 1, gilt);
}
function hall(b, t, day) {
  const { r, d, gem, rand } = b;
  for (const x of [-7, 242]) {
    wall(b, x, 0, 117, 88, t, pine);
    r(x + 6, 13, 105, 65, ink);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        const a = x + 8 + 26 * i,
          v = 15 + j * 15,
          u = [azure, mulberry, ochre, pine][rand(4)];
        r(a, v, 24, 13, walnut);
        r(a + 1, v + 1, 22, 10, timber);
        r(a + 1, v, 23, 1, oak);
        r(a + 2, v + 2, 20, 2, u[3]);
        r(a + 10, v + 6, 5, 3, ink);
        r(a + 10, v + 6, 5, 1, gilt);
        if (rand(6) === 0) {
          r(a + 3, v + 6, 7, 9, ivory);
          for (let k = 0; k < 3; k++) r(a + 4, v + 7 + 2 * k, 4, 1, oak);
        }
        d(a + 20, v + 6, straw);
      }
    counter(b, x + 8, 107, 96, lagoon);
    for (const a of [22, 48, 73]) seal(b, x + a, 92, plum);
  }
  braid(b, 0, 0, 352, pine, ochre);
  for (const x of [107, 243]) post(b, x, 0, 96, lagoon);
  for (let i = 0; i < 67; i++) {
    const h = 7 + Math.floor(42 * (1 - Math.sqrt(1 - ((67 - i) / 67) ** 2)));
    for (const x of [110 + i, 242 - i]) {
      r(x, 6, 1, h, t.wall[2]);
      r(x, 5 + h, 1, 2, gilt);
      r(x, 8 + h, 1, 1, ink);
    }
  }
  for (const x of [114, 238]) gem(x, 24, 3, ivory);
  for (const x of [137, 215]) {
    r(x, 19, 1, 19, ink);
    light(b, x, 39, ochre);
    if (!day) glow(b, x, 42, 15);
  }
  textile(b, 8, 112, 78, 24, indigo, plum);
  rolls(b, 32, 124, lagoon);
  letter(b, 54, 121, plum);
  pottery(b, 314, 131, lagoon);
}
function school(b, t, day) {
  const { r, l, gem } = b;
  for (const x of [24, 316]) {
    r(x - 2, 39, 6, 57, t.palm[0]);
    r(x - 1, 35, 2, 61, t.palm[3]);
    fronds(b, x, 33, t.palm);
  }
  for (const x of [67, 282]) post(b, x, 15, 89, brick);
  flysheet(b, 43, -8, 258, 31, 128, brick, linen);
  braid(b, 57, 27, 237, lagoon, ochre);
  for (const x of [88, 251]) {
    r(x, 33, 1, 10, walnut);
    light(b, x, 46, ochre);
    if (!day) glow(b, x, 50, 12);
  }
  for (const x of [135, 214]) post(b, x, 40, 47, ochre);
  r(126, 38, 99, 39, ink);
  r(127, 39, 97, 37, oak);
  r(129, 41, 93, 33, pine[0]);
  r(130, 42, 91, 31, pine[1]);
  for (let x = 140; x < 170; x += 8) {
    r(x, 49, 1, 13, ivory);
    r(x + 1, 49, 2, 1, ivory);
  }
  l(138, 63, 169, 51, gilt);
  l(178, 65, 192, 49, ivory);
  l(192, 49, 210, 65, ivory);
  r(179, 65, 33, 1, ivory);
  gem(193, 59, 2, gilt);
  r(201, 71, 8, 2, ivory);
  for (const x of [12, 270])
    for (let i = 0; i < 2; i++) {
      const y = 95 + i * 35;
      counter(b, x, y, 69, brick);
      letter(b, x + 13, y - 21, indigo);
      rolls(b, x + 50, y - 15, brick);
    }
  basin(b, 299, 117, azure);
  basket(b, 77, 139, true);
}
const places = [canopy, dye, stairs, bake, hall, school];
export function composition(book, morning, row = 0) {
  const k = Math.floor((book - 1) / 4);
  return {
    book,
    morning,
    k,
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      { role: 'Shaykh Tariq', x: 208, y: 119, row: 3, dir: 'left' },
    ],
  };
}
export function scene({ book, morning, k }) {
  const t = morning ? sunlight : twilight,
    u = rugs[k];
  const w = workbench({ id: 'slate' + k }, 'market');
  w.layer('The boy who sold questions', 0, 0, 352, 144, 0, (b) => {
    sky(b, k, morning, t);
    houses(b, k, morning, t);
    tiles(b, t, k);
    places[k](b, t, morning);
    textile(b, 98, 92, 156, 46, u, ochre);
    roll(b, 128, 113, u, 29);
    roll(b, 194, 113, lagoon, 29);
    roll(b, 129, 107, u, 27);
    roll(b, 195, 107, lagoon, 27);
    stool(b, 176, 121);
    if (book % 4 === 1) letter(b, 171, 100, u);
    else if (book % 4 === 2) rolls(b, 172, 107, u);
    else if (book % 4 === 3) seal(b, 176, 107, u);
    else {
      light(b, 176, 96, ochre);
      glow(b, 176, 101, 10);
    }
    if (!morning) b.r(0, 0, 352, 144, indigo[0], 0.12);
  });
  return w.extras[0].canvas;
}
