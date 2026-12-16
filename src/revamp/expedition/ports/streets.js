import { yard } from './yards.js';
import { paint as p, workbench } from '../../art/craft/pixel.js';
import { textile } from '../../art/craft/details.js';
import { col } from '../country.js';
import { worlds } from '../routes.js';
import { columns, rows } from './places.js';
import { person, colours, border, booth, grandHall } from './buildings.js';

export const width = 352,
  height = 208,
  unit = 16;
const fullWidth = unit * columns,
  fullHeight = unit * rows;
const clamp = (n, top) => Math.max(0, Math.min(top, Math.round(n)));
export const viewport = ({ x, y }) => ({
  x: clamp(x * unit + 8 - width / 2, fullWidth - width),
  y: clamp(y * unit + 8 - height / 2, fullHeight - height),
});
function stonework(b, x, y, light, shade, joints) {
  const { r, d, rand } = b;
  for (let j = 0; j < 2; j++) {
    const yy = y + j * 8,
      xx = x + (j ? 10 : 2);
    r(x, yy, 16, 1, shade, joints);
    r(xx, yy, 1, 8, shade, joints);
    r(xx + 1, yy + 1, 4, 1, light, 0.36);
    for (let n = 0; n < 2; n++) d(x + rand(16), yy + rand(8), shade, 0.18);
  }
}
function boardwalk(b, x, y, axis) {
  const { r, d, rand } = b;
  r(x, y, 16, 16, p.walnut);
  for (let j = 0; j < 4; j++) {
    const xx = x + (axis ? j * 4 : 0),
      yy = y + (!axis ? j * 4 : 0);
    r(xx, yy, axis ? 3 : 16, axis ? 16 : 3, j % 2 ? p.cedar : p.oak);
    r(xx, yy, axis ? 1 : 16, axis ? 16 : 1, p.straw, 0.55);
    d(xx + 1, yy + 1, p.walnut);
    d(xx + (axis ? 1 : 14), yy + (axis ? 14 : 1), p.walnut);
    d(xx + (axis ? 1 : rand(16)), yy + (axis ? rand(16) : 1), p.oak);
  }
}
function surface(board, b) {
  const {
    plan: { c, coast },
    road,
    water,
    crossings,
    pins,
    plants,
  } = board;
  const { r, d, l, gem, oval, rand } = b;
  const [sea, grass, shade, light] = worlds[c * 25].palette;
  const [t, u] = colours(c);
  const material = [
    p.straw,
    p.straw,
    p.ivory,
    p.frost,
    p.oak,
    p.oak,
    p.ivory,
    p.mist,
    p.ivory,
    p.sky,
    p.ivory,
    p.mist,
  ][c];
  const slab = [2, 5, 7, 8, 9, 10, 11].includes(c);
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < columns; x++) {
      const k = col(x, y),
        px = x * 16,
        py = y * 16;
      if (water.has(k)) {
        r(px, py, 16, 16, sea);
        if (coast === 'rail') {
          if (c === 7 && y >= 15 && x > 12) {
            r(px, py, 16, 16, p.shade);
            for (let i of [1, 9]) {
              r(px + i, py, 4, 16, p.walnut);
              r(px + i, py, 1, 16, p.oak);
              r(px, py + i + 1, 16, 1, p.mist);
            }
            continue;
          }
          r(px, py, 16, 16, p.ink, 0.5);
          for (let j = 0; j < 2; j++) {
            r(px, py + j * 8, 16, 4, p.walnut);
            r(px, py + j * 8, 16, 1, p.cedar);
          }
          for (let j of [3, 11]) {
            r(px + j, py, 3, 16, shade);
            r(px + j + 1, py, 1, 16, p.mist);
          }
        } else if (c === 8) {
          oval(px + 5, py + 10, 12, 5, p.frost, 0.45);
          oval(px + 9, py + 7, 6, 4, p.frost, 0.55);
        } else if (c === 11) {
          if (rand(3) === 0) gem(px + 2 + rand(12), py + 3 + rand(9), 1, p.ivory);
        } else {
          r(px, py, 16, 16, p.sky, 0.15 + rand(5) * 0.01);
          for (let j = 0; j < 3; j++) r(px + rand(10), py + rand(16), 2 + rand(4), 1, p.mist, 0.35);
          if (!water.has(col(x - 1, y))) {
            r(px, py, 5, 16, p.ink, 0.32);
            r(px, py, 1, 16, p.sky);
          }
          if (!water.has(col(x + 1, y))) r(px + 14, py, 2, 16, p.mist, 0.54);
        }
        continue;
      }
      if (crossings.has(k)) {
        boardwalk(b, px, py, c !== 9 && c !== 4);
        continue;
      }
      r(px, py, 16, 16, grass);
      r(px, py, 16, 16, shade, 0.09 + rand(10) * 0.005);
      if (c === 4) {
        boardwalk(b, px, py, false);
        r(px, py, 16, 16, p.walnut, 0.51);
      } else if (slab) stonework(b, px, py, light, shade, 0.25);
      else
        for (let j = 0; j < 5; j++) {
          const xx = px + rand(12),
            yy = py + rand(14);
          r(xx, yy, 2 + rand(3), 1, j % 2 ? shade : light, 0.42);
          d(xx + 1, yy + 1, shade, 0.34);
          if (j === 0 && rand(4) === 0) {
            r(xx, yy - 3, 1, 3, shade);
            r(xx + 1, yy - 1, 2, 1, shade);
            r(xx, yy - 4, 2, 2, c === 3 ? p.sky : c === 6 ? p.blush : p.gilt);
          }
        }
      if (!road.has(k) && !board.blocks.has(k)) {
        // Small clustered patches of flowers and salt, or inlaid paving.
        if ([0, 1, 3, 6].includes(c) && Math.sin(x * 0.8) + Math.cos(y * 1.61) > 0.4) {
          oval(px + 7, py + 9, 13, 6, light, 0.18);
          for (let n = 0; n < 5; n++) {
            const xx = px + rand(14),
              yy = py + rand(14);
            r(xx, yy, 1, 3, shade, 0.4);
            d(xx + 1, yy + 1, shade);
            if (n < 2) r(xx - 1, yy - 1, 2, 2, c === 3 ? p.sky : n ? p.ivory : p.straw);
          }
        }
        if (slab && x % 3 === 1 && y % 3 === 0) {
          gem(px + 8, py + 8, 8, shade, 0.52);
          gem(px + 8, py + 8, 7, light, 0.4);
          gem(px + 8, py + 8, 6, grass);
          gem(px + 8, py + 8, 3, shade, 0.5);
          gem(px + 8, py + 8, 1, light, 0.6);
        }
      }
      if (road.has(k)) {
        if (c === 1) boardwalk(b, px, py, true);
        else {
          r(px, py, 16, 16, material, c === 4 ? 0.25 : 0.58);
          stonework(b, px, py, light, p.walnut, 0.18);
          if (!road.has(col(x - 1, y))) r(px, py, 1, 16, light, 0.8);
          if (!road.has(col(x + 1, y))) r(px + 15, py, 1, 16, shade, 0.45);
          if (!road.has(col(x, y - 1))) r(px, py, 16, 1, light, 0.8);
          if (!road.has(col(x, y + 1))) r(px, py + 15, 16, 1, shade, 0.45);
        }
      }
      if (water.has(col(x - 1, y)) || water.has(col(x + 1, y))) {
        const xx = px + (water.has(col(x - 1, y)) ? 0 : 12);
        r(xx, py, 4, 16, p.walnut);
        r(xx, py + 1, 3, 15, p.oak);
        r(xx, py + 1, 1, 14, p.gilt);
      }
    }
  for (let k of crossings) {
    const x = k % 38,
      y = Math.floor(k / 38);
    for (let s of [-1, 1])
      if (water.has(col(x, y + s))) {
        const top = y * 16 + (s === 1 ? 11 : -4);
        r(x * 16, top, 16, 5, p.walnut);
        r(x * 16, top, 16, 1, p.gilt);
        r(x * 16 + 2, top - 3, 4, 10, p.walnut);
        r(x * 16 + 3, top - 3, 2, 8, p.oak);
        r(x * 16 + 2, top - 3, 4, 1, p.gilt);
      }
  }
  // Reflected light below both bridge heads. The planks rest on stone.
  for (const k of crossings) {
    const x = k % 38,
      y = Math.floor(k / 38);
    for (const side of [-1, 1]) {
      if (crossings.has(col(x + side, y))) continue;
      const edge = x * 16 + (side > 0 ? 12 : 0);
      r(edge, y * 16, 4, 16, p.walnut);
      r(edge + 1, y * 16, 2, 16, p.oak);
      for (let j = 1; j < 16; j += 7) d(edge + 1, y * 16 + j, p.gilt);
    }
  }
  for (const { x, y } of plants) oval(x * 16 + 10, y * 16 + 12, 10, 5, p.shade, 0.3);
  for (const { i, x, y, span } of pins) {
    const xx = x * 16 + 8,
      yy = y * 16;
    oval(xx + 4, yy - 4, 8 + 16 * span, 9, p.shade, 0.36);
    if (!i) {
      if ([2, 4, 8, 9].includes(c)) textile(b, xx - 35, yy, 70, 25, t, u);
      else {
        const k = slab ? u : t;
        for (let j = -2; j <= 2; j++) {
          r(xx + j * 16 - 8, yy, 16, 15, k[1]);
          r(xx + j * 16 - 7, yy + 1, 14, 13, k[2]);
          gem(xx + j * 16, yy + 7, 6, k[3]);
          gem(xx + j * 16, yy + 7, 4, j % 2 ? p.straw : k[1]);
          gem(xx + j * 16, yy + 7, 2, j % 2 ? k[1] : p.gilt);
        }
      }
    }
    if (i)
      for (let j of [-1, 1]) {
        l(xx + j * 18, yy + 4, xx + j * 10, yy + 4, t[1]);
        l(xx + j * 17, yy + 5, xx + j * 10, yy + 5, t[3]);
        d(xx + j * 9, yy + 4, p.gilt);
      }
  }
}

