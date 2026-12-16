import { tools, inks, swatch, ornament } from './pixels.js';
import { orderBounds } from './joinery.js';
import { trees, lights, fountains } from './gardenFurniture.js';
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
  rust,
  shade,
  limestone,
  red,
} = inks;

function foundation(o) {
  const { x, w, c, i, t, back, open, stored, side, s } = o,
    { r, box, oval, line, dot, shadow } = t;
  const start = x + 1,
    end = x + w - 2,
    width = w - 2;
  const timber = s < 2 ? oak : ochre;
  const hardware = (a, b) => {
    box(a - 1, b, 3, 3, gold);
    dot(a, b, cream);
  };
  function post(a, y = 31, h = 13) {
    r(a, y, 4, h, ink);
    r(a + 1, y, 2, h - 1, timber);
    r(a + 1, y + 1, 1, h - 5, sand);
    r(a + 1, y + h - 4, 2, 1, c);
  }
  function brace(x0, y, x1, y1) {
    for (let j = 0; j < 4; j++)
      line(x0 + j, y, x1 + j, y1, j === 0 || j === 3 ? ink : j === 1 ? sand : oak);
  }
  function cargo(a, b, n) {
    if (back || !open) return;
    for (let j = 0; j < Math.min(stored, n); j++) box(a + j * 5, b, 4, 5, j % 2 ? stone : gold);
  }
  shadow(start - 1, 42, width, 3);
  switch (i) {
    case 0:
      for (const u of [start + 1, end - 3]) {
        r(u, 31, 3, 13, ink);
        r(u + 1, 31, 1, 12, sand);
        dot(u + 1, 41, c);
      }
      if (open) {
        box(start, 34, width, 4, oak);
        r(start + 2, 35, width - 4, 1, cream);
      }
      break;
    case 1:
      brace(start, 30, end - 3, 43);
      brace(end - 3, 30, start, 43);
      hardware(23, 35);
      for (const a of [start, end - 3]) r(a, 43, 4, 1, ink);
      break;
    case 2:
      box(19, 30, 10, 4, oak);
      box(21, 32, 6, 9, ochre);
      r(20, 34, 8, 2, edge);
      r(21, 34, 6, 1, gold);
      box(18, 39, 12, 4, timber);
      box(start, 41, width, 4, oak);
      break;
    case 3:
      for (const a of [start + 3, end - 3]) {
        post(a - 2, 30, 10);
        oval(a, 41, 3, 3, ink);
        oval(a, 41, 2, 2, grey);
        r(a - 1, 40, 2, 2, glint);
      }
      box(start - 1, 36, w, 4, oak);
      cargo(start + 2, 31, 2);
      break;
    case 4:
      box(start, 30, width, 14, oak);
      for (const a of [start + 1, end - 3]) r(a, 43, 3, 2, ink);
      if (!back) {
        box(start + 1, 31, width - 2, 6, sand);
        if (open) {
          box(start + 1, 31, width - 2, 7, night);
          cargo(start + 2, 32, Math.floor((width - 2) / 5));
          box(start, 36, width, 5, ochre);
          hardware(24, 37);
        } else hardware(24, 32);
        box(start + 1, open ? 40 : 36, width - 2, open ? 4 : 7, timber);
        if (!open) hardware(24, 38);
      } else for (let a = start + 3; a < end; a += 5) r(a, 32, 1, 11, edge);
      break;
    case 5:
      for (let a = 0; a < width; a++) {
        const z = Math.abs((2 * a) / (width - 1) - 1);
        const h = z > 0.62 ? 14 : Math.round(4 + 5 * (1 - Math.sqrt(1 - (z / 0.63) ** 2)));
        r(start + a, 30, 1, h, ink);
        if (a && a < width - 1) r(start + a, 31, 1, h - 2, z > 0.78 ? stone : limestone);
      }
      for (const a of [start, end - 4]) box(a, 40, 5, 4, stone);
      if (open) box(start, 39, width, 5, oak);
      break;
    case 6:
      post(start);
      post(end - 3);
      box(start, 37, width, 4, ochre);
      cargo(start + 4, 32, Math.floor((width - 8) / 5));
      break;
    case 7:
      brace(start + Math.floor(width / 4), 30, start - 1, 43);
      brace(end - 3 - Math.floor(width / 4), 30, end - 2, 43);
      r(start - 1, 42, 4, 2, ink);
      r(end - 2, 42, 4, 2, ink);
      break;
    case 8: {
      const door = Math.floor(width * 0.36);
      for (const a of [start, end - door + 1]) {
        box(a, 30, door, 14, timber);
        if (open && !back) {
          box(a + 1, 31, door - 2, 11, night);
          if (stored) box(a + 1, 37, door - 2, 5, c);
          box(a === start ? a - 1 : a + door - 2, 30, 3, 14, ochre);
        } else if (!back) {
          box(a + 1, 31, door - 2, 12, c);
          dot(a + Math.floor(door / 2), 37, gold);
        }
      }
      break;
    }
    case 9:
      for (const a of [start + 1, end - 4]) post(a, 31, 10);
      box(start - 1, 40, w, 4, oak);
      r(start + 1, 43, width - 2, 2, ink);
      r(start + 1, 42, width - 2, 1, sand);
      break;
    case 10:
      if (open) box(start + 2, 30, width - 4, 10, night);
      else for (let a = start; a <= end - 2; a += 5) box(a, 30, 3, 12, ochre);
      box(start, 40, width, 4, oak);
      box(start, 33, width, 3, c);
      if (open) cargo(start + 2, 35, Math.floor((width - 4) / 5));
      break;
    case 11:
      box(start + 4, 30, width - 8, 6, stone);
      box(start + 2, 35, width - 4, 5, limestone);
      box(start, 39, width, 5, stone);
      if (open) box(start - 1, 41, w, 5, c);
      break;
  }
  box(x, 28, w, 4, side ? edge : timber);
  if (!back) {
    r(x + 2, 29, w - 4, 1, sand);
    dot(x + 2, 30, gold);
    dot(x + w - 3, 30, gold);
  }
}

