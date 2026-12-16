// Native diagram for a fitting, shown separately from the wearer. Each
// slot shares construction parts but the actual fitting changes by item.
import { tools, inks, swatch } from '../life/pixels.js';
import { actions } from './equipment.js';
const {
  ink,
  night,
  edge,
  oak,
  sand,
  ochre,
  cream,
  light,
  glint,
  gold,
  air,
  water,
  jade,
  sea,
  plum,
  rust,
  red,
  stone,
  grey,
  green,
  leaf,
} = inks;
export const diagram = { w: 20, h: 18 };
export function drawDevice(g, slot, id, x = 0, y = 0, tier = 0) {
  const spec = actions[slot * 10 + id];
  if (!spec) return;
  const p = tools(g);
  const { r, dot, line, box, oval, gem } = {
    r: (a, b, w, h, c) => p.r(x + a, y + b, w, h, c),
    dot: (a, b, c) => p.dot(x + a, y + b, c),
    line: (a, b, z, k, c) => p.line(x + a, y + b, x + z, y + k, c),
    box: (a, b, w, h, c, border = ink) => p.box(x + a, y + b, w, h, c, border),
    oval: (a, b, w, h, c) => p.oval(x + a, y + b, w, h, c),
    gem: (a, b, c) => p.gem(x + a, y + b, c),
  };
  const base = [swatch(12), gold, sea, ochre][spec.material];
  const trim = [water, cream, air, sand][spec.material];
  const accent = [plum, red, leaf, swatch(13), rust, jade, swatch(10)][slot];
  const tab = (u, v, w = 4, h = 5, c = base) => box(u, v, w, h, c);
  function glass(a, b, d, lit = false) {
    oval(a, b, d, d, ink);
    oval(a, b, d - 1, d - 1, lit ? gold : sea);
    oval(a, b, d - 2, d - 2, lit ? light : air);
    r(a - 1, b - 1, 2, 1, glint);
    dot(a + 1, b + 1, lit ? cream : water);
  }
  function band(a, b, w, h, c = base) {
    box(a, b, w, h, c);
    r(a + 1, b + 1, w - 2, 1, trim);
    for (let i = 2; i < w - 1; i += 3) dot(a + i, b + h - 2, ink);
  }
  function ring(a, b, z, h) {
    oval(a, b, z, h, ink);
    oval(a, b, z - 1, h - 1, base);
    oval(a, b, z - 2, h - 2, edge);
    r(a - z + 2, b - h + 1, z, 1, cream);
  }
  function pocket(a, b, w, h) {
    box(a, b, w, h, base);
    box(a, b, w, Math.ceil(h / 2), accent);
    dot(a + Math.floor(w / 2), b + Math.floor(h / 2), gold);
  }
  const stitch = (a, b, n, c = cream) => {
    for (let i = 0; i < n; i++) dot(a + 2 * i, b, c);
  };
  if (slot === 0) {
    if (id === 0) {
      band(1, 5, 17, 6, edge);
      tab(5, 3, 9, 10, grey);
      glass(9, 8, 4, true);
    } else if (id === 1) {
      box(1, 4, 18, 5, edge);
      box(3, 6, 15, 7, jade);
      r(4, 7, 12, 3, sea);
      line(6, 10, 9, 7, air);
      line(10, 10, 13, 7, water);
    } else if (id === 2) {
      band(1, 7, 18, 4, night);
      glass(6, 9, 4);
      glass(14, 9, 3);
    } else if (id === 3) {
      band(2, 4, 16, 6, grey);
      tab(4, 8, 11, 6, night);
      r(5, 10, 9, 1, green);
      r(9, 9, 2, 3, glint);
    } else if (id === 4) {
      band(1, 5, 18, 5, edge);
      tab(6, 4, 7, 10, jade);
      for (let i = 0; i < 3; i++) r(8, 6 + i * 2, 3, 1, i === 1 ? gold : air);
    } else if (id === 5) {
      band(2, 4, 16, 6, night);
      r(3, 10, 2, 4, ink);
      r(15, 10, 2, 4, ink);
      glass(4, 12, 3, true);
      glass(15, 12, 3, true);
    } else if (id === 6) {
      tab(2, 2, 7, 5, grey);
      r(7, 6, 2, 5, ink);
      tab(7, 9, 6, 3);
      glass(13, 10, 5);
    } else if (id === 7) {
      band(1, 4, 17, 6, oak);
      tab(4, 5, 12, 9, grey);
      glass(4, 9, 4);
      glass(14, 9, 5);
      r(8, 6, 2, 6, cream);
    } else if (id === 8) {
      band(1, 5, 18, 5, grey);
      box(5, 4, 10, 10, night);
      r(7, 6, 6, 6, air);
      for (let i = 0; i < 3; i++) r(8, 7 + i * 2, i === 1 ? 3 : 4, 1, jade);
    } else {
      band(1, 6, 18, 6, oak);
      r(8, 1, 4, 7, edge);
      tab(6, 1, 8, 4, gold);
      glass(10, 9, 5, true);
    }
  } else if (slot === 1) {
    if (id === 0) {
      box(5, 3, 10, 12, accent);
      band(4, 4, 12, 4);
      band(4, 10, 12, 4);
      tab(9, 5, 4, 7, grey);
    }
    if (id === 1) {
      band(1, 6, 18, 6);
      box(5, 4, 10, 10, edge);
      box(6, 5, 8, 6, jade);
      stitch(7, 7, 3);
      r(7, 11, 4, 1, gold);
    }
    if (id === 2) {
      box(5, 4, 10, 11, base);
      for (let i = 0; i < 4; i++) box(4 + i * 3, 2, 3, 6, accent);
      box(2, 7, 5, 5, accent);
      band(5, 12, 10, 4);
    }
    if (id === 3) {
      band(4, 4, 12, 10);
      box(6, 2, 4, 14, grey);
      box(10, 4, 3, 10, gold);
      stitch(7, 7, 3, ink);
    }
    if (id === 4) {
      for (let j = 0; j < 2; j++) {
        line(4, 2 + j, 8, 12 + j, ink);
        line(15, 2 + j, 11, 12 + j, ink);
      }
      box(2, 8, 16, 7, accent);
      r(3, 8, 14, 2, trim);
      stitch(4, 13, 6);
    }
    if (id === 5) {
      box(2, 5, 9, 8, base);
      box(8, 7, 10, 8, accent);
      oval(9, 9, 4, 4, edge);
      gem(9, 9, cream);
      r(14, 8, 1, 6, trim);
    }
    if (id === 6) {
      band(3, 6, 14, 8);
      box(4, 3, 12, 7, accent);
      r(5, 6, 10, 2, cream);
      stitch(5, 6, 5, edge);
    }
    if (id === 7) {
      box(3, 4, 5, 12, grey);
      box(12, 4, 5, 12, grey);
      box(3, 7, 14, 7, base);
      r(5, 9, 10, 2, trim);
    }
    if (id === 8) {
      band(1, 5, 18, 7, accent);
      box(4, 3, 12, 11, base);
      for (let i = 0; i < 3; i++) {
        box(6 + i * 3, 5, 3, 6, night);
        dot(7 + i * 3, 7, gold);
      }
    }
    if (id === 9) {
      box(6, 2, 8, 14, grey);
      for (let i = 0; i < 3; i++) band(3, 3 + i * 4, 14, 4, accent);
      r(9, 3, 2, 11, trim);
    }
  } else if (slot === 2) {
    if (id === 0 || id === 9) {
      for (const a of [5, 14]) {
        oval(a, 10, 4, 6, ink);
        oval(a, 10, 3, 5, base);
        oval(a, 12, 2, 2, trim);
        if (id === 9) {
          oval(a, 5, 4, 4, edge);
          oval(a, 5, 3, 3, green);
          r(a - 1, 4, 3, 1, cream);
        }
      }
    } else {
      box(9, 2, 7, 13, accent);
      box(3, 9, 13, 6, accent);
      r(2, 11, 2, 4, ink);
      r(3, 13, 13, 3, ink);
      r(3, 14, 11, 1, stone);
      if (id === 1) {
        tab(11, 4, 6, 6);
        gem(14, 7, glint);
      }
      if (id === 2) {
        band(8, 4, 9, 5);
        r(3, 11, 11, 1, gold);
        gem(5, 10, glint);
      }
      if (id === 3) {
        box(12, 3, 5, 11, grey);
        glass(13, 10, 3);
      }
      if (id === 4) {
        band(1, 12, 17, 5);
        tab(12, 6, 4, 8, oak);
      }
      if (id === 5) {
        oval(6, 13, 5, 2, base);
        oval(13, 13, 4, 2, base);
        r(6, 12, 8, 1, cream);
      }
      if (id === 6)
        for (let j = 0; j < 3; j++) {
          line(8, 3 + j * 2, 12, 5 + j * 2, trim);
          line(12, 3 + j * 2, 8, 5 + j * 2, cream);
        }
      if (id === 7) {
        for (let j = 0; j < 5; j++) r(2 + j * 3, 13, 2, 4, grey);
        r(2, 13, 15, 2, gold);
      }
      if (id === 8) {
        tab(13, 7, 5, 6);
        stitch(3, 11, 4, gold);
        r(4, 15, 11, 1, green);
      }
    }
  } else if (slot === 3) {
    if (id === 0) {
      box(4, 2, 12, 14, base);
      for (let j = 0; j < 3; j++) box(5, 3 + j * 4, 10, 4, accent);
    }
    if (id === 1 || id === 8) {
      for (const a of [3, 13]) box(a, 2, 4, 13, base);
      for (let i = 0; i < 2; i++) {
        line(4 + i, 3, 14 + i, 13, ink);
        line(14 + i, 3, 4 + i, 13, ink);
      }
      if (id === 8) band(2, 10, 16, 5, accent);
      gem(9, 8, id === 1 ? cream : gold);
    }
    if (id === 2 || id === 3) {
      box(8, 1, 5, 16, id === 2 ? grey : base);
      for (let i = 0; i < id + 1; i++) band(3, 2 + i * 4, 14, 4, i % 2 ? base : accent);
      r(9, 2, 2, 13, trim);
    }
    if (id === 4 || id === 9) {
      box(4, 1, 3, 16, grey);
      box(13, 1, 3, 16, grey);
      for (const v of [3, 10]) box(3, v, 14, 4, base);
      if (id === 9) {
        pocket(6, 3, 8, 10);
        r(8, 6, 3, 1, gold);
      }
    }
    if (id === 5) {
      band(3, 3, 14, 4);
      ring(6, 10, 5, 6);
      ring(13, 10, 5, 6);
      band(4, 12, 12, 4, accent);
    }
    if (id === 6) {
      band(1, 4, 18, 5, edge);
      for (const a of [5, 14]) ring(a, 11, 4, 5);
    }
    if (id === 7) {
      band(1, 6, 18, 7, accent);
      pocket(2, 4, 7, 10);
      pocket(11, 4, 7, 10);
    }
  } else if (slot === 4) {
    band(1, 6, 18, 6, edge);
    if (id === 0) {
      box(8, 1, 5, 6, grey);
      box(6, 4, 9, 12, sea);
      band(5, 8, 11, 5);
    }
    if (id === 1) {
      glass(10, 9, 6, true);
      line(10, 9, 12, 6, ink);
      r(8, 1, 4, 3, grey);
    }
    if (id === 2) {
      box(5, 3, 11, 12, grey);
      box(6, 4, 9, 7, night);
      stitch(7, 7, 4, trim);
      gem(10, 12, gold);
    }
    if (id === 3) {
      tab(3, 5, 14, 9, night);
      r(5, 7, 10, 4, green);
      r(8, 7, 4, 4, cream);
      dot(10, 9, ink);
    }
    if (id === 4) for (const u of [4, 10, 16]) ring(u, 10, 3, 5);
    if (id === 5) {
      box(6, 3, 9, 13, base);
      oval(10, 5, 5, 3, ink);
      oval(10, 5, 4, 2, ochre);
      band(5, 10, 11, 5, accent);
    }
    if (id === 6) {
      box(2, 9, 16, 7, base);
      for (const a of [4, 9, 14]) tab(a, 4, 3, 8, grey);
      r(3, 10, 14, 2, trim);
    }
    if (id === 7) {
      for (const a of [2, 8, 14]) tab(a, 4, 5, 10, sea);
      stitch(4, 8, 6, cream);
    }
    if (id === 8) {
      pocket(3, 2, 14, 14);
      for (let i = 1; i < 4; i++) r(4 + 3 * i, 3, 1, 11, cream);
    }
    if (id === 9) {
      pocket(4, 1, 12, 16);
      pocket(7, 7, 10, 8);
      r(6, 3, 1, 12, edge);
    }
  } else if (slot === 5) {
    box(5, 3, 10, 13, base);
    box(2, 3, 5, 7, base);
    box(13, 3, 5, 7, base);
    r(8, 3, 4, 2, night);
    r(9, 5, 2, 10, accent);
    if (id === 0) for (let i = 0; i < 4; i++) stitch(6, 5 + 2 * i, 4, water);
    if (id === 1) for (let i = 0; i < 5; i++) line(6 + i, 8, 8 + i, 12, trim);
    if (id === 2) {
      band(1, 7, 6, 4, accent);
      band(13, 7, 6, 4, accent);
    }
    if (id === 3) {
      box(1, 2, 6, 5, accent);
      box(13, 2, 6, 5, accent);
      r(7, 12, 6, 2, cream);
    }
    if (id === 4) {
      pocket(2, 8, 7, 8);
      pocket(11, 8, 7, 8);
    }
    if (id === 5) pocket(6, 8, 8, 7);
    if (id === 6) {
      r(8, 4, 4, 11, gold);
      for (let i = 0; i < 5; i++) r(8, 5 + i * 2, 2, 1, ink);
    }
    if (id === 7) {
      for (let i = 0; i < 4; i++) r(6, 6 + 2 * i, 8, 1, night);
    }
    if (id === 8) {
      for (const u of [1, 14]) for (let j = 0; j < 3; j++) box(u, 3 + 3 * j, 5, 4, accent);
    }
    if (id === 9) {
      box(5, 1, 10, 6, accent);
      r(8, 3, 4, 2, night);
      r(6, 12, 8, 2, edge);
    }
  } else {
    const pad = id % 2;
    band(2, 5, 16, 8, id < 5 ? grey : accent);
    if (pad) oval(10, 9, 7, 7, night);
    else box(4, 2, 12, 14, night);
    const pulse = id === 2 || id === 9 ? gold : air;
    if (id === 0) {
      line(8, 5, 8, 12, pulse);
      line(12, 5, 12, 12, pulse);
    }
    if (id === 1 || id === 7) {
      for (let i = 0; i < 9; i++) r(6 + i, 8 - (i % 4 === 2 ? 2 : 0), 1, 2 + (i % 3), pulse);
      if (id === 7) stitch(7, 12, 4, gold);
    }
    if (id === 2) {
      box(7, 5, 7, 8, accent, pulse);
      gem(10, 9, light);
    }
    if (id === 3) {
      r(9, 5, 2, 5, gold);
      r(9, 11, 2, 2, red);
    }
    if (id === 4 || id === 8) {
      for (const u of [7, 10]) {
        line(u, 6, u + 3, 9, pulse);
        line(u + 3, 9, u, 12, pulse);
      }
      if (id === 4) r(7, 13, 7, 1, glint);
    }
    if (id === 5) {
      oval(10, 9, 4, 4, sea);
      gem(10, 9, cream);
    }
    if (id === 6 || id === 9) for (let j = 0; j < 3; j++) stitch(7 + (j % 2), 6 + 3 * j, 3, pulse);
  }
  if (tier) {
    gem(17, 3, tier > 1 ? gold : air);
    dot(17, 3, light);
  }
}
