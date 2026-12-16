// The same courtyard has a different horizon and workbench for each world.
import { vista } from './horizons.js';
// Keep the back wall three squares high and the central aisle open for visits.
import { frameRect } from '../shell/looks.js';
import { draw } from '../character/tailor.js';
import { inks, swatch, ornament, tools } from '../life/pixels.js';
const {
  ink,
  night,
  charcoal,
  shade,
  deepShade,
  ray,
  violet,
  plum,
  red,
  rust,
  blush,
  gold,
  cream,
  glint,
  stone,
  linen,
  edge,
  oak,
  ochre,
  sand,
  dark,
  leaf,
  pine,
  lime,
  green,
  sea,
  air,
  water,
  jade,
} = inks;
const blues = [swatch(13), swatch(12), swatch(11), sea];
const gild = swatch(3);
export const desks = [
  { name: 'Witness', x: 46, y: 123, hit: [6, 53, 91, 77] },
  { name: 'Writing table', x: 160, y: 127, hit: [100, 50, 120, 84] },
  { name: 'Shelf', x: 264, y: 123, hit: [223, 48, 91, 84] },
  { name: 'Door', x: 160, y: 160, hit: [105, 143, 115, 49] },
];
const add = (record, name, kind, x, y, w, h, note = '') =>
  record.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