function seat(o) {
  const { x, w, c, k, t, p, back, side, f } = o,
    { r, box, oval, line, tile, dot } = t;
  const a = x + 1,
    b = x + w - 2,
    y = 13 - (k % 3) * 2;
  const post = (d, top = y) => {
    box(d, top, 4, 25 - top, oak);
    r(d, top - 1, 4, 2, ink);
    r(d + 1, top - 1, 2, 1, gold);
  };
  const pad = (u, v, width, h) => {
    box(u, v, width, h, back ? oak : c);
    if (!back && h >= 7) tile(u + 2, v + 2, width - 4, h - 4, p, c, cream);
  };
  if (side) {
    post(x + 1, Math.min(16, y + (f % 4) - 3));
    if (f % 3 === 0 || k > 1) box(x, 11, w / 2, 13, back ? oak : c);
    box(x + 2, 21, w - 2, 9, c);
    if (k > 1) pad(x + 1, 18, w - 4, 10);
    return;
  }
  const width = w - 2;
  switch (f) {
    case 0:
      pad(a, 18, width, 7);
      break;
    case 1:
      post(a, y - 3);
      post(b - 3, y - 3);
      for (let d = y - 3; d <= 20; d += 5) box(a, d, width, 3, ochre);
      break;
    case 2:
      for (const sign of [-1, 0, 1]) {
        const top = sign ? y : y - 5;
        const u = 24 + sign * (w / 2 - 3);
        for (const n of [-2, -1, 0, 1])
          line(24 + n + sign * 2, 24, u + n, top, n === -1 || n === 0 ? sand : ink);
        oval(u, top, 3, 3, ink);
        oval(u, top, 2, 2, c);
      }
      break;
    case 3:
      box(21, 14, 6, 12, oak);
      oval(24, y + 2, w / 2 - 2, 8, ink);
      oval(24, y + 2, w / 2 - 3, 7, ochre);
      oval(24, y + 2, w / 2 - 5, 6, back ? oak : c);
      for (let j = -2; j <= 2; j++) dot(24 + j, y + 2 + Math.abs(j), gold);
      break;
    case 4:
      pad(a + 3, y + 1, width - 6, 24 - y);
      for (const u of [x, x + w - 6]) {
        pad(u, y - 5, 6, 28 - y);
        box(u, y - 6, 6, 3, ochre);
      }
      break;
    case 5:
      post(a, y - 2);
      post(b - 3, y - 2);
      for (let j = 0; j <= 12; j++) {
        const d = Math.round((w / 2 - 5) * Math.abs(Math.cos((Math.PI * j) / 12)));
        for (const sign of [-1, 1]) r(23 + d * sign, 10 + j, 3, 2, oak);
      }
      box(a, 8, width, 4, ochre);
      break;
    case 6:
      oval(24, y + 3, w / 2 - 1, 9, ink);
      oval(24, y + 3, w / 2 - 3, 7, c);
      pad(a, y + 3, width, 22 - y);
      break;
    case 7:
      for (let u = a; u < b - 1; u += 5) {
        box(u, 12, 3, 13, ochre);
        r(u + 1, 13, 1, 3, c);
      }
      box(x, 10, w, 4, oak);
      break;
    case 8:
      for (let n = 0; n < width; n++) {
        const start = y + Math.round(4 * Math.sin((2 * Math.PI * n) / width));
        r(a + n, start, 1, 8, ink);
        r(a + n, start + 1, 1, 6, c);
        dot(a + n, start + 2, cream);
      }
      post(a, y);
      post(b - 3, y);
      break;
    case 9:
      for (let n = 0; n < width; n++) {
        const v = y - 6 + Math.ceil((Math.abs(width / 2 - n) * 16) / width);
        r(a + n, v, 1, 24 - v, ink);
        if (n > 0 && n < width - 1) r(a + n, v + 2, 1, 22 - v, back ? oak : c);
        dot(a + n, v + 1, cream);
      }
      if (!back) {
        tile(a + 2, y + 3, width - 4, 6, p, c, cream);
        r(a + 2, y + 2, width - 4, 1, oak);
      }
      break;
    case 10:
      for (let n = a; n < b; n += 3) r(n, y, 2, 24 - y, oak);
      for (let j = y; j < 24; j += 5) r(a, j, width, 2, sand);
      box(a - 1, y - 1, w, 4, c);
      break;
    case 11:
      post(a, 16);
      post(b - 3, 16);
      for (let n = 0; n < w; n++) {
        const v = y + 2 + Math.round(4 * Math.sin((n * Math.PI) / w));
        r(x + n, v, 1, 5, ink);
        r(x + n, v + 1, 1, 3, ochre);
      }
      break;
  }
  box(x, 22, w, 8, back ? oak : c);
  if (!back) {
    r(a + 1, 23, w - 4, 2, cream);
    r(a + 1, 26, w - 4, 2, c);
    for (let j = a + 2; j < b - 1; j += 6) dot(j, 25, gold);
    if (k === 3 || k === 5)
      for (let j = 1; j < (k === 3 ? 2 : 3); j++)
        r(x + Math.floor((j * w) / (k === 3 ? 2 : 3)), 23, 1, 6, shade);
  }
  if ([1, 2, 4, 5].includes(k))
    for (const d of [x, x + w - 5]) box(d, 20, 5, 10, k === 2 || k === 5 ? c : oak);
}

