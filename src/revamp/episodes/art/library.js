// At the Library. The long tables, paper, thread and two tea rooms are
// painted on the same native grid as the shelves and character atlas.
import { inks } from '../../life/pixels.js';
import { deck, mat, shelf, lamp, post } from '../../threeRoads/arcades.js';
import { start, room, yard, grove, arch } from './rooms.js';
const {
  ink,
  edge,
  dark,
  night,
  ochre,
  oak,
  sand,
  stone,
  limestone,
  cream,
  gold,
  glint,
  shade,
  deepShade,
  ray,
  rust,
  red,
  plum,
  sea,
  jade,
  air,
  water,
  grey,
  violet,
} = inks;
function cabinet(t, x, y, w, h, open = -1) {
  const { r, box, place, frame } = t;
  const span = 16 * w + 5;
  box(x, y - 12 * h - 2, span, 12 * h + 4, dark);
  for (let i = 0; i < h; i++) {
    for (let j = 0; j < w; j++) {
      const u = x + 3 + 16 * j,
        v = y - 12 * h + 12 * i,
        out = i * w + j === open;
      box(u, v, 15, 12, (i + j) % 3 ? oak : ochre);
      r(u + 3, v + 3, 9, 3, cream);
      r(u + 4, v + 4, 4 + ((i + j) % 4), 1, grey);
      r(u + 6, v + 7, 4, 2, ink);
      r(u + 6, v + 7, 4, 1, gold);
      if (out) {
        const a = frame % 8 < 4 ? gold : cream;
        box(u, v, 15, 10, dark);
        r(u + 2, v + 2, 11, 7, a);
        for (let n = 0; n < 3; n++) r(u + 3, v + 3 + n * 2, 10, 1, oak);
        box(u, v + 7, 15, 8, ochre);
        r(u + 4, v + 10, 7, 2, gold);
      }
    }
  }
  box(x - 2, y - 12 * h - 5, span + 4, 5, sand);
  box(x - 2, y - 1, span + 4, 5, oak);
  place('Index drawers', 'fixture', x - 2, y - 12 * h - 5, span + 4, 12 * h + 9);
}
function sheet(t, x, y, c = rust, reverse = false, slip = false) {
  const { r, box, place, dot } = t;
  const w = slip ? 15 : 19;
  r(x - 7, y + 2, w + 1, 2, deepShade);
  box(x - 9, y - 17, w, 20, c, edge);
  box(x - 8, y - 16, w - 2, 17, glint, cream);
  for (let i = 0; i < 4; i++) {
    const v = y - (reverse ? 3 + i * 3 : 14 - i * 3),
      l = w - (i % 2) * 4 - 5;
    r(x - 7, v, l, 1, i ? grey : c);
    dot(x - 7 + i * 3, v + 1, stone);
  }
  if (!slip) r(x - 5, y - 16, 1, 16, shade);
  place(slip ? 'Thin lending slip' : 'Handwritten page', 'reading', x - 9, y - 17, w, 20);
}
function books(t, x, y) {
  shelf(t, x, y, 52, [
    ['Book', 'Scroll', 'Book', 'Letter'],
    ['Ink pot', 'Letter', 'Scroll', 'Book'],
    ['Book', 'Book', 'Book', 'Book'],
  ]);
}
function booksides(t) {
  for (const x of [31, 238]) books(t, x, 66);
}
function doorway(t, s) {
  room(t, jade);
  const { r, line, box, put, hero, person, place } = t;
  books(t, 30, 65);
  books(t, 88, 65);
  cabinet(t, 208, 57, 4, 2);
  for (let i = 0; i < 3; i++) put(['Teapot', 'Water jug', 'Teacup'][i], 228 + 15 * i, 29);
  box(155, 26, 10, 146, oak);
  r(156, 92, 8, 44, ink);
  r(153, 95, 14, 38, limestone);
  for (let i = 0; i < 7; i++) r(153, 97 + i * 5, 14, 1, stone);
  post(t, 160, 97, 74);
  post(t, 160, 176, 42);
  place('Worn step between the rooms', 'step', 152, 94, 16, 39);
  mat(t, 29, 92, 103, 51, plum, sand, 1);
  mat(t, 186, 92, 110, 51, jade, cream, 0);
  person(76, 95, 'Mazin', 30);
  person(244, 95, 'Rima', 27);
  deck(t, 39, 122, 83, 31, plum);
  sheet(t, 76, 108);
  put('Ink pot', 51, 108);
  put('Letter', 94, 108);
  deck(t, 199, 122, 81, 31, jade);
  for (let i = 0; i < 4; i++) put(i === 1 ? 'Teapot' : 'Teacup', 211 + i * 16, 106, jade);
  for (const [x, c] of [
    [215, rust],
    [265, ochre],
  ]) {
    box(x - 9, 138, 18, 12, c);
    line(x - 7, 144, x + 6, 144, cream);
  }
  person(134, 154, 'Leen', 29, 'right');
  person(187, 152, 'Layla', 5, 'left');
  hero(s.x ?? 94, 142);
}
function yardwork(t, s) {
  const { r, box, person, hero, line, put, place } = t;
  yard(t);
  r(0, 0, 320, 50, limestone);
  for (let j = 0; j < 15; j++) box(4 + j * 21, 5, 18, 18, j % 2 ? rust : sand);
  grove(t, 41, 55, 35, 10);
  grove(t, 276, 55, 35, 10);
  arch(t, 160, 48, 44, 44, jade);
  for (const x of [28, 195]) {
    post(t, x, 64, 41);
    post(t, x + 96, 64, 41);
    line(x, 24, x + 96, 26, dark);
    for (let i = 1; i < 6; i++) {
      const a = x + i * 16;
      box(a - 6, 25, 13, 19, i % 2 ? cream : glint, stone);
      r(a, 25, 2, 3, ink);
      r(a - 4, 40, 10, 1, sand);
    }
    place('Practice sheets on a line', 'rack', x, 25, 96, 19);
  }
  mat(t, 19, 86, 281, 58, jade, cream, 1);
  person(71, 93, 'Farid', 33, 'right');
  person(244, 93, 'Nasma', 34, 'left');
  person(158, 91, 'Rafiq', 32);
  deck(t, 25, 129, 268, 39, red);
  for (let i = 0; i < 9; i++) {
    const x = 50 + 27 * i;
    sheet(t, x, 113, [rust, jade, plum][i % 3], i === 6 && s.n < 2, i === 4);
    if (i < 5 + (s.n ?? 1)) {
      r(x - 10, 96, 1, 17, plum);
      line(x - 10, 98, x - 15, 101, red);
    }
  }
  deck(t, 233, 173, 57, 27);
  put('Scroll', 244, 159);
  box(253, 148, 28, 12, edge);
  r(255, 150, 24, 7, cream);
  r(256, 153, 22, 5, plum);
  place('Small press', 'binding', 253, 148, 28, 12);
  hero(s.x ?? 161, 158);
}
function lost(t, s) {
  const { r, box, person, hero, put, place, line } = t;
  room(t, rust, true);
  for (let i = 0; i < 3; i++) cabinet(t, 21 + i * 94, 65, 5, 4, i === 1 ? 4 + (s.n ?? 1) : -1);
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? 80 : 97;
    line(x, 38, x - 10, 91, dark);
    line(x + 1, 38, x - 9, 91, sand);
  }
  for (let i = 0; i < 7; i++) box(79 - i * 1.5, 42 + i * 7, 18, 4, oak);
  place('Leaning ladder', 'fixture', 67, 37, 32, 56);
  mat(t, 27, 103, 265, 47, jade, cream, 5);
  person(84, 74, 'Dima', 37, 'up');
  person(268, 99, 'Basil', 38, 'left');
  person(41, 91, 'Nadim', 40, 'right');
  deck(t, 33, 127, 65, 29, plum);
  for (let i = 0; i < 4; i++) box(41, 101 - i * 3, 28, 7, cream, stone);
  put('Ink pot', 79, 111);
  deck(t, 124, 125, 72, 33, rust);
  sheet(t, 146, 110, plum, false, true);
  sheet(t, 168, 110, jade, false, true);
  deck(t, 222, 126, 56, 28);
  put('Book', 239, 111);
  put('Letter', 252, 111);
  put('Scroll', 266, 111);
  r(264, 93, 1, 2, gold);
  hero(s.x ?? 160, 144);
}
function chalk(t, s) {
  const { r, box, person, hero, put, place, line, oval } = t;
  room(t, plum);
  booksides(t);
  box(100, 17, 120, 53, oak);
  box(103, 20, 114, 44, night);
  for (let i = 0; i < 3; i++) {
    const x = 122 + 37 * i,
      y = 49;
    line(x - 13, y - 5, x + 12, y - 5, grey);
    for (let c = 0; c < 3; c++) box(x - 12 + c * 9, y - 8, 7, 6, violet);
    if (i <= (s.n ?? 1)) {
      const dots =
        i === 0
          ? [
              [9, -12],
              [0, 1],
              [-9, -12],
            ]
          : i === 1
            ? [[0, 1]]
            : [
                [9, -12],
                [0, 1],
              ];
      for (const [a, b] of dots) oval(x + a, y + b, 1, 1, glint);
    }
  }
  box(97, 64, 126, 7, sand);
  r(185, 62, 11, 2, glint);
  place('Three sets of chalk dots', 'lesson', 96, 17, 128, 54);
  mat(t, 59, 95, 202, 50, rust, cream, 0);
  person(137, 100, 'Hamid', 44, 'right');
  person(180, 100, 'Yusra', 46, 'left');
  for (let i = 0; i < 3; i++) {
    const x = 64 + 96 * i;
    deck(t, x - 23, 128, 46, 31, i % 2 ? plum : jade);
    put(['Loaf', 'Ink pot', 'Letter'][i], x - 6, 110);
    put('Scroll', x + 3, 113);
  }
  hero(s.x ?? 160, 147);
}

