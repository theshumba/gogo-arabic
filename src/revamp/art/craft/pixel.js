// All art below lives in the same 16px grid as the exported place. No scaling,
// shadow filters or game objects with independent tick handlers.
export const paint = {
  surround: '#0e0a12',
  ink: '#2b1a2a',
  shade: '#1c1836',
  walnut: '#583039',
  timber: '#8a4540',
  cedar: '#bd6c43',
  oak: '#df9755',
  straw: '#ffcb76',
  gilt: '#ffde89',
  ivory: '#fff7cf',
  frost: '#fffee8',
  red: '#a52f40',
  blush: '#ee6859',
  sky: '#66c7dc',
  mist: '#baf2e4',
  deep: '#234267',
  grass: '#427840',
  leaf: '#83b33e',
  lemon: '#cad85b',
};
export const threads = {
  lagoon: ['#1c2946', '#165069', '#17828a', '#46c3ba', '#acf4cb'],
  indigo: ['#232047', '#323669', '#465bb0', '#6e9ed5', '#99efef'],
  brick: ['#491933', '#872038', '#bd3838', '#f27d48', '#ffd075'],
  olive: ['#1f3131', '#325638', '#58923b', '#9cbd4a', '#f4e672'],
  mulberry: ['#391e39', '#66243f', '#a83952', '#ed6863', '#ffbd86'],
  pine: ['#152439', '#204351', '#316d66', '#65b487', '#b4eaaf'],
  azure: ['#142542', '#173c72', '#246cb1', '#33accb', '#a2f0df'],
  plum: ['#341e44', '#5a2e60', '#8f4584', '#cb76a2', '#ffb6ad'],
};
export const palettes = {
  oasis: ['lagoon', 'brick'],
  library: ['indigo', 'lagoon'],
  market: ['brick', 'olive'],
  farm: ['olive', 'brick'],
  camp: ['mulberry', 'lagoon'],
  mountain: ['pine', 'mulberry'],
  coast: ['azure', 'lagoon'],
  palace: ['plum', 'azure'],
};
export const hash = (s) => {
  let a = 8737;
  for (const c of s) a = (Math.imul(a, 33) + c.charCodeAt(0)) >>> 0;
  return a;
};
export function brush(g, seed) {
  const r = (x, y, w, h, c, opacity = 1) => {
    g.fillStyle = c;
    g.globalAlpha = opacity;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const d = (x, y, c, a = 1) => r(x, y, 1, 1, c, a);
  const l = (x, y, x2, y2, c, a = 1) => {
    let k = Math.max(Math.abs(x2 - x), Math.abs(y2 - y), 1);
    for (let i = 0; i <= k; i++) d(x + ((x2 - x) * i) / k, y + ((y2 - y) * i) / k, c, a);
  };
  const oval = (x, y, w, h, c, a = 1) => {
    for (let i = -h; i <= h; i++) {
      const dx = Math.round(Math.sqrt(1 - (i / h) ** 2) * w);
      r(x - dx, y + i, dx * 2 + 1, 1, c, a);
    }
  };
  const gem = (x, y, t, c) => {
    for (let j = -t; j <= t; j++) r(x - t + Math.abs(j), y + j, 2 * (t - Math.abs(j)) + 1, 1, c);
  };
  const rand = (n) =>
    Math.floor(n * ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296));
  return { r, d, l, oval, gem, rand };
}
// Appending art leaves native tap targets and collision indices alone.
// PlaceScene skips canvases in thingAt and handles reduced motion for us.
export function workbench(place, world) {
  const extras = [];
  const [primary, accent] = palettes[world].map((key) => threads[key]);
  const seed = hash(place.id);
  const layer = (name, x, y, width, height, depth, draw, anchor = null, count = 1, fps = 4) => {
    const canvas = document.createElement('canvas');
    canvas.width = width * count;
    canvas.height = height;
    const g = canvas.getContext('2d'),
      frames = [],
      salt = hash(name + ':' + x + ',' + y) ^ seed;
    for (let i = 0; i < count; i++) {
      g.save();
      g.translate(i * width, 0);
      g.beginPath();
      g.rect(0, 0, width, height);
      g.clip();
      draw(brush(g, salt), i);
      g.restore();
      frames.push([i * width, 0, width, height]);
    }
    extras.push({ name, kind: 'detail', x, y, depth, when: anchor?.when, canvas, frames, fps });
  };
  return {
    place,
    world,
    primary,
    accent,
    seed,
    layer,
    extras,
    width: 16 * place.width,
    height: 16 * place.height,
  };
}
