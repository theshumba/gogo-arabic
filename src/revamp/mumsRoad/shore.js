import { inks, tools, swatch } from '../life/pixels.js';

const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  linen,
  gold,
  rust,
  plum,
  blush,
  glint,
  shade,
  deepShade,
  ray,
  sea,
  water,
  night,
  air,
  stone: stoneTone,
  grey,
  charcoal,
} = inks;
const navy = swatch(13),
  blue = swatch(12),
  rose = swatch(0);
export const onShore = [
  [68, 116, 'The hole in the rock'],
  [255, 76, 'The ship at anchor'],
  [160, 72, 'Houses on the quay'],
  [151, 147, 'Water rolling over pebbles'],
  [273, 164, 'A coil on the landing'],
  [60, 188, 'The shell in the sand'],
  [24, 114, 'The ear of wheat'],
  [110, 125, 'The crescent'],
];
export function nearShore(x, y, marks = false) {
  let choice = -1,
    m = marks ? 50 : 37;
  for (const [i, [u, v]] of onShore.entries()) {
    if (marks !== i >= 6) continue;
    const r = Math.hypot(x - u, y - v);
    if (r < m) {
      choice = i;
      m = r;
    }
  }
  return choice;
}
function sky(t, hour) {
  const { r, oval, place, gem } = t;
  const shades = [
    [blue, sea, water, air, cream, glint],
    [navy, blue, swatch(19), blush, gold, cream],
    [night, navy, swatch(19), plum, rose, rust],
  ][hour];
  for (let i = 0; i < shades.length; i++) r(0, i * 14, 320, 14, shades[i]);
  const y = hour * 13 + 35;
  if (hour < 2) {
    oval(86, y, 25, 25, ray);
    oval(86, y, 21, 21, ray);
    oval(86, y, 16, 16, hour === 0 ? cream : gold);
    oval(86, y, 15, 15, glint);
  } else {
    oval(86, 20, 11, 11, cream);
    oval(91, 17, 10, 10, navy);
    for (let i = 0; i < 26; i++) {
      const u = ((i * 53) % 312) + 2,
        v = ((i * 31) % 30) + 2;
      if (u < 73 || u > 100) (i % 5 === 0 ? gem : t.dot)(u, v, cream);
    }
  }
  const cloud = hour === 0 ? glint : hour === 1 ? linen : navy;
  for (const [x, a] of [
    [17, 25],
    [159, 18],
    [291, 32],
    [99, 49],
    [230, 40],
  ]) {
    oval(x, a, 17, 4, cloud);
    oval(x + 6, a - 2, 9, 6, cloud);
    oval(x - 7, a - 3, 6, 5, cloud);
    r(Math.max(0, x - 25), a + 2, 41, 1, cream);
    r(x - 15, a + 5, 36, 2, hour === 2 ? plum : air);
  }
  for (let i = 0; i < 320; i++) {
    const h = 61 + Math.round(7 * Math.sin(i / 16) + 5 * Math.cos(i / 7) + 3 * Math.sin(i / 3.5));
    r(i, h, 1, 84 - h, hour === 0 ? swatch(19) : navy);
    r(i, h, 1, 1, sand);
    const a = 70 + Math.round(Math.sin(i / 11) * 6 + Math.sin(i / 4) * 2);
    r(i, a, 1, 84 - a, hour === 2 ? night : blue);
  }
  place('The coast road in the distance', 'mountains', 0, 0, 320, 84);
}
function quay(t, hour) {
  const { r, line, oval, box, place } = t;
  for (const [x, y, w, h] of [
    [114, 58, 21, 22],
    [139, 44, 32, 39],
    [164, 53, 29, 30],
    [180, 62, 27, 21],
    [132, 62, 27, 21],
    [105, 69, 20, 14],
  ]) {
    const light = hour < 2;
    box(x, y, w, h, light ? linen : oak);
    r(x + 1, y + 3, 4, h - 4, light ? sand : edge);
    r(x + 1, y + 2, w - 2, 2, shade);
    r(x + w - 6, y + 1, 5, h - 2, deepShade);
    box(x - 1, y - 2, w + 2, 4, rust);
    for (let j = 5; j < w - 5; j += 8) {
      box(x + j, y + 6, 5, 7, light ? navy : gold);
      r(x + j + 1, y + 7, 3, 1, dark);
      if (!light) r(x + j + 2, y + 8, 1, 3, glint);
    }
    if (h >= 38) {
      oval(x + 17, y + 25, 6, 6, oak);
      r(x + 11, y + 25, 13, h - 26, edge);
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = 113 + i * 20;
    line(x, 51, x + 20, 57, ink);
    line(x + 20, 57, x + 22, 48, ink);
    if (i % 2) r(x + 10, 54, 5, 5, glint);
    else r(x + 7, 53, 6, 6, rose);
  }
  r(96, 82, 123, 4, edge);
  r(96, 82, 123, 1, cream);
  for (let x = 98; x < 214; x += 10) r(x, 86, 3, 4, night);
  for (let j = 0; j < 8; j++) r(122 + j * 9, 79, 2, 4, ink);
  place('Rooftops and washing above the old quay', 'house', 96, 42, 123, 48);
}
function ship(t, hour) {
  const { r, line, oval, box, place } = t;
  // No voyage leaves the harbour.
  for (const x of [246, 272]) {
    const a = x === 246 ? 14 : 32;
    r(x, a, 3, 72 - a, dark);
    r(x, a, 1, 70 - a, sand);
    for (let i = 0; i < 14; i++) {
      const y = a + 1 + Math.floor(Math.sin(i / 3) * 2);
      r(x + 3 + i, y, 1, 7 - Math.floor(i / 3), i % 6 === 0 ? rust : rose);
      r(x + 3 + i, y, 1, 1, blush);
    }
    line(x + 1, a + 3, x - 24, 75, night);
    line(x + 2, a + 5, x + 25, 76, night);
    const k = a + 15;
    line(x - 19, k + 2, x + 19, k - 2, ink);
    line(x - 19, k + 3, x + 19, k - 1, oak);
    for (let j = 0; j < 36; j++) {
      const u = x - 17 + j,
        v = k + 5 - Math.round(j / 8),
        z = 4 + ((j % 7) % 3);
      r(u, v, 1, z, linen);
      r(u, v, 1, 2, cream);
      if (j % 7 === 1) r(u, v - 1, 1, z + 2, edge);
    }
    r(x - 1, 69, 4, 7, edge);
  }
  for (let i = 0; i < 84; i++) {
    const x = 212 + i,
      y = 79 - Math.round(Math.pow((i - 42) / 14, 2));
    const h = Math.min(16, Math.floor(Math.min(i, 83 - i) * 1.25));
    r(x, y, 1, h + 1, ink);
    r(x, y + 1, 1, h - 3, edge);
    if (h >= 4) r(x, y + 1, 1, 2, ochre);
    if (h >= 10) r(x, y + 4, 1, 1, gold);
    if (h >= 14) r(x, y + 9, 1, 3, oak);
    if (h >= 13 && i % 7 < 2) r(x, y + 6, 1, 2, hour === 0 ? night : gold);
  }
  box(264, 63, 20, 13, oak);
  r(262, 62, 24, 3, edge);
  r(263, 62, 23, 1, cream);
  for (let i = 0; i < 3; i++) box(266 + i * 6, 66, 5, 6, hour === 0 ? night : gold);
  line(222, 83, 213, 111, night);
  line(223, 83, 214, 111, sand);
  oval(213, 112, 5, 2, blue);
  oval(213, 111, 4, 1, air);
  place('Furled sails and the slack line', 'ship', 211, 13, 86, 102);
}
function beach(t, hour, tide) {
  const { r, oval, gem, place } = t;
  r(0, 84, 320, 140, hour === 0 ? sea : hour === 1 ? blue : navy);
  for (let i = 0; i < 170; i++) {
    const y = 86 + ((i * 29) % 79),
      x = (i * 71) % 300;
    r(x, y, 4 + (i % 14), 1, i % 4 === 0 ? water : i % 3 === 0 ? shade : ray);
  }
  for (let i = 0; i < 18; i++) {
    const y = i * 4 + 87,
      x = 74 + ((i * 29) % 17);
    r(x, y, 11 + (i % 6), 1, hour === 2 ? air : cream);
    r(x + 4, y - 1, 6, 1, hour === 2 ? water : gold);
  }
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 4; i++) {
      const x = 124 + j * 14,
        y = 89 + i * 5;
      r(x + Math.round(Math.sin(y) * 3), y, 8 - i, 2, hour === 0 ? oak : plum);
      r(x + 2, y + 2, 4, 1, hour === 0 ? sand : gold);
    }
  for (let k = 0; k < 26; k++)
    r(221 + ((k * 23) % 58), 95 + ((k * 71) % 18), 5 + (k % 11), 1, k % 3 === 0 ? ink : shade);
  for (let i = 0; i < 320; i++) {
    const y =
      144 +
      Math.round(Math.sin(i / 15) * 4 + Math.sin(i / 38) * 12 + Math.sin(i / 7) * 2) +
      tide * 11;
    r(i, y, 1, 224 - y, hour === 0 ? linen : hour === 1 ? sand : stoneTone);
    r(i, y - 12, 1, 12, hour === 2 ? sea : air);
    r(i, y - 7, 1, 8, hour === 2 ? water : glint);
    r(i, y - 2, 1, 3, hour === 2 ? air : water);
    r(i, y + 3, 1, 10, hour === 2 ? grey : ochre);
    if (i % 4 < 3) r(i, y - 15, 1, 1, hour === 2 ? water : glint);
  }
  for (let i = 0; i < 100; i++) {
    const x = 4 + ((i * 71) % 308),
      y = 189 + ((i * 13) % 31);
    r(x, y, 2 + (i % 5), 1, i % 2 ? shade : ray);
  }
  for (const [a, b] of [
    [124, 157],
    [156, 145],
    [171, 143],
    [136, 167],
    [190, 181],
    [76, 196],
    [212, 211],
    [26, 169],
    [167, 210],
  ]) {
    for (let j = 0; j < 5; j++) {
      const x = a + j * 5,
        y = b + ((j * 17) % 7),
        h = (j % 3) + 1;
      oval(x, y, h + 1, h, shade);
      oval(x, y - 2, h + 1, h, j % 2 ? grey : oak);
      r(x - 1, y - 2 - h, 2, 1, cream);
    }
  }
  for (let i = 0; i < 11; i++)
    if (i % 3 === 0) gem(125 + i * 7, 131 + Math.round(Math.cos(i) * 5), glint);
  place('Water running between the pebbles', 'waves', 124, 127, 72, 42);
}
function rock(t, hour) {
  const { r, line, oval, gem, place } = t;
  const shadow = hour === 2 ? night : charcoal,
    base = hour === 2 ? charcoal : edge;
  const mid = hour === 2 ? grey : oak,
    light = hour === 2 ? stoneTone : ochre;
  const rim = hour === 2 ? air : sand;
  for (let i = 0; i < 126; i++) {
    const x = i,
      y = Math.round(
        55 +
          Math.abs(i - 63) * 0.38 +
          Math.abs(i - 62) ** 2 * 0.003 +
          5 * Math.sin(i / 11) +
          3 * Math.cos(i / 5)
      );
    const toe = 154 + Math.round(5 * Math.sin(i / 8) + 4 * Math.sin(i / 3));
    const gap = (i - 68) / 32;
    const arch = 86 + Math.round(53 * (1 - Math.sqrt(Math.max(0, 1 - gap * gap))));
    const h = Math.abs(gap) < 1 ? arch : toe;
    r(x, y, 1, h - y, shadow);
    r(x, y, 1, Math.max(0, h - y - 8), base);
    r(x, y, 1, 6 + Math.round(Math.sin(i / 6)), light);
    r(x, y - 1, 1, 3, rim);
    for (let j = 0; j < 5; j++) {
      const a = 67 + j * 18 + Math.round(3 * Math.sin(i / 6) + 3 * Math.cos(i / 11));
      if (a >= y + 3 && a < h - 10) {
        r(x, a, 1, 4, mid);
        r(x, a - 1, 1, 1, i % 24 < 11 ? light : shadow);
      }
    }
    if (Math.abs(gap) >= 1 && i % 7 < 5) r(x, toe - 1, 1, 2, night);
  }
  for (let i = 0; i < 89; i++) {
    const a = (i * Math.PI) / 88,
      x = Math.round(68 + 34 * Math.cos(a)),
      y = Math.round(134 - 49 * Math.sin(a));
    r(x, y - 2, 2, 2, oak);
    r(x, y - 2, 1, 1, i % 17 < 5 ? rim : light);
  }
  for (const [x, y] of [
    [22, 90],
    [61, 64],
    [87, 78],
    [11, 136],
    [116, 115],
  ]) {
    r(x - 7, y, 14, 3, light);
    r(x - 4, y - 2, 11, 2, mid);
    r(x - 3, y + 2, 12, 2, shadow);
    line(x - 1, y + 1, x - 6, y + 6, base);
    line(x - 6, y + 6, x - 5, y + 10, base);
  }
  // Both marks face the opening. They belong to the two friends.
  for (let j = 0; j < 2; j++) {
    const colour = j ? cream : ink;
    const x = 24 + j,
      y = 114;
    line(x, y - 7, x, y + 8, colour);
    for (let k = 0; k < 3; k++) {
      line(x - 4, y + k * 4 - 6, x, y + k * 4 - 2, colour);
      line(x + 4, y + k * 4 - 6, x, y + k * 4 - 2, colour);
    }
  }
  oval(110, 125, 7, 8, ink);
  oval(110, 124, 6, 7, cream);
  oval(113, 122, 6, 7, base);
  for (const [x, y] of [
    [16, 154],
    [23, 153],
    [109, 151],
  ]) {
    oval(x, y, 14, 4, night);
    oval(x, y - 2, 13, 4, mid);
    r(x - 5, y - 6, 9, 2, rim);
  }
  for (let j = 0; j < 4; j++) gem(54 + j * 8, 118 + ((j * 3) % 8), air);
  place('The tunnel under the rock', 'cliff', 0, 44, 126, 116);
  place('Ear of wheat facing the mountain', 'mark', 19, 106, 11, 17);
  place('Moon facing the Palace', 'mark', 103, 117, 15, 17);
}
function jetty(t, hour) {
  const { r, line, oval, box, place } = t;
  r(263, 112, 57, 111, night);
  for (let i = 0; i < 8; i++) {
    const x = 266 - i * 6,
      y = 113 + i * 14,
      w = 320 - x;
    r(x - 4, y + 1, w + 4, 12, ink);
    r(x - 3, y + 1, w + 3, 10, hour === 2 ? edge : oak);
    r(x - 3, y + 1, w + 3, 2, sand);
    r(x + 3 + (i % 5), y + 5, w / 3, 1, edge);
    r(x + 6 + i, y + 8, w / 2, 1, ochre);
    r(x + 7, y + 4, 3, 3, dark);
    r(x + 7, y + 4, 2, 1, cream);
    if (i <= 4) r(301, y + 2, 15, 5, shade);
  }
  for (const x of [228, 296]) {
    const y = x < 250 ? 195 : 112;
    oval(x, y + 14, 12, 5, ink);
    box(x - 7, y - 16, 15, 31, oak);
    r(x - 5, y - 10, 2, 22, ochre);
    r(x + 2, y - 10, 4, 22, shade);
    oval(x, y - 15, 9, 5, ink);
    oval(x, y - 15, 7, 3, sand);
    oval(x, y - 15, 3, 2, ochre);
  }
  for (let j = 0; j < 3; j++) {
    line(228, 191 - j, 296, 112 - j, j === 1 ? cream : edge);
  }
  for (let i = 0; i < 4; i++) {
    const x = 273,
      y = 164 - i * 2;
    oval(x, y, 22, 8, ink);
    oval(x, y - 1, 21, 7, sand);
    oval(x, y - 2, 16, 4, edge);
    for (let j = 0; j < 5; j++) {
      line(x - 14 + j * 7, y + 3, x - 11 + j * 7, y + 5, cream);
    }
  }
  line(288, 159, 315, 179, ink);
  line(288, 160, 315, 180, cream);
  place('Coil of rope on the landing', 'rope', 251, 150, 44, 22);
  place('Mooring posts at the steps', 'landing', 218, 90, 102, 134);
}
function shell(t) {
  const { r, oval, line, place } = t;
  oval(60, 196, 20, 5, shade);
  oval(60, 196, 15, 3, deepShade);
  for (let i = -6; i <= 6; i++) {
    const x = 60 + 2 * i,
      y = 177 + Math.round((i * i) / 7);
    line(60, 196, x, y, edge);
    for (let j = 0; j < 4; j++) line(60 + j - 2, 195, x + j - 2, y, j < 2 ? cream : blush);
    r(x - 1, y - 1, 3, 2, glint);
  }
  r(55, 194, 11, 3, rust);
  r(56, 194, 8, 1, sand);
  place('The shell in the sand', 'shell', 45, 176, 31, 24);
}
function focus(t, i) {
  const { r, gem, place } = t;
  const [x, y, name] = onShore[i];
  for (const h of [-1, 1])
    for (const v of [-1, 1]) {
      const a = x + h * 22,
        b = y + v * 19;
      r(a - (h > 0 ? 7 : 1), b - 1, 9, 4, ink);
      r(a - 1, b - (v > 0 ? 8 : 1), 4, 10, ink);
      r(a - (h > 0 ? 6 : 0), b, 7, 2, glint);
      r(a, b - (v > 0 ? 7 : 0), 2, 8, glint);
      gem(a, b, gold);
    }
  place('Listen closer', 'selected', x - 23, y - 20, 47, 41, name);
}
export function shore(g, { hour = 0, tide = 0, selected = -1 }) {
  const t = tools(g),
    things = [];
  t.place = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  sky(t, hour);
  beach(t, hour, tide);
  quay(t, hour);
  ship(t, hour);
  rock(t, hour);
  jetty(t, hour);
  shell(t);
  if (onShore[selected]) focus(t, selected);
  return things;
}
