import { inks } from '../../life/pixels.js';
import { tree, deck, basket, mat, shelf, lamp, post } from '../../threeRoads/arcades.js';
import { start, room, yard, grove, sky, arch } from './rooms.js';
const {
  ink,
  edge,
  dark,
  night,
  ochre,
  oak,
  sand,
  linen,
  stone,
  limestone,
  cream,
  gold,
  glint,
  shade,
  ray,
  rust,
  red,
  plum,
  sea,
  jade,
  leaf,
  green,
  air,
  water,
  grey,
} = inks;

function awning(t, x, y, w, c, trim) {
  const { r, box, place } = t;
  for (const a of [x + 4, x + w - 4]) post(t, a, y + 26, 49);
  box(x - 3, y - 27, w + 7, 6, dark);
  for (let i = 0; i < w; i++) {
    const j = i % 12;
    const base = Math.floor(i / 12) % 2 ? c : trim;
    r(x + i, y - 23, 1, 20, base);
    r(x + i, y - 22, 1, j === 0 ? 20 : 2, j === 0 ? shade : ray);
    r(x + i, y - 11, 1, 6, ray);
    const lip = 2 + Math.floor(Math.sin((Math.PI * j) / 12) * 4);
    r(x + i, y - 4, 1, lip + 2, ink);
    r(x + i, y - 5, 1, lip + 2, base);
    r(x + i, y - 5, 1, lip + 2, shade);
    r(x + i, y - 4, 1, 1, ray);
  }
  r(x, y + 24, w, 5, shade);
  place('Folded suncloth', 'shelter', x - 3, y - 27, w + 7, 31);
}
function plate(t, x, y, watercup) {
  const { oval, r, box, place } = t;
  oval(x, y + 1, 12, 5, shade);
  oval(x, y, 12, 5, ink);
  oval(x, y - 1, 11, 4, cream);
  oval(x, y - 1, 9, 3, watercup ? sea : rust);
  if (watercup) {
    box(x + 3, y - 9, 5, 7, jade);
    box(x - 5, y - 10, 10, 10, air);
    oval(x, y - 9, 4, 2, jade);
    oval(x, y - 9, 3, 1, water);
    r(x - 3, y - 7, 2, 5, glint);
  } else {
    oval(x, y - 4, 9, 5, dark);
    oval(x, y - 5, 8, 4, ochre);
    oval(x - 1, y - 6, 7, 3, gold);
    for (let i = -5; i < 6; i += 4) {
      t.line(x + i, y - 8, x + i - 2, y - 5, cream);
      t.dot(x + i - 1, y - 4, oak);
    }
  }
  place(watercup ? 'Cup of water' : 'Warm loaf', 'choice', x - 12, y - 12, 25, 17);
}