export function makeScene(board, art, choice, count) {
  const {
    plan: { c, name },
    pins,
    plants,
  } = board;
  const work = workbench({ id: name, width: columns, height: rows }, 'oasis');
  const { layer, extras } = work;
  layer('Streets', 0, 0, fullWidth, fullHeight, -1, (b) => surface(board, b));
  // Render each kind of boundary once. Reuse it both in front of and
  // behind the walker at the width of a real 16px square.
  const variants = [];
  for (let i = 0; i < 6; i++) {
    layer('Verge', 0, 0, 32, 48, 0, (b) => border(b, c, i));
    variants.push(extras.pop());
  }
  for (const { x, y } of plants)
    extras.push({ ...variants[(x + 3 * y) % 6], x: x * 16 - 8, y: y * 16 - 32, depth: y });
  for (const { i, x, y, name, w, left } of pins) {
    if (w) {
      layer(name, left * 16, y * 16 - 40, w * 16, 40, y - 1, (b) =>
        yard(b, c, i - 4, w, ...colours(c), count > 0)
      );
      continue;
    }
    if (!i)
      layer(
        name,
        x * 16 - 32,
        y * 16 - 80,
        80,
        80,
        y - 1,
        (b, frame) => grandHall(b, c, frame, choice, count),
        null,
        [0, 1, 2, 5, 6, 8, 10, 11].includes(c) ? 8 : 1
      );
    else {
      for (const front of [false, true]) {
        layer(name, x * 16 - 16, y * 16 - 64, 48, 64, y - 1, (b) => booth(b, c, i, front));
        if (!front) extras.push({ station: i, x: x * 16 + 8, y: y * 16 - 3, depth: y - 1 });
      }
    }
  }
  return { board, art, layers: extras.sort((a, b) => a.depth - b.depth) };
}
export function paintPort(canvas, scene, view) {
  const ctx = canvas.getContext('2d'),
    cam = view.full ? { x: 0, y: 0 } : viewport(view);
  const { board, art, layers } = scene;
  const { step = 0, frame = 0, staff = [], walkers = [], route = [], target } = view;
  const px = Math.round(view.x * 16 + 8),
    py = Math.round(view.y * 16 + 14);
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(-cam.x, -cam.y);
  let player = false,
    who = 0;
  const drawPlayer = () => {
    ctx.fillStyle = p.shade;
    ctx.globalAlpha = 0.45;
    ctx.fillRect(px - 6, py - 2, 14, 3);
    ctx.globalAlpha = 1;
    person(ctx, art, view.row || 0, px, py, view.dir || 'down', step);
    if (view.pending) {
      ctx.fillStyle = p.walnut;
      ctx.fillRect(px + 3, py - 11, 7, 6);
      ctx.fillStyle = p.gilt;
      ctx.fillRect(px + 4, py - 10, 5, 4);
    }
    player = true;
  };
  const passing = (depth) => {
    while (who < walkers.length && Math.round(walkers[who].y) < depth) {
      const guest = walkers[who++];
      person(
        ctx,
        art,
        guest.row,
        Math.round(guest.x * 16 + 8),
        Math.round(guest.y * 16 + 14),
        guest.dir,
        guest.step
      );
    }
  };
  for (const layer of layers) {
    passing(layer.depth);
    if (!player && layer.depth > Math.round(view.y)) drawPlayer();
    if (layer.station) {
      const n = layer.station - 1;
      if (walkers.some((g) => g.row === staff[n])) continue;
      person(ctx, art, staff[n] ?? 32 + n, layer.x, layer.y);
      continue;
    }
    const { x, y, canvas: sheet, frames } = layer;
    const [sx, sy, w, h] = frames[frame % frames.length];
    if (x + w <= cam.x || y + h <= cam.y || x >= cam.x + canvas.width || y >= cam.y + canvas.height)
      continue;
    if (
      player &&
      x < px + 6 &&
      x + w > px - 6 &&
      y + (h === 40 ? 10 : 4) < py - 3 &&
      y + h > py - 20
    )
      ctx.globalAlpha = 0.38;
    ctx.drawImage(sheet, sx, sy, w, h, x, y, w, h);
    ctx.globalAlpha = 1;
    if (layer.depth < 0) {
      if (board.plan.coast !== 'rail')
        for (const k of board.water) {
          const xx = (k % 38) * 16 + ((frame + k) % 9),
            yy = Math.floor(k / 38) * 16 + ((k * 7 + frame) % 15);
          ctx.fillStyle = p.mist;
          ctx.globalAlpha = 0.53;
          ctx.fillRect(xx, yy, board.plan.c === 11 ? 1 : 4, 1);
        }
      for (const q of route) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = p.walnut;
        ctx.fillRect(q.x * 16 + 6, q.y * 16 + 6, 5, 5);
        ctx.fillStyle = p.ivory;
        ctx.fillRect(q.x * 16 + 7, q.y * 16 + 7, 3, 3);
      }
      ctx.globalAlpha = 1;
    }
  }
  passing(Infinity);
  if (!player) drawPlayer();
  if (!view.found) {
    const x = board.mark.x * 16 + 8,
      y = board.mark.y * 16 + 8;
    const glow = frame % 8 < 2 ? 3 : 1;
    ctx.fillStyle = p.walnut;
    ctx.fillRect(x - 2, y - 2, 5, 5);
    ctx.fillStyle = p.gilt;
    ctx.fillRect(x - glow, y, glow * 2 + 1, 1);
    ctx.fillRect(x, y - glow, 1, glow * 2 + 1);
    ctx.fillStyle = p.frost;
    ctx.fillRect(x, y, 1, 1);
  }
  if (target) {
    const x = target.x * 16 + 8,
      y = target.y * 16 + 6 + (frame % 4 >= 2 ? 1 : 0);
    for (let j = 0; j < 6; j++) {
      ctx.fillStyle = p.ink;
      ctx.fillRect(x - 6 + j, y + j, 13 - j * 2, 1);
      if (j > 0 && j < 5) {
        ctx.fillStyle = j === 1 ? p.ivory : p.gilt;
        ctx.fillRect(x - 5 + j, y + j, 11 - j * 2, 1);
      }
    }
  }
  if ([7, 9, 10, 11].includes(board.plan.c)) {
    ctx.fillStyle = p.shade;
    ctx.globalAlpha = 0.22;
    ctx.fillRect(cam.x, cam.y, canvas.width, canvas.height);
    for (const place of board.pins) {
      const x = place.x * 16 + 8,
        y = place.y * 16 - 18;
      const halo = ctx.createRadialGradient(x, y, 0, x, y, 46);
      halo.addColorStop(0, p.straw);
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.fillRect(x - 46, y - 46, 92, 92);
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  return cam;
}
