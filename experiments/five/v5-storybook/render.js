// Variation 5 · Storybook. Not pixels: a soft painted picture-book village drawn in code, with
// wobbly ink lines, watercolour washes and paper grain. You walk freely; tap anywhere to go there.
const PAL = {
  sand: '#f1d3a1', sandDark: '#e3b980', path: '#f9e8c8', fence: '#d9b27a', ink: '#4a3428', inkSoft: 'rgba(74,52,40,.55)',
  leaf: '#7aae5c', leafDark: '#4f8248', leafLight: '#a6cf72', trunk: '#b07e52', trunkDark: '#8a5c3a',
  adobe: '#efc592', adobeShade: '#d9a571', roof: '#f8e0b6', plaster: '#f6e6cc', plasterShade: '#e5cba6',
  blue: '#5d9fca', green: '#5fa278', water: '#86d4dc', waterDeep: '#54b2c6', wood: '#ad7149', woodDark: '#7d4d31', woodLight: '#d39a68',
  red: '#d4644f', orange: '#f29a52', cream: '#fff7e6', gold: '#ebbd4e', stone: '#cfbea4', stoneDark: '#ad9c84', clay: '#d8875a',
  bread: '#e8ab5e', breadDark: '#b97a35', date: '#7d3f26', floorA: '#c78d5f', floorB: '#bb8053', wall: '#f3dcbc', wallShade: '#e2c39c',
  raisin: '#5a2c40',
};
const LOOKS = {
  amal: { h: '#3a8f96', H: '#25676d', g: '#d2775a', G: '#a2563d', skin: '#f7cfa6', child: true, head: 'hijab' },
  umm: { h: '#7b4a6c', H: '#56334b', g: '#56495e', G: '#3a3242', skin: '#f7cfa6', head: 'khimar' },
  fatima: { h: '#e1b54c', H: '#b48a2e', g: '#589058', G: '#3f6c3f', skin: '#9c6a48', head: 'shayla' },
  tariq: { h: '#f7f2e6', H: '#d6ccb6', g: '#f1ebdf', G: '#74463a', skin: '#e3b182', head: 'imamah', bisht: true },
  hassan: { h: '#f3ecdf', H: '#cfc2aa', g: '#dccaa6', G: '#b29f78', skin: '#cc9466', head: 'shemagh', p: '#c03c3c' },
  layla: { h: '#e48ba2', H: '#bd677e', g: '#a186c8', G: '#7a62a4', skin: '#e3b182', child: true, head: 'sport' },
  noor: { h: '#c76b4a', H: '#9b4c32', g: '#e4c697', G: '#bfa071', skin: '#cc9466', head: 'hijab', p: '#f7e2a8' },
  jaddah: { h: '#bab4ad', H: '#8f8982', g: '#3a3339', G: '#262126', skin: '#cc9466', head: 'khimar', elder: true },
};
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// A wobbly closed shape through points, as if drawn by hand.
function wobPath(k, pts, seed, amt) {
  const r = rng(seed);
  const p = pts.map(([x, y]) => [x + (r() - 0.5) * amt, y + (r() - 0.5) * amt]);
  k.beginPath();
  const n = p.length;
  k.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2);
  for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; k.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  k.closePath();
}
function blob(k, cx, cy, rx, ry, seed = 1, amt = 0.08) {
  const pts = []; const n = 10;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  wobPath(k, pts, seed, Math.min(rx, ry) * amt * 2);
}
function rect(k, x, y, w, h, seed = 1, amt = 1.5) {
  const pts = [[x, y], [x + w / 2, y], [x + w, y], [x + w, y + h / 2], [x + w, y + h], [x + w / 2, y + h], [x, y + h], [x, y + h / 2]];
  const r = rng(seed); k.beginPath();
  const p = pts.map(([px, py], i) => [px + (i % 2 ? (r() - 0.5) * amt : 0), py + (i % 2 ? (r() - 0.5) * amt : 0)]);
  k.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) k.lineTo(p[i][0], p[i][1]); k.closePath();
}
function paint(k, fill, T, line = 0.035) { k.fillStyle = fill; k.fill(); k.strokeStyle = PAL.ink; k.lineWidth = Math.max(1.2, T * line); k.lineJoin = k.lineCap = 'round'; k.stroke(); }
function shade(k, x, y, w, h, col = 'rgba(120,70,40,.16)') { k.fillStyle = col; k.fillRect(x, y, w, h); }

export class StorybookRenderer {
  constructor(mount, { title = 'Variation 5 · Storybook' } = {}) {
    this.title = title;
    this.canvas = document.createElement('canvas');
    mount.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.touch = matchMedia('(pointer: coarse)').matches;
    this.iconCache = new Map();
    addEventListener('resize', () => { this.resize(); if (this.sp) this.setSpace(this.sp, this.game); });
  }
  async load() { this.resize(); this.grain = this.makeGrain(); }
  resize() {
    const dpr = Math.min(devicePixelRatio, 2);
    this.dpr = dpr;
    this.canvas.width = innerWidth * dpr; this.canvas.height = innerHeight * dpr;
    Object.assign(this.canvas.style, { width: innerWidth + 'px', height: innerHeight + 'px' });
    this.T = Math.round(Math.max(40, Math.min(76, Math.min(innerWidth / 19, innerHeight / 11.5))) * dpr);
  }
  makeGrain() {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const k = c.getContext('2d'), d = k.createImageData(256, 256), r = rng(9);
    for (let i = 0; i < d.data.length; i += 4) { const v = 200 + r() * 55; d.data[i] = v; d.data[i + 1] = v * 0.97; d.data[i + 2] = v * 0.9; d.data[i + 3] = 22; }
    k.putImageData(d, 0, 0);
    return k.createPattern(c, 'repeat');
  }

