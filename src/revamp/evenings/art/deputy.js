import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, rolls } from '../../art/craft/details.js';
import { table, sill } from './folio.js';
import { session, masonry, column, pointed, seat, potTree, ceiling, hanging } from './palaceKit.js';
const { ink, shade, walnut, timber, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine, azure } = threads;

// Wafiq sets down an important-looking bundle of red tape. In each
// telling another case arrives. Follow the tape to its proper home.
function packet(b, x, y, w, v, inked = true) {
  const { r, gem, d } = b;
  r(x + 2, y + 2, w, 6, shade, 0.23);
  r(x, y, w, 6, walnut);
  r(x + 1, y, w - 2, 5, straw);
  r(x + 1, y + 2, w - 2, 1, ivory);
  r(x + w / 2 - 1, y - 1, 4, 7, v[2]);
  r(x + w / 2, y, 1, 3, v[4]);
  if (inked) {
    gem(x + w / 2, y + 4, 3, v[1]);
    d(x + w / 2 - 1, y + 3, ivory);
  }
}
function desk(b, t, j) {
  const { r } = b;
  masonry(b, t, 0, 0, 352, 67, t.marble);
  ceiling(b, t, plum, 2);
  for (let x of [14, 240]) {
    sill(b, x, 25, 98, 30, lagoon);
    table(b, x, 66, 99, 21, azure);
    for (let i = 0; i <= j; i++) {
      packet(b, x + 10 + 18 * i, 62, 16, i % 2 ? indigo : plum);
    }
  }
  pointed(b, 176, 66, 37, 64, brick);
  seat(b, 176, 68, brick, true);
  table(b, 127, 73, 98, 22, mulberry);
  for (let i = 0; i < 4; i++) packet(b, 142, 70 - 5 * i, 27, brick);
  rolls(b, 204, 78, indigo);
  letter(b, 176, 74, brick);
  for (let k = 0; k < 30; k++) {
    const x = 155 + Math.round(Math.sin(k * 0.16) * 2),
      y = 55 + k;
    r(x + 1, y + 1, 6, 1, ink, 0.55);
    r(x, y, 5, 1, brick[2]);
    r(x + 1, y, 1, 1, brick[3]);
  }
  for (let k = 0; k < 43; k++) {
    const x = 154 - k,
      y = 84 + Math.round(2 * Math.sin(0.23 * k)) + Math.max(0, k - 29) * 0.7;
    r(x, y + 2, 1, 4, walnut, 0.6);
    r(x, y, 1, 4, brick[2]);
    r(x, y + 1, 1, 1, brick[3]);
  }
  for (let x of [122, 230]) hanging(b, x, 16, 32, plum);
}
function tiers(b, t, j) {
  const { r, d } = b;
  masonry(b, t, 0, 0, 352, 75);
  for (let x of [13, 194]) {
    r(x, 11, 144, 62, ink);
    r(x + 3, 14, 138, 56, walnut);
    for (let a = 0; a < 3; a++)
      for (let i = 0; i < 5; i++) {
        const xx = x + 6 + i * 27,
          yy = 16 + a * 18;
        r(xx, yy, 24, 16, shade);
        if ((i + a + x) % 6 <= j + 1) {
          packet(b, xx + 2, yy + 8, 19, a % 2 ? brick : plum);
          if (i % 2) packet(b, xx + 1, yy + 3, 18, azure);
        }
        r(xx - 2, yy + 15, 28, 2, oak);
        d(xx + 8, yy + 16, gilt);
      }
  }
  column(b, t, 176, 89, 84, indigo);
  table(b, 65, 76, 84, 17, pine);
  table(b, 203, 76, 84, 17, brick);
  for (let x of [82, 118, 222, 260]) packet(b, x, 73, 18, brick);
}
function seal(b, t, j) {
  const { r, oval, l, d } = b;
  masonry(b, t, 0, 0, 352, 66, t.plaster);
  ceiling(b, t, azure);
  for (let x of [34, 318]) {
    sill(b, x - 23, 24, 46, 35, pine);
    hanging(b, x, 12, 38, brick);
  }
  table(b, 67, 69, 218, 22, plum);
  // The clerk has hidden the actual little stamp under a much larger
  // diagram of its impression. The handle sits within reach.
  for (let i = 0; i < 4; i++) {
    const x = 103 + i * 49;
    r(x - 20, 16, 42, 45, walnut);
    r(x - 19, 18, 40, 41, ivory);
    oval(x, 39, 15, 15, brick[1]);
    oval(x, 39, 13, 13, gilt);
    oval(x, 39, 12, 12, i === j ? brick[2] : timber);
    for (let a = 0; a <= i; a++) {
      let xx = x - 6 + i * 2 + (a - i) * 3,
        yy = 36 + 4 * (a % 2);
      b.gem(xx + 3, yy, 3, ivory);
      d(xx + 3, yy, brick[2]);
    }
    for (let k = -1; k <= 1; k++) l(x - 4, 47 + k, x + 5, 47 + k, k === 1 ? brick[1] : straw);
    packet(b, x - 10, 67, 19, brick);
  }
  r(241, 58, 4, 10, walnut);
  oval(243, 57, 3, 3, oak);
  r(238, 66, 10, 3, ink);
  r(239, 66, 8, 1, straw);
}

