import { inks, ornament, tools, swatch } from './pixels.js';
import { sidePiece } from './sidePieces.js';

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
  grey,
  stone,
  limestone,
  pine,
  green,
  leaf,
  lime,
  jade,
  sea,
  water,
  air,
  shade,
  linen,
  violet,
} = inks;
function centre(t, family, k, c, p, decor, on) {
  const { r, dot, box, line, oval, sprig, tile, gem, aureole } = t;
  const fabric = (x, y, w, h, tone = c) => {
    box(x, y, w, h, tone);
    tile(x + 2, y + 2, w - 4, h - 4, p, tone, cream);
    r(x + 1, y + 1, w - 2, 1, glint);
  };
  const prop = (name, x, y, col = c) => ornament(t, name, x, y, col, on);
  const rail = (x, y, w, col = sand) => box(x, y, w, 4, col);
  const legs = (y, w = 20, h = 41, col = oak) => {
    for (const dx of [24 - Math.floor(w / 2), 21 + Math.floor(w / 2)]) {
      box(dx, y, 3, h - y, col);
      r(dx - 1, h - 3, 5, 2, edge);
      dot(dx, h - 3, gold);
    }
  };
  const drawer = (x, y, w, col = oak) => {
    box(x, y, w, 6, col);
    const mid = x + Math.floor(w / 2);
    r(mid - 1, y + 2, 3, 2, edge);
    dot(mid, y + 2, gold);
  };
  const pillow = (x, v, w = 8, col = cream) => {
    box(x, v, w, 6, col);
    r(x, v + 1, 1, 3, edge);
    r(x + 2, v + 1, w - 4, 1, glint);
  };
  const hooks = (y, col = oak) => {
    legs(y, 24, 41, col);
    rail(11, y - 1, 26, col);
  };
  const awning = (y, col = c) => {
    for (let i = 0; i < 6; i++) {
      const x = 12 + 4 * i,
        tone = i % 2 ? col : cream;
      r(x, y, 4, 6, tone);
      r(x, y, 4, 1, ink);
      oval(x + 2, y + 6, 2, 2, edge);
      oval(x + 2, y + 5, 2, 2, tone);
    }
  };
  const arch = (y, w = 12, col = ochre) => {
    for (let j = 0; j < 3; j++)
      for (let i = -w; i <= w; i++)
        dot(
          24 + i,
          y + j + Math.round((8 * i * i) / (w * w)),
          j === 0 ? ink : j === 1 ? cream : col
        );
  };
  const ornamentSlots = (y, defaults = []) => {
    const items = decor.length ? decor : defaults;
    items.forEach((name, n) => {
      if (name)
        prop(name, items.length === 3 ? 14 + n * 10 : items.length === 1 ? 24 : 18 + n * 12, y);
    });
  };
  const smallBooks = (x, v, n = 5) => {
    for (let j = 0; j < n; j++) {
      const h = 6 + ((j * 3) % 4);
      box(x + 4 * j, v - h, 4, h, [c, rust, sand, jade, violet][j % 5]);
      r(x + 4 * j + 1, v - 3, 2, 1, cream);
    }
  };
  const wheel = (x, y, size = 4) => {
    oval(x, y, size, size, ink);
    oval(x, y, size - 1, size - 1, ochre);
    oval(x, y, size - 2, size - 2, edge);
    gem(x, y, gold);
  };
  switch (family) {
    case 'beds': {
      const size = [22, 24, 16, 20, 18, 24, 22, 23][k],
        v = [18, 15, 18, 20, 23, 17, 19, 19][k];
      const x = 24 - Math.floor(size / 2);
      legs(31, size);
      if (k === 0 || k === 3 || k === 7) {
        hooks(k === 0 ? 6 : 9);
        if (k === 0) {
          arch(2, 11);
          fabric(12, 6, 24, 6);
          for (const a of [13, 34]) gem(a, 5, gold);
        }
        if (k === 3) {
          fabric(11, 8, 26, 8);
          for (const a of [13, 29]) {
            box(a, 12, 6, 18, c);
            r(a, 22, 6, 3, gold);
            r(a + 1, 11, 1, 18, cream);
          }
        }
        if (k === 7) {
          awning(8);
          for (const a of [14, 33]) sprig(a, 21, 7);
        }
      } else if (k === 1) {
        box(x, 10, size, 20, oak);
        for (const a of [14, 25]) drawer(a, 12, 10, sand);
        rail(11, 8, 26, ochre);
      } else if (k === 2) {
        box(x - 1, 10, size + 2, 18, oak);
        rail(x - 2, 8, size + 4);
        smallBooks(x + 1, 18, 4);
        for (const a of [15, 32]) r(a, 22, 1, 16, edge);
      } else if (k === 4) {
        oval(24, 23, 10, 6, edge);
        oval(24, 23, 9, 5, ochre);
        for (let i = 0; i < 6; i++) r(16 + i * 3, 20, 1, 8, sand);
      } else if (k === 5) {
        for (const a of [13, 25]) {
          oval(a + 5, 16, 6, 5, c);
          r(a, 16, 11, 4, c);
        }
      } else {
        oval(24, 19, 11, 10, ink);
        oval(24, 19, 10, 9, ochre);
        for (let j = -2; j <= 2; j++) line(24, 20, 24 + j * 4, 10 + Math.abs(j) * 2, cream);
      }
      box(x, v, size, 39 - v, linen);
      if (k === 5) {
        pillow(14, v + 1, 9);
        pillow(25, v + 1, 9);
      } else pillow(24 - Math.floor(size / 3), v + 1, Math.floor((size * 2) / 3));
      fabric(x, v + 6, size, 33 - v);
      r(x + 1, v + 7, size - 2, 2, linen);
      if (k === 1) {
        drawer(x, 35, 12);
        drawer(x + 12, 35, 12);
      } else if (k === 4 || k === 2) rail(x - 1, 36, size + 2, ochre);
      else {
        rail(x - 1, 37, size + 2);
        for (const a of [x, x + size - 1]) {
          r(a - 1, 35, 3, 7, edge);
          gem(a, 35, gold);
        }
      }
      break;
    }
    case 'lounge': {
      if (k === 0) {
        legs(30, 24);
        fabric(12, 19, 24, 12);
        fabric(12, 27, 24, 9);
        box(12, 23, 6, 16, c);
        rail(13, 35, 23);
        pillow(22, 23, 10);
      } else if (k === 1) {
        for (const a of [15, 31]) line(a, 39, a + 2, 16, edge);
        for (const u of [13, 32]) {
          r(u - 1, 39, 6, 2, ink);
          dot(u - 2, 38, ink);
          dot(u + 5, 38, ink);
        }
        fabric(15, 16, 19, 14);
        box(14, 28, 20, 7, linen);
        rail(13, 25, 5);
        rail(30, 25, 5);
      } else if (k === 2) {
        oval(24, 26, 11, 13, ink);
        oval(24, 25, 10, 12, ochre);
        oval(24, 25, 8, 10, edge);
        pillow(17, 26, 14, c);
        rail(18, 37, 12);
        pillow(20, 22);
      } else if (k === 3) {
        hooks(7);
        for (const a of [16, 31]) r(a, 11, 1, 21, edge);
        fabric(16, 19, 16, 11);
        box(14, 29, 20, 6, sand);
        r(16, 30, 16, 2, cream);
      } else if (k === 4) {
        for (const a of [12, 25]) {
          box(a + 1, 31, 9, 9, oak);
          r(a + 2, 38, 7, 2, shade);
          fabric(a, 26, 11, 8);
        }
      } else if (k === 5) {
        oval(24, 31, 12, 9, ink);
        oval(24, 30, 11, 8, c);
        oval(24, 27, 10, 6, cream);
        oval(24, 26, 9, 5, c);
        for (const a of [18, 24, 30]) gem(a, 27, linen);
        r(16, 36, 16, 1, gold);
      } else if (k === 6) {
        legs(28, 23);
        rail(12, 13, 24);
        rail(12, 33, 24);
        for (let i = 0; i < 6; i++) box(13 + 4 * i, 16, 3, 15, sand);
        for (const a of [12, 32]) box(a, 24, 4, 12, oak);
        fabric(14, 27, 20, 7);
      } else {
        for (const [a, b] of [
          [15, 27],
          [12, 33],
          [23, 34],
        ]) {
          fabric(a, b, 13, 8);
          dot(a + 6, b + 3, gold);
        }
      }
      break;
    }
    case 'dining': {
      const v = [23, 26, 20, 21, 23, 31, 24, 21][k];
      if (k === 0) {
        for (const a of [14, 33]) {
          line(a, v + 5, 47 - a, 40, ink);
          line(a, v + 6, 47 - a, 41, oak);
        }
      } else if (k === 1 || k === 3) {
        box(20, 26, 8, 14, k === 1 ? oak : stone);
        rail(15, 37, 18);
        if (k === 3) fabric(18, 28, 12, 8);
      } else if (k === 2) {
        box(13, 22, 22, 18, oak);
        fabric(15, 26, 18, 11);
        for (const a of [15, 26]) {
          box(a, 34, 7, 7, edge);
          r(a + 1, 35, 5, 2, sand);
        }
      } else if (k === 4) {
        legs(22);
        rail(12, 32, 24);
        wheel(16, 38);
        wheel(32, 38);
        r(11, 18, 2, 8, ink);
      } else if (k === 5) legs(v, 23);
      else if (k === 6) {
        fabric(12, 12, 24, 18);
        legs(30);
        pillow(14, 18);
        pillow(26, 18);
        for (const a of [12, 30]) box(a, 25, 6, 14, c);
      } else {
        legs(25);
        drawer(13, 27, 11);
        drawer(24, 27, 11);
        rail(13, 35, 22);
        prop('Teacup', 18, 36);
        prop('Teacup', 29, 36);
      }
      if (k === 1) {
        oval(24, v, 13, 6, ink);
        oval(24, v - 1, 12, 5, sand);
        oval(24, v - 1, 10, 4, c);
        for (const a of [16, 24, 32]) gem(a, v, linen);
      } else {
        fabric(11, v - 2, 26, 8, k === 3 ? sea : c);
        r(12, v - 1, 24, 2, cream);
      }
      ornamentSlots(v + 1);
      break;
    }
    case 'study': {
      if (k === 0) {
        legs(25);
        rail(12, 35, 24);
        for (const a of [12, 24]) box(a, 15, 12, 16, cream);
        r(23, 15, 2, 16, edge);
        for (let j = 0; j < 4; j++) for (const a of [14, 26]) r(a, 18 + j * 3, 7 - j, 1, c);
        rail(11, 30, 26);
      } else if (k === 1 || k === 6) {
        legs(22, k === 1 ? 20 : 24);
        if (k === 6) {
          drawer(12, 25, 12);
          drawer(24, 25, 12);
          box(26, 31, 9, 9, oak);
        } else rail(14, 34, 20);
        fabric(11, 20, 26, 7);
        ornamentSlots(22);
      } else if (k === 2) {
        box(14, 8, 20, 32, edge);
        rail(13, 6, 22);
        smallBooks(16, 19, 4);
        box(12, 20, 24, 8, sand);
        prop('Letter', 24, 24);
        drawer(15, 29, 18);
        drawer(15, 34, 18);
      } else if (k === 3) {
        box(21, 5, 6, 35, edge);
        rail(15, 38, 18);
        for (let j = 0; j < 3; j++) {
          const v = 12 + 10 * j;
          smallBooks(14, v);
          rail(12, v, 24);
        }
      } else if (k === 4) {
        legs(24, 16);
        box(17, 8, 14, 21, oak);
        box(19, 10, 10, 15, cream);
        for (let j = 0; j < 5; j++) r(21, 13 + 2 * j, 5, 1, edge);
        rail(14, 26, 20);
        prop('Ink pot', 19, 29);
      } else if (k === 5) {
        legs(14);
        box(12, 10, 24, 22, oak);
        box(14, 12, 20, 17, pine);
        for (let j = 0; j < 3; j++)
          for (let i = 0; i < 4; i++) gem(17 + 4 * i, 16 + 4 * j, j === i ? gold : cream);
        rail(11, 31, 26);
      } else {
        line(13, 41, 24, 4, edge);
        line(35, 41, 24, 4, edge);
        r(24, 5, 1, 36, oak);
        box(13, 10, 22, 21, linen);
        line(16, 27, 22, 17, water);
        line(22, 17, 30, 15, sea);
        gem(17, 17, c);
        gem(29, 25, rust);
        rail(12, 30, 24);
      }
      break;
    }
    case 'closet': {
      if (k === 0) {
        legs(30);
        oval(24, 17, 10, 13, ink);
        oval(24, 17, 9, 12, gold);
        oval(24, 17, 8, 11, water);
        line(19, 18, 26, 10, glint);
        line(23, 21, 28, 15, air);
        rail(11, 28, 26);
        drawer(13, 32, 11);
        drawer(24, 32, 11);
        prop('Blue vase', 15, 31);
      } else if (k === 1) {
        hooks(6);
        for (const dx of [14, 21, 28]) {
          line(dx, 15, dx + 3, 9, edge);
          line(dx + 3, 9, dx + 6, 15, edge);
          box(dx, 15, 6, 10, [c, linen, jade][(dx - 14) / 7]);
        }
        drawer(13, 28, 22);
        drawer(13, 33, 22);
      } else if (k === 2) {
        for (const a of [11, 20, 29]) {
          const y = a === 20 ? 6 : 10;
          box(a, y, 9, 40 - y, oak);
          fabric(a + 1, y + 3, 7, 35 - y);
          gem(a + 4, y + 4, gold);
          r(a + 1, 37, 2, 5, ink);
        }
      } else if (k === 3) {
        legs(27);
        rail(12, 26, 24);
        box(16, 13, 16, 6, edge);
        box(25, 17, 7, 9, edge);
        r(17, 19, 2, 5, grey);
        gem(29, 16, gold);
        r(15, 24, 13, 2, c);
        prop('Thread', 21, 14);
        drawer(25, 30, 10);
        r(16, 36, 7, 3, edge);
      } else if (k === 4) {
        legs(10, 24);
        line(13, 12, 23, 15, edge);
        line(23, 15, 34, 12, edge);
        for (let j = 0; j < 3; j++) {
          const x = 14 + j * 7,
            y = j === 1 ? 15 : 13;
          box(x, y, 6, j === 2 ? 14 : 10, [c, rust, cream][j]);
          r(x + 1, y - 1, 1, 3, oak);
        }
        box(14, 33, 13, 8, ochre);
        prop('Cloth roll', 20, 34);
      } else if (k === 5) {
        box(12, 8, 24, 32, oak);
        rail(11, 6, 26);
        legs(36);
        for (const a of [14, 25]) {
          box(a, 11, 9, 25, edge);
          tile(a + 1, 12, 7, 23, 4, sand, oak);
          r(a + (a === 14 ? 6 : 1), 22, 2, 4, gold);
        }
      } else if (k === 6) {
        legs(13, 22);
        rail(12, 12, 24);
        rail(12, 31, 24);
        for (let j = 0; j < 5; j++) {
          const x = 14 + j * 4,
            colour = [rust, c, sand, jade, violet][j];
          oval(x + 1, 15, 2, 3, edge);
          r(x, 15, 3, 8 + 2 * (j % 3), colour);
          r(x, 22 + 2 * (j % 3), 3, 1, gold);
        }
        drawer(14, 35, 20);
      } else {
        hooks(8);
        arch(2);
        box(14, 10, 20, 28, edge);
        for (const a of [13, 29]) {
          fabric(a, 10, 6, 28);
          r(a, 24, 6, 2, sand);
        }
        prop('Cloth roll', 24, 35);
        rail(13, 37, 22);
      }
      break;
    }
    case 'hearth': {
      const coals = (x, y) => {
        box(x - 5, y - 6, 11, 10, ink);
        for (let i = 0; i < 3; i++) {
          const h = 3 + (i === 1 ? 4 : 1),
            u = x - 4 + 3 * i;
          r(u, y + 3 - h, 3, h, on ? rust : grey);
          r(u + 1, y + 4 - h, 1, h - 1, on ? gold : stone);
        }
        if (on) aureole(x, y, 10);
      };
      if (k === 0) {
        box(26, 5, 7, 15, rust);
        rail(25, 4, 9);
        oval(24, 24, 12, 12, ink);
        oval(24, 24, 11, 11, ochre);
        r(13, 23, 22, 17, rust);
        for (let j = 0; j < 3; j++) r(14 + j * 7, 18, 5, 2, sand);
        oval(24, 26, 7, 7, edge);
        coals(24, 26);
        rail(11, 31, 26, stone);
        prop('Loaf', 19, 39);
      } else if (k === 1) {
        box(14, 24, 20, 17, stone);
        coals(24, 33);
        rail(12, 22, 24);
        oval(24, 18, 9, 6, ink);
        oval(24, 18, 8, 5, grey);
        r(13, 16, 22, 2, ink);
        rail(15, 11, 18, limestone);
        gem(24, 10, edge);
      } else if (k === 2) {
        box(13, 21, 22, 20, stone);
        fabric(14, 24, 20, 13);
        coals(24, 30);
        rail(11, 19, 26, limestone);
        for (const a of [18, 29]) {
          oval(a, 19, 5, 2, ink);
          r(a - 2, 18, 5, 2, grey);
        }
        prop('Coffee pot', 17, 18);
      } else if (k === 3) {
        legs(26);
        rail(11, 26, 26);
        box(15, 12, 10, 14, oak);
        for (const j of [14, 22]) rail(14, j, 12, grey);
        r(19, 5, 2, 9, edge);
        rail(15, 4, 10, oak);
        prop('Water jug', 31, 27);
        box(26, 31, 9, 8, sea);
      } else if (k === 4) {
        hooks(12);
        rail(12, 24, 24);
        rail(12, 35, 24);
        for (let i = 0; i < 3; i++)
          for (const x of [18, 29]) prop(i === 2 ? 'Teacup' : 'Loaf', x, 13 + 11 * i);
      } else if (k === 5) {
        hooks(8);
        r(23, 11, 2, 5, ink);
        line(16, 22, 24, 15, edge);
        line(24, 15, 32, 22, edge);
        box(16, 19, 16, 11, rust);
        r(14, 20, 20, 3, edge);
        r(17, 20, 14, 1, red);
        coals(24, 35);
        rail(11, 38, 26, stone);
      } else if (k === 6) {
        hooks(10);
        for (let i = 0; i < 6; i++) r(21, 5 + i * 3, 6, 2, edge);
        rail(15, 6, 18);
        box(17, 20, 14, 9, ochre);
        rail(12, 28, 24);
        r(23, 32, 2, 3, gold);
        box(20, 35, 8, 6, c);
      } else {
        box(15, 5, 18, 36, limestone);
        rail(14, 4, 20);
        box(17, 10, 14, 19, sea);
        r(23, 11, 1, 17, edge);
        r(18, 18, 12, 1, cream);
        line(19, 15, 22, 12, glint);
        line(25, 25, 28, 22, glint);
        drawer(16, 31, 16, c);
      }
      break;
    }
    case 'shop': {
      if (k === 0) {
        box(20, 4, 8, 18, stone);
        rail(19, 4, 10, limestone);
        box(14, 14, 20, 27, rust);
        rail(12, 13, 24, stone);
        for (let j = 0; j < 4; j++) {
          r(15, 19 + j * 5, 18, 1, edge);
          r(17 + (j % 2) * 8, 16 + j * 5, 1, 4, sand);
        }
        box(18, 23, 12, 13, ink);
        prop('Blue vase', 24, 35);
        if (on) aureole(24, 31, 12);
      } else if (k === 1) {
        hooks(6);
        rail(12, 31, 24);
        rail(12, 19, 24);
        for (let j = 0; j < 8; j++) r(16 + j * 2, 9, 1, 21, j % 2 ? linen : gold);
        tile(16, 23, 16, 15, p, c, cream);
        for (let j = 0; j < 8; j++) dot(16 + j * 2, 38, cream);
      } else if (k === 2) {
        legs(22, 24);
        rail(11, 20, 26);
        rail(12, 36, 24);
        drawer(13, 24, 22);
        box(14, 16, 20, 5, sand);
        box(12, 17, 6, 10, stone);
        r(11, 25, 8, 1, grey);
        dot(14, 22, ink);
        for (let j = 0; j < 3; j++) r(23 + j * 3, 11 + j, 2, 7, oak);
      } else if (k === 3) {
        box(13, 9, 22, 32, edge);
        rail(12, 8, 24);
        for (let j = 0; j < 3; j++) {
          const v = 12 + j * 9;
          for (let i = 0; i < 4; i++) gem(16 + i * 5, v + 3, [rust, green, gold][j]);
          rail(13, v + 5, 22);
        }
      } else if (k === 4) {
        for (const a of [12, 33]) line(a, 40, 23, 22, ink);
        oval(23, 22, 11, 11, ink);
        oval(23, 22, 10, 10, sand);
        oval(23, 22, 8, 8, edge);
        for (let j = 0; j < 4; j++) {
          const a = Math.round(Math.sin((j * Math.PI) / 4) * 8),
            b = Math.round(Math.cos((j * Math.PI) / 4) * 8);
          line(23 - a, 22 - b, 23 + a, 22 + b, cream);
        }
        gem(23, 22, gold);
        rail(11, 38, 26);
        prop('Thread', 33, 39);
      } else if (k === 5) {
        legs(28);
        rail(11, 28, 26);
        for (const v of [25, 19]) {
          box(14, v - 3, 20, 7, stone);
          oval(24, v - 2, 10, 3, ink);
          oval(24, v - 2, 9, 2, limestone);
        }
        line(24, 17, 30, 12, ink);
        box(28, 8, 5, 8, oak);
        prop('Spice box', 18, 38);
      } else if (k === 6) {
        hooks(12);
        rail(13, 34, 22);
        rail(16, 25, 16);
        r(22, 5, 4, 21, grey);
        rail(16, 4, 16, oak);
        for (let i = 0; i < 4; i++) r(22, 15 + i * 2, 4, 1, stone);
        prop('Book', 24, 35);
      } else {
        for (let i = 0; i < 2; i++) {
          line(14 + i, 40, 33 + i, 24, edge);
          line(14 + i, 24, 33 + i, 40, edge);
        }
        fabric(11, 19, 26, 7);
        ornamentSlots(21);
        for (const a of [12, 31]) rail(a, 37, 5, oak);
      }
      break;
    }
    case 'plants': {
      const roses = (v) => {
        for (let i = 0; i < 5; i++) {
          const a = 15 + i * 4,
            u = v - 6 - 3 * (i % 2);
          line(a, v, a + 1, u, pine);
          r(a - 1, u + 3, 4, 2, green);
          gem(a + 1, u, i % 2 ? red : rust);
          dot(a + 1, u, glint);
        }
      };
      if (k === 0) {
        r(22, 16, 4, 19, edge);
        line(17, 20, 23, 28, oak);
        line(30, 20, 23, 27, oak);
        for (const [x, v] of [
          [18, 18],
          [29, 18],
          [24, 12],
        ]) {
          oval(x, v, 7, 7, pine);
          oval(x, v - 1, 6, 6, leaf);
          oval(x - 2, v - 3, 4, 4, green);
          gem(x - 1, v, gold);
          dot(x + 2, v + 2, gold);
          dot(x - 3, v - 3, lime);
        }
        box(17, 32, 14, 9, c);
        rail(15, 30, 18, rust);
      } else if (k === 1) {
        box(12, 30, 24, 11, sand);
        fabric(13, 31, 22, 8);
        roses(30);
        rail(11, 28, 26);
      } else if (k === 2) {
        legs(24, 14);
        for (let j = 0; j < 3; j++) {
          for (const a of [18, 24, 30]) sprig(a, 15 + 10 * j, 5);
          rail(16 - j * 2, 15 + j * 10, 16 + j * 4, ochre);
        }
      } else if (k === 3) {
        box(13, 17, 22, 23, water);
        for (let j = 0; j < 10; j++) r(13 + j, 17 - j, 22 - j * 2, 1, j % 3 ? air : edge);
        for (const x of [18, 24, 30]) sprig(x, 35, 7);
        r(23, 16, 2, 21, oak);
        rail(11, 36, 26);
        line(15, 23, 19, 19, cream);
        line(27, 23, 31, 19, glint);
      } else if (k === 4) {
        legs(28, 22);
        rail(11, 30, 26);
        for (let j = 0; j < 4; j++) box(15, 11 + j * 5, 18, 6, ochre);
        for (let i = 0; i < 6; i++) r(12 + i * 2, 11 - i, 24 - i * 4, 1, i % 2 ? oak : edge);
        r(21, 27, 6, 2, ink);
      } else if (k === 5) {
        oval(24, 36, 12, 5, edge);
        oval(24, 35, 11, 4, sea);
        box(21, 19, 6, 17, stone);
        oval(24, 21, 10, 4, stone);
        oval(24, 19, 10, 3, water);
        r(23, 12, 2, 7, air);
        gem(24, 11, glint);
        for (const a of [16, 31]) {
          r(a, 20, 1, 14, air);
          gem(a + 2, 34, green);
        }
      } else if (k === 6) {
        legs(17, 24);
        arch(8);
        arch(11, 12, leaf);
        for (let j = 0; j < 5; j++)
          for (const a of [14, 33]) {
            gem(a, 16 + 5 * j, green);
            gem(a + 1, 15 + 5 * j, j % 2 ? rust : red);
          }
        box(16, 35, 16, 6, sand);
        roses(35);
      } else {
        for (const x of [17, 30]) {
          r(x - 1, 21, 3, 17, oak);
          oval(x, 20, 6, 12, pine);
          oval(x, 18, 5, 10, leaf);
          oval(x - 1, 14, 3, 6, green);
          box(x - 5, 34, 11, 7, c);
        }
        for (const y of [31, 36, 41]) r(22, y, 5, 2, stone);
      }
      break;
    }
    case 'stall': {
      if (k === 0) {
        hooks(12);
        awning(8);
        box(12, 26, 24, 15, oak);
        fabric(13, 28, 22, 11);
        prop('Fruit bowl', 18, 27);
        prop('Date plate', 30, 27);
      } else if (k === 1 || k === 5) {
        wheel(16, 38);
        wheel(32, 38);
        box(12, 26, 24, 10, c);
        rail(11, 24, 26);
        if (k === 1) {
          prop('Spice box', 18, 24);
          prop('Honey jar', 29, 24);
          r(35, 19, 2, 11, ink);
        } else {
          box(13, 12, 22, 14, water);
          line(16, 20, 21, 15, air);
          line(28, 15, 24, 20, glint);
          prop('Loaf', 18, 25);
          prop('Loaf', 29, 25);
          rail(12, 10, 24, oak);
        }
      } else if (k === 2) {
        hooks(9);
        for (let j = 0; j < 4; j++)
          fabric(15 + 4 * j, 11, 5, 13 + 4 * (j % 3), [violet, jade, rust, c][j]);
        rail(11, 35, 26);
        prop('Cloth roll', 18, 36);
      } else if (k === 3) {
        legs(24);
        rail(11, 21, 26);
        drawer(13, 25, 22);
        rail(13, 36, 22);
        ornamentSlots(23);
        prop('Letter', 19, 37);
      } else if (k === 4) {
        hooks(12);
        rail(12, 24, 24);
        rail(12, 35, 24);
        for (let j = 0; j < 3; j++)
          for (const a of [18, 29])
            prop(['Water jug', 'Blue vase', 'Honey jar'][(j + (a % 2)) % 3], a, 13 + j * 11);
      } else if (k === 6) {
        box(14, 14, 20, 27, oak);
        fabric(15, 16, 18, 10);
        drawer(15, 27, 9);
        drawer(24, 27, 9);
        drawer(15, 32, 9);
        drawer(24, 32, 9);
        for (const a of [18, 24, 30]) sprig(a, 15, 5);
      } else {
        legs(20, 14);
        rail(16, 19, 16);
        rail(12, 31, 24);
        for (const a of [18, 29]) {
          prop('Cut roses', a, 32);
          prop('Blossom', a, 19);
        }
      }
      break;
    }
    case 'porch': {
      if (k === 0) {
        hooks(8);
        awning(5);
        box(15, 23, 18, 14, oak);
        fabric(15, 25, 18, 9);
        rail(12, 36, 24);
      } else if (k === 1) {
        for (let j = 0; j < 4; j++) rail(17 - 2 * j, 25 + 4 * j, 14 + 4 * j, limestone);
        box(15, 13, 4, 21, edge);
        r(12, 11, 21, 4, c);
        line(30, 9, 35, 13, ink);
        line(30, 18, 35, 13, ink);
        r(17, 11, 4, 12, oak);
      } else if (k === 2) {
        legs(14, 24);
        for (const a of [12, 32]) {
          box(a, 10, 4, 25, oak);
          gem(a + 1, 9, gold);
        }
        for (let i = 0; i < 5; i++) box(15 + i * 4, 19 - Math.abs(2 - i), 3, 19, ochre);
        rail(13, 21, 22);
        rail(13, 32, 22);
        line(16, 32, 33, 23, edge);
      } else if (k === 3) {
        hooks(15);
        for (let j = 0; j < 8; j++) r(11 + j, 15 - j, 26 - j * 2, 1, j % 2 ? ochre : sand);
        oval(24, 29, 8, 9, edge);
        for (let j = 0; j < 4; j++) r(18, 23 + j * 4, 13, 3, gold);
        rail(14, 37, 20);
        r(22, 35, 4, 2, ink);
      } else if (k === 4) {
        hooks(8);
        box(15, 12, 18, 28, edge);
        box(15, 23, 18, 16, oak);
        line(16, 25, 31, 37, sand);
        line(16, 37, 31, 25, sand);
        rail(14, 21, 20);
        for (const a of [19, 23, 27]) r(a, 13, 2, 8, ochre);
      } else if (k === 5) {
        arch(4, 12, stone);
        arch(8, 12, leaf);
        for (const a of [11, 31]) {
          for (let j = 0; j < 5; j++) box(a, 15 + 5 * j, 6, 6, limestone);
          sprig(a + 2, 36, 5);
          sprig(a + 2, 20, 6);
        }
        rail(16, 38, 16, stone);
      } else if (k === 6) {
        hooks(14);
        awning(11);
        box(15, 27, 18, 12, oak);
        drawer(16, 29, 16);
        prop('Thread', 19, 27);
        prop('Cloth roll', 28, 27);
        rail(11, 37, 26);
      } else {
        for (const a of [12, 30]) {
          box(a, 8, 6, 33, rust);
          rail(a - 1, 6, 8, stone);
          gem(a + 2, 5, gold);
          rail(a - 1, 37, 8, stone);
        }
        arch(8, 10, limestone);
        rail(14, 13, 20, stone);
        prop('Lantern', 24, 24);
      }
      break;
    }
  }
}
function sideView(t, d, c, p, on, decor) {
  const { box, r, line, oval, dot, gem, tile, sprig } = t;
  const k = d.main.id,
    kind = d.family.kind;
  const post = (x, v, h) => box(x, v, 3, h, oak);
  const rail = (x, v, w, tone = oak) => box(x, v, w, 4, tone);
  const strip = (x, v, w, h, tone = c) => {
    box(x, v, w, h, tone);
    tile(x + 1, v + 1, w - 2, h - 2, p, tone, cream);
  };
  const top = (x, y, name) => ornament(t, name, x, y, c, on);
  if (kind === 'beds') {
    const high = [8, 11, 12, 8, 22, 16, 13, 9][k];
    post(14, high, 42 - high);
    post(
      31,
      k === 0 || k === 3 || k === 7 ? high : 32,
      k === 0 || k === 3 || k === 7 ? 42 - high : 10
    );
    if (k === 0 || k === 3 || k === 7) strip(13, high - 2, 22, 6);
    rail(14, 35, 21);
    box(16, 22, 17, 13, linen);
    box(17, 19, 6, 6, cream);
    strip(22, 22, 12, 13);
    if (k === 1)
      for (const a of [15, 24]) {
        box(a, 34, 10, 6, oak);
        dot(a + 5, 36, gold);
      }
    if (k === 3) strip(14, 11, 6, 19);
  } else if (kind === 'lounge') {
    if (k === 3) {
      post(14, 10, 31);
      rail(14, 8, 20);
      for (const x of [18, 30]) r(x, 12, 1, 15, edge);
    }
    if (k === 2 || k === 5) {
      oval(22, 29, 8, 10, ink);
      oval(22, 28, 7, 9, c);
      oval(25, 25, 5, 5, cream);
    } else if (k !== 7 && k !== 4) {
      strip(16, 13 + k, 6, 18);
      rail(15, 34, 18);
    }
    for (const x of [18, 29]) post(x, 33, 8);
    strip(17, k === 7 ? 31 : 27, 16, 8);
    if (k === 4) strip(14, 23, 10, 9);
  } else if (kind === 'dining') {
    const v = [22, 26, 20, 20, 22, 30, 24, 22][k];
    if (k === 1 || k === 3) {
      post(22, v + 4, 35 - v);
      rail(16, 37, 16);
    } else {
      post(16, v, 41 - v);
      post(29, v, 41 - v);
    }
    if (k === 2 || k === 7) box(17, v + 4, 13, 14, oak);
    if (k === 6) strip(15, 14, 5, 24);
    strip(14, v, 20, 7);
    if (k === 4)
      for (const x of [18, 29]) {
        oval(x, 38, 3, 3, edge);
        dot(x, 38, gold);
      }
    if (decor[0]) top(23, v + 1, decor[0]);
  } else if (kind === 'study' || kind === 'closet') {
    const high =
      kind === 'closet' ? [6, 5, 8, 13, 12, 7, 8, 5][k] : [13, 23, 7, 8, 8, 12, 21, 10][k];
    const depth = kind === 'closet' ? 15 : k === 1 || k === 6 ? 16 : 11;
    const x = 24 - Math.floor(depth / 2);
    box(x, high, depth, 40 - high, oak);
    rail(x - 1, high - 1, depth + 2, ochre);
    strip(x + 2, high + 4, depth - 4, 34 - high);
    if (kind === 'study' && [0, 1, 2, 4, 6].includes(k)) {
      rail(x, 24, 20);
      top(31, 24, decor[0] || 'Book');
    }
    if (kind === 'closet' && k === 0) box(28, 10, 3, 16, air);
  } else if (kind === 'hearth' || kind === 'shop') {
    const masonry = kind === 'hearth' ? [0, 1, 2, 5, 7].includes(k) : k === 0;
    const high = 8 + (k % 3) * 5;
    if (masonry) {
      if (k === 0) box(17, 5, 7, 19, stone);
      box(15, 16, 18, 25, rust);
      rail(14, 15, 20, stone);
      for (let j = 0; j < 4; j++) {
        r(16, 21 + j * 5, 16, 1, edge);
        r(19 + 6 * (j % 2), 17 + j * 5, 1, 4, ochre);
      }
      if (k !== 7) {
        box(28, 27, 5, 9, ink);
        if (on) r(29, 32, 3, 3, gold);
      }
      if (k === 5) {
        box(17, 9, 14, 10, rust);
        r(17, 10, 14, 2, red);
        line(17, 10, 24, 4, ink);
        line(24, 4, 30, 10, ink);
      }
      if (k === 2) top(25, 15, 'Teapot');
    } else {
      post(15, high, 41 - high);
      post(29, high, 41 - high);
      rail(14, high, 19);
      rail(14, 24, 19);
      rail(14, 36, 19);
      if (kind === 'shop' && k === 4) {
        oval(25, 22, 8, 9, ink);
        oval(25, 22, 7, 8, ochre);
        gem(25, 22, cream);
      } else if (k === 6) {
        post(22, 6, 20);
        rail(18, 5, 13);
        rail(17, 28, 14);
      } else {
        top(21, 24, kind === 'shop' ? 'Thread' : 'Water jug');
        top(26, 36, kind === 'shop' ? 'Cloth roll' : 'Teacup');
      }
    }
  } else if (kind === 'plants') {
    box(16, 30, 16, 11, c);
    rail(15, 30, 18, sand);
    if (k === 4) {
      for (let i = 0; i < 4; i++) box(17, 11 + i * 5, 14, 5, ochre);
    } else if (k === 5) {
      post(23, 20, 12);
      oval(24, 20, 8, 4, water);
      r(24, 13, 1, 7, air);
    } else {
      if (k === 3) box(16, 13, 16, 20, water);
      sprig(20, 31, 6);
      sprig(27, 31, 6);
      if (k === 7) {
        for (const x of [19, 27]) {
          r(x, 18, 2, 14, edge);
          oval(x, 17, 4, 10, pine);
          oval(x, 14, 3, 7, leaf);
        }
      }
      if (k === 0) {
        r(22, 15, 3, 16, edge);
        oval(23, 15, 8, 9, pine);
        oval(22, 13, 6, 6, leaf);
        gem(21, 14, gold);
      }
      if (k === 6 || k === 1) for (let j = 0; j < 4; j++) gem(17 + j * 4, 22 + (j % 2) * 3, rust);
    }
  } else {
    const high = kind === 'stall' ? 6 + (k % 3) * 3 : 10;
    post(15, high, 41 - high);
    post(30, high, 41 - high);
    strip(14, high - 2, 20, 8);
    rail(14, 35, 20);
    if (kind === 'stall') {
      box(16, 24, 16, 14, oak);
      rail(14, 23, 20);
      top(
        21,
        23,
        [
          'Fruit bowl',
          'Honey jar',
          'Cloth roll',
          'Letter',
          'Blue vase',
          'Loaf',
          'Leaf pot',
          'Blossom',
        ][k]
      );
    } else if (k === 1) {
      for (let j = 0; j < 3; j++) rail(23 - j * 2, 24 + j * 4, 10 + j * 2, stone);
    } else if (k === 2 || k === 4 || k === 7) {
      for (let j = 0; j < 3; j++) post(18 + 4 * j, 20, 17);
      rail(16, 20, 15);
    } else {
      strip(16, 27, 16, 7);
      if (k === 5) sprig(25, 28, 7);
    }
  }
}

