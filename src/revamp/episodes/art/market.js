// The square has the same brick paving, copper scales and cart as the
// road. These views bring the terms of a trade within a single reach.
import { inks } from '../../life/pixels.js';
import { deck, mat, shelf, lamp, post, basket } from '../../threeRoads/arcades.js';
import { start, room, grove, arch, sky } from './rooms.js';
const {
  dark,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  stone,
  limestone,
  linen,
  shade,
  ray,
  gold,
  rust,
  red,
  plum,
  violet,
  charcoal,
  grey,
  night,
  jade,
  sea,
  water,
  green,
} = inks;
function paving(t) {
  const { r, place } = t;
  r(0, 0, 320, 192, stone);
  for (let j = 0; j < 18; j++)
    for (let i = 0; i < 14; i++) {
      const x = 24 * i - (j % 2) * 12,
        y = 43 + j * 8,
        u = Math.max(0, x),
        w = Math.min(320, x + 23) - u;
      if (w < 2) continue;
      r(u, y, w, 7, (j * 6 + 7 * i) % 8 ? limestone : linen);
      r(u, y, w, 1, cream);
      if (w > 12) {
        r(u + 2, y + 4, 4, 1, shade);
        r(u + 8, y + 4, 2, 1, shade);
      }
    }
  place('Brick paving', 'ground', 0, 43, 320, 149);
}
function house(t, x, y, w, h, front = stone) {
  const { r, box, tile, place } = t;
  box(x, y, w, h, front);
  box(x - 2, y - 4, w + 4, 7, oak);
  r(x - 1, y - 3, w + 2, 2, sand);
  r(x + 1, y + 3, w - 2, 3, shade);
  tile(x + 2, y + 6, w - 4, 6, 1, red, cream);
  r(x, y + h, w, 3, dark);
  r(x, y + h + 3, w, 5, shade);
  for (let i = 0; i < w / 24 - 1; i++) {
    r(x + 3 + i * 24, y + h - 4, 10, 2, shade);
    r(x + 11 + i * 24, y + h - 11, 6, 2, shade);
  }
  place('Market wall', 'wall', x - 2, y - 4, w + 4, h + 12);
}
function awning(t, x, y, w, c) {
  const { r, box, place, line } = t;
  box(x - 1, y - 2, w + 2, 5, edge);
  r(x, y + 16, w, 14, shade);
  for (let j = 0; j < w / 10; j++) {
    const u = x + j * 10,
      a = j % 2 ? sand : c;
    for (let k = 0; k < 15; k++) r(u + (k > 8 ? 0 : 1), y + k, k > 8 ? 10 : 9, k === 14 ? 4 : 1, a);
    r(u + 1, y + 14, 8, 5, a);
    r(u + 2, y + 15, 6, 6, a);
    r(u + 4, y + 6, 1, 5, ray);
    r(u, y + 13, 10, 1, cream);
    r(u, y + 14, 1, 4, shade);
    line(u + 1, y + 1, u + 8, y + 1, ray);
  }
  place('Striped awning', 'shade', x - 1, y - 2, w + 2, 23);
}
function crock(t, x, y, open = 0, hue = rust) {
  const { r, oval, box, place } = t;
  oval(x, y, 13, 3, shade);
  oval(x, y - 10, 11, 11, edge);
  oval(x, y - 10, 10, 10, hue);
  box(x - 7, y - 22, 15, 6, hue);
  r(x - 7, y - 14, 2, 7, ray);
  r(x + 6, y - 14, 2, 7, shade);
  r(x - 9, y - 7, 19, 2, sand);
  box(x - 2, y - 13, 6, 6, cream);
  r(x, y - 12, 1, 4, oak);
  r(x - 1, y - 11, 3, 1, gold);
  oval(x, y - 21, 8, 3, cream);
  if (open > 0) {
    oval(x, y - 21, 7, open, sand);
    r(x - 4, y - 22 - open, 7, open + 2, cream);
    r(x + 4, y - 21, 3, 3, cream);
  }
  const v = y - 24 - open;
  r(x - 10, v, 21, 4, jade);
  r(x - 9, v - 2, 19, 2, sea);
  r(x - 6, v - 3, 13, 2, water);
  for (let j = -9; j <= 9; j += 6) r(x + j, v + 2, 2, 4, cream);
  place('Jar with a cotton cover', 'parcel', x - 11, v - 3, 23, 30 + open);
}
function wagon(t, x, y) {
  const { r, line, oval, box, place } = t;
  oval(x, y, 29, 6, shade);
  for (const u of [-14, 14]) {
    oval(x + u, y - 7, 8, 8, edge);
    oval(x + u, y - 7, 6, 6, ochre);
    line(x + u - 4, y - 11, x + u + 4, y - 3, dark);
    line(x + u - 4, y - 3, x + u + 4, y - 11, dark);
    oval(x + u, y - 7, 2, 2, cream);
  }
  box(x - 23, y - 23, 46, 11, oak);
  r(x - 22, y - 21, 44, 2, sand);
  for (let h = 0; h < 4; h++) box(x - 19 + h * 10, y - 25, 6, 13, oak);
  line(x - 37, y - 12, x - 22, y - 17, edge);
  line(x - 37, y - 11, x - 22, y - 16, oak);
  box(x - 11, y - 31, 20, 6, jade);
  r(x - 8, y - 29, 15, 1, cream);
  place('Cart and the last vacant seat', 'vehicle', x - 37, y - 31, 62, 33);
}
function jar(t, s) {
  const { r, box, line, oval, hero, person, put, place } = t;
  paving(t);
  sky(t);
  house(t, 6, 18, 98, 53);
  house(t, 216, 18, 98, 53);
  arch(t, 57, 72, 41, 46);
  arch(t, 264, 72, 41, 46);
  awning(t, 11, 18, 90, red);
  awning(t, 220, 18, 90, jade);
  for (const x of [25, 96, 225, 294]) post(t, x, 76, 38);
  for (const d of [-1, 1]) {
    const x = 160 + d * 35;
    line(x, 37, x - 20, 75, oak);
    line(x, 37, x + 20, 75, oak);
    oval(x, 75, 22, 4, dark);
    oval(x, 74, 21, 3, ochre);
    r(x - 16, 75, 33, 1, glint);
    if (d > 0)
      for (let i = 0; i < 4; i++) {
        box(x - 15 + i * 8, 64, 7, 10, oak);
        r(x - 14 + i * 8, 66, 5, 3, gold);
      }
    else if (!s.gone) crock(t, x, 73, s.lift ?? 4);
  }
  box(157, 22, 7, 63, edge);
  box(149, 77, 23, 6, oak);
  box(119, 32, 82, 6, edge);
  r(121, 33, 79, 1, gold);
  oval(160, 34, 5, 5, dark);
  oval(160, 34, 3, 3, cream);
  place('Four brass weights in balance', 'scale', 101, 22, 119, 62);
  mat(t, 45, 94, 229, 61, jade, cream, 1);
  person(102, 109, 'Iman', 62, 'right');
  person(218, 109, 'Adil', 60, 'left');
  deck(t, 115, 131, 90, 29, red);
  box(140, 104, 29, 14, edge);
  r(142, 105, 25, 11, cream);
  r(154, 105, 1, 11, stone);
  for (let k = 0; k < 3; k++) {
    r(144, 107 + k * 3, 8, 1, oak);
    r(157, 107 + k * 3, 8 - k, 1, oak);
  }
  place('Ledger', 'book', 140, 104, 29, 14);
  put('Ink pot', 178, 113);
  put('Letter', 130, 115);
  if (s.spilt) {
    oval(157, 111, 13, 5, cream);
    r(148, 113, 5, 7, cream);
    r(162, 113, 4, 10, cream);
  }
  for (const [i, x, label, row] of [
    [0, 45, 'Mazhar', 65],
    [1, 160, 'Rida', 66],
    [2, 270, 'Munawar', 69],
  ]) {
    const y = i === 1 ? 176 : 146;
    person(x, y, label, row, i === 2 ? 'left' : 'right');
    if (s.driver === i) crock(t, x + 19, y - 2, 2);
    else if (i !== 1) basket(t, x + 16, y - 3, i ? 6 : 11, i ? green : gold);
  }
  grove(t, 36, 168, 27, 13);
  grove(t, 281, 168, 27, 13);
  hero(s.x ?? 151, 145);
}
function partners(t, s) {
  const { r, box, line, oval, hero, person, put, place } = t;
  paving(t);
  sky(t);
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? 64 : 256,
      hue = i === 0 ? red : jade;
    house(t, x - 57, 12, 114, 58, linen);
    arch(t, x, 71, 42, 49, ochre);
    awning(t, x - 50, 33, 100, hue);
    box(x - 28, 14, 56, 15, oak);
    r(x - 26, 16, 52, 11, hue);
    for (let j = 0; j < 10; j++) r(x - 24 + 5 * j, 18 + (j % 2), 4, 5, ray);
    const u = x + (i ? -28 : 28);
    for (let j = 0; j < 4; j++) r(u - 3 + (j % 2) * 2, 15 + j * 3, 4, 3, sand);
    deck(t, x - 46, 95, 92, 31, hue);
    basket(t, x - 27, 80, 11, i ? green : rust);
    basket(t, x, 80, 9, i ? gold : green);
    basket(t, x + 28, 80, i ? 2 : 7, i ? rust : gold);
  }
  mat(t, 73, 117, 174, 36, linen, ochre, 2);
  for (let j = 0; j < 30; j++) {
    const u = 72 + j * 6,
      v = 125 + (j % 2) * 5;
    r(u, v, 4, 3, j < (s.steps ?? 14) ? edge : stone);
    r(u + 3, v - 1, 1, 2, cream);
  }
  place('Thirty steps between partners', 'path', 72, 123, 180, 14);
  const together = s.meet;
  person(together ? 138 : 60, 112, 'Bashir', 70, 'right');
  person(together ? 182 : 260, 112, 'Harun', 72, 'left');
  deck(t, 121, 90, 78, 27, jade);
  oval(158, 72, 19, 8, charcoal);
  oval(158, 69, 16, 5, rust);
  for (let j = 0; j < 16; j++) r(146 + ((7 * j) % 24), 66 + (j % 6), 1, 1, gold);
  line(166, 67, 180, 58, dark);
  place('Sanaa’s lentil pot', 'pots', 139, 60, 42, 23);
  person(160, 105, 'Sanaa', 73);
  for (const x of [32, 286]) {
    grove(t, x, 156, 28, 17);
    basket(t, x, 178, 9);
  }
  for (const d of [-1, 1]) {
    deck(t, 160 + d * 60 - 22, 183, 44, 28);
    put('Date plate', 160 + d * 60, 165);
  }
  hero(s.x ?? 160, 148);
}

