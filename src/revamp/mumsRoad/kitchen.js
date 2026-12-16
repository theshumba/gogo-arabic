// 20 by 14 native squares. The cutaway centre is where the family eats.
// Every small object is attached to a shelf, rail or work surface.
import { inks, swatch, tools, ornament } from '../life/pixels.js';
import { draw } from '../character/tailor.js';
import { frameRect } from '../shell/looks.js';
const {
  ink,
  night,
  edge,
  oak,
  ochre,
  sand,
  cream,
  linen,
  gold,
  rust,
  red,
  plum,
  shade,
  deepShade,
  ray,
  sea,
  water,
  jade,
  pine,
  leaf,
  green,
  glint,
  grey,
  stone,
  limestone,
  dark,
} = inks;
const indigo = swatch(13),
  blue = swatch(12);
export const seats = [
  { id: 'choose', x: 43, y: 115, dir: 'up', hit: [6, 36, 73, 84], title: 'Bread oven' },
  { id: 'story', x: 192, y: 110, dir: 'left', hit: [84, 45, 125, 100], title: 'Sit with Mum' },
  { id: 'books', x: 233, y: 109, dir: 'up', hit: [212, 32, 99, 78], title: 'Story shelf' },
  { id: 'ink', x: 248, y: 147, dir: 'down', hit: [201, 151, 112, 70], title: 'Write or draw' },
];
function room(t) {
  const { r, dot, box, line, gem, tile, place } = t;
  r(0, 0, 320, 224, night);
  r(4, 10, 312, 180, edge);
  for (let j = 0; j < 16; j++) {
    const y = 55 + j * 8;
    for (let i = -1; i < 11; i++) {
      const start = 8 + i * 32 - (j % 2) * 16;
      const x = Math.max(8, start),
        w = Math.min(312, start + 32) - x;
      if (w <= 0) continue;
      const n = (11 * i + 13 * j + 19) % 8;
      r(x, y, w - 1, 7, n === 0 ? oak : n === 3 ? ochre : swatch(17));
      r(x, y, w - 1, 1, n === 0 ? ochre : sand);
      r(x + 2, y + 2 + (n % 2), 3 + n, 1, shade);
      if (w > 21) r(x + 19, y + 5, 8 - (n % 4), 1, n % 2 ? shade : ray);
      dot(x + w - 3, y + 4, dark);
    }
  }
  r(8, 0, 304, 58, sand);
  tile(8, 6, 304, 30, 0, sand, ray);
  tile(8, 7, 304, 8, 7, red, ochre);
  r(8, 0, 304, 7, dark);
  r(8, 3, 304, 2, ochre);
  r(8, 36, 304, 22, edge);
  for (let x = 9; x < 310; x += 8) {
    r(x, 38, 7, 17, oak);
    r(x, 38, 1, 17, ochre);
    r(x + 5, 40, 1, 7, shade);
  }
  box(7, 34, 306, 5, oak);
  r(8, 54, 304, 1, sand);
  r(8, 58, 304, 4, shade);
  for (const x of [3, 309]) {
    box(x, 1, 8, 187, dark);
    r(x + 2, 3, 2, 180, ochre);
    for (const y of [11, 45, 114, 173]) box(x - 2, y, 12, 6, oak);
  }
  place('Cedar boards', 'floor', 8, 58, 304, 126);
  place('Carved band and panelling', 'wall', 4, 0, 312, 58);
  // Low front sill and a carpeted threshold, clear of any pots.
  for (const x of [6, 191]) {
    box(x, 182, 123, 11, edge);
    r(x + 1, 183, 121, 2, ochre);
    tile(x + 1, 186, 121, 8, 1, dark, rust);
  }
  for (let i = 0; i < 5; i++) {
    const y = 183 + i * 8;
    box(125 - i * 2, y, 70 + i * 4, 9, dark);
    r(126 - i * 2, y + 1, 68 + i * 4, 4, oak);
    r(127 - i * 2, y + 1, 66 + i * 4, 1, sand);
    for (const u of [137 - i, 181 + i]) {
      r(u, y, 3, 8, gold);
      r(u + 1, y + 3, 1, 3, edge);
    }
    r(140 - i, y, 41 + i * 2, 8, red);
    r(140 - i, y + 1, 41 + i * 2, 3, rust);
  }
  place('Entrance steps', 'stairs', 117, 182, 86, 42);
  const x = 83,
    y = 76,
    w = 135,
    h = 77;
  r(x - 3, y + 1, w + 9, h + 2, shade);
  for (let n = 0; n < h; n += 3)
    for (const u of [x - 4, x + w]) r(u, y + n, 4, 1, n % 2 ? cream : sand);
  box(x, y, w, h, red);
  tile(x + 2, y + 2, w - 4, h - 4, 2, plum, sand);
  r(x + 8, y + 8, w - 16, h - 16, rust);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 8; i++) {
      const u = x + 17 + 14 * i,
        v = y + 17 + 20 * j;
      for (let k = -6; k <= 6; k++) r(u - 6 + Math.abs(k), v + k, 13 - Math.abs(k) * 2, 1, red);
      gem(u, v, ochre);
      dot(u, v, gold);
    }
  r(x + 13, y + 15, w - 26, h - 30, deepShade);
  place('Handwoven table rug', 'cloth', x - 4, y, w + 8, h);
  // Narrow stair to Amal's room, with the two rails bracketing the hole.
  box(19, 135, 46, 42, night);
  for (let i = 0; i < 7; i++) {
    r(23, 137 + i * 5, 38, 3, i < 3 ? edge : oak);
    r(23, 137 + i * 5, 38, 1, i < 3 ? oak : sand);
  }
  for (const u of [17, 58]) {
    for (const v of [123, 140, 158]) box(u, v, 7, 18, edge);
    r(u + 1, 126, 5, 39, oak);
    r(u + 2, 126, 2, 39, sand);
    for (const v of [122, 162]) box(u - 1, v, 9, 6, ochre);
  }
  place('Stair rail', 'stairs', 16, 122, 52, 55);
  line(17, 122, 64, 122, ink);
  r(17, 120, 48, 2, ochre);
  r(18, 120, 46, 1, cream);
}
function view(t, frame) {
  const { r, oval, line, dot, box, place } = t;
  const cx = 149;
  for (let i = 0; i < 3; i++) {
    oval(cx, 29, 35 - i * 2, 25 - i * 2, [ink, oak, indigo][i]);
    r(cx - 35 + i * 2, 29, 71 - i * 4, 29, [ink, oak, indigo][i]);
  }
  r(118, 28, 63, 24, blue);
  r(118, 35, 63, 12, sea);
  r(118, 39, 63, 7, water);
  oval(140, 19, 7, 7, glint);
  oval(143, 17, 6, 6, indigo);
  for (const [x, y] of [
    [150, 16],
    [128, 23],
    [166, 19],
    [159, 12],
    [177, 27],
    [134, 30],
    [147, 22],
  ])
    dot(x, y, frame % 9 === x % 9 ? gold : glint);
  for (let i = 0; i < 7; i++) {
    const u = 118 + i * 9,
      y = 32 + ((i * 7) % 9);
    box(u, y, 9, 15, indigo);
    r(u, y, 8, 1, night);
    r(u + 3, y + 3, 2, 3, gold);
  }
  for (const x of [151, 171]) {
    line(x, 50, x - 2, 29, dark);
    for (const off of [-7, -4, 4, 7]) {
      line(x - 2, 29, x - 2 + off, 25, pine);
      line(x - 2 + off, 25, x + off, 29, pine);
      line(x - 2, 29, x - 2 + off, 24, leaf);
    }
  }
  for (const x of [123, 146, 173]) r(x, 17 + (x === 146 ? -7 : 4), 3, 37, edge);
  r(119, 31, 62, 2, edge);
  for (const s of [-1, 1]) {
    for (let y = 13; y < 54; y++) {
      const w = 17 - Math.floor(Math.sin(((y - 13) / 41) * 2.2) * 12);
      const x = cx + (s < 0 ? -39 : 39 - w);
      r(x, y, w, 1, ink);
      r(x + 1, y, w - 2, 1, jade);
      r(x + 3, y, 1, 1, sea);
      if (w > 9) r(x + 7, y, 1, 1, pine);
    }
    box(cx + (s < 0 ? -40 : 32), 36, 9, 4, gold);
  }
  box(106, 51, 86, 7, edge);
  r(107, 53, 84, 2, ochre);
  for (let i = 0; i < 22; i++) r(116 + i, 58 + i, 61, 1, ray);
  place('Moon over the village, curtains and sill', 'window', 106, 4, 86, 55);
}
function oven(t, f) {
  const { box, r, line, oval, dot, aureole, place } = t;
  r(10, 58, 71, 18, shade);
  box(30, 3, 27, 28, limestone);
  r(49, 4, 7, 21, stone);
  for (let i = 0; i < 3; i++) {
    oval(43, 44, 29 - i, 24 - i, [ink, stone, limestone][i]);
    r(14 + i, 44, 59 - i * 2, 20 - i, [ink, stone, limestone][i]);
  }
  for (const [x, y] of [
    [25, 31],
    [35, 24],
    [55, 29],
    [23, 49],
    [63, 45],
  ]) {
    r(x, y, 5, 2, stone);
    r(x - 2, y + 2, 3, 1, sand);
  }
  box(12, 38, 63, 5, oak);
  box(13, 59, 59, 10, stone);
  for (let i = 0; i < 4; i++) {
    oval(43, 49, 16 - i, 13 - i, [ink, oak, edge, night][i]);
    r(27 + i, 48, 33 - i * 2, 13, [ink, oak, edge, night][i]);
  }
  for (let i = 0; i < 6; i++) {
    const x = 33 + i * 4,
      h = 6 + ((3 * i + f) % 5);
    for (let k = 0; k < h; k++)
      r(
        x + Math.round(Math.sin(k + i + f / 3) * 1.4),
        60 - k,
        Math.max(1, 4 - Math.floor(k / 2)),
        1,
        k < 3 ? gold : rust
      );
    r(x + 1, 57, 1, 3, cream);
  }
  box(25, 61, 36, 5, edge);
  r(25, 62, 35, 1, rust);
  aureole(43, 53, 21 + (f % 3));
  place('Bread oven and embers', 'oven', 12, 3, 63, 66);
  // A bread paddle and cloth suspended together on the work rail.
  box(77, 15, 20, 4, oak);
  for (const x of [81, 93]) r(x, 18, 1, 8, dark);
  r(81, 24, 2, 11, oak);
  oval(82, 35, 4, 6, ink);
  oval(82, 35, 3, 5, sand);
  box(89, 22, 8, 18, cream);
  r(91, 36, 5, 2, red);
  place('Paddle and flour cloth', 'rail', 77, 15, 25, 32);
  box(18, 71, 50, 27, edge);
  r(21, 83, 44, 13, dark);
  for (let i = 0; i < 8; i++) {
    const x = 24 + 10 * (i % 4),
      y = 86 + 6 * Math.floor(i / 4);
    line(x, y, x + 7, y + 2, oak);
    r(x, y, 3, 3, sand);
    dot(x, y + 1, edge);
  }
  box(16, 68, 54, 15, oak);
  r(18, 70, 50, 10, ochre);
  for (const x of [27, 42, 57]) {
    r(x - 6, 74, 13, 6, cream);
    oval(x, 75, 5, 3, ink);
    oval(x, 75, 4, 2, ochre);
    r(x - 3, 74, 6, 1, sand);
    for (let u = -2; u < 3; u += 2) line(x + u, 75, x + u + 1, 74, cream);
    place('Small loaf', 'prop', x - 5, 72, 11, 7);
  }
  place('Baking counter with firewood below', 'cabinet', 16, 68, 54, 30);
}
function shelf(t, s) {
  const { box, r, dot, gem, place } = t;
  box(214, 23, 88, 43, dark);
  box(211, 17, 94, 8, oak);
  for (const [name, x, c] of [
    ['Water jug', 221],
    ['Leaf pot', 234],
    ['Cloth roll', 264, plum],
    ['Thread', 276, jade],
    ['Teapot', 294, red],
  ])
    t.put(name, x, 20, c);
  r(214, 21, 88, 2, ochre);
  for (let i = 0; i < 8; i++) {
    const x = 217 + i * 10;
    const color = [rust, blue, jade, leaf, plum, grey, sea, ochre][i];
    r(x, 27, 9, 31, ink);
    for (let j = 0; j < 6; j++) {
      const y = 55 - j * 5;
      const read = s.stitches?.[i]?.[j] || 0;
      if (!read) {
        r(x + 1, y, 7, 3, edge);
        r(x + 2, y + 1, 5, 1, oak);
        continue;
      }
      r(x + 1, y, 7, 4, color);
      r(x + 1, y, 7, 1, read > 1 ? cream : sand);
      dot(x + 4, y + 2, read > 1 ? gold : linen);
    }
    r(x, 61, 9, 1, ochre);
    if (i === s.world) gem(x + 4, 61, gold);
  }
  place('Eight cases of six folded memories', 'shelf', 211, 17, 94, 49);
  // A shelf has a ledge wide enough for a book to lie open.
  r(212, 68, 92, 15, shade);
  box(215, 66, 86, 15, edge);
  for (let i = 0; i < 4; i++) {
    box(218 + i * 20, 70, 19, 8, oak);
    r(226 + i * 20, 74, 3, 1, gold);
  }
  box(211, 62, 94, 10, sand);
  for (const [name, x, c] of [
    ['Letter', 220],
    ['Scroll', 240],
    ['Book', 261],
    ['Scroll', 279],
    ['Ink pot', 297],
  ])
    t.put(name, x, 69, c);
  place('Reading ledge', 'desk', 211, 62, 94, 19);
}
function pots(t) {
  const { r, box, oval, line, gem, dot, place } = t;
  for (const [x, y] of [
    [86, 79],
    [291, 123],
  ]) {
    oval(x + 1, y, 11, 3, shade);
    box(x - 7, y - 12, 15, 13, edge);
    box(x - 8, y - 12, 17, 4, rust);
    r(x - 6, y - 5, 13, 1, sand);
    for (let i = -2; i <= 2; i++) {
      const v = y - 33 + 3 * Math.abs(i),
        u = x + 4 * i;
      line(x, y - 13, u, v, pine);
      oval(u, v + 4, 5, 5, pine);
      oval(u - 1, v + 2, 4, 4, leaf);
      oval(u - 2, v, 2, 2, green);
      if (i % 2) {
        gem(u, v + 3, gold);
        dot(u - 1, v + 3, cream);
      }
    }
    place('Potted lemon tree', 'plant', x - 13, y - 36, 26, 38);
  }
}
function writingTable(t) {
  const { r, box, place } = t;
  r(222, 174, 75, 13, shade);
  box(217, 171, 77, 15, edge);
  for (const x of [218, 283]) box(x, 172, 10, 17, oak);
  box(214, 159, 84, 18, sand);
  r(215, 173, 82, 3, oak);
  box(237, 161, 29, 12, cream);
  r(239, 162, 25, 9, glint);
  for (const y of [164, 166, 168]) {
    r(241, y, 6, 1, stone);
    r(256, y, 5, 1, stone);
  }
  t.put('Ink pot', 230, 168);
  t.put('Thread', 288, 171, jade);
  t.put('Letter', 277, 167);
  place('Desk for stories and sketches', 'desk', 214, 159, 84, 30);
}
function pendant(t, x, y, f) {
  const { r, box, gem, aureole, place } = t;
  r(x, 0, 1, y + 3, ink);
  for (let i = 4; i < y; i += 4) r(x - 1, i, 3, 1, sand);
  box(x - 5, y, 11, 12, edge);
  r(x - 3, y + 2, 7, 8, gold);
  r(x - 1, y + 2, 3, 7, glint);
  box(x - 7, y - 2, 15, 4, oak);
  box(x - 6, y + 10, 13, 4, oak);
  gem(x, y + 14, gold);
  aureole(x, y + 6, 16 + ((x + f) % 3), gold);
  place('Lamp chain and lantern', 'light', x - 7, 0, 15, y + 16);
}
function cushion(t, x, y) {
  const { r, box, place } = t;
  box(x - 10, y - 7, 20, 12, edge);
  box(x - 9, y - 9, 18, 10, jade);
  r(x - 7, y - 7, 14, 1, water);
  place('Low cushion', 'seat', x - 10, y - 9, 20, 14);
}
function spread(t, s, f) {
  const { r, box, line, oval, dot, tile, place, aureole } = t;
  const x = 125,
    y = 99;
  r(x - 1, y + 8, 54, 22, shade);
  box(x + 2, y + 9, 48, 12, edge);
  for (const u of [x + 1, x + 45]) box(u, y + 13, 6, 13, oak);
  box(x - 1, y - 2, 54, 19, oak);
  r(x + 1, y, 50, 13, sand);
  tile(x + 3, y + 11, 46, 6, 3, rust, gold);
  r(x + 3, y, 46, 11, cream);
  // One lamp, the evening's object and two cups form the rhythm of the table.
  t.put('Teacup', 131, 107);
  t.put('Teacup', 169, 107);
  const collection = [
    'Loaf',
    'Book',
    'Cloth roll',
    'Date plate',
    'Thread',
    'Teapot',
    'Shell',
    'Letter',
  ];
  t.put(s.item ?? collection[s.world], 144, 106, plum);
  t.put('Lantern', 157, 106, ochre);
  aureole(157, 100, 13 + (f % 2));
  place('Tea table and red cloth', 'table', x - 1, y - 2, 54, 28);
  // The pattern grows as the speaker puts marks along the hem.
  for (let j = 0; j < Math.min(12, s.count ?? 0); j++) r(128 + j * 4, 114, 2, 2, glint);
  // The journey basket has a woven rim with a double-caught cord.
  oval(182, 141, 11, 3, shade);
  for (let h = -9; h <= 9; h++) {
    const v = 130 - Math.round(Math.sqrt(81 - h * h));
    dot(182 + h, v, ink);
    dot(182 + h, v + 1, ochre);
  }
  box(174, 130, 17, 11, oak);
  tile(175, 132, 15, 8, 4, ochre, sand);
  box(172, 128, 21, 5, sand);
  line(177, 127, 187, 130, red);
  line(177, 130, 187, 127, red);
  place('Basket lined with red cord', 'basket', 172, 121, 21, 20);
}
function figure(g, t, people, actor, row, player = false) {
  const { x, y, dir, step = 0 } = actor;
  const left = Math.round(x) - 8,
    top = Math.round(y) - 22;
  if (actor.fit) draw(g, actor.fit, left, top, dir, step);
  else if (people) {
    const crop = frameRect(row, dir, step);
    g.drawImage(people, crop.x, crop.y, 16, 24, left, top, 16, 24);
  }
  t.place(player ? 'Reader' : 'Mum', 'person', left, top, 16, 24);
}
export function kitchen(g, people, s, f = 0) {
  const t = tools(g),
    things = [];
  t.place = (name, kind, x, y, w, h) =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16 });
  t.put = (name, x, y, color) => {
    ornament(t, name, x, y, color);
    t.place(name, 'prop', x - 4, y - 9, 9, 9);
  };
  room(t);
  view(t, f);
  oven(t, f);
  shelf(t, s);
  pots(t);
  for (const [x, y] of [
    [105, 15],
    [199, 15],
  ])
    pendant(t, x, y, f);
  cushion(t, 110, 113);
  cushion(t, 192, 113);
  figure(g, t, people, { x: 110, y: 110, dir: 'right' }, 1);
  spread(t, s, f);
  figure(g, t, people, s.actor ?? seats[1], s.look ?? 0, true);
  writingTable(t);
  return things;
}
