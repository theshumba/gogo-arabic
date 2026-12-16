// One native pixel for the masonry, moving plant and existing cast.
// Palette names describe depth and materials so the neighbouring galleries
// can share the lighting and still use different local stone.
import { draw as tailored } from '../../character/tailor.js';
const dyes = {
  ink: '#18172e',
  deep: '#221d33',
  shadow: '#312742',
  umber: '#513546',
  bark: '#673d40',
  grain: '#a4543d',
  oak: '#c27b48',
  straw: '#f3bf6a',
  ivory: '#fff2c2',
  white: '#fff8de',
  iron: '#324359',
  ironMid: '#586681',
  ironLight: '#a5bdc2',
  silver: '#e3e6dc',
  dusk: '#503c5a',
  lilac: '#816080',
  rose: '#bd6881',
  coral: '#f98982',
  blush: '#ffc6a0',
  rust: '#993c3f',
  red: '#d44540',
  fire: '#ff7139',
  amber: '#ffa63c',
  gold: '#ffda65',
  kelp: '#1a4b49',
  jade: '#258261',
  mint: '#5eba63',
  lemon: '#cce874',
  sage: '#95c774',
  abyss: '#142942',
  inlet: '#154866',
  water: '#1c6c83',
  wave: '#2099a9',
  pool: '#3ecccb',
  ice: '#8cf5e9',
  indigo: '#494181',
  iris: '#7454b4',
  violet: '#bb92d8',
  blue: '#3382c3',
  sky: '#7bc1e7',
  clay: '#95615b',
  dust: '#cc8a69',
  sand: '#edb87e',
  cream: '#ffdf98',
  night: '#192244',
};
export const flags = ['gold', 'ice', 'coral', 'lemon'];
const rows = [
  ['inlet', 'water', 'wave', 'ice', 'clay', 'dust', 'sand', 'pool'],
  ['umber', 'grain', 'oak', 'straw', 'bark', 'clay', 'dust', 'red'],
  ['shadow', 'iron', 'ironMid', 'silver', 'iron', 'ironMid', 'ironLight', 'fire'],
  ['water', 'wave', 'sky', 'ivory', 'grain', 'oak', 'straw', 'ivory'],
  ['night', 'indigo', 'iris', 'violet', 'dusk', 'lilac', 'blush', 'gold'],
  ['bark', 'clay', 'dust', 'cream', 'grain', 'oak', 'sand', 'coral'],
  ['iron', 'ironMid', 'ironLight', 'white', 'ironMid', 'ironLight', 'silver', 'blue'],
  ['umber', 'bark', 'grain', 'straw', 'clay', 'grain', 'oak', 'straw'],
  ['dusk', 'lilac', 'rose', 'blush', 'lilac', 'clay', 'dust', 'lemon'],
  ['inlet', 'kelp', 'jade', 'sage', 'umber', 'clay', 'dust', 'mint'],
];
const tiny = [
  '111101101101111',
  '010110010010111',
  '111001111100111',
  '111001111001111',
  '101101111001001',
  '111100111001111',
  '111100111101111',
  '111001010010010',
  '111101111101111',
  '111101111001111',
];
export function kit(g, cast, frame, shape) {
  const [shade, wall, trim, rim, foot, base, paver, banner] = rows[shape];
  const b = (x, y, w, h, c) => {
    if (w <= 0 || h <= 0) return;
    g.fillStyle = dyes[c];
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const box = (x, y, w, h, c, edge = 'ink') => {
    b(x, y, w, h, edge);
    b(x + 1, y + 1, w - 2, h - 2, c);
  };
  const oval = (x, y, w, h, c) => {
    for (let i = -h; i <= h; i++) {
      const r = Math.round(w * Math.sqrt(1 - (i / h) ** 2));
      b(x - r, y + i, r * 2 + 1, 1, c);
    }
  };
  const ray = (x, y, a, z, c, w = 1) => {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(a - x), Math.abs(z - y))));
    for (let i = 0; i <= n; i++) b(x + ((a - x) * i) / n, y + ((z - y) * i) / n, w, w, c);
  };
  const glow = (x, y, r, c) => {
    g.globalAlpha = 0.08;
    for (let i = 0; i < 4; i++) oval(x, y, Math.max(1, r - 3 * i), Math.max(1, r - 3 * i), c);
    g.globalAlpha = 1;
  };
  const num = (x, y, n, c = 'ivory', s = 1) => {
    for (const [j, d] of [...String(n)].entries())
      for (let i = 0; i < 15; i++)
        if (tiny[d][i] === '1') b(x + s * (4 * j + (i % 3)), y + s * Math.floor(i / 3), s, s, c);
  };
  function rivet(x, y) {
    box(x, y, 4, 4, 'oak');
    b(x + 1, y + 1, 2, 1, 'gold');
  }
  function rail(x, y, w, h, c = 'oak') {
    box(x, y, w, h, c);
    b(x + 1, y + 1, w - 2, 1, 'straw');
    b(x + 1, y + h - 2, w - 2, 1, 'bark');
    if (h > w) {
      b(x + 1, y + 1, 1, h - 2, 'straw');
      b(x + w - 2, y + 1, 1, h - 2, 'bark');
    }
    if (w > 10 && h >= 6) {
      rivet(x + 2, y + 1);
      rivet(x + w - 6, y + 1);
    }
  }
  function lamp(x, y, h = 8) {
    b(x - 1, y - h, 3, h, 'ink');
    b(x, y - h, 1, h, 'oak');
    box(x - 4, y, 9, 13, 'grain');
    box(x - 3, y + 2, 7, 8, 'amber');
    b(x - 1, y + 3, 3, 5, 'ivory');
    b(x - 5, y + 1, 11, 1, 'gold');
    b(x - 4, y + 10, 9, 1, 'straw');
    b(x - 1, y + 13, 3, 2, 'grain');
    glow(x, y + 6, 15 + (frame % 3), 'amber');
  }
  function vine(x, y, length) {
    b(x, y, 1, length, 'kelp');
    for (let j = 0; j < length; j += 3) {
      const d = j % 2 ? 1 : -1;
      ray(x, y + j, x + d * 4, y + j - 2, 'kelp', 2);
      ray(x, y + j - 1, x + d * 3, y + j - 3, j % 4 ? 'mint' : 'jade');
      b(x + 3 * d, y + j - 3, 2, 1, 'sage');
    }
  }
  function person(x, y, row, dir = 'down', step = 0, fit) {
    g.globalAlpha = 0.45;
    oval(x + 8, y + 13, 8, 3, 'ink');
    g.globalAlpha = 1;
    if (fit) tailored(g, fit, x, y - 8, dir, step, step ? 'walk' : 'idle', (frame >> 1) % 4);
    else if (cast)
      g.drawImage(
        cast,
        (['down', 'left', 'right', 'up'].indexOf(dir) * 4 + step) * 16,
        row * 24,
        16,
        24,
        x,
        y - 8,
        16,
        24
      );
  }
  return {
    g,
    b,
    box,
    oval,
    ray,
    num,
    glow,
    rail,
    lamp,
    rivet,
    vine,
    person,
    frame,
    shade,
    wall,
    trim,
    rim,
    foot,
    base,
    paver,
    banner,
  };
}
