// Standalone illuminated, planted and water-bearing furniture, drawn in
// 48 native pixels. Evergreen foliage is structural, never a loose floor prop.
import { inks } from './pixels.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  stone,
  night,
  linen,
  grey,
  jade,
  sea,
  water,
  air,
  leaf,
  pine,
  green,
  lime,
  light,
  plum,
  blush,
} = inks;
function bowl(o, y = 21) {
  const { x, w, c, p, t, k, back } = o;
  const { r, box, dot, tile } = t;
  for (let n = 0; n <= 30 - y; n++) {
    const d = 1 + Math.floor((n * ((k % 3) + 1)) / 5);
    r(x + d, y + n, w - 2 * d, 1, ink);
    r(x + d + 1, y + n, w - 2 * d - 2, 1, n % 4 === 1 ? sand : ochre);
  }
  box(x + 2, 28, w - 4, 3, edge);
  box(x, y, w, 5, c);
  if (!back) tile(x + 2, y + 1, w - 4, 3, p, c, cream);
  for (let i = 0; i < 3; i++) dot(x + 1 + i, y + 1, glint);
}
export function trees(o) {
  const { x, w, k, f, t, side, c, back } = o,
    { r, line, box, oval, dot, gem } = t;
  const right = x + w - 1;
  function twig(a, b, u, v) {
    line(a, b, u, v, ink);
    line(a + 1, b, u + 1, v, oak);
    line(a, b - 1, u, v - 1, pine);
  }
  function bud(a, b, n = 3) {
    oval(a, b, n, n, pine);
    oval(a, b - 1, n - 1, n - 1, leaf);
    line(a - n + 1, b, a, b - n + 1, green);
    dot(a, b - n + 1, lime);
    const accent = [lime, blush, cream, gold, c, plum][k];
    if (!back && k === 3) {
      oval(a + 1, b + 1, 1, 1, accent);
      dot(a, b, cream);
    } else if (k === 1 || k === 5) {
      gem(a, b, accent);
      dot(a, b, cream);
    } else if (k === 2) dot(a + 1, b + 1, cream);
  }
  const a = x + 3,
    b = right - 3;
  switch (f) {
    case 0:
      for (let i = -2; i <= 2; i++) {
        const u = 24 + Math.floor((i * (w / 2 - 4)) / 2),
          v = 6 + Math.abs(i) * 4;
        twig(24, 22, u, v);
        bud(u, v);
      }
      break;
    case 1:
      for (const u of [x + 2, right - 4]) box(u, 7, 3, 17, oak);
      for (let j = 0; j < 3; j++) {
        r(x, 7 + j * 6, w, 2, edge);
        for (let i = x + 2 + (j % 2) * 2; i < right - 1; i += 6) bud(i, 7 + j * 6, 2);
      }
      break;
    case 2:
      twig(23, 25, 22, 14);
      for (let i = x + 2; i < right - 1; i += 4) {
        const y = 15 + Math.round(4 * Math.cos(((i - x) * Math.PI * 2) / w));
        twig(23, 16, i, y);
        bud(i, y, 3);
      }
      break;
    case 3:
      for (const d of [a, b]) {
        twig(d, 23, 23, 4);
        bud(d, 20);
        bud(Math.floor((d + 23) / 2), 12, 2);
      }
      bud(23, 5, 3);
      break;
    case 4:
      box(22, 6, 4, 17, oak);
      for (const [u, v] of [
        [4, 16],
        [7, 8],
      ]) {
        box(x + u - 2, v, w - 2 * u + 4, 5, ochre);
        for (let i = x + u; i <= right - u; i += 4) bud(i, v - 2, 2);
      }
      break;
    case 5:
      twig(23, 24, 23, 7);
      oval(24, 11, w / 2 - 2, 9, pine);
      oval(24, 10, w / 2 - 4, 7, leaf);
      for (let i = a + 1; i <= b; i += 4) bud(i, 10 + (i % 3), 3);
      break;
    case 6:
      for (const u of [a, b]) {
        twig(u, 22, u, 16);
        bud(u, 17);
      }
      box(22, 5, 4, 18, oak);
      for (let v = 6; v < 21; v += 5) bud(v % 2 ? 26 : 21, v);
      break;
    case 7:
      for (const u of [a, b]) {
        box(u - 1, 10, 3, 14, edge);
        for (let j = 0; j < 3; j++) bud(u, 7 + j * 5, 4);
      }
      break;
    case 8:
      for (let n = 0; n < 16; n++) {
        const width = 2 + Math.floor((n * (w / 2 - 3)) / 15);
        r(24 - width, 5 + n, 2 * width, 2, n % 4 ? leaf : green);
        if (n % 4 === 0) bud(24 + (n % 8 ? 1 : -1) * (width - 2), 5 + n, 2);
      }
      break;
    case 9:
      for (const u of [x + 1, right - 3]) box(u, 7, 3, 17, oak);
      box(x, 4, w, 4, edge);
      for (let u = a; u <= b; u += 6) {
        r(u, 6, 1, 9, pine);
        bud(u, 7 + ((u - x) % 5), 2);
      }
      break;
    case 10:
      for (let v = 0; v < 3; v++) {
        const u = x + 2 + Math.floor((v * (w - 8)) / 3);
        box(u, 6 + v * 5, 4, 18 - v * 5, edge);
        bud(u + 1, 5 + v * 5);
      }
      break;
    case 11:
      twig(a, 22, b - 4, 6);
      twig(a + 1, 21, b, 13);
      for (const [u, v] of [
        [b - 4, 6],
        [b, 12],
        [a, 18],
        [23, 11],
      ])
        bud(u, v);
      break;
  }
  bowl(o, k % 2 ? 20 : 21);
  if (f === 2 && !side)
    for (const u of [x + 1, right - 1]) {
      twig(u, 16, u, 26);
      bud(u, 26, 2);
    }
}
export function lights(o) {
  const { x, w, k, f, t, c, cell, back, p } = o,
    { r, dot, box, line, tile, oval, gem } = t;
  const on = !cell.off,
    glow = on ? light : stone,
    inner = on ? gold : grey;
  const rim = k % 2 ? oak : ink,
    accent = back ? edge : c;
  box(22, 12, 4, 18, rim);
  box(20, 25, 8, 5, accent);
  box(x + 2, 28, w - 4, 3, ochre);
  if (k === 3 || k === 5)
    for (const sign of [-1, 1]) {
      line(24, 28, 24 + sign * (w / 2 - 3), 15, rim);
      line(24, 27, 24 + sign * (w / 2 - 3), 14, sand);
    }
  function lampshade(a, y, width, h) {
    box(a, y, width, h, inner, rim);
    r(a + 2, y + 2, width - 4, h - 4, glow);
    for (let u = a + 2; u < a + width - 2; u += 4) r(u, y + 1, 1, h - 2, k % 2 ? cream : accent);
    r(a, y + 1, width, 2, accent);
    if (width > 10) tile(a + 1, y + h - 4, width - 2, 3, p, accent, cream);
  }
  switch (f) {
    case 0:
      lampshade(x, 8, w, 12);
      box(x + 2, 5, w - 4, 4, rim);
      break;
    case 1:
      for (let j = 0; j < 15; j++) {
        const d = Math.round((w / 2 - 4) * (1 - j / 14));
        r(x + d, 5 + j, w - 2 * d, 1, rim);
        r(x + d + 1, 5 + j, w - 2 * d - 2, 1, j < 3 || j > 11 ? accent : glow);
      }
      r(x, 20, w, 2, rim);
      break;
    case 2:
      oval(24, 13, w / 2 - 1, 11, rim);
      oval(24, 13, w / 2 - 2, 10, inner);
      oval(24, 12, w / 2 - 4, 8, glow);
      box(20, 2, 8, 4, accent);
      box(20, 21, 8, 4, accent);
      break;
    case 3:
      box(x, 4, w, 4, rim);
      box(x, 20, w, 4, rim);
      for (let u = x + 1; u < x + w - 1; u += 5) r(u, 7, 2, 14, edge);
      lampshade(20, 9, 8, 10);
      break;
    case 4:
      box(x + 2, 19, w - 4, 4, oak);
      for (const u of [x, x + w / 2 + 2]) lampshade(u, 5, w / 2 - 2, 15);
      break;
    case 5:
      oval(24, 15, w / 2 - 1, 10, rim);
      oval(24, 15, w / 2 - 3, 8, glow);
      lampshade(x, 12, w, 11);
      break;
    case 6:
      box(20, 2, 8, 8, edge);
      box(x, 8, w, 4, c);
      lampshade(x + 3, 11, w - 6, 12);
      box(x + 1, 22, w - 2, 3, oak);
      break;
    case 7:
      for (let i = 0; i < 4; i++) {
        const u = x + Math.floor((w * i) / 4),
          v = i === 1 || i === 2 ? 4 : 10;
        lampshade(u, v, Math.floor(w / 4) + 1, 23 - v);
      }
      break;
    case 8:
      for (let i = 0; i < 3; i++) {
        const trim = (2 - i) * 3;
        lampshade(x + trim, i * 7 + 3, w - trim * 2, 6);
      }
      break;
    case 9:
      lampshade(x, 4, w, 21);
      box(x + 2, 10, w - 4, 4, accent);
      break;
    case 10:
      box(x, 4, w, 4, rim);
      box(x, 7, 3, 21, oak);
      box(x + w - 3, 7, 3, 21, oak);
      r(23, 6, 2, 7, edge);
      lampshade(20, 11, 8, 11);
      break;
    case 11:
      for (let j = 0; j < 16; j++) {
        const inset = Math.floor(((w - 7) * Math.sin((j * Math.PI) / 15)) / 2);
        r(x + inset, j + 5, w - 2 * inset, 1, ink);
        r(x + inset + 1, j + 5, w - 2 * inset - 2, 1, j % 4 ? glow : c);
      }
      break;
  }
  if (f === 11) {
    box(x, 4, w, 3, oak);
    box(x, 19, w, 3, oak);
    r(22, 8, 4, 10, inner);
    for (const d of [4, 7, 10]) dot(23, 6 + d, accent);
  }
  if (f === 1) {
    box(20, 4, 8, 3, accent);
    r(23, 7, 2, 10, inner);
  }
  if (f === 2) {
    r(24 - Math.floor(w / 4), 13, Math.floor(w / 2), 1, inner);
    r(23, 5, 2, 14, inner);
  }
  if (on) {
    gem(24, 15, glint);
    dot(24, 15, cream);
  }
}
export function fountains(o) {
  const { x, w, k, f, t, c, cell } = o,
    { r, box, oval, gem, line, dot } = t;
  const stream = cell.open ? jade : air;
  function spray(a, b, h) {
    r(a - 1, b - h, 3, h, sea);
    r(a, b - h, 1, h, stream);
    gem(a, b - h - 1, water);
    dot(a, b - h - 2, glint);
  }
  function spout(a, b, h) {
    box(a - 2, b - h, 5, h, stone);
    r(a - 1, b - h + 2, 1, h - 4, limestone);
    box(a - 3, b - h, 7, 4, c);
  }
  const limestone = linen;
  const radius = Math.max(4, Math.min(w / 2 - 5, 7));
  switch (f) {
    case 0:
      spout(24, 23, 11);
      spray(24, 14, 9);
      break;
    case 1:
      box(22, 7, 4, 17, stone);
      for (let n = 0; n < 3; n++) {
        const y = 5 + 6 * n,
          wide = 3 + n * 2;
        oval(24, y + 3, wide, 3, stone);
        r(24 - wide, y + 1, wide * 2, 2, water);
        spray(24, y + 6, 3);
      }
      break;
    case 2:
      for (const a of [x + 5, x + w - 6]) {
        spout(a, 22, 11);
        spray(a, 13, 6);
      }
      break;
    case 3:
      spout(24, 24, 12);
      oval(24, 12, w / 2 - 2, 4, stone);
      oval(24, 11, w / 2 - 3, 3, water);
      spray(24, 11, 5);
      break;
    case 4:
      spray(24, 23, 17);
      for (const sign of [-1, 1])
        for (let j = 0; j < 9; j++) {
          const u = 24 + sign * Math.floor((j * radius) / 8),
            v = 6 + Math.round((j * j) / 5);
          r(u, v, 2, 3, water);
          dot(u, v, stream);
        }
      break;
    case 5:
      for (const a of [x + 2, x + w - 5]) box(a, 8, 4, 17, stone);
      box(x, 6, w, 5, linen);
      for (let a = x + 5; a < x + w - 3; a += 5) spray(a, 23, 11);
      break;
    case 6:
      for (let i = -1; i <= 1; i++) {
        const a = 24 + 5 * i;
        spout(a, 23, 13 - i * 4);
        spray(a, 14 + 4 * i, 6);
      }
      break;
    case 7:
      oval(24, 14, radius + 2, radius + 2, ink);
      oval(24, 14, radius + 1, radius + 1, sand);
      oval(24, 14, radius, radius, night);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + (cell.open ? Math.PI / 8 : 0);
        line(24, 14, 24 + radius * Math.cos(a), 14 + radius * Math.sin(a), ochre);
      }
      gem(24, 14, gold);
      box(22, 17, 4, 8, oak);
      break;
    case 8:
      box(x + 2, 6, 4, 17, oak);
      box(x + 2, 4, w - 7, 5, stone);
      box(x + w - 10, 6, 5, 6, ochre);
      spray(x + w - 8, 23, 10);
      break;
    case 9:
      oval(24, 14, w / 2 - 2, 11, ink);
      oval(24, 14, w / 2 - 3, 10, stone);
      oval(24, 15, w / 2 - 5, 8, sea);
      spray(24, 23, 11);
      break;
    case 10:
      for (let j = 0; j < 3; j++) {
        const a = x + 2 + j * Math.floor((w - 8) / 3);
        box(a, 5 + j * 5, Math.ceil(w / 3), 20 - j * 5, stone);
        r(a + 1, 6 + j * 5, Math.ceil(w / 3) - 2, 2, stream);
      }
      break;
    case 11:
      spout(24, 23, 18);
      for (let a = x + 1; a < x + w - 1; a += 4) spray(a, 22, 13);
      box(x, 6, w, 4, c);
      break;
  }
  bowl(o, 22);
  r(x + 1, 23, w - 2, 2, k === 2 ? c : stream);
  if (k === 1 || k === 4) {
    for (const u of [x + 1, x + w - 4]) box(u, 21, 3, 6, stone);
  }
  if (k === 3 || k === 5) {
    for (const u of [x + 3, x + w - 4]) {
      r(u, 19, 1, 6, jade);
      gem(u, 19, leaf);
      dot(u, 18, green);
    }
  }
  for (let j = 0; j < (k % 3) + 1; j++) {
    const a = x + 2 + j * 5;
    if (k === 3 || k === 5) gem(a + 1, 23, k === 3 ? blush : jade);
    else r(a, 23, 3, 1, cream);
  }
}
