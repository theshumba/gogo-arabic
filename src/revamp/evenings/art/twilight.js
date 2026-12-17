// A native 22 by 9 tile strip. The frame always ends below the players'
// feet so dialogue and the slate can live outside the painting.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { braid, textile, fronds, thread, letter } from '../../art/craft/details.js';
import { flysheet, post, ochre, hemp } from '../../art/craft/canvaswork.js';
import { cupola } from '../../art/craft/stone.js';
import { drawPerson, traveller } from '../../character/traveller.js';
import { CAST_URL } from '../../shell/looks.js';

const ink = p.ink;
const twilight = {
  sky: ['#141835', '#282557', '#3e3581', '#704c89', '#ae6476', '#f08b57', '#ffc166'],
  dunes: ['#764163', '#573362', '#382753'],
  brick: ['#271932', '#4b2542', '#7d3e50', '#c56b50', '#ffbf68'],
  wall: ['#372047', '#723451', '#a54e58', '#d68161', '#ffd78f'],
  palm: ['#161931', '#173348', '#1e5753', '#328474', '#75a858'],
  pool: ['#1c2950', '#14466b', '#267f93', '#5cdddb', '#d1ffeb'],
};
const sunlight = {
  sky: ['#318ac0', '#44abcd', '#70c9d5', '#98dbd9', '#c7e5cd', '#ffde98', '#fff3bc'],
  dunes: ['#e9a071', '#cf785a', '#a25650'],
  brick: ['#52223b', '#853345', '#c45642', '#ea8952', '#ffcc73'],
  wall: ['#783c3b', '#ad573b', '#d4804d', '#efad65', '#ffe29f'],
  palm: threads.olive,
  pool: threads.lagoon,
};
const plum = threads.plum,
  red = threads.brick,
  blue = threads.azure,
  green = threads.olive;
