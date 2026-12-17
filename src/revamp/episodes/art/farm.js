// Reading a field from close by. No animal portraits. Hoofprints,
// rope and water level show exactly what the gatekeeper can report.
import { inks } from '../../life/pixels.js';
import { deck, mat, post, basket, tree } from '../../threeRoads/arcades.js';
import { start, room, grove, arch, sky, yard } from './rooms.js';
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
  jade,
  sea,
  water,
  green,
  pine,
  leaf,
  lime,
} = inks;
function rail(t, x, y, n) {
  const { r, box, place } = t;
  for (const u of [5, 11]) {
    box(x, y - u, 20 * n, 4, oak);
    r(x + 1, y - u + 1, n * 20 - 2, 1, sand);
  }
  for (let i = 0; i <= n; i++) {
    box(x + i * 20 - 2, y - 13, 5, 15, edge);
    r(x + i * 20 - 1, y - 12, 3, 11, oak);
    r(x + i * 20 - 1, y - 11, 3, 1, cream);
  }
  place('Split rail', 'fence', x - 2, y - 13, 20 * n + 5, 15);
}
function meadow(t, mood) {
  const { r, place, line } = t;
  yard(t, linen, limestone);
  sky(t, mood);
  r(0, 47, 320, 21, leaf);
  for (let i = 0; i < 43; i++) {
    const x = i * 7;
    r(x, 49, 6, 19, i % 2 ? green : leaf);
    line(x + 5, 49, x + 16, 66, i % 3 ? lime : gold);
  }
  r(0, 64, 320, 6, shade);
  rail(t, 10, 69, 5);
  rail(t, 210, 69, 5);
  place('Fields below the ridge', 'field', 0, 47, 320, 23);
}
function carrot(t, x, y, k) {
  const { r, oval, line, place } = t;
  oval(x, y, 7, 2, edge);
  r(x - 2, y - 4, 5, 5, rust);
  r(x - 1, y - 4, 2, 3, gold);
  for (const j of [-1, 0, 1]) {
    line(x, y - 3, x + j * 5, y - 8 - k, leaf);
    r(x + j * 5 - 1, y - 11 - k, 3, 4, j ? green : pine);
    r(x + j * 5 - 1, y - 12 - k, 1, 4, lime);
  }
  place('Carrots', 'bed', x - 6, y - 14, 13, 16);
}
function load(t, x, y, sack) {
  const { box, r, oval, line, place } = t;
  oval(x, y, 22, 3, shade);
  if (!sack) {
    box(x - 19, y - 21, 39, 11, oak);
    r(x - 17, y - 19, 35, 1, sand);
    for (const d of [-1, 1]) {
      oval(x + 10 * d, y - 7, 7, 7, dark);
      oval(x + 10 * d, y - 7, 5, 5, ochre);
      line(x + 10 * d - 3, y - 10, x + 10 * d + 3, y - 4, dark);
      line(x + 10 * d - 3, y - 4, x + 10 * d + 3, y - 10, dark);
    }
    line(x - 28, y - 12, x - 18, y - 17, oak);
  }
  const v = y - (sack ? 0 : 20);
  for (let i = sack ? 0 : -1; i <= (sack ? 0 : 1); i++) {
    const u = x + i * 12;
    oval(u, v - 7, 6, 9, edge);
    oval(u, v - 8, 5, 8, cream);
    r(u - 3, v - 16, 7, 2, oak);
    r(u - 4, v - 9, 8, 2, jade);
    r(u - 3, v - 14, 2, 4, glint);
  }
  place(sack ? 'One sack of salt' : 'Salt cart', 'freight', x - 28, v - 18, 49, y - v + 20);
}
function salt(t, s) {
  const { r, box, person, put, hero } = t;
  meadow(t);
  if (s.sacks !== null) for (let i = 0; i < 4; i++) load(t, 44 + 76 * i, 87, s.sacks);
  for (const x of [31, 290]) tree(t, x, 52, 26);
  for (const x of [18, 242]) {
    box(x - 3, 103, 66, 74, oak);
    r(x, 105, 60, 70, ochre);
    for (let j = 0; j < 3; j++) {
      r(x + 3 + j * 19, 106, 14, 67, shade);
      for (let i = 0; i < 4; i++)
        if (j * 4 + i >= (s.picked ?? 1) || x > 100)
          carrot(t, x + 10 + j * 19, 119 + i * 16, j % 2);
    }
  }
  person(110, 119, 'Naim', 112, 'right');
  person(207, 118, 'Hajar', 111, 'left');
  deck(t, 112, 139, 96, 32, jade);
  put('Letter', 137, 121);
  put('Ink pot', 156, 120);
  put('Scroll', 176, 121);
  for (let j = 0; j < 4; j++) r(130, 118 + j * 2, 13, 1, oak);
  basket(t, 93, 159, s.picked ?? 2, rust);
  basket(t, 228, 159, 10, green);
  hero(s.x ?? 160, 159);
}
function wheel(t, x, y, turn) {
  const { r, line, oval, box, place } = t;
  box(x - 4, y - 6, 9, 22, oak);
  oval(x, y, 13, 13, edge);
  oval(x, y, 10, 10, sand);
  oval(x, y, 8, 8, dark);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + (turn === true ? 0.62 : turn === false ? 0 : turn * 0.22);
    line(x, y, x + Math.round(11 * Math.cos(a)), y + Math.round(11 * Math.sin(a)), cream);
  }
  oval(x, y, 4, 4, oak);
  oval(x, y, 2, 2, gold);
  r(x - 1, y - 1, 1, 1, glint);
  place('Sluice wheel', 'gate', x - 13, y - 13, 27, 31);
}
function canal(t, s) {
  const { r, box, person, hero, put, oval, line, place } = t;
  meadow(t);
  const active = s.run ?? true;
  r(148, 23, 24, 86, oak);
  r(151, 23, 18, 86, jade);
  for (let j = 0; j < 8; j++) r(151 + (j % 3) * 3, 23 + j * 10, 9, 1, water);
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? 16 : 169,
      w = 135;
    r(x, 91, w, 20, dark);
    r(x, 93, w, 16, (i === 0) === active ? sea : ochre);
    for (let j = 0; j < 10; j++)
      r(x + 1 + j * 13, 96 + 3 * (j % 3), 7, 2, (i === 0) === active ? water : shade);
  }
  box(227, 85, 83, 38, edge);
  r(229, 87, 79, 34, jade);
  r(231, 89, 75, 30, sea);
  for (let j = 0; j < 7; j++) r(236 + 9 * j, 95 + 7 * (j % 3), 11, 1, water);
  oval(268, 101, 9, 8, stone);
  oval(268, 99, 8, 6, glint);
  r(263, 97, 5, 2, cream);
  place('White stone at water level', 'rule', 257, 91, 22, 19);
  box(106, 25, 108, 44, oak);
  box(109, 28, 102, 38, limestone);
  r(102, 23, 116, 7, edge);
  for (let i = 0; i < 16; i++) {
    r(104 + i * 7, 23, 6, 5, rust);
    r(105 + i * 7, 23, 5, 1, sand);
  }
  box(142, 31, 36, 31, dark);
  box(144, 33, 32, 27, jade);
  r(159, 33, 2, 28, edge);
  r(144, 45, 32, 2, edge);
  place('Lubna’s shutters', 'house', 102, 23, 116, 48);
  wheel(t, 122, 60, s.wheel || active);
  wheel(t, 198, 60, !active);
  for (const x of [119, 193]) {
    box(x - 6, 87, 13, 26, oak);
    r(x - 3, 89, 7, 22, sand);
    for (let j = 0; j < 3; j++) r(x - 5, 92 + j * 6, 11, 2, shade);
  }
  for (let i = 0; i < 6; i++) r(150 + 3 * i, 91, 4, 22, sea);
  for (let i = 0; i < 4; i++) line(18 + i * 13, 136, 20 + i * 14, 112, active ? jade : edge);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) carrot(t, 25 + i * 14, 153 + j * 19, j);
  const fed = s.fed ?? true;
  for (const x of [238, 289]) {
    tree(t, x, 175, 27);
    if (!fed) {
      r(x - 18, 137, 35, 19, shade);
      r(x - 14, 146, 17, 2, ochre);
    }
  }
  if (fed) {
    r(280, 122, 6, 11, sea);
    r(280, 130, 22, 4, sea);
  }
  for (let i = 0; i < 3; i++) box(72 + i * 4, 69 + i * 5, 30 - i * 3, 7, stone);
  post(t, 81, 72, 42);
  if (!s.cloud) line(81, 73, 94, 77, dark);
  box(254, 32, 33, 27, oak);
  box(256, 34, 29, 23, cream);
  oval(270, 43, 7, 7, gold);
  r(263, 46, 15, 4, ochre);
  r(269, 50, 3, 3, edge);
  place('Evening bell', 'rule', 254, 32, 33, 27);
  person(81, 130, 'Shafi', 20, 'right');
  person(213, 131, 'Hanan', 22, 'left');
  person(212, 170, 'Husam', 121, 'left');
  put('Water jug', 198, 172);
  for (let k = 0; k < 3; k++) {
    const x = 127 + 33 * k;
    oval(x, 130, 12, 6, edge);
    oval(x, 128, 12, 6, k < (s.placed ?? 2) ? cream : stone);
  }
  place('Three tokens', 'instruction', 113, 121, 93, 15);
  hero(s.x ?? 160, 159);
}
function orchard(t, s) {
  const { r, oval, box, hero, person, put, place } = t;
  meadow(t);
  for (let k = 0; k < 5; k++) {
    const x = 32 + 64 * k;
    tree(t, x, 70, 37);
    for (let j = 0; j < 6; j++) {
      const u = x - 12 + ((j * 7) % 24),
        v = 26 + ((7 * j) % 14);
      oval(u, v, 2, 3, k % 2 ? red : gold);
      r(u - 1, v - 1, 1, 1, cream);
    }
  }
  for (const x of [27, 291]) {
    post(t, x, 145, 63);
    basket(t, x, 171, 9, red);
  }
  r(23, 79, 272, 5, edge);
  for (let i = 0; i < 30; i++) r(24 + 9 * i, 80, 8, 3, i % 2 ? gold : red);
  person(88, 112, 'Dalia', 123, 'right');
  person(230, 112, 'Asma', 125, 'left');
  person(135, 110, 'Salih', 130);
  for (let i = 0; i < 3; i++) {
    const x = 69 + i * 91,
      hue = [gold, plum, rust][i];
    deck(t, x - 32, 149, 64, 33, i % 2 ? plum : jade);
    oval(x, 119, 14, 14, edge);
    oval(x, 119, 13, 13, hue);
    box(x - 11, 102, 23, 6, oak);
    r(x - 9, 103, 19, 2, sand);
    r(x - 10, 112, 2, 6, ray);
    box(x - 9, 115, 19, 11, cream);
    if (i < (s.n ?? 2))
      for (let b = 0; b < 3; b++)
        r(x - 6, 117 + 3 * b, Math.min(13, 4 + i * 3 + (s.long ? 3 : 0)), 1, oak);
    basket(t, x - 21, 136, 6, hue);
    put('Teacup', x + 20, 131);
    place('Fruit jar and label', 'tasting', x - 14, 102, 29, 32);
  }
  mat(t, 98, 157, 123, 26, red, linen, 1);
  hero(s.x ?? 160, 169);
}