function bakery(t, s) {
  const { r, oval, person, put, place, hero, frame, box } = t;
  room(t, rust, true);
  shelf(t, 199, 67, 49, [
    ['Blue vase', 'Honey jar', 'Scroll'],
    ['Teapot', 'Teacup', 'Teacup', 'Teacup'],
    ['Fruit bowl', 'Loaf', 'Loaf'],
  ]);
  shelf(t, 69, 67, 49, [
    ['Water jug', 'Teapot', 'Teacup'],
    ['Loaf', 'Loaf', 'Loaf', 'Loaf'],
    ['Scroll', 'Teacup', 'Teacup'],
  ]);
  oval(159, 45, 30, 21, edge);
  oval(159, 44, 28, 20, ochre);
  for (let i = 0; i < 6; i++) r(134 + 8 * i, 39 - (i % 2), 7, 4, sand);
  arch(t, 159, 66, 38, 34, rust);
  for (let j = 0; j < 7; j++) {
    const a = 6 + ((frame + j * 7) % 10);
    oval(146 + j * 4, 62, 3, a, red);
    oval(146 + j * 4, 62, 2, a - 4, gold);
  }
  box(132, 65, 55, 7, dark);
  box(137, 69, 45, 8, oak);
  for (let i = 0; i < 4; i++) put('Loaf', 141 + i * 12, 69);
  place('Round bread oven', 'oven', 127, 23, 63, 55);
  mat(t, 34, 94, 252, 49, rust, cream, 2);
  person(43, 83, 'Zahra', 11, 'right');
  person(179, 92, 'Fatima', 2);
  deck(t, 60, 116, 199, 27, jade);

  put('Teacup', 157, 99);
  put('Teapot', 168, 99, jade);
  plate(t, 102, 100, !!s.flip);
  plate(t, 218, 100, !s.flip);
  deck(t, 21, 147, 47, 26);
  deck(t, 252, 147, 47, 26);
  for (const x of [30, 40, 52]) put('Loaf', x, 131);
  basket(t, 274, 131, 0);
  person(54, 167, 'Hassan', 4, 'right');
  person(257, 166, 'Layla', 5, 'left');
  hero(s.x ?? 160, 144);
}
function dates(t, s) {
  const { r, person, put, place, hero, box, line } = t;
  yard(t);
  sky(t);
  for (const x of [38, 85, 229, 278]) grove(t, x, 54, 33, 12);
  for (const x of [30, 93, 222, 287]) tree(t, x, 69 + (x % 4), 46, true);
  arch(t, 160, 65, 52, 51, ochre);
  r(143, 32, 34, 32, dark);
  for (let i = 0; i < 4; i++) box(144 + i * 8, 33, 8, 31, oak);
  box(143, 46, 33, 5, ochre);
  for (const x of [16, 183]) {
    mat(t, x, 87, 121, 61, jade, cream, 5);
    for (let i = 0; i < 4; i++) {
      const bx = x + 18 + i * 28;
      basket(t, bx, 115, 9, red);
      if (
        s.placed == null
          ? (s.n ?? 5) > i + (x === 16 ? 0 : 4)
          : s.placed & (1 << (i + (x === 16 ? 0 : 4)))
      ) {
        t.oval(bx, 131, 6, 4, dark);
        t.oval(bx, 130, 5, 3, cream);
        r(bx - 1, 128, 4, 1, glint);
        place('Counting pebble', 'tally', bx - 6, 127, 13, 8);
      }
    }
  }
  person(67, 85, 'Omar', 9);
  person(242, 84, 'Salim', 44);
  person(119, 70, 'Jaddah', 7, 'left');
  deck(t, 17, 177, 87, 25, plum);
  put('Ink pot', 27, 163);
  box(41, 154, 34, 10, glint);
  for (let i = 0; i < (s.n ?? 5); i++) line(45 + i * 3, 157, 44 + i * 3, 161, edge);
  grove(t, 269, 174, 42, 10);
  hero(s.x ?? 160, 139);
  for (const x of [24, 275, 231]) t.sprig(x, 79, 6);
}

