// A different room for each set of four hearings. Only the story's
// landmark and its ground are authored here. The listener's place at the
// table, the colour switch and the traveller's clothes remain shared.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid } from '../../art/craft/details.js';
import { sitting } from './twilight.js';
import { folio } from './folio.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, lagoon, indigo, olive } = threads;
const dusk = {
  ...sitting.twilight,
  marble: ['#251936', '#483052', '#82547e', '#bb7d88', '#ffd397'],
  plaster: ['#351b39', '#75374c', '#ac5256', '#e5936b', '#ffc48a'],
  tree: ['#121c31', '#153c48', '#186356', '#35846b', '#82b94d'],
};
const morning = {
  ...sitting.sunlight,
  marble: ['#392541', '#745077', '#b07a7b', '#f6b47c', '#fff3ba'],
  plaster: ['#5d263a', '#954337', '#da7e4b', '#ffba72', '#fff3b0'],
  tree: olive,
};
export function session(id, person, stages, colours, sealed = false) {
  return folio(
    id,
    person,
    stages.map(([name, draw, floor, rect], k) => [
      name,
      (b, _, j, day, n) => {
        const t = day ? morning : dusk;
        sitting.sky(b, k, day, t);
        sitting.houses(b, k, day, t);
        paving(b, t, colours[k], floor);
        draw(b, t, j, day, n);
      },
      floor,
      rect,
    ]),
    { hills: true, mats: colours, trim: lagoon, sealed }
  );
}
function paving(b, t, v, floor) {
  const { r, d, gem, rand } = b,
    m = t.marble;
  if (floor === 'sand') {
    r(0, 67, 352, 34, t.wall[3]);
    for (let i = 0; i < 135; i++) {
      const x = rand(351),
        y = 67 + rand(32);
      r(x, y, rand(9) + 2, 1, t.wall[2], 0.45);
      d(x + 1, y + 1, t.wall[4]);
    }
    return;
  }
  if (floor === 'wood') {
    r(0, 70, 352, 20, walnut);
    for (let j = 0; j < 2; j++)
      for (let x = -j * 21; x < 352; x += 42) {
        r(x, 70 + 10 * j, 41, 9, cedar);
        r(x + 1, 71 + 10 * j, 36, 2, oak);
        d(x + 4, 76 + 10 * j, timber);
      }
    return;
  }
  r(0, 64, 352, 80, m[1]);
  for (let j = 0; j < 10; j++)
    for (let x = -14 * (j % 2); x < 352; x += 28) {
      let y = 64 + 8 * j;
      r(x, y, 27, 7, m[3]);
      r(x, y, 27, 1, m[4]);
      r(x + 25, y, 2, 7, m[2], 0.6);
      r(x + rand(13), y + 2 + rand(3), rand(6) + 1, 1, m[2], 0.35);
      if (floor === 'inlay') {
        gem(x + 13, y + 3, 3, v[1]);
        gem(x + 13, y + 3, 2, v[3]);
        d(x + 13, y + 3, ivory);
      }
    }
  braid(b, 0, 86, 352, v, indigo);
}
export function masonry(b, t, x, y, w, h, v = t.plaster) {
  const { r, d, rand } = b;
  r(x, y, w, h, v[1]);
  for (let j = 0; j < h; j += 9) {
    for (let i = -(j % 2) * 9; i < w; i += 19) {
      let left = Math.max(0, i),
        ww = Math.min(i + 18, w) - left,
        hh = Math.min(8, h - j);
      if (ww < 1) continue;
      r(x + left, y + j, ww, hh, v[rand(5) ? 3 : 2]);
      r(x + left, y + j, ww, 1, v[4], 0.47);
      r(x + left, y + j, 1, hh, v[1], 0.25);
      for (let k = 0; k < 3; k++) d(x + left + rand(ww), y + j + rand(hh), v[1 + rand(4)], 0.46);
    }
  }
  r(x, y, w, 3, v[0], 0.5);
  r(x, y + h - 4, w, 3, v[2]);
  r(x + 1, y + h - 4, w - 2, 1, v[4]);
}
export function column(b, t, x, y, h, v) {
  const { r, d, oval, gem } = b,
    m = t.marble;
  oval(x + 2, y, 13, 3, shade, 0.33);
  const top = y - h;
  r(x - 6, top, 13, h, m[0]);
  r(x - 5, top, 11, h - 4, m[2]);
  r(x - 4, top, 7, h - 5, m[3]);
  r(x - 2, top, 2, h - 5, m[4]);
  for (let [dy, w] of [
    [0, 10],
    [4, 8],
    [h - 9, 8],
    [h - 5, 10],
  ]) {
    r(x - w, top + dy, 2 * w + 1, 5, m[0]);
    r(x - w + 1, top + dy + 1, 2 * w - 1, 3, m[2]);
    r(x - w + 1, top + dy + 1, w + 4, 1, m[4]);
  }
  for (let yy of [top + 11, y - 14]) {
    r(x - 7, yy, 15, 4, v[1]);
    r(x - 7, yy, 15, 1, v[3]);
    gem(x, yy + 1, 2, gilt);
    d(x, yy + 1, v[1]);
  }
}
// Recesses are drawn in stepped concentric bands to keep the lintel
// silhouette readable on small screens.
export function pointed(b, x, y, w, h, v, inner = shade) {
  const { r, gem } = b;
  for (let [i, c] of [ink, v[3], gilt, v[1], inner].entries()) {
    let depth = [0, 1, 3, 4, 7][i],
      rad = w - depth;
    const top = y - h + depth;
    for (let j = 0; j < h - depth; j++) {
      const u = Math.min(1, j / (rad * 1.04)),
        a = Math.max(1, Math.round(rad * (1 - Math.pow(1 - u, 1.95))));
      r(x - a, top + j, 2 * a + 1, 1, c);
    }
  }
  gem(x, y - h + 2, 3, gilt);
  gem(x, y - h + 2, 1, v[2]);
}
export function seat(b, x, y, v, high = false) {
  const { r, d, gem } = b,
    h = high ? 31 : 20;
  b.oval(x + 1, y + 1, 14, 3, shade, 0.44);
  for (let a of [x - 10, x + 7]) {
    r(a, y - h, 4, h, ink);
    r(a + 1, y - h, 2, h - 1, cedar);
    d(a + 1, y - h, gilt);
  }
  r(x - 10, y - h + 1, 20, h - 12, walnut);
  r(x - 7, y - h + 2, 15, h - 14, v[1]);
  r(x - 6, y - h + 2, 13, 2, v[3]);
  if (high) {
    gem(x, y - h + 9, 5, v[2]);
    gem(x, y - h + 9, 3, v[4]);
    d(x, y - h + 9, v[1]);
  }
  r(x - 12, y - 11, 25, 7, ink);
  r(x - 11, y - 11, 23, 5, oak);
  r(x - 10, y - 5, 21, 1, timber);
  r(x - 10, y - 12, 21, 4, v[2]);
  r(x - 9, y - 12, 19, 1, v[4]);
  r(x - 10, y - 9, 21, 1, v[1]);
  for (let i = -8; i <= 8; i += 4) d(x + i, y - 8, gilt);
}
export function potTree(b, t, x, y, h, v, fruit = false) {
  const { r, d, oval, rand, l } = b,
    m = t.tree;
  oval(x + 3, y, 18, 4, shade, 0.34);
  r(x - 9, y - 13, 19, 13, ink);
  r(x - 8, y - 12, 17, 11, v[1]);
  r(x - 7, y - 10, 12, 7, v[2]);
  r(x - 11, y - 15, 23, 5, v[0]);
  r(x - 10, y - 13, 21, 2, v[3]);
  r(x - 5, y - 8, 7, 1, gilt);
  r(x - 2, y - h + 2, 5, h - 16, walnut);
  r(x - 1, y - h + 4, 2, h - 19, oak);
  for (let j of [-1, 1]) l(x, y - 20, x + 13 * j, y - h + 6, walnut);
  for (let [dx, dy, a] of [
    [-11, 5, 11],
    [12, 5, 11],
    [-4, -1, 15],
    [5, -5, 10],
  ]) {
    oval(x + dx, y - h + dy, a, a - 1, m[0]);
    oval(x + dx, y - h + dy - 1, a - 1, a - 2, m[1]);
    oval(x + dx - 2, y - h + dy - 4, a - 3, a - 5, m[2]);
    for (let i = 0; i < 11; i++) {
      const xx = x + dx + rand(a + 3) - a / 2 - 1,
        yy = y - h + dy + rand(a + 1) - a / 2 - 4;
      r(xx, yy, rand(4) + 1, 2, m[2 + rand(2)]);
      d(xx, yy - 1, m[4]);
      if (fruit && i === 10) {
        oval(xx, yy + 3, 2, 2, oak);
        r(xx - 1, yy + 2, 3, 3, gilt);
        d(xx - 1, yy + 2, ivory);
      }
    }
  }
}
export function ceiling(b, t, v, y = 0) {
  const { r, d } = b;
  r(0, 0, 352, y + 14, t.marble[0]);
  for (let x = -4; x < 352; x += 13) {
    r(x, 0, 12, y + 9, v[1]);
    r(x + 1, 0, 9, y + 5, v[2]);
    r(x + 1, y + 2, 10, 1, gilt);
    d(x + 6, y + 5, v[4]);
    r(x + 1, y + 8, 7, 3, t.marble[1]);
  }
  braid(b, 0, y + 8, 352, v, brick);
}
export function hanging(b, x, y, h, v) {
  const { r, l, gem, d } = b;
  r(x, y, 1, h - 11, gilt);
  for (let j of [-1, 1]) l(x, y + h - 18, x + j * 5, y + h - 12, walnut);
  gem(x, y + h - 8, 8, ink);
  gem(x, y + h - 8, 7, v[2]);
  gem(x, y + h - 8, 5, gilt);
  r(x - 4, y + h - 12, 9, 9, ink);
  r(x - 3, y + h - 11, 7, 7, straw);
  r(x - 2, y + h - 10, 4, 6, ivory);
  r(x, y + h - 12, 1, 10, timber);
  d(x, y + h, gilt);
  sitting.glow(b, x, y + h - 8, 20);
}