// A different outline for every worktop. Each tuple is an inset at each
// side, so even the curved edge remains an integer staircase at 1x.
function table(o) {
  const { x, w, c, k, t, f, p, spec, cell, side, back } = o,
    { r, dot, box, tile } = t;
  const span = [17, 13, 16, 15, 17, 12, 19, 15, 19, 11, 14, 10][f] + (k % 3),
    top = 28 - span;
  const planks = [];
  for (let j = span; j >= 0; j--) {
    const n = (2 * j) / span - 1,
      v = Math.abs(n);
    let a = 0,
      b = 0;
    switch (f) {
      case 0:
        a = b = Math.round((w / 2 - 2) * (1 - Math.sqrt(Math.max(0, 1 - v * v))));
        break;
      case 1:
        a = b = Math.max(0, 4 - Math.min(j, span - j));
        break;
      case 2:
        a = b = Math.abs(n) < 0.4 ? 0 : Math.floor(w * 0.24);
        break;
      case 3:
        a = n < -0.05 ? Math.floor(w * 0.42) : 0;
        b = j > span - 3 ? j - span + 3 : 0;
        break;
      case 4:
        a = b = 0;
        break;
      case 5:
        a = Math.round(w * (0.07 - 0.07 * Math.cos(n * Math.PI)));
        b = Math.round(w * (0.2 + 0.18 * Math.sin(Math.PI * n)));
        break;
      case 6:
        a = b = n > 0.14 ? Math.round(w * 0.26) : 1;
        break;
      case 7:
        a = b = Math.round(4 + 3 * Math.sin(n * Math.PI * 2));
        break;
      case 8:
        a = b = Math.min(7, Math.max(0, 9 - Math.min(j, span - j)));
        break;
      case 9:
        a = b = n < -0.2 || n > 0.76 ? Math.round(w * 0.19) : 0;
        break;
      case 10:
        a = b = Math.round(w * 0.34 * v);
        break;
      case 11:
        a = b = Math.round((w / 2 - 2) * (1 - Math.sqrt(1 - ((span - j) / span) ** 2)));
        break;
    }
    const left = x + (back ? b : a),
      right = x + w - 1 - (back ? a : b);
    const yy = top + j;
    if (f === 4 && j < 7) {
      const cut = Math.floor(w * 0.29);
      for (const u of [x, x + w - cut]) {
        r(u, yy, cut, 4, ink);
        r(u + 1, yy + 1, cut - 2, 2, ochre);
        planks.push([u, yy, cut, j]);
      }
      continue;
    }
    r(left, yy, right - left + 1, 4, ink);
    r(left + 1, yy + 1, right - left - 1, 2, n > 0.7 ? oak : ochre);
    planks.push([left, yy, right - left + 1, j]);
  }
  for (const [u, v, d, j] of planks) {
    if (!j) continue;
    if (j === 1) {
      r(u, v - 1, d, 1, ink);
    }
    r(u + 1, v, d - 2, 1, j === 1 || j === span ? cream : j % 6 === 0 ? ochre : sand);
    if (d > 5 && j > 1 && j < span - 1) {
      dot(u + 2, v, c);
      dot(u + d - 3, v, c);
    }
    if (j === span) r(u + 1, v + 1, d - 2, 1, oak);
  }
  const n = side ? 1 : spec.slots;
  const available = w - (f === 3 ? Math.floor(w * 0.3) : f === 5 || f === 7 ? 9 : 4);
  const centreX = 24 + (f === 3 ? (back ? -3 : 3) : 0);
  const width = Math.min(available, Math.max(8, 8 + (n - 1) * 9));
  box(centreX - width / 2, 21, width, 6, c);
  tile(centreX - width / 2 + 1, 22, width - 2, 3, p, c, cream);
  for (let i = 0; i < n; i++) {
    const item = cell.decor?.[i];
    const pos = centreX + (i - (n - 1) / 2) * Math.min(10, (available - 6) / Math.max(1, n - 1));
    if (item) ornament(t, item, pos, 24, c, !cell.off);
    else if ([1, 2, 4].includes(k) && i === 0) {
      if (k === 1) {
        for (let j = -1; j <= 1; j++)
          for (let b = 0; b < 2; b++) r(pos + j * 2, 21 + 2 * b, 2, 2, (b + j) % 2 ? gold : ink);
      } else ornament(t, k === 4 ? 'Book' : 'Scroll', pos, 23, c, true);
    }
  }
}
function cabinet(o) {
  const open = [0, 5, 11].includes(o.i) ? o.cell.doors : o.open;
  const { x, w, t, c, k, f, p, back, side } = o,
    { box, r, dot, line, tile, oval } = t;
  const y = 6 + (k % 3),
    h = 30 - y,
    edgeX = x + w - 1;
  const section = (a, b, width, height) => {
    box(a, b, width, height, oak);
    if (back || side) {
      for (let j = a + 4; j < a + width - 2; j += 5) r(j, b + 2, 1, height - 3, edge);
      return;
    }
    if (width > 5) box(a + 2, b + 2, width - 4, height - 4, open ? night : c, edge);
  };
  switch (f) {
    case 0:
      section(x, y, w, h);
      box(x - 1, y - 2, w + 2, 4, ochre);
      break;
    case 1:
      section(x, 14, w, 16);
      section(x + 3, 9, w - 6, 7);
      section(x + 6, 4, w - 12, 7);
      break;
    case 2:
      section(x, 13, w, 17);
      for (let n = 0; n < w; n++) {
        const a = 5 + Math.floor(8 * Math.abs((2 * n) / w - 1));
        r(x + n, a, 1, 12 - a + 3, ink);
        r(x + n, a + 2, 1, 13 - a, c);
      }
      box(x, 12, w, 3, edge);
      tile(21, 8, 6, 4, p, c, cream);
      break;
    case 3:
      oval(24, 13, w / 2 - 1, 11, ink);
      oval(24, 13, w / 2 - 2, 10, ochre);
      section(x, 11, w, 19);
      tile(20, 6, 8, 4, p, c, cream);
      break;
    case 4:
      section(x, 12, w, 18);
      section(x, 3, 6, 14);
      section(edgeX - 5, 3, 6, 14);
      break;
    case 5:
      section(x, 15, w, 15);
      section(x, 3, Math.floor(w * 0.6), 15);
      break;
    case 6:
      section(x + 3, 6, w - 6, 24);
      section(x, 12, w, 18);
      for (const a of [x + 2, edgeX - 4]) box(a, 3, 3, 12, ochre);
      break;
    case 7:
      for (let n = 0; n < 4; n++) section(x + n * 2, 21 - n * 6, w - 4 * n, 9);
      break;
    case 8:
      section(x, 18, w, 12);
      for (const a of [x, edgeX - 4]) box(a, 6, 5, 17, ochre);
      box(x, 6, w, 5, c);
      break;
    case 9:
      for (let j = 0; j < 15; j++) {
        const inset = Math.round(w * 0.24 * Math.sin((Math.PI * j) / 15));
        r(x + inset, 4 + j, w - 2 * inset, 1, ink);
        r(x + inset + 1, 4 + j, w - 2 * inset - 2, 1, c);
      }
      box(x, 3, w, 3, oak);
      box(21, 6, 6, 10, edge);
      tile(22, 7, 4, 7, p, c, cream);
      section(x, 17, w, 13);
      break;
    case 10:
      section(x, 12, w, 18);
      for (let a = x + 1; a < edgeX; a += 4) r(a, 4, 2, 10, edge);
      box(x, 4, w, 4, ochre);
      break;
    case 11:
      section(x, 11, w, 19);
      for (const a of [x + 1, 22, edgeX - 4]) box(a, a === 22 ? 2 : 5, 4, 9, ochre);
      break;
  }
  if (back || side) return;
  const top = [10, 16, 15, 13, 14, 17, 14, 20, 20, 19, 14, 13][f];
  if (top < 14) tile(x + 2, top, w - 4, 3, p, c, cream);
  if (k === 3 && !open) {
    for (const a of [x + 2, 24]) {
      box(a, top, w / 2 - 2, 28 - top, oak);
      dot(a === 24 ? 26 : 21, 22, gold);
    }
  } else {
    r(x + 2, Math.max(top, 13), w - 4, 28 - Math.max(top, 13), night);
    const n = Math.max(1, Math.floor((28 - Math.max(top, 13)) / 6));
    for (let j = 0; j < n; j++) {
      const y = 27 - j * 7;
      r(x + 1, y, w - 2, 2, sand);
      for (let a = x + 3; a < x + w - 5; a += k === 0 ? 3 : 6) {
        if (k === 0) {
          const h = 4 + ((a + j) % 3);
          r(a, y - h, 2, h, a % 2 ? red : c);
          dot(a, y - h + 1, gold);
        }
        if (k === 1) {
          box(a, y - 6, 4, 6, sand);
          r(a - 1, y - 5, 6, 4, (Math.floor(a / 6) + j) % 2 ? c : cream);
          r(a, y - 5, 4, 1, glint);
          dot(a, y - 3, shade);
        }
        if (k === 2) {
          box(a, y - 5, 5, 5, limestone);
          r(a + 1, y - 6, 3, 1, oak);
          dot(a + 2, y - 3, gold);
        }
        if (k === 3) line(a, y - 5, a + 4, y - 1, c);
        if (k === 4) {
          const h = 4 + (Math.floor(a / 6) % 2);
          r(a, y - h, 5, h, linen);
          r(a, y - 2, 5, 1, rust);
          dot(a + 2, y - 3, gold);
        }
        if (k === 5) {
          box(a, y - 6, 5, 6, grey);
          r(a + 1, y - 7, 3, 1, cream);
          dot(a + 2, y - 4, gold);
        }
      }
    }
  }
}
const heads = [seat, table, cabinet, trees, lights, fountains];
export function drawOrder(g, spec, p, f, cell = {}) {
  const { w, x } = orderBounds(spec, cell.turn),
    { section: s, kind: k } = spec.plan;
  const turn = cell.turn || 0,
    t = tools(g);
  const o = {
    x,
    w,
    c: swatch(f),
    t,
    p,
    i: spec.base.id,
    k,
    s,
    f: spec.form,
    spec,
    cell,
    open: !!cell.open,
    stored: Object.values(cell.locker || {}).reduce((n, v) => n + v, 0),
    back: turn === 2,
    side: turn % 2 === 1,
  };
  g.save();
  if (turn === 3) {
    g.translate(48, 0);
    g.scale(-1, 1);
  }
  foundation(o);
  heads[s](o);
  g.restore();
}