const arts = ['roof', 'falls', 'loom', 'oven', 'gate', 'orchard'];
const threadwork = [red, threads.lagoon, plum, green, blue, threads.pine];
export const motifs = [
  'roof',
  'orchard',
  'falls',
  'gate',
  'loom',
  'gate',
  'gate',
  'roof',
  'falls',
  'roof',
  'loom',
  'oven',
  'gate',
  'falls',
  'roof',
  'roof',
  'roof',
  'loom',
  'oven',
  'orchard',
  'roof',
  'orchard',
  'orchard',
  'gate',
];
const rowFor = [
  9, 19, 10, 19, 12, 11, 23, 6, 4, 8, 15, 66, 9, 17, 28, 21, 142, 12, 87, 27, 5, 142, 142, 5,
];
const teller = [7, 11, 7, 24, 5, 7, 20, 1, 3, 11, 12, 2, 10, 19, 23, 20, 7, 4, 8, 19, 6, 7, 11, 1];
const glow = (b, x, y, n) => {
  for (let k = n; k > 0; k -= 3) b.oval(x, y, k, Math.max(1, Math.floor(k * 0.85)), p.straw, 0.07);
};
function light(b, x, y, t) {
  const { r, gem, d } = b;
  glow(b, x, y, 20);
  r(x - 3, y - 5, 7, 11, ink);
  r(x - 2, y - 4, 5, 9, p.straw);
  gem(x, y, 2, p.ivory);
  r(x - 4, y - 5, 9, 2, t[1]);
  r(x - 4, y + 4, 9, 2, t[1]);
  r(x - 2, y - 7, 5, 2, t[2]);
  d(x, y - 8, p.gilt);
}
function palm(b, x, y, h, t) {
  const { r, l, rand } = b;
  const offset = (a) => Math.round(5 * Math.sin((a / h) * 2.4));
  for (let j = 0; j < h; j++) {
    const a = x + offset(j);
    r(a - 3, y - j, 7, 1, t[0]);
    r(a - 2, y - j, 4, 1, j % 5 < 2 ? p.timber : p.walnut);
    r(a - 2, y - j, 1, 1, p.oak);
  }
  const a = x + offset(h),
    v = y - h;
  for (let i = -3; i <= 3; i++)
    for (let j = 0; j < 25; j++) {
      const xx = a + Math.round(i * j * 0.45),
        yy = v + Math.floor((j * j) / 28) - j + Math.floor(Math.abs(i) * j * 0.27) - 2;
      l(xx, yy, xx + Math.sign(i), yy + 5, t[0]);
      l(xx, yy - 1, xx, yy + 2, t[1 + ((i + 5) % 2)]);
      r(xx, yy - 2, 1, 1, t[3]);
      if (j % 3 === 1) r(xx + 1, yy + 2, 1, 2 + rand(5), t[1]);
    }
  for (let i of [-6, 6]) {
    b.oval(a + i, v + 5, 3, 5, p.walnut);
    b.oval(a + i, v + 4, 2, 4, p.cedar);
    r(a + i - 1, v + 2, 2, 2, p.straw);
  }
}
function sky(b, k, day, t) {
  const { r, d, oval, rand } = b;
  for (let j = 0; j < 7; j++) {
    const y = j * 9;
    r(0, y, 352, 9, t.sky[j]);
    if (j)
      for (let i = 0; i < 110; i++)
        r(rand(352), y + rand(4) - 1, rand(5) + 1, 1, t.sky[j - 1], 0.78);
  }
  if (!day)
    for (let i = 0; i < 70; i++) {
      const x = rand(351),
        y = rand(44);
      d(x, y, p.mist);
      if (i % 9 === 0) {
        r(x - 1, y, 3, 1, p.gilt);
        r(x, y - 1, 1, 3, p.ivory);
      }
    }
  const sun = [215, 195, 105, 195, 154, 168][k];
  const y = k === 1 ? 34 : 21;
  glow(b, sun, y, 26);
  oval(sun, y, 11, 11, day ? p.gilt : p.ivory);
  if (!day) {
    oval(sun - 5, y - 5, 2, 3, p.straw, 0.44);
    oval(sun + 3, y + 2, 3, 2, p.straw, 0.33);
  }
  for (let i = 0; i < 8; i++) {
    const x = rand(342),
      y = 15 + rand(25),
      w = 24 + rand(36);
    r(x - 4, y, w, 1, p.frost, 0.45);
    r(x + 11, y - 2, w * 0.55, 2, p.frost, 0.3);
  }
  for (let j = 0; j < 3; j++)
    for (let x = 0; x < 352; x++) {
      const h =
        44 + j * 8 + Math.round(Math.sin(x * 0.053 + j + k) * 6 + Math.sin(x * 0.031 + k * j) * 4);
      r(x, h, 1, 80 - h, t.dunes[j]);
      if (j === 1) d(x, h, p.gilt, 0.45);
    }
}
function houses(b, k, day, t) {
  const { r, d, rand } = b;
  for (let x = -3; x < 352; ) {
    const w = 18 + rand(16),
      y = 41 + rand(21),
      wall = t.brick;
    r(x, y, w, 81 - y, wall[0]);
    r(x + 1, y + 1, w - 3, 80 - y, wall[2]);
    r(x + w - 6, y, 6, 81 - y, wall[1]);
    r(x - 1, y, w + 1, 2, wall[4]);
    if (rand(3) === 1) cupola(b, x + Math.floor(w * 0.42), y, 8, day ? blue : plum, t.wall);
    for (let j = 0; j < 3; j++) {
      const a = x + 4 + j * 6;
      if (a >= x + w - 6) continue;
      r(a, y + 5, 4, 7, wall[0]);
      if (!day && rand(5)) r(a + 1, y + 6, 2, 5, p.straw);
      d(a, y + 11, wall[3]);
      r(a, y + 15, 3, 2, wall[1]);
    }
    x += w;
  }
  for (let x of [20, 79 + k * 6, 235 + k * 15, 337]) {
    r(x, 49, 2, 31, t.palm[0]);
    fronds(b, x, 48, t.palm);
  }
}
function parapet(b, t) {
  const { r, d, rand } = b;
  r(0, 69, 352, 24, t.wall[1]);
  r(0, 70, 352, 21, t.wall[2]);
  r(0, 70, 352, 6, t.wall[1]);
  r(0, 68, 352, 3, t.wall[4]);
  for (let x = 3; x < 352; x += 15) {
    r(x, 78, 7, 10, t.wall[1]);
    r(x + 1, 78, 5, 9, t.wall[0]);
    r(x + 1, 82, 5, 2, t.wall[2]);
    d(x + 1, 87, t.wall[3]);
    r(x + 8, 67, 1, 4, t.wall[2]);
    r(x - 2, 69, 5, 1, p.ivory, 0.7);
  }
  for (let i = 0; i < 40; i++) d(rand(352), 73 + rand(14), t.wall[3], 0.7);
}
function floor(b, k, t, u) {
  const { r, d, rand } = b;
  r(0, 91, 352, 53, t.wall[2]);
  for (let y = 91; y < 144; y += 8)
    for (let x = y % 16 < 8 ? -8 : 0; x < 352; x += 16) {
      r(x, y, 16, 1, t.wall[1]);
      r(x, y + 1, 1, 7, t.wall[1]);
      r(x + 1, y + 1, 15, 6, t.wall[3], 0.36);
      r(x + 1, y + 1, 9, 1, t.wall[3]);
      d(x + 2 + rand(12), y + rand(6), t.wall[4], 0.36);
    }
  r(0, 91, 352, 6, ink, 0.28);
  r(0, 91, 352, 2, ink, 0.48);
  textile(b, 106, 99, 140, 39, u, k % 2 ? red : blue);
  for (let x of [100, 252]) {
    r(x - 2, 103, 5, 25, t.wall[0]);
    r(x - 1, 103, 3, 25, p.straw);
    r(x, 105, 1, 21, u[2]);
  }
}
function pier(b, x, t, u) {
  const { r, d } = b;
  r(x - 7, 20, 15, 79, ink);
  for (let j = 0; j < 4; j++) r(x - 6 + j, 21, 13 - 3 * j, 75, t.wall[1 + j]);
  for (let y of [20, 84, 94]) {
    r(x - 10, y, 21, 6, ink);
    r(x - 9, y + 1, 19, 4, u[1]);
    r(x - 8, y + 1, 17, 1, u[4]);
    r(x - 7, y + 3, 15, 1, u[2]);
    d(x - 1, y + 2, p.ivory);
  }
}
function wall(b, x, y, w, h, t, u) {
  const { r, d, rand } = b;
  r(x, y, w, h, t.wall[0]);
  r(x + 2, y + 2, w - 4, h - 4, t.wall[2]);
  r(x + 5, y + 3, w - 12, h - 7, t.wall[3]);
  for (let j = 0; j < 70; j++) {
    const a = x + rand(w - 10) + 3,
      v = y + rand(h - 4);
    r(a, v, 3 + rand(4), 2, t.wall[1], 0.25);
    d(a, v, t.wall[4]);
  }
  braid(b, x, y + 4, w, u, red);
  r(x, y + h - 6, w, 3, t.wall[1]);
}
function windowBox(b, x, y, t, u) {
  const { r, d, oval } = b;
  oval(x, y, 15, 15, t.wall[0]);
  r(x - 15, y, 31, 29, t.wall[0]);
  oval(x, y - 1, 12, 12, u[4]);
  r(x - 12, y, 25, 27, u[4]);
  oval(x, y, 10, 11, ink);
  r(x - 10, y, 21, 25, ink);
  for (let dx = -8; dx <= 8; dx += 4) {
    for (let j = 0; j < 4; j++) r(x + dx, y - 3 + j * 7, 3, 6, j === 2 ? u[2] : t.brick[3]);
    d(x + dx, y + 1, p.ivory);
  }
  r(x - 18, y + 25, 37, 4, p.walnut);
  r(x - 18, y + 25, 37, 1, p.straw);
  r(x - 3, y - 12, 7, 5, u[2]);
  b.gem(x, y - 10, 2, p.ivory);
}
function water(b, t) {
  const { r, l, oval, d, rand } = b;
  for (let side of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const x = 176 + side * (95 + i * 15),
        y = 25 + rand(24);
      r(x - 12, y, 25, 70, t.brick[1]);
      r(x - 11, y - 1, 19, 70, t.brick[2]);
      r(x - 9, y - 1, 7, 63, t.brick[3]);
      for (let j = 0; j < 4; j++) r(x - 9, y + j * 3, 19, 1, t.wall[4], 0.42);
    }
  r(0, 64, 352, 27, t.pool[1]);
  r(0, 65, 352, 22, t.pool[2]);
  for (let i = 0; i < 90; i++) r(rand(350), 65 + rand(24), 6 + rand(12), 1, t.pool[rand(5)]);
  for (let [x, w] of [
    [64, 19],
    [273, 27],
    [300, 8],
  ]) {
    for (let k = 0; k < w; k++) {
      const y = 27 + rand(4);
      l(x + k, y, x + k - 2, 72, t.pool[2 + rand(3)]);
      r(x + k, y, 1, 2, p.frost);
      d(x + k, 71, p.ivory);
    }
    oval(x + w / 2, 72, w, 3, t.pool[4]);
    oval(x + w / 2 + 3, 73, w - 5, 2, t.pool[2]);
  }
  for (let i = 0; i < 12; i++) {
    const x = rand(350),
      y = 74 + rand(16);
    oval(x, y, 7, 2, green[1]);
    oval(x, y - 1, 6, 2, green[3]);
    if (i % 4 === 0) b.gem(x, y - 4, 3, p.blush);
  }
}
function pottery(b, x, y, t) {
  const { r, oval } = b;
  oval(x, y, 11, 2, ink, 0.5);
  oval(x, y - 7, 9, 8, t[0]);
  oval(x, y - 7, 8, 7, t[1]);
  oval(x - 1, y - 7, 6, 7, t[2]);
  r(x - 5, y - 18, 11, 7, t[0]);
  r(x - 3, y - 16, 6, 6, t[2]);
  r(x - 6, y - 19, 13, 2, t[4]);
  r(x - 8, y - 7, 17, 2, t[3]);
}
function roll(b, x, y, t, w) {
  const { r, d, gem } = b;
  r(x, y, w, 10, t[0]);
  r(x + 1, y, w - 2, 8, t[2]);
  r(x + 1, y + 1, w - 3, 2, t[3]);
  for (let j = x + 5; j < x + w - 1; j += 8) {
    gem(j, y + 4, 3, t[0]);
    d(j, y + 4, t[4]);
  }
}
function basket(b, x, y, fruit) {
  const { r, d, oval, rand } = b;
  oval(x, y, 16, 3, ink, 0.45);
  r(x - 12, y - 9, 24, 9, p.walnut);
  r(x - 10, y - 10, 20, 8, p.cedar);
  for (let j = -10; j < 10; j += 3) r(x + j, y - 8, 2, 6, p.oak);
  oval(x, y - 10, 13, 4, p.straw);
  oval(x, y - 10, 11, 3, p.walnut);
  if (fruit) {
    for (let i = 0; i < 14; i++) {
      const a = x - 8 + rand(16),
        v = y - 17 + rand(7);
      oval(a, v, 3, 3, p.walnut);
      oval(a, v - 1, 2, 2, i % 2 ? p.timber : p.cedar);
      d(a - 1, v - 2, p.gilt);
    }
  } else
    for (let j of [-6, 0, 6]) {
      oval(x + j, y - 13, 5, 6, p.cedar);
      oval(x + j, y - 14, 4, 5, p.straw);
      r(x + j - 2, y - 16, 5, 1, p.ivory);
      r(x + j - 2, y - 13, 5, 1, p.oak);
    }
}
function stool(b, x, y) {
  const { r, oval } = b;
  oval(x, y, 19, 4, ink, 0.46);
  for (let a of [x - 15, x + 11]) {
    r(a, y - 13, 5, 14, p.walnut);
    r(a + 1, y - 10, 2, 9, p.cedar);
  }
  r(x - 19, y - 20, 38, 14, ink);
  r(x - 18, y - 19, 36, 11, p.oak);
  r(x - 17, y - 19, 34, 2, p.straw);
  r(x - 18, y - 10, 36, 3, p.cedar);
}
function pack(b, x, y, t, u) {
  const { r, oval, gem } = b;
  oval(x, y, 17, 3, p.ink, 0.34);
  r(x - 14, y - 18, 28, 18, ink);
  r(x - 13, y - 17, 26, 15, t[2]);
  r(x - 13, y - 17, 26, 5, t[3]);
  for (let a of [-8, 6]) {
    r(x + a, y - 17, 3, 15, p.walnut);
    r(x + a, y - 17, 1, 14, p.gilt);
  }
  gem(x, y - 7, 4, u[1]);
  gem(x, y - 7, 2, u[4]);
}
function scenes(b, k, t, u) {
  const { r, oval, l, gem, d, rand } = b;
  switch (k) {
    case 0:
      parapet(b, t);
      wall(b, -4, 8, 85, 84, t, u);
      windowBox(b, 33, 37, t, u);
      pier(b, 80, t, u);
      post(b, 289, 34, 62, hemp);
      post(b, 334, 37, 61, hemp);
      flysheet(b, 275, 19, 77, 22, 31, u, blue, 0);
      l(86, 23, 112, 34, p.walnut);
      l(112, 34, 153, 29, p.walnut);
      l(153, 29, 181, 16, p.walnut);
      for (let i = 0; i < 9; i++) {
        const x = 98 + i * 9,
          y = 34 - Math.round(((x - 119) / 17) ** 2);
        r(x, y, 1, 6, p.straw);
        gem(x, y + 7, 2, i % 2 ? p.gilt : blue[3]);
      }
      light(b, 319, 62, ochre);
      r(319, 38, 1, 18, p.timber);
      break;
    case 1:
      water(b, t);
      for (const x of [22, 329]) palm(b, x, 103, 70, t.palm);
      for (const x of [111, 241]) {
        pier(b, x, t, u);
        r(x - 12, 18, 25, 4, p.walnut);
        r(x - 12, 18, 25, 2, p.gilt);
      }
      for (let j = 0; j < 4; j++) {
        r(96, 11 + j * 3, 160, 4, [t.brick[1], t.brick[3], t.wall[4], t.wall[1]][j]);
      }
      for (let x of [134, 220]) {
        r(x, 23, 1, 20, p.walnut);
        light(b, x, 47, u);
      }
      break;
    case 2:
      parapet(b, t);
      wall(b, 242, 6, 110, 88, t, u);
      windowBox(b, 294, 35, t, u);
      post(b, 18, 15, 84, hemp);
      post(b, 222, 13, 86, hemp);
      l(18, 19, 222, 19, p.walnut);
      r(16, 18, 209, 2, p.oak);
      for (let i = 0; i < 6; i++) {
        const x = 26 + i * 30;
        if (i === 2 || i === 3) continue;
        const a = [u, red, blue, green][i % 4],
          h = 33 + rand(18);
        textile(b, x, 19, 24, h, a, blue);
        r(x + 3, 20, 18, 2, a[4]);
      }
      light(b, 220, 49, u);
      light(b, 259, 69, u);
      break;
    case 3:
      wall(b, 0, 0, 352, 93, t, u);
      windowBox(b, 47, 37, t, u);
      windowBox(b, 300, 37, t, u);
      oval(170, 59, 49, 45, t.brick[0]);
      r(121, 59, 99, 34, t.brick[0]);
      oval(170, 60, 46, 43, t.wall[4]);
      r(124, 59, 93, 32, t.wall[4]);
      oval(170, 62, 42, 39, t.brick[2]);
      r(128, 59, 85, 30, t.brick[2]);
      for (let j = -3; j <= 3; j++) {
        const a = (j * Math.PI) / 8;
        l(
          170 + 43 * Math.sin(a),
          60 - 40 * Math.cos(a),
          170 + 48 * Math.sin(a),
          60 - 45 * Math.cos(a),
          t.brick[0]
        );
      }
      oval(170, 69, 30, 25, ink);
      r(140, 69, 61, 18, ink);
      glow(b, 170, 73, 34);
      for (let a = -5; a <= 5; a++) {
        const x = 170 + a * 4,
          h = rand(13) + 4;
        r(x, 83 - h, 4, h, p.blush);
        r(x + 1, 87 - h, 3, h - 4, p.straw);
        d(x, 80 - h, p.ivory);
      }
      r(135, 83, 71, 4, t.brick[0]);
      r(135, 84, 71, 2, p.oak);
      for (let x of [90, 246]) {
        r(x, 18, 2, 22, ink);
        light(b, x, 44, ochre);
        r(x - 19, 77, 38, 14, p.walnut);
        r(x - 19, 77, 38, 7, p.cedar);
        r(x - 17, 77, 34, 2, p.straw);
        for (let j = 0; j < 4; j++) {
          oval(x + j * 8 - 11, 77, 6, 4, p.timber);
          oval(x + j * 8 - 11, 76, 5, 3, p.gilt);
        }
      }
      break;
    case 4:
      for (const x of [0, 248]) {
        wall(b, x, 20, 104, 79, t, u);
        cupola(b, x + 52, 20, 18, u, t.wall);
        for (let i = 0; i < 3; i++) windowBox(b, x + 17 + i * 35, 53, t, u);
        pier(b, x < 200 ? 105 : 246, t, u);
      }
      for (let j = 0; j < 38; j++) {
        const y = 53 + j,
          w = 5 + Math.round(j * j * 0.038),
          mid = 176 + Math.round(7 * Math.sin(j * 0.18));
        r(mid - w, y, 2 * w, 1, t.wall[3]);
        r(mid - w + 2, y, 2 * w - 3, 1, t.wall[4]);
        r(mid - 1 - w, y, 2, 1, t.wall[1]);
        r(mid + w, y, 2, 1, t.wall[1]);
        r(mid + rand(w + 1) - w * 0.5, y, 2, 1, t.wall[1], 0.43);
      }
      for (let i = 0; i < 24; i++) {
        r(122 + rand(104), 87, 1, 6, t.brick[2]);
      }
      break;
    case 5:
      parapet(b, t);
      for (let x of [12, 63, 102, 256, 329]) palm(b, x, 93, 39 + rand(33), t.palm);
      for (let x of [154, 201]) {
        r(x, 66, 2, 26, t.wall[0]);
        light(b, x + 1, 65, t.wall);
      }
      break;
  }
  switch (k) {
    case 0:
      stool(b, 38, 118);
      roll(b, 26, 93, plum, 25);
      roll(b, 27, 87, u, 22);
      r(296, 91, 29, 23, p.walnut);
      r(297, 92, 27, 15, p.cedar);
      r(297, 93, 27, 2, p.straw);
      for (let i = 0; i < 3; i++) pottery(b, 300 + i * 9, 99 + i * 6, i % 2 ? blue : u);
      break;
    case 1:
      for (let x of [42, 309])
        for (let j = 0; j < 4; j++) {
          const v = 110 + rand(10),
            a = x + rand(19) - 10;
          oval(a, v, 7, 4, ink);
          oval(a, v - 2, 7, 4, t.brick[3]);
          for (let i = 0; i < 9; i++)
            l(a, v - 1, a - 11 + rand(22), v - 9 - rand(14), t.palm[1 + (i % 3)]);
          gem(a, v - 15, 3, red[3]);
          d(a, v - 15, p.ivory);
        }
      break;
    case 2:
      stool(b, 44, 124);
      stool(b, 284, 119);
      for (let j = 0; j < 4; j++) {
        thread(b, 29 + 7 * j, 100, [green, red, blue, u][j]);
        l(31 + j * 7, 103, 68, 116 + j, [p.straw, p.blush, p.sky, p.ivory][j]);
      }
      roll(b, 271, 93, green, 26);
      roll(b, 269, 87, blue, 25);
      roll(b, 86, 120, red, 16);
      break;
    case 3:
      basket(b, 48, 119, false);
      basket(b, 80, 114, false);
      stool(b, 301, 119);
      r(290, 90, 18, 16, p.walnut);
      r(292, 88, 14, 15, p.oak);
      r(292, 95, 14, 2, p.gilt);
      oval(299, 88, 9, 4, p.walnut);
      oval(299, 87, 8, 3, p.ivory);
      break;
    case 4:
      pack(b, 48, 109, red, blue);
      pack(b, 76, 108, green, red);
      pack(b, 59, 116, blue, green);
      pack(b, 280, 111, plum, green);
      basket(b, 311, 118, true);
      break;
    case 5:
      basket(b, 38, 117, true);
      basket(b, 68, 113, true);
      basket(b, 297, 123, true);
      for (let i = 0; i < 8; i++) {
        let x = 67 + rand(26),
          v = 118 + rand(12);
        oval(x, v, 3, 2, p.walnut);
        d(x, v - 1, p.gilt);
      }
      break;
  }
  for (let x of [129, 195]) {
    roll(b, x, 112, u, 27);
    roll(b, x + 1, 106, k % 2 ? red : green, 23);
  }
}
function table(b, story, day) {
  const { r, d, l, oval, gem } = b;
  oval(176, 121, 24, 4, ink, 0.55);
  for (let x of [162, 188]) r(x, 113, 3, 9, p.walnut);
  r(158, 101, 36, 15, ink);
  r(159, 102, 34, 13, p.cedar);
  r(160, 102, 32, 9, p.oak);
  r(160, 102, 32, 1, p.straw);
  r(161, 112, 29, 2, p.walnut);
  for (let x of [160, 191]) d(x, 107, p.ivory);
  const index = story - 1;
  if ([4, 9, 17].includes(index)) {
    thread(b, 170, 99, plum);
    thread(b, 178, 98, index === 9 ? blue : red);
  } else if ([0, 2, 7, 8, 13, 14, 20].includes(index)) {
    oval(176, 105, 9, 4, ink);
    oval(176, 104, 8, 4, p.straw);
    oval(176, 103, 7, 3, blue[2]);
    if (index === 8) oval(177, 102, 2, 2, p.ivory);
    if (index === 2 || index === 13) l(171, 97, 179, 106, green[2]);
  } else if ([5, 10, 11, 15, 19, 21, 22].includes(index)) {
    for (let i = 0; i < 3; i++) {
      const x = 168 + i * 8;
      oval(x, 105, 5, 3, p.cedar);
      oval(x, 104, 4, 3, index === 10 ? green[3] : p.straw);
      r(x - 2, 103, 4, 1, p.ivory);
    }
  } else letter(b, 171, 100, day ? blue : red);
  if (day && index === 4) gem(183, 103, 2, p.gilt);
}
export function composition(book, morning, row = 0) {
  const i = book - 1;
  const seats = [
    { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
    {
      role: morning ? 'Listener' : 'Teller',
      x: 208,
      y: 119,
      row: (morning ? rowFor : teller)[i],
      dir: 'left',
    },
  ];
  const k = arts.indexOf(motifs[i]);
  return { book, morning, seats, k };
}
export function scene(info) {
  const w = workbench({ id: 'evening' + info.book }, 'oasis');
  w.layer('Horizon', 0, 0, 352, 144, 0, (b) => {
    const { k, morning } = info,
      t = morning ? sunlight : twilight,
      u = threadwork[k];
    sky(b, k, morning, t);
    if (k !== 3 && k !== 4) houses(b, k, morning, t);
    floor(b, k, t, u);
    scenes(b, k, t, u);
    table(b, info.book, morning);
    if (!morning) {
      b.r(0, 0, 352, 144, plum[0], 0.16);
      glow(b, 170, 108, 23);
    }
  });
  return w.extras[0].canvas;
}
export async function castArt() {
  const image = new Image();
  image.src = CAST_URL;
  await image.decode();
  return image;
}
export function paint(canvas, background, art, seats) {
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(background, 0, 0);
  for (const a of seats) {
    const who = a.role === 'Traveller' ? traveller(a.row) : a.row;
    g.fillStyle = p.shade;
    g.fillRect(a.x - 6, a.y - 2, 12, 3);
    if (art) drawPerson(g, art, who, a.x - 8, a.y - 24, a.dir);
  }
}
// Shared native brushes for the sitting places beyond the Oasis.
export const sitting = {
  pottery,
  basket,
  sky,
  houses,
  roll,
  light,
  glow,
  stool,
  wall,
  windowBox,
  parapet,
  pier,
  sunlight,
  twilight,
};