function pool(t, s) {
  const { r, person, place, hero, box, oval, line, dot, frame, sprig } = t;
  yard(t, green, leaf);
  const moved = s.n ?? 2;
  for (let j = 0; j < 4; j++) {
    for (let k = 0; k < 8; k++) {
      const x = 28 + 37 * k,
        y = 17 + 20 * j;
      oval(x, y, 26, 14, dark);
      oval(x, y - 2, 24, 14, j % 2 ? grey : stone);
      oval(x - 3, y - 10, 15, 3, j % 2 ? stone : limestone);
      r(x - 9, y - 8, (k % 5) + 6, 1, ray);
    }
  }
  place('Rock shelf', 'wall', 0, 0, 320, 85);
  for (const x of [43, 159, 277]) {
    const y = x === 43 ? 44 : x === 159 ? 64 : 85;
    arch(t, x, y, 40, 38, stone);
    const c = [air, red, gold][[43, 159, 277].indexOf(x)];
    r(x + 20, y - 21, 16, 3, c);
    r(x + 31, y - 21, 7, 14, c);
    r(x + 32, y - 20, 2, 12, ray);
    r(x + 29, y - 8, 10, 3, shade);
    place('Drying cloth', 'marker', x + 20, y - 21, 19, 16);
  }
  for (const x of [97, 219]) {
    const w = x === 97 ? 43 : 26;
    r(x - w, 65, w * 2, 27, leaf);
    oval(x, 100, w + 19, 30, jade);
    oval(x, 99, w + 17, 26, sea);
  }
  oval(160, 105, 67, 27, jade);
  oval(160, 104, 65, 25, sea);
  oval(160, 104, 56, 21, water);
  for (let j = 0; j < 54; j++) {
    const x = 73 + ((j * 37 + frame) % 168),
      y = 93 + ((j * 7) % 23);
    r(x, y, 3 + (j % 6), 1, j % 7 ? air : glint);
  }
  place('Cold pool', 'stream', 36, 70, 230, 62);
  for (const x of [105, 205]) {
    const w = x === 105 ? 45 : 21;
    for (let j = 0; j < w; j++) {
      const dx = x + j - (w >> 1);
      const shift = Math.sin((j + frame / 4) * 0.5) * 3,
        y = 11 + shift;
      const rock = j % 7 === 0 ? jade : j % 5 === 2 ? water : sea;
      oval(dx, 91 + shift, 4, 6, sea);
      oval(dx, 94 + shift, 3, 5, glint);
      r(dx, y, 1, 91 - y, rock);
      r(dx, y, 1, 4, air);
      r(dx, y + ((frame * 4 + j * 15) % 54), 1, (j % 7) + 9, water);
      if (j % 8 === 4) {
        r(dx, y + 6, 1, 63, air);
        r(dx, 88 + shift, 1, 8, glint);
      }
    }
    place('Curtain of water', 'stream', x - (w >> 1), 5, w, 97);
  }
  if (moved <= 2) {
    oval(158, 41, 7, 7, cream);
    oval(161, 39, 6, 6, night);
    line(157, 63, 157, 49, gold);
    if (moved >= 1)
      for (let j = 0; j < 3; j++) {
        line(154, 49 + j * 3, 157, 51 + j * 3, cream);
        line(160, 49 + j * 3, 157, 51 + j * 3, gold);
      }
    place('Crescent and wheat', 'secret', 150, 34, 17, 30);
  }
  const remaining = Math.min(3, 3 - moved);
  if (moved) {
    r(153, 64, moved * 5, 33, jade);
    r(154, 65, moved * 5 - 2, 31, water);
    r(154, 71 + (frame % 6), moved * 5 - 2, 9, glint);
  }
  for (let i = 0; i < remaining; i++) {
    const x = 154 + i * 6,
      y = 74 - (i % 2) * 7;
    oval(x, y, 8, 6, ink);
    oval(x, y - 1, 7, 5, stone);
    oval(x - 1, y - 3, 4, 2, limestone);
  }
  for (let i = 0; i < 21; i++) {
    const x = i * 13 + 17;
    if (x < 135 || x > 188) {
      oval(x, 136, 9, 4, oak);
      oval(x, 134, 8, 4, linen);
      dot(x - 3, 132, glint);
    }
  }
  if (moved === 3) {
    for (let i = 0; i < 28; i++) {
      r(148 + i * 4, 125 + i, 12, 9, jade);
      r(149 + i * 4, 125 + i, 10, 7, water);
    }
  }
  for (const x of [38, 279]) grove(t, x, 178, 35, 10);
  for (const [x, y] of [
    [17, 95],
    [289, 126],
    [27, 148],
    [230, 176],
    [66, 104],
    [247, 84],
    [36, 65],
  ])
    sprig(x, y, 10);
  person(61, 155, 'Sami', 19, 'right');
  person(243, 158, 'Khadija', 10, 'left');
  box(261, 148, 16, 13, ochre);
  r(259, 147, 20, 3, oak);
  sprig(269, 148, moved === 3 ? 15 : 6);
  place('Thirsty plant', 'plant', 259, 132, 20, 29);
  hero(s.x ?? 154, 157);
}
function souk(t, s) {
  const { r, person, place, hero, box, put, oval } = t;
  yard(t);
  for (let j = 0; j < 10; j++) {
    const x = j * 32;
    box(x, 0, 32, 45, j % 2 ? linen : sand);
    box(x + 4, 13, 21, 28, oak);
    r(x + 7, 15, 16, 24, dark);
    r(x, 0, 32, 5, stone);
  }
  for (const x of [17, 112, 207]) {
    const k = (x - 17) / 95;
    const c = [red, jade, plum][k];
    const y = [94, 77, 105][k];
    const [name, row] = [
      ['Rashida', 15],
      ['Hassan', 4],
      ['Maryam', 12],
    ][k];
    mat(t, x, y - 27, 95, 41, c, cream, 2);
    person(x + 48, y - 24, name, row);
    deck(t, x + 4, y, 86, 28, c);
    for (let i = 0; i < 4; i++) {
      const p = x + 15 + i * 16;
      if (k === 1) put('Honey jar', p, y - 15);
      if (!k) {
        box(p - 5, y - 23, 11, 7, i % 2 ? air : linen);
        r(p - 1, y - 22, 3, 5, rust);
      }
      if (k === 2) {
        box(p - 6, y - 26, 14, 12, [rust, air, gold, jade][i]);
        r(p - 4, y - 21, 10, 2, cream);
      }
    }
    awning(t, x, y - 50, 96, c, cream);
  }
  if (s.coins) {
    deck(t, 133, 174, 54, 31);
    for (let j = 0; j < s.coins[2]; j++) {
      const x = 140 + 10 * (j % 5),
        y = 151 + (j >= 5 ? 7 : 0);
      oval(x, y, 4, 3, edge);
      oval(x, y - 1, 3, 2, gold);
      r(x - 1, y - 3, 2, 1, glint);
    }
    place('Honey price', 'tally', 136, 148, 47, 14);
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? 248 : 32,
      y = 167;
    deck(t, x - 10, y, 61, 31);
    const q = s.coins?.[i] ?? (i ? 8 : 5);
    for (let j = 0; j < q; j++) {
      const dx = x + (j % 5) * 10,
        dy = y - 23 + Math.floor(j / 5) * 7;
      oval(dx, dy, 4, 3, edge);
      oval(dx, dy - 1, 3, 2, gold);
      r(dx - 1, dy - 3, 2, 1, glint);
    }
    place('Laid out price', 'tally', x - 5, y - 29, 51, 15);
  }
  hero(s.x ?? 160, 125);
}

