// Brass, cherry wood and glass in the service gallery.
// Every marker uses both a position and a number. Moving the handle
// never moves its label, even when a second gauge changes on the same pull.
import { lens, beds, moulds, trolley } from './workshop.js';
import { rose, pennant, fan } from './roofs.js';
import { clock, hourglass } from './tower.js';
import { tympan, folios, typeblock } from './typecases.js';
import { bar, ledgerPage } from './watch.js';
import { pulley, weights } from './freight.js';
import { lemon, trough } from './gardens.js';
import { arrow, wards } from './junction.js';
import { shutter, skiff } from './lockside.js';
const digits = [
  '75557',
  '26227',
  '71747',
  '71717',
  '55711',
  '74717',
  '74757',
  '71111',
  '75757',
  '75717',
];
function numeral(g, x, y, n, tone) {
  const d = digits[n];
  for (let k = 0; k < 5; k++)
    for (let i = 0; i < 3; i++) if (Number(d[k]) & (4 >> i)) g.r(x + 3 * i, y + 3 * k, 3, 3, tone);
}
export function scale(g, x, n, max, goal) {
  const { r, row, dot, line } = g;
  r(x - 29, 138, 58, 20, 'ink');
  r(x - 27, 139, 54, 18, 'deep');
  numeral(g, x - 23, 141, n, 'paper');
  numeral(g, x + 15, 141, goal, n === goal ? 'aqua' : 'gold');
  if (n === goal) {
    r(x - 9, 145, 18, 4, 'forest');
    line(x - 6, 147, x - 3, 151, 'aqua', 2);
    line(x - 2, 151, x + 6, 142, 'aqua', 2);
  } else {
    row(x - 8, 148, 15, 'peach');
    line(x + 3, 145, x + 6, 148, 'peach');
    line(x + 3, 151, x + 6, 148, 'peach');
  }
  for (let i = 0; i <= max; i++) {
    const a = x - 28 + Math.round((i * 56) / max);
    r(a - 1, 159, 3, 2, i <= n ? 'blue' : 'plum');
    if (i === n) row(a - 1, 159, 3, 'white');
    if (i === goal) dot(a, 162, 'gold');
  }
}
export function axle(g, x, y, w, h) {
  const { r, row, dot, oval } = g;
  r(x - Math.floor(w / 2), y, w, h, 'ink');
  r(x - Math.floor(w / 2) + 1, y, w - 2, h - 1, 'burnt');
  r(x - Math.floor(w / 2) + 2, y, 2, h - 1, 'gold');
  for (const j of [y, y + h - 5]) {
    r(x - Math.floor(w / 2) - 2, j, w + 4, 5, 'deep');
    r(x - Math.floor(w / 2) - 1, j + 1, w + 2, 2, 'clay');
    row(x - Math.floor(w / 2) + 1, j + 1, w - 3, 'chalk');
    dot(x + 2, j + 2, 'gold');
  }
  if (h > 13) oval(x, y + Math.floor(h / 2), 1, 1, 'night');
}
export function cog(g, x, y, radius, angle, teeth = 12, shade = 'earth', brass = 'gold') {
  const { r, line, oval, dot } = g;
  for (let j = 0; j < teeth; j++) {
    const a = (2 * Math.PI * j) / teeth + angle;
    const u = x + Math.round(Math.cos(a) * radius),
      v = y + Math.round(Math.sin(a) * radius);
    const outer = radius > 15 ? 3 : 2;
    r(u - outer, v - outer, outer * 2 + 1, outer * 2 + 1, 'ink');
    r(u - outer + 1, v - outer + 1, outer * 2 - 1, outer * 2 - 1, shade);
    r(u - outer + 1, v - outer + 1, outer * 2 - 1, 1, brass);
  }
  for (const [d, c] of [
    [0, 'night'],
    [1, brass],
    [2, shade],
    [4, 'night'],
  ])
    oval(x, y, radius - d, radius - d, c);
  for (let j = 0; j < 6; j++) {
    const a = (Math.PI * j) / 3 + angle;
    const u = x + Math.round(Math.cos(a) * (radius - 3)),
      v = y + Math.round(Math.sin(a) * (radius - 3));
    line(x - 1, y - 1, u - 1, v - 1, shade, 3);
    line(x - 1, y - 1, u - 1, v - 1, brass);
    dot(u, v, 'chalk');
  }
  oval(x, y, 4, 4, 'deep');
  oval(x, y, 3, 3, brass);
  oval(x, y, 1, 1, shade);
  dot(x - 1, y - 1, 'paper');
}
function jar(g, x, fill, what, t) {
  const { r, oval, row, line, dot, rand } = g;
  const bottom = 113,
    top = 56;
  r(x - 23, top, 47, bottom - top + 1, 'ink');
  r(x - 21, top, 43, bottom - top, 'bank');
  r(x - 19, top, 39, bottom - top, 'lake');
  for (let i = 0; i < 48; i++) dot(x - 18 + rand(38), top + rand(51), i % 2 ? 'pool' : 'bank');
  const n = Math.round(fill * 48);
  const tone =
    what === 'wheat'
      ? ['saffron', 'gold', 'paper']
      : what === 'dye'
        ? ['berry', 'red', 'pink']
        : what === 'hot'
          ? ['warm', 'flame', 'gold']
          : ['pool', 'blue', 'aqua'];
  if (n) {
    const y = bottom - n;
    r(x - 19, y, 39, n, tone[0]);
    r(x - 17, y, 32, n, tone[1]);
    oval(x, y, 19, 3, tone[2]);
    row(x - 14, y + 1, 26, tone[1]);
    if (what === 'wheat') {
      for (let i = 0; i < 116; i++) {
        const a = x - 17 + rand(34),
          v = bottom - 1 - rand(n);
        line(a, v, a + 1, v + (i % 2 ? 1 : -1), i % 3 ? 'chalk' : 'clay');
      }
    } else
      for (let k = 0; k < 11; k++) {
        const a = x - 15 + rand(28),
          v = bottom - 1 - ((rand(n) + Math.floor(t * 4)) % n);
        dot(a, v, tone[2]);
        if (k % 3 === 0) dot(a + 1, v - 1, 'paper');
      }
  }
  for (const j of [-17, -15, 14]) r(x + j, top + 4, 1, 48, j < 0 ? 'spray' : 'blue');
  for (let j = top + 9; j < bottom - 4; j += 6) row(x + 7, j, j % 4 === 1 ? 6 : 4, 'paper');
  for (const z of [top, bottom]) {
    for (const [dy, a, h, c] of [
      [0, 26, 4, 'ink'],
      [-1, 25, 3, 'burnt'],
      [-3, 25, 2, 'gold'],
      [-3, 20, 2, 'night'],
    ])
      oval(x, z + dy, a, h, c);
    if (z === top) oval(x, z - 3, 19, 1, 'plum');
    else row(x - 12, z - 3, 26, tone[0]);
    for (let j = -15; j < 22; j += 6) dot(x + j, z + 1, 'paper');
  }
}
function mill(g, x, fill, t) {
  const { r, row, oval, polygon, line, dot } = g;
  for (const dx of [-25, 25]) axle(g, x + dx, 63, 8, 54);
  r(x - 34, 57, 68, 7, 'deep');
  r(x - 33, 58, 66, 4, 'clay');
  row(x - 33, 58, 66, 'chalk');
  polygon(
    [
      [x - 24, 25],
      [x + 24, 25],
      [x + 5, 55],
      [x - 6, 55],
    ],
    'night'
  );
  polygon(
    [
      [x - 21, 27],
      [x + 21, 27],
      [x + 4, 54],
      [x - 5, 54],
    ],
    'burnt'
  );
  polygon(
    [
      [x - 20, 27],
      [x + 7, 27],
      [x + 3, 54],
      [x - 6, 54],
    ],
    'peach'
  );
  for (let i = 0; i < 2; i++) {
    r(x - 23, 27 + i * 8, 46, 4, 'deep');
    row(x - 22, 27 + i * 8, 44, 'gold');
    row(x - 22, 28 + i * 8, 12, 'chalk');
  }
  oval(x, 25, 25, 4, 'ink');
  oval(x, 24, 24, 4, 'gold');
  oval(x, 24, 22, 2, 'earth');
  if (fill > 0) {
    oval(x, 23, 18, 3, 'sand');
    oval(x, 21, Math.round(14 * fill), Math.round(6 * fill), 'gold');
    for (let i = 0; i < 17; i++) dot(x + ((i * 7) % 19) - 9, 22 - (i % 3), 'paper');
  }
  for (let y = 113; y > 102; y -= 4) {
    oval(x, y, 24, 5, 'ink');
    oval(x, y - 2, 23, 5, 'rock');
    oval(x, y - 3, 22, 4, 'haze');
  }
  cog(g, x, 82, 20, t, 12, 'burnt', 'gold');
  for (const v of [-1, 1]) line(x + v * 33, 106, x + v * 25, 98, 'clay', 3);
}
function sack(g, x, fill) {
  const { oval, r, row, line, dot, polygon } = g;
  const top = 83 - Math.round(25 * fill);
  for (const [offset, c] of [
    [0, 'night'],
    [2, 'burnt'],
    [4, 'peach'],
  ]) {
    const a = 27 - offset;
    oval(x, 105, a, 12 - offset, c);
    polygon(
      [
        [x - a, 105],
        [x - 9, top + 7],
        [x + 10, top + 7],
        [x + a, 105],
      ],
      c
    );
  }
  oval(x - 5, 98, 17, 11, 'sand');
  line(x - 19, 93, x - 8, top + 11, 'sand', 6);
  for (const k of [-6, -1, 4, 8]) line(x + k, top + 3, x + 2 * k, top + 15, 'clay', 2);
  r(x - 13, top, 26, 9, 'deep');
  r(x - 12, top + 1, 24, 6, 'sand');
  oval(x, top, 14, 3, 'earth');
  oval(x, top - 1, 13, 2, 'chalk');
  oval(x, top - 1, 11, 1, 'deep');
  if (fill) {
    oval(x, top - 2, 10, 3, 'paper');
    oval(x - 3, top - 4, 5, 3, 'white');
    for (let i = 0; i < 7; i++) dot(x - 9 + i * 3, top - 1 - (i % 3), 'chalk');
  }
  for (const y of [top + 6, top + 8]) row(x - 13, y, 27, 'red');
  r(x - 17, 99, 34, 6, 'red');
  row(x - 16, 100, 32, 'warm');
  row(x - 12, 103, 26, 'gold');
  oval(x, 101, 7, 7, 'red');
  oval(x, 101, 5, 5, 'paper');
  line(x, 97, x, 105, 'warm');
  for (let k = 0; k < 3; k++) {
    dot(x - 1, 99 + k * 2, 'earth');
    dot(x + 1, 99 + k * 2, 'earth');
  }
}
function drum(g, x, fill, kind) {
  const { r, oval, dot, row, line } = g;
  for (const v of [-1, 1]) axle(g, x + v * 17, 84, 8, 34);
  r(x - 26, 108, 53, 7, 'ink');
  r(x - 24, 109, 49, 5, 'burnt');
  row(x - 23, 109, 47, 'sand');
  for (const [n, c] of [
    [32, 'ink'],
    [30, 'clay'],
    [29, 'gold'],
    [28, 'peach'],
    [25, 'deep'],
    [23, 'chalk'],
    [21, 'paper'],
  ])
    oval(x, 77, n, n, c);
  for (let j = 0; j < 16; j++) {
    const a = (j * Math.PI) / 8;
    oval(
      x + Math.round(27 * Math.sin(a)),
      77 - Math.round(27 * Math.cos(a)),
      1,
      1,
      j % 2 ? 'chalk' : 'deep'
    );
  }
  for (let j = 0; j <= 12; j++) {
    const a = ((j - 6) * Math.PI) / 8;
    const spot = (n) => [x + Math.round(n * Math.sin(a)), 77 - Math.round(n * Math.cos(a))];
    line(...spot(j % 3 === 0 ? 15 : 18), ...spot(20), j > 9 ? 'red' : 'deep', 1);
  }
  const b = (fill - 0.5) * 1.5 * Math.PI;
  line(
    x - 1,
    76,
    x - 1 + Math.round(18 * Math.sin(b)),
    76 - Math.round(18 * Math.cos(b)),
    kind === 'glass' ? 'pool' : 'red',
    3
  );
  oval(x, 77, 5, 5, 'ink');
  oval(x, 77, 4, 4, 'gold');
  dot(x - 1, 76, 'paper');
  row(x - 5, 90, 11, 'saffron');
  row(x - 4, 92, 9, 'sand');
}
function wheel(g, x, fill, t) {
  const { r, row, oval } = g;
  for (const j of [-17, 17]) axle(g, x + j, 72, 9, 43);
  r(x - 24, 108, 49, 8, 'ink');
  r(x - 23, 109, 46, 6, 'earth');
  row(x - 23, 109, 46, 'gold');
  cog(g, x, 77, 28, fill * Math.PI + 0.03 * t, 16, 'clay', 'sand');
  cog(g, x + 23, 100, 10, -fill * Math.PI * 2.8 - 0.084 * t, 8, 'burnt', 'chalk');
  const a = fill * Math.PI + 0.03 * t;
  oval(x + Math.round(Math.cos(a) * 23), 77 + Math.round(Math.sin(a) * 23), 4, 4, 'red');
}
function lamps(g, x, fill, t) {
  const { r, row, oval, line, dot } = g;
  const radius = Math.round(18 * fill);
  for (const dx of [-12, 12]) axle(g, x + dx, 91, 6, 26);
  r(x - 20, 57, 40, 56, 'deep');
  r(x - 16, 63, 32, 45, 'ink');
  r(x - 14, 64, 28, 41, 'plum');
  if (radius > 0) {
    oval(x, 88, radius, Math.min(21, radius * 2), 'warm');
    oval(x, 90, Math.ceil(radius * 0.6), radius, 'flame');
    oval(x, 94, Math.ceil(radius * 0.4), Math.ceil(0.7 * radius), 'gold');
    oval(x - 1, 96, Math.ceil(radius * 0.24), Math.ceil(0.52 * radius), 'paper');
    const v = 92 - radius + Math.floor(1.9 * Math.cos(t * 4));
    line(x - 4, v, x + 1, 89, 'chalk', 2);
    dot(x + 4, v - 3, 'white');
  }
  for (const j of [-1, 1]) {
    for (const y of [58, 99]) line(x - 16 * j, y, x - 4 * j, 78, 'saffron');
    r(x + j * 16 - 1, 56, 3, 50, 'saffron');
    r(x + j * 16 - 1, 56, 1, 50, 'chalk');
  }
  for (const a of [58, 107]) {
    r(x - 23, a - 1, 47, 6, 'night');
    r(x - 22, a, 45, 3, 'burnt');
    row(x - 22, a, 45, 'gold');
    row(x - 21, a, 21, 'paper');
  }
  for (let k = 0; k < 4; k++) {
    const w = 17 - k * 4;
    r(x - w, 54 - 3 * k, 2 * w, 3, 'deep');
    row(x - w, 54 - 3 * k, 2 * w, 'saffron');
  }
  oval(x, 41, 4, 4, 'night');
  oval(x, 41, 2, 2, 'peach');
}
function catchPin(g, x, down) {
  const { oval, r, row } = g;
  for (const side of [-1, 1]) axle(g, x + side * 19, 62, 8, 54);
  r(x - 26, 59, 53, 9, 'ink');
  r(x - 25, 60, 51, 6, 'clay');
  row(x - 25, 60, 51, 'chalk');
  for (const x1 of [-12, 12]) oval(x + x1, 63, 2, 2, 'gold');
  for (const [rad, c] of [
    [23, 'deep'],
    [22, 'peach'],
    [19, 'burnt'],
    [17, 'night'],
    [13, 'pine'],
    [8, 'lake'],
  ])
    oval(x, 95, rad, Math.floor(rad * 0.73), c);
  const v = Math.round(32 + down * 28);
  axle(g, x, v, 8, 40);
  r(x - 12, v - 3, 25, 8, 'ink');
  r(x - 11, v - 2, 23, 5, down > 0.8 ? 'blue' : 'red');
  row(x - 10, v - 2, 20, 'chalk');
  oval(x, v + 1, 2, 2, 'gold');
  if (down > 0.85) oval(x, 95, 4, 3, 'gold');
}
function rack(g, x, n, max) {
  const { r, row, dot } = g;
  for (const z of [-24, 24]) axle(g, x + z, 44, 7, 71);
  r(x - 29, 40, 59, 7, 'deep');
  row(x - 28, 41, 57, 'gold');
  row(x - 26, 42, 53, 'sand');
  const height = Math.floor(65 / max);
  for (let j = 0; j < max; j++) {
    const u = 108 - j * height;
    r(x - 20, u - height + 1, 41, height - 1, 'night');
    const light = j < n;
    r(x - 18, u - height + 2, 37, height - 4, light ? 'clay' : 'pine');
    row(x - 18, u - height + 2, 37, light ? 'sand' : 'blue');
    if (height > 10) {
      row(x - 15, u - 5, 30, light ? 'burnt' : 'deep');
      for (const dx of [-13, 13]) dot(x + dx, u - height + 5, 'chalk');
    }
  }
}
function pump(g, x, fill) {
  const { oval, r, row, line } = g;
  axle(g, x, 71, 28, 45);
  r(x - 12, 77, 24, 30, 'bank');
  r(x - 8, 78, 16, 28, 'pool');
  for (let i = 0; i < 5; i++) row(x - 4, 81 + i * 5, 8, 'blue');
  const y = 41 + 32 * fill;
  axle(g, x, y, 7, 39);
  line(x + 12, 60, x - 31, y + 1, 'night', 6);
  line(x + 12, 61, x - 31, y + 2, 'peach', 3);
  line(x - 22, 61 + Math.round((y - 59) * 0.8), x - 31, y + 2, 'red', 4);
  oval(x + 14, 63, 6, 6, 'ink');
  oval(x + 14, 62, 5, 5, 'gold');
  oval(x + 13, 62, 2, 2, 'clay');
  for (const u of [x - 22, x + 13]) {
    r(u, 68, 8, 9, 'deep');
    r(u + 1, 69, 6, 5, 'clay');
    row(u + 1, 69, 6, 'gold');
  }
}
function cart(g, x, fill) {
  const { r, row, line, oval } = g;
  for (const dx of [-34, 34]) axle(g, x + dx, 46, 5, 70);
  r(x - 35, 47, 70, 7, 'night');
  r(x - 34, 48, 68, 4, 'clay');
  row(x - 34, 48, 68, 'gold');
  const a = x + Math.round(40 * fill) - 20;
  for (const k of [-9, 9]) {
    oval(a + k, 48, 5, 5, 'ink');
    oval(a + k, 48, 4, 4, 'gold');
    oval(a + k, 48, 2, 2, 'earth');
    line(a + k, 51, a + k, 84, 'ink', 2);
    line(a + k, 51, a + k, 84, 'peach');
  }
  r(a - 15, 82, 30, 25, 'night');
  r(a - 13, 84, 26, 21, 'burnt');
  r(a - 11, 85, 19, 20, 'clay');
  for (const y of [86, 101]) row(a - 13, y, 26, 'gold');
  for (const dx of [-12, 8]) r(a + dx, 84, 3, 21, 'earth');
  oval(a, 94, 4, 5, 'deep');
  oval(a, 93, 3, 3, 'gold');
}
export function make(g, x, key, n, max, t, partner) {
  const f = n / max;
  switch (key) {
    case 'arrow':
      arrow(g, x, n);
      break;
    case 'wards':
      wards(g, x, n);
      break;
    case 'lemon':
      lemon(g, x, f);
      break;
    case 'trough':
      trough(g, x, f, t);
      break;
    case 'lift':
    case 'hook':
      pulley(g, x, f, key === 'hook');
      break;
    case 'weight':
      weights(g, x, n, max);
      break;
    case 'bar':
      bar(g, x, n, max, t);
      break;
    case 'log':
      ledgerPage(g, x, Math.round(n), max);
      break;
    case 'press':
      tympan(g, x, f, t);
      break;
    case 'block':
      typeblock(g, x, n);
      break;
    case 'book':
    case 'papers':
      folios(g, x, Math.round(n), max, key === 'book');
      break;
    case 'hour':
      clock(g, x, n, 12, partner);
      break;
    case 'quarter':
      clock(g, x, n, 4, partner);
      break;
    case 'minute':
      clock(g, x, n, 60);
      break;
    case 'sandclock':
      hourglass(g, x, f, t);
      break;
    case 'vane':
      rose(g, x, n);
      break;
    case 'fan':
      fan(g, x, n, t);
      break;
    case 'flag':
    case 'blueflag':
      pennant(g, x, f, t, key === 'blueflag');
      break;
    case 'mint':
      beds(g, x, f);
      break;
    case 'lens':
      lens(g, x, f);
      break;
    case 'soap':
      moulds(g, x, f);
      break;
    case 'redcart':
    case 'bluecart':
      trolley(g, x, f, key);
      break;
    case 'canvas':
      shutter(g, x, 1 - f, true);
      break;
    case 'shutter':
    case 'shade':
      shutter(g, x, f, key === 'shade');
      break;
    case 'ferry': {
      skiff(g, x, 0.5, t);
      g.line(x - 5, 52, x + 24, 64, 'ink', 2);
      g.line(x - 5, 52, x + 24, 64, 'gold');
      for (let i = 0; i < 3; i++) {
        const a = x + i * 9,
          v = 60 + i * 4,
          lit = i < Math.round(n);
        g.r(a, v - 7, 1, 6, 'night');
        g.r(a - 3, v - 4, 7, 10, 'ink');
        g.r(a - 2, v - 3, 5, 8, lit ? 'saffron' : 'bank');
        g.r(a - 1, v - 2, 3, 6, lit ? 'paper' : 'deep');
        g.dot(a, v - 4, 'gold');
      }
      break;
    }
    case 'skiff':
      skiff(g, x, f, t);
      break;
    case 'wheat':
    case 'dye':
    case 'hot':
    case 'water':
      jar(g, x, f, key, t);
      break;
    case 'sack':
      sack(g, x, f);
      break;
    case 'mill':
      mill(g, x, f, t * 0.06 + f * 0.9);
      break;
    case 'wheel':
      wheel(g, x, f, t);
      break;
    case 'flame':
      lamps(g, x, f, t);
      break;
    case 'rack':
      if (max === 1) catchPin(g, x, f);
      else rack(g, x, Math.round(n), max);
      break;
    case 'pump':
      pump(g, x, f);
      break;
    case 'cart':
      cart(g, x, f);
      break;
    case 'dial':
    case 'glass':
      drum(g, x, f, key);
      break;
    default:
      throw Error('Unknown workshop fitting ' + key);
  }
}
