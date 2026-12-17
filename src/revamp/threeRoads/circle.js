// Fresh studies of a lesson at each turn of The second circle.
// Use the same six crossings as the bread route and our own cast sheet.
import { inks, swatch } from '../life/pixels.js';
import {
  studio,
  paving,
  post,
  lamp,
  tree,
  mat,
  deck,
  window as light,
  sign,
  columns,
  shelf,
} from './arcades.js';
import { spots } from './bread.js';
const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  rust,
  red,
  cream,
  glint,
  limestone,
  sand,
  linen,
  stone,
  shade,
  ray,
  jade,
  leaf,
  lime,
  pine,
  green,
  night,
  gold,
  blush,
  violet,
  plum,
  air,
  sea,
  water,
} = inks;
const blue = swatch(12),
  deep = swatch(13),
  hues = [red, jade, blue, plum, leaf, rust];
function slate(t, x, y, w, h, pattern = 0) {
  const { r, box, place, line, dot } = t;
  box(x, y, w, h, edge);
  box(x + 2, y + 2, w - 4, h - 4, jade);
  r(x + 4, y + 3, w - 8, 2, shade);
  if (!pattern) {
    for (let j = 0; j < 3; j++) {
      const u = x + 10 + j * 18,
        v = y + 12;
      for (let i = 0; i < 3; i++) {
        const a = i * 4 - 4;
        r(u + a, v + (i === 1 ? 2 : 0), 4, 2, cream);
      }
      dot(u + 2, v + (j === 0 ? 6 : -3), cream);
      if (j === 2) dot(u + 6, v - 3, cream);
    }
  } else {
    for (let j = 0; j < 3; j++) {
      const u = x + 7 + j * 16,
        v = y + 6;
      r(u, v, 9, 11, limestone);
      r(u + 1, v + 1, 7, 9, glint);
      r(u + 2, v + 2, 4, 1, oak);
      r(u + 2, v + 5, 5, 1, dark);
      if (j === 1) line(u - 2, v + 11, u + 9, v - 1, red);
    }
  }
  box(x - 2, y + h - 3, w + 4, 5, oak);
  r(x + 7, y + h - 3, 6, 2, cream);
  place('Lesson slate', 'chalk', x - 2, y, w + 4, h + 2);
}
function arches(t) {
  const { r, tile, place, sprig } = t;
  r(7, 4, 306, 54, limestone);
  tile(8, 13, 304, 41, 1, linen, cream);
  r(8, 46, 304, 12, oak);
  tile(8, 46, 304, 10, 3, jade, cream);
  columns(t, jade, gold);
  for (const x of [36, 87, 233, 284]) light(t, x, 51, 26, 32, jade, air);
  for (const x of [59, 111, 209, 261]) post(t, x, 62, 53, stone);
  for (const x of [59, 261]) lamp(t, x, 23, 8);
  for (const x of [18, 301]) sprig(x, 60, 14);
  slate(t, 128, 24, 64, 29);
  place('East arcade', 'wall', 7, 3, 306, 55);
}
function cascade(t) {
  const { r, tile, box, place, dot, oval, frame, sprig } = t;
  r(7, 3, 306, 62, ochre);
  tile(9, 5, 302, 58, 0, sand, cream);
  for (const x of [36, 284]) light(t, x, 50, 32, 45, edge, air);
  for (const x of [63, 95, 225, 257]) post(t, x, 62, 58, ochre);
  box(105, 3, 110, 59, edge);
  tile(108, 6, 104, 51, 1, jade, water);
  for (let k = 0; k < 4; k++)
    box(114 - k * 3, 37 + k * 4, 92 + k * 6, 6, k % 2 ? stone : limestone);
  for (const x of [135, 160, 185]) {
    oval(x, 16, 8, 8, edge);
    oval(x, 16, 7, 7, gold);
    oval(x, 18, 5, 4, night);
    for (let j = 0; j < 29; j++) {
      const sx = 4 + Math.floor((j / 14) ** 2);
      r(x - sx, 19 + j, 2 * sx + 1, 1, sea);
      r(x - sx + 1, 19 + j, sx + 1, 1, water);
      dot(x + ((j * 3 + x) % 7) - 3, j + 19, (j + frame * 3 + x) % 9 === 0 ? glint : air);
      if ((j + frame + x) % 6 === 0) r(x - sx, 19 + j, 3, 1, cream);
    }
  }
  oval(160, 49, 59, 11, ink);
  oval(160, 48, 58, 10, limestone);
  oval(160, 48, 54, 8, sea);
  for (let i = 0; i < 58; i++) {
    const x = 119 + ((i * 17 + frame) % 82);
    r(x, 43 + ((i * 7) % 10), 2 + (i % 4), 1, i % 3 ? water : glint);
  }
  for (const x of [116, 201]) {
    oval(x, 49, 5, 2, leaf);
    r(x, 47, 2, 2, glint);
  }
  for (const x of [31, 289]) tree(t, x, 63, 35, true);
  for (const x of [87, 232]) sprig(x, 63, 12);
  place('Three falls and the pool beyond the classroom', 'water', 100, 3, 119, 57);
}
function dusk(t) {
  const { r, box, oval, line, frame, place } = t;
  r(7, 3, 306, 55, violet);
  for (let q = 0; q < 3; q++) r(7, 10 + 7 * q, 306, 7, [plum, blush, sand][q]);
  oval(233, 24, 13, 13, gold);
  oval(233, 24, 11, 11, cream);
  for (let j = 0; j < 32; j++) {
    const x = 9 + j * 9;
    if (x > 110 && x < 258) continue;
    const h = ((j * 11) % 9) + 5;
    r(x, 32 - h, 10, h, deep);
    r(x + 6, 36 - h, 2, 3, gold);
    if (j % 3 === 0) oval(x + 5, 32 - h, 4, 4, deep);
  }
  r(7, 31, 306, 27, deep);
  for (let j = 0; j < 72; j++) {
    const x = 9 + ((j * 23 + frame) % 291),
      y = 33 + ((13 * j) % 23);
    r(x, y, 3 + (j % 8), 1, Math.abs(x - 231) < (y - 25) / 2 ? gold : j % 3 === 0 ? sea : blue);
  }
  for (const x of [96, 171]) {
    const y = x === 96 ? 42 : 49;
    for (let j = 0; j < 5; j++) r(x - 19 + j, y + j, 39 - j * 2, 1, j === 0 ? oak : night);
    line(x, y, x, y - 26, ink);
    for (let i = 0; i < 20; i++)
      r(x - 1 - Math.floor(i * 0.8), y - 23 + i, Math.floor(i * 0.8) + 1, 1, i % 5 ? linen : cream);
    line(x, y - 25, x + 15, y, ink);
    r(x + 10, y - 6, 4, 5, gold);
    t.aureole(x + 12, y - 3, 12, gold);
    place('Returning boat', 'vessel', x - 19, y - 26, 39, 31);
  }
  box(7, 55, 306, 4, edge);
  for (const x of [14, 111, 209, 306]) {
    post(t, x, 65, 47);
    lamp(t, x, 28, 11);
  }
  place('Tide at sunset', 'horizon', 7, 3, 306, 53);
}
function stacks(t) {
  const { r, box, place, line } = t;
  r(7, 3, 306, 56, dark);
  for (const x of [12, 60, 212, 260]) {
    box(x, 4, 48, 56, oak);
    for (let y = 17; y < 52; y += 12) {
      r(x + 3, y - 9, 42, 10, ink);
      for (let j = 0; j < 10; j++) {
        const u = x + 5 + j * 4,
          h = 5 + ((u * 3 + y * 5) % 4);
        r(u, y - h, 3, h, hues[(u + Math.floor(y / 12) + j) % 6]);
        r(u, y - h + 2, 3, 1, cream);
        r(u + 1, y - 2, 1, 1, gold);
      }
      r(x, y, 48, 3, ochre);
      r(x, y, 48, 1, linen);
    }
    box(x - 1, 2, 50, 5, ochre);
    place('Reference books', 'shelf', x - 1, 2, 50, 58);
  }
  for (const x of [34, 282]) {
    for (const d of [-6, 6])
      for (let k = 0; k < 3; k++) line(x + d + k, 11, x + d + k - 8, 69, k ? ochre : ink);
    for (let j = 0; j < 9; j++) {
      const u = x - j - 6,
        v = 15 + j * 6;
      box(u, v, 15, 4, oak);
      r(u + 1, v, 13, 1, cream);
    }
    place('Leaning ladder', 'fixture', x - 14, 11, 24, 59);
  }
  r(108, 4, 104, 52, stone);
  light(t, 160, 53, 46, 51, plum, cream);
  for (const x of [119, 201]) lamp(t, x, 22, 5);
}
function printer(t) {
  const { r, box, place, frame, dot } = t;
  r(7, 3, 306, 56, edge);
  for (let j = 0; j < 24; j++) {
    const x = 16 + j * 12,
      c = j % 2 ? linen : jade;
    box(x, 3, 13, 17, c);
    r(x + 1, 4, 2, 14, ray);
    r(x, 16, 12, 1, gold);
  }
  for (let n = 0; n < 2; n++) {
    const y = 24 + 18 * n;
    r(12, y, 296, 1, ink);
    for (let j = 0; j < 20; j++) {
      const x = 16 + 14 * j + 4 * n;
      const v = y + Math.round(Math.sin((x + frame * 4) * 0.06));
      box(x, v, 12, 15, cream);
      r(x + 2, v + 2, 8, 10, glint);
      r(x + 5, y - 2, 2, 4, ochre);
      for (let i = 0; i < 3; i++) r(x + 2 + i, v + i * 3 + 4, 8 - i, 1, i === 1 ? red : oak);
      if (n * 20 + j < t.corrected) {
        dot(x + 9, v + 8, jade);
        r(x + 10, v + 6, 1, 3, leaf);
      }
      place('Copy ' + (j + 1 + 20 * n), 'leaf', x, v - 2, 12, 17);
    }
  }
  post(t, 10, 66, 63);
  post(t, 309, 66, 63);
  place('Two drying lines', 'fixture', 9, 3, 302, 56);
}
function orchard(t) {
  const { r, box, line, dot, oval, place, frame } = t;
  r(7, 3, 306, 55, air);
  oval(110, 13, 19, 3, glint);
  oval(99, 11, 9, 4, glint);
  for (let j = 0; j < 24; j++) {
    const x = 18 + j * 12;
    oval(x, 25 + Math.round(Math.cos(j * 0.72) * 6), 11, 7, j % 3 ? leaf : pine);
  }
  r(7, 24, 306, 38, green);
  for (let j = 0; j < 140; j++) {
    const x = 9 + ((j * 37) % 298),
      y = 28 + ((j * 11) % 24),
      u = Math.round(Math.sin(frame * 0.2 + j));
    if (x > 138 && x < 182) continue;
    line(x, y, x + u, y - 4, leaf);
    r(x + u, y - 6, 2, 3, j % 3 ? lime : gold);
    dot(x + u, y - 7, glint);
  }
  for (let j = 0; j < 34; j++) {
    const h = 7 + Math.floor(j * 0.6);
    r(160 - h, 26 + j, h * 2 + 1, 1, j % 7 ? sand : linen);
  }
  for (const x of [10, 184]) {
    box(x, 51, 126, 6, oak);
    r(x + 1, 51, 123, 1, cream);
    for (let j = 0; j < 10; j++) box(x + j * 13, 47, 6, 13, ochre);
  }
  for (const x of [34, 90, 235, 287]) {
    tree(t, x, 61, 33);
    for (let j = 0; j < 6; j++) {
      const u = x - 15 + ((j * 19) % 31),
        v = 18 + ((j * 7) % 18);
      oval(u, v, 2, 2, rust);
      dot(u - 1, v - 1, sand);
    }
  }
  for (const x of [141, 179]) post(t, x, 57, 53);
  box(135, 4, 51, 7, oak);
  r(136, 5, 49, 1, sand);
  line(160, 10, 160, 21, ink);
  oval(160, 22, 8, 7, edge);
  oval(160, 22, 7, 6, gold);
  r(153, 21, 15, 8, gold);
  r(155, 20, 3, 8, cream);
  box(150, 27, 21, 5, ochre);
  oval(160, 33, 2, 2, dark);
  line(162, 32, 168, 45, dark);
  dot(168, 45, red);
  place('School bell', 'bell', 135, 4, 51, 53);
  place('Orchard walk', 'field', 7, 3, 306, 57);
}
function book(t, x, y, turn, colour) {
  const { box, r, place } = t;
  box(x - 10, y - 7, 21, 14, colour);
  for (const dx of [-9, 1]) {
    r(x + dx, y - 6, 9, 11, linen);
    r(x + dx, y - 6, 8, 10, glint);
    for (let i = 0; i < 3; i++)
      r(x + dx + 1, turn ? y + 2 - i * 3 : y - 4 + i * 3, i === 0 ? 4 : 6, 1, i === 0 ? red : oak);
  }
  r(x, y - 6, 1, 12, dark);
  r(x + 1, turn ? y - 8 : y + 3, 2, 6, colour);
  place(turn ? 'Upside-down reader' : 'Open reader', 'book', x - 10, y - 8, 21, 17);
}
const cast = [
  [['Abeer', 287], ['Sadiqa', 285], ['At the back', 29], null, ['Reader', 46], null],
  [['Sadiqa', 285], null, ['Pupil', 37], null, ['Pupil', 27], null],
  [['Layla of the road', 5], ['Layla the fisher', 242], null, ['Safiya', 249], null, ['Zaki', 250]],
  [['Huda', 75], null, ['Pupil', 55], null, ['Tea helper', 54], null],
  [['Nawal', 61], null, ['Pupil', 66], ['Copyist', 79], null, ['Abeer', 287]],
  [null, ['Sadiq', 124], ['Pupil', 109], null, ['Pupil', 104], ['Family', 119]],
];
function bench(t, k, j) {
  const { r, box, put, person, place } = t;
  const x = spots[j].x,
    top = j < 3,
    y = top ? 98 : 195;
  const c = hues[(k + j) % 6];
  const guest = cast[k][j];
  const done = t.kit > j;
  if (k === 0 || k === 3 || k === 5)
    mat(t, x - 24, y - (top ? 36 : 21), 48, top ? 38 : 28, c, cream, 3);
  if (guest && top) person(x + 12, y - 26, ...guest);
  if ((k === 0 && j === 3) || (k === 3 && j === 5) || (k === 4 && j === 1)) {
    slate(t, x - 30, y - 30, 60, 27, 1);
  } else if ((k === 1 && (j === 3 || j === 1)) || (k === 5 && (j === 0 || j === 3))) {
    box(x - 24, y - 34, 49, 32, c);
    for (let i = 0; i < 7; i++) r(x - 22 + i * 7, y - 31, 3, 27, shade);
    for (const u of [x - 27, x + 22]) box(u, y - 36, 6, 37, oak);
    r(x - 21, y - 31, 44, 2, cream);
    deck(t, x - 18, y, 36, 20);
    put(k === 1 ? 'Water jug' : 'Letter', x, y - 12, c);
  } else if (k === 2 && j === 4) {
    mat(t, x - 35, y - 26, 70, 33, jade, cream, 1);
    deck(t, x - 25, y, 50, 23, gold);
    put('Teacup', x - 19, y - 13);
    put('Teacup', x + 19, y - 13);
    lamp(t, x, y - 27, y - 34);
  } else {
    const wide = k === 4 || k === 2;
    deck(t, x - (wide ? 28 : 22), y, wide ? 56 : 44, 26, c);
    if (k === 4) {
      for (let a = -1; a <= 1; a++) {
        const u = x + a * 15,
          m = 1 + ((j + 4 + a) % 4);
        for (let i = 0; i < m; i++) {
          box(u - 6, y - 22 - i * 3, 13, 10, cream);
          r(u - 3, y - 19 - i * 3, 7, 1, c);
        }
        place('Stack of lessons', 'copy', u - 6, y - 22 - 3 * m, 13, 10 + 3 * m);
      }
    } else if (k === 1) {
      put('Water jug', x, y - 17, c);
      put(j % 2 ? 'Teacup' : 'Ink pot', x - 14, y - 14);
      put('Letter', x + 15, y - 14, c);
    } else if ((k === 3 && j === 4) || (k === 5 && j === 5)) {
      put('Teapot', x - 4, y - 17);
      put('Teacup', x + 12, y - 14, c);
      put('Teacup', x - 16, y - 14, c);
    } else {
      book(t, x - 6, y - 18, !done && k === 0 && j === 2, c);
      put(k === 2 ? 'Shell' : k === 5 ? 'Letter' : 'Ink pot', x + 14, y - 16, c);
    }
  }
  if (guest && !top)
    person(x + (x === 64 ? 34 : -35), y - 5, ...guest, x === 64 ? 'left' : 'right');
  if (done) put('Letter', x + 10, y - 10, c);
}
function crossings(t, k) {
  const { r, box, gem, place, sprig, oval, line } = t,
    c = hues[k];
  if (k === 0 || k === 3) {
    mat(t, 20, 109, 280, 43, c, gold, 1);
    r(24, 119, 272, 23, c);
  } else if (k === 1) {
    box(13, 113, 294, 33, limestone);
    r(15, 115, 290, 29, jade);
    for (let i = 0; i < 18; i++) {
      const u = 17 + i * 16;
      box(u, 117, 14, 25, i % 2 ? cream : linen);
    }
  } else if (k === 2) {
    for (const y of [119, 141]) {
      r(36, y, 248, 3, edge);
      r(36, y, 248, 1, sand);
    }
    for (const x of [24, 295]) {
      oval(x, 130, 14, 7, edge);
      oval(x, 129, 13, 6, gold);
      oval(x, 129, 11, 4, ochre);
      oval(x, 129, 9, 3, gold);
      oval(x, 129, 7, 2, edge);
    }
  } else if (k === 4) {
    mat(t, 31, 114, 258, 33, c, linen);
    r(36, 121, 248, 19, c);
  } else {
    for (const y of [114, 143])
      for (let i = 0; i < 22; i++) {
        const x = 23 + 13 * i;
        r(x, y, 11, 2, leaf);
        sprig(x + 3, y, 4);
      }
  }
  for (let n = 0; n < 6; n++) {
    const x = 60 + n * 40,
      finished = t.kit > n;
    box(x - 7, 124, 15, 13, finished ? gold : edge);
    r(x - 5, 126, 11, 9, finished ? glint : linen);
    line(x, 126, x, 134, oak);
    if (finished) gem(x, 130, c);
  }
  place('Six readers', 'progress', 52, 124, 216, 13);
  if (k === 4 || k === 3 || k === 0) {
    for (const x of [12, 280])
      shelf(t, x, 158, 28, [
        ['Book', 'Book'],
        ['Scroll', 'Book'],
        ['Letter', 'Scroll'],
      ]);
  } else
    for (const x of [21, 297]) {
      if (k === 2) {
        post(t, x, 205, 40);
        lamp(t, x, 171, 158);
      } else {
        box(x - 11, 190, 23, 15, edge);
        r(x - 10, 191, 20, 5, sand);
        for (const i of [-7, 0, 7]) sprig(x + i, 192, 13);
        place('Short hedge', 'herb', x - 11, 179, 23, 26);
      }
    }
}
export function secondCircle(g, people, s = {}, frame = 0) {
  const { index: k = 0, done = 0, current = 0, look = 0, actor = spots[current], fit } = s;
  const t = studio(g, people, frame, done);
  t.corrected = s.corrected ?? [0, 6, 12, 20, 28, 34, 40][done];
  paving(
    t,
    k === 2 || k === 3 ? 'board' : 'stone',
    [linen, cream, oak, ochre, limestone, sand][k],
    [limestone, linen, edge, oak, sand, linen][k]
  );
  [arches, cascade, dusk, stacks, printer, orchard][k](t);
  crossings(t, k);
  for (let j = 0; j < 3; j++) bench(t, k, j);
  t.person(actor.x, actor.y, 'Traveller', look, actor.dir, actor.step || 0, fit);
  for (let j = 3; j < 6; j++) bench(t, k, j);
  // At the morning lesson the reader can see who chose to walk inside.
  if (k === 0 && s.finale > 0 && s.witnesses >= 0) {
    if (s.witnesses >= 2 && s.finale >= 2) {
      if (s.witnesses < 5) t.person(102, 191, 'Yahya', 118, 'right');
      else t.person(158, 218, 'Yahya at the door', 118, 'up');
      t.person(201, 200, 'Reading companion', 121, 'left');
    }
    if ((s.witnesses + 1) % 3 !== 0 && s.finale >= 3)
      t.person(115, 86, 'Layla of the road', 5, 'right');
  }
  sign(t, spots[current].x - 16, current < 3 ? 68 : 161);
  return t.things;
}