function school(t, s) {
  const { r, line, box, put, person, hero, place } = t;
  room(t, jade);
  for (const x of [97, 178])
    shelf(t, x, 61, 43, [
      ['Book', 'Ink pot', 'Book'],
      ['Letter', 'Scroll', 'Scroll'],
      ['Book', 'Book', 'Teapot'],
    ]);
  lamp(t, 159, 34, 8);
  mat(t, 53, 77, 212, 78, plum, cream, 5);
  mat(t, 63, 84, 192, 61, jade, gold, 2);
  for (const x of [35, 235]) {
    for (let j = 0; j < 2; j++) {
      const y = 108 + 48 * j;
      deck(t, x, y, 49, 26);
      put('Ink pot', x + 8, y - 14);
      put('Book', x + 20, y - 17);
      put('Scroll', x + 35, y - 15);
    }
  }
  person(196, 95, 'Layla', 5, 'left');
  person(122, 96, 'Samira', 18, 'right');
  deck(t, 140, 109, 40, 31, rust);
  box(143, 74, 35, 22, edge);
  for (let j = 0; j < 2; j++) {
    const x = 145 + j * 15;
    box(x, 75, 16, 17, glint, stone);
    for (let i = 0; i < 4; i++) {
      const px = s.flip ? x + 2 : x + 2 + (i % 2);
      const py = s.flip ? 89 - i * 3 : 77 + i * 3;
      r(px, py, 10 - (i % 3) * 2, 1, i === 0 ? red : grey);
    }
    line(x + 6, 92, x + 6, 95, cream);
  }
  r(s.flip ? 152 : 168, s.flip ? 69 : 89, 4, 10, green);
  place('Layla’s open book', 'story', 143, 69, 35, 30);
  for (const x of [108, 196]) person(x, 143, 'Pupil', x === 108 ? 21 : 44, 'up');
  hero(s.x ?? 156, 140);
}
function way(t, s) {
  const { r, oval, box, place, hero, person, line, put } = t;
  yard(t);
  sky(t, 'sunset');
  for (const x of [95, 125, 160, 193, 225]) grove(t, x, 58, 27, 9);
  oval(158, 120, 104, 35, green);
  oval(158, 110, 95, 38, leaf);
  oval(158, 110, 91, 35, green);
  for (let i = 0; i < 7; i++) grove(t, 96 + i * 20, 93 + (i % 2) * 8, 16, 8);
  for (let k = 0; k < 105; k++) {
    const y = 54 + k;
    const a = 1 - k / 104;
    const left = Math.round(159 - 165 * Math.sin(a * 2.4) * 0.79);
    const right = Math.round(159 + 86 * a);
    for (const x of [left, right]) {
      r(x - 15, y, 31, 1, sand);
      r(x - 13, y, 26, 1, cream);
      if (k % 5 === 3) {
        r(x + (k % 11) - 4, y, 3, 1, shade);
      }
      if (k % 11 === 1 && s.flip === (left === x)) r(x - 2, y, 4, 2, oak);
    }
  }
  place('Two paths to a well', 'path', 15, 54, 248, 102);
  for (const x of [76, 113, 70, 34])
    tree(t, x, x === 76 ? 89 : x === 113 ? 140 : x === 34 ? 160 : 119, 31, true);
  person(94, 132, 'Suhayb', 21, 'right');
  person(224, 127, 'Rashid', 20, 'left');
  oval(158, 64, 18, 8, oak);
  oval(158, 60, 18, 8, sand);
  oval(158, 58, 15, 5, ink);
  oval(158, 59, 12, 3, sea);
  for (const x of [140, 176]) post(t, x, 62, 28);
  box(135, 32, 46, 6, dark);
  r(158, 38, 2, 18, ochre);
  place('Shaft and well', 'well', 134, 32, 47, 42);
  deck(t, 255, 167, 53, 32, red);
  put('Scroll', 266, 147);
  put('Teacup', 279, 153);
  awning(t, 247, 99, 60, plum, cream);
  for (let i = 0; i < 3; i++) box(126 + i * 3, 141 + i * 3, 60 - i * 6, 24 - i * 3, stone);
  for (const d of [-1, 1]) {
    line(156, 159, 156 + d * 15, 153, cream);
    line(156 + d * 15, 153, 156 + d * 8, 152, cream);
    line(156 + d * 15, 153, 156 + d * 12, 157, cream);
  }
  person(184, 147, 'Hafsa', 173, 'left');
  hero(s.x ?? 158, 177);
}
function stranger(t, s) {
  const { r, box, line, person, put, place, hero } = t;
  yard(t);
  sky(t);
  for (let i = 0; i < 20; i++) {
    const x = i * 16;
    box(x, 53, 16, 8, stone);
    box(x, 61, 16, 8, i % 3 ? limestone : stone);
  }
  for (const x of [97, 218]) {
    for (let j = 0; j < 5; j++) {
      const w = 16 + (j % 3) * 3;
      box(x - w / 2, 63 - j * 11, w, 12, stone);
      r(x - w / 2 + 2, 65 - j * 11, 5, 7, ray);
    }
    box(x - 14, 72, 29, 7, limestone);
    box(x - 12, 16, 24, 11, oak);
    line(x - 5, 20, x + 5, 22, cream);
    line(x, 19, x + 4, 23, gold);
    place('Standing stone', 'landmark', x - 14, 16, 29, 63);
  }
  for (const x of [26, 288]) tree(t, x, 79, 37, true);
  for (const x of [37, 276]) grove(t, x, 103, 30, 9);
  r(140, 54, 40, 25, sand);
  r(144, 54, 32, 32, linen);
  mat(t, 68, 85, 184, 65, jade, cream, 5);
  person(161, 106, 'Stranger', 24);
  deck(t, 91, 138, 139, 31, plum);
  plate(t, 121, 121, !!s.flip);
  plate(t, 199, 121, !s.flip);
  box(151, 110, 19, 13, cream);
  for (let i = 0; i < 3; i++)
    r(154, s.turn ? 119 - i * 3 : 113 + i * 3, 10 + (i % 2) * 3, 1, i ? grey : red);
  place('Nabil’s labels', 'paper', 151, 110, 19, 13);
  deck(t, 24, 157, 53, 28);
  put('Ink pot', 35, 142);
  put('Book', 52, 142);
  put('Letter', 65, 138);
  hero(s.x ?? 160, 164);
}
const paintings = [bakery, dates, pool, souk, school, way, stranger];
export function paint(g, people, s = {}, frame = 0) {
  const t = start(g, people, frame, s);
  paintings[s.i ?? 0](t, s);
  return t.things;
}
