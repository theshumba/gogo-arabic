// White paths are tracks over burning ochre. A line of windows at the
// top of the screen carries the evening call up to Adila’s door.
import { inks } from '../../life/pixels.js';
import { deck, mat, post, lamp, window } from '../../threeRoads/arcades.js';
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
  leaf,
  pine,
  light,
} = inks;
function ridge(t, late = false) {
  const { r, oval, place, line } = t;
  yard(t, late ? grey : limestone, stone);
  for (const [i, c] of (late ? [night, plum, rust, ochre] : [sea, air, water, light]).entries())
    r(0, i * 13, 320, 13, c);
  oval(202, 23, 11, 11, glint);
  for (let k = 0; k < 7; k++) {
    const x = 5 + k * 53,
      y = 5 + ((k * 43) % 26);
    for (let d = -55; d <= 55; d++) {
      if (x + d < 0 || x + d > 319) continue;
      const tip = y + Math.round(Math.abs(d) * 0.83);
      if (tip >= 58) continue;
      const cut = tip + Math.max(0, 16 - Math.abs(d) + Math.ceil(3 * Math.cos(d * 0.66)));
      r(x + d, tip, 1, 60 - tip, d > 0 ? (late ? ink : grey) : late ? grey : stone);
      if (cut > tip) r(x + d, tip, 1, cut - tip, d > 0 ? water : glint);
    }
  }
  for (let j = 0; j < 4; j++) line(4 + j * 83, 46, 62 + j * 83, 44, ray);
  r(0, 58, 320, 9, late ? ink : pine);
  r(0, 67, 320, 5, stone);
  r(0, 67, 320, 2, glint);
  place('Snow crest', 'ridge', 0, 0, 320, 70);
}
function fir(t, x, y, h) {
  const { r, oval, place } = t;
  oval(x, y, 13, 4, shade);
  r(x - 2, y - h + 6, 4, h - 5, oak);
  for (let j = 2; j >= 0; j--) {
    const a = y - h + j * 10;
    for (let k = 0; k < 18; k++) {
      const d = Math.floor(0.6 * k);
      r(x - d, a + k, d * 2 + 1, 1, k < 8 ? glint : k < 15 ? pine : ink);
      r(x - d, a + k, d, 1, k < 6 ? glint : k < 16 ? leaf : pine);
    }
  }
  place('Fir', 'tree', x - 11, y - h, 23, h + 3);
}
function hut(t, x, y, lampOn) {
  const { r, box, line, place } = t;
  box(x - 21, y - 24, 43, 27, grey);
  r(x - 19, y - 21, 39, 22, stone);
  for (let j = 0; j < 4; j++)
    for (let k = 0; k < 3; k++)
      r(x - 18 + 12 * k, y - 19 + 5 * j, 11, 4, (k + j) % 3 ? ray : shade);
  for (let d = -25; d <= 25; d++) {
    const top = y - 36 + Math.floor(Math.abs(d) * 0.45);
    r(x + d, top, 1, y - 21 - top, d < 0 ? ink : night);
    r(x + d, top, 1, 3, glint);
  }
  for (let j = 0; j < 2; j++) {
    const u = x - 14 + 21 * j;
    box(u, y - 16, 8, 10, lampOn ? gold : night);
    line(u + 4, y - 16, u + 4, y - 7, edge);
    line(u, y - 11, u + 7, y - 11, edge);
  }
  place(lampOn ? 'House answering' : 'Quiet window', 'terrace', x - 25, y - 36, 51, 39);
}
function bench(t, x, y, w) {
  const { r, box, place } = t;
  for (const u of [x + 3, x + w - 8]) box(u, y - 28, 6, 35, dark);
  box(x, y - 28, w, 11, oak);
  r(x + 2, y - 26, w - 4, 2, sand);
  box(x - 1, y - 7, w + 2, 10, oak);
  r(x, y - 6, w, 3, sand);
  place('Garden bench', 'seat', x - 1, y - 29, w + 2, 37);
}
function bend(t, s) {
  const { r, box, oval, hero, put, person, line, place } = t;
  ridge(t);
  hut(t, 256, 71, s.home ?? true);
  fir(t, 216, 67, 48);
  fir(t, 299, 81, 49);
  for (const base of [true, false])
    for (let k = 0; k < 36; k++) {
      const u = 47 + k * 6,
        v = 164 - Math.round(79 * Math.sin(k / 27)) + Math.floor(k * 0.17);
      if (base) oval(u, v, 27, 14, stone);
      else oval(u, v - 2, 26, 13, cream);
    }
  for (let k = 0; k < 32; k++) {
    const u = 47 + k * 6,
      v = 164 - Math.round(79 * Math.sin(k / 27)) + Math.floor(k * 0.17);
    r(u, v - 4 + (k % 2) * 5, 4, 2, ochre);
  }
  fir(t, 35, 113, 59);
  fir(t, 78, 96, 54);
  bench(t, 109, 110, 69);
  person(s.home ? 249 : 136, s.home ? 95 : 106, 'Kamal', 139, 'right');
  person(277, 99, 'Latifa', 129, 'left');
  person(66, 151, 'Mahir', 119, 'right');
  mat(t, 158, 133, 136, 43, red, cream, 1);
  put('Water jug', 273, 154, sea);
  line(193, 142, 209, 163, cream);
  line(194, 142, 210, 163, edge);
  box(190, 139, 9, 4, oak);
  put('Cloth roll', 236, 154, plum);
  for (let k = 0; k < 3; k++) if (k < (s.tried ?? 1)) r(192 + k * 36, 168, 10, 2, gold);
  place('Stick, arm sling and water', 'offers', 174, 134, 119, 39);
  hero(s.x ?? 164, 137);
}
function garden(t, s) {
  const { r, box, line, person, hero, put, place } = t;
  ridge(t);
  for (const x of [17, 260]) {
    box(x, 48, 44, 96, grey);
    r(x + 2, 50, 40, 91, linen);
    for (let k = 0; k < 11; k++) r(x + 3, 51 + k * 8, 38, 1, shade);
  }
  arch(t, 160, 91, 91, 88, stone);
  box(123, 34, 75, 58, oak);
  r(126, 36, 69, 54, jade);
  r(159, 36, 2, 54, edge);
  box(139, 42, 42, 27, cream);
  for (let i = 0; i < 4; i++) r(145, 48 + i * 4, 24 - i * 3, 2, ochre);
  for (let j = 0; j < 3; j++) {
    const x = 118 - j * 8;
    box(x, 91 + j * 8, 84 + j * 16, 9, grey);
    r(x + 1, 92 + j * 8, 82 + j * 16, 3, j === 1 ? water : glint);
  }
  for (let i = 0; i < 4; i++) line(139 + i * 15, 104, 134 + i * 15, 109, light);
  place('Wet threshold', 'step', 99, 90, 120, 26);
  for (const u of [38, 281]) {
    for (let j = 0; j < 5; j++)
      put(j % 2 ? 'Blossom' : 'Leaf pot', u, 71 + j * 16, j % 2 ? red : jade);
  }
  bench(t, 28, 163, 75);
  bench(t, 219, 163, 75);
  mat(t, 131, 125, 60, 52, jade, cream, 1);
  person(96, 113, 'Muna', 121, 'right');
  person(222, 113, 'Nayla', 112, 'left');
  person(
    s.sit ? 252 : s.hurry ? 186 : 104,
    s.sit ? 159 : s.hurry ? 112 : 155,
    'Badr',
    128,
    s.hurry ? 'up' : 'left'
  );
  if (s.sit) {
    put('Teacup', 231, 157, sea);
    put('Teacup', 276, 157, rust);
  }
  hero(s.x ?? 161, 171);
}
function logs(t, x, y, n) {
  const { r, oval, place } = t;
  for (let j = 0; j < n; j++) {
    const u = x + 11 * (j % 4),
      v = y - Math.floor(j / 4) * 9;
    r(u + 3, v - 6, 9, 9, edge);
    oval(u, v, 6, 5, ink);
    oval(u, v, 4, 4, ochre);
    oval(u, v, 3, 2, sand);
    r(u, v, 1, 1, oak);
  }
  place('Wood pile', 'work', x - 5, y - 33, 55, 38);
}
function table(t, s) {
  const { person, put, hero, r, oval, line, box, place } = t;
  room(t, jade);
  arch(t, 65, 83, 68, 61, limestone);
  for (let k = 0; k < 5; k++) {
    const u = 43 + 11 * k;
    oval(u, 76, 6, 8 + ((k + t.frame) % 3), rust);
    oval(u, 78, 4, 5, gold);
    r(u - 1, 78, 3, 4, glint);
  }
  box(28, 83, 75, 6, oak);
  r(29, 84, 73, 2, sand);
  logs(t, 238, 78, s.wood ?? 11);
  mat(t, 28, 150, 264, 30, rust, gold, 2);
  deck(t, 24, 144, 272, 55, plum);
  for (let j = 0; j < 6; j++) {
    const u = 47 + j * 43,
      v = 121;
    oval(u, v, 14, 6, ink);
    oval(u, v - 1, 13, 5, cream);
    if ((s.food ?? 63) & (1 << j)) {
      oval(u, v - 1, 10, 3, s.sour ? red : ochre);
      r(u - 4, v - 3, 6, 2, gold);
    }
    place('Place at supper', 'dish', u - 14, v - 7, 29, 14);
  }
  person(122, 89, 'Fawzi', 135, 'right');
  person(209, 89, 'Salwa', 123, 'left');
  const size = s.long === false ? 44 : 87;
  oval(160, 102, size, 5, edge);
  oval(160, 101, size - 1, 4, sand);
  for (let k = -size + 8; k < size; k += 8) line(160 + k, 98, 164 + k, 104, ochre);
  place('Village loaf', 'bread', 160 - size, 96, 2 * size, 11);
  for (const x of [61, 257]) {
    put('Honey jar', x, 107, x === 61 ? red : jade);
    r(x - 4, 102, 8, 3, cream);
  }
  person(78, 167, 'Harun', 124, 'right');
  person(239, 168, 'Lubna', 114, 'left');
  hero(s.x ?? 161, 178);
}
function forecast(t, s) {
  const { r, oval, line, person, hero, put, box, place } = t;
  ridge(t, s.late);
  for (let k = 0; k < 5; k++) hut(t, 33 + 63 * k, 70, k < (s.replies ?? 3));
  mat(t, 88, 135, 143, 46, plum, linen, 2);
  for (const x of [99, 221]) post(t, x, 144, 78);
  box(92, 65, 136, 8, oak);
  r(94, 66, 132, 2, sand);
  for (let k = 0; k < 3; k++) {
    const x = 118 + k * 42,
      v = k === s.pull ? 133 : 117;
    for (let i = 0; i < 3; i++) line(x + i - 1, 73, x + i - 1, v, i === 1 ? cream : oak);
    oval(x, v, 8, 8, edge);
    oval(x, v, 6, 6, [jade, grey, rust][k]);
    oval(x, v, 4, 4, shade);
    if (k === 1) {
      r(x - 2, 91, 13, 6, gold);
      r(x + 10, 92, 6, 5, sand);
      r(x - 1, 93, 11, 1, cream);
    }
    place(['Yes', 'Perhaps', 'No'][k] + ' rope', 'warning', x - 9, 72, 19, 71);
  }
  person(62, 128, 'Widad', 125, 'right');
  person(255, 130, 'Nadir', 135, 'left');
  deck(t, 12, 168, 68, 32, rust);
  put('Book', 38, 150);
  put('Ink pot', 50, 151);
  person(265, 170, 'Husam', 118, 'left');
  hero(s.x ?? 160, 173);
}

