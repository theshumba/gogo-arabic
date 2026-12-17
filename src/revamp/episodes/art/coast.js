// Terraces of sandstone above turquoise water. A red cord and an empty
// line connect the two sides of the harbour.
import { inks, swatch } from '../../life/pixels.js';
import { deck, mat, post, tree, basket } from '../../threeRoads/arcades.js';
import { start, room, arch, yard } from './rooms.js';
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
  water,
  light,
} = inks;
const blue = swatch(11),
  deep = swatch(12);
function shore(t, y, late = false) {
  const { r, oval, place, frame } = t;
  for (const [j, c] of (late
    ? [night, plum, rust, sand, gold]
    : [blue, sea, water, air, cream]
  ).entries())
    r(0, j * 8, 320, 8, c);
  const sun = late ? 88 : 252;
  oval(sun, late ? 31 : 19, 10, 10, light);
  for (const [x, v, w] of [
    [54, 21, 38],
    [97, 14, 18],
    [225, 23, 29],
    [286, 11, 22],
  ]) {
    r(x, v, w, 1, glint);
    r(x + 4, v - 2, Math.floor(w / 2), 2, cream);
  }
  r(0, 39, 320, 153, late ? deep : blue);
  r(0, 41, 320, 151, late ? blue : sea);
  r(0, 40, 320, 1, light);
  for (let k = 0; k < 300; k++) {
    const x = 4 + ((k * 173) % 299),
      v = 42 + ((k * 283) % 146);
    if (v > y) continue;
    const f = (k + frame) % 9;
    r(
      x + Math.min(f, 8 - f),
      v,
      2 + (k % 11),
      1,
      Math.abs(x - sun) < v / 6 + 4 && f < 6 ? cream : f > 6 ? blue : water
    );
  }
  for (let j = 0; j < 12; j++) {
    const u = j * 10;
    r(u, 38 - (j % 5), 10, 5 + (j % 5), late ? plum : jade);
    r(u + 2, 36 - (j % 5), 4, 2, late ? grey : blue);
  }
  place('Harbour beyond the reef', 'sea', 0, 0, 320, y);
}
function planks(t, x, y, w, h) {
  const { r, place } = t;
  r(x, y, w, h, dark);
  r(x, y, w, 1, cream);
  for (let j = 0; j < Math.floor(h / 8); j++) {
    const u = y + 1 + j * 8;
    r(x + 1, u, w - 2, 7, j % 3 ? oak : ochre);
    r(x + 1, u, w - 2, 1, sand);
    for (let k = 0; k < Math.floor(w / 48); k++) {
      const v = x + (j % 2) * 14 + k * 48;
      r(v + 1, u, 1, 7, dark);
      r(v + 4, u + 3, 1, 1, ink);
      if (v + 32 < x + w) {
        r(v + 10, u + 2, 16, 1, shade);
        r(v + 22, u + 5, 7, 1, ray);
      }
    }
  }
  place('Boards by the water', 'ground', x, y, w, h);
}
function quayPost(t, x, y, h = 21) {
  const { box, r, place } = t;
  box(x - 6, y - h, 12, h, oak);
  r(x - 4, y - h + 3, 2, h - 5, ochre);
  for (let k = 0; k < 3; k++) box(x - 8, y - h + 5 + k * 3, 16, 4, sand, edge);
  place('Mooring post', 'quay', x - 8, y - h, 16, h);
}
function ship(t, x, y) {
  const { box, r, oval, line, place } = t;
  oval(x, y, 66, 4, blue);
  r(x - 72, y, 141, 1, water);
  r(x + 2, y - 62, 3, 60, dark);
  r(x + 3, y - 61, 1, 56, sand);
  for (let k = 0; k < 44; k++) {
    const w = 7 + Math.floor(k * 1.2);
    r(x + 8 - w, y - 55 + k, w, 1, k % 13 === 0 ? limestone : cream);
    r(x + 10, y - 55 + k, 2 + Math.floor(k * 0.66), 1, k % 13 ? linen : stone);
  }
  line(x - 57, y - 9, x + 1, y - 53, oak);
  line(x + 2, y - 58, x + 47, y - 13, edge);
  box(x - 36, y - 16, 24, 13, rust);
  box(x - 39, y - 18, 30, 4, oak);
  for (let j = 0; j < 3; j++) r(x - 33 + 7 * j, y - 12, 4, 4, dark);
  for (let j = 0; j < 12; j++) {
    const half = 62 - j;
    r(
      x - half,
      y - 12 + j,
      half * 2,
      1,
      [ink, oak, sand, red, red, dark, ochre, oak, edge, oak, dark, ink][j]
    );
  }
  for (let k = 0; k < 12; k++) r(x + 4 + k, y - 62, 1, 6 - Math.floor(k * 0.4), red);
  place('Ship at anchor', 'ship', x - 66, y - 62, 132, 67);
}
function crate(t, x, y, w = 22) {
  const { box, r, line, place } = t;
  box(x, y - w, w, w, ochre);
  for (let i = 3; i < w - 1; i += 4) r(x + i, y - w + 2, 1, w - 4, edge);
  line(x + 1, y - 2, x + w - 3, y - w + 3, cream);
  line(x + 2, y - 2, x + w - 2, y - w + 3, oak);
  r(x + 1, y - 3, w - 2, 2, oak);
  place('Crate', 'wood', x, y - w, w, w);
}
function book(t, x, y, glow = 0) {
  const { r, box, oval, place } = t;
  box(x, y, 72, 35, red);
  box(x + 1, y - 2, 35, 34, linen);
  box(x + 36, y - 2, 35, 34, cream);
  for (let k = 0; k < 5; k++) {
    r(x + 6, y + 3 + k * 6, 23 - k * 2, 1, ochre);
    if (k !== 3) r(x + 41, y + 3 + k * 6, 16 + k * 2, 1, stone);
  }
  if (glow) oval(x + 41, y + 22, 2, 2, plum);
  if (glow === 2) r(x + 46, y + 21, 13, 1, red);
  place('Register with a space', 'book', x, y - 2, 72, 37);
}
function register(t, s) {
  const { hero, person, put, r, oval } = t;
  shore(t, 88, s.late);
  ship(t, 213, 75);
  planks(t, 0, 77, 320, 115);
  for (const x of [19, 301]) quayPost(t, x, 80, 30);
  crate(t, 25, 113);
  crate(t, 43, 130);
  mat(t, 74, 97, 180, 76, plum, gold, 0);
  person(84, 96, 'Rana', 115);
  person(141, 97, 'Samir', 127);
  if (s.here ?? true) person(201, 94, 'Husam', 118);
  person(270, 112, 'Kamal', 139, 'left');
  deck(t, 94, 152, 142, 48, jade);
  book(t, 124, 110, s.glow);
  put('Ink pot', 111, 127);
  put('Book', 213, 122);
  for (let k = 0; k < 3; k++) {
    oval(204 + k * 8, 134, 3, 3, k < (s.knots ?? 2) ? red : gold);
    r(204 + k * 8, 134, 6, 1, oak);
  }
  basket(t, 264, 177, 5, red);
  person(63, 162, 'Fadil', 125, 'right');
  hero(s.x ?? 163, 177);
}
function boatyard(t, s) {
  const { r, line, box, person, hero, put, place } = t;
  shore(t, 84);
  planks(t, 0, 76, 320, 116);
  for (const x of [16, 301]) quayPost(t, x, 80);
  box(22, 83, 90, 35, edge);
  for (let k = 0; k < 11; k++) box(25, 80 + 3 * k, 83, 6, k % 2 ? sand : ochre);
  box(36, 86, 61, 19, red);
  put('Ink pot', 66, 100);
  for (const x of [114, 176]) box(x, 96, 16, 44, dark);
  for (let k = 0; k < 25; k++) {
    const h = 99 - k;
    r(142 - h, 73 + k, 2 * h, 1, k % 6 === 0 ? dark : k === 3 ? cream : k < 7 ? red : oak);
  }
  if (!s.timber) {
    for (let k = 0; k < 5; k++) line(88 + k * 4, 74 + 5 * k, 89 + k * 4, 78 + 5 * k, night);
  } else {
    box(81, 77, 46, 14, ochre);
    r(88, 83, 32, 2, cream);
  }
  place('Hull on trestles', 'boat', 42, 72, 201, 29);
  box(148, 8, 6, 67, oak);
  line(113, 12, 206, 19, edge);
  const mask = s.mask ?? (1 << (s.seams ?? 0)) - 1;
  for (let k = 0; k < 52; k++) {
    const w = 15 + Math.floor(k * 0.95);
    r(151 - w, 15 + k, w, 1, k % 12 === 4 ? limestone : cream);
    if (k < 6 || k >= 38 || mask & (1 << Math.floor((k - 6) / 8)))
      r(150, 15 + k, 19 + Math.floor(k * 0.67), 1, linen);
    else r(155 + Math.floor(4 * Math.sin(k * 0.3)), 15 + k, 14 + Math.floor(k * 0.67), 1, linen);
  }
  for (let i = 0; i < 4; i++) line(112 + i, 12, 206 + i, 19, edge);
  for (let k = 0; k < 4; k++) if (mask & (1 << k)) line(144, 25 + k * 8, 167, 23 + k * 8, rust);
  place('Torn canvas', 'sail', 86, 13, 133, 56);
  box(230, 102, 72, 47, edge);
  box(232, 98, 68, 46, cream);
  for (let j = 0; j < 4; j++) r(239, 112 + j * 8, 43 - j * 2, 2, stone);
  if (s.signed) r(239, 104, 23, 2, ink);
  place('Yasir’s work account', 'paper', 230, 98, 72, 50);
  person(250, 94, 'Yasir', 114, 'left');
  person(27, 137, 'Marwan', 137, 'right');
  person(291, 166, 'Yunus', 118, 'left');
  mat(t, 57, 143, 140, 37, jade, cream);
  for (let k = 0; k < 3; k++) box(61, 143 + 6 * k, 56, 6, sand);
  hero(s.x ?? 160, 175);
}
function board(t, s) {
  const { box, r, oval, line, person, hero, place, put } = t;
  yard(t, linen, limestone);
  shore(t, 64, s.late);
  // Dry sand picks up the shadow from the junction.
  r(0, 62, 320, 130, linen);
  for (let j = 0; j < 92; j++) {
    const x = 6 + ((j * 49) % 306),
      y = 65 + ((j * 19) % 119);
    oval(x, y, 4, 1, j % 4 ? ray : sand);
  }
  tree(t, 28, 123, 65, true);
  tree(t, 289, 118, 71, true);
  for (const x of [94, 221]) post(t, x, 126, 84);
  box(77, 34, 162, 78, oak);
  box(80, 38, 156, 68, jade);
  for (const [j, x] of [
    [0, 93],
    [1, 171],
  ]) {
    box(x, 44, 49, 55, cream);
    oval(x + 24, 62, 11, 11, j ? night : gold);
    if (j) oval(x + 28, 59, 10, 10, cream);
    for (let k = 0; k < 3; k++) r(x + 8, 80 + k * 4, 25 - k * 3, 1, ochre);
    if (!j && (s.cross ?? true)) {
      line(x + 2, 44, x + 43, 94, red);
      line(x + 2, 45, x + 43, 95, red);
    }
    place(j ? 'Evening notice' : 'Morning notice', 'paper', x, 44, 49, 55);
  }
  const u = s.far ? 259 : 68;
  oval(u, 143, 32, 14, grey);
  oval(u - 2, 139, 30, 11, stone);
  put('Cloth roll', u - 11, 150, red);
  person(u + 6, 135, 'Layla', 122, 'up');
  for (let j = 0; j < 7; j++) {
    r(85 + j * 21, 104, 9, 1, linen);
    r(89 + j * 21, 101, 1, 6, linen);
  }
  person(154, 127, 'Hind', 129, 'left');
  person(31, 167, 'Luay', 132, 'right');
  hero(s.x ?? 178, 164);
}

