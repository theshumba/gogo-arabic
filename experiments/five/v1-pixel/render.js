// Variation 1 · DS pixel. The owned art at its native 16 px size, one pixel size for everything,
// whole-number zoom, square-by-square movement. The approved stills, made playable.
const T = 16;
const SAND = '#e4a066', SAND_DARK = '#d38f58', PATH = '#ecb47f', PATH_EDGE = '#dca06a', VOID = '#16121c', FENCE_GROUND = '#c98652';

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export class PixelRenderer {
  constructor(mount, { base = './assets/', title = 'Variation 1 · DS pixel' } = {}) {
    this.title = title;
    this.base = base;
    this.canvas = document.createElement('canvas');
    mount.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.touch = matchMedia('(pointer: coarse)').matches;
    this.icons = new Map();
    addEventListener('resize', () => this.resize());
  }
  async load() {
    this.atlas = await (await fetch(this.base + 'atlas.json')).json();
    this.img = {};
    await Promise.all(Object.keys(this.atlas).map((k) => new Promise((res) => {
      const i = new Image(); i.onload = res; i.src = this.base + k + '.png'; this.img[k] = i;
    })));
    this.resize();
  }
  resize() {
    const W = innerWidth, H = innerHeight;
    // A square stays about the same size on every screen: a bigger screen sees more of the world.
    this.zoom = Math.max(2, Math.floor(Math.min(W / (20 * T), H / (12 * T))));
    this.vw = Math.ceil(W / this.zoom); this.vh = Math.ceil(H / this.zoom);
    Object.assign(this.canvas, { width: this.vw, height: this.vh });
    Object.assign(this.canvas.style, { width: `${this.vw * this.zoom}px`, height: `${this.vh * this.zoom}px`, imageRendering: 'pixelated' });
    this.ctx.imageSmoothingEnabled = false;
  }

  // ------------------------------------------------------------ building a space
  setSpace(sp, game) {
    this.sp = sp;
    this.game = game;
    const g = document.createElement('canvas');
    g.width = sp.w * T; g.height = sp.h * T;
    const c = g.getContext('2d');
    c.imageSmoothingEnabled = false;
    this.flat = [];
    this.sorted = [];
    const I = this.img;
    if (sp.interior) {
      const floor = sp.floor === 'tile' ? I['floor-tile'] : I['floor-wood'];
      for (let y = 2; y < sp.h; y++) for (let x = 0; x < sp.w; x++) {
        if (floor.width === 32) c.drawImage(floor, (x % 2) * 16, (y % 2) * 16, 16, 16, x * T, y * T, T, T); else c.drawImage(floor, x * T, y * T);
      }
      for (let y = 0; y < 2; y++) for (let x = 0; x < sp.w; x++) c.drawImage(I.wall, x * T, y * T);
      for (let x = 0; x < sp.w; x++) c.drawImage(I['wall-trim'], x * T, 0);
      c.fillStyle = '#b0704a'; c.fillRect(0, 2 * T - 3, sp.w * T, 3);
      c.fillStyle = 'rgba(40,20,20,.18)'; c.fillRect(0, 2 * T, sp.w * T, 3);
    } else {
      c.fillStyle = SAND; c.fillRect(0, 0, g.width, g.height);
      const r = rng(7);
      for (let y = 0; y < sp.h; y++) for (let x = 0; x < sp.w; x++) {
        const k = sp.ground[y][x];
        if (k === 'B') { c.fillStyle = FENCE_GROUND; c.fillRect(x * T, y * T, T, T); }
        if (k === '=') {
          c.fillStyle = PATH; c.fillRect(x * T, y * T, T, T);
          c.fillStyle = PATH_EDGE;
          if (sp.ground[y - 1]?.[x] !== '=' && y > 0) c.fillRect(x * T, y * T, T, 1);
          if (sp.ground[y + 1]?.[x] !== '=') c.fillRect(x * T, y * T + 15, T, 1);
          if (sp.ground[y][x - 1] !== '=') c.fillRect(x * T, y * T, 1, T);
          if (sp.ground[y][x + 1] !== '=') c.fillRect(x * T + 15, y * T, 1, T);
        }
      }
      for (let i = 0; i < sp.w * sp.h * 0.22; i++) {
        const x = Math.floor(r() * sp.w * T), y = Math.floor(r() * sp.h * T);
        const k = sp.ground[Math.floor(y / T)]?.[Math.floor(x / T)];
        if (k !== '.') continue;
        if (r() < 0.4) c.drawImage(r() < 0.5 ? I.tuft : I.tuft2, x - 8, y - 8); else { c.fillStyle = SAND_DARK; c.fillRect(x, y, 2, 1); }
      }
      this.decorateFence(sp);
    }
    for (const o of sp.objects) this.place(o, c);
    this.ground = g;
  }

  // Dense palms and rocks along the fence squares, so the edge of the world reads as a wall of trees.
  decorateFence(sp) {
    const r = rng(19);
    const add = (img, x, y) => this.sorted.push({ img: this.img[img], x, y: y - this.img[img].height, key: y });
    for (let x = -1; x < sp.w + 1; x += 2) {
      if (x >= 10 && x <= 13) continue;
      add(r() < 0.75 ? 'palm' : 'acacia', x * T - 16 + Math.floor(r() * 6), 2 * T - 2);
      add('palm-small', x * T + 8, T + 2);
    }
    for (let y = 3; y < sp.h - 2; y += 2) {
      add(r() < 0.7 ? 'palm' : 'palm-small', -10 + Math.floor(r() * 6), y * T + 14);
      add(r() < 0.7 ? 'palm' : 'palm-small', (sp.w - 2) * T - 6 + Math.floor(r() * 6), y * T + 14);
    }
    for (let x = 0; x < sp.w; x += 2) {
      const k = r();
      add(k < 0.5 ? 'palm' : k < 0.75 ? 'palm-small' : 'rock-big', x * T - 8 + Math.floor(r() * 8), (sp.h - 1) * T + 6);
    }
    for (let x = 1; x < sp.w; x += 3) add('rock', x * T, (sp.h - 2) * T + 14);
  }

  place(o, c) {
    const I = this.img;
    const w = (o.w || 1) * T, h = (o.h || 1) * T, X = o.x * T, Y = o.y * T, base = Y + h;
    const at = (img, dx, dy, key = base, extra = {}) => this.sorted.push({ img: typeof img === 'string' ? I[img] : img, x: X + dx, y: dy, key, o, ...extra });
    const bottom = (img, dx = null) => { const i = I[img]; at(img, dx ?? Math.round((w - i.width) / 2), base - i.height); };
    switch (o.kind) {
      case 'window': c.drawImage(I.window, X - 8, 2); return;
      // hung between the wardrobe and the first window, clear of both
      case 'mumsign': c.drawImage(I.mumsign, X - 7, 9); return;
      // in the middle of Noor's counter top, in front of her, drawn after the stall so it sits on it
      case 'raisins': at('raisins', Math.round((w - I.raisins.width) / 2), base - 21, base + 1); return;
      case 'rug': { const i = I[`rug-${o.colour}`]; c.drawImage(i, X + Math.round((w - i.width) / 2), Y + Math.round((h - i.height) / 2)); return; }
      case 'doormat': c.fillStyle = '#a64232'; c.fillRect(X - 8, Y + 9, 32, 6); c.fillStyle = '#d4a843'; c.fillRect(X - 6, Y + 11, 28, 2); return;
      case 'stairs-down': case 'stairs-up': {
        const down = o.kind === 'stairs-down';
        for (let i = 0; i < 4; i++) {
          const v = down ? [60 + i * 18, 38 + i * 10, 30 + i * 8] : [150 - i * 20, 96 - i * 12, 64 - i * 8];
          c.fillStyle = `rgb(${v})`; c.fillRect(X, Y + i * 4, 16, 4);
          c.fillStyle = '#c88c60'; c.fillRect(X, Y + i * 4, 16, 1);
        }
        c.strokeStyle = '#2c1815'; c.strokeRect(X - 0.5, Y - 0.5, 17, 17);
        return;
      }
      case 'flowers': c.drawImage(o.x % 2 ? I.flower : I.flower2, X, Y); return;
      case 'pond': this.nine(c, I.pond9, X, Y, w, h); return;
      case 'exit': return;
      case 'bookshelf': case 'lamp': case 'plant': case 'bed': case 'wardrobe': case 'well': case 'signpost': case 'stall': return bottom(o.kind === 'stall' ? 'stall-orange' : o.kind);
      case 'table': return bottom('table');
      case 'dates': at('dates', 2, Y + 1 - 6, base + 1); return;
      case 'jars': at('dresser', 0, base - I.dresser.height); at('jar', 4, base - 16 - 9, base + 1); at('pot', 16, base - 16 - 9, base + 1); return;
      case 'waterjar': return bottom('jar');
      case 'sacks': for (let i = 0; i < (o.w || 1); i++) at('sack', i * 16, base - 16 - (i % 2)); if ((o.w || 1) > 1) at('sack', 8, base - 22, base - 1); return;
      case 'counter': {
        // a low shop counter, one square deep, so the baker stands visible behind it
        const cv = document.createElement('canvas'); cv.width = w; cv.height = 18;
        const k = cv.getContext('2d');
        k.fillStyle = '#2c1815'; k.fillRect(0, 0, w, 18);
        k.fillStyle = '#d9a46e'; k.fillRect(1, 1, w - 2, 6);
        k.fillStyle = '#f0c48e'; k.fillRect(1, 1, w - 2, 1);
        k.fillStyle = '#8a5236'; k.fillRect(1, 8, w - 2, 9);
        k.fillStyle = '#6e3f2a'; for (let i = 8; i < w - 4; i += 16) k.fillRect(i, 9, 1, 8);
        k.fillStyle = '#a8673f'; k.fillRect(1, 8, w - 2, 1);
        k.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 5; i < w; i += 23) k.fillRect(i, 3, 2, 1);
        at(cv, 0, base - 18);
        return;
      }
      case 'bread': for (const [dx, dy] of [[-2, 0], [6, 1], [14, 0]]) at('bread', dx, base - 25 + dy, base + 1); return;
      case 'breadrack': at('rack', 0, base - 32); for (const [dx, dy] of [[1, 6], [7, 6], [3, 14], [8, 14]]) at('bread', dx - 2, base - 32 + dy, base + 1); return;
      case 'oven': case 'oven-out': at('oven', Math.round((w - 32) / 2), base - 48, base, { frames: 16 }); return;
      case 'house-home': at('house-blue', -12, Y - 12); return;
      case 'house-neighbour': at('house-tall', -8, Y - 12); return;
      case 'house-bakery': at('house-arch', -4, Y - 12); return;
      case 'jars-out': at('jar', -2, base - 16); at('pot', 6, base - 15); return;
      case 'camel': at('camel-rest', Math.round((w - 48) / 2), base - 30); return;
      case 'palm': return bottom('palm');
      case 'rock': return bottom('rock');
      default: break;
    }
  }
  nine(c, img, x, y, w, h) {
    const s = img.width / 3;
    for (let yy = y; yy < y + h; yy += s) for (let xx = x; xx < x + w; xx += s) {
      const i = xx === x ? 0 : xx + s >= x + w ? 2 : 1, j = yy === y ? 0 : yy + s >= y + h ? 2 : 1;
      c.drawImage(img, i * s, j * s, s, s, xx, yy, s, s);
    }
  }

  // ------------------------------------------------------------ drawing a frame
  personFrame(p) {
    const row = this.atlas.people.rows.indexOf(p.look);
    const di = { down: 0, left: 1, right: 2, up: 3 }[p.dir];
    const walking = p.moving || p.bump > 0 || (this.game.movement === 'free' && p.moving);
    const f = walking ? Math.floor(p.phase * 2) % 4 : 0;
    return { sx: (di * 4 + f) * 16, sy: row * 24, bob: f % 2 ? -1 : 0 };
  }
  draw(dt, game) {
    const c = this.ctx, sp = this.sp, p = game.player, I = this.img;
    this.t = (this.t || 0) + dt;
    const mapW = sp.w * T, mapH = sp.h * T;
    let cx = p.fx * T + 8 - this.vw / 2, cy = p.fy * T + 8 - this.vh / 2 + (game.ui.active ? this.vh * 0.14 : 0);
    const pad = sp.interior ? 0 : 28;
    cx = mapW + 2 * pad <= this.vw ? (mapW - this.vw) / 2 : Math.max(-pad, Math.min(mapW - this.vw + pad, cx));
    cy = mapH + 2 * pad <= this.vh ? (mapH - this.vh) / 2 : Math.max(-pad, Math.min(mapH - this.vh + pad, cy));
    this.cam = [Math.round(cx), Math.round(cy)];
    c.setTransform(1, 0, 0, 1, -this.cam[0], -this.cam[1]);
    c.fillStyle = sp.interior ? VOID : FENCE_GROUND;
    c.fillRect(this.cam[0], this.cam[1], this.vw, this.vh);
    c.drawImage(this.ground, 0, 0);
    if (sp.interior) { c.fillStyle = '#0e0a12'; c.fillRect(-2, -2, mapW + 4, 2); c.fillRect(-2, mapH, mapW + 4, 2); c.fillRect(-2, 0, 2, mapH); c.fillRect(mapW, 0, 2, mapH); }
    // water glints
    if (!sp.interior) {
      c.fillStyle = 'rgba(255,255,255,.75)';
      for (let i = 0; i < 9; i++) {
        const ph = (this.t * 0.5 + i * 0.37) % 1;
        if (ph > 0.5) continue;
        const gx = 14 * T + 6 + ((i * 37) % 80), gy = 12 * T + 6 + ((i * 23) % 48);
        if (sp.ground[Math.floor(gy / T)]?.[Math.floor(gx / T)] === '~') c.fillRect(gx + Math.floor(ph * 6), gy, 3, 1);
      }
    }
    const list = [...this.sorted];
    for (const n of [...game.npcs, p]) {
      const px = Math.round(n.fx * T), py = Math.round((n.fy + 1) * T) - 23;
      list.push({ person: n, x: px, y: py, key: Math.round((n.fy + 1) * T) - 1 });
    }
    list.sort((a, b) => a.key - b.key || a.x - b.x);
    for (const s of list) {
      if (s.person) { this.drawPerson(c, s.person, s.x, s.y); continue; }
      if (s.frames) {
        const fw = s.img.width / s.frames, f = Math.floor(this.t * 8) % s.frames;
        c.drawImage(s.img, f * fw, 0, fw, s.img.height, s.x, s.y, fw, s.img.height);
      } else c.drawImage(s.img, s.x, s.y);
    }
    for (const n of [...game.npcs, p]) {
      const kind = n === p ? null : game.npcBalloon(n);
      const px = Math.round(n.fx * T), py = Math.round((n.fy + 1) * T) - 23;
      const item = game.items.get(n.id);
      if (item) { c.drawImage(I['item-balloon'], px - 3, py - 26); c.drawImage(I[item], px + 2, py - 23); }
      else if (kind) c.drawImage(I[{ '!': 'emote-bang', '?': 'emote-ask', '...': 'emote-dots', heart: 'emote-heart' }[kind]], px + 3, py - 13 + (Math.floor(this.t * 2) % 2));
    }
  }
  drawPerson(c, n, x, y) {
    const I = this.img, { sx, sy, bob } = this.personFrame(n);
    c.fillStyle = 'rgba(60,30,20,.28)';
    c.fillRect(x + 3, y + 22, 10, 2); c.fillRect(x + 4, y + 21, 8, 1); c.fillRect(x + 4, y + 24, 8, 1);
    const carry = n.carrying ? I[n.carrying] : null;
    if (carry && n.dir === 'up') c.drawImage(carry, x + 4, y + 12 + bob);
    c.drawImage(I.people, sx, sy, 16, 24, x, y + bob, 16, 24);
    if (carry && n.dir !== 'up') c.drawImage(carry, x + (n.dir === 'left' ? -1 : n.dir === 'right' ? 7 : 3), y + 14 + bob);
  }

  screenToCell(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    const x = (clientX - r.left) / this.zoom + this.cam[0], y = (clientY - r.top) / this.zoom + this.cam[1];
    const cx = Math.floor(x / T), cy = Math.floor(y / T);
    if (cx < 0 || cy < 0 || cx >= this.sp.w || cy >= this.sp.h) return null;
    // tapping the upper part of a tall thing means the thing
    return { x: cx, y: cy };
  }

  icon(kind) {
    if (this.icons.has(kind)) return this.icons.get(kind);
    const I = this.img;
    const map = { bed: 'bed', bookshelf: 'bookshelf', window: 'window', lamp: 'lamp', wardrobe: 'wardrobe', plant: 'plant', table: 'table', dates: 'dates', waterjar: 'water-bowl', jars: 'jar', door: null, house: 'house-blue', well: 'well', palm: 'palm', pond: 'pond9', flowers: 'flower', camel: 'camel-rest', rock: 'rock', oven: 'oven', sacks: 'sack', bread: 'bread', raisins: 'raisins', mumsign: 'mumsign' };
    const src = map[kind];
    const cv = document.createElement('canvas');
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    if (kind === 'door') {
      cv.width = 20 * 4; cv.height = 28 * 4;
      ctx.drawImage(I['house-blue'], 14, 50, 20, 28, 0, 0, 80, 112);
    } else {
      const i = I[src];
      const fw = src === 'oven' ? 32 : i.width;
      const s = Math.max(2, Math.floor(96 / Math.max(fw, i.height)));
      cv.width = fw * s; cv.height = i.height * s;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(i, 0, 0, fw, i.height, 0, 0, fw * s, i.height * s);
    }
    this.icons.set(kind, cv);
    return cv;
  }
}