export function drawComponent(g, design, slot, p, f) {
  const t = tools(g),
    c = swatch(f);
  if (slot === 'main') centre(t, design.family.kind, design.main.id, c, p, [], true);
  else sidePiece(t, design.family[slot], design[slot].id, 24, 40, c, true);
}

export function drawSuite(g, design, p, f, cell = {}) {
  const { family, main, left, right } = design;
  const t = tools(g),
    c = swatch(f),
    turn = cell.turn || 0,
    back = turn === 2,
    side = turn % 2 === 1,
    on = !cell.off;
  const { r, shadow, box, line, tile } = t;
  g.save();
  if (turn === 3) {
    g.translate(48, 0);
    g.scale(-1, 1);
  }
  shadow(12, 40, 24);
  // A short woven runner anchors every three-part set to its plot.
  // The exposed edge keeps the pattern legible even under a tall cabinet.
  r(13, 40, 22, 7, edge);
  tile(14, 41, 20, 5, p, c, cream);
  for (const x of [12, 35]) for (let j = 0; j < 3; j++) r(x, 41 + 2 * j, 1, 1, linen);
  if (side) {
    const away = turn === 1 ? 'left' : 'right',
      near = turn === 1 ? 'right' : 'left';
    sidePiece(t, family[away], design[away].id, 9, 39, c, on, true);
    sideView(t, design, c, p, on, cell.decor || []);
    sidePiece(t, family[near], design[near].id, 39, 44, c, on);
  } else {
    sidePiece(t, family.left, left.id, back ? 42 : 6, 40, c, on, back);
    sidePiece(t, family.right, right.id, back ? 6 : 42, 40, c, on, back);
    if (back) {
      g.translate(48, 0);
      g.scale(-1, 1);
    }
    centre(t, family.kind, main.id, c, p, cell.decor || [], on);
    if (back) {
      const k = main.id;
      switch (family.kind) {
        case 'beds':
          box(13, 29, 22, 11, oak);
          tile(15, 31, 18, 7, p, c, cream);
          for (const x of [12, 33]) box(x, 26, 3, 15, edge);
          break;
        case 'lounge':
          if (k !== 7 && k !== 4) {
            const v = k === 5 ? 29 : 23;
            box(15, v, 18, 35 - v, oak);
            tile(16, v + 1, 16, 33 - v, p, c, linen);
          }
          break;
        case 'dining':
          if (k === 2 || k === 7) box(14, 27, 20, 9, oak);
          else if (k === 6) {
            box(13, 17, 22, 20, c);
            tile(14, 18, 20, 16, p, c, cream);
          }
          break;
        case 'study':
        case 'closet': {
          if (family.kind === 'closet' && [3, 4, 6].includes(k)) break;
          if (family.kind === 'study' && [1, 6].includes(k)) {
            box(14, 25, 20, 6, ochre);
            break;
          }
          const h = family.kind === 'closet' ? 24 : k === 0 || k === 5 ? 16 : 22;
          box(14, 37 - h, 20, h, oak);
          for (const a of [17, 23, 29]) r(a, 38 - h, 1, h - 2, edge);
          line(15, 35, 32, 39 - h, sand);
          break;
        }
        case 'hearth':
          if (![0, 1, 2, 7].includes(k)) break;
          box(15, 24, 18, 16, stone);
          for (const y of [28, 33]) r(16, y, 16, 1, grey);
          r(18, 25, 1, 3, grey);
          r(25, 28, 1, 5, grey);
          r(21, 33, 1, 6, grey);
          break;
        case 'shop':
          line(14, 37, 33, 29, edge);
          line(14, 38, 33, 30, ochre);
          break;
        case 'stall':
          box(14, 29, 20, 8, oak);
          tile(15, 30, 18, 6, p, c, sand);
          break;
        case 'plants':
          r(21, 35, 6, 2, sand);
          break;
        case 'porch':
          if (k !== 1) box(12, 29, 24, 4, sand);
          break;
      }
    }
  }
  g.restore();
}
