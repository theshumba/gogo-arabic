import { inks, ornament } from './pixels.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  linen,
  cream,
  glint,
  gold,
  rust,
  red,
  stone,
  grey,
  limestone,
  leaf,
  pine,
  green,
  jade,
  sea,
  water,
  air,
  shade,
  violet,
} = inks;
const spines = [rust, jade, ochre, linen, violet, sea];
export function sidePiece(t, group, id, x, y, c, on = true, back = false) {
  const { r, dot, box, line, shadow, oval, gem, sprig, aureole } = t;
  const prop = (name, yy = y) => ornament(t, name, x, yy, c, on);
  const base = (h, w = 9, col = oak) => box(x - Math.floor(w / 2), y - h, w, h, col);
  const slab = (v, w = 11, col = sand) => box(x - Math.floor(w / 2), v, w, 3, col);
  const pole = (h, w = 3, col = oak) => {
    base(h, w, col);
    slab(y - 3, 9, oak);
  };
  const rack = (h, n = 2) => {
    for (const dx of [-4, 3]) r(x + dx, y - h, 2, h, ink);
    for (let j = 0; j < n; j++)
      slab(y - h + Math.floor((j * (h - 6)) / Math.max(1, n - 1)), 11, oak);
  };
  const books = (v) => {
    for (let i = 0; i < 3; i++) {
      box(x - 4 + i * 3, v - 5 - i, 3, 6 + i, spines[(i + id) % 6]);
      dot(x - 3 + i * 3, v - 3, cream);
    }
  };
  const wicket = (v, col = ochre, h = 7) => {
    box(x - 4, v - h, 9, h, col);
    for (let j = 1; j < h - 2; j++)
      for (let i = 0; i < 3; i++) dot(x - 3 + 2 * i + (j % 2), v - h + 1 + j, sand);
    slab(v - h - 1);
  };
  const cup = (v, col = limestone) => {
    box(x - 3, v - 5, 7, 6, col);
    r(x - 4, v - 5, 9, 1, ink);
    r(x - 2, v - 3, 5, 1, cream);
  };
  const rose = (dx, v, col) => {
    line(x, y - 4, x + dx, v, pine);
    r(x + dx - 1, v + 2, 3, 1, green);
    gem(x + dx, v, col);
    dot(x + dx, v, cream);
  };
  const drawer = (v, col = oak) => {
    box(x - 4, v - 5, 9, 6, col);
    r(x - 1, v - 3, 3, 2, edge);
    dot(x, v - 3, gold);
  };
  shadow(x - 5, y - 1, 9);
  switch (group) {
    case 'lamps': {
      const glow = on ? gold : grey,
        inner = on ? glint : stone;
      const light = (u, v, w = 7, h = 9) => {
        box(u - Math.floor(w / 2), v - h, w, h, glow);
        r(u - 1, v - h + 2, 2, h - 4, inner);
        if (on) aureole(u, v - Math.floor(h / 2), 8);
      };
      if (id === 0) {
        for (const a of [-4, 0, 4]) line(x + a, y, x, y - 13, ink);
        r(x, y - 16, 1, 8, gold);
        light(x, y - 14);
        slab(y - 24);
        gem(x, y - 25, gold);
      } else if (id === 1) {
        base(6, 9, ochre);
        base(18, 5, water);
        light(x, y - 6, 5, 12);
        slab(y - 19, 7, oak);
        r(x - 1, y - 22, 3, 3, ink);
      } else if (id === 2) {
        pole(28);
        light(x, y - 5, 9, 23);
        for (let k = 0; k < 3; k++) r(x - 4, y - 11 - k * 6, 9, 1, edge);
        slab(y - 29, 11, oak);
      } else if (id === 3) {
        r(x - 4, y - 31, 2, 31, edge);
        slab(y - 32);
        for (let j = 0; j < 5; j++) dot(x + 1, y - 29 + j, j % 2 ? gold : ink);
        light(x + 1, y - 14, 7, 10);
        gem(x + 1, y - 13, gold);
      } else if (id === 4) {
        pole(11);
        line(x, y - 10, x - 3, y - 15, ink);
        line(x - 3, y - 15, x + 2, y - 21, edge);
        light(x + 2, y - 15, 5, 7);
        box(x - 2, y - 21, 8, 4, c);
      } else if (id === 5) {
        base(8, 7, c);
        slab(y - 9);
        light(x - 3, y - 9, 3, 6);
        light(x, y - 9, 3, 9);
        light(x + 3, y - 9, 3, 5);
        if (on) {
          dot(x - 3, y - 16, gold);
          dot(x, y - 19, gold);
          dot(x + 3, y - 15, gold);
        }
      } else if (id === 6) {
        pole(20);
        oval(x, y - 23, 5, 6, ink);
        oval(x, y - 23, 4, 5, glow);
        gem(x - 1, y - 24, inner);
        if (on) aureole(x, y - 23, 9);
      } else {
        base(5, 7, ochre);
        light(x, y - 4, 9, 9);
        slab(y - 14, 11, rust);
        for (let j = 0; j < 4; j++) r(x - 3 + j, y - 15 - j, 7 - j * 2, 1, j === 3 ? ink : ochre);
      }
      break;
    }
    case 'linen':
      if (id === 0) {
        drawer(y);
        drawer(y - 5);
        slab(y - 11);
      } else if (id === 1) {
        rack(12, 2);
        for (let j = 0; j < 3; j++) box(x - 4 + (j % 2), y - 12 - j * 3, 9, 4, j === 1 ? c : linen);
      } else if (id === 2) {
        pole(25);
        slab(y - 24);
        box(x - 3, y - 22, 7, 15, c);
        r(x, y - 21, 1, 12, linen);
        line(x - 4, y - 20, x, y - 24, ink);
        line(x, y - 24, x + 4, y - 20, ink);
        gem(x, y - 26, gold);
      } else if (id === 3) {
        base(15, 7, c);
        oval(x, y - 14, 3, 2, ink);
        oval(x, y - 14, 2, 1, linen);
        dot(x, y - 14, c);
        r(x - 3, y - 6, 7, 3, edge);
        r(x - 3, y - 6, 7, 1, sand);
      } else if (id === 4) {
        rack(10);
        for (const dx of [-3, 1]) {
          box(x + dx, y - 14, 3, 5, c);
          dot(x + dx + 1, y - 12, cream);
        }
      } else if (id === 5) {
        rack(28, 4);
        r(x - 3, y - 25, 5, 9, c);
        r(x - 3, y - 18, 5, 1, cream);
        r(x - 2, y - 10, 6, 6, linen);
      } else if (id === 6) {
        wicket(y);
        oval(x, y - 9, 4, 2, edge);
        r(x - 3, y - 10, 7, 2, sand);
        dot(x, y - 12, ink);
      } else {
        pole(30);
        for (let k = 0; k < 3; k++) {
          slab(y - 30 + 8 * k);
          r(x - 3 + (k % 2), y - 28 + 8 * k, 6, 5, [c, jade, rust][k]);
        }
      }
      break;
    case 'tea':
      if (id === 0) {
        base(6, 9, rust);
        sprig(x, y - 6, 5);
        slab(y - 7);
      } else if (id === 1) {
        base(10, 7, edge);
        slab(y - 11);
        prop('Coffee pot', y - 11);
        dot(x - 2, y - 20, glint);
      } else if (id === 2) {
        for (const a of [-4, 2]) r(x + a, y - 6, 2, 6, ink);
        slab(y - 6);
        prop('Teapot', y - 6);
      } else if (id === 3) {
        base(8, 9, oak);
        box(x - 3, y - 23, 7, 16, air);
        r(x - 2, y - 18, 5, 9, sea);
        r(x - 1, y - 20, 1, 9, glint);
        slab(y - 24);
        r(x + 1, y - 10, 5, 2, ink);
        dot(x + 4, y - 8, gold);
      } else if (id === 4) {
        pole(22);
        slab(y - 22);
        for (let k = 0; k < 3; k++) prop('Teacup', y - 5 - 6 * k);
      } else if (id === 5) {
        pole(15, 5);
        slab(y - 15);
        prop('Honey jar', y - 15);
      } else if (id === 6) {
        wicket(y, ochre, 6);
        prop('Date plate', y - 7);
      } else {
        base(14, 9, c);
        slab(y - 16, 11, oak);
        box(x - 2, y - 19, 5, 4, gold);
        gem(x, y - 8, cream);
      }
      break;
    case 'pantry':
      if (id === 0) {
        oval(x, y - 9, 5, 9, ink);
        oval(x, y - 9, 4, 8, rust);
        slab(y - 19, 7);
        r(x - 3, y - 11, 7, 2, cream);
        r(x - 2, y - 15, 1, 3, sand);
      } else if (id === 1) {
        base(9, 11, oak);
        slab(y - 10);
        prop('Loaf', y - 10);
      } else if (id === 2) {
        pole(27);
        slab(y - 27);
        for (const a of [-3, 3]) {
          r(x + a, y - 24, 1, 10, ink);
          oval(x + a, y - 13, 1, 2, ochre);
        }
      } else if (id === 3) {
        rack(28, 3);
        prop('Glass flask', y - 6);
        prop('Water jug', y - 17);
      } else if (id === 4) {
        base(16, 9, oak);
        for (const k of [2, 12]) slab(y - k - 2, 11, grey);
        r(x - 1, y - 11, 2, 6, sand);
        r(x - 3, y - 16, 7, 1, cream);
      } else if (id === 5) {
        for (const [k, name] of ['Honey jar', 'Glass flask', 'Blue vase'].entries())
          prop(name, y - k * 7);
      } else if (id === 6) {
        rack(24, 4);
        for (let j = 0; j < 3; j++) for (const dx of [-2, 1]) r(x + dx, y - 21 + 6 * j, 2, 2, gold);
      } else {
        wicket(y);
        prop('Fruit bowl', y - 8);
      }
      break;
    case 'desk':
      if (id === 0) {
        for (const a of [-3, 0, 3]) box(x + a - 1, y - 18 - (a === 0 ? 5 : 0), 3, 15, cream);
        wicket(y, c, 11);
      } else if (id === 1) {
        rack(29, 3);
        books(y - 5);
        books(y - 17);
      } else if (id === 2) {
        pole(12);
        slab(y - 12);
        prop('Ink pot', y - 12);
      } else if (id === 3) {
        pole(17);
        box(x - 4, y - 24, 9, 10, c);
        r(x - 2, y - 20, 5, 1, ink);
        r(x - 1, y - 20, 4, 3, cream);
      } else if (id === 4) {
        for (let j = 0; j < 4; j++) {
          box(x - 4 + (j % 2), y - 3 - j * 3, 9, 4, spines[j]);
          r(x - 2, y - 2 - j * 3, 4, 1, cream);
        }
      } else if (id === 5) {
        for (const a of [-4, 4]) line(x + a, y, x, y - 18, ink);
        box(x - 5, y - 22, 11, 14, pine);
        for (let j = 0; j < 3; j++) r(x - 3, y - 18 + j * 3, 5 + (j % 2), 1, cream);
      } else if (id === 6) {
        base(15, 7, oak);
        box(x - 5, y - 18, 8, 12, linen);
        gem(x - 1, y - 12, c);
        r(x + 2, y - 16, 3, 11, cream);
      } else {
        pole(30);
        box(x - 5, y - 33, 11, 13, cream);
        r(x - 4, y - 32, 9, 3, c);
        for (let i = 0; i < 9; i++) dot(x - 3 + (i % 3) * 3, y - 27 + Math.floor(i / 3) * 2, ink);
      }
      break;
    case 'plants':
      if (id === 0) {
        rose(-2, y - 17, red);
        rose(2, y - 14, rust);
        rose(0, y - 20, red);
        prop('Blue vase');
      } else if (id === 1) {
        r(x - 5, y - 27, 2, 27, edge);
        slab(y - 27);
        for (const a of [-3, 3]) line(x, y - 24, x + a, y - 14, sand);
        cup(y - 10, c);
        sprig(x, y - 14, 5);
        r(x + 1, y - 10, 1, 7, leaf);
      } else if (id === 2) {
        wicket(y);
        r(x - 1, y - 21, 2, 14, oak);
        oval(x, y - 23, 5, 8, pine);
        oval(x, y - 25, 4, 6, leaf);
        oval(x - 1, y - 26, 3, 4, green);
        gem(x - 2, y - 23, gold);
        dot(x + 2, y - 26, gold);
      } else if (id === 3) {
        for (const a of [-3, 0, 3]) rose(a, y - 12 - Math.abs(a), violet);
        cup(y, rust);
        slab(y - 6, 9, ochre);
      } else if (id === 4) {
        rack(27, 3);
        for (let k = 0; k < 3; k++) {
          cup(y - 5 - k * 11);
          sprig(x, y - 10 - k * 11, 4);
        }
      } else if (id === 5) {
        rack(21, 4);
        for (let k = 0; k < 3; k++) gem(x - 2 + 2 * k, y - 8 - 6 * k, [rust, red, violet][k]);
      } else if (id === 6) {
        wicket(y, oak, 5);
        for (const a of [-2, 2]) sprig(x + a, y - 5, 3);
      } else {
        pole(34);
        for (let k = 0; k < 5; k++) {
          const a = k % 2 ? 2 : -2,
            v = y - 9 - 5 * k;
          line(x - a, v + 4, x + a, v, pine);
          r(x + a - 2, v, 4, 2, leaf);
          gem(x + a, v - 1, k % 2 ? rust : red);
        }
        cup(y, c);
      }
      break;
    case 'tools':
      if (id === 0) {
        rack(22);
        for (let k = 0; k < 3; k++) {
          const a = x - 3 + 3 * k;
          r(a, y - 21, 1, 11, stone);
          r(a - 1, y - 15, 3, 7, c);
        }
      } else if (id === 1) {
        pole(27);
        for (let k = 0; k < 4; k++) oval(x, y - 19 + 3 * k, 4, 2, k % 2 ? linen : ochre);
      } else if (id === 2) {
        for (let k = 0; k < 3; k++) prop('Thread', y - k * 7);
      } else if (id === 3) {
        base(10, 11, oak);
        line(x - 3, y - 10, x + 2, y - 19, edge);
        box(x - 2, y - 20, 8, 4, sand);
      } else if (id === 4) {
        for (const a of [-4, 0, 4]) {
          line(x, y - 3, x + a, y - 15, oak);
          r(x + a - 1, y - 17, 2, 4, a ? c : rust);
        }
        cup(y, ochre);
        slab(y - 7);
      } else if (id === 5) {
        base(9, 11, ochre);
        slab(y - 9, 11, oak);
        r(x - 1, y - 6, 3, 3, ink);
        dot(x, y - 5, gold);
      } else if (id === 6) {
        rack(26, 4);
        for (let k = 0; k < 3; k++) {
          const v = y - 23 + 7 * k;
          r(x - 3, v, 6, 4, [c, sea, rust][k]);
          dot(x, v + 1, gold);
        }
      } else {
        base(9, 7, oak);
        slab(y - 10, 11, stone);
        slab(y - 13, 9, limestone);
        line(x, y - 13, x - 3, y - 18, ink);
        r(x - 4, y - 20, 3, 3, oak);
      }
      break;
    case 'water':
      if (id === 0) {
        oval(x, y - 10, 3, 5, edge);
        oval(x, y - 10, 2, 4, cream);
        wicket(y, sea, 10);
      } else if (id === 1) {
        pole(12);
        slab(y - 13);
        prop('Water jug', y - 13);
        dot(x - 3, y - 17, glint);
      } else if (id === 2) {
        base(21, 9, oak);
        for (const h of [4, 18]) slab(y - h, 11, grey);
        oval(x, y - 21, 4, 2, ink);
        r(x - 2, y - 21, 5, 1, water);
      } else if (id === 3) {
        box(x + 1, y - 10, 5, 7, stone);
        line(x - 1, y - 5, x - 5, y - 12, sea);
        box(x - 3, y - 8, 7, 8, sea);
        r(x - 2, y - 6, 1, 4, water);
      } else if (id === 4) {
        pole(14, 5);
        cup(y - 12, water);
        r(x - 5, y - 17, 11, 2, cream);
      } else if (id === 5) {
        rack(30, 2);
        for (let k = 0; k < 3; k++) cup(y - 18 + 5 * k, k === 0 ? sea : ochre);
        dot(x, y - 7, water);
      } else if (id === 6) {
        rack(27);
        box(x - 4, y - 28, 9, 12, air);
        r(x - 3, y - 23, 7, 6, sea);
        r(x - 2, y - 26, 1, 7, glint);
        r(x, y - 16, 1, 4, ink);
        dot(x, y - 10, water);
      } else {
        pole(21, 5, sea);
        box(x - 1, y - 24, 7, 4, stone);
        r(x - 5, y - 18, 5, 2, ink);
        r(x - 5, y - 17, 2, 3, ink);
        dot(x - 4, y - 11, water);
      }
      break;
    case 'store':
      if (id === 0) {
        wicket(y, oak, 8);
        r(x - 3, y - 8, 7, 1, edge);
      } else if (id === 1) {
        base(14, 11, c);
        box(x - 2, y - 16, 5, 3, edge);
        for (const a of [-3, 2]) r(x + a, y - 13, 1, 12, sand);
      } else if (id === 2) {
        for (let j = 0; j < 3; j++)
          box(x - 4 + j * 3, y - 23 - j * 3, 4, 23 + j * 3, j % 2 ? oak : sand);
        r(x - 4, y - 13, 10, 2, edge);
      } else if (id === 3) {
        base(32, 9, oak);
        slab(y - 33);
        box(x - 3, y - 29, 7, 23, c);
        dot(x + 2, y - 17, gold);
      } else if (id === 4) {
        for (const a of [-2, 2]) {
          const v = y - 6 - (a < 0 ? 2 : 0);
          oval(x + a, v, 3, 6, edge);
          oval(x + a, v, 2, 5, linen);
          r(x + a - 2, v - 6, 5, 1, oak);
        }
      } else if (id === 5) {
        rack(24);
        wicket(y - 16, ochre, 8);
        wicket(y - 5, c, 7);
      } else if (id === 6) {
        for (const a of [-3, 0, 3]) box(x + a - 1, y - 18 - (a === 0 ? 4 : 0), 3, 18, ochre);
        r(x - 4, y - 13, 9, 2, c);
        r(x - 4, y - 5, 9, 2, edge);
      } else {
        drawer(y);
        drawer(y - 5);
        sprig(x, y - 10, 4);
      }
      break;
    case 'street':
      if (id === 0) {
        pole(18);
        box(x - 5, y - 22, 11, 10, cream);
        r(x - 3, y - 18, 7, 1, edge);
        gem(x + 1, y - 15, c);
      } else if (id === 1) {
        pole(30);
        for (let j = 0; j < 2; j++) {
          const v = y - 28 + j * 7;
          box(x - 4, v, 9, 5, j ? c : ochre);
          gem(x + (j ? 4 : -4), v + 2, edge);
        }
      } else if (id === 2) {
        pole(28);
        oval(x, y - 29, 5, 6, ink);
        oval(x, y - 29, 4, 5, cream);
        line(x, y - 29, x - 1, y - 32, ink);
        r(x, y - 29, 3, 1, oak);
      } else if (id === 3) {
        base(19, 9, c);
        slab(y - 20);
        r(x - 3, y - 16, 7, 2, ink);
        box(x - 2, y - 12, 5, 4, cream);
      } else if (id === 4) {
        for (let k = 0; k < 3; k++) {
          box(x - 5 + (k % 2), y - 6 - 5 * k, 10, 6, [c, oak, ochre][k]);
          r(x, y - 5 - 5 * k, 2, 4, sand);
        }
      } else if (id === 5) {
        pole(17);
        slab(y - 18, 11, ochre);
        for (const a of [-3, 3]) {
          r(x + a, y - 15, 1, 5, ink);
          r(x + a - 2, y - 10, 5, 2, gold);
        }
      } else if (id === 6) {
        pole(24);
        oval(x, y - 22, 5, 7, edge);
        oval(x, y - 22, 4, 6, linen);
        sprig(x, y - 17, 4);
        r(x - 3, y - 15, 7, 1, edge);
      } else {
        for (const a of [-4, 2]) box(x + a, y - 16, 3, 16, sand);
        slab(y - 13);
        slab(y - 6);
      }
      break;
  }
  if (back) {
    r(x - 3, y - 7, 7, 6, shade);
    r(x - 3, y - 8, 7, 1, edge);
  }
}