  // ------------------------------------------------------------ the world, painted once per place
  setSpace(sp, game) {
    this.sp = sp; this.game = game;
    const T = this.T;
    const g = document.createElement('canvas'); g.width = sp.w * T; g.height = sp.h * T;
    const k = g.getContext('2d');
    this.sprites = [];
    this.dyn = [];
    if (sp.interior) this.paintRoom(k, sp, T); else this.paintGround(k, sp, T);
    for (const o of sp.objects) this.place(o, k, T);
    if (!sp.interior) this.fence(sp, T);
    k.fillStyle = this.grain || 'transparent'; k.fillRect(0, 0, g.width, g.height);
    this.ground = g;
  }
  paintGround(k, sp, T) {
    const r = rng(3);
    k.fillStyle = PAL.sand; k.fillRect(0, 0, sp.w * T, sp.h * T);
    for (let i = 0; i < sp.w * sp.h * 0.8; i++) {
      const x = r() * sp.w * T, y = r() * sp.h * T, s = T * (0.3 + r() * 1.2);
      const gr = k.createRadialGradient(x, y, 0, x, y, s);
      gr.addColorStop(0, r() < 0.5 ? 'rgba(214,160,100,.20)' : 'rgba(255,240,215,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      k.fillStyle = gr; k.fillRect(x - s, y - s, s * 2, s * 2);
    }
    for (let y = 0; y < sp.h; y++) for (let x = 0; x < sp.w; x++) if (sp.ground[y][x] === 'B') { k.fillStyle = PAL.fence; k.fillRect(x * T, y * T, T, T); }
    // the path, one soft band
    k.fillStyle = PAL.path;
    for (let y = 0; y < sp.h; y++) for (let x = 0; x < sp.w; x++) if (sp.ground[y][x] === '=') { blob(k, x * T + T / 2, y * T + T / 2, T * 0.72, T * 0.66, x * 31 + y, 0.06); k.fill(); }
    k.strokeStyle = 'rgba(190,140,90,.35)'; k.lineWidth = T * 0.03;
    for (let i = 0; i < 70; i++) { const x = r() * sp.w * T, y = r() * sp.h * T; k.beginPath(); k.moveTo(x, y); k.lineTo(x + T * 0.12, y - T * 0.05); k.stroke(); }
    // tufts of grass
    for (let i = 0; i < sp.w * sp.h * 0.12; i++) {
      const x = r() * sp.w * T, y = r() * sp.h * T, gx = Math.floor(x / T), gy = Math.floor(y / T);
      if (sp.ground[gy]?.[gx] !== '.') continue;
      k.strokeStyle = PAL.leafDark; k.lineWidth = T * 0.03;
      for (let j = -1; j <= 1; j++) { k.beginPath(); k.moveTo(x, y); k.quadraticCurveTo(x + j * T * 0.05, y - T * 0.1, x + j * T * 0.1, y - T * 0.16); k.stroke(); }
    }
  }
  paintRoom(k, sp, T) {
    k.fillStyle = '#2a1c22'; k.fillRect(0, 0, sp.w * T, sp.h * T);
    const r = rng(5);
    for (let y = 2; y < sp.h; y++) {
      if (sp.floor === 'tile') for (let x = 0; x < sp.w; x++) { rect(k, x * T + 1, y * T + 1, T - 2, T - 2, x * 9 + y, 2); paint(k, (x + y) % 2 ? '#dc9864' : '#d08a58', T, 0.015); }
      else for (let x = -(y % 2) * 0.6; x < sp.w; x += 1.6) { k.fillStyle = r() < 0.5 ? PAL.floorA : PAL.floorB; k.fillRect(x * T, y * T, 1.6 * T, T); k.strokeStyle = 'rgba(90,50,30,.5)'; k.lineWidth = T * 0.02; k.strokeRect(x * T, y * T, 1.6 * T, T); }
    }
    const gr = k.createLinearGradient(0, 0, 0, 2 * T); gr.addColorStop(0, PAL.wallShade); gr.addColorStop(1, PAL.wall);
    k.fillStyle = gr; k.fillRect(0, 0, sp.w * T, 2 * T);
    k.fillStyle = PAL.wood; k.fillRect(0, 2 * T - T * 0.16, sp.w * T, T * 0.16);
    k.fillStyle = 'rgba(60,30,20,.2)'; k.fillRect(0, 2 * T, sp.w * T, T * 0.18);
    k.strokeStyle = PAL.ink; k.lineWidth = T * 0.05; k.strokeRect(0, 0, sp.w * T, sp.h * T);
  }
  fence(sp, T) {
    const r = rng(17);
    for (let y = -1; y <= sp.h; y++) for (let x = -1; x <= sp.w; x++) {
      const inside = x >= 0 && y >= 0 && x < sp.w && y < sp.h;
      if (inside && sp.ground[y][x] !== 'B') continue;
      if (inside && x >= 10 && x <= 13 && y <= 1) continue;
      if ((x + y) % 2 && r() < 0.5) continue;
      const v = r(), base = (y + 1) * T - T * 0.1;
      if (v < 0.5) this.sprite((k) => this.palm(k, T, (x + 0.5) * T + (r() - 0.5) * T * 0.4, base, T * (2.4 + r()), x * 13 + y), base, -T * 1.5, -T * 3.6, T * 3, T * 3.8, x, y);
      else this.sprite((k) => this.bush(k, T, (x + 0.5) * T, base, x * 7 + y), base, -T * 1, -T * 1.4, T * 2, T * 1.6, x, y);
    }
  }
  // Each standing thing gets its own small canvas, drawn in front of or behind people by its base.
  sprite(draw, base, ox, oy, w, h, x = 0, y = 0) {
    const c = document.createElement('canvas'); c.width = Math.ceil(w + this.T * 2); c.height = Math.ceil(h + this.T);
    const k = c.getContext('2d');
    const left = Math.floor(x * this.T + ox - this.T), top = Math.floor(base + oy - this.T * 0.2);
    k.translate(-left, -top);
    draw(k);
    this.sprites.push({ c, x: left, y: top, key: base });
  }
  place(o, g, T) {
    const w = (o.w || 1) * T, h = (o.h || 1) * T, X = o.x * T, Y = o.y * T, base = Y + h, cx = X + w / 2;
    const S = (fn, up = 3) => this.sprite(fn, base, -T * 0.6, -up * T - h, w + T * 1.2, up * T + h + T * 0.3, o.x, 0);
    switch (o.kind) {
      case 'pond': {
        blob(g, cx, Y + h / 2, w / 2 + T * 0.15, h / 2 + T * 0.1, 4, 0.04); paint(g, PAL.stone, T);
        blob(g, cx, Y + h / 2, w / 2 - T * 0.05, h / 2 - T * 0.1, 5, 0.04); paint(g, PAL.waterDeep, T, 0.02);
        const gr = g.createRadialGradient(cx, Y + h * 0.4, 0, cx, Y + h / 2, w / 2);
        gr.addColorStop(0, PAL.water); gr.addColorStop(1, 'rgba(84,178,198,0)'); g.fillStyle = gr; g.fill();
        for (let i = 0; i < 4; i++) { blob(g, X + T * (0.9 + i * 1.3), Y + T * (0.8 + (i % 2) * 1.8), T * 0.2, T * 0.13, i); paint(g, PAL.leaf, T, 0.02); }
        this.dyn.push((k, t) => { k.strokeStyle = 'rgba(255,255,255,.7)'; k.lineWidth = T * 0.03; for (let i = 0; i < 6; i++) { const ph = (t * 0.4 + i * 0.17) % 1, rx = X + T * (0.8 + (i * 1.7) % 4.4), ry = Y + T * (0.7 + (i * 1.3) % 2.6); k.globalAlpha = 1 - ph; k.beginPath(); k.ellipse(rx, ry, T * 0.2 * (0.4 + ph), T * 0.08 * (0.4 + ph), 0, 0, Math.PI * 2); k.stroke(); } k.globalAlpha = 1; });
        return;
      }
      case 'rug': { rect(g, X + T * 0.05, Y + T * 0.1, w - T * 0.1, h - T * 0.2, 3, 2); paint(g, { red: PAL.red, green: PAL.green, blue: PAL.blue }[o.colour], T, 0.025); rect(g, X + T * 0.2, Y + T * 0.25, w - T * 0.4, h - T * 0.5, 4, 2); g.strokeStyle = PAL.cream; g.lineWidth = T * 0.05; g.stroke(); blob(g, cx, Y + h / 2, T * 0.25, T * 0.16, 2); g.fillStyle = PAL.gold; g.fill(); return; }
      case 'doormat': rect(g, X - T * 0.3, Y + T * 0.45, T * 1.6, T * 0.42, 5); paint(g, PAL.red, T, 0.025); return;
      case 'flowers': for (let i = 0; i < 5; i++) { const fx = X + T * (0.2 + (i * 0.37) % 0.7), fy = Y + T * (0.3 + (i * 0.53) % 0.6); g.strokeStyle = PAL.leafDark; g.lineWidth = T * 0.03; g.beginPath(); g.moveTo(fx, fy + T * 0.15); g.lineTo(fx, fy); g.stroke(); blob(g, fx, fy, T * 0.08, T * 0.08, i); paint(g, [PAL.cream, PAL.gold, PAL.orange][i % 3], T, 0.02); } return;
      case 'stairs-down': case 'stairs-up': for (let i = 0; i < 4; i++) { rect(g, X + T * 0.08, Y + i * T * 0.24, T * 0.84, T * 0.22, i); paint(g, o.kind === 'stairs-down' ? ['#5a3a2a', '#6c4632', '#7e5440', '#90624c'][i] : ['#c48a5c', '#b37a50', '#a26b44', '#915e3a'][i], T, 0.02); } return;
      case 'window': {
        const wx = X + T * 0.1, wy = T * 0.35;
        rect(g, wx, wy, T * 0.8, T * 1.0, 6); paint(g, PAL.wood, T);
        rect(g, wx + T * 0.1, wy + T * 0.1, T * 0.6, T * 0.8, 7); paint(g, '#cdeefa', T, 0.02);
        g.strokeStyle = PAL.woodDark; g.lineWidth = T * 0.04; g.beginPath(); g.moveTo(wx + T * 0.4, wy + T * 0.1); g.lineTo(wx + T * 0.4, wy + T * 0.9); g.stroke();
        return;
      }
      case 'mumsign': {
        const sx = X + T * 0.16, sy = T * 0.6;
        rect(g, sx, sy, T * 0.68, T * 0.46, 8); paint(g, PAL.woodDark, T);
        rect(g, sx + T * 0.07, sy + T * 0.07, T * 0.54, T * 0.32, 9); paint(g, PAL.cream, T, 0.02);
        g.strokeStyle = PAL.ink; g.lineWidth = T * 0.035; g.beginPath(); g.moveTo(sx + T * 0.14, sy + T * 0.25); g.lineTo(sx + T * 0.54, sy + T * 0.25); g.stroke();
        return;
      }
      case 'exit': return;
      case 'house-home': case 'house-bakery': case 'house-neighbour': this.sprite((k) => this.house(k, o, T), base, -T * 0.5, -h - T * 1.6, w + T, h + T * 1.9, o.x, 0); return;
      case 'palm': S((k) => this.palm(k, T, cx, base - T * 0.15, T * 2.9, o.x * 5 + o.y), 3.4); return;
      case 'rock': S((k) => { blob(k, cx, base - T * 0.3, T * 0.42, T * 0.3, o.x); paint(k, PAL.stone, T); blob(k, cx - T * 0.1, base - T * 0.38, T * 0.16, T * 0.08, 2); k.fillStyle = 'rgba(255,255,255,.35)'; k.fill(); }, 1); return;
      default: S((k) => this.thing(k, o, T, X, Y, w, h, base, cx), 3);
    }
  }
  palm(k, T, x, base, H, seed) {
    const r = rng(seed), lean = (r() - 0.5) * T * 0.8;
    blob(k, x, base, T * 0.45, T * 0.14, seed); k.fillStyle = 'rgba(90,60,30,.22)'; k.fill();
    const tx = x + lean, ty = base - H;
    k.beginPath(); k.moveTo(x - T * 0.13, base); k.quadraticCurveTo(x + lean * 0.2 - T * 0.1, base - H * 0.5, tx - T * 0.07, ty);
    k.lineTo(tx + T * 0.07, ty); k.quadraticCurveTo(x + lean * 0.2 + T * 0.1, base - H * 0.5, x + T * 0.13, base); k.closePath();
    paint(k, PAL.trunk, T);
    k.strokeStyle = PAL.trunkDark; k.lineWidth = T * 0.025;
    for (let i = 1; i < 9; i++) { const t = i / 9, px = x + lean * t * t, py = base - H * t; k.beginPath(); k.moveTo(px - T * 0.1, py); k.lineTo(px + T * 0.1, py + T * 0.03); k.stroke(); }
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r() * 0.4, len = T * (1.0 + r() * 0.4);
      const ex = tx + Math.cos(a) * len, ey = ty + Math.sin(a) * len * 0.45 + T * 0.35;
      const mx = tx + Math.cos(a) * len * 0.5, my = ty + Math.sin(a) * len * 0.25 - T * 0.25;
      const nx = -Math.sin(a) * T * 0.2, ny = Math.cos(a) * T * 0.12;
      k.beginPath(); k.moveTo(tx, ty); k.quadraticCurveTo(mx + nx, my + ny, ex, ey); k.quadraticCurveTo(mx - nx, my - ny, tx, ty);
      paint(k, i % 2 ? PAL.leaf : PAL.leafDark, T, 0.025);
      k.strokeStyle = 'rgba(40,70,30,.5)'; k.lineWidth = T * 0.015; k.beginPath(); k.moveTo(tx, ty); k.quadraticCurveTo(mx, my, ex, ey); k.stroke();
    }
    for (let i = 0; i < 4; i++) { blob(k, tx + (i - 1.5) * T * 0.1, ty + T * 0.12, T * 0.06, T * 0.06, i); paint(k, PAL.orange, T, 0.02); }
  }
  bush(k, T, x, base, seed) {
    const r = rng(seed);
    blob(k, x, base, T * 0.55, T * 0.15, seed); k.fillStyle = 'rgba(90,60,30,.2)'; k.fill();
    for (let i = 0; i < 4; i++) { blob(k, x + (r() - 0.5) * T * 0.7, base - T * (0.3 + r() * 0.3), T * (0.32 + r() * 0.15), T * (0.26 + r() * 0.1), seed + i); paint(k, i % 2 ? PAL.leaf : PAL.leafDark, T, 0.03); }
    blob(k, x - T * 0.1, base - T * 0.62, T * 0.15, T * 0.08, seed); k.fillStyle = 'rgba(255,255,220,.35)'; k.fill();
  }
  house(k, o, T) {
    const w = o.w * T, d = o.h * T, X = o.x * T, Y = o.y * T, base = Y + d;
    const tall = o.kind === 'house-neighbour', bakery = o.kind === 'house-bakery';
    const wallH = T * (tall ? 2.6 : bakery ? 1.9 : 1.6);
    const col = tall ? PAL.plaster : PAL.adobe, colShade = tall ? PAL.plasterShade : PAL.adobeShade, trim = tall ? PAL.green : PAL.blue;
    blob(k, X + w / 2 + T * 0.4, base + T * 0.05, w / 2 + T * 0.2, T * 0.25, o.x); k.fillStyle = 'rgba(90,60,30,.2)'; k.fill();
    const roofTop = Y - T * 0.4, roofBottom = base - wallH;
    rect(k, X + T * 0.06, roofTop, w - T * 0.12, roofBottom - roofTop, o.x + 1, 3); paint(k, PAL.roof, T);
    shade(k, X + T * 0.1, roofTop + T * 0.1, w - T * 0.2, T * 0.12, 'rgba(160,110,60,.15)');
    rect(k, X + T * 0.3, roofTop + T * 0.3, w - T * 0.6, roofBottom - roofTop - T * 0.6, o.x + 5, 3); k.strokeStyle = PAL.inkSoft; k.lineWidth = T * 0.02; k.stroke();
    { const rr = rng(o.x * 7); for (let i = 0; i < 10; i++) { const bx = X + T * 0.4 + rr() * (w - T * 0.8), by = roofTop + T * 0.4 + rr() * (roofBottom - roofTop - T * 0.8); const gr = k.createRadialGradient(bx, by, 0, bx, by, T * 0.7); gr.addColorStop(0, 'rgba(210,160,100,.18)'); gr.addColorStop(1, 'rgba(210,160,100,0)'); k.fillStyle = gr; k.fillRect(bx - T, by - T, T * 2, T * 2); } }
    for (let x = X + T * 0.1; x < X + w - T * 0.2; x += T * 0.5) { rect(k, x, roofBottom - T * 0.22, T * 0.3, T * 0.28, x, 1.5); paint(k, col, T, 0.025); }
    if (bakery) {
      const ux = X + w * 0.5, uw = w * 0.42, uy = roofTop - T * 0.6;
      rect(k, ux, uy, uw, T * 0.8, 7); paint(k, PAL.roof, T);
      rect(k, ux, uy + T * 0.8, uw, T * 0.9, 8); paint(k, col, T);
      for (let i = 0; i < 4; i++) { rect(k, ux + T * 0.2 + i * uw / 4.3, uy + T * 1.05, T * 0.22, T * 0.4, i); paint(k, PAL.woodDark, T, 0.02); }
      rect(k, X + T * 0.4, roofTop - T * 0.3, T * 0.42, T * 0.8, 9); paint(k, colShade, T);
    }
    if (!bakery && !tall) { blob(k, X + w * 0.75, roofTop + T * 0.8, T * 0.32, T * 0.32, 4); paint(k, PAL.cream, T); }
    if (tall) {
      k.strokeStyle = PAL.ink; k.lineWidth = T * 0.025; k.beginPath(); k.moveTo(X + T * 0.4, roofTop + T * 0.7); k.quadraticCurveTo(X + w / 2, roofTop + T * 0.9, X + w - T * 0.4, roofTop + T * 0.7); k.stroke();
      for (let i = 0; i < 4; i++) { const lx = X + T * (0.75 + i * 0.95), ly = roofTop + T * (0.78 + (i === 1 || i === 2 ? 0.06 : 0)); k.beginPath(); k.moveTo(lx, ly); k.lineTo(lx + T * 0.55, ly); k.lineTo(lx + T * 0.5, ly + T * 0.55); k.lineTo(lx + T * 0.05, ly + T * 0.55); k.closePath(); paint(k, [PAL.red, PAL.cream, PAL.blue, PAL.gold][i], T, 0.02); }
      for (let i = 0; i < 2; i++) { blob(k, X + T * (1 + i * 2.6), roofBottom - T * 0.9, T * 0.24, T * 0.2, i + 30); paint(k, PAL.clay, T, 0.025); blob(k, X + T * (1 + i * 2.6), roofBottom - T * 1.15, T * 0.26, T * 0.2, i + 31); paint(k, PAL.leaf, T, 0.025); }
    }
    rect(k, X, roofBottom, w, wallH, o.x + 2, 2); paint(k, col, T);
    shade(k, X + w - T * 0.4, roofBottom + T * 0.05, T * 0.35, wallH - T * 0.1, 'rgba(150,90,50,.18)');
    k.fillStyle = trim; k.fillRect(X + T * 0.03, roofBottom + T * 0.12, w - T * 0.06, T * 0.1);
    if (tall) k.fillRect(X + T * 0.03, roofBottom + wallH * 0.48, w - T * 0.06, T * 0.08);
    for (const dd of o.doors || []) {
      const dx = (dd.x - o.x) * T + X + T * 0.5, big = bakery && !dd.locked;
      const dw = T * (big ? 1.2 : 0.7), dh = T * (big ? 1.45 : 1.1);
      k.beginPath(); k.moveTo(dx - dw / 2, base); k.lineTo(dx - dw / 2, base - dh + dw / 2); k.arc(dx, base - dh + dw / 2, dw / 2, Math.PI, 0); k.lineTo(dx + dw / 2, base); k.closePath();
      paint(k, dd.locked ? PAL.woodDark : tall ? PAL.green : PAL.wood, T);
      blob(k, dx + dw * 0.3, base - dh * 0.4, T * 0.04, T * 0.04, 1); k.fillStyle = PAL.gold; k.fill();
      if (big) {
        for (let i = 0; i < 6; i++) { k.beginPath(); const sx = dx - T * 0.8 + i * T * 0.27; k.moveTo(sx, base - dh - T * 0.15); k.lineTo(sx + T * 0.27, base - dh - T * 0.15); k.lineTo(sx + T * 0.3, base - dh + T * 0.25); k.lineTo(sx + T * 0.03, base - dh + T * 0.25); k.closePath(); paint(k, i % 2 ? PAL.cream : PAL.orange, T, 0.02); }
        rect(k, dx - T * 0.55, roofBottom + T * 0.25, T * 1.1, T * 0.35, 11); paint(k, PAL.woodLight, T, 0.025);
        for (const s of [-1, 1]) { blob(k, dx + s * T * 0.2, roofBottom + T * 0.42, T * 0.15, T * 0.09, s + 3); paint(k, PAL.bread, T, 0.02); }
      }
    }
    const winY = base - wallH * (tall ? 0.78 : 0.62);
    const wins = tall ? [1.5, 2.6, 3.7] : bakery ? [0.7, 3.2] : [2.2];
    for (const wx of wins) { rect(k, X + wx * T, winY, T * 0.5, T * 0.5, wx * 9, 1.5); paint(k, '#3a2a30', T); k.fillStyle = trim; k.fillRect(X + wx * T - T * 0.05, winY + T * 0.5, T * 0.6, T * 0.07); }
    if (tall) for (const wx of [1.5, 2.6, 3.7]) { rect(k, X + wx * T, base - T * 1.1, T * 0.5, T * 0.5, wx * 5, 1.5); paint(k, '#3a2a30', T); }
  }
  thing(k, o, T, X, Y, w, h, base, cx) {
    const sh = (rx = w / 2, dy = 0) => { blob(k, cx + T * 0.15, base - T * 0.06 + dy, rx, T * 0.16, o.x); k.fillStyle = 'rgba(90,60,30,.2)'; k.fill(); };
    switch (o.kind) {
      case 'stall': {
        sh();
        for (const px of [X + T * 0.15, X + w - T * 0.15]) { k.strokeStyle = PAL.ink; k.lineWidth = T * 0.09; k.beginPath(); k.moveTo(px, base - T * 0.1); k.lineTo(px, base - T * 1.9); k.stroke(); k.strokeStyle = PAL.woodDark; k.lineWidth = T * 0.05; k.stroke(); }
        rect(k, X + T * 0.1, base - T * 0.8, w - T * 0.2, T * 0.75, 3); paint(k, PAL.wood, T);
        rect(k, X + T * 0.2, base - T * 0.55, w - T * 0.4, T * 0.45, 4); paint(k, PAL.red, T, 0.02);
        for (let i = 0; i < 5; i++) { blob(k, X + T * (0.5 + i * 0.5), base - T * 0.92, T * 0.14, T * 0.14, i); paint(k, [PAL.clay, PAL.blue, PAL.gold, PAL.clay, PAL.green][i], T, 0.02); }
        for (let i = 0; i < 9; i++) { const sx = X + i * w / 9; k.beginPath(); k.moveTo(sx, base - T * 2.2); k.lineTo(sx + w / 9, base - T * 2.2); k.lineTo(sx + w / 9 + T * 0.04, base - T * 1.65); k.lineTo(sx + T * 0.04, base - T * 1.65); k.closePath(); paint(k, i % 2 ? PAL.cream : PAL.orange, T, 0.025); }
        return;
      }
      case 'jars-out': case 'waterjar': {
        sh(T * 0.4);
        const pots = o.kind === 'waterjar' ? [[cx, 0.85, 0.32]] : [[cx - T * 0.15, 0.6, 0.25], [cx + T * 0.2, 0.45, 0.2]];
        for (const [px, ph, pr] of pots) { k.beginPath(); k.moveTo(px - pr * T * 0.4, base - ph * T); k.quadraticCurveTo(px - pr * T * 1.4, base - ph * T * 0.5, px - pr * T * 0.6, base - T * 0.04); k.lineTo(px + pr * T * 0.6, base - T * 0.04); k.quadraticCurveTo(px + pr * T * 1.4, base - ph * T * 0.5, px + pr * T * 0.4, base - ph * T); k.closePath(); paint(k, PAL.clay, T); }
        return;
      }
      case 'well': {
        sh();
        for (const px of [X + T * 0.25, X + w - T * 0.25]) { rect(k, px - T * 0.06, base - T * 1.9, T * 0.12, T * 1.6, px); paint(k, PAL.wood, T, 0.025); }
        blob(k, cx, base - T * 0.45, w * 0.42, T * 0.42, 2, 0.03); paint(k, PAL.stone, T);
        blob(k, cx, base - T * 0.55, w * 0.3, T * 0.24, 3, 0.03); paint(k, PAL.waterDeep, T, 0.02);
        k.beginPath(); k.moveTo(X - T * 0.05, base - T * 1.7); k.lineTo(cx, base - T * 2.4); k.lineTo(X + w + T * 0.05, base - T * 1.7); k.closePath(); paint(k, PAL.woodDark, T);
        return;
      }
      case 'oven-out': case 'oven': {
        const big = o.kind === 'oven', r = T * (big ? 0.95 : 0.6), oy = base - T * (big ? 0.35 : 0.2);
        sh(r);
        rect(k, cx - r * 1.05, oy - T * 0.15, r * 2.1, T * 0.35, 1); paint(k, PAL.stoneDark, T);
        k.beginPath(); k.ellipse(cx, oy - T * 0.15, r, r * 1.05, 0, Math.PI, 0); k.closePath(); paint(k, PAL.clay, T);
        rect(k, cx + r * 0.25, oy - r * 1.6, T * 0.2, r * 0.8, 2); paint(k, '#b46a40', T, 0.025);
        k.beginPath(); k.ellipse(cx, oy - T * 0.15, r * 0.4, r * 0.42, 0, Math.PI, 0); k.closePath(); paint(k, '#3a2018', T, 0.025);
        this.dyn.push((kk, t) => { const f = 0.8 + Math.sin(t * 9) * 0.12; kk.fillStyle = 'rgba(255,170,60,.9)'; kk.beginPath(); kk.ellipse(cx, oy - T * 0.17, r * 0.28, r * 0.28 * f, 0, Math.PI, 0); kk.fill(); const gr = kk.createRadialGradient(cx, oy - r * 0.2, 0, cx, oy - r * 0.2, r * 1.6); gr.addColorStop(0, 'rgba(255,170,80,.25)'); gr.addColorStop(1, 'rgba(255,170,80,0)'); kk.fillStyle = gr; kk.fillRect(cx - r * 1.6, oy - r * 1.8, r * 3.2, r * 3.2); for (let i = 0; i < 3; i++) { const ph = (t * 0.35 + i / 3) % 1; kk.globalAlpha = 0.5 * (1 - ph); blob(kk, cx + r * 0.35 + Math.sin(t + i) * T * 0.1, oy - r * 1.7 - ph * T * 1.2, T * (0.12 + ph * 0.2), T * (0.1 + ph * 0.15), i); kk.fillStyle = '#f4ece0'; kk.fill(); } kk.globalAlpha = 1; });
        return;
      }
      case 'signpost': rect(k, cx - T * 0.05, base - T * 1.1, T * 0.1, T * 1.05, 1); paint(k, PAL.woodDark, T, 0.025); rect(k, cx - T * 0.1, base - T * 1.05, T * 0.6, T * 0.2, 2); paint(k, PAL.woodLight, T, 0.025); rect(k, cx - T * 0.45, base - T * 0.78, T * 0.5, T * 0.18, 3); paint(k, PAL.wood, T, 0.025); return;
      case 'camel': {
        sh(w * 0.5);
        k.beginPath(); k.ellipse(cx + T * 0.15, base - T * 0.35, T * 0.62, T * 0.32, 0, 0, Math.PI * 2); paint(k, '#dcaa72', T);
        k.beginPath(); k.ellipse(cx + T * 0.2, base - T * 0.66, T * 0.3, T * 0.22, 0, Math.PI, 0); paint(k, '#dcaa72', T);
        rect(k, cx - T * 0.05, base - T * 0.62, T * 0.55, T * 0.12, 4); paint(k, PAL.red, T, 0.02);
        k.beginPath(); k.moveTo(cx - T * 0.35, base - T * 0.45); k.quadraticCurveTo(cx - T * 0.75, base - T * 0.6, cx - T * 0.7, base - T * 1.0); k.lineTo(cx - T * 0.55, base - T * 0.95); k.quadraticCurveTo(cx - T * 0.55, base - T * 0.62, cx - T * 0.2, base - T * 0.5); k.closePath(); paint(k, '#dcaa72', T);
        k.beginPath(); k.ellipse(cx - T * 0.78, base - T * 1.0, T * 0.22, T * 0.12, -0.2, 0, Math.PI * 2); paint(k, '#dcaa72', T);
        this.dyn.push((kk, t) => { const ph = (t * 0.3) % 1; kk.globalAlpha = 1 - ph; kk.fillStyle = PAL.ink; kk.font = `${Math.round(T * 0.28)}px Georgia, serif`; kk.fillText('z', cx - T * 0.6 + ph * T * 0.3, base - T * 1.25 - ph * T * 0.4); kk.globalAlpha = 1; });
        return;
      }
      case 'bed': sh(); rect(k, X + T * 0.08, Y - T * 0.35, w - T * 0.16, T * 0.5, 1); paint(k, PAL.woodDark, T); rect(k, X + T * 0.05, Y + T * 0.05, w - T * 0.1, h - T * 0.15, 2); paint(k, PAL.wood, T); rect(k, X + T * 0.12, Y + T * 0.1, w - T * 0.24, h - T * 0.3, 3); paint(k, PAL.cream, T, 0.02); rect(k, X + T * 0.1, Y + h * 0.4, w - T * 0.2, h * 0.5, 4); paint(k, '#3e9aa2', T, 0.025); blob(k, cx, Y + T * 0.32, T * 0.3, T * 0.15, 5); paint(k, '#fffaf0', T, 0.02); return;
      case 'bookshelf': rect(k, X + T * 0.05, base - T * 1.85, w - T * 0.1, T * 1.8, 1); paint(k, PAL.wood, T); for (let i = 0; i < 4; i++) { rect(k, X + T * 0.12, base - T * (1.75 - i * 0.43), w - T * 0.24, T * 0.36, i); paint(k, PAL.woodDark, T, 0.015); for (let j = 0; j < 5; j++) { k.fillStyle = [PAL.red, PAL.blue, PAL.gold, PAL.green, PAL.cream][(i + j) % 5]; k.fillRect(X + T * (0.16 + j * 0.14), base - T * (1.7 - i * 0.43), T * 0.11, T * 0.3); } } return;
      case 'wardrobe': rect(k, X + T * 0.05, base - T * 1.3, w - T * 0.1, T * 1.25, 1); paint(k, PAL.wood, T); k.strokeStyle = PAL.woodDark; k.lineWidth = T * 0.03; k.beginPath(); k.moveTo(cx, base - T * 1.2); k.lineTo(cx, base - T * 0.15); k.stroke(); for (const s of [-1, 1]) { blob(k, cx + s * T * 0.08, base - T * 0.7, T * 0.04, T * 0.04, s); k.fillStyle = PAL.gold; k.fill(); } return;
      case 'lamp': {
        rect(k, X + T * 0.12, base - T * 0.6, w - T * 0.24, T * 0.55, 1); paint(k, PAL.wood, T);
        this.dyn.push((kk, t) => { const f = 1 + Math.sin(t * 8) * 0.06; const gr = kk.createRadialGradient(cx, base - T * 0.8, 0, cx, base - T * 0.8, T * 1.8 * f); gr.addColorStop(0, 'rgba(255,210,120,.45)'); gr.addColorStop(1, 'rgba(255,210,120,0)'); kk.fillStyle = gr; kk.fillRect(cx - T * 2, base - T * 2.6, T * 4, T * 4); kk.beginPath(); kk.ellipse(cx, base - T * 0.78, T * 0.07, T * 0.14 * f, 0, 0, Math.PI * 2); kk.fillStyle = '#ffd36a'; kk.fill(); });
        k.beginPath(); k.ellipse(cx, base - T * 0.62, T * 0.16, T * 0.06, 0, 0, Math.PI * 2); paint(k, PAL.gold, T, 0.02);
        return;
      }
      case 'plant': sh(T * 0.3); k.beginPath(); k.moveTo(cx - T * 0.22, base - T * 0.45); k.lineTo(cx + T * 0.22, base - T * 0.45); k.lineTo(cx + T * 0.16, base - T * 0.05); k.lineTo(cx - T * 0.16, base - T * 0.05); k.closePath(); paint(k, PAL.clay, T); for (let i = 0; i < 5; i++) { blob(k, cx + Math.cos(i * 1.3) * T * 0.18, base - T * (0.75 + (i % 3) * 0.18), T * 0.2, T * 0.17, i); paint(k, i % 2 ? PAL.leaf : PAL.leafDark, T, 0.025); } return;
      case 'table': sh(); for (const lx of [X + T * 0.2, X + w - T * 0.2]) { rect(k, lx - T * 0.05, base - T * 0.55, T * 0.1, T * 0.5, lx); paint(k, PAL.woodDark, T, 0.025); } rect(k, X + T * 0.08, Y - T * 0.05, w - T * 0.16, T * 0.62, 2); paint(k, PAL.woodLight, T); rect(k, X + T * 0.08, Y + T * 0.55, w - T * 0.16, T * 0.12, 3); paint(k, PAL.wood, T, 0.025); return;
      case 'dates': blob(k, X + T * 0.5, Y + T * 0.2, T * 0.3, T * 0.17, 1); paint(k, PAL.blue, T, 0.025); for (let i = 0; i < 6; i++) { blob(k, X + T * (0.32 + (i % 3) * 0.17), Y + T * (0.12 + Math.floor(i / 3) * 0.1), T * 0.08, T * 0.05, i); paint(k, PAL.date, T, 0.015); } return;
      case 'raisins': blob(k, cx, Y + T * 0.2, T * 0.26, T * 0.13, 1); paint(k, PAL.wood, T, 0.025); for (let i = 0; i < 7; i++) { blob(k, cx + T * (-0.16 + (i % 4) * 0.1), Y + T * (0.13 + Math.floor(i / 4) * 0.07), T * 0.06, T * 0.045, i); paint(k, PAL.raisin, T, 0.012); } return;
      case 'jars': rect(k, X + T * 0.08, base - T * 0.9, w - T * 0.16, T * 0.85, 1); paint(k, PAL.wood, T); for (let i = 0; i < 3; i++) { blob(k, X + T * (0.45 + i * 0.55), base - T * 1.1, T * 0.2, T * 0.24, i); paint(k, [PAL.clay, PAL.blue, PAL.cream][i], T, 0.025); } return;
      case 'sacks': for (let i = 0; i < (o.w || 1) * 2; i++) { blob(k, X + T * (0.3 + i * 0.45), base - T * (0.35 + (i % 2) * 0.1), T * 0.3, T * 0.32, i); paint(k, i % 2 ? '#efe2c4' : '#e3d2ad', T); } return;
      case 'counter': rect(k, X, base - T * 0.95, w, T * 0.3, 1); paint(k, PAL.woodLight, T); rect(k, X, base - T * 0.65, w, T * 0.6, 2); paint(k, PAL.wood, T); for (let x = X + T * 0.5; x < X + w; x += T) { k.strokeStyle = PAL.woodDark; k.lineWidth = T * 0.02; k.beginPath(); k.moveTo(x, base - T * 0.6); k.lineTo(x, base - T * 0.1); k.stroke(); } return;
      case 'bread': for (let i = 0; i < 3; i++) { blob(k, X + T * (0.2 + i * 0.3), base - T * 0.98, T * 0.18, T * 0.11, i); paint(k, PAL.bread, T, 0.025); } return;
      case 'breadrack': rect(k, X + T * 0.05, base - T * 1.8, w - T * 0.1, T * 1.75, 1); paint(k, PAL.woodDark, T); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { blob(k, X + T * (0.3 + j * 0.4), base - T * (1.55 - i * 0.4), T * 0.16, T * 0.1, i * 2 + j); paint(k, PAL.bread, T, 0.02); } return;
      default: return;
    }
  }