function knock(t, s) {
  const { box, r, oval, person, hero, put, place, line } = t;
  room(t, plum);
  box(102, 20, 116, 105, oak);
  const open = s.open ?? true;
  r(105, 23, 110, 99, night);
  if (open) {
    r(107, 26, 106, 72, grey);
    oval(136, 44, 9, 9, glint);
    oval(139, 42, 8, 8, grey);
    for (let j = 0; j < 26; j++)
      line(
        110 + ((j * 41) % 97),
        44 + ((j * 23) % 52),
        116 + ((j * 41) % 97),
        41 + ((j * 23) % 52),
        water
      );
    r(107, 98, 106, 19, water);
    r(107, 98, 106, 4, glint);
  }
  for (let k = 0; k < 2; k++) {
    const w = open ? 18 : 55,
      x = k === 0 ? 105 : 215 - w;
    box(x, 23, w, 99, red);
    for (let j = x + 3; j < x + w - 3; j += 7) {
      r(j, 24, 2, 97, rust);
      r(j + 2, 24, 1, 97, shade);
    }
    for (let j = 0; j < 4; j++) r(x + 2, 32 + 24 * j, w - 4, 1, gold);
    box(x, 79, w, 5, ochre);
    r(x + 1, 80, w - 2, 1, linen);
  }
  for (let i = 0; i < 4; i++) {
    box(80 + 41 * i, 12, 43, 15, edge);
    r(82 + 41 * i, 14, 39, 11, oak);
    r(84 + 41 * i, 15, 35, 1, sand);
  }
  place('Four planks above the curtain', 'door', 81, 13, 168, 112);
  for (const x of [46, 273]) window(t, x, 68, 38, 50, jade, grey);
  lamp(t, 74, 61, 19);
  lamp(t, 245, 61, 19);
  mat(t, 38, 124, 90, 48, jade, cream, 1);
  mat(t, 192, 124, 90, 48, rust, linen, 2);
  person(74, 149, 'Samir', 127, 'right');
  person(237, 149, 'Basim', 129, 'left');
  if (open) person(157, 116, 'Layla', 122, 'down');
  else if (s.inside) person(209, 157, 'Layla', 122, 'left');
  deck(t, 247, 115, 48, 28, plum);
  put('Teacup', 257, 99, jade);
  if (open || s.inside) put('Teacup', 273, 99, rust);
  logs(t, 23, 103, s.warm ? 10 : 6);
  hero(s.x ?? 160, 162);
}
function cairn(t, x, y) {
  const { oval, r, place } = t;
  for (let i = 0; i < 3; i++) {
    const w = 10 - 2 * i,
      v = y - i * 5;
    oval(x, v, w, 4, edge);
    oval(x - 1, v - 1, w - 1, 3, stone);
    r(x - 3, v - 3, 6, 1, glint);
  }
  place('Station', 'model', x - 10, y - 14, 21, 19);
}
function pass(t, s) {
  const { box, r, line, oval, person, hero, put, place } = t;
  ridge(t);
  for (let k = 0; k < 15; k++) oval(13 + 21 * k, 59 + (k % 4), 12, 5 + (k % 4), light);
  deck(t, 39, 157, 242, 106, jade);
  box(49, 56, 209, 88, oak);
  r(51, 58, 205, 84, sand);
  for (let j = 0; j < 12; j++) {
    const h = 70 + Math.floor(6 * Math.sin(j * 0.7));
    for (let i = 0; i < 6; i++) line(201 - h + i, 59 + 7 * j, 202 - h + i, 64 + 7 * j, sea);
  }
  for (let j = 0; j < 5; j++) oval(112 + j * 11, 96 - 4 * (j % 3), 6, 4, stone);
  if (s.flood ?? true) {
    oval(133, 93, 31, 8, sea);
    r(112, 93, 12, 1, light);
    r(143, 88, 13, 1, light);
  }
  const track = [
    [77, 122],
    [100, 120],
    [124, 116],
    [148, 117],
    [176, 115],
    [193, 104],
    [215, 92],
    [234, 78],
  ];
  for (let i = 0; i < track.length; i++) {
    const [u, v] = track[i];
    oval(u, v, 3, 2, i < (s.path ?? 5) ? red : glint);
  }
  for (const [u, v] of [track[0], track[5]]) cairn(t, u, v);
  for (const x of [181, 207]) r(x, 70, 3, 23, edge);
  const high = s.high ?? true;
  for (let j = 0; j < 2; j++) line(182, 74 + j, 209, (high ? 74 : 91) + j, red);
  place('Rope made of red thread', 'model', 179, 68, 33, 25);
  put('Thread', 235, 126, red);
  put('Water jug', 75, 83, sea);
  for (let i = 0; i < 3; i++) {
    const x = 101 + 59 * i;
    if (i < (s.left ?? 0)) continue;
    person(x, 55, ['Rana', 'Samir', 'Husam'][i], [115, 127, 118][i]);
  }
  person(26, 124, 'Sawsan', 139, 'right');
  person(296, 124, 'Ruba', 122, 'left');
  hero(s.x ?? 160, 178);
  place('Sawsan’s pass', 'model', 49, 56, 210, 88);
}
function shelves(t, x, y) {
  const { box, r, place } = t;
  box(x, y, 62, 64, dark);
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 8; k++) {
      const u = x + 3 + k * 7,
        v = y + 18 + i * 20,
        h = 11 + ((k * 7 + i * 4) % 5);
      r(u, v - h, 6, h, [red, jade, ochre, limestone, plum][(i + k) % 5]);
      r(u + 1, v - h + 1, 4, 1, glint);
      r(u, v - 2, 6, 1, gold);
    }
    box(x + 1, y + 18 + i * 20, 60, 3, oak);
  }
  place('Adila’s books', 'books', x, y, 62, 64);
}
function white(t, s) {
  const { r, box, oval, line, person, hero, place } = t;
  ridge(t, true);
  for (let j = 0; j < 5; j++) hut(t, 33 + j * 63, 68, j < (s.lights ?? 3));
  r(0, 68, 320, 124, light);
  for (let j = 0; j < 40; j++) {
    const x = 19 + ((j * 73) % 281),
      y = 78 + ((j * 17) % 106);
    oval(x, y, 18, 6, j % 4 ? glint : linen);
  }
  for (let k = 0; k < 35; k++) {
    const u = 98 + Math.floor(6 * Math.sin(k * 0.3)),
      v = 68 + 3 * k;
    r(u, v, 9, 5, sea);
    r(u + 4, v, 1, 3, glint);
  }
  for (let k = 0; k < 9; k++) {
    box(137, 135 - k * 6, 18, 7, grey);
    r(138, 136 - k * 6, 16, 2, cream);
  }
  for (let j = 0; j < 3; j++) {
    const u = 66 - 6 * j,
      v = 147 + 5 * j;
    oval(u, v, 14, 11, grey);
    oval(u - 2, v - 4, 12, 7, stone);
    r(u - 9, v - 9, 14, 2, glint);
  }
  box(0, 0, 320, 11, oak);
  r(1, 1, 318, 2, ochre);
  r(0, 8, 320, 2, cream);
  for (let k = 0; k < 2; k++) {
    const x = k === 0 ? 0 : 244;
    box(x, 9, 76, 76, oak);
    r(x + 2, 11, 72, 71, limestone);
    shelves(t, x + 7, 15);
  }
  box(0, 174, 320, 18, oak);
  r(0, 176, 320, 2, sand);
  box(272, 129, 25, 50, dark);
  r(275, 132, 19, 30, oak);
  r(272, 163, 25, 7, ochre);
  person(283, 162, 'Adila', 123, 'left');
  hero(s.x ?? 234, 178);
  const track = [
    [57, 154],
    [77, 123],
    [132, 116],
    [165, 98],
    [166, 142],
    [199, 159],
  ];
  const index = s.step ?? 3;
  for (let i = 0; i <= index; i++) {
    const [u, v] = track[i];
    if (i) line(u, v, ...track[i - 1], rust);
    oval(u, v, 4, 2, red);
  }
  if (index > 0 && index < 5) r(8, 85, 156, 62, ray);
  for (let j = 0; j < (s.arrived ?? 2); j++)
    person(
      197 - j * 38,
      173,
      ['Traveller from below', 'Ruba’s neighbour', 'Iyad'][j],
      [113, 128, 119][j]
    );
  place('Fog below Adila’s window', 'mist', 0, 70, 320, 102);
}
const scenes = [bend, garden, table, forecast, knock, pass, white];
export function paint(g, people, s = {}, frame = 0) {
  const t = start(g, people, frame, s);
  scenes[s.i ?? 0](t, s);
  return t.things;
}
