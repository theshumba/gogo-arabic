// A close view of the book. Each illustrated plate is a still life on paper,
// never another in-world object or an extra sprite.
import { inks, tools, ornament } from '../life/pixels.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  violet,
  night,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  plum,
  shade,
  blush,
  deepShade,
  linen,
} = inks;
export const plateWidth = 176,
  plateHeight = 98;
const colors = [jade, red, plum, pine, sea, rust, violet];
function plate(t, key, step) {
  const { r, dot, box, oval, line, gem, tile } = t;
  const basket = (x, y) => {
    for (let j = 0; j < 12; j++) {
      const a = Math.floor(j / 3);
      r(x - 16 + a, y + j, 33 - 2 * a, 1, ink);
      r(x - 15 + a, y + j, 31 - 2 * a, 1, j % 3 ? ochre : edge);
      for (let i = -11; i <= 11; i += 5) dot(x + i + (j % 3), y + j, sand);
    }
    box(x - 17, y - 2, 35, 5, oak);
  };
  const eggs = (x, y) => {
    for (const j of [-1, 1, 0]) {
      const h = y + Math.abs(j) * 3;
      oval(x + 10 * j, h, 6, 8, edge);
      oval(x + 10 * j, h, 5, 7, j === 0 ? linen : cream);
      oval(x + 10 * j - 1, h - 2, 4, 4, glint);
      if (j !== 0) {
        dot(x + 10 * j, h + 2, ochre);
        dot(x + 10 * j - 2, h + 4, ochre);
      }
    }
  };
  function jug(x, y, c) {
    oval(x, y + 1, 12, 10, ink);
    oval(x, y, 11, 10, c);
    oval(x, y + 1, 7, 6, cream);
    oval(x - 7, y + 7, 14, 13, ink);
    oval(x - 7, y + 6, 13, 12, c);
    r(x - 14, y - 11, 14, 9, c);
    box(x - 16, y - 14, 18, 6, c);
    r(x - 18, y + 4, 23, 6, cream);
    r(x - 18, y + 5, 23, 4, gold);
    for (let j = -2; j <= 2; j++) gem(x - 7 + j * 4, y + 7, c);
    r(x - 16, y - 2, 2, 4, glint);
    r(x - 15, y + 18, 16, 2, edge);
  }
  function gate(x, y, c, open) {
    box(x, y + 8, 30, 30, sand);
    oval(x + 15, y + 9, 14, 10, edge);
    oval(x + 15, y + 9, 12, 8, open ? ink : c);
    r(x + 3, y + 9, 24, 28, open ? ink : c);
    for (let j = 0; j < (open ? 3 : 6); j++) r(x + 4 + 4 * j, y + 9, 3, 27, c);
    for (let k = 0; k < 3; k++) r(x + 4, y + 10 + 10 * k, open ? 11 : 22, 1, edge);
    gem(x + (open ? 11 : 22), y + 21, gold);
    if (open) r(x + 16, y + 31, 10, 6, ochre);
  }
  function garden(x, y) {
    box(x - 15, y + 12, 31, 6, rust);
    box(x - 12, y + 17, 25, 10, ochre);
    line(x, y + 11, x, y - 9, pine);
    for (let j = 0; j <= 4; j++) {
      const a = x + (j % 2 ? 1 : -1) * (8 + j),
        b = y + 6 - 5 * j;
      line(x, b + 5, a, b, leaf);
      oval(a, b, 6, 3, pine);
      oval(a, b - 1, 5, 2, green);
      r(a - 3, b - 2, 4, 1, lime);
    }
  }
  if (key === 'Nest') {
    for (let j = 0; j < 13; j++) line(120, 49, 94 + 4 * j, 33 + (j % 3), ochre);
    eggs(121, 44);
    basket(121, 50);
  } else if (['Jar', 'Honey', 'Jug', 'Cup'].includes(key)) {
    jug(125, 41, key === 'Honey' ? ochre : key === 'Jug' ? sea : key === 'Cup' ? plum : jade);
    for (let j = -1; j <= 1; j++) gem(104 + j * 5, 33 + 4 * Math.abs(j), gold);
  } else if (key === 'Door' || key === 'House' || key === 'Quiet') {
    gate(105, 24, key === 'House' ? red : jade, step % 2 === 0);
    if (key === 'House') box(135, 29, 7, 12, jade);
    if (key === 'Quiet') box(99, 36, 16, 10, glint);
  } else if (['Bean', 'Palm', 'Mark', 'Hay', 'Date'].includes(key)) {
    garden(121, 37);
    if (key === 'Date' || key === 'Palm')
      for (let j = 0; j < 7; j++) oval(118 + (j % 3) * 3, 32 + j, 2, 3, rust);
  } else if (key === 'Sky' || key === 'Wave') {
    box(98, 25, 48, 39, night);
    oval(113, 35, 6, 6, cream);
    oval(115, 33, 5, 5, night);
    for (let j = 0; j < 7; j++) gem(102 + ((13 * j) % 40), 28 + j * 4, j === step ? gold : glint);
    for (let j = 0; j < 3; j++) tile(99, 47 + j * 5, 46, 5, 9, j % 2 ? jade : sea, water, j * 3);
  } else if (key === 'Cloth' || key === 'Thread') {
    for (let j = 0; j < 4; j++) {
      box(101 + j, 28 + j * 8, 38, 14, [plum, jade, rust, red][j]);
      tile(103 + j, 30 + j * 8, 34, 6, j, [plum, jade, rust, red][j], gold);
    }
  } else if (key === 'Plate' || key === 'Loaf') {
    oval(122, 49, 22, 13, ink);
    oval(122, 48, 21, 12, sea);
    oval(122, 48, 18, 9, glint);
    oval(122, 47, 14, 7, ochre);
    oval(122, 46, 14, 6, sand);
    for (const x of [113, 119, 125]) line(x, 48, x + 4, 43, cream);
    for (const x of [115, 122, 129]) line(x + 1, 27, x, 35, ochre);
    if (key === 'Plate') {
      oval(109, 60, 5, 3, edge);
      oval(109, 59, 4, 3, gold);
    }
  } else if (key === 'Sandal') {
    for (const x of [112, 130]) {
      oval(x, 44, 7, 16, edge);
      oval(x, 43, 6, 15, ochre);
      for (const s of [-1, 1]) line(x, 33, x + 6 * s, 42, jade);
      r(x - 6, 47, 13, 5, jade);
      gem(x, 49, gold);
    }
  } else {
    box(107, 29, 21, 31, linen);
    r(109, 31, 17, 26, glint);
    for (let j = 0; j < 5; j++) r(111, 34 + 4 * j, 12 - (j % 3) * 2, 1, ochre);
    box(124, 52, 14, 10, jade);
    box(126, 49, 10, 5, ink);
    line(131, 49, 140, 26, edge);
    line(132, 49, 141, 26, ochre);
    for (let j = 0; j < 6; j++) line(134 + j, 41 - j * 2, 132 + j, 33 - j * 2, red);
    if (key === 'Dot') oval(118, 50 + (step % 4), 3, 3, plum);
  }
}
export function folio(g, { key = 'Nest', step = 0, total = 4, tint = 0, put = () => {} } = {}) {
  const t = tools(g),
    { r, box, dot, gem, oval, line, tile } = t;
  const c = colors[tint % colors.length];
  r(0, 0, plateWidth, plateHeight, darkDesk);
  for (let j = 0; j < 9; j++) {
    r(0, j * 12, plateWidth, 11, j % 2 ? oak : edge);
    for (let k = 0; k < 8; k++) r((j * 17 + k * 29) % 172, j * 12 + (k % 8), 13, 1, shade);
  }
  put('Stitched cover', 'book', 14, 9, 148, 81);
  box(14, 10, 147, 81, c);
  r(16, 88, 142, 2, gold);
  for (const s of [-1, 1])
    for (let a = 0; a < 68; a++) {
      const x = 87 + s * a,
        b = 3 + Math.floor(Math.abs(a - 32) / 7);
      r(x, b + 4, 1, 76, ink);
      r(x, b + 2, 1, 76, ochre);
      r(x, b + 3, 1, 73, linen);
      r(x, b + 1, 1, 72, sand);
      r(x, b, 1, 73, a < 4 ? linen : a < 8 ? cream : glint);
      if (a === 0 || a === 67) r(x, b, 1, 76, edge);
    }
  put('Illuminated ' + key, 'plate', 95, 18, 54, 52);
  box(95, 16, 54, 55, cream, c);
  tile(98, 18, 48, 5, 0, c, gold);
  r(99, 66, 46, 2, c);
  plate(t, key, step);
  for (const [x, y] of [
    [29, 18],
    [73, 18],
    [29, 62],
    [73, 62],
  ])
    gem(x, y, c);
  // A rosette surrounded by a changing ring of gilt page marks.
  put('Page wheel', 'ornament', 29, 17, 44, 46);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const x = 51 + Math.round(16 * Math.cos(a)),
      y = 40 + Math.round(16 * Math.sin(a));
    line(51, 40, x, y, ochre);
    oval(x, y, 5, 5, edge);
    oval(x, y, 4, 4, c);
    gem(x, y, gold);
  }
  for (const [d, z] of [
    [14, edge],
    [13, gold],
    [12, c],
    [9, cream],
    [7, c],
  ])
    oval(51, 40, d, d, z);
  for (let i = 0; i < 8; i++)
    gem(
      51 + Math.round(10 * Math.cos((i * Math.PI) / 4)),
      40 + Math.round(10 * Math.sin((i * Math.PI) / 4)),
      gold
    );
  gem(51, 40, glint);
  const count = Math.min(12, total);
  for (let i = 0; i < count; i++) {
    const a = 51 + 5 * i - Math.floor((count - 1) * 2.5);
    const here = Math.floor((step * count) / total);
    if (i <= here) gem(a, 67, i === here ? red : c);
    else dot(a, 67, ochre);
  }
  put('Silk page marker', 'ribbon', 82, 1, 5, 95);
  r(83, 1, 4, 94, red);
  r(84, 2, 1, 90, blush);
  for (let j = 0; j < 3; j++) r(83 + j, 93 - j, 1, 3, red);
  r(85, 95, 1, 1, gold);
  for (const [x, y, k] of [
    [8, 20, 'Ink pot'],
    [168, 73, 'Lantern'],
  ]) {
    oval(x, y - 1, 6, 2, deepShade);
    ornament(t, k, x, y, c);
    put(k, 'table', x - 4, y - 8, 9, 9);
  }
}
const darkDesk = ink;