  // ------------------------------------------------------------ people
  person(k, n, x, base, t) {
    const T = this.T, L = LOOKS[n.look];
    const s = (L.child ? 0.84 : 1) * T * 1.32;
    const walking = n.moving || n.bump > 0;
    const ph = n.phase * Math.PI, bob = walking ? Math.abs(Math.sin(ph)) * s * 0.05 : Math.sin(t * 2 + x) * s * 0.008;
    const sway = walking ? Math.sin(ph) * 0.05 : 0;
    blob(k, x, base, s * 0.32, s * 0.1, 1); k.fillStyle = 'rgba(70,40,25,.28)'; k.fill();
    k.save(); k.translate(x, base - bob); k.rotate(sway);
    const dir = n.dir, side = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    // feet
    if (walking) for (const f of [-1, 1]) { blob(k, f * s * 0.1 + side * s * 0.05, -s * 0.02 + Math.sin(ph) * f * s * 0.04, s * 0.07, s * 0.045, f + 3); k.fillStyle = PAL.ink; k.fill(); }
    // robe
    const sh = s * (L.elder ? 0.56 : 0.62);
    k.beginPath(); k.moveTo(-s * 0.2, -sh); k.quadraticCurveTo(-s * 0.36, -sh * 0.4, -s * 0.33, -s * 0.03); k.quadraticCurveTo(0, s * 0.03, s * 0.33, -s * 0.03); k.quadraticCurveTo(s * 0.36, -sh * 0.4, s * 0.2, -sh); k.closePath();
    paint(k, L.g, T, 0.032);
    k.fillStyle = L.G; k.globalAlpha = 0.45; k.beginPath(); k.moveTo(s * 0.06, -sh); k.quadraticCurveTo(s * 0.3, -sh * 0.4, s * 0.3, -s * 0.04); k.lineTo(s * 0.16, -s * 0.03); k.closePath(); k.fill(); k.globalAlpha = 1;
    if (L.bisht) { k.beginPath(); k.moveTo(-s * 0.22, -sh); k.quadraticCurveTo(-s * 0.4, -sh * 0.4, -s * 0.36, -s * 0.04); k.lineTo(-s * 0.12, -s * 0.03); k.lineTo(-s * 0.08, -sh); k.closePath(); paint(k, L.G, T, 0.025); k.beginPath(); k.moveTo(s * 0.22, -sh); k.quadraticCurveTo(s * 0.4, -sh * 0.4, s * 0.36, -s * 0.04); k.lineTo(s * 0.12, -s * 0.03); k.lineTo(s * 0.08, -sh); k.closePath(); paint(k, L.G, T, 0.025); }
    // arms
    const swing = walking ? Math.sin(ph) * s * 0.07 : 0;
    const carrying = !!n.carrying;
    for (const a of [-1, 1]) {
      if (dir === 'up' && carrying) continue;
      const ax = a * s * 0.24 + side * s * 0.03, ay = -sh + s * 0.08;
      const hx = carrying ? a * s * 0.12 : ax + a * s * 0.03, hy = carrying ? -sh * 0.55 : ay + s * 0.26 + swing * a;
      k.strokeStyle = PAL.ink; k.lineWidth = s * 0.15; k.lineCap = 'round'; k.beginPath(); k.moveTo(ax, ay); k.lineTo(hx, hy); k.stroke();
      k.strokeStyle = L.g; k.lineWidth = s * 0.1; k.stroke();
      blob(k, hx, hy, s * 0.05, s * 0.05, a); paint(k, L.skin, T, 0.02);
    }
    if (carrying && dir !== 'up') { blob(k, side * s * 0.12, -sh * 0.58, s * 0.2, s * 0.12, 2); paint(k, PAL.bread, T, 0.028); }
    // head and covering; the face is only an oval, never features
    const hy = -sh - s * 0.24, hr = s * 0.25;
    if (L.head === 'khimar' || L.head === 'hijab' || L.head === 'shayla') { k.beginPath(); k.moveTo(-hr * 1.15, hy + hr * 0.5); k.quadraticCurveTo(-s * 0.4, -sh + s * 0.2, -s * 0.3, -sh + s * (L.head === 'khimar' ? 0.35 : 0.15)); k.lineTo(s * 0.3, -sh + s * (L.head === 'khimar' ? 0.35 : 0.15)); k.quadraticCurveTo(s * 0.4, -sh + s * 0.2, hr * 1.15, hy + hr * 0.5); k.closePath(); paint(k, L.H, T, 0.028); }
    if (L.head === 'shemagh') { k.beginPath(); k.moveTo(-hr * 1.1, hy); k.lineTo(-s * 0.3, -sh + s * 0.25); k.lineTo(s * 0.3, -sh + s * 0.25); k.lineTo(hr * 1.1, hy); k.closePath(); paint(k, L.h, T, 0.028); }
    blob(k, 0, hy, hr * 1.12, hr * 1.1, 7, 0.03);
    paint(k, L.head === 'imamah' ? L.skin : L.h, T, 0.032);
    if (L.head === 'imamah') { blob(k, 0, hy - hr * 0.45, hr * 1.1, hr * 0.62, 8, 0.03); paint(k, L.h, T, 0.03); k.strokeStyle = L.H; k.lineWidth = s * 0.03; k.beginPath(); k.ellipse(0, hy - hr * 0.35, hr * 0.95, hr * 0.3, 0.1, 0, Math.PI); k.stroke(); }
    if (L.head === 'shemagh') { k.fillStyle = L.p; for (let i = 0; i < 9; i++) k.fillRect(-hr * 0.8 + (i % 3) * hr * 0.6, hy - hr * 0.8 + Math.floor(i / 3) * hr * 0.5, hr * 0.15, hr * 0.15); k.strokeStyle = PAL.ink; k.lineWidth = s * 0.06; k.beginPath(); k.ellipse(0, hy - hr * 0.55, hr * 0.85, hr * 0.22, 0, 0, Math.PI * 2); k.stroke(); }
    if (L.p && L.head === 'hijab') { k.fillStyle = L.p; for (let i = 0; i < 5; i++) { blob(k, -hr * 0.6 + i * hr * 0.3, hy - hr * 0.5 + (i % 2) * hr * 0.3, hr * 0.08, hr * 0.08, i); k.fill(); } }
    if (dir !== 'up') {
      const fx = side * hr * 0.45, fw = side ? hr * 0.42 : hr * 0.6;
      k.beginPath(); k.ellipse(fx, hy + hr * 0.18, fw, hr * 0.62, 0, 0, Math.PI * 2);
      k.fillStyle = L.skin; k.fill(); k.strokeStyle = 'rgba(74,52,40,.35)'; k.lineWidth = s * 0.02; k.stroke();
      k.fillStyle = 'rgba(230,120,100,.25)'; k.beginPath(); k.ellipse(fx, hy + hr * 0.42, fw * 0.6, hr * 0.12, 0, 0, Math.PI * 2); k.fill();
    }
    if (carrying && dir === 'up') { blob(k, 0, -sh * 0.62, s * 0.2, s * 0.08, 2); paint(k, PAL.bread, T, 0.02); }
    k.restore();
  }
  balloon(k, kind, x, y) {
    const T = this.T;
    blob(k, x, y, T * 0.34, T * 0.27, 3, 0.03); paint(k, PAL.cream, T, 0.035);
    k.beginPath(); k.moveTo(x - T * 0.08, y + T * 0.22); k.lineTo(x - T * 0.02, y + T * 0.42); k.lineTo(x + T * 0.08, y + T * 0.22); paint(k, PAL.cream, T, 0.035);
    k.fillStyle = PAL.cream; k.fillRect(x - T * 0.08, y + T * 0.16, T * 0.16, T * 0.1);
    k.fillStyle = kind === 'heart' ? PAL.red : PAL.ink;
    if (kind === '...') for (const d of [-1, 0, 1]) { k.beginPath(); k.arc(x + d * T * 0.13, y, T * 0.045, 0, Math.PI * 2); k.fill(); }
    else if (kind === 'heart') { k.beginPath(); k.moveTo(x, y + T * 0.13); k.bezierCurveTo(x - T * 0.3, y - T * 0.05, x - T * 0.1, y - T * 0.25, x, y - T * 0.08); k.bezierCurveTo(x + T * 0.1, y - T * 0.25, x + T * 0.3, y - T * 0.05, x, y + T * 0.13); k.fill(); }
    else if (kind === 'bread') { blob(k, x, y, T * 0.2, T * 0.12, 4); paint(k, PAL.bread, T, 0.025); }
    else { k.font = `bold ${Math.round(T * 0.38)}px Georgia, serif`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(kind, x, y + T * 0.02); }
  }

