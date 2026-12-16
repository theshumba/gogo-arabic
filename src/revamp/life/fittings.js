import { drawOrder } from './joineryArt.js';
import { drawSuite } from './suiteArt.js';
import { designFor, findPiece } from './furnishings.js';
import { inks, tools, ornament, swatch } from './pixels.js';

const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  violet,
  plum,
  night,
  grey,
  stone,
  limestone,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  shade,
  blush,
  deepShade,
  linen,
} = inks;
const beds = [
  'bed',
  'lowbed',
  'poster',
  'canopy',
  'cot',
  'sleigh',
  'widebed',
  'campbed',
  'mat',
  'daybed',
  'hammock',
  'nook',
];
const rugs = ['rug', 'roundrug', 'runner', 'kilim', 'halfmat', 'quilt'];

// One 48 px plot. Upright objects change elevation when turned. Bed linen
// and mats rotate in the plane of the floor. All turns stay on pixel centres.
export function drawPiece(g, cell) {
  const piece = findPiece(cell.item);
  if (!piece) return;
  const design = designFor(piece.s);
  if (design.plan) return drawOrder(g, design, piece.p, piece.f, cell);
  if (design.main) return drawSuite(g, design, piece.p, piece.f, cell);
  const m = design.model,
    c = swatch(piece.f),
    p = piece.p,
    on = !cell.off,
    turn = cell.turn || 0;
  const side = turn % 2 === 1,
    rear = turn === 2,
    forward = !side && !rear;
  const t = tools(g);
  const { r, dot, box, line, oval, gem, shadow, sprig, tile, aureole } = t;
  const prop = (name, x, y, colour = c) => ornament(t, name, x, y, colour, on);
  const fabric = (x, y, w, h, base = c, trim = cream) => {
    box(x, y, w, h, base);
    tile(x + 2, y + 2, w - 4, h - 4, p, base, trim);
  };
  // Bind wood joins, loom edges, ceramics and metal bands with the chosen
  // inlay. Keep a full eight-pixel repeat visible even on the narrowest rim.
  const binding = (x, y, w, h = 3) => tile(x, y, w, h, p, c, cream);
  const cloth = (x, y, w, h) => {
    box(x, y, w, h, c);
    r(x + 1, y + h - 3, w - 2, 1, cream);
    r(x + 2, y + 2, w - 4, 1, glint);
    r(x + 2, y + 3, 1, h - 6, shade);
  };
  const legs = (x, y, w, h, tone = oak) => {
    for (const xx of [x, x + w - 4]) {
      box(xx, y, 4, h, tone);
      r(xx - 1, y + h - 3, 6, 2, edge);
      r(xx, y + h - 3, 4, 1, ochre);
    }
  };
  function endPosts(x, y, w, h) {
    legs(x, y, w, h);
    for (const xx of [x, x + w - 4]) {
      box(xx - 1, y - 3, 6, 5, sand);
      dot(xx + 1, y - 1, gold);
    }
  }
  function plate(x, y, w, h, base = ochre) {
    box(x, y, w, h, base);
    r(x + 2, y + 2, w - 4, 1, shade);
    for (let j = 4; j < h - 3; j += 4) {
      r(x + 2, y + j, w - 4, 1, shade);
      r(x + 2, y + j + 1, w - 4, 1, sand);
      dot(x + 3 + ((w * j + 3) % (w - 7)), y + j + 2, oak);
    }
    r(x + 1, y + h - 3, w - 2, 2, edge);
  }
  function inset(x, y, w, h, fill = c) {
    box(x, y, w, h, oak);
    box(x + 2, y + 2, w - 4, h - 4, fill, edge);
    dot(x + w - 4, y + Math.floor(h / 2), gold);
  }
  function surface(x, y, w, slotCount = design.slots) {
    for (let k = 0; k < slotCount; k++) {
      const name = cell.decor?.[k];
      if (!name) continue;
      const n = rear ? slotCount - 1 - k : k;
      const left = slotCount === 1 ? x + w / 2 : x + 5 + (n * (w - 10)) / (slotCount - 1);
      prop(name, Math.round(left), y + (k % 2 === 0 ? 0 : -1));
    }
  }
  function bed() {
    shadow(10, 41, 29, 3);
    if (m === 'hammock') {
      endPosts(3, 15, 42, 26);
      for (let x = 0; x < 36; x++) {
        const sag = Math.round(10 * Math.sin((Math.PI * x) / 35));
        r(6 + x, 17 + sag, 1, 4 + Math.round(sag * 0.7), ink);
        r(6 + x, 18 + sag, 1, 2 + Math.round(sag * 0.7), x % 6 < 2 ? cream : c);
      }
      for (let j = 0; j < 36; j++) {
        const y = 19 + Math.round(15 * Math.sin((Math.PI * j) / 35));
        tile(6 + j, y, 1, 3, p, c, cream, j);
      }
      r(7, 17, 3, 2, gold);
      r(38, 17, 2, 2, gold);
      cloth(10, 21, 7, 5);
      return;
    }
    if (m === 'nook') {
      oval(24, 30, 17, 13, ink);
      oval(24, 29, 16, 12, c);
      oval(24, 31, 13, 9, shade);
      for (const x of [10, 19, 28]) fabric(x, 16 + (x === 19 ? 0 : 3), 11, 11, x === 19 ? c : rust);
      cloth(14, 29, 20, 10);
      return;
    }
    if (m === 'daybed') {
      endPosts(4, 15, 40, 26);
      box(8, 15, 32, 20, oak);
      cloth(8, 19, 32, 16);
      fabric(9, 17, 11, 10);
      cloth(20, 18, 9, 8);
      r(27, 25, 10, 2, cream);
      return;
    }
    const wide = m === 'widebed',
      w = wide ? 36 : 26,
      x = 24 - w / 2;
    if (m === 'mat') {
      for (let i = 0; i < 38; i++) r(12, 5 + i, 24, 1, [oak, sand, cream, sand][i % 4]);
      box(14, 4, 20, 5, c);
      fabric(15, 16, 18, 22);
      return;
    }
    if (m === 'sleigh') {
      oval(24, 10, 14, 7, ink);
      oval(24, 10, 13, 6, oak);
      gem(24, 6, gold);
    }
    if (m === 'cot' || m === 'campbed') {
      for (let y = 7; y < 42; y += 4) {
        r(10, y, 28, 2, edge);
        r(11, y, 26, 1, sand);
      }
      line(11, 39, 8, 44, ink);
      line(35, 39, 39, 44, ink);
    }
    if (m === 'campbed') {
      // Collapsible canvas rails and a pair of carrying loops.
      for (const u of [x - 3, x + w]) {
        box(u, 4, 3, 40, stone);
        for (const y of [11, 25, 37]) box(u - 1, y, 5, 3, sand);
      }
    }
    box(x, 5, w, 39, m === 'cot' ? sand : oak);
    if (m !== 'lowbed') {
      box(x - 1, 3, w + 2, 7, oak);
      for (let a = x + 4; a < x + w - 3; a += 5) r(a, 6, 2, 3, sand);
      r(x + 1, 9, w - 2, 1, deepShade);
    }
    box(x + 2, 10, w - 4, 31, linen);
    for (let k = 0; k < (wide ? 2 : 1); k++) {
      const q = x + 4 + k * 14;
      box(q, 11, wide ? 13 : w - 8, 8, glint, stone);
      r(q + 1, 16, wide ? 11 : w - 10, 2, linen);
    }
    fabric(x + 2, 20, w - 4, 20);
    r(x + 3, 21, w - 6, 3, cream);
    r(x + 3, 22, w - 6, 1, glint);
    if (m === 'campbed') for (let j = 0; j < 2; j++) r(x + 6 + j * 11, 19, 2, 20, oak);
    if (m !== 'lowbed') box(x - 1, 38, w + 2, m === 'sleigh' ? 6 : 4, m === 'cot' ? sand : oak);
    if (m === 'poster' || m === 'canopy') {
      r(x - 2, 3, 2, 38, edge);
      r(x + w, 3, 2, 38, edge);
      for (const y of [2, 36]) endPosts(x - 2, y + 3, w + 4, 4);
      if (m === 'canopy') {
        for (let k = 0; k < 4; k++) {
          oval(x + 2 + k * 7, 6, 5, 4, ink);
          oval(x + 2 + k * 7, 5, 4, 4, c);
        }
        for (const u of [x - 1, x + w - 4]) {
          box(u, 9, 5, 26, c);
          r(u, 20, 5, 2, gold);
        }
      }
    }
  }
  function floorTextile() {
    if (m === 'roundrug' || m === 'halfmat') {
      const half = m === 'halfmat';
      oval(24, 27, 20, half ? 12 : 16, ink);
      oval(24, 27, 19, half ? 11 : 15, c);
      oval(24, 27, 16, half ? 8 : 12, cream);
      oval(24, 27, 15, half ? 7 : 11, c);
      for (let j = 0; j < 8; j++)
        gem(
          24 + Math.cos((j * Math.PI) / 4) * 10,
          27 + Math.sin((j * Math.PI) / 4) * (half ? 4 : 7),
          cream
        );
      gem(24, 27, gold);
      binding(14, 25, 20, 5);
      gem(24, 27, gold);
      if (half) {
        r(6, 21, 37, 7, sand);
        binding(8, 23, 34);
        r(6, 28, 37, 1, ink);
        for (let j = 8; j < 42; j += 6) gem(j, 24, c);
      }
      return;
    }
    const w = m === 'runner' ? 20 : m === 'kilim' ? 36 : 44,
      h = m === 'runner' ? 42 : m === 'kilim' ? 36 : 30,
      x = 24 - w / 2,
      y = 24 - h / 2;
    if (m === 'quilt') {
      for (let u = 6; u < 44; u += 7) {
        for (const v of [y, y + h - 1]) {
          oval(u, v, 3, 3, ink);
          oval(u, v, 2, 2, c);
        }
      }
    } else for (let u = x + 1; u < x + w; u += 3) r(u, y - 2, 1, h + 4, cream);
    fabric(x, y, w, h);
    if (m === 'kilim') for (let j = 3; j < h - 3; j += 5) r(x + 1, y + j, w - 2, 2, rust);
    else if (m === 'quilt')
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++)
          fabric(x + 2 + i * 10, y + 2 + j * 9, 10, 9, (i + j) % 2 ? c : jade);
    else {
      box(x + 4, y + 4, w - 8, h - 8, c, cream);
      for (let u = 0; u < Math.floor((w - 10) / 2); u++) {
        const offset = Math.round(((1 - u / ((w - 10) / 2)) * (h - 14)) / 2);
        for (const side of [-1, 1])
          for (const up of [-1, 1]) {
            dot(24 + side * u, 24 + up * offset, cream);
            dot(24 + side * u, 24 + up * Math.round(offset * 0.5), gold);
          }
      }
      gem(24, 24, glint);
    }
  }
  function seat() {
    const long = [
      'couch',
      'divan',
      'chaise',
      'corner',
      'bench',
      'stonebench',
      'settle',
      'window',
      'swing',
    ].includes(m);
    const w =
        long && !side
          ? 38
          : ['stool', 'fold', 'chair', 'cushion', 'footrest'].includes(m)
            ? 16
            : 22,
      x = 24 - w / 2;
    shadow(x, 40, w, 3);
    if (m === 'pouffe') {
      oval(24, 34, 11, 8, ink);
      oval(24, 34, 10, 7, c);
      oval(24, 32, 10, 5, cream);
      oval(24, 32, 9, 4, c);
      binding(17, 30, 14, 5);
      gem(24, 32, gold);
      return;
    }
    if (m === 'cushion') {
      fabric(x, 27, 16, 14);
      dot(x + 3, 37, glint);
      dot(x + 12, 30, glint);
      return;
    }
    if (m === 'ottoman') {
      legs(x + 1, 35, w - 2, 7);
      box(x, 28, w, 12, c);
      cloth(x - 1, 24, w + 2, 10);
      binding(x + 1, 27, w - 2, 4);
      return;
    }
    if (m === 'fold') {
      for (const q of [0, 1]) {
        line(x + q, 41, x + w - 1 + q, 27, edge);
        line(x + q, 27, x + w - 1 + q, 41, oak);
      }
      fabric(x - 1, 25, w + 2, 6);
      return;
    }
    if (m === 'swing') {
      endPosts(x - 1, 11, w + 2, 31);
      box(x - 2, 8, w + 4, 5, ochre);
      for (let u of [x + 4, x + w - 5]) {
        r(u, 12, 2, 21, ink);
        r(u, 12, 1, 21, sand);
      }
      cloth(x + 3, 24, w - 6, 11);
      binding(x + 5, 28, w - 10, 4);
      return;
    }
    if (m === 'stonebench') {
      legs(x + 4, 31, w - 8, 10, stone);
      box(x, 25, w, 10, limestone);
      r(x + 1, 31, w - 2, 2, grey);
      binding(x + 2, 27, w - 4, 4);
      return;
    }
    if (m === 'rocker') {
      for (const u of [x - 2, x + w - 3]) {
        line(u, 37, u + 2, 41, ink);
        line(u + 2, 41, u + 7, 40, oak);
      }
    }
    if (m === 'window') {
      box(x, 10, w, 22, air);
      r(23, 11, 2, 16, oak);
      r(x + 1, 18, w - 2, 2, oak);
      box(x, 30, w, 12, oak);
      inset(x + 3, 32, w - 6, 8, sand);
    } else legs(x + 1, 32, w - 2, m === 'rocker' ? 8 : 10);
    const raised = !['bench', 'stool', 'footrest', 'window'].includes(m);
    const high = ['ladder', 'settle', 'rocker'].includes(m) ? 9 : 16;
    function back() {
      const width = m === 'chaise' ? 12 : w - 2;
      const origin = side ? x : x + 1;
      const backWidth = side ? 5 : width;
      const y = rear ? high + 5 : high;
      box(origin, y, backWidth, 32 - high, rear ? oak : c);
      if (!side && ['chair', 'cane', 'ladder', 'rocker', 'settle'].includes(m)) {
        if (m === 'ladder')
          for (let v = y + 4; v < 29; v += 4) box(origin + 3, v, width - 6, 3, ochre);
        else if (m === 'cane') tile(origin + 2, y + 2, width - 4, 12, 1, sand, edge);
        else
          for (let u = origin + 3; u < origin + width - 2; u += 4) r(u, y + 4, 2, 24 - high, edge);
      } else if (!side) {
        const n = ['divan', 'couch', 'corner'].includes(m) ? 3 : 1;
        for (let j = 0; j < n; j++)
          fabric(
            origin + 2 + j * Math.floor((width - 4) / n),
            y + 2,
            Math.floor((width - 4) / n),
            10,
            rear ? oak : c
          );
      }
    }
    if (raised && !rear) back();
    if (['bench', 'stool', 'chair', 'ladder', 'settle', 'cane'].includes(m)) {
      plate(x - 1, 26, w + 2, 10);
      tile(x + 1, 28, w - 2, 4, p, c);
    } else cloth(x, 27, w, 10);
    if (m === 'divan') {
      for (const u of [x + 5, x + w - 6]) {
        oval(u, 29, 5, 5, ink);
        oval(u, 29, 4, 4, c);
        gem(u, 29, cream);
      }
      for (let u = x + 5; u < x + w - 3; u += 4) r(u, 37, 1, 3, gold);
    }
    if (m === 'corner') cloth(x + w - 12, 32, 13, 12);
    if (['armchair', 'couch', 'divan'].includes(m))
      for (const u of [x - 1, x + w - 4]) box(u, 25, 5, 12, c);
    if (m === 'chaise') cloth(x + 2, 21, 10, 9);
    if (['chaise', 'window', 'rocker', 'footrest'].includes(m)) binding(x + 2, 30, w - 4, 4);
    if (raised && rear) back();
  }
  function table() {
    const small = ['bedside', 'pedestal', 'candleTable'].includes(m);
    const w = small ? 18 : side ? 30 : ['tea', 'octagon'].includes(m) ? 32 : 38,
      x = 24 - w / 2;
    shadow(x, 41, w);
    if (m === 'pedestal' || m === 'roundtable' || m === 'octagon') {
      box(17, 37, 14, 5, m === 'pedestal' ? stone : oak);
      box(20, 28, 8, 12, m === 'pedestal' ? limestone : oak);
    } else if (m === 'trestle') {
      for (let k = 0; k < 3; k++) {
        line(x + 3 + k, 42, 24 + k, 24, edge);
        line(24 + k, 24, x + w - 6 + k, 42, oak);
      }
      box(x + 6, 34, w - 12, 3, ochre);
    } else legs(x + 2, 27, w - 4, 15);
    if (['bedside', 'island', 'desk', 'wash'].includes(m)) {
      const span = m === 'desk' ? 10 : w - 4;
      box(x + w - 2 - span, 29, span, 11, oak);
      inset(x + w - 2 - span, 30, span, 9, c);
    }
    if (m === 'picnic') {
      plate(x - 1, 35, w + 2, 6);
      plate(x, 12, w, 6);
    }
    if (m === 'wash') {
      box(x + 2, 7, 3, 14, oak);
      box(x + 17, 7, 3, 14, oak);
      box(x + 1, 6, 20, 3, sand);
      cloth(x + 6, 7, 9, 10);
    }
    if (m === 'checkers') {
      box(x + 3, 9, 24, 9, oak);
      r(x + 5, 11, 20, 5, night);
      for (let n = 0; n < 6; n++) r(x + 6 + n * 3, 12, 2, 3, n < 3 ? gold : blush);
    }
    if (m === 'roundtable' || m === 'octagon') {
      const d = m === 'roundtable' ? 11 : 9;
      oval(24, 24, w / 2, d, edge);
      oval(24, 22, w / 2, d, ink);
      oval(24, 22, w / 2 - 1, d - 1, sand);
      oval(24, 22, w / 2 - 3, d - 3, c);
      if (m === 'octagon') {
        r(x + 6, 14, w - 12, 2, edge);
        r(x + 6, 29, w - 12, 2, edge);
      }
    } else {
      plate(x, 17, w, 15, m === 'pedestal' ? limestone : ochre);
      if (['tea', 'banquet', 'candleTable'].includes(m)) tile(x + 3, 19, w - 6, 9, p, c);
      if (m === 'island' || m === 'wash') tile(x + 1, 19, w - 2, 9, 6, c);
      if (m === 'checkers') tile(x + 2, 18, w - 13, 11, 6, night);
      if (m === 'knead') {
        r(x + 1, 19, w - 2, 9, linen);
        r(x + 2, 25, w - 6, 2, stone);
        box(10, 15, 28, 3, edge);
        box(15, 13, 18, 6, sand);
        r(17, 14, 14, 1, cream);
      }
    }
    if (m === 'roundtable' || m === 'octagon') binding(x + 6, 20, w - 12, 6);
    if (['desk', 'pedestal', 'table', 'picnic', 'trestle', 'bedside'].includes(m))
      binding(x + 2, 20, w - 4, 7);
    if (['checkers', 'knead', 'island', 'wash'].includes(m)) binding(x + 1, 27, w - 2);
    if (m === 'wash') {
      oval(x + 9, 23, 7, 5, ink);
      oval(x + 9, 23, 6, 4, cream);
      oval(x + 9, 23, 5, 3, water);
    }
    if (m === 'candleTable') prop('Candle', x + 4, 24);
    if (m === 'banquet') {
      r(x + 4, 30, w - 8, 3, c);
      for (let u = x + 4; u < x + w - 4; u += 4) r(u, 31, 2, 4, gold);
    }
    const offset = m === 'wash' ? 7 : m === 'candleTable' ? 3 : m === 'checkers' ? 12 : 0;
    if (m === 'checkers') {
      gem(x + 5, 20, rust);
      gem(x + 16, 24, gold);
    }
    surface(x + offset, 24, w);
  }
  function drawer(x, y, w, tone = oak) {
    box(x, y, w, 7, tone);
    r(x + Math.floor(w / 2) - 2, y + 3, 4, 1, ink);
    r(x + Math.floor(w / 2) - 1, y + 2, 2, 2, gold);
  }
  function wheels(x, w, y = 39) {
    for (const u of [x + 4, x + w - 4]) {
      oval(u, y, 4, 4, ink);
      oval(u, y, 3, 3, sand);
      gem(u, y, edge);
    }
  }
  function shelfContents(x, y, w, kind, j = 0) {
    if (kind === 'books' || kind === 'bookcart') {
      for (let u = 0; u < w - 2; u += 3) {
        const h = 4 + ((u * 3 + j) % 4);
        r(x + u, y - h, 3, h, night);
        r(x + u, y - h, 2, h, [rust, sea, cream, c, gold, green, violet][(u + j) % 7]);
        r(x + u, y - h + 1, 2, 1, linen);
      }
    } else if (kind === 'scrolls') {
      for (let u = 0; u < w - 4; u += 5) {
        box(x + u, y - 6, 5, 6, cream);
        dot(x + u + 2, y - 4, edge);
      }
    } else if (kind === 'china' || kind === 'plates') {
      for (let u = 2; u < w - 2; u += 7) {
        oval(x + u, y - 4, 3, 3, glint);
        oval(x + u, y - 4, 2, 2, c);
        gem(x + u, y - 4, cream);
      }
    } else if (kind === 'shelf' || kind === 'linen') {
      for (let u = 0; u < w - 6; u += 9) prop('Cloth roll', x + u + 3, y, swatch((u + j) % 20));
    } else if (kind === 'spice' || kind === 'jam' || kind === 'pantry') {
      for (let u = 0; u < w - 4; u += 6) {
        const h = 4 + ((j + u / 2) % 3);
        box(x + u, y - h, 5, h, c);
        r(x + u + 1, y - h - 1, 3, 2, sand);
        r(x + u + 1, y - 3, 3, 2, [gold, rust, lime, sea, red, blush, cream][(u + j) % 7]);
      }
    } else
      for (let u = 2; u < w - 3; u += 9)
        prop(['Honey jar', 'Blue vase', 'Teacup', 'Water jug'][((u - 2) / 9 + j) % 4], x + u, y);
  }
  function storage() {
    if (['chest', 'trunk', 'coffer', 'tools'].includes(m)) {
      const w = side ? 20 : m === 'coffer' ? 38 : m === 'trunk' ? 31 : 26;
      const x = 24 - Math.floor(w / 2),
        y = m === 'coffer' ? 27 : 21;
      shadow(x, 41, w);
      box(x, y, w, 42 - y, oak);
      box(x, y, w, 8, c);
      binding(x + 1, y + 2, w - 2, 4);
      for (const u of [x + 3, x + w - 5]) r(u, y + 1, 2, 40 - y, m === 'trunk' ? stone : sand);
      if (m === 'tools') {
        box(18, 16, 12, 6, grey);
        r(21, 18, 6, 2, night);
      }
      if (m === 'trunk') for (const u of [x, x + w - 5]) box(u, 37, 5, 5, stone);
      if (!rear) box(21, y + 5, 6, 6, gold);
      else r(x, y + 8, w, 2, edge);
      return;
    }
    if (['crate', 'hamper', 'tower', 'hopper', 'yarn', 'feeder'].includes(m)) {
      const basket = (x, y, w, h) => {
        box(x, y, w, h, sand);
        for (let j = 4; j < h - 1; j += 3) r(x + 1, y + j, w - 2, 1, oak);
        for (let u = 3; u < w - 2; u += 4) r(x + u, y + 2, 1, h - 3, ochre);
        box(x - 1, y, w + 2, 5, sand);
        binding(x, y + 1, w);
      };
      shadow(12, 41, 24);
      if (m === 'tower') {
        for (let i = 0; i < 3; i++) basket(13 + i * 2, 31 - i * 11, 22 - i * 4, 11);
        return;
      }
      if (m === 'hopper') {
        legs(11, 24, 26, 18);
        box(12, 18, 24, 14, oak);
        box(9, 12, 30, 11, sand);
        binding(11, 14, 26, 5);
        box(20, 27, 8, 8, c);
        return;
      }
      if (m === 'hamper') {
        oval(24, 26, 10, 8, ink);
        oval(24, 26, 9, 7, sand);
        cloth(15, 21, 18, 6);
        basket(13, 26, 22, 16);
        return;
      }
      if (m === 'yarn') {
        for (let u = 0; u < 4; u++) {
          oval(15 + u * 6, 27 + (u % 2) * 2, 5, 5, ink);
          oval(15 + u * 6, 27 + (u % 2) * 2, 4, 4, [c, rust, sea, gold][u]);
        }
        line(20, 27, 15, 14, ink);
        line(21, 25, 26, 14, ink);
      }
      if (m === 'feeder') {
        for (let u = 12; u < 36; u++)
          line(u, 31, u - 4 + (u % 8), 25 - ((u * 3) % 9), u % 2 ? gold : green);
      }
      if (m === 'crate') {
        for (let j = 0; j < 2; j++)
          for (let x = 14; x <= 34; x += 6) {
            oval(x + j, 26 + j * 5, 3, 3, j ? red : rust);
            dot(x + j, 23 + j * 5, leaf);
          }
      }
      basket(11, 30, 26, 12);
      if (m === 'crate') {
        box(9, 34, 30, 5, ochre);
        r(10, 34, 4, 1, c);
      }
      return;
    }
    if (m === 'peg' || m === 'toolrack') {
      endPosts(9, 15, 30, 27);
      box(8, 15, 32, 6, ochre);
      binding(9, 16, 30);
      for (let u = 0; u < 4; u++) {
        const x = 13 + u * 7;
        r(x, 19, 2, 14, edge);
        dot(x, 19, gold);
        if (m === 'peg') fabric(x - 1, 21, 6, 12 + (u % 2) * 4, [c, sea, rust, cream][u]);
        else {
          box(x - 1, 21, 4, 9, sand);
          box(x - 2, 28, 6, u % 2 ? 4 : 7, grey);
        }
      }
      return;
    }
    const low = ['dresser', 'sideboard', 'shelf', 'bookcart', 'drawer', 'case'].includes(m);
    const w = side
      ? design.slots >= 3
        ? 31
        : 22
      : ['pantry', 'spice', 'hutch', 'bookcart'].includes(m)
        ? 28
        : m === 'mirror'
          ? 24
          : 36;
    const x = 24 - Math.floor(w / 2),
      y = low ? 17 : ['china', 'robe', 'mirror'].includes(m) ? 5 : 8;
    // Contents and working tops identify storage pieces even in a single finish.
    if (m === 'china') {
      for (const u of [x + 2, x + w - 3]) {
        box(u - 1, 2, 3, 6, sand);
        gem(u, 2, gold);
      }
    } else if (m === 'shelf') {
      for (const u of [x, x + w - 3]) box(u, 11, 3, 10, oak);
      box(x, 10, w, 3, ochre);
    } else if (m === 'sideboard') {
      box(x + 1, 11, w - 2, 9, sand);
      for (let u = x + 3; u < x + w - 3; u += 5) box(u, 12, 4, 5, cream, oak);
    } else if (m === 'drawer') {
      for (let u = x + 3; u < x + w - 6; u += 9) {
        box(u, 10 + (u % 3), 8, 8, cream);
        r(u + 1, 12, 5, 1, oak);
        r(u + 1, 14, 4, 1, edge);
      }
    } else if (m === 'cupboard') {
      box(x - 2, 4, w + 4, 5, sand);
      r(x, 5, w, 1, glint);
    } else if (m === 'cabinet') {
      line(x, 8, 24, 1, ink);
      line(24, 1, x + w - 1, 8, ink);
      for (let u = 0; u < 6; u++) r(23 - u * 2, 2 + u, 3 + u * 4, 1, oak);
      gem(24, 5, gold);
    } else if (m === 'linen') {
      box(x + 2, 4, w - 4, 5, linen);
      box(x + 4, 1, w - 8, 4, c);
      r(x + 6, 2, w - 12, 1, cream);
    } else if (m === 'seeds') {
      for (const u of [x + 4, 24, x + w - 5]) {
        box(u - 3, 3, 7, 6, linen);
        r(u - 1, 5, 3, 2, leaf);
        dot(u, 2, gold);
      }
    } else if (m === 'scrolls') {
      for (let u = x + 3; u < x + w - 3; u += 5) {
        oval(u, 6, 3, 3, edge);
        oval(u, 6, 2, 2, cream);
        dot(u, 6, oak);
      }
    } else if (m === 'icebox') {
      box(x + 2, 3, w - 4, 6, stone);
      for (let u = x + 5; u < x + w - 4; u += 4) r(u, 4, 2, 3, night);
    } else if (m === 'plates') {
      for (const u of [x + 5, 24, x + w - 6]) {
        oval(u, 7, 5, 6, edge);
        oval(u, 7, 4, 5, cream);
        oval(u, 7, 3, 4, sea);
        oval(u, 7, 2, 3, cream);
      }
    } else if (m === 'jam') {
      for (let u = x + 2; u < x + w - 5; u += 7) {
        box(u, 3, 6, 6, u % 2 ? rust : plum);
        r(u, 2, 6, 2, gold);
        r(u + 1, 5, 4, 2, cream);
      }
    } else if (m === 'pantry') {
      for (const u of [x + 3, 24, x + w - 5]) {
        box(u - 1, 4, 6, 5, ochre);
        r(u, 3, 3, 2, gold);
      }
    }
    shadow(x, 41, w);
    legs(x + 1, 33, w - 2, 9);
    box(x, y, w, 39 - y, oak);
    if (m === 'bookcart') wheels(x, w);
    if (m === 'mirror' || m === 'robe' || m === 'china') {
      box(x + 3, y - 3, w - 6, 5, oak);
      gem(24, y - 1, gold);
    }
    if (!forward) {
      inset(x + 1, y + 3, w - 2, 35 - y, side ? sand : ochre);
      if (rear) for (let u = x + 5; u < x + w - 4; u += 5) r(u, y + 6, 1, 29 - y, shade);
      if (side) r(x + w - 4, y + 3, 2, 34 - y, c);
    } else if (
      [
        'shelf',
        'books',
        'hutch',
        'china',
        'pantry',
        'scrolls',
        'bookcart',
        'spice',
        'jam',
        'plates',
        'case',
      ].includes(m)
    ) {
      for (let j = 0; j < (low ? 2 : 3); j++) {
        const b = 38 - j * 9;
        r(x + 2, b - 8, w - 4, 8, dark);
        r(x + 2, b, w - 4, 1, sand);
        shelfContents(x + 4, b, w - 7, m, j);
      }
      if (m === 'spice') {
        box(x + 3, 4, w - 6, 5, c);
        gem(24, 6, gold);
        drawer(x + 1, 31, w - 2, oak);
      }
      if (m === 'hutch') drawer(x + 2, 31, w - 4, c);
      if (m === 'china' || m === 'case') {
        r(23, y + 4, 2, 33 - y, edge);
        line(x + 3, 24, x + 12, 15, glint);
        line(x + 22, 33, x + 30, 25, glint);
      }
      if (m === 'plates') r(x + 2, 17, w - 4, 1, gold);
    } else if (['drawer', 'seeds', 'dresser', 'linen'].includes(m)) {
      const cols = m === 'seeds' ? 4 : m === 'drawer' ? 3 : m === 'dresser' ? 2 : 1;
      const dx = Math.floor((w - 2) / cols);
      for (let k = 0; k < cols; k++)
        for (let j = 0; j < (low ? 2 : 4); j++)
          drawer(x + 1 + k * dx, 31 - 7 * j, dx, j % 2 ? oak : c);
    } else if (m === 'mirror') {
      box(x + 3, y + 3, w - 6, 26, air);
      line(x + 6, 27, x + 17, 16, glint);
      line(x + 6, 24, x + 17, 13, glint);
      drawer(x + 1, 32, w - 2);
    } else {
      if (m === 'sideboard') drawer(x + 1, 21, w - 2, c);
      for (let j = 0; j < 2; j++) {
        const u = x + 1 + j * (w / 2 - 1),
          top = m === 'sideboard' ? 28 : y + 4;
        inset(u, top, w / 2 - 1, 39 - top, m === 'cupboard' ? sand : c);
        if (m === 'robe') tile(u + 3, top + 3, 11, 19, p, c);
        if (m === 'cabinet') {
          box(u + 2, top + 2, 12, 11, air);
          r(u + 8, top + 2, 1, 10, edge);
        }
        if (m === 'icebox') box(u + 1, top + 8, 4, 7, cream);
        dot(u + (j ? 3 : w / 2 - 4), 30, gold);
      }
    }
    plate(x - 1, y - 1, w + 2, 6);
    if (m !== 'robe') binding(x, y, w);
    surface(x, y + 2, w);
  }
  function study() {
    if (['map', 'lectern', 'easel', 'slope', 'mapdesk', 'letters', 'botany'].includes(m)) {
      const w = side ? 24 : 32,
        x = 24 - w / 2;
      shadow(x, 41, w);
      if (m === 'easel' || m === 'lectern') {
        if (m === 'easel') {
          for (let j = 0; j < 3; j++) {
            line(23 + j, 4, 9 + j, 42, edge);
            line(23 + j, 4, 36 + j, 42, oak);
          }
        } else {
          box(13, 37, 22, 5, oak);
          box(20, 23, 8, 17, ochre);
        }
        box(x, 10, w, 20, rear ? oak : cream);
        box(x - 1, 29, w + 2, 5, ochre);
        binding(x, 30, w);
        if (!rear && m === 'lectern') {
          r(24, 12, 1, 17, oak);
          for (let j = 0; j < 4; j++) r(x + 4, 14 + j * 3, w / 2 - 6, 1, c);
        }
        if (!rear && m === 'easel') {
          r(x + 3, 13, w - 6, 13, air);
          oval(19, 17, 3, 3, gold);
          r(x + 3, 21, w - 6, 5, c);
          line(22, 24, 29, 17, leaf);
        }
        return;
      }
      legs(x + 1, 26, w - 2, 16);
      plate(x, 17, w, 15);
      binding(x + 1, 27, w - 2);
      if (m === 'slope') {
        plate(x + 1, 14, w - 2, 12);
        prop('Book', 21, 22);
        prop('Ink pot', 30, 22);
      }
      if (m === 'letters') {
        drawer(x + 2, 31, w - 4, oak);
        prop('Letter', x + 5, 25);
        prop('Ink pot', x + w - 5, 25);
        surface(x, 26, w);
      }
      if (m === 'botany') {
        box(x + 4, 17, w - 8, 10, cream);
        sprig(23, 24, 5);
        r(x + 5, 17, 2, 10, edge);
        r(x + w - 7, 17, 2, 10, edge);
      }
      if (m === 'map' || m === 'mapdesk') {
        const y = m === 'map' ? 6 : 14;
        if (m === 'map') {
          box(x, 5, w, 19, oak);
          drawer(x, 31, w, c);
          binding(x + 1, 32, w - 2);
        }
        box(x + 2, y, w - 4, 16, cream);
        line(x + 4, y + 11, 24, y + 4, jade);
        line(24, y + 4, x + w - 6, y + 9, jade);
        gem(18, y + 8, c);
        gem(27, y + 7, rust);
        if (m === 'mapdesk') {
          prop('Scroll', x + 5, 29);
          binding(x + 1, 28, w - 2);
        }
      }
    } else storage();
  }
  function stove() {
    const x = side ? 13 : 8,
      w = 48 - 2 * x,
      high = m === 'breadoven' || m === 'kiln' || m === 'furnace';
    shadow(x, 41, w);
    if (high) {
      if (m === 'furnace') {
        for (const u of [14, 27]) {
          box(u, 4, 7, 15, grey);
          box(u - 1, 2, 9, 4, stone);
        }
      } else {
        box(19, 3, 10, 13, stone);
        box(17, 3, 14, 4, limestone);
      }
      if (m === 'kiln') {
        for (const u of [x + 1, x + w - 8]) box(u, 11, 7, 17, rust);
      }
      oval(24, 23, w / 2, 15, ink);
      oval(24, 23, w / 2 - 1, 14, m === 'kiln' ? rust : ochre);
      for (let y = 12; y < 28; y += 4) r(x + 6, y, w - 12, 1, shade);
    }
    const tall = m === 'fire' || m === 'oven';
    if (tall) {
      box(12, 8, 24, 18, stone);
      box(17, 4, 14, 7, ochre);
      box(10, 13, 28, 4, sand);
      if (m === 'fire') {
        box(4, 15, 40, 6, edge);
        box(6, 14, 36, 4, sand);
        for (const u of [8, 36]) box(u, 17, 4, 12, oak);
      }
    }
    box(x, 23, w, 19, m === 'fire' ? stone : ochre);
    for (let j = 0; j < 4; j++) {
      const y = 25 + j * 4;
      r(x + 1, y, w - 2, 1, edge);
      for (let u = x + 2 + 4 * (j % 2); u < x + w - 3; u += 8) r(u, y, 1, 4, edge);
    }
    if (m === 'hob') {
      box(x - 2, 17, w + 4, 11, grey);
      for (const u of [x + 6, x + w - 6]) {
        oval(u, 22, 5, 3, ink);
        oval(u, 22, 3, 2, rust);
        gem(u, 22, gold);
      }
    } else if (!high) {
      plate(x - 1, 19, w + 2, 5);
      if (m === 'kettle' || m === 'simmer') {
        for (let u of [14, 32]) box(u, 12, 4, 4, ink);
        box(16, 10, 17, 10, m === 'simmer' ? c : grey);
        box(15, 8, 19, 4, stone);
        r(22, 6, 5, 3, ink);
        if (m === 'simmer') prop('Honey jar', 12, 21);
      }
      if (m === 'oven') {
        prop('Water jug', 15, 21);
        prop('Loaf', 29, 21);
      }
    }
    binding(x + 1, 24, w - 2);
    if (!rear) {
      const u = side ? x + w - 9 : 24;
      oval(u, 33, 7, 6, ink);
      r(u - 7, 32, 15, 8, night);
      if (on) {
        for (let j = -5; j <= 5; j++) {
          const h = 4 + ((j * j + 5) % 6);
          r(u + j, 39 - h, 1, h, rust);
          r(u + j, 41 - h, 1, h - 2, gold);
        }
        aureole(u, 36, 10);
      }
      if (m === 'breadoven') prop('Loaf', u, 37);
      if (m === 'furnace') {
        r(u - 6, 35, 13, 1, air);
        for (let j = -3; j <= 3; j += 3) r(u + j, 31, 1, 8, grey);
      }
      if (m === 'kiln') prop('Blue vase', u, 36);
      if (tall) gem(24, 17, gold);
    }
  }
  function cart() {
    const w = side ? 26 : 36,
      x = 24 - w / 2;
    shadow(x, 41, w);
    legs(x + 2, 21, w - 4, 20);
    box(x, 26, w, 12, c);
    plate(x - 1, 19, w + 2, 9);
    if (m !== 'teapot') {
      wheels(x, w);
      r(x + 2, 10, 2, 12, edge);
      r(x + w - 4, 10, 2, 12, edge);
      for (let u = 0; u < w; u += 5) box(x + u - 2, 6, 6, 7, u % 2 ? c : cream);
    }
    if (m === 'coffee') {
      prop('Coffee pot', x + 6, 23);
      prop('Teacup', 24, 24);
      prop('Coffee pot', x + w - 5, 24);
    }
    if (m === 'barrow') for (let u = x + 5; u <= x + w - 3; u += 9) prop('Loaf', u, 24);
    if (m === 'teapot') {
      prop('Teapot', 24, 23);
      for (const u of [x + 5, x + w - 5]) prop('Teacup', u, 23);
    }
    tile(x + 2, 29, w - 4, 6, p, c);
  }
  function workshop() {
    const w = side ? 22 : 34,
      x = 24 - w / 2;
    shadow(x, 41, w);
    if (['wheel', 'irrigation'].includes(m)) {
      const radius = side ? 7 : 14;
      legs(12, 28, 24, 14);
      plate(9, 31, 30, 6);
      oval(24, 20, radius, 15, edge);
      oval(24, 20, radius - 1, 14, ochre);
      oval(24, 20, radius - 3, 12, deepShade);
      for (let j = 0; j < 8; j++)
        line(
          24,
          20,
          24 + Math.cos((j * Math.PI) / 4) * (radius - 1),
          20 + Math.sin((j * Math.PI) / 4) * 14,
          sand
        );
      oval(24, 20, 4, 4, ink);
      oval(24, 20, 3, 3, c);
      gem(24, 20, gold);
      binding(10, 32, 28);
      if (m === 'wheel') {
        line(26, 18, 41, 14, cream);
        prop('Thread', 40, 20);
      } else {
        box(7, 35, 34, 7, sea);
        for (let u = 10; u < 40; u += 7) r(u, 37, 4, 1, air);
      }
    } else if (['vat', 'barrel', 'churn', 'cooler', 'filter', 'honey'].includes(m)) {
      const width = side ? 16 : m === 'churn' ? 16 : 24,
        origin = 24 - width / 2;
      const y = m === 'vat' ? 24 : m === 'barrel' ? 17 : 14;
      box(origin, y, width, 42 - y, sand);
      for (let u = origin + 2; u < origin + width - 1; u += 4) r(u, y + 4, 2, 36 - y, ochre);
      oval(24, y, width / 2, 5, ink);
      oval(24, y, width / 2 - 1, 4, cream);
      oval(
        24,
        y,
        width / 2 - 2,
        3,
        m === 'vat' ? c : m === 'honey' ? gold : m === 'churn' ? glint : sea
      );
      for (const yy of [y + 6, 36]) box(origin - 1, yy, width + 2, 4, edge);
      binding(origin, 36, width);
      if (m === 'churn' || m === 'vat') {
        r(23, 7, 3, y - 5, edge);
        box(19, 6, 11, 4, ochre);
      }
      if (m === 'cooler') {
        box(origin - 2, y - 5, width + 4, 6, c);
        box(21, 25, 6, 5, grey);
        dot(24, 31, water);
      }
      if (m === 'filter') {
        box(15, 7, 18, 8, limestone);
        box(18, 21, 12, 12, water);
        r(21, 24, 6, 4, cream);
      }
      if (m === 'honey') {
        box(22, 4, 4, 10, grey);
        box(19, 4, 15, 3, edge);
        gem(24, 29, gold);
      }
    } else if (['mill', 'potter', 'pigment'].includes(m)) {
      box(x + 4, 27, w - 8, 15, stone);
      binding(x + 5, 37, w - 10);
      oval(24, 26, w / 2, 5, ink);
      oval(24, 24, w / 2 - 1, 5, limestone);
      if (m === 'potter') {
        box(17, 15, 14, 10, ochre);
        box(20, 11, 8, 7, c);
        box(19, 10, 10, 3, sand);
      } else if (m === 'mill') {
        box(x + 2, 15, w - 4, 7, grey);
        oval(24, 15, w / 2 - 2, 4, ink);
        oval(24, 15, w / 2 - 3, 3, stone);
        box(20, 9, 8, 8, edge);
        box(21, 9, 19, 4, sand);
      } else {
        oval(24, 20, 8, 6, grey);
        oval(24, 18, 7, 4, c);
        for (let j = 0; j < 4; j++) line(24 + j, 18, 30 + j, 6, limestone);
        for (let j = 0; j < 3; j++) box(16 + j * 6, 32, 5, 7, [rust, c, gold][j]);
      }
    } else if (['loom', 'line', 'rack', 'paper', 'tapestry', 'press', 'logs'].includes(m)) {
      endPosts(x, 10, w, 32);
      box(x - 1, 7, w + 2, 5, sand);
      box(x - 1, 31, w + 2, 5, ochre);
      if (!['loom', 'tapestry'].includes(m)) binding(x, 8, w);
      if (m === 'loom') {
        for (let u = x + 4; u < x + w - 4; u += 2) r(u, 12, 1, 19, cream);
        fabric(x + 3, 20, w - 6, 16);
        r(x + 1, 18, w - 2, 2, edge);
        r(x + 2, 27, w - 4, 2, gold);
        prop('Thread', x + 6, 40);
      } else if (m === 'press') {
        box(20, 11, 8, 16, grey);
        for (let j = 0; j < 4; j++) r(21, 13 + j * 3, 6, 1, ink);
        box(x + 4, 24, w - 8, 7, oak);
        r(x + 6, 30, w - 12, 2, rust);
      } else if (m === 'tapestry') {
        fabric(x + 3, 11, w - 6, 24);
        for (let u = x + 5; u < x + w - 3; u += 3) r(u, 34, 1, 5, gold);
      } else if (m === 'line') {
        for (let j = 0; j < 3; j++) {
          const u = x + 3 + j * Math.floor((w - 4) / 3);
          cloth(u, 10, Math.floor((w - 6) / 3), 12 + 3 * j);
          r(u + 1, 9, 2, 3, oak);
        }
      } else if (m === 'rack') {
        for (let j = 0; j < 3; j++) {
          r(x + 3, 12 + j * 7, w - 6, 1, edge);
          for (let u = x + 5; u < x + w - 3; u += 5) gem(u, 15 + j * 7, [rust, green, gold][j]);
        }
      } else if (m === 'logs') {
        for (let j = 0; j < 4; j++) {
          box(x + 4, 12 + j * 5, w - 8, 6, oak);
          oval(x + 6, 14 + j * 5, 2, 2, sand);
          dot(x + 6, 14 + j * 5, edge);
        }
      } else {
        box(x + 4, 14, w - 8, 16, cream);
        r(x + 5, 16, w - 10, 1, linen);
        r(x + 6, 29, w - 12, 2, c);
      }
    } else {
      legs(x + 1, 28, w - 2, 14);
      plate(x, 19, w, 12);
      binding(x + 1, 27, w - 2);
      if (m === 'tilebench') tile(x + 2, 20, w - 4, 7, 6, c);
      if (m === 'benchwork') {
        box(x + 2, 13, w - 4, 9, edge);
        box(x + 4, 9, 4, 16, grey);
        r(24, 14, 10, 3, sand);
      }
      if (m === 'tailor') {
        prop('Thread', x + 5, 24);
        prop('Cloth roll', x + w - 5, 24);
        binding(x + 1, 28, w - 2, 5);
      }
      if (m === 'wax') for (let u = x + 5; u < x + w; u += 8) prop('Candle', u, 24);
      if (m === 'packing') {
        box(x + 1, 12, 11, 12, sand);
        r(x + 6, 12, 2, 12, cream);
        prop('Scroll', x + w - 4, 23);
      }
      surface(x, 25, w);
    }
  }
  function textiles() {
    const w = side ? 18 : 36,
      x = 24 - w / 2;
    if (m === 'line' || m === 'tapestry') return workshop();
    if (m === 'yarn') return storage();
    shadow(x, 41, w);
    if (m === 'bolts') {
      box(x, 32, w, 10, oak);
      binding(x + 1, 37, w - 2);
      const cols = side ? 3 : 5;
      for (let j = 0; j < cols; j++) {
        const a = x + 1 + j * Math.floor(w / cols);
        fabric(a, 12 + (j % 3) * 4, 6, 24 - (j % 3) * 4, [c, sea, rust, cream, gold][j]);
        dot(a + 2, 14 + (j % 3) * 4, ink);
      }
    } else if (m === 'divider') {
      for (let u = x; u < x + w; u += 3) box(u, 12 + (u % 4), 3, 28, sand);
      for (let y of [18, 32]) r(x, y, w, 2, edge);
      binding(x, 23, w, 4);
    } else {
      for (let j = 0; j < 3; j++) {
        const a = x + (j * w) / 3;
        legs(a, 28, w / 3, 14);
        fabric(a, 9 + (j % 2) * 3, w / 3, 29, j === 1 ? c : sand);
      }
    }
  }
  function lamp() {
    if (m === 'fire') return stove();
    const glass = (x, y, w, h) => {
      if (on) aureole(x, y, 13);
      box(x - w / 2, y - h / 2, w, h, on ? gold : grey);
      if (on) {
        r(x - 1, y - h / 2 + 2, 3, h - 4, glint);
        gem(x, y, cream);
      }
      r(x - w / 2 - 1, y - h / 2, w + 2, 2, ink);
      r(x - w / 2 - 1, y + h / 2 - 2, w + 2, 2, edge);
      if (m === 'pierced')
        for (let j = 0; j < 3; j++)
          for (let u = -1; u <= 1; u++) dot(x + u * 3, y - 3 + j * 3, ink);
      if (m === 'paperlamp') for (let u = -5; u < 6; u += 3) r(x + u, y - 6, 1, 12, shade);
    };
    shadow(16, 41, 16);
    if (m === 'traylamp') {
      box(10, 35, 28, 6, c);
      binding(11, 37, 26);
      for (let u = 16; u <= 32; u += 8) prop('Candle', u, 37);
      return;
    }
    if (m === 'brazier') {
      legs(15, 26, 18, 16, grey);
      if (on) {
        aureole(24, 23, 16);
        for (let u = 17; u < 32; u++) {
          const h = 4 + ((u * u) % 7);
          r(u, 29 - h, 1, h, gold);
        }
      }
      box(13, 26, 22, 7, grey);
      binding(15, 28, 18);
      return;
    }
    box(16, 37, 16, 5, oak);
    box(21, 32, 6, 7, c);
    binding(17, 38, 14);
    if (m === 'tallwax') {
      box(21, 13, 6, 20, cream);
      if (on) {
        aureole(24, 10, 9);
        gem(24, 10, gold);
        r(24, 9, 1, 4, glint);
      }
      return;
    }
    if (m === 'archlamp') {
      box(12, 9, 4, 32, edge);
      r(14, 8, 16, 3, edge);
      r(28, 10, 2, 5, ink);
      glass(29, 20, 10, 12);
      return;
    }
    box(22, 10, 4, 27, oak);
    if (m === 'twins') {
      box(12, 11, 24, 4, oak);
      glass(15, 19, 8, 12);
      glass(33, 19, 8, 12);
    } else if (m === 'shade') {
      if (on) aureole(24, 21, 13);
      for (let j = 0; j < 12; j++) r(18 - j / 2, 12 + j, 12 + j, 1, j % 3 === 0 ? cream : c);
      box(12, 23, 24, 4, on ? gold : grey);
    } else {
      const w = m === 'paperlamp' ? 16 : m === 'pierced' ? 14 : 10;
      glass(24, 19, w, 16);
      box(21, 8, 6, 4, c);
      dot(24, 8, gold);
    }
  }
  function greenery() {
    const pot = (x, y, w, h) => {
      box(x - w / 2, y - h, w, h, c);
      box(x - w / 2 - 1, y - h - 2, w + 2, 5, ochre);
      binding(x - w / 2 + 1, y - 5, w - 2);
    };
    const w = side ? 24 : 36,
      x = 24 - w / 2;
    shadow(x + 1, 40, w - 2);
    if (['irrigation', 'barrel', 'honey'].includes(m)) return workshop();
    if (m === 'feeder') return storage();
    if (m === 'pool' || m === 'lily' || m === 'fountain') {
      oval(24, 34, w / 2, 9, ink);
      oval(24, 33, w / 2 - 1, 8, c);
      oval(24, 32, w / 2 - 3, 6, cream);
      oval(24, 31, w / 2 - 4, 5, sea);
      for (let j = -1; j <= 1; j++) r(22 + j * 6, 32 + (j % 2) * 2, 4, 1, air);
      if (m === 'fountain') {
        box(21, 14, 6, 19, stone);
        oval(24, 20, 10, 4, ink);
        oval(24, 19, 9, 3, water);
        box(22, 12, 4, 8, limestone);
        gem(24, 10, air);
        for (let u of [17, 30]) r(u, 21, 1, 10, air);
      } else if (m === 'lily') {
        for (const u of [13, 16, 19]) {
          line(16, 31, u, 19 + (u % 4), pine);
          box(u - 1, 17 + (u % 4), 3, 5, ochre);
          dot(u, 17 + (u % 4), cream);
        }
        for (let u of [17, 29]) {
          oval(u, 31, 4, 2, pine);
          gem(u, 29, blush);
          dot(u, 29, cream);
        }
      } else
        for (let j = 0; j < 8; j++)
          gem(
            24 + Math.round(14 * Math.cos((j * Math.PI) / 4)),
            34 + Math.round(6 * Math.sin((j * Math.PI) / 4)),
            glint
          );
      binding(16, 37, 16);
    } else if (['palm', 'dates', 'olive', 'citrus', 'plant'].includes(m)) {
      if (m === 'plant') {
        legs(14, 31, 20, 11);
        plate(12, 27, 24, 6);
        pot(24, 28, 12, 8);
        sprig(24, 19, 8);
      } else {
        box(22, 13, 5, 20, ochre);
        pot(24, 42, 18, 11);
        if (m === 'palm' || m === 'dates') {
          for (let j = -3; j <= 3; j++) {
            for (let a = 0; a < 15; a++) {
              const u = 24 + j * a * 0.37,
                v = 15 - a * 0.9 + a * a * 0.05 + Math.abs(j) * 0.15 * a;
              r(u, v, 3, 4, pine);
              r(u, v, 3, 2, green);
              dot(u, v, lime);
            }
          }
          if (m === 'dates')
            for (let u of [18, 29]) {
              box(u, 17, 4, 7, edge);
              gem(u + 1, 20, ochre);
            }
        } else
          for (let j = -1; j <= 1; j++) {
            const olive = m === 'olive',
              a = 24 + (olive ? 10 : 8) * j,
              y = 12 + Math.abs(j) * (olive ? 4 : 6);
            if (olive) line(24, 28, a, y, edge);
            oval(a, y, 8, olive ? 7 : 9, pine);
            oval(a, y - 2, 7, olive ? 5 : 7, olive ? leaf : green);
            oval(a - 2, y - 4, 4, 3, lime);
            for (let k = 0; k < 2; k++) gem(a - 3 + 5 * k, y + 1 + k, m === 'olive' ? dark : gold);
          }
      }
    } else if (m === 'mint' || m === 'seedlings') {
      box(x, 32, w, 10, c);
      r(x + 1, 33, w - 2, 2, dark);
      for (let u = x + 5; u < x + w - 1; u += 7) sprig(u, 32, m === 'mint' ? 7 : 4);
      binding(x + 1, 36, w - 2, 4);
      if (m === 'seedlings') box(24, 20, 7, 7, cream);
    } else if (m === 'roses' || m === 'vine') {
      endPosts(x + 2, 12, w - 4, 30);
      box(x, 9, w, 8, oak);
      binding(x + 3, 13, w - 6);
      for (let j = 0; j < 10; j++) {
        const a = x + 3 + (j % 2) * (w - 6),
          b = 12 + Math.floor(j / 2) * 6;
        sprig(a, b + 5, 4);
        gem(a + 2, b, j % 2 ? blush : red);
        dot(a + 2, b, gold);
      }
      for (let u = x + 3; u < x + w - 2; u += 5) {
        gem(u, 10, green);
        gem(u, 11, m === 'roses' ? red : lime);
      }
      if (m === 'vine')
        for (let u = x + 10; u < x + w - 8; u += 6) {
          r(u, 13, 1, 12, pine);
          gem(u, 23, green);
        }
    } else if (m === 'terrarium' || m === 'glasshouse') {
      const h = m === 'terrarium' ? 18 : 26,
        y = 36 - h;
      box(x, y, w, h, water);
      box(x - 1, 34, w + 2, 7, c);
      r(x + 1, 32, w - 2, 3, edge);
      binding(x, 36, w);
      if (m === 'glasshouse') {
        for (let j = 0; j < 7; j++) r(x + j * 2, y - j, w - j * 4, 1, j % 3 ? air : edge);
        r(23, y, 2, 24, edge);
      }
      for (let u = x + 6; u < x + w - 3; u += 9) sprig(u, 33, 5 + (u % 4));
      line(x + 3, y + 9, x + 9, y + 3, glint);
    } else {
      legs(x + 2, 14, w - 4, 28);
      for (let j = 0; j < (m === 'pots' ? 2 : 3); j++) {
        const b = 39 - j * 12;
        plate(x, b - 3, w, 5);
        if (j === 0) binding(x + 1, b - 2, w - 2);
        for (let u = x + 7; u < x + w - 3; u += 10) {
          if (m === 'roof') {
            r(u - 5, b - 7, 10, 5, edge);
            sprig(u, b - 6, 4);
          } else
            prop(
              m === 'herbs' ? 'Leaf pot' : u % 3 ? 'Blossom' : 'Cut roses',
              u,
              b - 2,
              swatch((j + piece.f) % 20)
            );
        }
      }
    }
  }
  g.save();
  if (beds.includes(m) || rugs.includes(m)) {
    g.translate(24, 24);
    g.rotate((turn * Math.PI) / 2);
    g.translate(-24, -24);
    if (beds.includes(m)) bed();
    else floorTextile();
  } else {
    if (turn === 3) {
      g.translate(48, 0);
      g.scale(-1, 1);
    }
    switch (design.group) {
      case 'Seating':
        seat();
        break;
      case 'Tables':
        table();
        break;
      case 'Storage':
        storage();
        break;
      case 'Study':
        study();
        break;
      case 'Kitchen':
        if (['oven', 'breadoven', 'hob', 'kettle', 'simmer'].includes(m)) stove();
        else if (['coffee', 'teapot', 'barrow'].includes(m)) cart();
        else if (['spice', 'icebox', 'plates', 'jam'].includes(m)) storage();
        else workshop();
        break;
      case 'Workshop':
        if (m === 'tools') storage();
        else if (['kiln', 'furnace'].includes(m)) stove();
        else workshop();
        break;
      case 'Lighting':
        lamp();
        break;
      case 'Textiles':
        textiles();
        break;
      case 'Garden':
        greenery();
        break;
    }
  }
  g.restore();
}
