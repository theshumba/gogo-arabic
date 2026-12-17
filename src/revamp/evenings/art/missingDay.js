// Farah keeps the same open book on her table. Its coloured slips mark
// each of the six witnesses in turn, from the wet steps to the new record.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { braid, letter, textile, fronds, rolls, thread } from '../../art/craft/details.js';
import { post, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const {
  sky,
  houses,
  parapet,
  roll,
  light,
  glow,
  basket,
  pottery,
  wall,
  windowBox,
  stool,
  sunlight,
  twilight,
} = sitting;
const { lagoon, azure, olive, plum, brick, indigo } = threads;
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const bindings = [indigo, lagoon, brick, azure, olive, plum];
const settings = [
  ['The archive steps', 'The landing and the tenth step', 0, 0, 160, 104],
  ['The drying terrace', 'Clips hold the pages open in the breeze', 10, 4, 331, 84],
  ['The neighbourhood oven', 'Loaves cooling on the slatted table', 191, 0, 161, 111],
  ['The old canal', 'A mooring post on the landing', 0, 19, 352, 88],
  ['The tile yard', 'Wet tiles on the cutting bench', 0, 2, 142, 118],
  ['The room of ledgers', 'Six niches for six accounts', 0, 0, 352, 93],
];
export function composition(book, morning, row = 0) {
  const k = Math.floor((book - 1) / 4);
  const [name, note, x, y, w, h] = settings[k];
  return {
    k,
    book,
    morning,
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      { role: 'Farah', x: 208, y: 119, row: 55, dir: 'left' },
    ],
    landmarks: [{ name, kind: 'setting', x: x / 16, y: y / 16, w: w / 16, h: h / 16, note }],
  };
}
function register(b, x, y, t, scale = 1, tab = 0) {
  const { r, d } = b;
  const w = scale * 7,
    h = scale * 9;
  r(x - w - 2, y - h - 1, w * 2 + 5, h + 5, ink);
  r(x - w - 1, y - h, w * 2 + 3, h + 2, t[2]);
  for (let i of [-1, 1]) {
    const xx = i < 0 ? x - w : x + 1;
    r(xx, y - h + 1, w, h - 1, straw);
    r(xx, y - h, w, h - 2, ivory);
    r(xx, y - h, w, 1, gilt);
    for (let j = 3; j < h - 3; j += 3) {
      r(xx + 1, y - h + j, w - 3, 1, j === 3 ? t[1] : oak);
      d(xx + w - 2, y - h + j, cedar);
    }
  }
  r(x, y - h, 1, h, walnut);
  r(x + 2 + tab * scale, y - h - 2, 2, h + 4, t[1]);
  d(x + 3 + tab * scale, y - h - 2, t[3]);
}
function paving(b, t, k) {
  const { r, gem, d, rand } = b;
  r(0, 91, 352, 53, t.wall[1]);
  const timbered = [1, 3, 4].includes(k);
  for (let i = 0; i < 6; i++)
    for (let x = -rand(14); x < 352; ) {
      const y = 92 + i * 9,
        w = timbered ? 30 + rand(24) : 19;
      const f = timbered ? [ink, walnut, timber, cedar, straw] : t.wall;
      r(x, y, w, 8, f[2]);
      r(x + 1, y + 1, w - 3, 5, f[3], 0.64);
      r(x + 1, y, w - 4, 1, f[4], 0.72);
      if (timbered) {
        d(x + 1, y + 2, ink);
        r(x + rand(13) + 3, y + rand(3) + 2, rand(13) + 1, 1, walnut, 0.45);
      } else if (k === 5) {
        gem(x + 9, y + 3, 3, plum[1]);
        gem(x + 9, y + 3, 2, plum[3]);
        d(x + 9, y + 3, straw);
      } else {
        d(x + 3 + rand(12), y + 4, t.wall[4]);
        d(x + 2 + rand(12), y + 2, t.wall[1]);
      }
      x += w + 1;
    }
}
function stair(b, t, n) {
  const { r, d, l, oval } = b;
  wall(b, -5, -15, 153, 100, t, indigo);
  windowBox(b, 24, 17, t, indigo);
  for (const [i, c] of [ink, gilt, indigo[1], indigo[3], ink].entries()) {
    const rad = [33, 31, 29, 26, 25][i];
    oval(87, 15, rad, rad, c);
    r(87 - rad, 15, rad * 2 + 1, 32, c);
  }
  for (let i = 0; i < 9; i++) {
    const x = 64 + 5 * i;
    r(x, 5, 4, 39, i % 2 ? cedar : timber);
    d(x + 1, 10, straw);
    r(x, 25, 1, 14, oak);
  }
  for (const y of [9, 19, 35]) r(65, y, 44, 2, walnut);
  for (let x of [78, 94]) {
    oval(x, 24, 3, 3, ink);
    oval(x, 23, 2, 2, gilt);
    d(x, 23, walnut);
  }
  for (let i = 0; i < 11; i++) {
    const x = 51 - i * 4,
      w = 72 + i * 8,
      y = 39 + i * 6;
    r(x, y, w, 8, ink);
    r(x + 1, y + 1, w - 2, 5, t.wall[2]);
    r(x + 2, y, w - 5, 2, t.wall[4]);
    r(x + 6 + i * 4, y + 2, 4, 3, indigo[1]);
    d(x + 8 + i * 4, y + 2, gilt);
    if (i === 0) r(x + 8, y, w - 16, 3, lagoon[2]);
    r(x + w - 5 - (i % 6) * 7, y, 5, 1, t.wall[1]);
  }
  for (let x of [8, 166]) {
    post(b, x, 36, 72, indigo);
    light(b, x, 33, lagoon);
  }
  for (let j = 0; j < 4; j++) l(137 + j, 38, 162 + j, 89, [ink, walnut, oak, gilt][j]);
  wall(b, 281, 16, 91, 80, t, lagoon);
  windowBox(b, 316, 37, t, lagoon);
  for (let x of [271, 329]) {
    pottery(b, x, 110, lagoon);
    fronds(b, x, 91, t.palm);
  }
  basket(b, 60, 123, false);
  rolls(b, 47, 110, indigo);
  for (let [x, y, h] of [
    [234, 86, 2],
    [212, 84, 1],
    [277, 129, 3],
    [75, 133, 2],
  ]) {
    oval(x, y, 7 + h, h, azure[1]);
    oval(x - 1, y, 6 + h, h - 1, azure[2]);
    r(x - 5, y, 9, 1, p.mist);
  }
  letter(b, 63 + (n - 1) * 5, 85, lagoon);
}
function terrace(b, t, n, day) {
  const { r, d, l } = b;
  for (let x of [17, 168, 335]) post(b, x, 6, 99, lagoon);
  for (let j = 0; j < 2; j++) {
    const x = j ? 168 : 17,
      w = j ? 167 : 151;
    function height(i) {
      return 11 + Math.round((46 * i * (w - i)) / w / w);
    }
    for (let i = 0; i < w; i++) {
      r(x + i, height(i), 1, 2, walnut);
      d(x + i, height(i), straw);
    }
    for (let i = 0; i < 4; i++) {
      const a = 20 + i * 37,
        y = height(a),
        u = bindings[(i + j * 4) % 6],
        m = x + a;
      if (i === n - 5 && j === 0) {
        l(m, y, m + 4, y + 32, walnut);
        r(m - 1, y, 3, 6, gilt);
        for (let h = 0; h < 5; h++) r(m + 2 + h, y + 32 + h, 4, 1, lagoon[h]);
        continue;
      }
      const h = day ? 22 : 26;
      for (let q = -13; q < 14; q++) {
        const k = Math.round(Math.sin(q / 3) * 2),
          v = height(a + q);
        r(m + q, v + 1, 1, h + k, ink);
        r(m + q, v + 1, 1, h + k - 2, q === 0 ? oak : Math.abs(q) % 6 < 2 ? gilt : ivory);
        r(m + q, v + h + k - 6, 1, 3, u[2]);
        if (q % 4) d(m + q, v + h + k - 5, u[4]);
        if (q === -11 || q === 10) {
          r(m + q - 1, v - 3, 3, 8, walnut);
          r(m + q, v - 3, 1, 7, oak);
        }
      }
      for (let h of [-10, 3])
        for (let k = 0; k < 4; k++) r(m + h, y + 5 + k * 3, 7, 1, k === 0 ? u[1] : cedar);
    }
  }
  for (let x of [17, 168, 335]) light(b, x, 6, brick);
  for (const x of [35, 78, 274, 308]) {
    pottery(b, x, 118 + (x % 7), x > 176 ? indigo : lagoon);
    fronds(b, x, 99 + (x % 7), t.palm);
  }
  stool(b, 290, 129);
  thread(b, 288, 116, azure);
  letter(b, 292, 112, brick);
}
function loaf({ r, oval, d }, x, y, h) {
  oval(x, y + 1, 8, h, walnut);
  oval(x, y, 7, h, oak);
  oval(x - 1, y - 1, 6, h - 1, gilt);
  for (let k = -4; k < 4; k += 3) {
    r(x + k, y - 2, 2, 2, cedar);
    d(x + k, y, ivory);
  }
}
function bake(b, t, n) {
  const { r, oval, d, rand } = b;
  wall(b, -2, -16, 356, 111, t, brick);
  wall(b, -7, -6, 182, 94, t, olive);
  for (let x of [22, 145]) windowBox(b, x, 26, t, olive);
  for (let y of [33, 59, 84]) {
    r(46, y, 77, 5, ink);
    r(47, y, 74, 2, gilt);
    for (let i of [58, 82, 107]) pottery(b, i, y - 1, [brick, lagoon, olive][(i + y) % 3]);
  }
  r(196, -2, 146, 98, ink);
  r(200, 0, 137, 96, walnut);
  r(241, -8, 54, 53, t.brick[2]);
  for (let j = 0; j < 4; j++) r(237, j * 6, 63, 2, t.brick[4]);
  for (let j = 0; j < 4; j++) {
    oval(268, 77, 68 - j * 4, 58 - j * 4, [ink, t.wall[2], t.wall[3], t.brick[2]][j]);
    r(200 + j * 4, 77, 137 - j * 8, 23, [ink, t.wall[2], t.wall[3], t.brick[2]][j]);
  }
  for (let j = 0; j < 56; j++) {
    const a = (Math.PI * (j + 0.5)) / 56;
    const x = Math.round(268 + 59 * Math.cos(a)),
      y = Math.round(77 - 49 * Math.sin(a));
    b.gem(x, y, 2, j % 2 ? brick[1] : gilt);
  }
  for (let i = 0; i < 13; i++) {
    const a = (Math.PI * i) / 12;
    b.gem(
      Math.round(268 + 43 * Math.cos(a)),
      Math.round(79 - 37 * Math.sin(a)),
      8,
      i % 2 ? oak : cedar
    );
  }
  oval(268, 79, 37, 31, ink);
  r(231, 79, 75, 22, ink);
  glow(b, 269, 77, 39);
  for (let i = 0; i < 37; i++) {
    const x = 235 + rand(64),
      y = 79 + rand(10);
    d(x, y, p.red);
    r(x, y + 1, 3, 1, p.blush);
  }
  for (let x of [245, 263, 281]) loaf(b, x, 81, 3);
  r(188, 91, 160, 15, ink);
  r(189, 92, 157, 9, cedar);
  r(191, 92, 151, 2, gilt);
  light(b, 180, 55, lagoon);
  r(180, 0, 1, 51, ink);
  r(9, 91, 98, 29, ink);
  for (let j = 0; j < 4; j++) {
    r(11, 93 + 6 * j, 94, 5, cedar);
    r(14, 93 + j * 6, 87, 1, straw);
  }
  for (let x of [12, 95]) post(b, x, 105, 26, brick);
  for (let i = 0; i < 12 - (n - 9); i++) loaf(b, 22 + (i % 4) * 22, 94 + 8 * Math.floor(i / 4), 4);
  basket(b, 293, 128, false);
  loaf(b, 289, 116, 4);
  loaf(b, 298, 114, 3);
}
function tide(b, t, n) {
  const { r, d, l, oval, rand } = b;
  r(0, 60, 352, 33, t.pool[1]);
  r(0, 65, 352, 26, t.pool[2]);
  for (let i = 0; i < 150; i++) {
    const x = rand(350),
      y = 61 + rand(31);
    r(x, y, rand(13) + 3, 1, t.pool[rand(5)]);
  }
  for (let x of [5, 231]) {
    wall(b, x, 29, 118, 38, t, azure);
    for (let a of [x + 18, x + 59, x + 100]) {
      oval(a, 55, 15, 15, t.wall[0]);
      r(a - 15, 55, 31, 13, t.wall[0]);
      oval(a, 55, 12, 12, t.brick[1]);
      r(a - 12, 55, 25, 13, t.brick[1]);
      for (let i = 0; i < 7; i++) r(a - 13 + rand(6), 67 + i * 3, 11 + rand(12), 1, t.pool[1], 0.7);
      light(b, a, 51, azure);
    }
  }
  // Stop marks chipped into the post survive the high water.
  post(b, 286, 28, 86, azure);
  for (let j = 0; j < 7; j++) r(284, 44 + j * 6, 4, 2, j === n - 13 ? gilt : p.mist);
  for (let i = 0; i < 8; i++) r(280 + (i % 2), 79 + i * 2, 11, 2, i % 2 ? cedar : straw);
  for (let x of [19, 331]) {
    pottery(b, x, 113, olive);
    fronds(b, x, 94, t.palm);
  }
  for (let x of [44, 96]) {
    post(b, x, 65, 42, azure);
    light(b, x, 63, olive);
  }
  l(44, 77, 96, 81, ink);
  l(44, 76, 96, 80, straw);
  const m = 126 + 6 * (n - 13);
  l(m + 56, 77, 286, 79, walnut);
  for (let i = 0; i < 10; i++) {
    r(m + i * 2, 72 + i, 79 - 4 * i, 2, [ink, oak, gilt, cedar, timber, walnut][Math.min(5, i)]);
    d(m + 4 + i * 2, 72 + i, straw);
  }
  for (let x of [m + 18, m + 57]) post(b, x, 43, 32, azure);
  for (let i = 0; i < 50; i++) {
    const h = Math.round(9 * Math.sin(i / 16)),
      x = m + 12 + i;
    r(x, 39 + h, 1, 9, ink);
    r(x, 39 + h, 1, 7, i % 12 < 6 ? azure[3] : linen[3]);
  }
  for (let i = 0; i < 3; i++) r(m + 10 * i, 84 + 3 * i, 46, 1, t.pool[3]);
  for (let i = 0; i < 5; i++)
    oval(273, 123 - i, 14 - i, 6 - Math.floor(i / 2), i % 2 ? walnut : straw);
  oval(273, 118, 6, 2, walnut);
}
function tile(b, x, y, t, seal = false) {
  const { r, d, gem } = b;
  r(x, y, 19, 19, ink);
  r(x + 1, y + 1, 17, 17, t[1]);
  r(x + 2, y + 1, 15, 15, t[3]);
  r(x + 2, y + 1, 14, 1, t[4]);
  if (seal) {
    gem(x + 9, y + 8, 7, t[2]);
    gem(x + 9, y + 8, 5, t[0]);
    gem(x + 9, y + 8, 3, t[3]);
    d(x + 9, y + 8, ivory);
  } else for (let j = 0; j < 3; j++) r(x + 3, y + 4 + 4 * j, 8 + j * 2, 1, t[2]);
}
function tiles(b, t, n, day) {
  const { r, oval } = b;
  wall(b, -8, -5, 143, 103, t, olive);
  wall(b, 234, 11, 122, 85, t, lagoon);
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 6; i++)
      tile(b, 8 + i * 19, 7 + 23 * j, [azure, olive, brick, lagoon][(j + i) % 4], true);
    r(6, 26 + 23 * j, 119, 4, ink);
    r(7, 26 + 23 * j, 117, 1, straw);
  }
  for (let x of [14, 92]) post(b, x, 93, 36, brick);
  r(6, 86, 96, 28, ink);
  r(7, 87, 94, 24, cedar);
  r(7, 88, 92, 2, straw);
  for (let i = 0; i < 4; i++) tile(b, 15 + 22 * i, 90, ochre, i <= n - 17 - (day ? 0 : 1));
  windowBox(b, 300, 31, t, azure);
  // A clay wheel with the same tall jars as at the canal.
  oval(284, 125, 28, 6, ink);
  oval(284, 123, 23, 5, cedar);
  post(b, 284, 97, 25);
  oval(284, 102, 31, 8, ink);
  oval(284, 99, 30, 8, straw);
  oval(283, 97, 24, 6, timber);
  pottery(b, 283, 99, ochre);
  pottery(b, 320, 92, olive);
  pottery(b, 333, 100, lagoon);
  post(b, 239, 2, 99, olive);
  light(b, 239, 1, olive);
}
function stacks(b, t, n, day) {
  const { r, d, oval } = b;
  r(0, 0, 352, 95, t.wall[1]);
  for (let i = 0; i < 6; i++) {
    const x = 31 + i * 58,
      u = bindings[i];
    for (let [j, c] of [ink, t.wall[4], u[1], u[3], ink].entries()) {
      const k = 28 - j * 2;
      oval(x, 31, k, k, c);
      r(x - k, 31, 2 * k + 1, 60, c);
    }
    for (let j = 0; j < 2; j++) {
      const y = 61 + j * 23;
      r(x - 21, y, 43, 4, walnut);
      r(x - 21, y, 43, 1, gilt);
      if (j === 0) {
        const ready = i !== 5 || (n === 24 && day);
        if (ready) register(b, x, y - 4, u, 2, i % 4);
        else r(x - 10, y - 7, 20, 2, u[3], 0.48);
      } else {
        for (let k = 0; k < 6; k++) {
          const xx = x - 17 + k * 6,
            v = bindings[(k + i) % 6],
            h = 12 + 3 * (k % 2);
          r(xx, y - h, 5, h, v[2]);
          r(xx, y - h, 1, h, v[3]);
          r(xx, y - h + 2, 4, 1, gilt);
          r(xx, y - 3, 4, 1, straw);
          d(xx + 2, y - h + 5, ivory);
        }
      }
    }
    b.gem(x, 22, 8, u[2]);
    b.gem(x, 22, 6, u[1]);
    b.gem(x, 22, 3, straw);
    d(x, 22, ivory);
  }
  braid(b, 0, 88, 352, plum, indigo);
  for (let x of [60, 176, 292]) {
    r(x, 0, 1, 22, ink);
    light(b, x, 17, plum);
  }
  stool(b, 46, 126);
  register(b, 46, 114, lagoon, 2, n - 21);
  stool(b, 300, 126);
  rolls(b, 299, 114, indigo);
  thread(b, 291, 113, brick);
}
const stages = [stair, terrace, bake, tide, tiles, stacks];
export function scene({ k, book, morning }) {
  const t = morning ? sunlight : twilight,
    v = bindings[k];
  const w = workbench({ id: 'missing-day-' + k }, 'library');
  w.layer('Farah', 0, 0, 352, 144, 0, (b) => {
    sky(b, k, morning, t);
    houses(b, k, morning, t);
    parapet(b, t);
    paving(b, t, k);
    stages[k](b, t, book, morning);
    textile(b, 102, 94, 150, 45, v, linen);
    for (let [x, u] of [
      [129, v],
      [194, indigo],
    ]) {
      roll(b, x, 114, u, 28);
      roll(b, x + 1, 108, u, 26);
    }
    stool(b, 176, 120);
    register(b, 176, 106, v, 1, (book - 1) % 4);
    if (!morning) b.r(0, 0, 352, 144, indigo[0], 0.08);
  });
  return w.extras[0].canvas;
}