function palm(t, x, y, tall, v) {
  const { line, oval } = t;
  line(x, y, x + 1, y - tall, edge);
  line(x + 1, y, x + 2, y - tall, oak);
  for (let i = -2; i <= 2; i++) {
    const u = x + i * 4,
      vv = y - tall + Math.abs(i) * 2;
    line(x + 1, y - tall, u, vv - 5, v ? pine : jade);
    line(u, vv - 5, u + i, vv - 2, v ? pine : jade);
    line(x + 1, y - tall - 1, u, vv - 6, v ? leaf : green);
  }
  oval(x + 1, y - tall + 1, 2, 1, ochre);
}
function backdrop(t, s, f, record) {
  const { r, line, oval, dot, aureole, gem } = t;
  const { world } = s,
    port = world === 'Coast',
    frost = world === 'Mountain',
    nightfall = world === 'Home' || world === 'Palace' || world === 'Library',
    tents = world === 'Camp';
  const sky = nightfall
    ? [night, blues[0], violet, plum, blush, ochre]
    : port
      ? [blues[1], blues[2], sea, water, air, cream]
      : [sea, water, air, glint, cream, sand];
  for (let i = 0; i < 6; i++) r(0, i * 6, 320, 6, sky[i]);
  for (let i = 0; i < 52; i++) {
    const u = (i * 29) % 320,
      v = (i * 21) % 25;
    if (nightfall) dot(u, v, (f + i) % 35 === 0 ? gold : cream);
    else if (i % 3 === 0) r(u, v, 7 + (i % 6), 1, ray);
  }
  const sx = 135,
    sy = nightfall ? 14 : 18;
  aureole(sx, sy, 16, gold);
  oval(sx, sy, 7, 7, cream);
  if (nightfall) oval(sx + 3, sy - 3, 6, 6, sky[1]);
  add(record, nightfall ? 'Moon' : 'Sun', 'sky', sx - 7, sy - 7, 14, 14);
  for (let k = 0; k < 2; k++)
    for (let i = 0; i < 320; i++) {
      const h = Math.floor(
        (Math.sin(i / 14 + k) + 1) * 2 + (Math.sin(i / 23 + k * 4) + 1) * (frost ? 7 : 2)
      );
      const y = 29 + k * 6 - h;
      r(
        i,
        y,
        1,
        40 - y,
        nightfall ? [violet, blues[0]][k] : frost ? [blues[2], blues[0]][k] : [stone, ochre][k]
      );
      if (frost && h > 11) r(i, y, 1, h - 11, cream);
    }
  if (port) {
    r(0, 24, 320, 24, sea);
    for (let j = 0; j < 26; j++) {
      const u = (j * 27 + (f % 8)) % 314,
        v = 25 + ((j * 5) % 17);
      r(u, v, 7 + (j % 5), 1, j % 2 ? air : water);
    }
    for (const [a, v] of [
      [61, 32],
      [172, 35],
      [251, 33],
    ]) {
      const x = a + Math.floor(Math.sin(f / 7) * 2);
      line(x, v, x, v - 20, edge);
      for (let i = 2; i <= 16; i++)
        r(x + 1, v - 20 + i, Math.floor(i * 0.68), 1, i % 7 === 0 ? linen : cream);
      line(x - 1, v - 14, x - 7, v - 4, glint);
      r(x - 9, v - 3, 23, 2, ink);
      r(x - 7, v - 1, 18, 2, oak);
      r(x - 8, v + 1, 19, 1, water);
      add(record, 'Coasting sail', 'boats', x - 9, v - 20, 23, 22);
    }
  } else if (tents || frost) {
    r(0, 35, 320, 12, frost ? air : sand);
    for (let x = 3; x < 316; x += 35) {
      let y = 30 + (x % 4);
      for (let i = 0; i <= 11; i++)
        r(x - i, y + i, i * 2 + 1, 1, frost ? glint : i % 4 === 2 ? glint : rust);
      r(x - 9, y + 10, 19, 6, oak);
      r(x - 3, y + 11, 5, 5, ink);
    }
  } else {
    for (let i = 0; i < 320; i += 13) {
      const h = ((i * 7) % 13) + 6,
        u = i + (i % 3),
        v = 40 - h;
      const light = nightfall ? (i % 3 ? blues[0] : charcoal) : i % 3 ? sand : linen;
      if (i % 4 === 1) {
        oval(u + 5, v, 5, 5, nightfall ? blues[1] : jade);
        r(u + 5, v - 8, 1, 4, gold);
      }
      r(u, v, 11, h, light);
      r(u + 8, v, 3, h, shade);
      r(u - 1, v - 1, 13, 2, nightfall ? night : edge);
      for (let j = 0; j < 2; j++) r(u + 2 + j * 3, v + 3, 2, 3, nightfall ? gold : dark);
    }
    r(0, 39, 320, 5, nightfall ? jade : green);
    for (const x of [39, 71, 152, 192, 242, 279]) palm(t, x, 41, 13 + (x % 5), nightfall);
  }
  vista(t, s, f, record);
  const recess = nightfall ? blues[0] : jade;
  for (const center of [60, 160, 260]) {
    r(center - 49, 0, 10, 39, recess);
    r(center + 39, 0, 10, 39, recess);
    for (let i = 0; i < 24; i++) {
      const half = Math.round(37 * (1 - (i / 24) ** 2));
      for (let side of [-1, 1]) {
        const a = center + side * half;
        r(a + (side < 0 ? -51 + half : 0), 24 - i, 51 - half, 1, recess);
        r(a + (side > 0 ? 0 : -3), 24 - i, 4, 1, edge);
        dot(a, 24 - i, gold);
        dot(a + side * 2, 24 - i, cream);
      }
    }
    for (const side of [-1, 1]) {
      let x = center + side * 42 - 6;
      r(x - 2, 23, 17, 21, recess);
      r(x - 2, 23, 17, 1, gold);
      r(x + 4, 25, 7, 12, edge);
      r(x + 5, 25, 2, 12, ochre);
      r(x + 7, 25, 2, 12, gold);
      r(x + 8, 25, 1, 12, cream);
      r(x - 2, 37, 17, 3, oak);
    }
  }
  r(0, 0, 320, 3, recess);
  for (const x of [0, 100, 200, 300]) {
    r(x - 12, 0, 24, 44, ink);
    r(x - 10, 1, 20, 42, edge);
    for (let i = 0; i < 2; i++) r(x - 8 + 13 * i, 1, 2, 35, i ? oak : ochre);
    for (let j = 0; j < 4; j++) {
      gem(x, 5 + j * 9, gold);
      dot(x, 5 + j * 9, cream);
    }
  }
  r(0, 39, 320, 10, edge);
  r(0, 39, 320, 2, ochre);
  r(0, 40, 320, 1, cream);
  for (let i = 0; i < 320; i += 8) {
    r(i + 2, 42, 5, 4, recess);
    gem(i + 4, 44, port ? air : gold);
  }
  r(0, 47, 320, 1, oak);
  add(record, 'Three arched bays', 'architecture', 0, 0, 320, 49, world);
}
function floor(t, s, record) {
  const { r, box, dot, line, gem, tile } = t;
  const accent = s.world === 'Coast' ? blues[1] : s.world === 'Home' ? plum : jade;
  const c = s.world === 'Coast' ? jade : s.world === 'Home' ? blues[0] : red;
  r(0, 49, 320, 143, oak);
  for (let i = 0; i < 18; i++)
    for (let j = -1; j < 10; j++) {
      const x = j * 32 + (i % 2) * 16,
        y = 49 + i * 8,
        k = (i * 11 + j * 5 + 76) % 7;
      r(x, y, 31, 7, k < 3 ? sand : ochre);
      r(x, y, 31, 1, ray);
      if (k < 4) r(x + 3 + k * 4, y + 2 + k, 7, 1, shade);
      if (k > 4) dot(x + 5, y + 4, ray);
    }
  r(0, 49, 320, 6, shade);
  r(0, 49, 320, 2, deepShade);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 38; j++) r(32 + 100 * i + Math.floor(j / 2), 49 + j, 57 - (j % 3), 1, ray);
  for (const x of [0, 312]) r(x, 49, 8, 143, edge);
  for (const [x, y, w, h] of [
    [12, 62, 80, 68],
    [101, 62, 118, 80],
    [228, 62, 80, 68],
    [135, 136, 50, 56],
  ]) {
    box(x, y, w, h, c);
    r(x + 3, y + 3, w - 6, h - 6, accent);
    for (const u of [x + 4, x + w - 9])
      for (let j = y + 5; j < y + h - 3; j += 6) {
        gem(u + 2, j, cream);
        dot(u + 2, j, c);
      }
    for (const v of [y + 5, y + h - 7])
      for (let j = x + 11; j < x + w - 10; j += 6) dot(j, v, cream);
    for (let i = 0; i < 10; i++) {
      const u = x + 11 + ((i * 7) % (w - 22)),
        v = y + 10 + ((i * 9) % (h - 21));
      gem(u, v, ray);
    }
    for (let k = 0; k < 3; k++) {
      let u = x + w / 2,
        v = y + h / 2 + (k - 1) * 12;
      for (let j = -6; j < 7; j++)
        r(u - 6 + Math.abs(j), v + j, 13 - Math.abs(j) * 2, 1, k === 1 ? c : ray);
      gem(u, v, k === 1 ? gold : cream);
    }
    add(record, 'Woven runner', 'textile', x, y, w, h);
  }
  tile(0, 184, 127, 8, 0, c, ochre);
  tile(193, 184, 127, 8, 0, c, ochre);
  for (const x of [0, 193]) {
    r(x, 178, 127, 6, ink);
    r(x, 179, 127, 2, ochre);
    r(x, 179, 127, 1, cream);
  }
  line(130, 185, 190, 185, cream);
  r(129, 186, 63, 6, edge);
  r(132, 188, 57, 1, sand);
  add(record, 'Threshold', 'exit', 128, 179, 64, 13);
  r(0, 192, 320, 32, night);
  for (let i = 0; i < 6; i++) {
    const y = 191 + i * 5;
    r(128 - i * 3, y, 64 + i * 6, 5, edge);
    r(127 - i * 3, y, 66 + i * 6, 3, ochre);
    r(127 - i * 3, y, 66 + i * 6, 1, sand);
    r(146 - i, y, 28 + i * 2, 5, c);
    r(146 - i, y, 28 + i * 2, 3, accent);
    r(146 - i, y, 1, 5, gold);
    r(174 + i, y, 1, 5, gold);
  }
  add(record, 'Carpeted steps', 'stair', 112, 191, 96, 32);
}
function pot(t, x, y, record) {
  const { box, r, oval } = t;
  oval(x + 2, y, 12, 3, shade);
  box(x - 6, y - 10, 13, 10, jade);
  box(x - 8, y - 12, 17, 4, sea);
  r(x - 4, y - 5, 9, 1, water);
  for (let i = -2; i <= 2; i++) {
    let u = x + i * 4,
      v = y - 22 + (i % 2) * 4;
    t.line(x, y - 11, u, v, pine);
    oval(u, v, 6, 7, pine);
    oval(u, v - 2, 5, 5, leaf);
    oval(u - 1, v - 4, 4, 3, green);
    t.gem(u - 1, v - 3, i % 2 ? blush : lime);
  }
  add(record, 'Citrus', 'tree', x - 14, y - 34, 29, 35);
}
function light(t, x, y, f, record) {
  const { r, box, gem, aureole } = t;
  r(x, 0, 1, y, ink);
  for (let i = 1; i < y; i += 4) r(x - 1, i, 3, 1, ochre);
  box(x - 5, y, 11, 14, oak);
  r(x - 3, y + 3, 7, 8, gold);
  r(x - 2, y + 3, 3, 7, cream);
  box(x - 6, y - 1, 13, 4, ochre);
  r(x - 5, y, 10, 1, gold);
  r(x - 6, y + 10, 13, 2, ink);
  gem(x, y + 14, gold);
  aureole(x, y + 7, 14 + ((f + x) % 9 === 1 ? 1 : 0), gold);
  add(record, 'Hanging light', 'lamp', x - 6, y - 1, 13, 16);
}
function table(t, x, y, w, top, record, items = []) {
  const { box, r, dot } = t;
  r(x + 5, y + 6, w, 19, shade);
  r(x + 2, y + 14, w - 3, 8, deepShade);
  for (const u of [x + 2, x + w - 7]) {
    box(u, y + 7, 5, 15, edge);
    r(u, y + 17, 5, 1, ochre);
  }
  box(x + 1, y + 11, w - 2, 7, oak);
  r(x + 2, y + 11, w - 4, 3, deepShade);
  for (let j = 0; j < 3; j++) dot(x + Math.floor(w / 2) + j * 3 - 3, y + 15, gold);
  box(x - 1, y, w + 2, 14, top);
  r(x, y + 12, w, 1, edge);
  r(x + 1, y + 10, w - 2, 1, sand);
  add(record, 'Cedar table', 'bench', x - 1, y, w + 2, 22);
  for (const [name, off, colour = jade] of items) {
    ornament(t, name, x + off, y + 8, colour);
    add(record, name, 'prop', x + off - 4, y - 2, 9, 10);
  }
}
function cabinet(t, x, y, count, record) {
  const { box, r, dot } = t;
  const books = [red, jade, gild, blues[2], plum, leaf, ochre];
  box(x, y, 37, 41, edge);
  box(x - 2, y - 3, 41, 6, oak);
  r(x, y, 37, 1, gold);
  for (let i = 0; i < 3; i++) {
    const v = y + 4 + i * 11;
    r(x + 3, v, 31, 9, ink);
    for (let j = 0; j < 6; j++) {
      const n = i * 6 + j,
        u = x + 4 + j * 5,
        height = 5 + ((n * 7 + x) % 4);
      const colour = n < count ? books[(j + 2 * i) % 7] : i === 2 ? oak : charcoal;
      r(u, v + 9 - height, 4, height, colour);
      r(u, v + 10 - height, 3, 1, n < count ? cream : stone);
      r(u, v + 8, 3, 1, shade);
      if (n < count) dot(u + 1, v + 7, gold);
    }
    r(x + 2, v + 9, 33, 1, ochre);
  }
  r(x + 2, y + 41, 36, 2, shade);
  add(record, 'Bound pages', 'bookcase', x - 2, y - 3, 41, 46, count + ' volumes');
}
function page(t, x, y, colour, columns = 2) {
  const { box, r, dot } = t;
  box(x - 1, y, columns * 9 + 2, 13, colour);
  for (let i = 0; i < columns; i++) {
    const u = x + i * 9;
    r(u, y + 1, 8, 10, cream);
    r(u, y + 1, 8, 1, glint);
    r(u + 2, y + 3, 4, 1, colour);
    for (let j = 0; j < 3; j++) r(u + 1 + (j % 2), y + 5 + j * 2, 5 - (j % 2), 1, stone);
  }
  dot(x + 8, y + 12, gold);
}
function stand(t, x, y, record, s) {
  const { r, box, line, dot } = t;
  r(x + 5, y + 15, 43, 12, shade);
  for (const u of [x + 2, x + 33]) box(u, y + 3, 5, 24, edge);
  box(x, y, 40, 22, oak);
  box(x + 2, y + 2, 36, 17, s.form === 'news' ? pine : linen);
  if (s.form === 'news') {
    for (let i = 0; i < 5; i++)
      r(x + 6 + (i % 2) * 2, y + 5 + i * 2, 13 - ((2 * i) % 4), 1, i === 0 ? gold : cream);
    line(x + 26, y + 4, x + 26, y + 12, glint);
    r(x + 22, y + 12, 13, 1, cream);
    r(x + 23, y + 13, 11, 1, cream);
    for (let j = 0; j < 6; j++) r(x + 27, y + 5 + j, j, 1, cream);
  } else {
    for (const u of [x + 5, x + 15, x + 25]) {
      const d = u - x;
      r(u, y + 4, 8, d === 15 ? 10 : 12, glint);
      dot(u + 3, y + 4, red);
      for (let j = 0; j < 3; j++) r(u + 1, y + 6 + j * 2, 6 - j, 1, stone);
    }
  }
  r(x, y + 19, 40, 1, ochre);
  r(x + 23, y + 18, 5, 1, cream);
  add(record, s.form === 'news' ? 'Harbour notice' : 'Drafts', 'noticeboard', x, y, 40, 27);
}
function press(t, x, y, record) {
  const { box, r, line } = t;
  for (const u of [x, x + 28]) box(u, y + 5, 4, 26, oak);
  box(x - 1, y + 5, 34, 5, ochre);
  box(x + 13, y + 1, 6, 19, charcoal);
  for (let v = 10; v < 19; v += 3) line(x + 14, y + v + 1, x + 17, y + v, stone);
  box(x + 4, y + 18, 24, 4, oak);
  box(x + 4, y + 24, 24, 4, ochre);
  r(x + 8, y + 22, 15, 2, cream);
  box(x + 1, y + 1, 28, 3, oak);
  box(x + 13, y - 1, 6, 5, edge);
  add(record, 'Book press', 'binding', x - 1, y - 1, 34, 32);
}
function stage(t, x, y, s, record) {
  const { box, r, line, gem } = t;
  r(x + 2, y + 15, 74, 12, shade);
  box(x, y, 72, 24, ochre);
  r(x + 1, y + 4, 70, 16, oak);
  box(x + 4, y + 3, 64, 13, s.form === 'news' ? jade : s.form === 'play' ? red : plum);
  for (const u of [x + 4, x + 66]) r(u, y + 4, 2, 11, gold);
  const completed = Math.min(8, s.page ?? 0);
  for (let i = 0; i < 8; i++) {
    const u = x + 15 + i * 6;
    if (i < completed) {
      r(u, y + 19, 4, 6, cream);
      r(u + 1, y + 20, 2, 3, gold);
    } else r(u, y + 19, 4, 2, dark);
  }
  page(t, x + 27, y + 1, s.form === 'news' ? blues[2] : red);
  for (const [name, off] of [
    ['Ink pot', 49],
    ['Candle', 10],
    ['Scroll', 18],
    ['Book', 59],
  ]) {
    ornament(t, name, x + off, y + 10, red);
    add(record, name, 'prop', x + off - 4, y, 9, 11);
  }
  line(x + 49, y + 5, x + 54, y - 5, glint);
  line(x + 51, y + 1, x + 56, y - 6, cream);
  gem(x + 10, y, cream);
  t.aureole(x + 10, y, 8, gold);
  add(record, 'Paper, pen and page markers', 'writing desk', x, y, 72, 25);
}
function arc(t, x, y, record) {
  const { box, r, gem } = t;
  box(x - 2, y - 3, 35, 32, edge);
  for (let j = 0; j < 3; j++) {
    const v = y + j * 9;
    box(x, v, 31, 9, oak);
    for (let i = 0; i < 3; i++) {
      const u = x + 1 + i * 10;
      r(u, v + 1, 9, 7, i % 2 ? sand : ochre);
      gem(u + 4, v + 4, edge);
    }
  }
  add(record, 'Nine pigeonholes', 'sorting drawers', x - 2, y - 3, 35, 32);
}
function curtain(t, record) {
  const { r, oval, line, gem } = t;
  for (let side of [-1, 1]) {
    const x = 160 + side * 58;
    for (let i = 0; i < 95; i++) {
      const width = 21 - Math.floor(Math.sin((i / 96) * Math.PI) * 14);
      for (let n = 0; n < width; n++) r(x - side * n, i, 1, 1, [ink, plum, red, rust, red][n % 5]);
    }
    r(x - 6, 55, 13, 4, gold);
    line(x, 55, x + side * 6, 69, ochre);
    gem(x + side * 6, 69, gold);
  }
  for (let i = 0; i < 5; i++) {
    const x = 112 + i * 24;
    oval(x, 0, 15, 10, gold);
    oval(x, -2, 15, 10, plum);
    gem(x, 11, gold);
  }
  add(record, 'Curtain tied back', 'theatre', 100, 0, 120, 95);
}
function cast(g, t, people, record, x, y, row, dir, step = 0, fit = null, player = false) {
  t.oval(x + 1, y, 8, 2, shade);
  if (fit) draw(g, fit, x - 8, y - 22, dir, step);
  else if (people) {
    const p = frameRect(row, dir, step);
    g.drawImage(people, p.x, p.y, 16, 24, x - 8, y - 22, 16, 24);
  }
  add(record, player ? 'Writer' : 'Reader', 'person', x - 8, y - 22, 16, 24);
}
function marker(t, x, y, f) {
  if (y < 144) {
    x += 15;
    y += 15;
  }
  const { box, r, line } = t;
  const v = y - 32 - (f % 8 < 4 ? 1 : 0);
  box(x - 8, v - 7, 17, 11, glint);
  r(x - 7, v - 6, 15, 8, glint);
  for (let i = 0; i < 4; i++) {
    r(x - 3 + i, v + 3 + i, 7 - i * 2, 1, ink);
    if (i < 3) r(x - 2 + i, v + 3 + i, 5 - i * 2, 1, glint);
  }
  line(x - 3, v + 1, x + 2, v - 4, red);
  line(x - 2, v + 1, x + 3, v - 4, red);
  r(x - 4, v + 1, 2, 1, ink);
}
export function paintAtelier(g, people, s, f = 0) {
  const t = tools(g),
    record = [];
  backdrop(t, s, f, record);
  floor(t, s, record);
  if (s.form === 'play') curtain(t, record);
  for (const x of [17, 82, 221, 298]) light(t, x, x % 2 ? 13 : 19, f, record);
  if (s.form === 'news') {
    arc(t, 15, 33, record);
    stand(t, 244, 49, record, s);
  } else {
    cabinet(t, 15, 21, 17, record);
    cabinet(t, 268, 21, Math.max(2, s.bound || 0), record);
  }
  pot(t, 78, 68, record);
  pot(t, 235, 69, record);
  const guest = s.guest ?? (s.form === 'news' ? 61 : s.form === 'visitor' ? 33 : 50);
  cast(g, t, people, record, 46, 82, guest, 'down');
  table(t, 27, 81, 41, s.form === 'news' ? sea : s.form === 'visitor' ? leaf : rust, record, [
    ['Teacup', 7],
    ['Letter', 20],
    ['Blue vase', 33],
  ]);
  if (s.form === 'news') {
    table(t, 248, 82, 42, ochre, record, [
      ['Shell', 8],
      ['Letter', 17],
      ['Ink pot', 27],
      ['Scroll', 35],
    ]);
  } else {
    table(t, 248, 82, 42, sand, record, [['Thread', 37]]);
    press(t, 250, 59, record);
  }
  if (s.page > 0 || s.form === 'play') cast(g, t, people, record, 160, 82, s.reader ?? 29, 'down');
  stage(t, 124, 80, s, record);
  stand(t, 68, 144, record, { ...s, form: 'board' });
  table(t, 217, 153, 43, ochre, record, [
    ['Coffee pot', 7],
    ['Date plate', 21],
    ['Teacup', 33],
  ]);
  for (const [x, y] of [
    [24, 153],
    [282, 153],
  ]) {
    t.box(x, y, 17, 14, edge);
    t.box(x - 1, y - 2, 17, 14, plum);
    t.gem(x + 7, y + 5, gold);
    add(record, 'Reading cushion', 'seat', x - 1, y - 2, 18, 16);
  }
  const pt = desks[s.target ?? 3];
  const x = Math.round(s.x ?? pt.x),
    y = Math.round(s.y ?? pt.y);
  cast(g, t, people, record, x, y, s.look ?? 0, s.dir || 'up', s.step || 0, s.fit, true);
  for (const [u, v] of [
    [0, 189],
    [220, 189],
  ]) {
    t.r(u, v, 100, 30, charcoal);
    t.r(u, v + 4, 100, 20, ink);
    for (let i = 0; i < 16; i++) {
      const x = u + 2 + i * 6,
        y = v + 21,
        h = 7 + ((i * 7 + u) % 9);
      t.r(x, y - h, 5, h, [red, leaf, plum, jade, blues[1], ochre][(i + u) % 6]);
      t.r(x + 1, y - h + 2, 3, 2, i % 4 === 0 ? gold : cream);
      t.r(x + 1, y - 2, 3, 1, stone);
    }
    t.r(u, v + 22, 100, 3, oak);
    t.r(u, v + 22, 100, 1, sand);
    add(record, 'Reading copies', 'bookcase', u, v + 4, 100, 26);
  }
  for (const u of [106, 214]) {
    t.box(u - 5, 183, 11, 28, oak);
    t.r(u - 4, 187, 9, 1, sand);
    t.box(u - 7, 180, 15, 6, ochre);
    ornament(t, 'Lantern', u, 183, sea);
    t.aureole(u, 179, 12, gold);
    add(record, 'Stair light', 'lamp', u - 7, 170, 15, 41);
  }
  if (!s.walking) marker(t, x, y, f);
  return record;
}
