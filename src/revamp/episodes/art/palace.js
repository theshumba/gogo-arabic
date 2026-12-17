// White limestone and cobalt inlay. The seven inner courts of the Palace.
import { inks } from '../../life/pixels.js';
import { deck, mat, lamp, basket, tree, shelf } from '../../threeRoads/arcades.js';
import { start, arch, yard, grove, room, sky } from './rooms.js';
const {
  ink,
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
  grey,
  night,
  jade,
  sea,
  air,
  leaf,
  pine,
  water,
  lime,
} = inks;
function court(t, gate = false) {
  const { r, box, tile, place, oval } = t;
  r(0, 0, 320, 192, limestone);
  for (let j = 0; j < 16; j++) {
    for (let i = 0; i < 16; i++) {
      const x = i * 20,
        y = j * 12;
      r(x, y, 19, 11, (j + 5 * i) % 11 ? cream : linen);
      r(x + 1, y, 17, 1, glint);
      r(x, y + 3, 2, 6, ray);
      if (j % 3 === 0 && i % 2 === 0) {
        r(x + 7, y + 4, 5, 3, jade);
        r(x + 9, y + 3, 1, 5, sea);
      }
    }
  }
  place('Inlaid limestone', 'ground', 0, 0, 320, 192);
  if (gate) {
    sky(t);
    r(0, 0, 320, 14, sea);
    r(0, 9, 320, 12, air);
    oval(66, 12, 10, 10, glint);
    for (let i = 0; i < 8; i++) r(24 + 38 * i, 6 + (i % 3) * 5, 21, 1, ray);
  }
  const y = gate ? 27 : 2;
  box(0, y, 320, 66 - y, glint);
  r(2, y + 5, 316, 8, night);
  tile(4, y + 6, 312, 6, 6, sea, gold);
  r(1, 57, 318, 7, jade);
  r(2, 59, 316, 2, air);
  r(0, 66, 320, 6, shade);
  for (let k = 0; k < 20; k++) {
    const x = 3 + 16 * k;
    if (gate) {
      box(x, 19, 11, 10, cream);
      r(x + 2, 20, 3, 6, glint);
    } else {
      r(x, 1, 11, 4, limestone);
      r(x + 1, 1, 5, 3, cream);
    }
  }
  for (let k = 0; k < 7; k++) {
    const x = 28 + k * 44;
    if (gate && k === 3) {
      arch(t, x, 68, 42, 61, jade);
      r(x - 15, 54, 30, 12, grey);
      r(x - 15, 62, 30, 4, stone);
      continue;
    }
    if (k === 3 && !gate) continue;
    arch(t, x, 62, 30, gate ? 30 : 43, gate ? stone : jade);
    const top = gate ? 42 : 29;
    for (let u = -9; u <= 9; u += 6) {
      r(x + u, top, 2, 61 - top, jade);
      r(x + u, top, 1, 61 - top, sea);
    }
    for (let v = top + 5; v < 60; v += 9) r(x - 11, v, 23, 1, ochre);
  }
  for (let k = 0; k < 8; k++) {
    const x = Math.min(313, 6 + k * 44);
    box(x - 3, y + 7, 7, 62 - y, cream);
    r(x - 2, y + 11, 2, 50 - y, glint);
    r(x + 1, y + 12, 2, 51 - y, stone);
    for (const top of [y + 5, 60]) {
      box(x - 6, top, 13, 7, limestone);
      r(x - 4, top + 1, 8, 2, cream);
    }
    r(x - 4, 68, 10, 7, shade);
  }
  if (!gate) {
    box(139, 19, 43, 44, limestone);
    tile(141, 21, 39, 40, 0, jade, gold);
    box(144, 24, 33, 34, jade);
    lamp(t, 160, 34, 24);
  }
  place('Painted arcade', 'wall', 0, 0, 320, 68);
}
function sheet(t, x, y, w, h, sealed = false) {
  const { r, box, place, oval } = t;
  r(x + 2, y + 2, w, h, shade);
  box(x, y, w, h, glint);
  r(x + 2, y + 1, w - 4, 1, cream);
  for (let k = 0; k < Math.floor((h - 5) / 4); k++) {
    const n = w - 7 - ((k * 3) % 7);
    if (n > 0) r(x + w - n - 3, y + 4 + 4 * k, n, 1, k ? grey : ink);
  }
  if (sealed) {
    oval(x + 6, y + h - 6, 4, 4, red);
    r(x + 5, y + h - 8, 3, 3, gold);
    r(x + 6, y + h - 7, 1, 3, rust);
  }
  place(sealed ? 'Stamped copy' : 'Sheet', 'paper', x, y, w, h);
}
function receipt(t, s) {
  const { r, box, put, person, hero, place, oval } = t;
  court(t, true);
  tree(t, 29, 87, 35, true);
  tree(t, 286, 87, 35, true);
  mat(t, 91, 69, 138, 113, jade, cream, 4);
  person(138, 91, 'Nuri', 103);
  person(192, 91, 'Ruwayda', 113);
  deck(t, 93, 135, 135, 36, plum);
  put('Ink pot', 213, 116);
  sheet(t, 105, 94, 28, 27, true);
  for (let k = 0; k < 3; k++) sheet(t, 142 - k, 92 - k, 43, 28, s.stamp);
  for (let k = 0; k < (s.nods ?? 2); k++) {
    box(144 + 10 * k, 113, 8, 6, jade);
    r(146 + 10 * k, 114, 4, 2, air);
  }
  oval(196, 113, 7, 4, edge);
  oval(196, 109, 5, 6, rust);
  box(192, 98, 9, 9, ochre);
  place('Clay seal', 'tool', 188, 98, 16, 20);
  person(85, 144, 'Husam', 120, 'right');
  mat(t, 12, 117, 55, 54, plum, gold, 1);
  basket(t, 32, 142);
  put('Water jar', 52, 148, jade);
  for (const [x, y, k] of [
    [257, 125, 149],
    [276, 151, 111],
    [246, 167, 124],
  ])
    person(x, y, 'Petitioner', k, 'left');
  grove(t, 34, 177, 29, 10);
  grove(t, 288, 176, 25, 10);
  hero(s.x ?? 160, 162);
}
function envelope(t, x, y, sealed) {
  const { box, line, oval, place } = t;
  box(x - 15, y - 9, 31, 18, cream);
  line(x - 13, y - 7, x, y + 1, oak);
  line(x, y + 1, x + 13, y - 7, oak);
  if (sealed) oval(x, y + 1, 3, 3, rust);
  place('Envelope', 'letter', x - 15, y - 9, 31, 18);
}
function nabil(t, s) {
  const { r, box, oval, place, put, person, line, hero } = t;
  room(t, jade);
  for (let k = 0; k < 3; k++) {
    const x = 76 + 84 * k;
    box(x - 31, 24, 62, 46, oak);
    box(x - 28, 26, 56, 36, edge);
    for (let j = 0; j < 5; j++) r(x - 25 + 11 * j, 29, 6, 30, dark);
    r(x - 30, 63, 60, 2, sand);
    box(x - 25, 29, 50, 31, [jade, rust, grey][k]);
    if (!k)
      for (const [dx, dy, w] of [
        [-12, 49, 9],
        [1, 51, 6],
        [11, 45, 11],
      ]) {
        oval(x + dx, dy, w, 6, dark);
        oval(x + dx, dy - 2, w - 1, 5, stone);
        r(x + dx - 3, dy - 6, 5, 2, cream);
      }
    if (k === 1) {
      for (let j = 0; j < 3; j++) {
        box(x - 16, 36 + 6 * j, 32, 7, sand);
        r(x - 14, 39 + 6 * j, 20, 1, ochre);
      }
      line(x - 9, 34, x + 13, 55, ink);
      line(x - 8, 34, x + 14, 55, cream);
      box(x - 16, 34, 18, 7, night);
      r(x - 13, 35, 13, 1, air);
    }
    if (k === 2)
      for (let j = 0; j < 20; j++) {
        const a = 1 + j;
        r(x - a, 35 + j, 2 * a, 1, j < 9 ? glint : stone);
        r(x, 35 + j, a, 1, j < 6 ? cream : oak);
      }
    place(['Stones', 'Repairs', 'Crossing'][k], 'sign', x - 25, 29, 50, 31);
    if ((s.sent ?? 1) & (1 << k)) envelope(t, x, 63, true);
  }
  mat(t, 33, 104, 254, 55, plum, cream, 2);
  person(140, 98, 'Raif', 124);
  person(256, 102, 'Mail runner', 117, 'left');
  deck(t, 48, 134, 224, 38, plum);
  for (let k = 0; k < 3; k++) {
    const x = 76 + 84 * k;
    box(x - 23, 99, 46, 22, dark);
    box(x - 21, 100, 42, 17, oak);
    if (s.replies) for (let j = 0; j < 3; j++) envelope(t, x - j, 111 - j * 2, j > 1);
    else if (!((s.sent ?? 1) & (1 << k))) envelope(t, x, 107, false);
  }
  put('Ink pot', 115, 113);
  sheet(t, 191, 97, 19, 24);
  person(34, 144, 'Wafiq', 144, 'right');
  basket(t, 259, 158, 0);
  hero(s.x ?? 160, 164);
}
function pool(t, x, y) {
  const { r, box, oval, line, frame, place } = t;
  for (const [dy, w, h, c] of [
    [6, 47, 20, shade],
    [4, 45, 19, dark],
    [2, 44, 19, stone],
    [0, 44, 18, glint],
    [-1, 38, 15, jade],
    [-1, 36, 14, sea],
    [-3, 30, 11, water],
  ])
    oval(x, y + dy, w, h, c);
  for (let i = 0; i < 8; i++)
    r(x - 26 + ((i * 7 + frame) % 48), y - 6 + ((3 * i) % 13), 6, 1, glint);
  box(x - 5, y - 24, 11, 27, limestone);
  r(x - 2, y - 22, 3, 20, glint);
  oval(x, y - 24, 20, 7, stone);
  oval(x, y - 26, 20, 7, glint);
  oval(x, y - 26, 16, 5, sea);
  for (let i of [-1, 1]) {
    for (let j = 0; j < 16; j++) {
      const v = y - 26 + Math.floor((j * j) / 10);
      line(x + i * (13 + j), v, x + i * (14 + j), v + 2, water);
      if ((frame + j) % 3) r(x + i * (13 + j), v, 1, 2, glint);
    }
  }
  oval(x, y - 32, 7, 6, jade);
  r(x - 2, y - 46, 4, 13, air);
  oval(x, y - 46, 4 + (frame % 2), 3, water);
  r(x - 1, y - 48, 2, 15, glint);
  place('Gallery fountain', 'water', x - 45, y - 49, 90, 70);
}
function fell(t, s) {
  const { r, box, person, hero, place, oval } = t;
  court(t);
  pool(t, 160, 108);
  for (let i = 0; i < 2; i++) {
    const x = 66 + i * 188;
    box(x - 30, 75, 60, 74, edge);
    r(x - 26, 77, 52, 62, ochre);
    sheet(t, x - 23, 69, 46, 62);
    for (let j = 0; j < 2; j++) {
      const u = x + 9 - j * 21;
      box(u - 6, 87, 14, 9, jade);
      r(u - 4, 88, 8, 2, air);
      const vy = 81;
      // Right sheet names Rashida first and gives her the curl. The left sheet reverses only the marks.
      if (j !== i) oval(u, vy, 3, 3, red);
      else r(u - 4, vy, 9, 2, red);
    }
    if (s.above === i) {
      r(x - 15, 103, 30, 7, rust);
      r(x - 12, 105, 23, 2, cream);
    }
    place('Reading marks', 'detail', x - 19, 78, 38, 26);
  }
  for (let i = 0; i < (s.towels ?? 11); i++) {
    const x = 14 + Math.floor(i / 6) * 262,
      y = 167 - (i % 6) * 5;
    box(x, y, 30, 9, ink);
    r(x + 2, y + 1, 26, 6, i % 2 ? air : cream);
    r(x + 5, y + 1, 2, 6, jade);
    r(x + 22, y + 1, 2, 6, jade);
  }
  place('Towels', 'stack', 14, 140, 30, 36);
  place('More towels', 'stack', 276, 140, 30, 36);
  if (s.notice) {
    box(139, 109, 42, 17, glint);
    r(144, 116, 30, 2, red);
    place('No soap', 'sign', 139, 109, 42, 17);
  }
  person(117, 145, 'Husayn', 126, 'right');
  person(202, 145, 'Thurayya', 140, 'left');
  person(82, 172, 'Rashida', 114, 'right');
  hero(s.x ?? 159, 169);
}
function bucket(t, x, y, watered) {
  const { box, oval, r, place } = t;
  oval(x, y, 13, 3, shade);
  box(x - 10, y - 14, 21, 15, grey);
  for (let i = 0; i < 4; i++) r(x - 8 + 5 * i, y - 11, 2, 10, i % 2 ? cream : stone);
  box(x - 8, y - 21, 17, 10, oak);
  r(x - 6, y - 19, 13, 6, cream);
  oval(x, y - 14, 11, 5, ink);
  oval(x, y - 14, 10, 4, glint);
  oval(x, y - 14, 8, 3, watered ? sea : dark);
  if (watered) r(x - 3, y - 16, 9, 2, air);
  place('Bucket', 'container', x - 10, y - 21, 21, 23);
}
function wheat(t, x, y, c) {
  const { line, r, place } = t;
  line(x, y, x, y - 16, c);
  for (let i = 0; i < 3; i++)
    for (const d of [-1, 1]) {
      line(x, y - 3 - i * 4, x + 4 * d, y - 6 - i * 4, c);
      r(x + 3 * d - 1, y - 7 - i * 4, 3, 2, c);
    }
  place('Ear of wheat', 'mark', x - 5, y - 16, 11, 17);
}
function lemon(t, s) {
  const { r, box, line, oval, put, hero, person, place } = t;
  yard(t);
  box(0, 8, 320, 46, glint);
  r(0, 11, 320, 6, jade);
  r(0, 19, 320, 2, gold);
  r(0, 51, 320, 4, stone);
  r(0, 55, 320, 4, shade);
  for (let x = 7; x < 310; x += 24) box(x, 2, 10, 8, cream);
  for (const x of [49, 132]) {
    box(x - 35, 38, 70, 56, stone);
    box(x - 33, 38, 66, 52, oak);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 3; j++) {
        const u = x - 25 + i * 16,
          v = 50 + j * 15;
        oval(u, v, 6, 4, pine);
        line(u, v, u - 5, v - 6, leaf);
        oval(u + 3, v - 4, 3, 4, leaf);
        r(u + 1, v - 6, 3, 2, lime);
        oval(u - 3, v - 1, 2, 2, x > 60 ? rust : gold);
      }
    place('Planted bed', 'garden', x - 35, 38, 70, 56);
  }
  r(0, 94, 163, 15, edge);
  r(0, 96, 163, 11, jade);
  r(0, 97, 160, 8, sea);
  for (let k = 0; k < 10; k++) r(4 + k * 16, 98 + (k % 4), 8, 1, air);
  if (s.found) {
    r(168, 57, 150, 61, cream);
    tree(t, 202, 82, 39);
    for (let i = 0; i < 8; i++) {
      const x = 187 + (i % 4) * 10 + (i > 3 ? 2 : 0),
        y = 33 + Math.floor(i / 4) * 15 + (i % 3);
      oval(x, y, 3, 4, gold);
      r(x - 2, y - 2, 2, 3, glint);
    }
    place('Lemons', 'fruit', 184, 28, 40, 25);
    box(239, 45, 62, 45, oak);
    oval(270, 42, 30, 21, edge);
    oval(270, 42, 29, 20, ochre);
    r(240, 43, 59, 41, ochre);
    for (let k = 0; k < 4; k++) r(240, 54 + 8 * k, 58, 1, rust);
    box(255, 27, 30, 21, cream);
    wheat(t, 270, 45, edge);
    arch(t, 270, 84, 28, 30, limestone);
    box(230, 85, 80, 6, limestone);
    place('Unlit oven', 'landmark', 230, 21, 80, 70);
    grove(t, 177, 107, 13, 11);
    grove(t, 277, 107, 36, 11);
    basket(t, 286, 152, 0);
    put('Cup', 297, 145, jade);
  } else {
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 4; i++) grove(t, 188 + 35 * i, 30 + j * 19, 20, 14);
    box(195, 83, 39, 32, oak);
    for (let i = 0; i < 4; i++) r(198 + 9 * i, 86, 6, 27, ochre);
    box(193, 96, 40, 5, edge);
    oval(226, 99, 3, 3, gold);
    place('Closed gate', 'gate', 193, 83, 41, 32);
  }
  if (s.trail ?? true)
    for (let i = 0; i < 10; i++)
      oval(141 + i * 8, 138 - Math.floor(i * 2.8) + (i % 2 ? 6 : 0), 4, 2, stone);
  for (let i = 0; i < 3; i++) bucket(t, 32 + 44 * i, 143, ((s.watered ?? 7) & (1 << i)) !== 0);
  person(143, 136, 'Hazim', 130, 'left');
  if (s.shade) person(210, 116, 'Zuhair', 109);
  grove(t, 42, 180, 33, 8);
  grove(t, 277, 181, 31, 8);
  hero(s.x ?? 179, 165);
}
function pillow(t, x, y, c) {
  const { box, r, oval, place } = t;
  oval(x + 1, y + 5, 13, 5, shade);
  box(x - 11, y - 6, 22, 13, c);
  r(x - 8, y - 4, 16, 8, ray);
  r(x - 8, y - 5, 16, 1, cream);
  r(x - 2, y - 2, 4, 4, gold);
  r(x - 1, y - 1, 2, 2, dark);
  place('Reading cushion', 'seat', x - 11, y - 6, 22, 13);
}
function circle(t, s) {
  const { person, hero, put } = t;
  room(t, plum);
  arch(t, 160, 63, 38, 51, rust);
  mat(t, 40, 71, 242, 88, red, sand, 1);
  for (let k = 0; k < 12; k++) {
    const a = (2 * Math.PI * k) / 12;
    const left = s.pairs ? k < 6 : k % 2 === 0;
    const split = (s.split ?? true) && k < (s.moved ?? 12);
    const x = split ? (k < 6 ? 101 : 219) + 44 * Math.cos(2 * a) : 160 + 98 * Math.cos(a);
    const y = 110 + 30 * Math.sin(split ? 2 * a : a);
    pillow(t, Math.round(x), Math.round(y), left ? jade : plum);
  }
  if (s.split ?? true) {
    put('Book', 101, 111);
    put('Ink pot', 219, 111, gold);
  } else put('Book', 160, 111);
  person(30, 110, 'Afaf', 108, 'right');
  person(290, 110, 'Sadiqa', 145, 'left');
  person(202, 70, 'Abeer', 110);
  if (s.joined) pillow(t, 225, 168, jade);
  person(s.joined ? 225 : 160, s.joined ? 169 : 61, 'Layla', 106, s.joined ? 'left' : 'down');
  hero(s.x ?? 148, 169);
}
function keepsake(t, x, y, k) {
  const { r, oval, box, place, line } = t;
  if (k === 0) {
    oval(x, y - 5, 10, 5, edge);
    oval(x, y - 6, 9, 5, ochre);
    for (let n = 0; n < 3; n++) line(x - 6 + 5 * n, y - 5, x - 3 + 5 * n, y - 9, cream);
  }
  if (k === 1) {
    box(x - 8, y - 15, 17, 15, jade);
    r(x - 6, y - 4, 13, 2, cream);
    r(x - 5, y - 13, 3, 7, air);
  }
  if (k === 2) {
    oval(x, y - 7, 7, 7, rust);
    box(x - 6, y - 16, 13, 7, sand);
    r(x - 5, y - 12, 11, 2, cream);
    r(x - 3, y - 8, 2, 6, ochre);
  }
  if (k === 3) wheat(t, x, y, oak);
  if (k === 4) {
    box(x - 9, y - 14, 19, 14, plum);
    for (let n = 0; n < 3; n++) r(x - 7, y - 12 + 4 * n, 15, 2, cream);
  }
  if (k === 5) envelope(t, x, y - 7, true);
  if (k === 6) {
    line(x, y - 19, x, y, edge);
    for (let n = 0; n < 13; n++) r(x + 1, y - 18 + n, n + 1, 1, air);
    r(x - 11, y - 3, 24, 4, rust);
  }
  if (k === 7) {
    oval(x, y - 6, 8, 6, rust);
    oval(x, y - 10, 6, 5, red);
    r(x - 3, y - 12, 5, 4, gold);
  }
  place(
    ['Loaf', 'Book', 'Jar', 'Wheat', 'Cloth', 'Envelope', 'Sail', 'Stamp'][k],
    'keepsake',
    x - 13,
    y - 20,
    27,
    21
  );
}
function audience(t, s) {
  const { r, box, person, hero, put } = t;
  court(t);
  mat(t, 60, 65, 200, 112, red, cream, 0);
  box(123, 62, 74, 19, limestone);
  for (let i = 0; i < 3; i++) r(124, 64 + i * 6, 72, 2, cream);
  person(160, 75, 'Rafid', 135);
  for (const side of [0, 1])
    for (let j = 0; j < 3; j++)
      for (let h = 0; h < 2; h++) {
        const y = 90 + 31 * j + h * 9,
          x = side ? 302 - h * 22 : 18 + h * 22;
        pillow(t, x, y, h ? red : jade);
        person(
          x,
          y,
          [
            'Ghassan',
            'Nadim',
            'Hilal',
            'Visitor',
            'Maryam',
            'Visitor',
            'Raif',
            'Nuri',
            'Husayn',
            'Abeer',
            'Husam',
            'Visitor',
          ][side * 6 + 2 * j + h],
          100 + side * 23 + j * 6 + h * 3,
          side ? 'left' : 'right'
        );
      }
  deck(t, 72, 109, 176, 25, jade);
  put('Ink pot', 235, 94);
  sheet(t, 145, 75, 32, 21);
  deck(t, 36, 146, 248, 32);
  for (let i = 0; i < 8; i++) {
    const x = 262 - i * 29;
    box(x - 13, 117, 27, 16, [rust, jade, plum, oak][i % 4]);
    r(x - 12, 118, 25, 11, linen);
    if (i < (s.items ?? 8)) keepsake(t, x, 128, i);
  }
  if (s.copy) sheet(t, 219, 144, 33, 27, true);
  hero(s.x ?? 160, 168);
}
function morning(t, s) {
  const { r, oval, box, person, hero, put, place } = t;
  if (s.hall || s.window) {
    room(t, jade, true);
    for (const x of [88, 179])
      shelf(t, x, 60, 53, [
        ['Book', 'Ink pot', 'Book'],
        ['Scroll', 'Book', 'Book', 'Book'],
        ['Book', 'Book'],
      ]);
    if (s.window) arch(t, 160, 61, 37, 50, jade);
    else lamp(t, 160, 35, 11);
    mat(t, 78, 68, 166, 105, plum, cream, 6);
    deck(t, 75, 135, 170, 45, red);
    put('Ink pot', 231, 111);
    for (let i = 0; i < 8; i++) {
      const x = 100 + 36 * (i % 4),
        y = 86 + 20 * Math.floor(i / 4);
      if (i < 7 || s.eighth) sheet(t, x - 13, y, 27, 18, s.eighth && i === 7);
      else box(x - 13, y, 27, 18, edge);
    }
    person(161, 83, s.hall ? 'Sakina' : 'Rashida', s.hall ? 117 : 114);
    if (s.window) person(47, 105, 'Faris', 105, 'right');
    basket(t, 94, 156, 0);
    hero(s.x ?? 160, 161);
    return;
  }
  court(t, true);
  for (const x of [36, 282]) tree(t, x, 96, 45, true);
  mat(t, 121, 73, 79, 114, jade, gold, 1);
  if (s.cart ?? true) {
    for (const x of [209, 264]) {
      oval(x, 128, 12, 12, dark);
      oval(x, 127, 9, 9, ochre);
      oval(x, 127, 4, 4, night);
    }
    box(201, 93, 72, 29, edge);
    r(202, 94, 70, 25, ochre);
    for (let j = 0; j < 3; j++) r(204, 100 + j * 7, 66, 3, oak);
    for (const x of [216, 236, 256]) basket(t, x, 100, 3, x === 236 ? gold : rust);
    box(267, 108, 29, 5, oak);
    place('Passing cart', 'cart', 199, 91, 98, 50);
    person(301, 125, 'Carter', 141, 'left');
  } else grove(t, 267, 126, 43, 11);
  person(162, 98, 'Faris', 105);
  basket(t, 128, 130, 0);
  if (s.loaf) keepsake(t, 128, 126, 0);
  if (s.paper) sheet(t, 175, 112, 35, 24);
  grove(t, 65, 176, 42, 11);
  hero(s.x ?? 160, 159);
}
const scenes = [receipt, nabil, fell, lemon, circle, audience, morning];
export function paint(g, people, s = {}, frame = 0) {
  const t = start(g, people, frame, s);
  scenes[s.i ?? 0](t, s);
  return t.things;
}
