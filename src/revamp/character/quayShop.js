// Surfaces use a bottom-centre anchor. The 16 x 24 merchant stands
// behind a 38 pixel counter, with 3 to 9 pixel goods set on its top.
import { inks, ornament, swatch } from '../life/pixels.js';
import { model } from './atelier.js';
import { familyFit } from './finishes.js';
import { outfit } from './tailor.js';
import { ports } from './quays.js';
const {
  ink,
  night,
  oak,
  sand,
  edge,
  cream,
  glint,
  gold,
  ochre,
  linen,
  stone,
  shade,
  deepShade,
  water,
  sea,
  pine,
  jade,
  leaf,
  green,
  lime,
  plum,
  rust,
  red,
  blush,
  light,
} = inks;
export const colours = [
  [swatch(13), night, swatch(11), cream],
  [sea, jade, water, linen],
  [leaf, pine, green, cream],
  [plum, swatch(17), blush, linen],
  [rust, red, sand, cream],
  [swatch(12), night, swatch(10), linen],
];
export function article(t, key, x, y, tint = jade) {
  const { box, r, dot, gem, line, oval } = t;
  const ornaments = {
    kitab: 'Book',
    misbah: 'Lantern',
    jarra: 'Blue vase',
    nabta: 'Leaf pot',
    tamr: 'Date plate',
    khubz: 'Loaf',
    risala: 'Letter',
    suf: 'Thread',
    shiraa: 'Cloth roll',
  };
  if (ornaments[key]) {
    ornament(t, ornaments[key], x, y, tint);
    return;
  }
  if (['daftar', 'kharita', 'rasm', 'waraqa'].includes(key)) {
    box(x - 3, y - 7, 7, 7, key === 'daftar' ? tint : cream);
    if (key === 'daftar') {
      r(x - 2, y - 6, 1, 5, edge);
      r(x - 1, y - 5, 3, 1, glint);
    } else if (key === 'waraqa') {
      for (let j = 2; j < 6; j += 2) r(x - 2, y - j, 4, 1, stone);
      dot(x + 2, y - 2, rust);
    } else if (key === 'kharita') {
      line(x - 2, y - 2, x + 1, y - 5, sea);
      dot(x + 2, y - 6, red);
      dot(x - 1, y - 5, leaf);
    } else {
      line(x - 2, y - 3, x, y - 5, tint);
      line(x, y - 5, x + 2, y - 2, edge);
    }
  } else if (key === 'siniyya') {
    r(x - 4, y - 2, 9, 2, edge);
    r(x - 3, y - 2, 7, 1, gold);
    r(x - 2, y - 3, 5, 1, sand);
  } else if (key === 'salla' || key === 'tuffah') {
    if (key === 'salla') {
      box(x - 3, y - 7, 7, 6, ochre);
      r(x - 2, y - 6, 5, 2, edge);
    }
    box(x - 4, y - 4, 9, 4, sand);
    for (let i = 0; i < 3; i++) {
      dot(x - 2 + i * 2, y - 2, oak);
      if (key === 'tuffah') {
        gem(x - 2 + i * 2, y - 4 - (i % 2), red);
        dot(x - 2 + i * 2, y - 5 - (i % 2), green);
      }
    }
  } else if (key === 'tard' || key === 'ruqaa') {
    box(x - 4, y - 6, 9, 6, key === 'tard' ? ochre : swatch(14));
    r(x - 3, y - 4, 7, 1, key === 'tard' ? cream : blush);
    if (key === 'tard') r(x, y - 5, 1, 4, cream);
    else for (let i = 0; i < 4; i++) dot(x - 3 + 2 * i, y - 2, light);
  } else if (key === 'habl') {
    for (let j = 2; j < 6; j += 2) {
      oval(x, y - j, 4, 2, edge);
      oval(x, y - j, 3, 1, sand);
      r(x - 1, y - j, 3, 1, oak);
    }
    line(x - 2, y - 5, x + 1, y - 1, cream);
  } else if (key === 'qamh') {
    for (let i = -1; i <= 1; i++) {
      line(x + i, y - 1, x + 3 * i, y - 7, edge);
      gem(x + 3 * i, y - 7, gold);
      dot(x + 3 * i, y - 8, cream);
      dot(x + 2 * i, y - 5, gold);
    }
    r(x - 2, y - 3, 5, 1, rust);
  } else if (key === 'tin' || key === 'khashab') {
    for (let i = 0; i < 2; i++) {
      box(x - 4 + i, y - 3 - 2 * i, 9 - 2 * i, 3, key === 'tin' ? rust : ochre);
      r(x - 2 + i, y - 2 - 2 * i, 3, 1, key === 'tin' ? sand : cream);
    }
  } else if (key === 'milh') {
    box(x - 3, y - 6, 7, 6, stone);
    r(x - 2, y - 7, 5, 3, cream);
    r(x - 1, y - 8, 3, 2, glint);
    r(x - 2, y - 3, 5, 1, linen);
  } else if (key === 'haqiba') {
    box(x - 2, y - 8, 5, 5, sand);
    box(x - 4, y - 6, 9, 6, oak);
    r(x - 3, y - 4, 7, 1, ochre);
    dot(x, y - 4, gold);
  }
}
export function bracket(t, x, y, after = false) {
  const { r, box, dot, aureole } = t;
  r(x, y - 6, 1, 4, edge);
  box(x - 3, y - 5, 7, 8, after ? gold : sand, edge);
  r(x - 2, y - 4, 2, 5, glint);
  r(x + 1, y - 4, 2, 5, light);
  r(x - 3, y - 5, 7, 1, ochre);
  dot(x, y + 3, gold);
  if (after) aureole(x, y - 2, 10, light);
}
export function roof(t, x, y, quarter, variant, frame) {
  const { box, r, line, dot, gem, oval } = t;
  const [base, fold, lit, trim] = colours[quarter];
  // Each style bears on the top rail 34 pixels below the roofline.
  if (quarter === 0 || quarter === 1) {
    const peak = variant % 2 ? 4 : 1;
    r(x - 1, y, 3, 12, edge);
    r(x, y, 1, 9, gold);
    gem(x, y + 2, gold);
    for (let j = 0; j < 20; j++) {
      const w = 2 + Math.round((21 + peak) * Math.sqrt(j / 19));
      r(x - w - 1, y + 6 + j, 2 * w + 3, 1, ink);
      r(x - w, y + 6 + j, 2 * w + 1, 1, base);
      r(x - w + 1, y + 6 + j, Math.floor(w / 3) + 1, 1, lit);
      r(x + w - Math.floor(w / 3), y + 6 + j, Math.floor(w / 3), 1, fold);
      for (const n of [-1, 1]) dot(x + Math.round(w * n * 0.5), y + 6 + j, n === 1 ? fold : trim);
      if (!(j % 5)) dot(x - 1, y + 6 + j, gold);
    }
    for (const sign of [-1, 1]) {
      const a = x + 29 * sign;
      box(a - 6, y + 12, 13, 17, trim);
      box(a - 7, y + 11, 15, 5, base);
      for (let d = -1; d <= 1; d++) r(a - 1 + d * 5, y + 8, 3, 4, edge);
      r(a - 2, y + 18, 5, 9, fold);
      r(a - 1, y + 18, 2, 8, lit);
    }
    box(x - 36, y + 24, 73, 9, base);
    for (let i = -32; i <= 32; i += 4) gem(x + i, y + 29, i % 8 ? lit : trim);
    r(x - 34, y + 26, 69, 1, gold);
  } else if (quarter === 2) {
    for (let d = -30; d <= 30; d += 10) box(x + d - 1, y + 7, 4, 27, oak);
    for (let j = 10; j < 32; j += 6) box(x - 37, y + j, 75, 4, ochre);
    for (let i = -30; i <= 30; i += 5) {
      const v = (i + 30) * 7 + variant;
      const p = y + 10 + (v % 4),
        a = x + i;
      oval(a, p, 7, 6, pine);
      oval(a, p - 3, 6, 5, leaf);
      oval(a - 2, p - 5, 3, 2, green);
      r(a, p + 3, 1, 8 + (v % 7), leaf);
      for (let d = 1; d < 5; d++) {
        const u = a + (d % 2 ? 1 : -1) + (frame % 9 === 0 ? 1 : 0);
        oval(u, p + 2 * d, 2, 1, d % 2 ? leaf : green);
      }
      if (v % 3) gem(a, p + 10, v % 2 ? gold : blush);
    }
    r(x - 36, y + 31, 73, 2, pine);
    r(x - 35, y + 31, 71, 1, lime);
  } else if (quarter === 3) {
    box(x - 32, y + 4, 65, 8, ochre);
    for (let j = 0; j < 16; j++) {
      const w = 30 + Math.floor(j / 2);
      r(x - w, y + 10 + j, w * 2 + 1, 1, fold);
      for (let i = 0; i < 9; i++) {
        const s = x - w + 1 + Math.round((i * 2 * w) / 9);
        r(s, y + 10 + j, Math.floor((2 * w) / 9), 1, i % 2 ? trim : base);
        dot(s + 1, y + 10 + j, i % 2 ? glint : lit);
      }
    }
    for (let i = 0; i < 9; i++) {
      const u = x - 36 + i * 8;
      const c = i % 2 ? trim : base;
      box(u, y + 25, 9, 8, c, fold);
      r(u + 2, y + 32, 5, 2, c);
      r(u + 3, y + 34, 3, 1, gold);
      r(u + 1, y + 30, 7, 1, gold);
    }
  } else if (quarter === 4) {
    for (let j = 0; j < 18; j++) {
      const w = 4 + j * 2;
      r(x - w, y + 3 + j, w * 2, 1, ink);
      r(x - w + 2, y + 3 + j, 2 * w - 4, 1, j % 4 ? base : fold);
      dot(x - w + 1, y + 3 + j, lit);
    }
    box(x - 36, y + 21, 73, 12, oak);
    for (let i = -31; i <= 31; i += 6) r(x + i, y + 23, 2, 8, ochre);
    oval(x, y + 19, 11, 11, ink);
    oval(x, y + 19, 10, 10, gold);
    oval(x, y + 19, 8, 8, trim);
    line(x, y + 19, x, y + 13, edge);
    line(x, y + 19, x + 4, y + 20, ink);
    gem(x, y + 19, red);
  } else {
    for (const direction of [-1, 1]) {
      const a = x + 24 * direction;
      r(a - 1, y + 1, 3, 32, edge);
      line(a, y + 7, x, y + 18, oak);
      for (let i = 0; i < 6; i++)
        r(a + i + 1, y + 1 + Math.floor(i / 3), 1, 4 - (i % 2), i % 2 ? lit : base);
    }
    for (let j = 0; j < 17; j++) {
      const w = 24 + Math.floor(j * 0.75);
      r(x - w - 1, y + 10 + j, 2 * w + 3, 1, ink);
      r(x - w, y + 10 + j, 2 * w + 1, 1, j % 4 ? base : fold);
      for (let d = -3; d <= 3; d++)
        dot(x + Math.round((w * d) / 4), y + 10 + j, j % 4 ? lit : trim);
    }
    box(x - 37, y + 27, 75, 6, lit);
    r(x - 34, y + 30, 69, 1, trim);
  }
}
export function stall(g, t, o, x, y, frame, after) {
  const { r, box, gem, shadow, dot } = t;
  const q = o.quarter;
  const [base, fold, lit, trim] = colours[q],
    j = ports.indexOf(o.id) % 4;
  const top = y - 79,
    w = swatch((o.id + q * 4) % 17);
  shadow(x - 36, y - 4, 72, 5);
  box(x - 35, top + 23, 71, 54, trim);
  r(x - 33, top + 26, 67, 46, edge);
  r(x - 32, top + 31, 65, 38, oak);
  r(x - 26, top + 34, 53, 28, deepShade);
  r(x - 31, top + 33, 63, 8, shade);
  for (const n of [-1, 1]) {
    const a = x + 30 * n;
    box(a - 4, top + 30, 9, 46, base);
    r(a - 3, top + 30, 2, 44, lit);
    r(a + 2, top + 32, 1, 42, fold);
    box(a - 5, top + 70, 11, 7, ochre);
    box(a - 5, top + 35, 11, 4, gold);
    for (let i = 0; i < 3; i++) gem(a, top + 43 + 7 * i, trim);
    const u = x + 19 * n;
    if ((q + j + Number(n === 1)) % 3 === 0) {
      box(u - 6, top + 33, 13, 32, edge);
      t.tile(u - 5, top + 34, 11, 29, o.id % 10, w, trim);
      r(u - 5, top + 64, 11, 1, cream);
    } else {
      for (let i = 0; i < 2; i++) {
        const yy = top + 47 + i * 12;
        box(u - 6, yy, 13, 4, ochre);
        if (i === 0) article(t, o.name, u, yy, w);
        else
          ornament(t, ['Letter', 'Ink pot', 'Leaf pot', 'Thread', 'Teapot', 'Shell'][q], u, yy, w);
      }
    }
    if (!after && n === (j % 2 ? 1 : -1)) bracket(t, x + 10 * n, top + 38, false);
  }
  roof(t, x, top, q, j, frame);
  r(x - 6, top + 35, 13, 3, gold);
  dot(x, top + 36, glint);
  const person = familyFit({ ...outfit((o.id * 3) % 8), skin: (o.id + q) % 7 }, o.id);
  const gesture = (frame + o.id * 5) % 51,
    face = gesture === 7 ? (j % 2 ? 'left' : 'right') : 'down';
  model(
    g,
    { ...person, idle: 1, stance: 0, pack: 0 },
    x - 8,
    y - 36,
    face,
    0,
    'idle',
    Math.floor(gesture / 3) % 4
  );
  for (const a of [-17, 13]) box(x + a, y - 10, 5, 10, oak);
  box(x - 19, y - 16, 39, 12, sand);
  r(x - 17, y - 13, 35, 4, ochre);
  r(x - 17, y - 8, 35, 2, oak);
  t.tile(x - 6, y - 9, 13, 7, (j + q) % 10, w, trim);
  article(t, o.name, x - 10, y - 11, w);
  if (j % 2) article(t, o.name, x + 9, y - 12, lit);
  else
    ornament(
      t,
      ['Ink pot', 'Water jug', 'Fruit bowl', 'Thread', 'Scroll', 'Cloth roll'][q],
      x + 10,
      y - 12,
      w
    );
  r(x - 11, y - 3, 3, 1, gold);
  r(x + 9, y - 3, 3, 1, gold);
}
