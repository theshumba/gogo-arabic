import { brush, paint as p, threads } from '../../art/craft/pixel.js';
import { spot, postCloth, background, trim } from './harbour.js';
import { drift, passes, steady, names, engines } from './pilot.js';

function lines(w, x, y, wid) {
  const { r, d } = w;
  r(x - wid, y - 3, 2 * wid + 1, 10, p.ink);
  for (let i = -wid + 1; i < wid; i += 4) {
    r(x + i, y - 2, 3, 8, p.timber);
    r(x + i, y - 2, 3, 5, p.cedar);
    r(x + i, y - 2, 1, 5, p.straw);
    d(x + i + 1, y, p.walnut);
  }
  r(x - wid + 1, y + 4, wid * 2 - 1, 1, p.oak);
}
function berth(w, x, y, cl, score, lit) {
  const { r, d, gem, oval } = w;
  r(x - 8, y + 5, 3, 6, p.ink);
  r(x + 6, y + 5, 3, 6, p.ink);
  lines(w, x, y, 11);
  r(x - 9, y - 5, 3, 10, p.ink);
  r(x - 8, y - 4, 1, 8, p.straw);
  const ww = 14;
  y += 10;
  x += 2;
  r(x - 9, y - 15, ww + 2, 11, cl[0]);
  r(x - 8, y - 14, ww, 9, cl[2]);
  r(x - 7, y - 14, ww - 2, 1, cl[3]);
  d(x - 8, y - 6, cl[4]);
  d(x - 9 + ww, y - 6, cl[4]);
  for (let i = 0; i <= score; i++) {
    const v = x - 2 - score * 2 + i * 4;
    r(v, y - 12, 2, 5, p.ivory);
  }
  if (lit) {
    y -= 8;
    oval(x + 7, y - 8, 7, 8, p.gilt, 0.22);
    gem(x + 7, y - 8, 4, p.walnut);
    gem(x + 7, y - 8, 3, p.straw);
    gem(x + 7, y - 8, 1, p.frost);
  }
}
function memorial(w, x, y, b) {
  const { r, d, gem, oval } = w;
  lines(w, x, y, 12);
  for (const xx of [x - 11, x + 10]) {
    r(xx - 1, y - 16, 4, 20, p.ink);
    r(xx, y - 14, 2, 17, p.cedar);
    r(xx, y - 14, 1, 17, p.gilt);
    r(xx - 2, y - 2, 6, 4, p.walnut);
    r(xx - 1, y - 2, 4, 2, p.oak);
    oval(xx, y - 21, 9, 9, p.gilt, 0.23);
    gem(xx, y - 21, 4, p.walnut);
    gem(xx, y - 21, 3, p.straw);
    gem(xx, y - 21, 2, p.frost);
  }
  r(x - 12, y - 17, 25, 8, p.ink);
  for (let j = 0; j < 7; j++)
    for (let k = 0; k < 2; k++)
      r(x - 10 + 3 * j, y - 16 + 3 * k, 3, 3, (j + k) % 2 ? p.ivory : trim(b)[1]);
  d(x - 12, y - 15, p.oak);
}
function direction(w, x, y, dir, tint) {
  const { r, l } = w;
  for (const off of [1, 0]) {
    const c = off ? p.ink : tint;
    const dx = [1, 0, -1, 0][dir],
      dy = [0, 1, 0, -1][dir];
    for (let j of [-3, 2])
      for (let k of [-1, 1]) {
        for (let n = 0; n < 2; n++)
          l(
            x + (j + n) * dx + off,
            y + (j + n) * dy + off,
            x + (j - 4 + n) * dx + k * dy * 4 + off,
            y + (j - 4 + n) * dy + k * dx * 4 + off,
            c
          );
      }
  }
}
function span(w, x, y, b, g, tick) {
  const { r, d, l, oval } = w;
  const open = passes(b, g, b.mask.indexOf('=')),
    tone = open ? threads.lagoon : threads.brick;
  if (b.stage === 0) {
    for (let k = 0; k < 4; k++) {
      const xx = x - 7 + 5 * k,
        yy = y + 1 - ((k * 5 + Math.floor(tick / 4)) % 4);
      oval(xx, yy, 6, 7, threads.indigo[1], 0.56);
      oval(xx, yy - 2, 6, 6, threads.indigo[4], 0.7);
      oval(xx - 1, yy - 4, 5, 4, p.ivory, 0.85);
    }
  } else {
    if (b.stage === 2) {
      r(x - 11, y - 12, 22, 24, p.ink);
      r(x - 10, y - 12, 20, 24, threads.lagoon[2]);
      for (const k of [-9, -3, 0, 4, 9]) r(x + (k % 5) - 2, y + k, 7, 1, threads.lagoon[3]);
      if (open) lines(w, x, y, 11);
    } else {
      for (let i = 0; i < 3; i++) {
        const dx = (i + tick) % 3;
        r(x - 10 + dx, y - 3 + i * 4, 15, 1, p.mist, 0.75);
      }
    }
  }
  for (let xx of [x - 10, x + 10]) {
    r(xx - 2, y - 7, 5, 15, p.ink);
    r(xx - 1, y - 6, 3, 13, p.timber);
    r(xx - 1, y - 6, 1, 13, p.oak);
    r(xx - 3, y - 8, 7, 6, tone[0]);
    r(xx - 2, y - 7, 5, 4, tone[3]);
    r(xx - 1, y - 7, 3, 2, tone[4]);
  }
  if (!open) {
    r(x - 9, y - 4, 19, 7, p.ink);
    r(x - 8, y - 3, 17, 5, p.red);
    for (let xx = x - 8; xx < x + 6; xx += 5)
      for (let j = 0; j < 2; j++) l(xx + j, y + 1, xx + j + 2, y - 3, p.ivory);
  } else direction(w, x + 2, y, 0, p.ivory);
}
function crank(w, b, x, y, tick) {
  const { r, d, l, oval } = w;
  const theta = (tick * Math.PI) / 12;
  if (b.stage === 0) {
    oval(x, y + 5, 9, 3, p.ink, 0.35);
    for (let i = 0; i < 4; i++) {
      const yy = y + 6 - ((i * 3 + tick) % 12),
        xx = x + Math.round(Math.cos(i + theta) * 3);
      r(xx - 6, yy + 1, 12, 1, p.walnut);
      r(xx - 5, yy, 10, 1, p.ivory);
      d(xx + 6, yy - 1, p.ivory);
    }
    direction(w, x, y - 8, 3, p.gilt);
  } else {
    oval(x, y + 5, 9, 4, p.ink, 0.4);
    oval(x, y, 9, 9, p.ink);
    oval(x, y, 8, 8, p.cedar);
    oval(x, y, 6, 6, p.walnut);
    for (let i = 0; i < 6; i++) {
      const k = theta + (i * Math.PI) / 3,
        xx = Math.round(8 * Math.cos(k)),
        yy = Math.round(8 * Math.sin(k));
      l(x, y, x + xx, y + yy, p.straw);
      r(x + xx - 1, y + yy - 1, 3, 3, p.ivory);
    }
    oval(x, y, 3, 3, p.oak);
    r(x - 1, y - 1, 3, 3, p.ink);
  }
}
export function playerSprite(ctx, cast, x, y, row, dir = 0, frame = 0) {
  if (!cast) return;
  ctx.globalAlpha = 1;
  ctx.drawImage(cast, dir * 64 + frame * 16, row * 24, 16, 24, x - 8, y - 24, 16, 24);
}
function vehicle(ctx, w, cast, b, x, y, row, helper, tick, travelling) {
  const { r, d, l, oval, gem } = w;
  oval(x + 1, y + 8, 12, 3, p.ink, 0.43);
  const bob = Math.round(Math.sin((tick * Math.PI) / 8));
  if (b.stage === 0) {
    y += bob;
    // The pilot and passenger sit in a basket slung from both spars.
    for (let i of [-1, 1]) {
      l(x + 6 * i, y + 3, x + 15 * i, y - 12, p.ink);
      l(x + 4 * i, y + 1, x + 8 * i, y - 15, p.ink);
    }
    if (helper !== null) playerSprite(ctx, cast, x + 5, y + 7, helper);
    playerSprite(ctx, cast, helper !== null ? x - 5 : x, y + 7, row);
    for (let i = -16; i <= 16; i++) {
      const yy = y - 18 + Math.floor(Math.abs(i) ** 1.34 / 6);
      const ww = 7 - Math.floor(Math.abs(i) / 4);
      r(x + i, yy - 1, 1, ww + 3, p.ink);
      r(x + i, yy, 1, ww, Math.floor((i + 2) / 4) % 2 ? p.blush : p.ivory);
      r(x + i, yy, 1, 2, Math.floor((i + 2) / 4) % 2 ? p.straw : p.frost);
      d(x + i, yy + ww, p.cedar);
    }
    r(x - 8, y, 17, 8, p.ink);
    r(x - 7, y + 1, 15, 5, p.cedar);
    r(x - 7, y + 1, 15, 1, p.gilt);
    r(x - 6, y + 4, 13, 1, p.walnut);
    for (let i of [-6, 6]) r(x + i, y + 1, 1, 5, p.straw);
  } else if (b.stage === 1) {
    y += bob;
    for (let j = 0; j < 3; j++)
      r(x - 15 + j * 3, y + 6 + j * 2, 30 - j * 6, 1, p.mist, 0.82 - j * 0.2);
    if (helper !== null) playerSprite(ctx, cast, x + 6, y + 5, helper);
    playerSprite(ctx, cast, x - 6, y + 6, row);
    r(x, y - 23, 2, 25, p.ink);
    r(x, y - 22, 1, 23, p.oak);
    r(x + 2, y - 22, 8, 4, p.red);
    r(x + 2, y - 22, 6, 2, p.blush);
    for (let j = 0; j < 14; j++) {
      const wd = 3 + Math.floor(j * 0.78);
      r(x + 1, y - 17 + j, wd, 1, p.ink);
      r(x + 2, y - 17 + j, wd - 2, 1, j > 9 ? p.blush : p.ivory);
      d(x + wd - 1, y - 17 + j, p.straw);
    }
    l(x + 1, y - 3, x + 15, y - 3, p.ink);
    for (let j = 0; j < 9; j++) {
      const wd = 16 - Math.floor(j * 0.78);
      r(x - wd, y - 2 + j, 2 * wd + 1, 1, p.ink);
      if (j > 0 && j < 7)
        r(
          x - wd + 2,
          y - 2 + j,
          2 * wd - 3,
          1,
          [p.walnut, p.gilt, p.oak, p.red, p.timber, p.cedar, p.timber][j]
        );
    }
    r(x - 5, y - 1, 10, 2, p.ivory);
    d(x + 12, y - 5, p.ivory);
  } else {
    if (helper !== null) playerSprite(ctx, cast, x - 6, y + 1, helper);
    playerSprite(ctx, cast, x + 7, y + 6, row, 3, travelling ? tick % 4 : 0);
    r(x - 15, y - 6, 19, 12, p.ink);
    r(x - 14, y - 5, 17, 9, p.cedar);
    for (let k = 0; k < 3; k++) r(x - 14, y - 5 + k * 3, 17, 1, p.straw);
    r(x + 2, y - 2, 11, 2, p.walnut);
    r(x + 2, y - 2, 10, 1, p.oak);
    for (let k of [-11, 0]) {
      oval(x + k, y + 5, 4, 4, p.ink);
      oval(x + k, y + 5, 3, 3, p.timber);
      gem(x + k, y + 5, 1, p.ivory);
    }
  }
  // Small gold chevron stays with our crew, even when the boats meet.
  for (let k = 0; k < 4; k++) {
    r(x - 5 + k, y - 30 + k, 11 - 2 * k, 2, p.ink);
    r(x - 4 + k, y - 30 + k, 9 - 2 * k, 1, p.gilt);
  }
}
export function journey(ctx, cast, b, g, options = {}, tag = () => {}) {
  const {
    row = 5,
    tick = 0,
    ghost = null,
    back = null,
    here = spot(g.pos),
    trail = [],
    travelling = false,
  } = options;
  if (back) ctx.drawImage(back, 0, 0);
  else background(ctx, b, tick, tag);
  const w = brush(ctx, b.col * 17 + b.stage + 90);
  const [x, y] = here.map(Math.round);
  for (let n = 0; n < b.mask.length; n++) {
    const [xx, yy] = spot(n),
      m = b.mask[n],
      dir = drift(b, n);
    if (dir >= 0) {
      w.oval(xx, yy, 9, 8, p.ink, steady(b, g) ? 0.14 : 0.34);
      direction(w, xx + 1, yy, dir, steady(b, g) ? p.sky : p.ivory);
      tag('Drift', xx - 9, yy - 8, 18, 16);
    } else if (m === '=') {
      span(w, xx, yy, b, g, tick);
      tag('Crossing', xx - 12, yy - 12, 24, 24);
    } else if (['T', '*'].includes(m)) {
      crank(w, b, xx, yy, tick);
      tag(m === 'T' ? 'Wheel' : 'Updraft', xx - 10, yy - 12, 20, 22);
    }
  }
  const person = (i) => [4, 5, 10, 11, 12, 17, 7, 8, 9][(i + b.col * 2 + b.stage * 3) % 9];
  const helper = g.picked ? person(b.target) : null;
  const [px, py] = spot(b.start);
  lines(w, px, py, 11);
  tag('Launch', px - 11, py - 3, 22, 10);
  for (let i = 0; i < 3; i++) {
    const [bx, by] = spot(b.posts[i]),
      took = i === b.target && g.picked;
    if (!took && (Math.abs(x - bx) > 13 || Math.abs(y - by) > 16))
      playerSprite(ctx, cast, bx + 3, by + 2, person(i));
    berth(w, bx, by, postCloth[i], i, took);
    tag(names[i] + ' post', bx - 12, by - 21, 26, 32);
  }
  const [ex, ey] = spot(b.end);
  memorial(w, ex, ey, b);
  tag('Finish', ex - 14, ey - 24, 28, 30);
  for (let j = 1; j < trail.length; j++) {
    const [sx, sy] = spot(trail[j - 1]),
      [tx, ty] = spot(trail[j]);
    for (let k = 1; k <= 4; k++) {
      const xx = Math.round(sx + ((tx - sx) * k) / 4),
        yy = Math.round(sy + ((ty - sy) * k) / 4);
      w.gem(xx, yy, 2, p.ink);
      w.gem(xx, yy, 1, p.gilt);
    }
  }
  if (ghost !== null) {
    const [tx, ty] = ghost.map(Math.round);
    w.oval(tx, ty + 1, 9, 6, threads.indigo[1], 0.92);
    w.gem(tx, ty, 6, p.ink);
    w.gem(tx, ty, 5, threads.indigo[3]);
    w.gem(tx, ty, 3, p.mist);
    tag('Other crew', tx - 8, ty - 8, 16, 16);
  }
  vehicle(ctx, w, cast, b, x, y, row, helper, tick, travelling);
  tag(engines[b.stage], x - 16, y - 30, 33, 41);
  ctx.globalAlpha = 1;
}
