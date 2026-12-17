// Two torn pieces, one seal. The same crest is carved on the ticket chest.
// The seam follows the teeth of Mahmud's shears, even when it slides.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function pier(g, top) {
  const { r, row, oval, line, dot, polygon, tether, rnd } = g;
  g.sky(17);
  oval(206, 10, 7, 7, 'gold');
  oval(206, 10, 6, 6, 'paper');
  for (const [x, y, w] of [
    [0, 3, 9],
    [9, 10, 17],
    [225, 6, 8],
    [236, 4, 13],
  ]) {
    r(x, y, w, 22, 'rock');
    r(x + 1, y, Math.floor(w * 0.5), 20, 'far');
    row(x - 1, y, w + 2, 'peach');
    for (let k = x + 2; k < x + w - 1; k += 3) r(k, y + 2, 1, 3, 'haze');
  }
  g.water(17, top, 'lake', 207);
  for (const [x, y, s] of [
    [40, 15, 0],
    [85, 18, 0],
    [176, 15, 1],
    [219, 21, 1],
  ]) {
    line(x, y, x, y - 10 - s * 4, 'plum');
    polygon(
      [
        [x + 1, y - 9 - s * 4],
        [x + 1, y - 1],
        [x + 8 + s * 2, y - 2],
      ],
      'white'
    );
    polygon(
      [
        [x - 2, y - 7 - s * 2],
        [x - 7, y - 1],
        [x - 1, y - 1],
      ],
      s ? 'sand' : 'paper'
    );
    row(x - 7, y, 17, 'deep');
    row(x - 5, y + 1, 13, 'earth');
    row(x - 4, y + 2, 6, 'aqua');
    row(x + 2, y + 3, 8, 'chalk');
  }
  for (const x of [3, 233]) {
    r(x - 1, 2, 6, top, 'deep');
    r(x + 1, 2, 2, top, 'clay');
    for (let k = 0; k < 5; k++) row(x - 2, 8 + k * 2, 8, k % 2 ? 'peach' : 'sand');
  }
  tether(5, 12, 234, 10, 8, 'earth');
  tether(5, 11, 234, 9, 8, 'sand');
  for (const [x, y] of [
    [19, 13],
    [59, 17],
    [99, 19],
    [139, 18],
    [179, 15],
    [219, 12],
  ]) {
    line(x, y, x + 3, y + 6, 'berry');
    line(x + 3, y + 6, x + 7, y, 'berry');
    r(x + 1, y, 6, 3, 'warm');
    row(x + 1, y, 6, 'gold');
  }
  for (let i = 0; top + i * 11 < 88; i++) {
    const y = top + i * 11;
    r(0, y, 240, 11, 'night');
    r(0, y + 1, 240, 8, i % 2 ? 'earth' : 'burnt');
    row(0, y + 1, 240, 'peach');
    row(0, y + 2, 240, 'clay');
    row(0, y + 9, 240, 'deep');
    for (let j = 0; j < 30; j++)
      row(rnd(240), y + 3 + rnd(5), 2 + rnd(15), ['clay', 'earth', 'burnt'][rnd(3)]);
    for (let x = 5; x < 240; x += 45) {
      r(x, y + 4, 2, 2, 'night');
      dot(x, y + 4, 'peach');
    }
  }
}
function impression(x, y) {
  const d = Math.hypot(x, y);
  if (d >= 18 && d < 19.5 && !(x === 14 && y === -13)) return 'red';
  if (d > 16 && d < 16.9) return 'warm';
  if (d > 16) return '';
  if (y < 7 && y > -13 && x === -1) return 'berry';
  if (y > -12 && y <= 2 && x >= 1 && x <= Math.floor((y + 12) * 0.7)) return x < 4 ? 'red' : 'warm';
  if (y >= -6 && y <= 2 && x <= -3 && x >= -4 - (y + 6)) return 'clay';
  if (y >= 4 && y <= 7 && Math.abs(x) <= 12 - (y - 4) * 2) return y === 4 ? 'berry' : 'red';
  if ((y === 9 || y === 11) && Math.abs(x) <= 10 && (x + 2 * y) % 5 !== 0) return 'warm';
  return '';
}
function half(g, right, y, side) {
  const { r, row, line, dot, record } = g;
  const mid = 116 + (right ? side : 0);
  const tooth = (k) => 3 - Math.abs(5 - ((k + 29) % 10));
  const edge = (k) => mid + tooth(k);
  const l = right ? mid : mid - 76;
  for (let k = -28; k <= 28; k++) {
    const a = right ? edge(k) : l;
    const b = right ? l + 76 : edge(k) - 1;
    const w = b - a + 1;
    row(a + 2, y + k + 4, w, 'night');
    row(a + 1, y + k + 2, w, 'burnt');
  }
  for (let k = -28; k <= 28; k++) {
    const a = right ? edge(k) : l;
    const b = right ? l + 76 : edge(k) - 1;
    const w = b - a + 1,
      j = y + k;
    row(
      a,
      j,
      w,
      Math.abs(k) === 28
        ? 'deep'
        : k === -27
          ? 'white'
          : k > 24
            ? 'peach'
            : k < -24
              ? 'paper'
              : 'chalk'
    );
    if (Math.abs(k) < 26) {
      for (let u = a; u <= b; u++) {
        const mark = impression(u - mid, k);
        if (mark) dot(u, j, mark);
      }
      if (Math.abs(k) === 22 || Math.abs(k) === 24) row(a + 2, j, w - 4, 'saffron');
    }
    dot(a, j, right ? 'peach' : 'earth');
    dot(b, j, right ? 'earth' : 'burnt');
  }
  const num = mid + (right ? 39 : -40);
  for (const y1 of [y - 13, y + 13]) {
    row(num - 14, y1, 30, 'night');
    row(num - 12, y1 + 1, 26, 'burnt');
  }
  line(num - 9, y - 7, num - 6, y + 6, 'night', 3);
  line(num + 1, y - 7, num + 4, y + 6, 'night', 3);
  line(num + 2, y - 5, num + 7, y - 5, 'night', 3);
  line(num + 7, y - 5, num + 9, y - 8, 'night', 3);
  for (const x of [mid + (right ? 71 : -71), mid + (right ? 68 : -68)]) {
    r(x, y - 22, 1, 45, 'warm');
    for (const q of [-20, -16, 16, 20]) dot(x - 1, y + q, 'red');
  }
  record(right ? 'Punched half' : 'Counterfoil', l, y - 28, 76, 57);
}
function tickets(g, pos) {
  const { r, row, line, oval, dot, record } = g;
  pier(g, 26);
  g.textile(7, 29, 222, 12, 'pine', 'blue', 'gold');
  g.textile(7, 70, 222, 12, 'pine', 'blue', 'gold');
  const y = [34, 44, 54][pos],
    gap = pos === 1 ? 0 : 3;
  half(g, false, 44, 0);
  half(g, true, y, gap);
  const x = 175 + gap;
  for (const [s, c] of [
    [5, 'sand'],
    [4, 'red'],
    [3, 'peach'],
    [2, 'night'],
  ])
    oval(x, y, s, s, c);
  const b = 214,
    v = 54;
  for (const [s, c] of [
    [12, 'deep'],
    [11, 'saffron'],
    [10, 'gold'],
    [8, 'burnt'],
    [7, 'clay'],
  ])
    oval(b, v, s, s, c);
  for (const i of [-3, 3]) for (const j of [-3, 3]) oval(b + i, v + j, 1, 1, 'night');
  for (const shift of [0, 2]) {
    const a = v - 3 + 2 * shift;
    line(x, y, x + 15, y - 8 + shift, 'bank', 3);
    line(x + 15, y - 8 + shift, b - 3, a, 'bank', 3);
    line(x, y, x + 15, y - 8 + shift, 'blue');
    line(x + 15, y - 8 + shift, b - 3, a, 'aqua');
    line(b - 3, a, b + 3, a, 'lake', 2);
  }
  record('Blue thread and button', x - 4, Math.min(y, v) - 11, 58, 35);
  // A tipped spool of the same thread by Nura's side.
  r(15, 39, 12, 16, 'ink');
  r(16, 39, 10, 16, 'lake');
  for (let j = 40; j < 56; j += 3) {
    row(16, j, 9, 'blue');
    row(18, j, 4, 'aqua');
  }
  for (const k of [39, 56]) {
    oval(21, k, 8, 3, 'earth');
    oval(21, k - 1, 8, 2, 'peach');
    row(16, k - 2, 9, 'chalk');
    dot(21, k - 1, 'deep');
  }
}
// Left to right, retained halves, whole seats, cancelled pairs.
function chest(g, pos) {
  const { r, row, oval, dot, record, rnd, polygon } = g;
  pier(g, 41);
  for (const x of [12, 228]) {
    r(x - 2, 6, 4, 36, 'deep');
    r(x - 1, 6, 2, 36, 'clay');
    r(x - 4, 4, 8, 4, 'earth');
    row(x - 5, 4, 10, 'gold');
    g.lamp(x, 7, 12);
  }
  r(23, 17, 199, 51, 'ink');
  r(21, 14, 198, 51, 'deep');
  r(22, 16, 196, 46, 'burnt');
  for (let j = 0; j < 38; j++)
    row(23 + rnd(176), 17 + rnd(44), 3 + rnd(14), j % 3 ? 'earth' : 'clay');
  for (const y of [13, 56]) {
    r(19, y, 202, 6, 'deep');
    r(19, y + 1, 201, 4, 'earth');
    row(20, y + 1, 199, 'peach');
    row(20, y + 3, 200, 'clay');
    for (let i = 22; i < 222; i += 14) dot(i, y + 3, 'paper');
  }
  const list = [56, 120, 184];
  for (const x of [24, 88, 152, 216]) {
    r(x - 4, 19, 8, 38, 'night');
    r(x - 3, 19, 6, 36, 'earth');
    r(x - 3, 19, 2, 36, 'clay');
    for (const z of [18, 50]) {
      r(x - 5, z, 10, 6, 'deep');
      r(x - 4, z + 1, 8, 3, 'saffron');
      row(x - 4, z + 1, 8, 'chalk');
      dot(x, z + 2, 'night');
      dot(x - 1, z + 2, 'paper');
    }
  }
  list.forEach((x, j) => {
    r(x - 26, 21, 52, 25, 'deep');
    r(x - 25, 23, 50, 22, 'ink');
    row(x - 26, 46, 52, 'peach');
    for (let z = 0; z < 3 - j; z++) {
      const k = 44 - z * 3;
      const w = j === 0 ? 10 : 20;
      r(x - w, k - 2, w * 2, 3, 'burnt');
      row(x - w, k - 2, w * 2, 'chalk');
      row(x - 1, k - 2, 2, 'warm');
      if (j === 2) row(x - 3, k - 2, 6, 'red');
    }
    // The cabinet maker inlaid an example of each shape above the opening.
    r(x - 21, 6, 42, 18, 'deep');
    r(x - 20, 7, 40, 16, 'saffron');
    r(x - 19, 8, 38, 14, 'pine');
    row(x - 20, 7, 40, 'gold');
    for (const a of [-17, 17]) dot(x + a, 14, 'sand');
    if (j === 0) {
      r(x - 7, 10, 13, 10, 'paper');
      row(x - 4, 13, 6, 'deep');
      row(x - 4, 16, 5, 'deep');
      for (let n = 0; n < 4; n++) r(x + 4, 10 + 3 * n, 2, 2, 'warm');
    } else if (j === 1) {
      r(x - 13, 10, 26, 10, 'chalk');
      r(x - 12, 11, 24, 8, 'paper');
      oval(x, 15, 4, 4, 'red');
      oval(x, 15, 2, 2, 'chalk');
      for (const a of [-10, 6]) row(x + a, 15, 5, 'deep');
    } else {
      for (const a of [-13, 1]) {
        r(x + a, 10, 12, 10, 'chalk');
        row(x + a + 2, 14, 7, 'deep');
        row(x + a + 2, 16, 6, 'deep');
      }
      g.line(x - 6, 10, x + 6, 18, 'red', 2);
      g.line(x + 6, 10, x - 6, 18, 'red', 2);
    }
    g.textile(x - 24, 48, 48, 7, 'berry', 'warm', 'gold');
    record(['Unpunched halves', 'Whole tickets', 'Returned pairs'][j], x - 26, 6, 52, 49);
  });
  // A counterfoil, held just short of the slot. The tiny brass pointer
  // stays underneath the lip, so all three pictograms remain visible.
  const x = list[pos];
  oval(x + 5, 73, 26, 4, 'deep');
  polygon(
    [
      [x - 19, 71],
      [x - 11, 41],
      [x + 11, 41],
      [x + 20, 71],
    ],
    'ink'
  );
  for (let y = 0; y < 29; y++) {
    const w = 10 + Math.floor(y * 0.29);
    row(x - w, 42 + y, w * 2 - (y % 4), y < 4 ? 'peach' : y > 26 ? 'sand' : 'chalk');
    dot(x + w - (y % 4), 42 + y, 'warm');
  }
  row(x - 10, 47, 19, 'warm');
  row(x - 14, 67, 27, 'warm');
  r(x - 7, 51, 2, 12, 'night');
  r(x, 51, 2, 12, 'night');
  r(x, 52, 6, 2, 'night');
  r(x + 5, 50, 2, 3, 'night');
  for (let n = -8; n <= 8; n++) {
    const w = Math.round(Math.sqrt(65 - n * n) * 0.65);
    dot(x + 12 - w, 57 + n, 'red');
    dot(x + 11 - w, 57 + n, 'warm');
  }
  for (const h of [7, 5, 3])
    polygon(
      [
        [x - h, 83],
        [x, 83 - h],
        [x + h, 83],
      ],
      h === 7 ? 'deep' : h === 5 ? 'gold' : 'white'
    );
  record('The half kept at the office', x - 20, 40, 41, 31);
}
export function paintFare(plot, part, pos, take) {
  const g = chisels(studio(plot, 'coast', take));
  if (part) chest(g, pos);
  else tickets(g, pos);
}
