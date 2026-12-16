import { base } from './architecture.js';
import { paint as p, workbench, threads } from '../../art/craft/pixel.js';
import { letter, rolls, thread, fronds } from '../../art/craft/details.js';
import { person } from '../ports/buildings.js';
import { box, brass, interiorPalette, arch } from './materials.js';
import { gear, compass, ruin, motif, vault } from './machinery.js';

const bands = [threads.brick, threads.azure, threads.olive];
function leg(b, x, y, h, t) {
  box(b, x, y, 5, h, t);
  b.r(x - 1, y + h - 2, 7, 2, t[0]);
}
function desk(b, x, y, w, t) {
  const { r } = b;
  for (let i of [x - w / 2 + 2, x + w / 2 - 7]) leg(b, i, y - 10, 10, brass);
  box(b, x - w / 2, y - 17, w, 13, brass);
  r(x - w / 2 + 3, y - 15, w - 6, 6, p.oak);
  r(x - w / 2 + 1, y - 6, w - 2, 3, t[1]);
  for (let i = 7; i < w; i += 10) r(x - w / 2 + i, y - 5, 2, 1, p.gilt);
}
function cupboard(b, x, y, w, t, u, s, n) {
  const { r, d, rand } = b;
  const wood = n === 2 || n === 4 ? s : brass;
  const half = w / 2;
  box(b, x - half, y - 37, w, 37, wood);
  r(x - half + 3, y - 32, w - 6, 23, wood[0]);
  for (let k = 0; k < 2; k++) {
    const f = y - 21 + k * 12;
    for (let j = -half + 5; j < half - 7; j += 6) {
      const h = 5 + rand(4),
        a = x + j;
      const c = [u, t, brass][rand(3)];
      r(a, f - h, 4, h, c[2]);
      r(a, f - h, 1, h, c[3]);
      r(a, f - h + 1, 4, 1, c[4]);
      d(a + 1, f - 2, p.ivory);
    }
    r(x - half + 1, f, w - 2, 2, wood[3]);
    r(x - half + 2, f, w - 4, 1, wood[4]);
  }
  r(x - 1, y - 33, 3, 31, wood[2]);
  for (let i of [-6, 6]) r(x + i, y - 5, 2, 2, p.gilt);
}
function tag(b, x, y, t, found) {
  const { r, d, gem } = b;
  box(b, x - 4, y - 17, 9, 17, t);
  gem(x, y - 15, 6, p.walnut);
  gem(x, y - 15, 5, p.oak);
  gem(x, y - 15, 3, found ? p.mist : p.gilt);
  r(x - 1, y - 17, 2, 5, t[0]);
  d(x + 1, y - 16, t[0]);
}
function petal(b, x, y, t) {
  const { d, gem } = b;
  gem(x, y, 2, t[2]);
  d(x, y, p.gilt);
  d(x - 1, y - 1, t[4]);
}
function leaves(b, x, y, t, flower = true) {
  const { r, d, oval } = b;
  r(x - 6, y - 10, 12, 10, p.walnut);
  r(x - 5, y - 9, 10, 8, p.cedar);
  r(x - 4, y - 8, 3, 6, p.oak);
  oval(x, y - 10, 8, 3, p.walnut);
  oval(x, y - 10, 7, 2, p.oak);
  for (let i of [-4, 4, 0]) fronds(b, x + i, y - (i ? 9 : 15), threads.olive);
  if (flower) for (const i of [-5, 3]) petal(b, x + i, y - 16 - i, t);
  d(x, y - 16, p.lemon);
}
function caseArt(b, x, y, t, open) {
  const { r, d } = b;
  box(b, x - 13, y - 15, 26, 15, brass);
  if (open) {
    box(b, x - 12, y - 26, 24, 12, t);
    r(x - 10, y - 24, 20, 8, t[1]);
    r(x - 11, y - 14, 22, 6, p.ink);
    letter(b, x - 5, y - 16, t);
  } else {
    box(b, x - 13, y - 20, 26, 12, t);
    for (let i of [-9, 8]) r(x + i, y - 18, 2, 16, p.oak);
  }
  r(x - 3, y - 10, 6, 5, p.gilt);
  r(x - 1, y - 9, 2, 3, p.walnut);
  d(x - 3, y - 10, p.ivory);
}
function glyph(b, x, y, k, c) {
  const { r, d, l, gem } = b;
  if (k === 0) gem(x, y, 3, c);
  if (k === 1) for (let i = 0; i < 5; i++) r(x - i, y - 3 + i * 2, 2 * i + 1, 1, c);
  if (k === 2) {
    r(x - 3, y - 3, 7, 7, c);
    r(x - 1, y - 1, 3, 3, p.ink);
    d(x, y, p.ivory);
  }
  if (k === 3) {
    l(x - 3, y + 3, x + 3, y - 3, c);
    l(x - 3, y - 3, x + 3, y + 3, c);
  }
}
function bay(b, x, y, s, t, u, direction, secret) {
  const { r, l } = b;
  box(b, x - 12, y - 37, 24, 37, t);
  r(x - 9, y - 30, 18, 29, p.shade);
  for (let i = 0; i < 3; i++) {
    const a = x - 7 + i * 2;
    r(a, y - 9 + i * 3, 16 - i * 2, 2, s[4]);
  }
  for (let i of [-8, 8]) r(x + i, y - 30, 1, 19, brass[2]);
  if (secret) r(x - 6, y - 26, 12, 18, t[1]);
  for (const k of [1, -1])
    l(x + direction * 4, y - 19, x - direction * 2, y - 19 + k * 4, secret ? u[2] : p.gilt);
  r(x - 4, y - 20, 9, 3, secret ? u[2] : p.gilt);
}
function water(b, board, state, t, s) {
  const { r, d, oval, rand, l } = b;
  const cells = board.things.filter((o) => o.kind === 'water' || o.kind === 'ford');
  const wet = (x, y) => cells.some((q) => q.x === x && q.y === y);
  for (const cell of cells) {
    const x = cell.x * 16,
      y = cell.y * 16;
    r(x, y, 16, 16, t[1]);
    r(x, y, 16, 16, p.sky, 0.28);
    for (let i = 0; i < 5; i++)
      r(x + rand(12), y + rand(15), 2 + rand(4), 1, i % 2 ? p.sky : t[2], 0.58);
    for (const dir of [-1, 1]) {
      if (!wet(cell.x + dir, cell.y)) {
        const a = x + (dir === 1 ? 12 : 0);
        r(a, y, 4, 16, s[1]);
        r(a, y, 4, 14, s[3]);
        r(a + 1, y, 1, 13, s[4]);
        r(a + 1, y, 3, 1, s[5]);
      }
      if (!wet(cell.x, cell.y + dir)) {
        const k = y + (dir === 1 ? 12 : 0);
        r(x, k, 16, 3, s[2]);
        r(x, k, 16, 1, s[4]);
        r(x + 1, k, 13, 1, s[5]);
      }
    }
  }
  for (const cell of cells.filter((q) => q.kind === 'ford')) {
    const x = cell.x * 16,
      y = cell.y * 16;
    for (let i = 0; i < 4; i++) box(b, x + 4 * i, y - 1, 5, 17, brass);
    r(x, y, 16, 1, p.ink);
    r(x, y + 13, 16, 1, p.walnut);
    for (const i of [2, 13]) d(x + i, y + 2, p.walnut);
  }
  arch(b, 176, 67, 31, 28, s, t);
  for (let j = -28; j <= 28; j++) {
    const top = 41 - Math.round(Math.sqrt(Math.max(0, 25 ** 2 - j * j)));
    if (Math.abs(j) > 22) continue;
    const bottom = 72 + Math.round(5 * Math.sin(j / 6));
    const tone = rand(4);
    r(176 + j, top + 7, 1, bottom - top - 6, [p.sky, p.sky, t[3], p.mist][tone]);
    r(176 + j, bottom - 2, 1, 5, p.ivory);
    if (tone === 1) r(176 + j, top + 8, 1, 6, p.mist);
  }
  for (let i = 0; i < 16; i++) {
    const x = 144 + i * 4,
      y = 75 + rand(4);
    oval(x, y, 4, 2, i % 2 ? p.mist : p.sky);
    d(x, y - 2, p.frost);
  }
  for (let i of [122, 205]) l(i, 81, i + 24, 81, p.mist, 0.6);
}
function dress(b, o, board, state, weather) {
  const { t, u, s } = interiorPalette(board);
  const { r, d, l, oval, gem, rand } = b;
  const { c, n } = board;
  const x = o.x * 16 + o.w * 8,
    y = (o.y + o.h) * 16 - 2;
  if (o.solid && !['water', 'steward', 'vine'].includes(o.kind))
    oval(x + 1, y - 1, o.w * 8, 3, p.surround, 0.35);
  switch (o.kind) {
    case 'left':
    case 'right':
    case 'panel':
      bay(b, x, y, s, t, u, o.kind === 'left' ? -1 : 1, o.kind === 'panel' && !state.hidden);
      break;
    case 'exit':
      r(x - 16, y - 6, 32, 15, p.ink);
      for (let k = 0; k < 4; k++) {
        r(x - 15 + k * 2, y - 6 + k * 3, 30 - k * 4, 2, k < 2 ? s[4] : s[2]);
        d(x - 12 + k * 2, y - 6 + k * 3, p.straw);
      }
      for (let k = 0; k < 4; k++) r(x - 5 + k, y - 14 + k, 10 - k * 2, 1, p.gilt);
      break;
    case 'shelf':
      cupboard(b, x, y, o.w * 16 - 2, t, u, s, n);
      break;
    case 'mark':
      tag(b, x, y, t, !!(state.tags & (1 << n)));
      break;
    case 'work':
      motif(b, x, y, t, u, s, c, weather, state.sent || n === 5);
      break;
    case 'note':
      desk(b, x, y, 28, t);
      r(x - 11, y - 18, 21, 10, p.walnut);
      r(x - 10, y - 17, 9, 8, p.ivory);
      r(x, y - 17, 9, 8, p.gilt);
      for (let j of [-7, 2]) for (let k of [-15, -13, -11]) r(x + j, y + k, 4, 1, p.cedar);
      l(x + 7, y - 10, x + 12, y - 20, p.ivory);
      d(x + 13, y - 20, t[0]);
      break;
    case 'counter':
      desk(b, x, y, 44, t);
      rolls(b, x - 17, y - 12, u);
      letter(b, x + 6, y - 18, t);
      thread(b, x - 3, y - 19, u);
      break;
    case 'parcel': {
      const k = state.parcels?.[o.index] ?? o.index;
      const wrap = bands[k % 3];
      desk(b, x, y, 26, wrap);
      const large = state.packed?.[o.index]?.large ?? true;
      const half = large ? 10 : 6,
        high = large ? 18 : 10;
      box(b, x - half, y - 12 - high, 2 * half + 1, high, brass);
      r(x - half, y - 18, 2 * half + 1, 2, wrap[3]);
      r(x - 1, y - 11 - high, 3, high - 2, wrap[2]);
      r(x - 1, y - 11 - high, 1, high - 2, wrap[3]);
      gem(x + 1, y - 19, 2, p.gilt);
      for (let j = 0; j <= o.index; j++) d(x - 5 + j * 4, y - 13, p.ivory);
      if (state.sent === o.index + 1) {
        r(x + 6, y - 32, 1, 17, p.ink);
        r(x + 7, y - 32, 8, 5, p.mist);
      }
      break;
    }
    case 'planter':
      leaves(b, x, y, u);
      break;
    case 'arch':
      ruin(b, x, y, s, t, u, state);
      break;
    case 'vine':
      for (let i = 0; i < o.w * 3; i++) {
        const a = x - o.w * 7 + i * 5;
        const k = rand(9);
        oval(a, y - 4, 4, 3, s[1]);
        oval(a, y - 6 - k, 4, 5, s[3]);
        fronds(b, a, y - 7 - k, t);
      }
      break;
    case 'socket':
      box(b, x - 9, y - 13, 18, 12, brass);
      r(x - 6, y - 10, 12, 6, s[0]);
      for (let i of [-1, 1]) {
        l(x - 3, y - 7 + i * 2, x + 3, y - 7, p.gilt);
        l(x - 5, y - 7 + i * 2, x + 1, y - 7, p.gilt);
      }
      break;
    case 'block':
      box(b, x - 7, y - 13, 15, 13, s);
      r(x - 6, y - 12, 12, 6, s[4]);
      r(x - 5, y - 11, 5, 2, s[5]);
      r(x - 3, y - 6, 6, 1, s[2]);
      l(x + 2, y - 12, x + 5, y - 8, s[2]);
      break;
    case 'column':
      box(b, x - 8, y - 6, 16, 6, s);
      for (let j = 0; j < 3; j++) box(b, x - 6, y - 12 - j * 7, 12, 8, s);
      box(b, x - 8, y - 30, 16, 7, s);
      r(x - 6, y - 29, 12, 3, s[4]);
      l(x - 1, y - 8, x + 3, y - 18, s[1]);
      break;
    case 'wagon':
      box(b, x - 8, y - 19, 17, 15, brass);
      l(x - 5, y - 16, x + 4, y - 8, p.gilt);
      l(x + 5, y - 16, x - 5, y - 8, p.gilt);
      for (let i of [-5, 5]) {
        oval(x + i, y - 2, 3, 3, p.ink);
        oval(x + i, y - 2, 2, 2, p.cedar);
        d(x + i, y - 2, p.ivory);
      }
      if (state.moved) gem(x, y - 12, 3, p.mist);
      break;
    case 'dial':
      box(b, x - 38, y - 12, 77, 12, t);
      for (const j of [-35, 35]) gear(b, x + j, y - 16, 8, u);
      compass(b, x, y - 36, 32, t, u, state, true);
      break;
    case 'wheel':
      box(b, x - 8, y - 8, 17, 8, t);
      compass(b, x, y - 16, 12, t, bands[o.index], state, false, o.index);
      if (state.target?.[o.index] === state.angles?.[o.index]) r(x - 5, y - 3, 10, 2, p.mist);
      break;
    case 'scope':
      for (let j of [0, -10, 10]) l(x, y - 15, x + j, y, p.walnut);
      for (let j = 0; j < 5; j++)
        l(x - 9, y - 11 - j, x + 11, y - 24 - j, j === 0 ? p.walnut : j === 2 ? p.gilt : p.oak);
      r(x + 9, y - 31, 5, 9, p.walnut);
      r(x + 10, y - 30, 3, 7, p.sky);
      break;
    case 'spring':
      box(b, x - 11, y - 22, 23, 21, s);
      r(x - 8, y - 19, 16, 14, t[1]);
      for (let i = 0; i < 3; i++) r(x - 6, y - 17 + i * 4, 11 - 2 * i, 2, p.mist);
      break;
    case 'sluice': {
      const side = o.x < 10 ? -1 : 1;
      l(x, y - 8, x - 16 * side, y - 8, p.oak);
      box(b, x - 7, y - 8, 15, 9, brass);
      gear(b, x, y - 14, 8, t);
      gem(
        x,
        y - 14,
        2,
        state.flow > 1 || (state.flow === 1 && state.first === o.id) ? p.mist : p.gilt
      );
      break;
    }
    case 'valve':
      box(b, x - 13, y - 12, 26, 12, s);
      gear(b, x, y - 15, 9, t);
      for (let dx of [-11, 11]) gem(x + dx, y - 5, 2, state.flow >= 2 ? p.mist : p.gilt);
      break;
    case 'vault':
      vault(b, x, y, s, t, u, state);
      break;
    case 'seal': {
      const theme = bands[o.index];
      box(b, x - 14, y - 14, 29, 14, theme);
      r(x - 11, y - 11, 23, 8, theme[1]);
      glyph(
        b,
        x,
        y - 7,
        o.index,
        state.sealOrder?.slice(0, state.sequence).includes(o.index) ? p.mist : p.gilt
      );
      break;
    }
    case 'case':
      caseArt(b, x, y, t, state.open);
      break;
    case 'map':
      desk(b, x, y, 94, t);
      r(x - 43, y - 32, 86, 21, p.timber);
      r(x - 40, y - 31, 80, 22, p.ivory);
      for (let i = 0; i < 6; i++) oval(x - 31 + i * 12, y - 20 + rand(7) - 4, 9, 5, t[3]);
      for (let i = 0; i < 9; i++) {
        const cx = x - 25 + (i % 3) * 22,
          cy = y - 28 + Math.floor(i / 3) * 7;
        gem(cx, cy, 3, t[0]);
        gem(cx, cy, 2, state.folio?.visible & (1 << i) ? u[3] : p.straw);
        if (state.folio && !(state.folio.remaining & (1 << i))) d(cx, cy, p.ivory);
      }
      rolls(b, x + 33, y - 14, t);
      break;
  }
}
export function drawRoom(board, state, art, weather = 'Clear') {
  const bench = workbench({ id: board.name + board.site.id }, 'library');
  const { s, t } = interiorPalette(board);
  bench.layer('Floor', 0, 0, 352, 208, 0, (b) => {
    base(b, board, weather);
    if (board.n === 3) water(b, board, state, t, s);
  });
  const baseLayer = bench.extras[0].canvas,
    ctx = baseLayer.getContext('2d');
  for (const o of [...board.things].sort((a, b) => a.y + a.h - b.y - b.h)) {
    if (o.kind === 'steward') {
      person(ctx, art, o.row, o.x * 16 + 8, o.y * 16 + 14);
    } else if (!['water', 'ford'].includes(o.kind)) {
      const cx = o.x * 16 + o.w * 8,
        cy = (o.y + o.h) * 16;
      const w = Math.max(44, o.w * 16 + 16),
        height = 88;
      bench.layer(o.kind, cx - w / 2, cy - height, w, height, cy, (b) => {
        const local = { ...b };
        for (const k of ['d', 'r', 'gem', 'oval'])
          local[k] = (x, y, ...values) => b[k](x - cx + w / 2, y - cy + height, ...values);
        local.l = (x, y, x2, y2, ...args) =>
          b.l(x - cx + w / 2, y - cy + height, x2 - cx + w / 2, y2 - cy + height, ...args);
        dress(local, o, board, state, weather);
      });
      const layer = bench.extras.at(-1);
      ctx.drawImage(layer.canvas, layer.x, layer.y);
    }
  }
  return { board, baseLayer, art, weather };
}
export function render(surface, scene, view, time = 0) {
  const ctx = surface.getContext('2d'),
    { board, baseLayer, art } = scene;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(baseLayer, 0, 0);
  const y = Math.round(view.y * 16) + 14,
    x = Math.round(view.x * 16) + 8;
  if (board.n === 3) {
    for (let j = 0; j < 13; j++) {
      ctx.fillStyle = j % 2 ? p.ivory : p.mist;
      ctx.fillRect(157 + j * 3, 29 + ((time * 2 + j * 7) % 39), 1, 3 + (j % 3));
    }
  }
  if (view.path) {
    for (let i = 0; i < view.path.length; i++) {
      const { x: px, y: py } = view.path[i];
      const edge = i === view.path.length - 1 ? 3 : 2;
      ctx.fillStyle = p.shade;
      ctx.fillRect(px * 16 + 8 - edge, py * 16 + 8 - edge, edge * 2, edge * 2);
      ctx.fillStyle = p.straw;
      ctx.fillRect(px * 16 + 9 - edge, py * 16 + 9 - edge, edge * 2 - 2, edge * 2 - 2);
    }
  }
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = p.shade;
  ctx.fillRect(x - 5, y - 1, 11, 3);
  ctx.globalAlpha = 1;
  person(ctx, art, view.row || 0, x, y, view.dir || 'up', view.slot || 0);
  if (view.focus) {
    const item = board.get(view.focus);
    if (!item) return;
    const x0 = item.x * 16 + item.w * 8,
      y0 = item.y * 16 - (item.solid ? 16 : 4);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = p.walnut;
      ctx.fillRect(x0 - 5 + i, y0 + i, 11 - 2 * i, 2);
      ctx.fillStyle = p.ivory;
      ctx.fillRect(x0 - 4 + i, y0 + i, 9 - 2 * i, 1);
    }
  }
}
