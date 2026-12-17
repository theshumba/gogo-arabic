// The route survives in physical bearings. Sand slips across the
// map table, steps, bridge and paving as the reading advances.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, rolls, fronds } from '../../art/craft/details.js';
import { post, ochre } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
import { folio, table, lantern } from './folio.js';
import { dunes, camp, rock, cliff, palm, caseBox, ripples, track, rush, flier } from './wadi.js';
const { ink, shade, walnut, timber, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, pine, olive, indigo, azure } = threads;
function drift(b, t, x, y, w, h) {
  const { r, d, rand } = b;
  for (let k = 0; k < w; k++) {
    const n = k / w;
    const e = Math.round(Math.pow(1 - n, 1.5) * h + 2 * Math.sin(10 * n));
    const a = y - e;
    if (e < 1) continue;
    r(x + k, a, 1, e, t.wall[3]);
    r(x + k, a, 1, Math.ceil(e * 0.25), t.wall[2]);
    d(x + k, a, t.wall[4]);
    if (k % 3) d(x + k, a + rand(e), t.wall[1], 0.44);
  }
}
function tray(b, t, j, day) {
  const { r, oval, l, d, gem } = b;
  dunes(b, t, day, 2);
  for (let x of [22, 254]) camp(b, x + 25, 72, x < 170 ? pine : brick);
  oval(181, 88, 89, 6, shade, 0.5);
  r(99, 32, 154, 52, ink);
  r(101, 33, 150, 49, timber);
  r(103, 35, 146, 40, gilt);
  r(104, 36, 144, 38, oak);
  braid(b, 100, 77, 151, lagoon, ochre);
  const marks = [
    [118, 46],
    [148, 54],
    [166, 43],
    [183, 68],
    [201, 47],
    [230, 54],
  ];
  for (let [i, [x, y]] of marks.entries()) {
    if (i) {
      l(...marks[i - 1], x, y, walnut);
    }
    gem(x, y, 4, ink);
    gem(x, y, 3, i % 2 ? lagoon[3] : brick[2]);
    d(x - 1, y - 1, ivory);
  }
  drift(b, t, 104, 74, 30 + j * 34, 35);
  for (let x of [105, 246]) r(x, 84, 8, 7, walnut);
  for (let x of [81, 271]) {
    post(b, x, 21, 75, indigo);
    sitting.light(b, x, 17, ochre);
  }
  for (let x of [14, 281]) {
    table(b, x, 101, 59, 18, brick);
    rolls(b, x + 9, 105, lagoon);
    rolls(b, x + 22, 105, brick);
    rolls(b, x + 37, 105, indigo);
  }
}
function steps(b, t, j, day) {
  const { r, l, d } = b;
  dunes(b, t, day, 0, 260, 286);
  cliff(b, t, 0, 87, 99, 68, -9);
  for (let k = 0; k < 8; k++) {
    const x = 73 + 19 * k,
      y = 26 + 8 * k;
    r(x, y, 28, 91 - y, ink);
    r(x + 1, y, 26, 90 - y, t.brick[2]);
    r(x + 1, y, 26, 3, t.wall[4]);
    r(x + 1, y + 4, 23, 2, t.brick[1]);
    d(x + 3, y + 2, ivory);
    if (k % 2 === 1) post(b, x + 9, y - 16, 19, ochre);
    for (let i = y + 12; i < 90; i += 10) {
      r(x + 1, i, 26, 1, t.brick[1]);
      d(x + 7, i + 1, t.wall[4]);
    }
  }
  l(101, 18, 215, 66, ink);
  l(101, 19, 215, 67, gilt);
  drift(b, t, 2, 94, 103 + j * 44, 51);
  rock(b, t, 56, 110, 11, 8);
  track(b, 206, 91, 311, 82, -6);
  camp(b, 311, 78, indigo);
  caseBox(b, 282, 119, lagoon, 51);
  sitting.roll(b, 286, 100, brick, 43);
}
function rope(b, t, j, day) {
  const { r, d } = b;
  dunes(b, t, day, 1);
  ripples(b, t, 65, 30, j);
  cliff(b, t, -3, 95, 75, 46, -4);
  cliff(b, t, 281, 96, 77, 41, -7);
  const arch = (i) => Math.round(12 * (1 - ((i - 103) / 103) ** 2));
  for (let x of [73, 279]) post(b, x, 13, 83, lagoon);
  for (let i = 0; i < 207; i++) {
    const x = i + 73,
      y = 55 + arch(i);
    r(x, y, 1, 8, ink);
    if (i % 11 < 10) r(x, y, 1, 5, i % 11 === 0 ? gilt : oak);
    r(x, y - 30, 1, 3, ink);
    d(x, y - 30, straw);
    if (i % 11 === 1) r(x, y - 29, 1, 35, walnut);
  }
  for (let i = 0; i < 4; i++) {
    const a = i * 44 + 39,
      x = 73 + a,
      y = 55 + arch(a);
    r(x - 4, y - 30, 8, 8, i <= j ? brick[2] : indigo[2]);
    r(x - 3, y - 30, 6, 1, gilt);
    d(x, y - 26, ivory);
  }
  for (let x of [20, 305]) {
    rock(b, t, x, 100, 13, 11);
    rock(b, t, x + 9, 109, 9, 7);
    rush(b, t, x + 8, 108);
  }
}
function tables(b, t, j, day) {
  dunes(b, t, day, 0, 10, 319);
  cliff(b, { ...t, brick: [...t.dunes, ...t.dunes] }, -3, 72, 358, 35, 6);
  for (let i = 0; i < 6; i++) {
    const x = -5 + i * 60,
      h = [43, 76, 58, 45, 81, 61][i];
    cliff(b, t, x + 2, 88, 48, h, 5 - i);
    rock(b, t, x + 20, 94, 17, 8);
    if (i === j + 1) {
      post(b, x + 23, 87 - h, 18, lagoon);
      b.r(x + 25, 89 - h, 12, 6, lagoon[3]);
    }
  }
  for (let i = 0; i < 3; i++) fronds(b, 73 + i * 14, 101 - i * 4, t.palm);
  drift(b, t, 0, 128, 76 + j * 7, 27);
  caseBox(b, 274, 115, brick, 49);
  rolls(b, 292, 97, lagoon);
}
function pavement(b, t, j, day) {
  const { r, gem } = b;
  dunes(b, t, day, 4);
  for (const x of [49, 303]) palm(b, t, x, 97, 62, x < 170 ? 1 : -1);
  for (let i = 0; i < 13; i++) {
    for (let k = 0; k < 4; k++) {
      const x = 86 + i * 14 - k * 3,
        y = 54 + k * 10;
      r(x, y, 14, 10, ink);
      r(x + 1, y + 1, 13, 9, k % 2 ? pine[2] : azure[1]);
      gem(x + 7, y + 5, 4, (i + k) % 2 ? lagoon[3] : ochre[2]);
      gem(x + 7, y + 5, 2, ink);
      gem(x + 7, y + 5, 1, ivory);
    }
  }
  drift(b, t, 77, 94, 41 + j * 37, 28);
  const a = 175;
  for (let k = 3; k >= 0; k--) {
    const w = 19 + k * 5,
      y = 22 + k * 11;
    r(a - w, y, w * 2, 11, ink);
    r(a - w + 1, y + 1, w * 2 - 2, 9, t.wall[2]);
    r(a - w + 1, y + 1, w * 2 - 2, 2, gilt);
    for (let i = a - w + 7; i < a + w - 6; i += 9) r(i, y + 1, 1, 10, t.brick[1]);
  }
  b.oval(a, 22, 19, 5, ink);
  b.oval(a, 22, 17, 4, gilt);
  b.oval(a, 22, 14, 3, t.pool[1]);
  rush(b, t, 18, 106, 6);
  rush(b, t, 281, 109, 6);
}
function watch(b, t, j, day) {
  const { l, d, oval, r } = b;
  dunes(b, t, day, 5);
  flier(b, -20, 16, 112, 72, brick, ochre);
  flier(b, 260, 16, 112, 72, indigo, ochre);
  for (let [x, v] of [
    [29, brick],
    [310, indigo],
  ]) {
    lantern(b, x, 62, v, 40);
    table(b, x - 21, 73, 48, 19, v);
    rolls(b, x - 14, 77, v);
    rolls(b, x + 6, 77, v);
  }
  for (let x of [112, 240]) post(b, x, 47, 42, indigo);
  for (let a = 0; a <= 160; a++) {
    const rad = ((a - 80) * Math.PI) / 160;
    const dx = Math.round(64 * Math.sin(rad)),
      y = 47 - Math.round(36 * Math.cos(rad));
    r(176 + dx, y, 2, 6, ink);
    r(176 + dx, y + 1, 2, 3, oak);
    if (a % 10 === 0) l(176 + dx, y + 2, 176 + Math.round(dx * 0.91), y + 8, gilt);
  }
  for (let x of [112, 240]) {
    b.gem(x, 47, 5, indigo[0]);
    b.gem(x, 47, 3, lagoon[3]);
    d(x, 47, ivory);
  }
  oval(176, 85, 45, 9, ink);
  oval(176, 84, 42, 8, oak);
  oval(176, 84, 36, 6, walnut);
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10;
    r(175 + Math.round(31 * Math.sin(a)), 84 + Math.round(5 * Math.cos(a)), 3, 1, gilt);
  }
  const arm = 131 + j * 30;
  const target = 24 + Math.round(Math.abs(arm - 176) / 7);
  l(176, 84, arm, target, ink);
  l(177, 84, arm + 1, target, ivory);
  b.gem(arm, target, 4, brick[1]);
  b.gem(arm, target, 3, brick[3]);
  d(arm, target, ivory);
  for (let x of [17, 288]) {
    caseBox(b, x, 121, lagoon, 50);
    sitting.roll(b, x + 5, 104, plum, 40);
  }
}
export const { composition, scene } = folio(
  'drifts',
  ['Mahdi', 163],
  [
    ['The sand table', tray, 'sand', [99, 30, 154, 54]],
    ['Steps beneath the dune', steps, 'sand', [40, 18, 203, 74]],
    ['The rope bridge', rope, 'sand', [68, 11, 215, 77]],
    ['The valley of six pillars', tables, 'sand', [0, 3, 349, 90]],
    ['The tiled spring', pavement, 'sand', [79, 15, 189, 80]],
    ['A bearing for tomorrow', watch, 'sand', [105, 10, 144, 83]],
  ],
  { hills: true, mats: [lagoon, brick, indigo, olive, plum, azure], trim: ochre, sealed: true }
);
