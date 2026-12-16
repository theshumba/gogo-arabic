import { tools, inks, ornament } from '../../life/pixels.js';
import { draw, outfit } from '../tailor.js';
import { silks, knots } from './patterns.js';
export const loomW = 216,
  loomH = 128;
const windows = [8, 167],
  stands = [0, 175],
  lamps = [69, 145];
const seats = [23, 177];
const counter = [
  ['Leaf pot', 9, inks.jade],
  ['Thread', 20, inks.plum],
  ['Cloth roll', 30, inks.red],
  ['Book', 184, inks.jade],
  ['Ink pot', 195, inks.plum],
  ['Blossom', 206, inks.red],
];
const bench = [
  ...['Thread', 'Thread', 'Thread', 'Cloth roll'].map((item, i) => [
    item,
    5 + 10 * i,
    [inks.jade, inks.plum, inks.red, inks.sea][i],
  ]),
  ...['Book', 'Scroll', 'Lantern'].map((item, i) => [
    item,
    182 + 12 * i,
    [inks.red, inks.jade, inks.gold][i],
  ]),
];
const peg = (i) => 42 + i * 10;
export const anchors = [
  ['Loom', 'oak frame', 39, 26, 138, 85],
  ['Pattern card', 'pattern', 82, 2, 52, 34],
  ...windows.map((x) => ['Sun on water', 'quay', x, 4, 41, 55]),
  ['Folded fabrics', 'shelves', 0, 45, 38, 30],
  ['Reader bench', 'shelves', 178, 45, 38, 30],
  ...stands.map((x, i) => [i ? 'Pattern archive' : 'Thread ends', 'table', x, 101, 41, 20]),
  ...seats.map((x, i) => [
    i ? 'Your clothes' : 'Visiting maker',
    i ? 'player' : 'resident',
    x,
    68,
    16,
    24,
  ]),
  ...lamps.map((x) => ['Pendant', 'light', x - 4, 12, 9, 10]),
  ...counter.map(([name, x]) => [name, 'shelf object', x - 4, 36, 9, 9]),
  ...bench.map(([name, x]) => [name, 'table object', x - 4, 98, 9, 9]),
  ...Array.from({ length: 5 }, (_, i) => ['Shuttle ' + (i + 1), 'row', 53, peg(i), 110, 10]),
];
function arch(t, x, phase) {
  const { r, line, box, gem, dot } = t,
    { ink, air, water, sea, cream, glint, shade, jade, linen, gold, green, leaf, ochre } = inks;
  for (let i = 0; i < 55; i++) {
    const dx = Math.max(0, 15 - i);
    r(x + dx, 4 + i, 41 - 2 * dx, 1, ink);
    if (i > 1) r(x + dx + 2, 4 + i, 37 - 2 * dx, 1, gold);
    if (i > 2) r(x + dx + 3, 4 + i, 35 - 2 * dx, 1, jade);
    if (i > 4) r(x + dx + 5, 4 + i, 31 - 2 * dx, 1, i > 31 ? sea : i > 23 ? cream : air);
  }
  r(x + 9, 20, 14, 2, glint);
  r(x + 13, 19, 5, 1, glint);
  for (let i = 0; i < 5; i++) {
    const sx = x + 5 + i * 6,
      sy = 26 + ((i * 7 + x) % 9);
    r(sx, sy, 6, 37 - sy, linen);
    r(sx, sy, 5, 36 - sy, cream);
    r(sx, sy, 6, 1, ochre);
    r(sx + 2, sy + 3, 2, 3, sea);
  }
  for (let i = 0; i < 7; i++) {
    r(x + 5 + ((i * 9 + phase) % 23), 37 + i * 2, 6, 1, water);
    dot(x + 8 + ((i * 9 + phase) % 23), 37 + i * 2, glint);
  }
  for (const sx of [x + 1, x + 36]) {
    box(sx, 20, 4, 35, jade);
    box(sx - 1, 18, 6, 5, gold);
    gem(sx + 1, 20, ink);
  }
  r(x + 19, 10, 2, 42, jade);
  r(x + 5, 27, 31, 2, jade);
  r(x + 5, 29, 31, 1, shade);
  for (let i = 0; i < 5; i++) line(x + 33, 23, x + 32 - i * 2, 24 + i * 3, i % 2 ? leaf : green);
}
function shelf(t, x, start, end, books) {
  const { box, r, shadow } = t,
    { oak, edge, cream, jade, rust, plum, sea, gold, shade } = inks;
  shadow(x, end, 36);
  box(x, start, 36, end - start, edge);
  for (let i = 0; i < 2; i++) {
    const y = start + 1 + i * 12;
    r(x + 2, y, 32, 10, shade);
    if (books) {
      for (let j = 0; j < 7; j++) {
        const h = 6 + ((i + j * 7) % 4);
        box(x + 3 + j * 4, y + 10 - h, 4, h, [jade, rust, plum, sea, gold][(i + j) % 5]);
        r(x + 4 + j * 4, y + 7, 2, 1, cream);
      }
    } else {
      for (let j = 0; j < 3; j++) {
        for (let k = 0; k < 2; k++)
          box(
            x + 3 + j * 10,
            y + 2 + k * 4,
            10,
            5,
            [plum, jade, sea, gold, rust][(i * 2 + j + k) % 5]
          );
      }
    }
    box(x, y + 10, 36, 3, oak);
  }
  box(x - 1, start - 2, 38, 4, oak);
}
function knot(t, x, y, size, index, colours) {
  const { r, line } = t;
  const { ink, shade, glint } = inks;
  r(x, y, size, size, ink);
  r(x, y, size - 1, size - 1, colours[index]);
  if (size < 6) {
    if (index === 1) r(x + 1, y + 1, 2, 2, colours[0]);
    if (index === 2) line(x + 1, y + 2, x + 2, y + 1, colours[0]);
    return;
  }
  r(x, y + size - 2, size - 1, 1, shade);
  r(x + 1, y + 1, 2, 1, glint);
  if (index === 1) {
    r(x + 3, y + 3, 3, 3, colours[0]);
  }
  if (index === 2) {
    line(x + 2, y + 6, x + 6, y + 2, colours[0]);
    line(x + 3, y + 6, x + 6, y + 3, colours[0]);
  }
}
export function studio(g, w, project, rows, selected = -1, phase = 0, paint = draw) {
  const t = tools(g);
  const { r, box, gem, dot, shadow, oval, line, tile } = t;
  const {
    ink,
    edge,
    oak,
    ochre,
    sand,
    cream,
    glint,
    jade,
    linen,
    gold,
    lime,
    shade,
    deepShade,
    red,
    rust,
    plum,
    green,
    night,
    ray,
  } = inks;
  const [, ...colours] = silks[project.spool];
  const sample = knots(project);
  r(0, 0, 216, 128, edge);
  for (let i = 0; i < 9; i++) {
    const y = 8 * i;
    r(0, y, 216, 7, ochre);
    for (let x = i % 2 ? 0 : 10; x < 216; x += 20) r(x, y, 19, 7, sand);
  }
  for (let y = 69; y < 128; y += 6) {
    r(0, y, 216, 5, ochre);
    r(0, y, 216, 1, sand);
    for (let x = (y % 5) * 7; x < 216; x += 32) {
      r(x, y, 1, 5, oak);
      r(x + 6, y + 2, 9, 1, oak);
      dot(x + 4, y + 3, oak);
    }
  }
  r(0, 69, 216, 3, deepShade);
  for (const x of windows) arch(t, x, phase);
  for (const cx of [52, 154]) {
    box(cx, 0, 10, 70, edge);
    r(cx + 2, 0, 1, 69, gold);
    r(cx + 4, 0, 2, 69, oak);
    box(cx - 3, 3, 16, 6, oak);
    box(cx - 3, 63, 16, 7, oak);
  }
  for (let i = 0; i < 216; i += 12) {
    const c = i % 24 ? red : cream;
    box(i - 1, -1, 13, 7, c);
    r(i + 1, 5, 9, 2, c);
    r(i + 2, 7, 7, 1, ink);
  }
  for (let y = 0; y < 56; y++) {
    r(22 + y, 65 + y, 18, 1, ray);
    r(166 + y, 65 + y, 15, 1, ray);
  }
  shelf(t, 1, 47, 75, false);
  shelf(t, 179, 47, 75, true);
  for (const [label, x, c] of counter) ornament(t, label, x, 45, c);
  box(39, 91, 138, 34, red);
  tile(41, 92, 134, 32, 2, plum, rust);
  box(46, 95, 124, 26, jade);
  tile(48, 97, 120, 22, 5, red, ochre);
  r(54, 100, 108, 16, red);
  for (let i = 0; i < 34; i++) {
    r(41 + 4 * i, 124, 2, 3, linen);
    r(42 + 4 * i, 124, 1, 2, glint);
  }
  for (const left of seats) {
    const x = left + 8;
    oval(x, 91, 10, 3, shade);
    oval(x, 91, 7, 2, deepShade);
  }
  paint(
    g,
    { ...outfit(2 + (project.signature % 5)), gesture: 13, wrap: 2, spool: project.spool },
    seats[0],
    68,
    'down',
    0,
    'emote',
    phase
  );
  paint(g, w, seats[1], 68, 'down', 0, 'idle', phase);
  for (const x of stands) {
    shadow(x, 120, 41);
    for (const sx of [x + 2, x + 34]) box(sx, 108, 5, 13, oak);
    box(x, 101, 41, 12, edge);
    r(x + 1, 102, 39, 7, sand);
    r(x + 1, 109, 39, 1, cream);
  }
  for (const [item, x, c] of bench) ornament(t, item, x, 107, c);
  for (const x of lamps) {
    r(x, 0, 1, 19, edge);
    ornament(t, 'Lantern', x, 22, gold);
  }
  // A sample hanging above the full warp. Under the loom a matching
  // ribbon fills with each correct row, even with colour perception reduced.
  box(82, 2, 52, 34, edge);
  box(84, 4, 48, 29, sand);
  sample.forEach((row, j) =>
    [...row].forEach((v, i) => knot(t, 86 + i * 5, 6 + j * 5, 5, +v, colours))
  );
  shadow(44, 110, 128, 4);
  for (const x of [45, 162]) {
    box(x, 28, 9, 82, edge);
    box(x + 1, 29, 5, 79, ochre);
    box(x - 2, 26, 13, 5, oak);
    box(x - 3, 104, 15, 7, oak);
    for (const y of [34, 98]) {
      gem(x + 4, y, gold);
      dot(x + 4, y, ink);
    }
  }
  box(39, 34, 138, 7, oak);
  box(41, 35, 134, 4, sand);
  box(52, 40, 112, 54, night);
  box(39, 94, 138, 7, oak);
  box(41, 95, 134, 4, sand);
  for (let x = 61; x < 155; x += 5) {
    r(x, 39, 2, 3, linen);
    r(x, 92, 2, 4, linen);
  }
  rows.forEach((row, i) => {
    const y = peg(i),
      match = sample[i] === row;
    if (selected === i) r(51, y - 1, 114, 11, gold);
    [...row].forEach((v, j) => knot(t, 63 + j * 10, y, 10, +v, colours));
    for (const pos of [53, 153]) {
      const left = pos === 53;
      box(pos, y, 10, 9, match ? jade : selected === i ? red : oak);
      const k = left ? 3 : 6,
        m = left ? 1 : -1;
      for (let j = -2; j <= 2; j++) r(pos + k + m * Math.abs(j), y + 4 + j, 2, 1, glint);
    }
    if (match)
      for (const x of [48, 166]) {
        gem(x, y + 4, lime);
        dot(x, y + 4, glint);
      }
  });
  for (let i = 0; i < 5; i++) {
    box(82 + i * 11, 101, 9, 9, rows[i] === sample[i] ? jade : edge);
    if (rows[i] === sample[i]) {
      line(84 + i * 11, 105, 86 + i * 11, 107, lime);
      line(86 + i * 11, 107, 89 + i * 11, 103, lime);
    }
  }
  if (selected >= 0) {
    r(62, 42 + selected * 10 - 1, 91, 1, gold);
    r(62, 51 + selected * 10, 91, 1, gold);
  }
  // The maker's thread runs around the shuttle pegs.
  line(17, 108, 42, 118, cream);
  line(42, 118, 64, 113, cream);
  box(63, 109, 13, 6, edge);
  r(66, 110, 7, 4, green);
}