function forge(t, s) {
  const { r, box, oval, person, line, put, hero, place } = t;
  paving(t);
  sky(t);
  for (const [i, x, hue, name, row] of [
    [0, 55, red, 'Salma', 77],
    [1, 160, jade, 'Idris', 79],
    [2, 265, plum, 'Huda', 81],
  ]) {
    house(t, x - 48, 12, 96, 56, linen);
    arch(t, x, 72, 51, 53, oak);
    awning(t, x - 45, 17, 90, hue);
    for (const d of [-39, 39]) post(t, x + d, 80, 43);
    mat(t, x - 46, 94, 92, 43, hue, cream, 0);
    person(x - 22, 101, name, row, 'right');
    deck(t, x - 32, 130, 64, 34, hue);
    if (i === 0) {
      for (let k = 0; k < 3; k++) {
        oval(x + 6, 86 - k * 2, 18 - k * 2, 6, edge);
        oval(x + 6, 85 - k * 2, 17 - k * 2, 6, sand);
      }
      oval(x + 6, 72, 9, 10, rust);
      oval(x + 6, 65, 7, 3, cream);
      oval(x + 6, 65, 5, 2, edge);
      put('Water jug', x - 15, 110, ochre);
      put('Honey jar', x + 5, 110, rust);
      place('Wheel, footboard and wet clay', 'tools', x - 13, 60, 38, 33);
    } else if (i === 1) {
      for (let j = 0; j < 4; j++) box(x - 14 + j * 7, 61, 7, 14, grey);
      r(x - 9, 57, 19, 12, night);
      for (let j = 0; j < 6; j++) {
        const d = (j + t.frame) % 4;
        r(x - 8 + j * 3, 63 - d, 3, 6 + d, j % 2 ? gold : rust);
      }
      box(x + 5, 85, 16, 7, charcoal);
      box(x + 1, 79, 23, 8, grey);
      r(x + 2, 80, 21, 1, cream);
      const high = s.high ?? true;
      const u = x + (high ? -16 : 5),
        v = high ? 56 : 77;
      line(x - 19, 88, u, v, oak);
      box(u - 5, v - 4, 11, 7, grey);
      r(u - 4, v - 3, 9, 1, cream);
      place('Hammer and anvil', 'tools', x - 22, 64, 49, 31);
      for (let j = 0; j < 4; j++) {
        r(x - 21 + j * 9, 102, 2, 9, charcoal);
        r(x - 22 + j * 9, 101, 4, 2, grey);
      }
    } else {
      for (let j = 0; j < 6; j++) {
        const u = x + j * 4;
        line(u, 45, u, 84, j % 2 ? cream : gold);
        r(u, 62, 4, 14, j % 2 ? plum : rust);
      }
      box(x - 5, 42, 34, 4, oak);
      box(x - 5, 80, 34, 4, oak);
      place('Little loom', 'tools', x - 5, 42, 34, 42);
      put('Letter', x + 3, 110);
      put('Thread', x - 18, 112, jade);
    }
    if (s.repaired?.includes(i)) {
      put('Scroll', x + 19, 106);
      r(x + 17, 102, 5, 3, gold);
    }
  }
  const y = 176;
  deck(t, 119, y, 82, 29, jade);
  put('Cloth roll', 140, y - 17);
  put('Scroll', 158, y - 17);
  put('Water jug', 181, y - 16);
  person(99, 168, 'Nabil', 80, 'right');
  if (s.clay) {
    r(162, y - 21, 12, 2, rust);
    r(162, y - 23, 3, 6, rust);
  }
  hero(s.x ?? 160, 146);
}
function coin(t, x, y) {
  const { oval, r, place } = t;
  oval(x, y + 1, 4, 3, edge);
  oval(x, y, 4, 3, gold);
  oval(x, y, 2, 2, ochre);
  r(x - 2, y - 2, 4, 1, glint);
  place('Dirham', 'coin', x - 4, y - 3, 9, 7);
}
function change(t, s) {
  const { r, box, oval, put, person, hero, place } = t;
  room(t, red);
  for (const d of [-1, 1]) {
    const x = 160 + 105 * d;
    shelf(t, x - 30, 71, 60, [
      ['Book', 'Book', 'Scroll', 'Book'],
      ['Letter', 'Ink pot', 'Book', 'Scroll'],
      ['Scroll', 'Book', 'Book', 'Book'],
    ]);
    deck(t, x - 22, 136, 44, 33, jade);
    put('Teacup', x - 9, 117);
    put('Coffee pot', x + 5, 118);
  }
  box(108, 11, 104, 41, oak);
  box(110, 13, 100, 37, dark);
  for (let i = 0; i < 4; i++) {
    r(115, 18 + i * 8, 90, 1, sand);
    for (let j = 0; j < 9; j++)
      oval(119 + (j < 5 ? j * 7 : 60 + (j - 5) * 7), 18 + i * 8, 3, 3, j % 3 ? cream : red);
  }
  place('Counter beads', 'bill', 108, 11, 104, 41);
  mat(t, 85, 69, 150, 96, rust, cream, 2);
  person(76, 97, 'Adnan', 85, 'right');
  person(243, 97, 'Kamal', 86, 'left');
  deck(t, 84, 154, 152, 76, plum);
  box(238, 154, 58, 16, oak);
  r(239, 155, 56, 12, cream);
  r(241, 156, 51, 1, stone);
  for (let j = 0; j < 4; j++) {
    const u = 103 + j * 33;
    put('Blue vase', u, 91, j % 2 ? sea : jade);
    box(u - 13, 95, 26, 43, oak);
    r(u - 12, 96, 24, 40, linen);
    const paid = !!((s.placed ?? 5) & (1 << j));
    for (let k = 0; k < (paid ? 4 : 5); k++)
      coin(t, u + (k % 2 ? 1 : -1) * 6, 102 + 13 * Math.floor(k / 2));
    if (paid) coin(t, 249 + j * 12, 162);
  }
  box(234, 167, 66, 9, oak);
  r(236, 169, 62, 4, cream);
  hero(s.x ?? 160, 172);
}
function eve(t, s) {
  const { r, box, oval, line, place, person, hero } = t;
  room(t, violet, true);
  r(187, 0, 133, 192, night);
  for (let i = 0; i < 5; i++) r(187, 14 + i * 11, 133, 11, [violet, plum, rust, ochre, sand][i]);
  oval(284, 27, 10, 10, glint);
  for (let j = 0; j < 6; j++) {
    const x = 196 + j * 20;
    for (let b = -9; b <= 9; b++) r(x + b, 52 + Math.abs(b), 1, 25, plum);
  }
  r(187, 72, 133, 120, stone);
  for (let j = 0; j < 18; j++) {
    const y = 72 + 7 * j;
    if (y > 191) continue;
    r(189, y, 126, 1, grey);
  }
  grove(t, 212, 62, 25, 12);
  grove(t, 290, 66, 27, 15);
  for (const x of [187, 311]) {
    post(t, x, 117, 111);
    lamp(t, x, 57, 35);
  }
  for (let j = 0; j < 120; j++)
    r(240 + Math.floor(9 * Math.sin(j / 13)) - Math.floor(j / 13), 72 + j, 35, 1, limestone);
  place('Road at dusk', 'street', 187, 0, 133, 192);
  for (const x of [19, 84, 146]) lamp(t, x, 32, 9);
  mat(t, 26, 76, 148, 82, plum, gold, 0);
  box(23, 53, 144, 13, oak);
  r(27, 54, 136, 6, plum);
  for (let j = 0; j < 4; j++) box(32 + j * 33, 57, 23, 10, j === 3 ? red : jade);
  person(98, 78, 'Razan', 90);
  person(38, 92, 'A quiet guest', 86, 'right');
  person(152, 88, 'A visitor', 102, 'left');
  deck(t, 35, 125, 126, 28, jade);
  lamp(t, 54, 95, 90);
  crock(t, 100, 110, 1);
  oval(142, 105, 7, 8, edge);
  oval(142, 105, 6, 7, jade);
  box(138, 92, 8, 7, jade);
  r(140, 94, 2, 3, water);
  r(137, 106, 11, 2, cream);
  place('Jug', 'riddle', 135, 92, 15, 22);
  if (!s.gone) wagon(t, 256, 135);
  for (const x of [205, 227, 286]) {
    line(x, 158, x - 3, 180, dark);
    line(x - 2, 158, x + 6, 157, oak);
  }
  person(214, 149, 'A man with a sore foot', 101, 'left');
  hero(s.x ?? 99, 147);
}
function model(t, x, y, grain = true) {
  const { r, box, oval, line, place } = t;
  box(x - 13, y - 12, 27, 8, oak);
  line(x - 19, y - 3, x - 12, y - 8, dark);
  for (const u of [x - 7, x + 7]) {
    oval(u, y - 4, 4, 4, edge);
    oval(u, y - 4, 2, 2, sand);
  }
  for (let i = -1; i < 2; i++) {
    oval(x + i * 7, y - 15, 4, 5, grain ? gold : cream);
    r(x + i * 7 - 2, y - 20, 4, 1, oak);
  }
  place(grain ? 'Model grain cart' : 'Model salt cart', 'model', x - 19, y - 21, 33, 21);
}
function council(t, s) {
  const { r, box, oval, line, person, put, hero, place } = t;
  room(t, jade, true);
  mat(t, 29, 59, 261, 100, jade, linen, 0);
  box(107, 11, 107, 48, oak);
  r(109, 13, 103, 43, linen);
  for (let y = 0; y < 41; y++) {
    const x = 191 - Math.round(Math.sin(y / 9) * 11);
    r(x, 14 + y, 210 - x, 1, sea);
  }
  for (let i = 0; i < 17; i++) {
    const x = 115 + i * 4,
      y = 36 + Math.round(9 * Math.sin(i / 3));
    r(x, y, 3, 2, red);
    if (i % 5 === 0) {
      box(x - 3, y - 6, 8, 6, ochre);
      r(x, y - 4, 2, 4, dark);
    }
  }
  place('Map of the salt road', 'map', 107, 11, 107, 48);
  person(106, 82, 'Rim', 103, 'right');
  person(216, 82, 'Suhayl', 105, 'left');
  person(36, 103, 'Witness', 106, 'right');
  person(278, 103, 'Witness', 109, 'left');
  deck(t, 66, 149, 187, 70, red);
  for (let i = 0; i < 2; i++) model(t, 103 + i * 42, 106);
  put('Letter', 204, 94);
  put('Ink pot', 223, 98);
  for (let j = 0; j < 4; j++) {
    const x = 97 + j * 43;
    if (j < (s.n ?? 1)) {
      if (s.carts) model(t, x, 132, false);
      else {
        oval(x, 121, 7, 10, cream);
        r(x - 4, 113, 9, 2, edge);
        r(x - 3, 120, 6, 2, jade);
      }
    } else {
      oval(x, 122, 6, 4, grey);
      oval(x - 1, 121, 5, 3, stone);
      r(x - 2, 120, 4, 1, cream);
    }
  }
  if (s.seal) {
    oval(201, 94, 4, 4, red);
    line(201, 96, 206, 101, plum);
  }
  place('Four pebbles for salt', 'offer', 89, 112, 146, 19);
  hero(s.x ?? 160, 164);
}
function literal(t, s) {
  const { r, box, line, oval, hero, put, person, place } = t;
  room(t, plum);
  for (const x of [31, 238])
    shelf(t, x, 73, 51, [
      ['Book', 'Letter', 'Book'],
      ['Honey jar', 'Teacup', 'Leaf pot'],
      ['Letter', 'Ink pot', 'Book'],
    ]);
  box(104, 5, 114, 62, oak);
  box(106, 8, 110, 52, dark);
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 3; j++) {
      const x = 110 + j * 36,
        y = 13 + i * 25;
      box(x, y, 31, 21, ochre);
      box(x + 2, y + 2, 27, 17, edge);
      if (i === 1 && j === 0) {
        r(x + 6, y + 10, 19, 7, water);
        r(x + 5, y + 8, 21, 1, cream);
        r(x + 4, y + 7, 1, 11, glint);
        r(x + 26, y + 7, 1, 11, glint);
      } else
        put(
          ['Letter', 'Blue vase', 'Teapot', 'Water jug', 'Cloth roll', 'Book'][i * 3 + j],
          x + 16,
          y + 16
        );
    }
  if (s.hi) put('Loaf', 165, 11);
  place('Examples of old requests', 'cupboard', 104, 5, 114, 62);
  mat(t, 53, 81, 215, 85, plum, gold, 3);
  person(159, 90, 'Tahir', 108);
  deck(t, 69, 141, 182, 47, jade);
  for (let k = 0; k < 3; k++) {
    const x = 100 + 60 * k;
    oval(x, 113, 20, 11, dark);
    oval(x, 112, 18, 10, cream);
    oval(x, 112, 16, 8, sand);
    if (k === 0) for (let i = 0; i < 4; i++) r(x - 6 + i * 4, 110 + (i % 2) * 3, 2, 2, oak);
    if (k === 1) {
      oval(x, 111, 11, 5, rust);
      for (let i = -4; i <= 4; i += 4) line(x + i - 2, 113, x + i + 2, 109, edge);
    }
    if (k === 2 && (!s.hi || s.complete)) {
      oval(x, 111, 11, 5, edge);
      oval(x, 110, 10, 5, ochre);
      for (let i = -4; i <= 4; i += 4) line(x + i - 2, 111, x + i + 2, 107, cream);
      for (let i = -1; i <= 1; i++) r(x + i * 6, 96 + (i % 2), 1, 6, glint);
    }
    place(['Crumbs', 'Clay bread', 'Warm loaf'][k], 'terms', x - 20, 101, 41, 23);
  }
  if (s.complete) coin(t, 192, 111);
  hero(s.x ?? 160, 154);
}
const views = [jar, partners, forge, change, eve, council, literal];
export function paint(g, people, s = {}, frame = 0) {
  const t = start(g, people, frame, s);
  views[s.i ?? 0](t, s);
  return t.things;
}
