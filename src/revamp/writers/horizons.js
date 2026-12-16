// Small moving details seen beyond the arches of the visiting room.
import { inks, swatch } from '../life/pixels.js';
const {
  gold,
  sand,
  oak,
  edge,
  green,
  leaf,
  ink,
  pine,
  night,
  glint,
  ochre,
  lime,
  jade,
  sea,
  water,
  cream,
  blush,
  red,
  shade,
  air,
  plum,
} = inks;
function silhouette(t, x, y) {
  const { r, line, oval, dot, gem } = t;
  r(x - 5, y + 2, 11, 24, night);
  r(x - 4, y + 2, 8, 24, swatch(13));
  r(x - 4, y + 2, 2, 24, swatch(11));
  for (let j = 0; j < 3; j++) {
    const v = y + 3 + j * 7;
    r(x - 6, v, 13, 2, night);
    r(x - 5, v, 11, 1, cream);
    r(x - 1, v + 2, 2, 3, gold);
    dot(x, v + 2, glint);
  }
  oval(x, y, 4, 4, swatch(12));
  line(x - 3, y, x - 1, y - 4, sea);
  r(x - 4, y + 1, 9, 1, gold);
  gem(x, y - 5, gold);
}
export function vista(t, s, f, record) {
  const { r, line, dot, oval, gem, box } = t;
  const mark = (name, x, y, w, h) =>
    record.push({ name, kind: 'view', x: x / 16, y: y / 16, w: w / 16, h: h / 16, note: s.world });
  const part = (k, x, y) => {
    r(x - 2, y, 4, 4, k);
    dot(x - 1, y, cream);
  };
  if (s.world === 'Palace') {
    for (const x of [51, 69, 251, 269]) silhouette(t, x, 14);
    for (const x of [60, 260]) {
      r(x - 6, 24, 12, 14, night);
      oval(x, 24, 5, 6, gold);
      oval(x, 25, 4, 6, swatch(12));
      r(x - 3, 25, 7, 12, swatch(12));
      r(x - 1, 25, 3, 12, gold);
      dot(x, 24, cream);
      line(x - 16, 35, x + 16, 35, sea);
    }
    for (let k = 0; k < 2; k++) mark('Twin palace towers', 43 + k * 200, 9, 34, 28);
    for (let i = 0; i < 4; i++) {
      const x = 142 + i * 10,
        y = 23 + ((i + f) % 7);
      r(x - 1, y, 3, 4, blush);
      r(x, y + 1, 1, 2, gold);
      t.aureole(x, y, 4, gold);
    }
  } else if (s.world === 'Farmland') {
    for (let i = 0; i < 3; i++) {
      const x = 27 + i * 100;
      for (let j = 0; j < 7; j++)
        r(x, 25 + j * 2, 67, 2, [green, pine, leaf, lime, ochre][(j + i) % 5]);
      for (let j = 0; j < 5; j++) line(x + 26 + j * 4, 25, x + j * 14, 38, sand);
      for (let j = 0; j < 4; j++) {
        const u = x + 8 + j * 16 + i,
          v = 25 + (j % 2) * 4;
        r(u, v - 2, 1, 7, edge);
        oval(u, v - 4, 6, 5, pine);
        oval(u - 1, v - 6, 5, 4, leaf);
        line(u - 5, v - 7, u, v - 9, green);
        dot(u - 1, v - 6, blush);
        dot(u + 2, v - 4, gold);
      }
      mark('Orchard terraces', x, 15, 67, 23);
    }
    r(149, 31, 19, 4, water);
    r(149, 32, 19, 1, air);
    const x = 159,
      y = 28;
    for (let i = 0; i < 10; i++) {
      const a = (i * 2 * Math.PI) / 10 + f / 19,
        u = x + Math.round(Math.sin(a) * 7),
        v = y + Math.round(Math.cos(a) * 7);
      line(x, y, u, v, edge);
      part(ochre, u, v);
    }
    gem(x, y, gold);
    mark('Water wheel', 150, 20, 18, 18);
  } else if (s.world === 'Marketplace') {
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 3; k++) {
        const x = 35 + j * 100 + 17 * k,
          y = 22 + ((j + k) % 2) * 4;
        box(x, y, 17, 13, edge);
        r(x + 1, y + 3, 15, 7, ink);
        for (let i = 0; i < 5; i++) {
          r(x - 1 + i * 4, y - 2, 4, 6, i % 2 ? cream : [red, jade, plum][(k + j) % 3]);
          r(x + i * 4, y + 3, 2, 2, shade);
        }
        for (let i = 0; i < 4; i++)
          part([leaf, blush, gold, ochre][(k + i) % 4], x + 3 + i * 3, y + 6);
        mark('Produce awning', x - 1, y - 2, 20, 15);
      }
  } else if (s.world === 'Library') {
    for (const x of [36, 236]) {
      box(x, 18, 48, 20, edge);
      for (let j = 0; j < 2; j++) {
        const v = 20 + 9 * j;
        r(x + 2, v, 44, 7, ink);
        for (let i = 0; i < 14; i++) {
          const h = 4 + ((i + j) % 4),
            u = x + 3 + i * 3;
          r(u, v + 7 - h, 2, h, [plum, red, gold, jade, sand][(j + i) % 5]);
          dot(u, v + 8 - h, cream);
        }
      }
      for (let u = 0; u < 2; u++) line(x + 30 + u * 6, 16, x + 24 + u * 6, 38, ochre);
      for (let v = 0; v < 5; v++) line(x + 29 - v, 19 + 4 * v, x + 34 - v, 19 + 4 * v, cream);
      mark('Upper gallery and ladder', x, 16, 49, 23);
    }
    const x = 171,
      y = 28;
    line(x, y, x - 4, 38, edge);
    line(x, y, x + 5, 38, edge);
    for (let j = 0; j < 3; j++) line(x - 5, y + 5 + j, x + 13, y - 8 + j, ochre);
    line(x - 5, y + 4, x + 12, y - 9, gold);
    line(x + 11, y - 10, x + 15, y - 6, cream);
    mark('Watch telescope', 165, 18, 22, 21);
  } else if (s.world === 'Mountain') {
    for (const x of [43, 75, 141, 181, 246, 274]) {
      r(x, 29, 2, 9, edge);
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 8; j++) {
          const half = Math.floor(j * 0.69 + i / 1.5);
          r(
            x - half,
            15 + i * 5 + j,
            1 + half * 2,
            1,
            j < 3 ? glint : j === 3 ? water : j === 7 ? pine : jade
          );
        }
      mark('Snowy fir', x - 6, 15, 13, 23);
    }
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 17; i++)
        dot(40 + j * 100 + ((i * 13 + Math.floor(f / 2)) % 41), 12 + ((i * 7 + f) % 26), glint);
  } else if (s.world === 'Camp') {
    for (let j = 0; j < 3; j++) {
      const x = 60 + j * 100;
      for (let i = -1; i <= 1; i++) {
        const u = x + i * 15;
        line(u, 16, u, 30, edge);
        r(u, 16, 8, 3, i % 2 ? plum : jade);
        dot(u + 8, 16 + ((f + i + j) % 2), gold);
      }
      line(x - 24, 25, x + 24, 26, edge);
      for (let i = -2; i < 3; i++) {
        const u = x + i * 10;
        r(u - 3, 26, 7, 8, i % 2 ? oak : red);
        r(u - 3, 27, 7, 1, cream);
        r(u - 3, 32, 7, 1, gold);
        gem(u, 30, i % 2 ? lime : sand);
      }
      mark('Weaving line', x - 24, 16, 49, 18);
    }
  }
}
