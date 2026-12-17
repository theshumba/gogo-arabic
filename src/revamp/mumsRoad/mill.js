import { inks, tools, swatch } from '../life/pixels.js';

const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  glint,
  linen,
  gold,
  rust,
  red,
  plum,
  shade,
  deepShade,
  ray,
  green,
  leaf,
  lime,
  pine,
  jade,
  water,
  sea,
  air,
  blush,
} = inks;
// An open mill window. This is a landscape illustration in the telling,
// never an exit to the next world. The six groups follow the old beam.
export const tooth = (i) => 53 + 7 * i + Math.floor(i / 5) * 2;
export const callPositions = [
  [79, 96],
  [149, 80],
  [246, 89],
];
export function beamCount(x) {
  if (x < 49) return 0;
  for (let i = 0; i < 29; i++) {
    if (x < 2 + (tooth(i) + tooth(i + 1)) / 2) return i + 1;
  }
  return 30;
}
export function villageAt(x, y) {
  return callPositions.findIndex(([a, b]) => Math.abs(a - x) <= 34 && y >= b - 40 && y <= b + 25);
}
export function wheelAt(x, y) {
  return Math.hypot(x - 33, y - 81) <= 38;
}
function hills(t, evening, phase) {
  const { r, dot, oval, place } = t;
  r(0, 0, 320, 224, ink);
  const horizon = evening
    ? [swatch(19), plum, swatch(0), blush, sand, gold]
    : [swatch(11), sea, water, air, glint, cream];
  for (let j = 0; j < 6; j++) r(12, 7 + j * 9, 296, 10, horizon[j]);
  const x = evening ? 215 : 95;
  oval(x, 36, 19, 19, ray);
  oval(x, 36, 13, 13, gold);
  oval(x, 35, 12, 12, glint);
  place(evening ? 'Late sun' : 'Morning sun', 'sky', x - 19, 17, 39, 38);
  for (const [u, v, w] of [
    [42, 41, 46],
    [88, 29, 27],
    [137, 39, 51],
    [204, 22, 29],
    [231, 43, 48],
  ]) {
    r(u, v, w, 3, cream);
    r(u + 4, v - 3, w - 14, 4, glint);
    r(u + 8, v - 5, 10, 5, glint);
    r(u + 3, v + 4, w + 3, 1, ray);
  }
  for (let x = 22; x < 299; x++) {
    const top =
      40 +
      Math.round(
        8 * Math.cos((x - 65) / 17) + 5 * Math.sin((x - 80) / 8) + 2 * Math.cos((x - 37) / 3)
      );
    r(x, top, 1, 34, evening ? swatch(13) : jade);
    r(x, top, 1, 2, evening ? swatch(19) : sea);
    const front = 51 + Math.round(4 * Math.sin(x / 20) + 2 * Math.sin(x / 5));
    r(x, front, 1, 16, evening ? jade : leaf);
    r(x, front, 1, 1, evening ? sea : green);
  }
  place('Ridge towards the market', 'hills', 25, 24, 270, 43);
  // Each terrace has an earthen lip and short diagonal plantings.
  for (let n = 0; n < 5; n++) {
    const y = 61 + n * 19;
    r(17, y, 285, 19, pine);
    for (let i = 0; i < 5; i++) {
      const start = [-10, 38, 102, 170, 235, 310][i] + (n % 2 ? 14 : 0);
      let u = Math.max(12, start),
        w = Math.min(304, [38, 102, 170, 235, 310][i] + (n % 2 ? 14 : 0)) - u - 1;
      const c = (i + 2 * n) % 4;
      r(u, y, w, 18, [green, swatch(6), ochre, leaf][c]);
      r(u, y, w, 2, [lime, green, sand, green][c]);
      r(u, y + 15, w, 3, shade);
      for (let j = 0; j < 16; j++) {
        const dx = (n % 2 === 0 ? -1 : 1) * Math.floor(0.56 * j);
        const stride = n > 2 ? 7 : 5;
        for (let a = -1; a <= Math.ceil(w / stride) + 1; a++) {
          const m = a * stride + dx;
          if (m >= 0 && m + 2 < w && (c !== 3 || j % 4 < 2)) {
            dot(u + m, y + j, shade);
            r(u + m + 1, y + j, 2, 1, [lime, swatch(4), gold, green][c]);
            if ((i * n + a + j) % 3 === 0) dot(u + m + 1, y + j, cream);
          }
        }
      }
    }
  }
  place('Five layers of grain, mint and beans', 'fields', 18, 61, 284, 94);
  for (let i = 0; i < 150; i++) {
    const x = 42 + ((i * 59) % 240),
      y = 62 + ((i * 53) % 90);
    if ((x + y) % 7 === 0) oval(x, y, 2, 2, leaf);
    else if ((x + y) % 3 === 0) dot(x, y, green);
    else r(x, y, 2, 1, shade);
  }
  for (let j = 61; j < 154; j++) {
    const mid = 97 + Math.round(0.35 * (j - 75) + 19 * Math.sin((j - 83) / 20));
    const w = Math.floor((j - 60) / 13);
    r(mid - w - 1, j, w * 2 + 3, 1, ochre);
    r(mid - w, j, w * 2 + 1, 1, cream);
    if (j % 6 === 1) dot(mid + w - 1, j, sand);
    const u = 206 + Math.round(0.18 * (j - 95) + 21 * Math.sin((j - 63) / 18));
    r(u - w * 2 - 3, j, w * 4 + 6, 1, pine);
    r(u - w * 2 - 2, j, w * 4 + 4, 1, linen);
    r(u - w * 2, j, w * 4 + 1, 1, sea);
    dot(u + w * 2, j, jade);
    if (j % 4 === 2) r(u - w + (phase % 3), j, w + 1, 1, water);
    if (j % 7 === 1) r(u - w, j, w, 1, glint);
  }
  for (let i = 0; i < 242; i++) {
    const y = 96 + Math.round(Math.sin((i + 6) / 29) * 11);
    r(i + 39, y, 1, 7, ochre);
    r(i + 39, y + 1, 1, 4, sand);
    dot(i + 39, y + 1, cream);
    if (i % 5 === 1) dot(i + 39, y + 5, linen);
  }
  place('Cart road', 'path', 39, 85, 242, 31);
  place('Irrigation canal', 'water', 166, 63, 78, 89);
  for (let x = 205; x <= 234; x += 4) {
    const y = 90 + Math.round(Math.sin((x - 33) / 29) * 10);
    r(x, y, 4, 9, ink);
    r(x, y, 3, 7, ochre);
    r(x, y, 1, 6, sand);
  }
  place('Road crosses canal', 'bridge', 205, 85, 32, 17);
  for (let x = 189; x <= 221; x += 4) {
    r(x, 119, 4, 12, ink);
    r(x, 119, 3, 10, oak);
    r(x, 119, 1, 10, sand);
  }
  for (const y of [117, 128]) {
    r(188, y, 37, 3, ink);
    r(189, y, 35, 1, ochre);
  }
  place('Plank crossing', 'bridge', 188, 117, 37, 15);
  if (evening) r(12, 61, 290, 90, deepShade);
}
function tree(t, x, y, s, palm = false) {
  const { r, line, oval, dot } = t;
  oval(x + 2, y, s + 1, 2, shade);
  r(x - 1, y - 2 * s, 3, s * 2, ink);
  r(x - 1, y - 2 * s, 1, s * 2, ochre);
  if (palm)
    for (const dy of [-1, 3])
      for (let k = -1; k <= 1; k += 2) {
        for (let u = 0; u < 8; u++) {
          const b = y - 2 * s - 5 + dy + Math.round(0.2 * (u - 2) * (u - 2));
          r(x + k * u, b, 1, 5, pine);
          r(x + k * u, b, 1, 2, green);
          dot(x + k * u, b, lime);
        }
        line(x, y - 2 * s, x + k * 4, y - 2 * s - 8, lime);
      }
  else {
    for (const [i, j] of [
      [-2, 1],
      [2, 1],
      [0, -3],
    ]) {
      oval(x + i, y - s - 2 + j, s, s, pine);
      oval(x + i, y - s - 3 + j, s - 1, s - 1, leaf);
      oval(x + i - 1, y - s - 4 + j, s - 2, s - 2, green);
      r(x + i - 2, y - s - 5 + j, 2, 1, lime);
    }
    dot(x + 3, y - s, swatch(0));
    dot(x - 1, y - s - 5, red);
    dot(x - 3, y - s - 2, rust);
  }
}
function house(t, x, y, c) {
  const { box, r, line, dot } = t;
  r(x - 7, y - 2, 22, 4, shade);
  box(x - 8, y - 13, 17, 14, sand);
  r(x - 7, y - 11, 11, 10, linen);
  r(x - 5, y - 6, 4, 6, edge);
  r(x + 1, y - 7, 4, 4, ink);
  r(x + 1, y - 7, 3, 2, gold);
  for (let j = 0; j < 7; j++) {
    const w = 8 + Math.floor(j / 3);
    r(x - w, y - 17 + j, 2 * w + 1, 1, j === 6 ? edge : c);
    for (let i = 0; i < 6; i++) dot(x - w + 1 + i * 3, y - 17 + j, i % 2 === 0 ? ray : shade);
  }
  line(x - 8, y - 17, x + 8, y - 17, sand);
  r(x - 10, y - 13, 21, 1, shade);
}
function cottages(t, call) {
  const { r, box, place, oval } = t;
  for (const [i, [x, y]] of callPositions.entries()) {
    if (i === 0) {
      house(t, x - 12, y - 6, red);
      house(t, x + 7, y - 4, rust);
      tree(t, x - 19, y, 5);
      tree(t, x + 18, y + 1, 5);
      tree(t, x - 7, y + 3, 4);
    } else if (i === 1) {
      house(t, x - 11, y - 2, jade);
      house(t, x + 12, y - 2, jade);
      for (const k of [-22, 0, 23]) tree(t, x + k, y + 1, 7, true);
    } else {
      house(t, x - 3, y - 9, ochre);
      house(t, x + 16, y - 3, rust);
      for (let k = -13; k <= 20; k += 3) {
        const v = y - ((k % 3) + 3);
        r(x + k, v + 3, 1, 5, oak);
        r(x + k - 1, v, 3, 6, gold);
        r(x + k - 1, v, 1, 3, glint);
      }
    }
    place(['Fig Village', 'Palm Village', 'Wheat Village'][i], 'hamlet', x - 31, y - 29, 62, 37);
    if (call === i) {
      const a = x - 15,
        b = y - 33;
      oval(x, b, 17, 8, ray);
      for (let n = -5; n <= 5; n++) {
        const w = 5 - Math.abs(n);
        r(a + 15 - w, b + n, w * 2 + 1, 1, ink);
        if (w >= 2) r(a + 16 - w, b + n, w * 2 - 1, 1, glint);
      }
      box(a + 13, b - 2, 5, 5, gold);
      place('Turned brass signal', 'signal', x - 6, b - 6, 12, 12);
    }
  }
}
function frame(t, selected, call) {
  const { r, box, dot, line, place, oval, tile, gem } = t;
  // Small orchards below the opening and evening shadings on the sill.
  for (const [x, y] of [
    [37, 119],
    [59, 129],
    [84, 141],
    [150, 141],
    [232, 140],
    [252, 130],
    [278, 126],
  ]) {
    tree(t, x, y, Math.floor(y / 14));
    place('Fig planting', 'orchard', x - 11, y - 26, 22, 30);
  }
  for (let k = 0; k < 9; k++) {
    const y = 7 + k * 16;
    for (const x of [0, 269]) {
      r(x, y, 51, 16, shade);
    }
  }

  for (const x of [0, 279]) {
    for (let k = 0; k < 5; k++) {
      const u = x + 8 * k;
      r(u, 0, 8, 150, edge);
      r(u + 1, 0, 6, 149, k % 2 ? dark : oak);
      r(u + 2, 15, 1, 106, ochre);
      for (const v of [33, 70, 108]) r(u + 3, v + 2 * k, 1, 14, shade);
    }
    box(x, 41, 41, 9, oak);
    box(x, 112, 41, 9, oak);
    for (const y of [45, 116])
      for (const a of [7, 30]) {
        gem(x + a, y, ink);
        dot(x + a, y, sand);
      }
  }
  // Recessed mullions frame a single broad, low arched view.
  for (const x of [31, 270]) {
    box(x, 0, 19, 150, oak);
    r(x + 2, 4, 3, 138, ochre);
    r(x + 3, 7, 1, 118, sand);
    for (let j = 0; j < 112; j += 11) r(x + 9 + (j % 6), 16 + j, 1, 9, shade);
    for (const v of [25, 119, 132]) {
      box(x - 2, v, 23, 6, edge);
      r(x, v + 1, 18, 1, sand);
    }
  }
  for (let col = 49; col < 271; col++) {
    const a = (col - 160) / 112;
    const h = 16 + Math.round(44 * a * a * a * a);
    r(col, 0, 1, h, edge);
    r(col, h, 1, 8, shade);
    r(col, h - 6, 1, 2, ochre);
    r(col, h - 5, 1, 1, sand);
    r(col, h - 2, 1, 2, ink);
    if (col % 12 === 0) r(col, 2, 1, h - 9, dark);
  }
  r(0, 0, 320, 9, ink);
  tile(0, 2, 320, 5, 7, edge, ochre);
  // Three carved ribbons with iron nails and the crossing notch.
  r(0, 152, 320, 72, edge);

  r(0, 203, 320, 21, ink);
  tile(0, 213, 320, 11, 4, edge, ochre);
  box(0, 142, 320, 68, oak);
  r(0, 144, 320, 54, swatch(17));
  r(0, 145, 320, 9, sand);
  for (let i = 0; i < 31; i++) {
    const x = (19 * i) % 285,
      y = 146 + ((19 * i) % 54);
    r(x, y, 19 + (i % 12), 1, i % 3 ? shade : ray);
    r(x + 2, y + 2, 8 + (i % 15), 1, shade);
  }
  r(0, 155, 320, 2, deepShade);
  r(0, 157, 320, 1, cream);
  r(0, 200, 320, 2, shade);
  for (const v of [164, 197]) for (let a = 0; a < 10; a++) r(a * 31, v, 29, 1, shade);
  place('Open shutters', 'shutter', 0, 0, 49, 144);
  place('Open shutters', 'shutter', 270, 0, 50, 144);
  place('Arch and lintel', 'arch', 49, 0, 221, 24);
  place('The replacement timber', 'beam', 0, 142, 320, 68);
  for (const u of [0, 306]) {
    box(u, 141, 14, 70, edge);
    r(u + 2, 143, 3, 67, oak);
    for (const v of [150, 174, 201]) {
      oval(u + 7, v, 3, 3, ink);
      oval(u + 6, v - 1, 2, 2, ochre);
      dot(u + 5, v - 2, cream);
    }
  }
  for (let n = 0; n < 30; n++) {
    const x = tooth(n),
      y = 173 + ((5 * n) % 4),
      h = n === 2 ? 18 : 12 + ((3 * n) % 4),
      w = n === 0 ? 5 : 4;
    if (selected > n) r(x - 1, y - 3, w + 2, h + 5, ray);
    for (let b = 0; b < h; b++) {
      const u = x + Math.round((b - 5) * (n % 4 === 0 ? 0.13 : -0.09));
      r(u, y + b, w, 1, deepShade);
      r(u + 1, y + b, w - 2, 1, selected > n ? gold : edge);
      dot(u + w - 1, y + b, selected > n ? glint : sand);
    }
    if (selected > n) r(x + 1, y + 3, 1, 4, cream);
    place(
      'Notch ' + (n + 1),
      'count',
      x - 1,
      y - 1,
      w + 2,
      h + 2,
      selected > n ? 'Touched' : 'Not yet counted'
    );
  }
  line(33, 167, 33, 197, ink);
  line(34, 167, 34, 197, gold);
  for (const side of [-1, 1])
    for (let j = 0; j < 4; j++) {
      const v = 170 + 6 * j;
      for (let w = 0; w < 8; w++) {
        const u = 33 + side * w;
        r(u, v + 2 + w, 1, 6, edge);
        r(u, v + w, 1, 4, gold);
        dot(u, v + w, glint);
      }
    }
  line(33, 161, 33, 170, gold);
  for (let n = 0; n < 5; n++) r(31 + n, 164 + Math.abs(n - 2), 1, 4, gold);
  place('Mum’s wheat', 'mark', 23, 161, 21, 38);
  for (let j = -15; j < 16; j++) {
    const w = Math.round(Math.sqrt(225 - j * j)),
      v = j + 2;
    const k = Math.abs(v) > 13 ? 16 : Math.min(w, 6 - Math.round(Math.sqrt(169 - v * v)));
    const width = Math.max(0, Math.min(2 * w, k + w));
    r(287 - w, 181 + j, width + 1, 1, edge);
    r(288 - w, 180 + j, width, 1, linen);
    r(288 - w, 180 + j, Math.min(width, 2), 1, glint);
  }
  place('Sakina’s crescent', 'mark', 271, 164, 32, 34);
  if (call != null && call >= 0) place('Call heard', 'echo', 40, 135, 247, 9);
}
function wheel(t, angle) {
  const { box, line, oval, dot, r, place } = t;
  const x = 33,
    y = 81;
  const gear = (radius, i) => [
    x + Math.round(radius * Math.cos(i)),
    y + Math.round(radius * Math.sin(i)),
  ];
  oval(x + 3, y + 3, 29, 29, deepShade);
  for (let k = 0; k < 16; k++) {
    const [a, b] = gear(26, (k * Math.PI) / 8 + angle);
    box(a - 3, b - 3, 7, 7, oak);
  }
  for (let i = -26; i <= 26; i++) {
    const span = Math.round(Math.sqrt(26 * 26 - i * i));
    const inner = Math.abs(i) >= 17 ? -1 : Math.round(Math.sqrt(17 * 17 - i * i));
    for (let n = -span; n <= span; n++)
      if (Math.abs(n) > inner) {
        const distance = n * n + i * i;
        dot(x + n, y + i, distance > 625 || distance < 332 ? ink : distance > 500 ? ochre : edge);
      }
  }
  for (let k = 0; k < 8; k++) {
    const [a, b] = gear(20, (k * Math.PI) / 4 + angle);
    for (let i = -2; i <= 2; i++) {
      const c = i === -2 || i === 2 ? ink : i === -1 ? sand : oak;
      line(x + i, y, a + i, b, c);
      line(x, y + i, a, b + i, c);
    }
    box(a - 2, b - 2, 5, 5, ochre);
  }
  oval(x, y, 9, 9, ink);
  oval(x, y - 1, 7, 7, sand);
  oval(x, y, 5, 5, edge);
  box(x - 2, y - 2, 5, 5, gold);
  const [a, b] = gear(24, -Math.PI / 2 + angle);
  r(a - 3, b - 3, 7, 7, ink);
  r(a - 2, b - 2, 5, 5, gold);
  r(a - 1, b - 2, 2, 2, glint);
  place('Mill wheel with brass marker', 'wheel', 3, 51, 60, 60);
}
export function mill(g, { evening = false, count = 0, call = null, turn = 0 } = {}, phase = 0) {
  const t = tools(g),
    things = [];
  t.place = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  hills(t, evening, phase);
  cottages(t, call);
  frame(t, count, call);
  wheel(t, (turn * Math.PI) / 4);
  return things;
}