function islets(t, s) {
  const { oval, r, box, person, hero, place, put } = t;
  shore(t, 191);
  for (const [x, y] of [
    [51, 77],
    [253, 69],
    [172, 155],
  ]) {
    const h = x === 172 ? 31 : 18,
      w = h * 2;
    oval(x, y, w + 9, h + 3, water);
    oval(x, y, w + 5, h + 1, glint);
    oval(x, y, w, h, linen);
    oval(x + 4, y - 3, w - 6, h - 4, cream);
  }
  tree(t, 30, 73, 36, true);
  post(t, 266, 60, 49);
  for (let k = 0; k < 23; k++)
    r(268 + k, 12 + Math.floor(1.5 * Math.sin((k + t.frame) * 0.4)), 1, 9 - Math.floor(k / 3), red);
  for (let k = 0; k < 4; k++) {
    const x = 28 + k * 9;
    box(x, 51, 11, 19, limestone);
    r(x + 1, 47 + (k % 2), 8, 5, oak);
    r(x + 3, 63, 4, 6, ink);
  }
  if (!s.high) {
    for (let k = 0; k < 10; k++) {
      const x = 66 + 10 * k,
        v = 89 + 8 * k;
      oval(x, v, 19, 10, cream);
      oval(x, v, 15, 6, linen);
      r(x - 9, v + 1, 11, 2, sand);
    }
    place('Passage at low tide', 'tideline', 49, 80, 120, 86);
  }
  for (let j = 0; j < 10; j++) {
    const u = 197 + j * 6,
      v = 89 + 6 * j;
    oval(u, v, 24, 13, linen);
    r(u - 8, v, 6, 1, sand);
    r(u + 4, v - 3, 8, 1, cream);
  }
  for (let k = 0; k < 6; k++) {
    const u = 173 + k * 6,
      v = 93 + 8 * k;
    oval(u, v, 18, 11, linen);
    r(u - 7, v, 10, 2, light);
    r(u + 8, v + 3, 3, 1, sand);
  }

  for (const x of [135, 185]) {
    oval(x, 108, 29, 10, blue);
    oval(x, 105, 28, 8, water);
    for (let k = 0; k < 7; k++) {
      const u = x + (x === 135 ? 1 : -1) * k,
        v = 99 - k * 6;
      oval(u, v, 19, 9, k % 3 ? grey : dark);
      oval(u - 3, v - 2, 15, 7, k % 3 ? stone : limestone);
      r(u - 12, v - 4, 9, 1, cream);
    }
  }
  for (let k = 0; k < 6; k++) {
    const u = 131 + k * 11,
      v = 59 - (k < 3 ? k : 5 - k) * 3;
    oval(u, v, 15, 11, grey);
    oval(u - 3, v - 4, 13, 8, stone);
    r(u - 8, v - 8, 12, 2, limestone);
  }
  place('Rock with a passage', 'stone', 109, 39, 98, 68);
  person(241, 89, 'Mays', 138, 'left');
  if (s.shown ?? true) person(166, 93, 'Layla the traveller', 122);
  person(57, 73, 'Layla the fisher', 115, 'right');
  hero(s.high ? 75 : (s.x ?? 165), s.high ? 84 : 169);
  put('Book', s.high ? 47 : 132, s.high ? 83 : 169, red);
  put('Thread', 191, 170, plum);
}
function sourdough(t, s) {
  const { r, box, person, hero, put, place, oval, line } = t;
  room(t, jade);
  arch(t, 160, 79, 82, 55, limestone);
  for (let j = 0; j < 4; j++) r(134, 43 + 9 * j, 52, 9, [air, water, sea, blue][j]);
  for (let k = 0; k < 6; k++) r(134 + ((k * 17) % 41), 63 + k * 2, 5, 1, light);
  box(127, 78, 66, 5, oak);
  box(22, 68, 63, 48, rust);
  box(26, 71, 55, 41, limestone);
  oval(53, 95, 18, 14, dark);
  r(35, 95, 36, 15, dark);
  for (let k = 0; k < 8; k++) {
    const u = 39 + 4 * k,
      rad = 4 + ((k + t.frame) % 5);
    oval(u, 103, 3, rad, rust);
    oval(u, 105, 2, rad - 2, gold);
  }
  put('Water jug', 35, 69, jade);
  person(91, 97, 'Suhaila', 115, 'left');
  person(201, 93, 'Lubaba', 135);
  person(282, 124, 'Hani', 127, 'left');
  mat(t, 60, 143, 205, 34, sea, cream, 0);
  deck(t, 71, 148, 177, 51, jade);
  for (let j = 0; j < 8; j++)
    for (let k = 0; k < 26; k++)
      r(
        82 + 6 * k,
        100 + 5 * j,
        6,
        5,
        (k % 2) + (j % 2) === 0 ? cream : (k % 2) + (j % 2) === 2 ? red : rust
      );
  place('Breakfast cloth in two pieces', 'cloth', 82, 100, 156, 40);
  basket(t, 108, 123, 3, s.open ? light : gold);
  if (s.open) box(98, 119, 21, 11, cream);
  const x = 160,
    y = 126,
    j = s.jar ?? 0;
  if (j === 4) {
    oval(x, y - 8, 15, 14, linen);
    box(x - 9, y - 26, 18, 7, dark);
    box(x + 5, y - 18, 11, 12, cream);
  } else {
    const w = j === 2 ? 16 : 10;
    oval(x, y, w + 1, 5, ink);
    r(x - w, y - 18, 2 * w, 18, jade);
    r(x - w + 1, y - 18, w, 19, sea);
    r(x - 5, y - 17, 2, 17, water);
    if (j === 2) {
      r(x - 17, y - 11, 34, 2, edge);
      r(x - 17, y - 6, 34, 2, edge);
    }
    oval(x, y - 19, w + 1, 6, ink);
    oval(x, y - 19, w - 1, 4, j === 1 ? stone : linen);
    if (s.covered ?? true) box(x - w, y - 23, w * 2, 6, oak);
    else {
      for (let k = 0; k < 5; k++)
        oval(x - 6 + 3 * k, y - 19 + (k % 3), 1, 1, j === 1 ? grey : cream);
      box(179, y - 20, 18, 6, oak);
    }
  }
  place(
    ['Leaven jar', 'Quiet jar', 'Pail of leaven', 'Washed jar', 'Sack of salt'][j],
    'parcel',
    143,
    98,
    34,
    33
  );
  put('Teacup', 212, 123, s.fill ? red : jade);
  line(202, 129, 218, 133, cream);
  if (s.fill) {
    oval(210, 116, 5, 2, cream);
    box(188, 139, 41, 5, linen);
  }
  if (j === 3 || j === 0) person(259, 95, j === 3 ? 'Munawar' : 'Mazhar', 129, 'left');
  hero(s.x ?? 163, 178);
}
function anchored(t, s) {
  const { r, line, box, person, hero, oval, place, put } = t;
  shore(t, 192, s.late);
  ship(t, 217, 78);
  planks(t, 0, 75, 154, 117);
  for (const x of [15, 134]) quayPost(t, x, 85, 36);
  quayPost(t, 132, 138, 27);
  quayPost(t, 131, 179, 19);
  line(132, 122, 181, 72, light);
  line(131, 123, 181, 73, oak);
  line(130, 167, 192, 152, sand);
  for (let k = 0; k < 2; k++) line(183, 138 + k, 132, 126 + k, oak);
  const y = 150 + Math.floor(Math.sin((t.frame % 12) * 0.524));
  oval(224, y, 51, 6, blue);
  oval(224, y - 11, 49, 10, ink);
  oval(224, y - 11, 46, 8, sand);
  for (let j = 0; j < 6; j++) box(187 + 14 * j, y - 17, 7, 14, oak);
  if (s.aboard) person(228, y - 5, 'Zaki', 118, 'left');
  else person(119, 135, 'Zaki', 118, 'right');
  for (let k = 0; k < 9; k++) {
    const w = 50 - k;
    r(224 - w, y + k - 6, w * 2, 1, [edge, linen, oak, red, red, edge, oak, dark, ink][k]);
  }
  r(201, y + 4, 39, 1, light);
  place('A little boat tied fast', 'boat', 174, y - 22, 100, 32);
  mat(t, 15, 105, 75, 52, jade, gold);
  box(27, 112, 47, 33, cream);
  for (let k = 0; k < (s.days ?? 4); k++) {
    r(33, 118 + k * 5, 27, 2, ochre);
    if (k < (s.days ?? 4) - 1) line(32, 119 + k * 5, 62, 116 + k * 5, red);
  }
  place('Crossed dates', 'ticket', 27, 112, 47, 33);
  person(71, 101, 'Safiya', 129, 'right');
  put('Cloth roll', 105, 94, red);
  hero(s.x ?? 88, 171);
}
function seventh(t, s) {
  const { r, box, person, hero, put, place, oval } = t;
  room(t, plum, true);
  for (let j = 0; j < 2; j++) {
    const x = 103 + j * 63;
    box(x, 21, 54, 38, night);
    for (let k = 0; k < 6; k++) {
      const u = x + 3 + k * 8,
        h = 7 + ((7 * k + j) % 4);
      r(u, 32 - h, 6, h, [jade, red, ochre, plum, cream, rust][k]);
      r(u + 1, 31 - h, 4, 1, gold);
      put(k % 2 ? 'Water jug' : 'Honey jar', u + 2, 52, [plum, sea, red][(k + j) % 3]);
    }
    box(x, 33, 54, 4, oak);
    box(x, 53, 54, 4, oak);
    place('Books and two-handled jars', 'shelf', x, 21, 54, 38);
  }
  mat(t, 32, 69, 256, 99, plum, linen, 0);
  mat(t, 44, 82, 41, 73, jade, gold, 1);
  mat(t, 237, 82, 41, 73, jade, gold, 1);
  mat(t, 95, 116, 131, 44, sea, gold, 2);
  person(68, 121, 'Layla', 122, s.back ? 'left' : 'right');
  person(218, 98, 'Maryam', 129, 'left');
  book(t, 124, 71, s.write ? 2 : 0);
  if (s.write) put('Ink pot', 115, 86);
  for (let i = 0; i < 7; i++) {
    const x = 104 + 18 * i;
    oval(x, 135, 8, 8, dark);
    oval(x, 134, 7, 7, sand);
    if (i < (s.items ?? 2)) {
      put(
        ['Book', 'Cloth roll', 'Water jug', 'Teacup', 'Thread', 'Ink pot', 'Honey jar'][i],
        x,
        138,
        [red, plum, jade][i % 3]
      );
    } else oval(x, 134, 3, 3, cream);
  }
  place('The road in pictures', 'mat', 94, 117, 131, 44);
  hero(256, 121, 'left');
}
const scenes = [register, boatyard, board, islets, sourdough, anchored, seventh];
export function paint(g, people, s = {}, frame = 0) {
  const t = start(g, people, frame, s);
  scenes[s.i ?? 0](t, s);
  return t.things;
}