function bridge(b, t, j) {
  const { r, oval, d } = b;
  for (let x of [0, 237]) {
    masonry(b, t, x, 19, 115, 56);
    for (let i = 0; i < 6; i++) {
      r(x + i * 19, 12, 13, 9, t.plaster[2]);
      r(x + i * 19, 11, 14, 2, t.plaster[4]);
    }
    sill(b, x + 16, 34, 34, 27, pine);
    sill(b, x + 67, 34, 27, 27, pine);
  }
  for (let i = 0; i < 7; i++) {
    const x = 114 + i * 18,
      y = 64 - Math.round(7 * Math.sin((i / 6) * Math.PI));
    r(x, y, 19, 8, walnut);
    r(x, y, 18, 6, timber);
    r(x, y, 18, 2, straw);
    if (i % 2 === 0) {
      r(x, y - 16, 5, 16, ink);
      r(x + 1, y - 15, 3, 15, oak);
      b.gem(x + 2, y - 18, 3, gilt);
    }
    if (i < 6)
      for (let s = 0; s < 18; s++) {
        const a = x + s,
          yy = 64 - Math.round(7 * Math.sin(((i + s / 18) / 6) * Math.PI));
        r(a, yy, 1, 7, ink);
        r(a, yy, 1, 5, oak);
        d(a, yy, straw);
        if (s % 6 === 0) r(a, yy - 11, 2, 11, walnut);
        r(a, yy - 12, 1, 2, timber);
        d(a, yy - 13, gilt);
      }
  }
  for (let i = 0; i <= j; i++) {
    let x = 117 + i * 35;
    oval(x, 78, 9, 3, shade, 0.45);
    packet(b, x - 7, 72, 14, brick);
  }
  potTree(b, t, 45, 92, 38, azure, true);
  potTree(b, t, 307, 92, 38, azure, true);
}

function counting(b, t, j) {
  const { r, d, oval } = b;
  masonry(b, t, 0, 0, 352, 62, t.marble);
  ceiling(b, t, pine);
  for (let x of [50, 302]) {
    column(b, t, x - 35, 75, 60, azure);
    column(b, t, x + 35, 75, 60, azure);
    seat(b, x, 87, brick, true);
    hanging(b, x, 12, 34, mulberry);
  }
  r(109, 12, 134, 58, ink);
  r(110, 13, 132, 56, oak);
  r(113, 15, 126, 52, pine[0]);
  for (let i = 0; i < 4; i++) {
    const y = 23 + 12 * i;
    r(113, y, 126, 2, straw);
    for (let a = 0; a < 9; a++) {
      const x = 121 + a * 10 + (a > j + i ? 28 : 0),
        v = i % 2 ? plum : brick;
      oval(x, y, 4, 5, ink);
      oval(x, y, 3, 4, v[3]);
      r(x - 2, y - 3, 3, 4, v[4]);
      d(x - 1, y - 3, ivory);
    }
  }
  table(b, 104, 74, 144, 15, plum);
  for (let x of [114, 142, 180, 214]) packet(b, x, 70, 18, brick);
}
function little(b, t, j) {
  masonry(b, t, 0, 0, 352, 75, t.plaster);
  ceiling(b, t, pine);
  for (let i = 0; i < 3; i++) {
    const x = 28 + i * 113,
      v = [plum, lagoon, azure][i];
    sill(b, x, 26, 67, 37, v);
    seat(b, x + 34, 78, v);
    table(b, x - 6, 77, 79, 16, v);
    for (let a = 0; a < 3; a++) {
      packet(b, x + 6, 71 - a * 5, 20, brick);
    }
    letter(b, x + 33, 76, v);
    rolls(b, x + 54, 81, indigo);
    if (i < 2) hanging(b, x + 91, 14, 51, v);
  }
  for (let i = 0; i <= j; i++) packet(b, 58, 71 - 5 * i, 16, indigo);
}

export const { composition, scene } = session(
  'deputy',
  ['Wafiq', 269],
  [
    ['The bundle in red tape', desk, 'stone', [127, 35, 98, 60]],
    ['Missing petitions', tiers, 'wood', [13, 11, 325, 62]],
    ['An impression in wax', seal, 'wood', [83, 16, 190, 59]],
    ['Who can cross the bridge?', bridge, 'stone', [114, 35, 125, 46]],
    ['The council counts', counting, 'inlay', [109, 12, 134, 58]],
    ['Three ordinary desks', little, 'wood', [22, 52, 308, 42]],
  ],
  [mulberry, lagoon, plum, brick, pine, azure],
  true
);