function roof(t, s) {
  const { r, box, oval, gem, person, hero, put, place } = t;
  const asleep = s.gap ?? 1;
  r(0, 0, 320, 192, night);
  for (let j = 0; j < 8; j++)
    r(0, 28 + 7 * j, 320, 7, [night, night, violet, violet, plum, rust, sand, cream][j]);
  oval(80, 25, 13, 13, glint);
  oval(86, 21, 12, 12, night);
  for (let j = 0; j < 41; j++) {
    const x = ((j * 97) % 305) + 6,
      y = ((j * 23) % 36) + 5;
    if (Math.abs(x - 84) < 18) continue;
    if (j % 6 === 0) gem(x, y, cream);
    else r(x, y, 1, 1, air);
  }
  for (let i = 0; i < 15; i++) {
    const x = i * 21,
      y = 65 - (i % 5) * 3;
    box(x, y, 25, 31, dark);
    if (i % 3 === 0) oval(x + 11, y, 10, 7, dark);
    if (i % 4 !== 2) r(x + 9, y + 6, 4, 7, gold);
  }
  place('Four night watches', 'sky', 0, 0, 320, 84);
  r(0, 81, 320, 111, stone);
  for (let i = 0; i < 16; i++) {
    const x = i * 20;
    box(x, 74, 20, 12, limestone);
    if (i % 2 === 0) box(x, 66, 20, 12, limestone);
    for (let j = 0; j < 6; j++) {
      r(x, 87 + j * 17, 19, 16, i % 5 ? grey : stone);
      r(x, 87 + j * 17, 19, 1, ray);
    }
  }
  mat(t, 23, 118, 274, 48, night, sand, 1);
  person(226, 118, 'Lamis', 166, 'left');
  for (let i = 0; i < 4; i++) {
    const x = 61 + 65 * i;
    deck(t, x - 26, 151, 52, 37, jade);
    box(x - 15, 114, 26, 24, cream);
    if (asleep !== i && i < (s.seen ?? 4)) {
      r(x - 13, 116, 22, 20, [rust, violet, night, water][i]);
      oval(x - 3, 126, 4, 4, gold);
      if (i === 2) oval(x - 1, 124, 3, 3, night);
      r(x - 13, 133, 22, 3, oak);
    }
    place('Observation card', 'notes', x - 15, 114, 26, 24);
  }
  for (const x of [14, 300]) {
    post(t, x, 126, 51);
    lamp(t, x, 90, 78);
  }
  put('Scroll', 275, 132);
  hero(s.x ?? 158, 164);
}
function register(t, s) {
  const { r, box, person, hero, place, put } = t;
  room(t, jade, true);
  cabinet(t, 24, 65, 4, 4);
  cabinet(t, 225, 65, 4, 4);
  box(99, 8, 121, 63, edge);
  box(102, 11, 115, 57, limestone);
  for (let j = 0; j < 7; j++) {
    const y = 16 + j * 7;
    r(106, y, 107, 1, shade);
    r(114, y - 2, 1, 3, oak);
    for (let i = 0; i < 6; i++) r(124 + i * 14, y - 3, ((i + j) % 6) + 5, 2, shade);
  }
  const waterLevel = s.n ?? 2;
  if (waterLevel) {
    r(104, 62 - waterLevel * 8, 110, 2, sea);
    r(104, 62 - waterLevel * 8 - 1, 110, 1, water);
  }
  place('Latif’s water line', 'wall', 99, 8, 121, 63);
  mat(t, 22, 93, 274, 45, plum, sand, 1);
  person(161, 91, 'Latif', 53);
  person(86, 88, 'Farah', 55, 'right');
  deck(t, 110, 123, 106, 31, jade);
  sheet(t, 149, 106, red);
  sheet(t, 171, 106, jade);
  put('Ink pot', 126, 104);
  put('Letter', 190, 103);
  for (let i = 0; i < 3; i++) {
    const x = 46 + i * 104;
    box(x - 24, 146, 48, 19, dark);
    box(x - 23, 147, 46, 9, oak);
    if ((s.boxes ?? 3) > [0, 2, 1][i]) put('Scroll', x, 155);
    r(x - 22, 155, 45, 8, [jade, rust, plum][i]);
    r(x - 9, 157, 15, 4, cream);
    place('Document box', 'archive', x - 24, 146, 48, 19);
  }
  hero(s.x ?? 160, 145);
}
function oldLetter(t, s) {
  const { r, box, person, hero, put, place, oval } = t;
  room(t, plum, true);
  booksides(t);
  arch(t, 160, 60, 56, 50, sand);
  box(144, 23, 33, 37, jade);
  r(146, 25, 28, 32, sea);
  r(158, 26, 2, 31, jade);
  r(146, 40, 28, 2, jade);
  for (const x of [103, 217]) lamp(t, x, 32, 10);
  mat(t, 34, 90, 252, 74, plum, cream, 1);
  mat(t, 45, 99, 230, 55, night, gold, 5);
  person(157, 86, 'Ilyas', 57);
  deck(t, 110, 120, 100, 36, rust);
  sheet(t, 154, 104, rust);
  put('Ink pot', 121, 104);
  put('Letter', 172, 105);
  for (const x of [57, 227]) {
    deck(t, x - 4, 87, 44, 25);
    put('Book', x + 8, 74);
    put('Scroll', x + 21, 74);
  }
  for (let j = 0; j < 3; j++) {
    const [x, y] = [
        [75, 140],
        [247, 140],
        [160, 167],
      ][j],
      hue = [ochre, jade, red][j];
    box(x - 17, y - 16, 34, 20, hue);
    r(x - 13, y - 12, 26, 12, dark);
    r(x - 12, y - 11, 24, 10, sand);
    if (!s.used?.includes(j)) {
      if (j !== 2) put(j === 0 ? 'Loaf' : 'Ink pot', x, y - 5);
      else {
        oval(x, y - 10, 7, 5, edge);
        oval(x, y - 10, 6, 4, ochre);
        box(x - 8, y - 10, 16, 9, oak);
        r(x - 7, y - 8, 14, 2, cream);
      }
    }
    place(['Loaf', 'Ink bottle', 'Letter bag'][j], 'tray', x - 17, y - 16, 34, 20);
  }
  hero(s.x ?? 161, 142);
}
const paintings = [doorway, yardwork, lost, chalk, roof, register, oldLetter];
export function paint(g, people, s = {}, frame = 0) {
  const t = start(g, people, frame, s);
  paintings[s.i ?? 0](t, s);
  return t.things;
}