function herd(t, s) {
  const { r, box, oval, person, put, hero, line, place } = t;
  meadow(t);
  rail(t, 10, 103, 4);
  rail(t, 230, 103, 4);
  for (const x of [93, 224]) post(t, x, 105, 54, edge);
  const open = !s.closed;
  for (const y of [73, 88]) {
    box(99, y, open ? 75 : 122, 7, oak);
    r(101, y + 1, open ? 71 : 118, 1, sand);
  }
  for (let i = 0; i < 4; i++) box(99 + i * (open ? 23 : 38), 67, 6, 32, oak);
  line(102, 94, open ? 173 : 219, 72, edge);
  line(102, 95, open ? 173 : 219, 73, sand);
  for (let k = 0; k < 9; k++)
    r(90, 60 + k * 4 + (s.groups ? Math.floor(k / 3) * 3 : 0), 6, 2, glint);
  place('Nine notches', 'tally', 87, 57, 12, 45);
  place('Gate on a loose hinge', 'fault', 98, 67, 124, 33);
  for (const k of [0, 1, 2]) grove(t, 32 + 88 * k, 46, 28, 13);
  for (let i = 0; i < 8; i++) {
    const x = 180 + i * 9,
      y = 105 + i * 7 + (i % 2 ? 5 : 0);
    oval(x, y, 2, 2, stone);
    r(x + 3, y - 2, 2, 4, stone);
  }
  mat(t, 99, 127, 68, 37, jade, sand, 3);
  box(14, 112, 66, 51, dark);
  box(15, 113, 64, 46, stone);
  box(18, 116, 58, 40, edge);
  r(20, 118, 54, 17, oak);
  r(20, 135, 54, 18, sea);
  for (let j = 0; j < 7; j++) r(21 + j * 7, 138 + 4 * (j % 3), 10, 1, water);
  if (!s.closed) {
    line(51, 154, 57, 159, ink);
    line(57, 159, 54, 161, ink);
    r(55, 161, 2, 8, sea);
    oval(57, 170, 7, 2, sea);
  }
  place('Half-full trough', 'fault', 14, 112, 66, 52);
  box(248, 51, 59, 44, oak);
  r(251, 54, 53, 37, cream);
  for (let i = 0; i < 5; i++) {
    r(260, 59 + i * 6, 37 - i * 3, 2, oak);
    r(254, 58 + i * 6, 3, 3, jade);
  }
  place('Dawud’s list', 'notes', 248, 51, 59, 44);
  person(116, 124, 'Yahya', 25, 'right');
  person(205, 133, 'Dawud', 127, 'left');
  person(263, 121, 'Sumayya', 131, 'left');
  basket(t, 283, 175, 8, gold);
  put('Water jug', 266, 174);
  hero(s.x ?? 148, 149);
}
function bread(t, x, y, wrong) {
  const { r, line, oval, place } = t;
  oval(x, y, 22, 8, edge);
  oval(x, y - 1, 21, 7, ochre);
  oval(x + (wrong ? 11 : 0), y - 1, wrong ? 9 : 18, wrong ? 5 : 6, wrong ? cream : sand);
  for (let j = -2; j <= 2; j++) line(x - 2 + j * 6, y + 1, x + 2 + j * 6, y - 4, oak);
  r(x - 13, y + 3, 9, 1, ray);
  place(wrong ? 'Long loaf' : 'Bread', 'baking', x - 22, y - 8, 45, 17);
}
function tray(t, s) {
  const { r, box, line, oval, hero, person, put, place } = t;
  room(t, rust, true);
  box(19, 18, 107, 82, edge);
  r(21, 20, 103, 78, rust);
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 7; j++) {
      const u = 23 + j * 14 + (i % 2) * 4,
        v = 21 + i * 8;
      r(u, v, 13, 7, i % 2 ? ochre : rust);
      r(u, v, 13, 1, sand);
    }
  arch(t, 73, 90, 62, 62, stone);
  for (let k = 0; k < 20; k++) {
    const u = 49 + k * 2,
      v = (k + t.frame) % 5;
    oval(u, 82 - v, 3, 4, k % 3 ? rust : gold);
  }
  box(33, 88, 80, 6, oak);
  r(35, 89, 76, 2, cream);
  place('Oven with measuring ledge', 'oven', 19, 18, 107, 82);
  box(183, 16, 116, 53, oak);
  box(185, 18, 112, 49, dark);
  for (let i = 0; i < 5; i++) {
    const u = 194 + i * 20;
    line(u, 24, u + 5, 57, i % 2 ? cream : sand);
    box(u - 5, 22, 11, 6, grey);
    box(u + 3, 45, 7, 16, oak);
  }
  place('Joinery tools', 'rack', 183, 16, 116, 53);
  mat(t, 118, 70, 63, 77, rust, gold, 2);
  person(90, 129, 'Samah', 134, 'right');
  person(201, 99, 'Imran', 135, 'left');
  deck(t, 191, 141, 108, 43, jade);
  const span = s.size ?? 69;
  box(200, 104, span, 21, oak);
  r(202, 106, span - 4, 17, sand);
  for (let i = 0; i < Math.floor(span / 7); i++) r(202 + i * 7, 105, 1, 5, edge);
  if (s.finish) bread(t, 234, 115, s.long);
  else put('Thread', 216, 118, plum);
  place('Cutting board', 'measure', 200, 104, span, 21);
  deck(t, 28, 172, 96, 40, jade);
  box(40, 137, 71, 19, oak);
  r(42, 139, 67, 15, linen);
  if (s.finish) bread(t, 74, 147, s.long);
  else {
    line(43, 146, 102, 146, plum);
    r(43, 143, 2, 7, red);
    r(102, 143, 2, 7, red);
  }
  hero(s.x ?? 153, 137);
}
function bundle(t, x, y, c) {
  const { line, r, place } = t;
  for (let j = -3; j <= 3; j++) {
    const d = Math.abs(j) + 8;
    line(x - j, y, x + j * 2, y - 16, ochre);
    r(x + j * 2 - 1, y - 9 - d, 2, 6, gold);
    r(x + j * 2, y - 8 - d, 1, 4, cream);
  }
  r(x - 5, y - 9, 11, 4, edge);
  r(x - 4, y - 8, 9, 2, c);
  place('Tied grain', 'crop', x - 8, y - 20, 17, 21);
}
function barn(t, x, y, c, k) {
  const { r, line, box, place, put } = t;
  box(x - 29, y - 32, 58, 34, edge);
  box(x - 27, y - 31, 54, 31, limestone);
  for (let j = -37; j <= 37; j++) {
    const v = y - 53 + Math.round(Math.abs(j) * 0.48);
    r(x + j, v, 1, y - 31 - v, c);
    r(x + j, v, 1, 3, oak);
    r(x + j, v + 3, 1, 1, sand);
  }
  box(x - 10, y - 25, 21, 25, oak);
  for (let i = 0; i < 4; i++) r(x - 8 + 5 * i, y - 24, 2, 23, shade);
  line(x - 9, y - 24, x + 9, y - 1, sand);
  line(x - 9, y - 1, x + 9, y - 24, sand);
  if (k < 3) {
    box(x - 7, y - 40, 15, 13, cream);
    put(['Spice box', 'Teapot', 'Leaf pot'][k], x, y - 29, c);
  }
  place(
    ['Barn', 'Community oven', 'Seed library', 'Mill'][k],
    'destination',
    x - 37,
    y - 53,
    75,
    56
  );
}
function caller(t, s) {
  const { r, box, oval, person, hero, put, place } = t;
  meadow(t, 'sunset');
  const strip = [green, sea, rust];
  for (let i = 0; i < 3; i++) {
    const x = 48 + 112 * i;
    barn(t, x, 71, strip[i], i);
    mat(t, x - 37, 97, 74, 47, strip[i], cream, 0);
    person(x, 99, ['Hanan', 'Shafi', 'Nuh'][i], 140 + i);
    const n = (s.loads ?? [1, 1, 1])[i];
    for (let j = 0; j < n; j++)
      bundle(t, x - 20 + (j % 3) * 20, 121 + Math.floor(j / 3) * 17, strip[i]);
    if (n === 0 && i === 1 && s.ended) put('Fruit bowl', x, 120, rust);
  }
  tree(t, 41, 180, 35);
  box(114, 162, 93, 19, oak);
  r(116, 165, 89, 5, sand);
  for (const u of [132, 189]) {
    oval(u, 181, 8, 8, edge);
    oval(u, 181, 6, 6, ochre);
    oval(u, 181, 2, 2, cream);
  }
  place('Caller’s cart', 'cart', 114, 162, 93, 28);
  person(102, 174, 'Fathi', 147, 'right');
  hero(s.x ?? 160, 166);
  for (let j = 0; j < 3; j++)
    if (!(s.loads ?? [1, 1, 1])[j] && !s.ended) bundle(t, 248 + j * 20, 171, strip[j]);
}
function seeded(t, x, y, num, wet) {
  const { r, oval, line } = t;
  oval(x, y, 6, 2, edge);
  r(x - 1, y - 1, 3, 2, gold);
  if (wet) {
    const h = 6 + (num % 4) * 2;
    r(x, y - h, 2, h, pine);
    line(x, y - h + 2, x - 5, y - h, green);
    r(x - 6, y - h - 2, 4, 3, leaf);
    line(x, y - h + 3, x + 6, y - h + 1, pine);
    r(x + 2, y - h, 5, 2, lime);
  }
}
function row(t, land, y, grown = false) {
  if (!land) return;
  const { line, r, place } = t;
  let last;
  for (let i = 0; i < land.length; i++) {
    const x = land[i][0],
      v = land[i][1] + y;
    if (last) line(last[0], last[1], x, v, edge);
    seeded(t, x, v, i, grown);
    if (i === 0) r(x - 2, v - 15, 2, 14, oak);
    last = [x, v];
  }
  place(grown ? 'Your row in leaf' : 'Your sown row', 'planted', 50, y - 19, 220, 39);
}
function shutters(t, s) {
  const { r, box, oval, person, put, hero, line, place } = t;
  meadow(t);
  barn(t, 272, 61, rust, 3);
  for (let j = 0; j < 4; j++) {
    const a = j * Math.PI * 0.5 + 0.38;
    for (let i = 5; i < 29; i++) {
      const u = 272 + Math.round(Math.cos(a) * i),
        v = 32 + Math.round(Math.sin(a) * i);
      line(
        u,
        v,
        u + Math.round(4 * Math.cos(a + 1.57)),
        v + Math.round(4 * Math.sin(a + 1.57)),
        cream
      );
    }
  }
  oval(272, 32, 4, 4, edge);
  tree(t, 36, 66, 33);
  box(29, 72, 256, 65, oak);
  r(31, 74, 252, 61, ochre);
  for (let j = 0; j < 7; j++) {
    r(33, 75 + 8 * j, 248, 3, shade);
    r(35, 78 + 8 * j, 245, 1, sand);
  }
  r(153, 75, 3, 12, edge);
  r(153, 79, 15, 2, cream);
  r(166, 80, 2, 6, cream);
  place('Peg and tether', 'field', 152, 73, 17, 16);
  const route = s.row ?? [
    [61, 0],
    [83, 0],
    [105, 0],
    [127, 0],
    [149, 7],
    [171, 8],
    [193, 0],
    [215, 0],
    [237, 0],
  ];
  row(t, route, 93, s.grown ?? true);
  row(t, s.other, 124, false);
  person(s.worker ?? 258, 126, 'Nuh', 140, 'left');
  for (const d of [-1, 1]) {
    const x = s.closed ? (d < 0 ? 12 : 160) : d < 0 ? 4 : 298,
      w = s.closed ? 148 : 18;
    box(x, 10, w, 131, edge);
    for (let i = 1; i < w - 1; i += 9) {
      r(x + i, 11, 7, 127, sand);
      r(x + i, 11, 1, 127, cream);
      r(x + i + 3, 16, 3, 113, ochre);
    }
    for (const v of [20, 94, 126]) {
      box(x, v, w, 10, oak);
      r(x + 2, v + 1, w - 4, 1, cream);
      r(x + 3, v + 5, 2, 2, edge);
      r(x + w - 6, v + 5, 2, 2, edge);
    }
    place('Wooden shutter', 'screen', x, 10, w, 131);
  }
  box(0, 140, 320, 52, oak);
  for (let j = 0; j < 5; j++) {
    r(2, 142 + j * 10, 316, 9, sand);
    r(2, 142 + j * 10, 316, 1, cream);
  }
  box(14, 138, 293, 8, oak);
  r(16, 139, 287, 2, sand);
  mat(t, 72, 150, 171, 32, jade, cream, 1);
  person(104, 174, 'Akram', 142, 'right');
  put('Letter', 137, 157);
  put('Spice box', 126, 157);
  hero(175, 173);
  for (let k = 0; k < 10; k++) {
    const x = 208 + 10 * k;
    oval(x, 160, 4, 3, dark);
    oval(x, 159, 3, 2, k < (s.count ?? 9) ? gold : stone);
  }
  place('Steps counted from inside', 'tally', 200, 153, 106, 14);
}
const scenes = [salt, canal, orchard, herd, tray, caller, shutters];
export function paint(g, people, s = {}, frame = 0) {
  const t = start(g, people, frame, s);
  scenes[s.i ?? 0](t, s);
  return t.things;
}
