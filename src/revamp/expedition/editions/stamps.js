import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { post, flags } from '../../art/craft/canvaswork.js';
import { fronds, braid } from '../../art/craft/details.js';
import { box, brass } from '../inside/materials.js';
import { colourPairs } from '../inside/rooms.js';
import { gear } from '../inside/machinery.js';
import { worlds } from '../routes.js';

// Pressed from two inks on a little 88 x 60 slip. The border is tied to the
// issuing site and to the player's choice of light or dark paper.
function orchard(b, t, u) {
  const { r, oval, d, l } = b;
  for (const dx of [0, 9, 52]) {
    const x = 16 + dx;
    r(x, 28, 4, 18, p.walnut);
    l(x, 37, x - 3, 28, p.timber);
    for (const j of [-4, 5, 1]) {
      const y = 23 + Math.abs(j) * 2;
      oval(x + j, y, 7, 9, t[0]);
      oval(x + j, y - 1, 6, 7, t[2]);
      oval(x + j - 1, y - 3, 4, 4, t[3]);
      oval(x + j + 3, y - 1, 2, 2, u[2]);
      d(x + j + 2, y - 2, p.straw);
    }
  }
  box(b, 31, 19, 23, 25, brass);
  for (let j = 0; j < 6; j++) {
    r(29 + j, 18 - j, 27 - j * 2, 2, u[0]);
    r(30 + j, 18 - j, 25 - j * 2, 1, u[3]);
  }
  box(b, 35, 23, 10, 13, t);
  r(37, 25, 5, 6, p.sky);
  gear(b, 49, 35, 11, u, brass, 0.28);
  for (let j = 0; j < 4; j++) r(24 + j, 44 + j, 35 - j * 2, 1, t[2 + (j % 3)]);
}
function basket(b, t, u) {
  const { r, l, oval, d } = b;
  for (let j of [-1, 1]) {
    const x = 44 + 26 * j;
    l(x, 42, x + j * 2, 19, t[1]);
    l(x, 42, x - j * 2, 24, t[2]);
    fronds(b, x, 30, t);
    fronds(b, x, 40, u);
  }
  oval(44, 45, 21, 3, t[1]);
  for (let i = 0; i < 3; i++)
    for (let j = -15; j <= 15; j++) {
      const y = 30 - Math.round(Math.sqrt(1 - (j / 15) ** 2) * (17 - i));
      r(44 + j, y, 2, 5, [p.walnut, p.gilt, p.oak][i]);
    }
  for (let j = 0; j < 17; j++) {
    const h = Math.floor(j * 0.37);
    r(23 + h, 27 + j, 43 - h * 2, 1, p.walnut);
    for (let i = h + 1; i < 42 - h; i++)
      d(
        23 + i,
        27 + j,
        [p.oak, p.timber, p.gilt, p.cedar, p.timber][(i + Math.floor(j / 2) * 2) % 5]
      );
  }
  braid(b, 23, 25, 43, t, u);
}
function lantern(b, t, u) {
  const { r, l, gem } = b;
  for (const x of [16, 72]) {
    gem(x, 35, 4, t[1]);
    gem(x, 35, 2, t[3]);
    l(x, 39, x, 45, u[1]);
  }
  for (const x of [24, 64]) post(b, x, 17, 30, u);
  braid(b, 21, 14, 46, t, u);
  r(43, 18, 3, 9, p.walnut);
  gem(44, 31, 13, u[0]);
  gem(44, 31, 11, t[2]);
  box(b, 34, 25, 21, 15, t);
  r(37, 27, 15, 10, p.straw);
  r(39, 27, 11, 10, p.gilt);
  gem(44, 32, 4, p.ivory);
  for (let x of [40, 48]) r(x, 25, 1, 15, p.timber);
  r(41, 44, 7, 3, t[1]);
  r(40, 47, 9, 1, p.walnut);
}
function cable(b, t, u) {
  const { r, l, d, oval } = b;
  for (let x of [30, 46, 58]) {
    for (let i = 0; i < 22; i++) {
      r(x - i, 23 + i, 2 * i, 1, t[1]);
      r(x - i, 23 + i, i, 1, t[3]);
      if (i < 9) r(x - i, 23 + i, 2 * i, 1, p.frost);
    }
  }
  l(11, 28, 75, 11, p.straw);
  l(11, 30, 75, 13, t[0]);
  for (let x of [42, 51]) {
    const y = x === 42 ? 20 : 18;
    oval(x, y, 3, 3, u[0]);
    oval(x, y, 2, 2, p.straw);
    l(x, y, 47, 26, t[0]);
  }
  box(b, 33, 25, 28, 18, u);
  braid(b, 31, 22, 32, t, u);
  for (let x of [36, 44, 52]) {
    r(x, 30, 6, 7, t[0]);
    r(x, 30, 5, 6, p.sky);
    l(x + 1, 34, x + 3, 30, p.mist);
    d(x, 39, p.straw);
  }
}
function boat(b, t, u) {
  const { r, l, d } = b;
  r(43, 11, 2, 29, p.timber);
  r(45, 12, 8, 4, u[2]);
  for (let j = 0; j < 19; j++) {
    r(42 - j, 15 + j, j, 1, t[0]);
    if (j >= 3) r(44 - j, 15 + j, j - 3, 1, p.ivory);
    r(46, 15 + j, j, 1, t[1]);
    if (j >= 3) r(47, 15 + j, j - 3, 1, j % 4 ? u[3] : u[4]);
  }
  for (let j = 0; j < 8; j++) {
    r(19 + j, 37 + j, 51 - 2 * j, 1, p.walnut);
    r(21 + j, 37 + j, 47 - 2 * j, 1, j % 2 ? p.oak : p.timber);
  }
  l(19, 36, 15, 32, p.walnut);
  l(69, 36, 74, 31, p.walnut);
  for (let j = 0; j < 20; j++) {
    const x = 12 + j * 3;
    d(x, 44 + (j % 3), p.mist);
    r(x + 2, 46 + (j % 3), 4, 1, t[2]);
  }
}
function kiln(b, t, u) {
  const { r, oval, gem, d } = b;
  for (let i = 0; i < 3; i++) {
    const x = 20 + 23 * i,
      y = i === 1 ? 43 : 46,
      h = i === 1 ? 17 : 10;
    const tone = i === 1 ? t : u;
    oval(x, y, 9, 2, tone[0]);
    box(b, x - 6, y - 6, 13, 6, tone);
    oval(x, y - h, 10, h - 2, tone[0]);
    oval(x, y - h - 1, 9, h - 3, tone[2]);
    oval(x - 4, y - h - 3, 3, h - 7, tone[3]);
    box(b, x - 6, y - h * 2, 13, 6, tone);
    r(x - 4, y - h * 2 + 1, 9, 2, tone[0]);
    for (let j = -1; j < 2; j++) {
      gem(x + j * 5, y - h + 1, 2, tone[1]);
      d(x + j * 5, y - h, p.ivory);
    }
  }
}
function harvest(b, t, u) {
  const { r, l, d, oval } = b;
  for (let k = 0; k < 13; k++) {
    const x = 14 + k * 5,
      dx = 44 - x,
      y = 18 + Math.round(Math.abs(dx) / 6);
    l(x, y, 44 + Math.round(-dx / 7), 45, p.oak);
    l(x - 1, y, 43 + Math.round(-dx / 7), 46, p.gilt);
    for (let j = 0; j < 6; j++) {
      const a = x + Math.round((j * dx) / 36),
        s = y + 2 * j - 5;
      oval(a + (j % 2 ? -1 : 1), s, 2, 3, p.walnut);
      oval(a + (j % 2 ? -1 : 1), s, 1, 2, p.oak);
      d(a, s - 1, p.gilt);
    }
  }
  braid(b, 33, 34, 23, u, t);
  r(38, 42, 14, 2, p.cedar);
}
function mirror(b, t, u) {
  const { r, oval, l, gem, d } = b;
  for (let i = 0; i < 7; i++) r(26 + i, 44 - i, 37 - i * 2, 1, i % 2 ? t[1] : t[3]);
  for (let [j, c] of [t[0], t[2], t[4], p.straw, t[1], p.sky].entries())
    oval(44, 26, 14 - j, 16 - j, c);
  for (let j = 0; j < 5; j++) l(39 + j, 30, 45 + j, 19, j % 2 ? p.sky : p.mist);
  for (let side of [-1, 1]) {
    const x = 44 + side * 21;
    gem(x, 31, 6, u[1]);
    gem(x, 31, 4, u[3]);
    gem(x, 31, 2, p.ivory);
    d(x, 26, p.gilt);
    l(x, 38, x, 43, p.walnut);
  }
}
function kite(b, t, u) {
  const { r, l, d, gem, oval } = b;
  for (let k = 0; k < 4; k++) oval(22 + 16 * k, k % 2 ? 15 : 33, 10, 3, p.ivory);
  for (let j = 0; j < 27; j++) {
    const w = j < 10 ? j : Math.round((26 - j) * 0.65);
    r(43 - w, 11 + j, 2 * w + 3, 1, t[0]);
    r(44 - w, 11 + j, w, 1, j < 10 ? u[3] : t[3]);
    r(45, 11 + j, w, 1, j < 10 ? t[2] : u[2]);
  }
  l(33, 21, 55, 21, p.gilt);
  for (let i = 0; i < 25; i++) {
    const x = 44 + i,
      y = 37 + Math.round(i / 4 + 3 * Math.sin(i / 5));
    d(x, y, p.walnut);
    if (i % 7 === 4) gem(x, y, 2, i % 2 ? t[2] : u[2]);
  }
}
function seating(b, t, u) {
  const { r, l } = b;
  flags(b, 15, 12, 59, 4, u, t);
  for (let x of [25, 45]) {
    box(b, x, 23, 19, 16, t);
    for (let i = 0; i < 3; i++) r(x + 4 + i * 4, 26, 2, 8, u[4]);
    for (let i of [1, 15]) {
      l(x + i, 37, x + i - 1, 45, p.walnut);
      l(x + i + 1, 37, x + i, 45, p.cedar);
    }
    braid(b, x - 1, 34, 21, u, t);
  }
}
function station(b, t, u) {
  const { oval, l, d, r } = b;
  for (let i = 0; i < 2; i++) post(b, 22 + i * 44, 19, 28, t);
  braid(b, 16, 14, 56, t, u);
  for (let [i, k] of [p.walnut, p.gilt, u[1], u[3], p.walnut, p.ivory].entries())
    oval(44, 29, 15 - i, 15 - i, k);
  for (let j = 0; j < 12; j++) {
    const angle = (Math.PI * j) / 6;
    r(43 + 9 * Math.sin(angle), 28 + 9 * Math.cos(angle), 2, 2, p.timber);
  }
  l(44, 29, 44, 22, t[1]);
  l(44, 29, 49, 33, t[0]);
  d(44, 29, u[3]);
}
function windows(b, t, u) {
  const { r, l, oval, d } = b;
  for (let j = 0; j < 2; j++) {
    const x = 30 + j * 28,
      ink = j ? t : u;
    oval(x, 23, 12, 12, ink[0]);
    r(x - 12, 23, 25, 22, ink[0]);
    oval(x, 23, 10, 10, ink[2]);
    r(x - 10, 23, 21, 19, ink[2]);
    oval(x + 3, 21, 7, 7, j ? p.mist : p.straw);
    l(x - 10, 27, x + 10, 18, ink[1]);
    r(x - 8, 35, 16, 2, ink[1]);
    d(x - 5, 18, p.ivory);
    for (let k = 0; k < 3; k++) r(x - 6 + 6 * k, 33, 1, 8, p.straw);
  }
}
const paint = [
  orchard,
  basket,
  lantern,
  cable,
  boat,
  kiln,
  harvest,
  mirror,
  kite,
  seating,
  station,
  windows,
];
export function stamp(site, border) {
  const c = worlds[site.world].c;
  const [t, u] = colourPairs[c].map((hue) => threads[hue]);
  const w = workbench(site, 'library');
  w.layer('Print ' + c, 0, 0, 88, 60, 0, (b) => {
    const { r, d, gem, rand } = b;
    for (let [n, k] of [
      p.walnut,
      brass[3],
      p.ivory,
      border ? u[1] : t[1],
      border ? u[2] : t[3],
      p.straw,
    ].entries()) {
      r(n, n, 88 - 2 * n, 60 - 2 * n, k);
    }
    r(7, 7, 74, 45, border ? t[1] : p.ivory);
    for (let i = 0; i < 160; i++) d(8 + rand(72), 8 + rand(42), p.oak, 0.23);
    for (let i = 0; i < 13; i++) {
      const x = 8 + 6 * i;
      r(x - 1, 2, 3, 3, border ? u[1] : t[1]);
      d(x, 3, p.gilt);
      r(x - 2, 53, 4, 2, rand(2) ? t[1] : u[2]);
    }
    for (let x of [5, 82])
      for (let y of [6, 53]) {
        gem(x, y, 4, t[0]);
        gem(x, y, 3, u[3]);
        gem(x, y, 1, p.straw);
      }
    paint[c](b, t, u);
  });
  return w.extras[0].canvas;
}