  // ------------------------------------------------------------ a frame
  draw(dt, game) {
    this.t = (this.t || 0) + dt;
    const k = this.ctx, sp = this.sp, T = this.T, p = game.player;
    const W = this.canvas.width, H = this.canvas.height, mapW = sp.w * T, mapH = sp.h * T;
    let cx = (p.fx + 0.5) * T - W / 2, cy = (p.fy + 0.5) * T - H / 2 + (game.ui.active ? H * 0.12 : 0);
    const pad = sp.interior ? 0 : T * 1.2;
    const fit = (v, size, view) => (size + 2 * pad <= view ? (size - view) / 2 : Math.max(-pad, Math.min(size - view + pad, v)));
    const tx = fit(cx, mapW, W), ty = fit(cy, mapH, H + (sp.interior ? 0 : 0));
    this.camPos = this.camPos ? [this.camPos[0] + (tx - this.camPos[0]) * Math.min(1, dt * 8), this.camPos[1] + (ty - this.camPos[1]) * Math.min(1, dt * 8)] : [tx, ty];
    const [ox, oy] = this.camPos;
    this.cam = [ox, oy];
    k.setTransform(1, 0, 0, 1, 0, 0);
    k.fillStyle = sp.interior ? '#2a1c22' : PAL.fence; k.fillRect(0, 0, W, H);
    k.setTransform(1, 0, 0, 1, -ox, -oy);
    k.drawImage(this.ground, 0, 0);
    const list = this.sprites.map((s) => ({ ...s }));
    for (const n of [...game.npcs, p]) list.push({ person: n, key: (n.fy + 1) * T - T * 0.12 });
    list.sort((a, b) => a.key - b.key);
    for (const s of list) {
      if (s.person) this.person(k, s.person, (s.person.fx + 0.5) * T, s.key, this.t);
      else k.drawImage(s.c, s.x, s.y);
    }
    for (const d of this.dyn) d(k, this.t);
    for (const n of game.npcs) {
      const kind = game.npcBalloon(n), item = game.items.get(n.id);
      if (item || kind) this.balloon(k, item ? 'bread' : kind, (n.fx + 0.5) * T, (n.fy + 1) * T - T * 2.05 + Math.sin(this.t * 4) * T * 0.03);
    }
    k.setTransform(1, 0, 0, 1, 0, 0);
    const v = k.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    v.addColorStop(0, 'rgba(60,30,20,0)'); v.addColorStop(1, 'rgba(60,30,20,.28)');
    k.fillStyle = v; k.fillRect(0, 0, W, H);
  }
  screenToCell(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    const x = ((clientX - r.left) * this.dpr + this.cam[0]) / this.T, y = ((clientY - r.top) * this.dpr + this.cam[1]) / this.T;
    const cx = Math.floor(x), cy = Math.floor(y);
    if (cx < 0 || cy < 0 || cx >= this.sp.w || cy >= this.sp.h) return null;
    return { x: cx, y: cy };
  }
  icon(kind) {
    if (this.iconCache.has(kind)) return this.iconCache.get(kind);
    const T = 48, c = document.createElement('canvas'); c.width = c.height = 220;
    const k = c.getContext('2d');
    const saved = { T: this.T, dyn: this.dyn };
    this.T = T; this.dyn = [];
    const o = { kind: { waterjar: 'waterjar', jars: 'jars-out', house: 'house-home', door: 'house-home', pond: 'pond', oven: 'oven-out', sacks: 'sacks', bread: 'bread', flowers: 'flowers' }[kind] || kind, x: 0, y: 0, w: 1, h: 1, colour: 'red' };
    if (o.kind === 'house-home') Object.assign(o, { w: 4, h: 4, doors: [{ x: 0, y: 3 }] });
    if (o.kind === 'table') o.w = 2; if (o.kind === 'well') o.w = 2; if (o.kind === 'camel') o.w = 2; if (o.kind === 'bed') o.h = 2;
    k.translate(110 - (o.w * T) / 2, 150 - o.h * T);
    if (o.kind === 'house-home') { k.translate(o.w * T / 2, o.h * T); k.scale(0.55, 0.55); k.translate(-o.w * T / 2, -o.h * T); this.house(k, o, T); }
    else if (o.kind === 'palm') { k.scale(0.75, 0.75); this.palm(k, T, T * 0.9, T * 1.5, T * 2.4, 3); }
    else if (o.kind === 'rock') { blob(k, T / 2, T * 0.7, T * 0.42, T * 0.3, 1); paint(k, PAL.stone, T); }
    else if (o.kind === 'pond') { blob(k, T / 2, T * 0.5, T * 0.9, T * 0.55, 4); paint(k, PAL.stone, T); blob(k, T / 2, T * 0.5, T * 0.75, T * 0.42, 5); paint(k, PAL.water, T, 0.02); }
    else if (o.kind === 'window') { k.translate(0, -T * 0.4); this.place(o, k, T); }
    else if (o.kind === 'mumsign') { k.translate(0, -T * 0.2); this.place(o, k, T); }
    else if (o.kind === 'waterjar') { blob(k, T / 2, T * 0.8, T * 0.55, T * 0.24, 1); paint(k, PAL.cream, T, 0.02); blob(k, T / 2, T * 0.72, T * 0.44, T * 0.15, 2); paint(k, PAL.water, T, 0.02); }
    else if (o.kind === 'flowers') { k.scale(1.6, 1.6); this.place(o, k, T); }
    else if (o.kind === 'dates' || o.kind === 'raisins') { k.scale(1.6, 1.6); this.thing(k, o, T, 0, T * 0.4, T, T, T, T / 2); }
    else if (o.kind === 'bread') { k.scale(1.6, 1.6); this.thing(k, o, T, 0, 0, T, T, T * 1.3, T / 2); }
    else this.thing(k, o, T, 0, 0, o.w * T, o.h * T, o.h * T, (o.w * T) / 2);
    for (const d of this.dyn) d(k, 0.5);
    Object.assign(this, saved);
    this.iconCache.set(kind, c);
    return c;
  }
}
