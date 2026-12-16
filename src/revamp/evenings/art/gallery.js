// The six Library gatherings are drawn at 352 x 144, with 16 x 24 travellers.
// Distinct landmarks occupy the back half of each painting, behind the speakers.
import { paint as p, threads as c, workbench } from '../../art/craft/pixel.js';
import { braid, fronds, rolls, thread, textile, letter } from '../../art/craft/details.js';
import { flysheet, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';

const { ink, shade, oak, walnut, cedar, gilt, ivory } = p;
const { plum, indigo, brick, pine, lagoon, azure } = c;
const { sky, houses, roll, light, glow, stool, parapet, twilight, sunlight } = sitting;
const rugs = [indigo, plum, pine, azure, brick, lagoon];
const paintNight = {
  ...twilight,
  sky: ['#0c1534', '#171e54', '#202870', '#323e96', '#5d61ab', '#ae79ac', '#ed9c8f'],
  wall: ['#211f37', '#463255', '#936577', '#cc8e75', '#ffc97d'],
  brick: ['#17162e', '#34305b', '#61436b', '#aa6a7a', '#f6b084'],
};
const paintDay = {
  ...sunlight,
  sky: ['#175294', '#2672b0', '#479cc0', '#67c7cf', '#afe7db', '#ffebae', '#ffe8b8'],
  wall: ['#48243c', '#8f4862', '#c7795e', '#edab79', '#ffda88'],
  brick: ['#302141', '#813e48', '#bd624e', '#eda56f', '#ffe1a3'],
};

function pier({ r, d }, x, h, u) {
  r(x - 6, 0, 14, h + 2, ink);
  for (let k = 0; k < 4; k++) r(x - 5 + k, 0, 12 - k * 3, h, u[1 + k]);
  for (let y of [h - 11, h - 4, 26]) {
    r(x - 9, y, 19, 6, ink);
    r(x - 8, y + 1, 17, 3, u[1]);
    r(x - 7, y + 1, 15, 1, gilt);
    for (let i = -5; i <= 5; i += 5) d(x + i, y + 3, u[4]);
  }
}
function arches(b, t, x, y, w, h, v) {
  const { r, d } = b;
  // Mirror paired curves below the key block. Keep the skyline open between them.
  r(x, 0, w, y, t.wall[1]);
  r(x, 1, w, y - 3, t.wall[2]);
  for (let i = 0; i < w; i++) {
    const dx = Math.abs((i - w / 2) / (w / 2)),
      rise = Math.round((h - y) * (1 - Math.sqrt(1 - dx * dx)));
    r(x + i, y - 2, 1, rise + 1, t.wall[2]);
    r(x + i, y + rise - 3, 1, 7, ink);
    r(x + i, y + rise - 2, 1, 4, i % 9 < 3 ? v[2] : v[1]);
    d(x + i, y + rise + 1, gilt);
  }
  for (const a of [x, x + w]) pier(b, a, 94, t.wall);
  braid(b, x - 4, 2, w + 7, v, brick);
  b.gem(x + w / 2, y, 5, v[0]);
  b.gem(x + w / 2, y, 3, gilt);
  d(x + w / 2, y, ivory);
}
function shelf(b, x, y, w, n, t) {
  const { r, rand, d } = b;
  const h = 18 * n + 10;
  r(x + 1, y + 3, w + 3, h, shade, 0.45);
  r(x, y, w, h, ink);
  r(x + 1, y + 1, w - 2, h - 2, walnut);
  r(x + 4, y + 2, w - 8, h - 7, ink);
  for (let j = 0; j < n; j++) {
    const base = y + 19 + j * 18;
    for (let i = x + 5; i < x + w - 7; ) {
      const v = rugs[rand(rugs.length)],
        h = 7 + rand(8),
        width = 2 + rand(3);
      if (i + width >= x + w - 3) break;
      r(i, base - h, width, h, v[1]);
      r(i, base - h, width - 1, h - 1, v[2]);
      r(i, base - h + 1, 1, h - 3, v[3]);
      r(i, base - 3, width - 1, 1, gilt);
      if (rand(3)) d(i, base - h + 2, ivory);
      i += width;
    }
    r(x + 2, base, w - 4, 2, cedar);
    r(x + 2, base, w - 4, 1, oak);
  }
  braid(b, x - 1, y - 1, w + 2, t, brick);
  for (let j of [x + 1, x + w - 4]) {
    r(j, y + 6, 3, h - 7, cedar);
    r(j, y + 7, 1, h - 9, oak);
    d(j, y + h - 3, gilt);
  }
}
function book({ r, d }, x, y, t) {
  r(x - 1, y + 2, 18, 9, ink);
  r(x, y, 16, 10, t[1]);
  for (const i of [0, 8]) {
    r(x + i, y, 7, 8, ivory);
    r(x + i + 1, y + 2, 5, 1, oak);
    r(x + i + 1, y + 4, i ? 3 : 5, 1, walnut);
    d(x + i + 3, y + 6, t[2]);
  }
  r(x + 9, y + 6, 1, 6, p.red);
}
function stair(b, x, y) {
  const { r, l } = b;
  for (let i = 0; i < 5; i++) {
    const a = x - i * 3,
      h = y + i * 5;
    r(a, h, 32 + i * 6, 7, ink);
    r(a + 1, h, 30 + i * 6, 3, oak);
    r(a + 1, h + 3, 30 + i * 6, 3, walnut);
    r(a + 1, h + 1, 30 + i * 6, 1, gilt);
  }
  for (let side of [1, -1]) {
    for (let v = -1; v < 3; v++)
      l(x + 16 + side * 17 + v, y - 13, x + 16 + side * 32 + v, y + 17, v === 0 ? gilt : walnut);
    r(x + 15 + side * 32, y + 17, 4, 12, walnut);
  }
}
function floor(b, v, t, style) {
  const { r, d, rand } = b;
  r(0, 90, 352, 54, t.wall[1]);
  for (let y = 91; y < 144; y += 9)
    for (let x = y % 2 ? -10 : 0; x < 352; x += 20) {
      r(x, y, 19, 8, t.wall[2]);
      r(x + 1, y + 1, 17, 6, t.wall[3], 0.4);
      r(x, y, 14, 1, t.wall[4], 0.67);
      d(x + 2 + rand(14), y + rand(5), t.wall[4], 0.55);
      if (style % 2) r(x + 3, y + 6, 10, 1, t.wall[1], 0.42);
    }
  r(0, 90, 352, 7, shade, 0.36);
  if (style === 4) {
    for (let x = 0; x < 352; x += 10) {
      b.gem(x, 135, 5, v[0]);
      b.gem(x, 135, 3, v[2]);
      d(x, 135, gilt);
    }
  }
  textile(
    b,
    style === 3 ? 83 : 102,
    97,
    style === 3 ? 185 : 149,
    style === 4 ? 32 : 42,
    v,
    style === 5 ? brick : lagoon
  );
}
function paperRack(b, x, y, w, v) {
  const { r, rand, d } = b;
  r(x, y + 34, w, 3, shade, 0.41);
  for (let a of [x + 3, x + w - 6]) {
    r(a, y, 4, 37, ink);
    r(a + 1, y, 1, 35, oak);
  }
  for (let j = 0; j < 2; j++) {
    const top = y + 5 + j * 14;
    r(x, top, w, 4, walnut);
    r(x + 1, top, w - 2, 1, oak);
    for (let i = x + 7; i < x + w - 10; i += 12) {
      const h = 8 + rand(4);
      r(i, top + 2, 10, h + 2, shade, 0.44);
      r(i, top, 10, h + 1, gilt);
      r(i, top, 9, h, ivory);
      r(i + 3, top - 1, 3, 4, v[1]);
      d(i + 4, top, gilt);
      if (rand(2)) r(i + 2, top + 4, 6, 1, p.straw);
    }
  }
}
function inkstand({ r, l, d }, x, y) {
  r(x, y, 6, 5, ink);
  r(x + 1, y + 1, 4, 3, indigo[2]);
  d(x + 1, y + 1, azure[4]);
  l(x + 3, y, x + 9, y - 10, walnut);
  l(x + 5, y - 4, x + 10, y - 10, gilt);
}
function press(b, x, y) {
  const { r, d } = b;
  r(x, y, 46, 5, ink);
  r(x + 2, y + 1, 41, 2, oak);
  for (const a of [x + 3, x + 38]) {
    r(a, y - 43, 5, 44, walnut);
    r(a + 1, y - 42, 2, 40, cedar);
  }
  r(x, y - 42, 46, 6, walnut);
  r(x + 1, y - 41, 44, 2, oak);
  for (let j = 0; j < 11; j++) {
    r(x + 20, y - 52 + j * 3, 7, 3, ink);
    r(x + 20, y - 51 + j * 3, 7, 2, j % 2 ? p.straw : cedar);
  }
  r(x + 7, y - 50, 32, 3, walnut);
  r(x + 8, y - 50, 30, 1, gilt);
  r(x + 10, y - 20, 26, 7, ink);
  r(x + 11, y - 19, 24, 5, oak);
  for (let i = 0; i < 3; i++) {
    r(x + 12, y - 12 + i * 4, 22, 4, brick[1]);
    r(x + 13, y - 11 + i * 4, 19, 2, ivory);
    d(x + 14, y - 11 + i * 4, oak);
  }
}
function readingRoom(b, t, v) {
  const { r, l } = b;
  r(0, 0, 352, 90, t.wall[2]);
  r(0, 0, 352, 14, t.wall[1]);
  for (let x of [8, 75, 211, 278]) shelf(b, x, 9, 61, 4, v);
  for (let dx of [0, 35]) {
    const x = 155 + dx;
    b.oval(x, 36, 14, 19, v[0]);
    r(x - 14, 36, 29, 37, v[0]);
    b.oval(x, 37, 11, 16, t.sky[3]);
    r(x - 11, 37, 23, 33, t.sky[4]);
    for (let d = -9; d <= 9; d += 6) r(x + d, 29, 2, 41, v[1]);
    r(x - 11, 40, 23, 2, v[1]);
    r(x - 11, 55, 23, 2, v[1]);
    r(x - 14, 70, 29, 3, gilt);
  }
  braid(b, 139, 5, 66, v, brick);
  light(b, 173, 48, v);
  for (let a of [245, 259]) {
    for (let i = -1; i < 2; i++) l(a + i, 41, a + i + 19, 98, i === 0 ? oak : ink);
  }
  for (let j = 0; j < 7; j++) r(246 + Math.round(j * 2.5), 47 + j * 7, 12, 2, p.straw);
  stool(b, 53, 119);
  book(b, 39, 97, brick);
  inkstand(b, 61, 98);
}
function tea(b, t, v) {
  const { r, l, d, oval } = b;
  parapet(b, t);
  arches(b, t, 25, 15, 132, 57, v);
  arches(b, t, 157, 15, 169, 57, v);
  for (let x of [72, 107, 234, 271]) {
    r(x, 15, 1, x % 2 ? 25 : 15, walnut);
    light(b, x, x % 2 ? 40 : 30, v);
  }
  for (let side of [-1, 1]) {
    const x = side < 0 ? 33 : 318;
    for (let i = 0; i < 14; i++) fronds(b, x - 10 + i * 2, 72 + (i % 3), pine);
    r(x - 20, 74, 38, 18, walnut);
    r(x - 18, 77, 34, 12, brick[2]);
    braid(b, x - 18, 77, 34, plum, brick);
  }
  oval(258, 78, 35, 9, walnut);
  oval(258, 76, 33, 8, gilt);
  oval(258, 75, 29, 6, lagoon[2]);
  for (let i = -3; i <= 3; i++)
    for (let j = 0; j < 19; j++) d(258 + (j * i) / 3, 58 + (j * j) / 20, j % 3 ? azure[4] : ivory);
  r(256, 57, 5, 17, p.straw);
  r(256, 54, 5, 7, lagoon[2]);
  oval(258, 58, 11, 3, gilt);
  oval(258, 57, 10, 2, lagoon[2]);
  stool(b, 61, 122);
  for (let x of [47, 54, 61, 68]) {
    r(x, 100, 5, 7, ink);
    r(x + 1, 101, 3, 5, brick[2]);
    r(x, 100, 5, 1, gilt);
  }
  l(62, 97, 64, 91, ivory, 0.6);
}
function binders(b, t, v) {
  parapet(b, t);
  for (let x of [10, 227]) {
    for (let i of [x + 6, x + 101]) {
      b.r(i, 27, 4, 66, walnut);
      b.r(i + 1, 32, 1, 58, oak);
    }
    flysheet(b, x, 11, 112, 27, 47, v, linen, 1);
    paperRack(b, x + 3, 51, 107, v);
  }
  press(b, 153, 90);
  stool(b, 307, 126);
  thread(b, 299, 103, brick);
  rolls(b, 309, 112, v);
}
function school(b, t, v) {
  const { r, d, l } = b;
  r(0, 0, 352, 91, t.wall[2]);
  braid(b, 0, 1, 352, v, brick);
  r(27, 13, 151, 68, ink);
  r(29, 15, 147, 64, gilt);
  r(31, 17, 143, 60, pine[0]);
  for (let j = 0; j < 4; j++) {
    for (let x = 35; x < 168; x += 6) r(x, 32 + j * 12, 4, 1, pine[1]);
    for (let i = 0; i < 5; i++) {
      const x = i * 25 + 42,
        y = 28 + j * 12;
      r(x, y, 16, 2, ivory);
      l(x, y, x - 2, y - 4, ivory);
      l(x + 15, y, x + 16, y - 4, ivory);
      for (let k = 0; k < j; k++) d(x + 8 + k * 3, y - 5, p.straw);
    }
  }
  r(23, 80, 156, 5, walnut);
  r(31, 79, 13, 2, ivory);
  for (let x of [212, 291]) shelf(b, x - 8, 23, 64, 3, lagoon);
  for (let x of [185, 280]) light(b, x, 33, v);
  for (let x of [39, 310]) {
    stool(b, x, 119);
    inkstand(b, x - 9, 100);
    letter(b, x + 1, 100, v);
  }
}
function tower(b, t, v) {
  const { r, d, l, oval } = b;
  parapet(b, t);
  for (let i = 0; i < 2; i++) {
    const x = i ? 282 : 67,
      y = i ? 86 : 107,
      a = i ? 27 : 39;
    for (let leg of [-1, 1])
      for (let k = 0; k < 5; k++) l(x + k - 2, y - 33, x + k + leg * 19, y, k % 2 ? oak : walnut);
    const c = y - 43;
    if (i) {
      for (let j = 0; j < 360; j++) {
        const z = (j * Math.PI) / 180;
        for (let n of [a, a - 1, a - 2])
          d(x + Math.sin(z) * n, c + Math.cos(z) * n, n === a ? walnut : gilt);
        d(x + Math.sin(z) * narrow(z), c + Math.cos(z) * a, cedar);
      }
      oval(x, c, 7, 7, walnut);
      oval(x, c, 5, 5, gilt);
      l(x - a - 5, c + 10, x + a + 5, c - 10, ivory);
    } else {
      for (let j = 0; j <= 58; j++) {
        const h = 3 + Math.floor(j / 10),
          yy = y - 19 - Math.floor(j * 0.7);
        r(x - 21 + j, yy - h, 1, h * 2, ink);
        r(x - 21 + j, yy - h + 1, 1, h * 2 - 2, j % 12 < 3 ? oak : v[1]);
        d(x - 21 + j, yy - h + 2, gilt);
      }
      r(x + 37, y - 68, 4, 17, walnut);
      r(x + 38, y - 66, 2, 12, azure[4]);
    }
  }
  function narrow(z) {
    return 8 + Math.cos(z) * 6;
  }
  stool(b, 293, 126);
  book(b, 279, 105, v);
  rolls(b, 301, 113, plum);
}
function archive(b, t, v) {
  const { r, d } = b;
  arches(b, t, 84, 15, 184, 67, v);
  r(0, 0, 80, 92, t.wall[1]);
  r(277, 0, 76, 92, t.wall[1]);
  for (const x of [5, 283]) {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 5; j++) {
        const y = 14 + j * 15,
          a = x + i * 21;
        r(a, y, 21, 15, ink);
        r(a + 1, y + 1, 19, 13, walnut);
        r(a + 2, y + 1, 16, 10, cedar);
        r(a + 2, y + 1, 16, 2, gilt);
        r(a + 6, y + 3, 8, 4, ivory);
        r(a + 8, y + 8, 4, 2, walnut);
        d(a + 9, y + 8, gilt);
      }
    }
    braid(b, x - 2, 6, 68, v, plum);
  }
  stair(b, 161, 60);
  light(b, 101, 47, v);
  light(b, 252, 47, v);
  stool(b, 38, 120);
  rolls(b, 21, 108, v);
  rolls(b, 32, 107, brick);
  letter(b, 42, 101, v);
}

