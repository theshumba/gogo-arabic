// In the sand, camp objects keep the story. All drawings use the same
// 320 by 192 room grid as the native cast. Marks are on the keepers’ board.
import { inks } from '../../life/pixels.js';
import { deck, mat, lamp, post, basket } from '../../threeRoads/arcades.js';
import { start, sky, yard } from './rooms.js';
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
  deepShade,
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
} = inks;
function dunes(t, late = false) {
  const { r, oval, line, dot, place } = t;
  yard(t, sand, ochre);
  sky(t, 'sunset');
  if (late) {
    r(0, 0, 320, 31, night);
    r(0, 31, 320, 5, plum);
    for (let j = 0; j < 72; j++) {
      const x = ((j * 117) % 304) + 7,
        y = ((j * 37) % 28) + 2;
      dot(x, y, cream);
      if (j % 8 === 0) {
        r(x - 1, y, 3, 1, gold);
        r(x, y - 1, 1, 3, glint);
      }
    }
    oval(52, 18, 8, 8, cream);
    oval(55, 16, 7, 7, night);
    r(0, 36, 320, 156, deepShade);
    r(0, 46, 320, 146, shade);
  }
  for (let j = 0; j < 4; j++) {
    const x = 41 + 77 * j,
      y = 41 + 5 * (j % 2);
    for (let i = -34; i <= 34; i++) {
      const v = y + Math.floor(Math.abs(i) * 0.34);
      r(x + i, v, 1, 61 - v, i < 1 ? (late ? grey : rust) : late ? dark : oak);
    }
    line(x - 34, y + 11, x, y, late ? plum : ochre);
    r(x - 34, 60, 69, 1, shade);
  }
  place('Ridge beyond the camp', 'land', 5, 38, 304, 24);
}
function awning(t, x, y, w, h, colour, top = false) {
  const { r, line, box, place } = t;
  const left = x - w,
    right = x + w,
    v = y - h;
  line(left - 7, y, left, v + 9, oak);
  line(right + 7, y, right, v + 9, oak);
  line(left - 8, y, left - 4, y, ink);
  line(right + 3, y, right + 7, y, ink);
  box(left, y - 3, 2 * w + 1, 4, edge);
  for (let i = left; i <= right; i++) {
    const start = v + Math.floor((12 * Math.abs(x - i)) / w);
    const k = Math.floor((i - left) / 7) % 5;
    if (!top) r(i, start, 1, y - start, k === 1 ? oak : k === 4 ? colour : edge);
    r(i, start, 1, v + 19 - start, k === 2 ? cream : colour);
    r(i, start, 1, 1, ink);
    r(i, start + 1, 1, 1, linen);
  }
  if (!top) {
    for (let i = -8; i <= 8; i++)
      r(x + i, y - 1 - (8 - Math.abs(i)) * 2, 1, 2 + (8 - Math.abs(i)) * 2, dark);
  }
  for (const u of [left, right]) post(t, u, y, h - 9);
  box(left - 2, v + 17, 2 * w + 5, 4, colour);
  for (let i = left; i < right; i += 6) r(i, v + 20, 2, 3, i % 4 === 0 ? gold : cream);
  place('Striped shelter', 'tent', left - 7, v, 2 * w + 15, h + 2);
}
function cup(t, x, y, c, spilt) {
  const { oval, box, r, place } = t;
  if (spilt) oval(x + 6, y, 12, 4, oak);
  oval(x, y, 11, 3, edge);
  oval(x, y - 1, 10, 2, cream);
  box(x - 6, y - 10, 13, 10, c);
  r(x - 4, y - 6, 9, 2, glint);
  oval(x, y - 10, 6, 2, cream);
  oval(x, y - 10, 5, 1, oak);
  if (spilt) {
    r(x + 4, y - 9, 2, 10, oak);
    r(x + 3, y - 9, 2, 6, ochre);
  }
  place(c === sea ? 'Blue cup' : 'Coffee cup', 'coffee', x - 11, y - 12, 23, 16);
}
function postLane(t, s) {
  const { r, line, person, hero, box, place, put } = t;
  dunes(t, s.late);
  awning(t, 229, 112, 70, 83, cream, true);
  mat(t, 166, 85, 126, 39, rust, cream, 1);
  for (let k = 0; k < 11; k++) line(168 + k * 11, 77, 161 + k * 11, 117, shade);
  r(41, 56, 15, 76, dark);
  r(44, 58, 7, 72, oak);
  box(14, 22, 72, 99, edge);
  box(16, 24, 68, 95, oak);
  for (let k = 0; k < 8; k++) {
    const v = 30 + 11 * k;
    r(22, v, 53, 6, k === 5 ? rust : sand);
    if (k === 5) {
      r(26, v - 1, 39, 2, s.lit ? cream : ochre);
      r(65, v + 4, 13, 2, rust);
    }
    if (k !== 5 || s.lit)
      for (let i = 0; i < 5; i++) r(24 + i * 9, v + 2, 5 + (k % 3), 1 + ((i + k) % 2), ink);
  }
  place('Welcome post with one painted line', 'record', 14, 22, 72, 110);
  if (s.lit) lamp(t, 88, 87, 72);
  mat(t, 85, 131, 82, 43, jade, linen, 2);
  person(116, 126, 'Sahm', 134, 'right');
  person(252, 108, 'Rania', 112, 'left');
  deck(t, 177, 157, 117, 39, rust);
  for (let i = 0; i < 3; i++)
    cup(t, 194 + 33 * i, 142, i === 2 ? sea : i === 1 ? rust : limestone, s.spilt && i === 0);
  basket(t, 122, 157, 9);
  put('Teapot', 155, 150, plum);
  put('Water jug', 278, 106, jade);
  hero(s.x ?? 166, 172);
}
function crest(t, x, y, triangle, progress = 4) {
  const { line, r } = t;
  const shape = triangle
    ? [
        [-13, 7, 0, -10],
        [0, -10, 13, 7],
        [13, 7, -13, 7],
        [-11, 11, 11, 11],
      ]
    : [
        [-10, -9, -10, 8],
        [-10, 8, 10, 8],
        [10, 8, 10, -9],
        [10, -9, -10, -9],
      ];
  for (const [x1, y1, x2, y2] of shape.slice(0, progress)) {
    line(x + x1, y + y1, x + x2, y + y2, ink);
    line(x + x1, y + y1 + 1, x + x2, y + y2 + 1, oak);
  }
  r(x - 1, y, 3, 2, shade);
}
function marks(t, s) {
  const { r, box, person, hero, place, oval, put } = t;
  dunes(t);
  awning(t, 257, 74, 46, 47, plum);
  for (let j = 0; j < 4; j++) {
    const x = 27 + 14 * j,
      y = 85 - 4 * j;
    oval(x, y, 20, 6, shade);
    oval(x, y - 8, 18, 12, edge);
    oval(x - 2, y - 11, 16, 9, stone);
    oval(x - 4, y - 14, 10, 4, limestone);
  }
  for (let k = 0; k < 7; k++) {
    oval(97 + k * 15, 65 - (k % 3) * 5, 5, 2, stone);
    r(95 + k * 15, 64 - (k % 3) * 5, 4, 1, cream);
  }
  box(14, 101, 292, 44, oak);
  r(17, 104, 286, 38, ochre);
  for (let k = 0; k < 6; k++) {
    const x = 40 + 48 * k;
    box(x - 19, 106, 38, 33, edge);
    box(x - 18, 107, 36, 31, linen);
    if (((s.mask ?? 31) >> k) & 1) crest(t, x, 122, k !== 5);
    else
      for (let j = 0; j < 5; j++) oval(x + (j % 3) * 5 - 5, 113 + j * 4, 11, 7, j % 2 ? oak : edge);
    place('Mark ' + (k + 1), 'tally', x - 19, 106, 38, 33);
  }
  box(125, 151, 69, 36, edge);
  r(128, 154, 63, 30, sand);
  crest(t, 160, 169, true, s.lines ?? 4);
  place('Drawing in sand', 'mark', 125, 151, 69, 36);
  person(106, 102, 'Anis', 115, 'right');
  person(203, 103, 'Rafi', 132, 'left');
  put('Water jug', 75, 169, sea);
  put('Cloth roll', 258, 164);
  hero(s.x ?? 212, 176, 'left');
}
function stripe(t, x, y, w, h, style, colour, day) {
  const { r, line } = t;
  r(x, y, w, h, colour);
  r(x + 1, y, 2, h, cream);
  r(x + w - 3, y, 2, h, cream);
  r(x + 4, y, 1, h, shade);
  for (let k = 8; k < h - 2; k += 10) {
    const u = x + Math.floor(w / 2),
      v = y + k;
    if (style === 0) {
      line(u - 4, v, u, v - 4, gold);
      line(u, v - 4, u + 4, v, gold);
      line(u - 4, v, u, v + 4, gold);
      line(u, v + 4, u + 4, v, gold);
      r(u - 1, v - 1, 2, 2, cream);
    } else if (style === 1) {
      for (let i = -4; i <= 4; i += 4) r(u + i - 1, v - 2 + (i ? 0 : 3), 3, 3, cream);
    } else {
      line(u - 5, v - 4, u + 5, v + 3, linen);
      line(u - 5, v + 3, u + 5, v - 4, linen);
    }
  }
  if (day === 2) {
    const u = x + Math.floor(w / 2);
    r(u - 4, y + 34, 9, 7, dark);
    r(u - 3, y + 35, 7, 5, gold);
    r(u - 1, y + 37, 2, 2, rust);
  }
}
function weaving(t, s) {
  const { box, r, line, person, hero, put, place } = t;
  dunes(t);
  mat(t, 18, 145, 284, 35, jade, linen, 2);
  box(47, 32, 226, 97, dark);
  r(53, 35, 214, 91, shade);
  for (let k = 0; k < 12; k++) {
    const x = 54 + k * 18;
    for (let j = 0; j < 4; j++) r(x + j * 4, 36, 1, 93, linen);
    const done = s.woven ?? 4;
    if (k < 4 || k >= 8 || k - 4 < done)
      stripe(
        t,
        x,
        37,
        17,
        89,
        (k === 6 ? s.style : null) ?? k % 3,
        k >= 4 && k < 8
          ? s.red || (k === 5 && s.day === 0)
            ? red
            : sea
          : k % 3 === 0
            ? plum
            : k % 3 === 1
              ? rust
              : jade,
        k === 5 ? (s.day ?? 2) : undefined
      );
  }
  if (s.red) r(145, 39, 1, 84, water);
  for (const x of [46, 273]) post(t, x, 141, 118);
  for (const y of [30, 126]) {
    box(38, y, 243, 7, edge);
    r(41, y + 1, 237, 2, sand);
  }
  for (let j = 0; j < 12; j++) line(62 + 18 * j, 133, 60 + 18 * j, 137 + (j % 3), cream);
  place('Strip on the wall loom', 'fabric', 38, 23, 244, 121);
  person(89, 154, 'Haniya', 121, 'right');
  person(233, 149, 'Munim', 136, 'left');
  for (let i = 0; i < 3; i++) {
    const x = 107 + 53 * i;
    box(x - 11, 155, 23, 15, oak);
    r(x - 7, 151, 15, 22, [red, sea, cream][i]);
    for (let j = 0; j < 5; j++) r(x - 6, 152 + j * 4, 13, 1, shade);
    place('Spool', 'thread', x - 11, 151, 23, 22);
  }
  put('Thread', 33, 158, red);
  hero(s.x ?? 193, 179);
}