const scenes = [readingRoom, tea, binders, school, tower, archive];
const variants = [0, 1, 5, 3, 3, 5, 0, 4, 0, 1, 5, 2, 2, 1, 5, 5, 0, 1, 4, 2, 0, 3, 3, 1];
const tellers = [
  29, 30, 42, 46, 32, 48, 39, 29, 37, 28, 55, 34, 56, 31, 53, 57, 42, 39, 54, 56, 26, 43, 44, 31,
];
const listeners = [
  26,
  40,
  55,
  44,
  34,
  54,
  41,
  40,
  32,
  30,
  56,
  36,
  35,
  5,
  null,
  29,
  25,
  41,
  48,
  32,
  31,
  44,
  45,
  27,
];
export function composition(book, morning, row = 0) {
  const i = book - 1,
    who = (morning ? listeners : tellers)[i];
  const seats = [{ role: 'Traveller', x: 143, y: 119, row, dir: 'right' }];
  if (who != null)
    seats.push({ role: morning ? 'Listener' : 'Teller', x: 208, y: 119, row: who, dir: 'left' });
  if (book === 7 && morning)
    seats.push({ role: 'Second reader', x: 240, y: 119, row: 40, dir: 'left' });
  return { book, morning, seats, k: variants[i] };
}
export function scene(info) {
  const { k, morning, book: n } = info;
  const w = workbench({ id: 'library-evening' + n }, 'library');
  w.layer('Under the arches', 0, 0, 352, 144, 0, (b) => {
    const t = morning ? paintDay : paintNight,
      v = rugs[k];
    sky(b, k, morning, t);
    houses(b, k, morning, t);
    floor(b, v, t, k);
    scenes[k](b, t, v);
    for (const x of n === 7 && morning ? [129, 195, 227] : [129, 195]) {
      roll(b, x, 112, v, 27);
      roll(b, x + 1, 106, brick, 23);
    }
    stool(b, 176, 121);
    if (k === 1) {
      for (let x of [166, 181]) {
        b.r(x, 99, 6, 7, walnut);
        b.r(x + 1, 99, 4, 6, brick[2]);
        b.r(x, 99, 6, 1, gilt);
      }
    } else {
      book(b, 166, 98, v);
      inkstand(b, 185, 100);
    }
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.14);
      glow(b, 170, 108, 23);
    }
  });
  return w.extras[0].canvas;
}