function flames(t, x, y, sticks, out) {
  const { r, line, oval, place, aureole } = t;
  oval(x, y, 35, 14, dark);
  oval(x, y - 1, 33, 11, ink);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const u = x + Math.round(33 * Math.cos(a)),
      v = y + Math.round(12 * Math.sin(a));
    oval(u, v, 6, 4, edge);
    oval(u, v - 1, 5, 3, i % 3 ? stone : limestone);
  }
  for (let j = 0; j < 5; j++) {
    line(x - 17, y - 3 + j, x + 17, y + 4 - j, j < 3 ? oak : ochre);
    line(x - 18, y + 3 - j, x + 20, y - 4 + j, j < 2 ? oak : ochre);
  }
  if (!out) {
    const high = 7 + sticks * 3;
    aureole(x, y - 11, 41, gold);
    for (let i = -3; i <= 3; i++) {
      const h = high + ((t.frame + 4 * i + 15) % 7) - Math.abs(i) * 3;
      for (let j = 0; j < Math.max(5, h); j++) {
        const v = y - 1 - j,
          u = x + i * 4 + Math.round(2 * Math.sin((j + t.frame + i) / 5));
        const w = j < h / 2 ? 4 : j < h - 4 ? 3 : 1;
        r(u - w, v, 2 * w + 1, 1, j < 4 ? glint : j < h * 0.52 ? gold : i % 2 ? rust : sand);
      }
    }
    for (let j = 0; j < 5; j++)
      r(x - 13 + 6 * j, y - high - ((t.frame + j * 13) % 12), 1, 2, j % 2 ? gold : cream);
  }
  place(out ? 'Cold ring of stones' : 'Question fire', 'fire', x - 39, y - 42, 78, 60);
}
function circle(t, s) {
  const { person, line, r, hero, put, place } = t;
  dunes(t, true);
  awning(t, 72, 78, 53, 52, rust);
  awning(t, 248, 78, 53, 49, jade);
  for (const [x, y, w, h, c] of [
    [15, 92, 71, 54, red],
    [234, 92, 71, 54, plum],
    [111, 57, 98, 24, jade],
    [100, 147, 121, 39, rust],
  ])
    mat(t, x, y, w, h, c, cream, 1);
  const out = s.rain || s.after;
  flames(t, 160, 113, s.fuel ?? 4, out);
  const stools = [
    [68, 112, 'Yusra', 121, 'right'],
    [136, 80, 'Arwa', 125, 'down'],
    [190, 78, 'Sahm', 134, 'down'],
    [247, 121, 'Burhan', 115, 'left'],
    [286, 112, 'Guest', 133, 'left'],
    [67, 140, 'Husam', 131, 'right'],
    [215, 152, 'Child', 138, 'up'],
  ];
  for (let i = 0; i < stools.length; i++) {
    const [x, y, label, row, dir] = stools[i];
    if (out && i !== 3 && (!s.after || i === 4)) continue;
    person(x, y, label, row, dir);
  }
  for (let j = 0; j < 8 - (s.fuel ?? 4); j++) {
    const x = 44 + j * 2,
      y = 168 - Math.floor(j / 2) * 5;
    for (let k = 0; k < 4; k++)
      line(x - 20, y + k, x + 17, y - 4 + k, k === 0 ? cream : k === 1 ? ochre : edge);
  }
  place('Questions yet to ask', 'wood', 19, 146, 62, 28);
  put('Book', 255, 135);
  put('Ink pot', 274, 135);
  for (const [i, f] of (s.items ?? ['Letter', 'Scroll', 'Book']).entries())
    put(f, 142 + i * 19, 154, i % 2 ? rust : jade);
  hero(s.x ?? 160, 182);
  if (s.rain) {
    r(0, 0, 320, 192, shade);
    for (let j = 0; j < 105; j++) {
      const u = 4 + ((j * 127) % 310),
        v = (j * 137 + t.frame * 4) % 182;
      line(u, v, u - 3, v + 6, j % 4 ? air : water);
    }
    place('Rain in the circle', 'weather', 0, 0, 320, 192);
  }
}
function hill(t, x, y, c) {
  const { r, line } = t;
  for (let j = -15; j <= 15; j++)
    r(x + j, y - 13 + Math.floor(Math.abs(j) * 0.86), 1, 14 - Math.floor(Math.abs(j) * 0.86), c);
  line(x - 16, y, x + 16, y, edge);
  line(x - 4, y - 10, x, y - 14, cream);
}
function map(t, x, y, right, count, bright, peg) {
  const { box, r, oval, line, place } = t;
  box(x - 56, y - 49, 113, 97, edge);
  r(x - 54, y - 47, 109, 93, bright ? cream : limestone);
  for (let j = 0; j < 6; j++)
    for (let k = 0; k < 6; k++) r(x - 45 + j * 18, y - 39 + k * 15, 2, 1, shade);
  for (const i of [-1, 1]) {
    r(x - 54, y + 43 * i, 109, 1, ochre);
    r(x + 50 * i, y - 45, 1, 90, ochre);
  }
  line(x - 3, y + 6, x + 4, y + 6, oak);
  line(x, y, x, y + 9, oak);
  if (count >= 1) hill(t, x, y - 18, rust);
  if (count >= 2) {
    const v = x + (right ? 30 : -30);
    for (let k = 0; k < 4; k++) {
      line(v - 6 + k, y - 15, v + 4 + k, y - 3, jade);
      line(v + 4 + k, y - 3, v - 4 + k, y + 9, jade);
      line(v - 4 + k, y + 9, v + k, y + 17, sea);
    }
  }
  if (count >= 3) {
    oval(x, y + 27, 8, 5, edge);
    oval(x, y + 26, 7, 4, sea);
    r(x - 3, y + 25, 6, 2, air);
  }
  if (peg) {
    line(x + 42, y - 45, x + 47, y - 33, oak);
    oval(x + 41, y - 44, 4, 3, rust);
  }
  place('Road chart', 'paper', x - 56, y - 49, 113, 97);
}
function chart(t, s) {
  const { person, hero, put, box, r, place } = t;
  dunes(t, true);
  box(12, 36, 296, 122, edge);
  r(15, 39, 290, 116, oak);
  for (let i = 0; i < 9; i++) r(15, 39 + i * 13, 290, 1, shade);
  map(t, 79, 98, true, 3, false, false);
  map(t, 241, 98, s.east, s.n ?? 3, true, s.peg ?? true);
  lamp(t, 160, 60, 30);
  person(72, 182, 'Siham', 112, 'right');
  person(245, 182, 'Lamis', 127, 'left');
  hero(s.x ?? 160, 181);
  put('Ink pot', 158, 135);
  put('Thread', 160, 122, plum);
  if (s.compare) {
    map(t, 160, 98, s.east, 3, true, s.peg);
    r(191, 85, 3, 30, shade);
    r(196, 86, 3, 30, shade);
    place('Old valley against the lamp', 'overlay', 183, 81, 20, 38);
  }
}
function bundle(t, x, y, c) {
  const { box, r, oval, line, place } = t;
  oval(x, y, 23, 5, shade);
  box(x - 17, y - 18, 35, 19, c);
  for (let i = -1; i < 2; i++) {
    r(x + 10 * i - 2, y - 18, 4, 19, oak);
    r(x + 10 * i - 1, y - 17, 1, 17, gold);
  }
  line(x - 14, y - 19, x + 14, y - 19, cream);
  place('Rolled tent', 'packing', x - 17, y - 19, 35, 20);
}
function travel(t, s) {
  const { r, oval, line, person, hero, box, put, place } = t;
  dunes(t);
  if (!s.empty) {
    awning(t, 69, 92, 48, 55, rust);
    awning(t, 251, 92, 48, 55, plum);
  } else for (const x of [69, 251]) flames(t, x, 80, 0, true);
  for (let j = 0; j < 16; j++) {
    const u = 162 + (j % 2 ? 1 : -1) * (4 + (j % 3) * 2),
      v = 98 + j * 4;
    oval(u, v, 4, 2, stone);
    r(u - 2, v - 1, 3, 1, linen);
  }
  const dx = s.east ? 1 : -1;
  for (let j = 0; j < 8; j++) {
    const u = 162 + j * dx * 6,
      v = 94;
    oval(u, v, 3, 2, dark);
    oval(u, v - 1, 2, 1, limestone);
    if (j < 4)
      for (const d of [-1, 1]) {
        const h = 162 + dx * (40 - (j + 1) * 5);
        oval(h, v + (j + 1) * 4 * d, 4, 3, edge);
        oval(h, v - 1 + (j + 1) * 4 * d, 3, 2, stone);
      }
  }
  place('Arrow of stones', 'path', 111, 74, 102, 90);
  if (!s.empty) {
    for (let j = 0; j < (s.packed ?? 3); j++) bundle(t, 38 + j * 38, 127, j % 2 ? jade : rust);
    person(71, 103, 'Murad', 115, 'right');
    person(250, 108, 'Hafsa', 121, 'left');
    person(199, 164, 'Nuha', 127, 'left');
  }
  box(230, 127, 70, 47, stone);
  r(233, 130, 64, 41, limestone);
  oval(245, 144, 8, 8, cream);
  oval(248, 142, 6, 6, limestone);
  line(276, 162, 287, 138, oak);
  for (let k = 0; k < 3; k++)
    for (const d of [-1, 1])
      line(280 + k * 3, 154 - k * 6, 280 + k * 3 + d * 6, 150 - k * 6, ochre);
  if (s.gift !== undefined) put(['Thread', 'Water jug', 'Letter'][s.gift], 258, 163, jade);
  place('Moon and wheat stone', 'keepsake', 230, 127, 70, 47);
  if (s.late) person(82, 168, 'Qudama', 139, 'right');
  hero(s.x ?? 151, 178);
}
function floorplan(t, s) {
  const { r, box, line, person, hero, put, place, oval } = t;
  dunes(t, true);
  awning(t, 160, 146, 136, 139, rust, true);
  mat(t, 32, 71, 256, 107, jade, linen, 1);
  box(65, 48, 190, 116, edge);
  r(67, 50, 186, 112, ochre);
  r(69, 52, 182, 108, linen);
  const n = s.parts ?? 6;
  if (n >= 1) {
    box(130, 119, 19, 26, oak);
    r(132, 121, 15, 22, sand);
    r(134, 123, 11, 8, ochre);
    r(144, 131, 2, 2, cream);
  }
  if (n >= 2) {
    for (const [x, y, w, h] of [
      [99, 99, 121, 3],
      [99, 100, 3, 45],
      [217, 100, 3, 45],
      [99, 144, 121, 2],
    ])
      r(x, y, w, h, edge);
    box(176, 127, 22, 18, rust);
    r(179, 131, 16, 12, dark);
    oval(187, 139, 4, 4, gold);
  }
  if (n >= 3) {
    line(100, 98, 160, 63, edge);
    line(100, 99, 160, 64, edge);
    line(160, 63, 219, 98, edge);
    line(160, 64, 219, 99, edge);
    box(150, 78, 20, 16, jade);
    r(151, 85, 18, 1, glint);
    r(159, 79, 2, 14, glint);
  }
  if (n >= 4) {
    const x = s.stove ? 187 : 134,
      y = s.stove ? 124 : 97;
    r(x - 12, y - 7, 24, 8, plum);
    r(x - 11, y - 9, 7, 4, cream);
    r(x - 1, y - 8, 2, 7, gold);
  }
  if (n >= 5)
    for (let j = 0; j < 5; j++) {
      const x = 102 + j * 5,
        y = 104 + j * 7;
      r(x, y, 5, 3, oak);
      r(x, y + 2, 2, 6, edge);
    }
  if (n >= 6) {
    for (let k = 0; k < 2; k++) {
      r(155 + 7 * k, 129, 3, 11, edge);
      r(154 + 7 * k, 126, 5, 3, ochre);
    }
  }
  if (s.room) {
    r(220, 101, 19, 44, shade);
    box(222, 117, 13, 10, sea);
    r(236, 100, 2, 45, ink);
    r(219, 99, 19, 2, ink);
  }
  person(48, 144, 'Sufyan', 121, 'right');
  person(273, 114, 'Hafsa', 112, 'left');
  lamp(t, 44, 52, 34);
  lamp(t, 274, 52, 34);
  put('Scroll', 274, 154);
  hero(s.x ?? 160, 181);
  place('Plan of the house in sand', 'drawing', 65, 48, 190, 116);
}
const scenes = [postLane, marks, weaving, circle, chart, travel, floorplan];
export function paint(g, people, s = {}, frame = 0) {
  const t = start(g, people, frame, s);
  scenes[s.i ?? 0](t, s);
  return t.things;
}
