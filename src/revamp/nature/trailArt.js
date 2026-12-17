import { coatFilter } from './coats.js';
import { atlas } from './assets.js';
import { maps, xy, start } from './grounds.js';

export const wildSprites = {
  duck: 'duck-01',
  horse: 'horse-01',
  sheep: 'sheep-01',
  cow: 'cow-01',
  chicken: 'chicken-01',
  frog: 'frog-01',
  goose: 'goose-01',
  swan: 'swan-01',
  mouse: 'mouse-01',
  capybara: 'kapybara-idle',
  camel: 'camel-1',
  vulture: 'vulture-1',
};
export const spriteSize = (id) => (['camel', 'vulture'].includes(id) ? 48 : 32);
const palette = {
  shadow: '#25332f52',
  night: '#302c5966',
  pine: '#114740',
  marsh: '#547e3b',
  grass: '#90ba58',
  moss: '#72a349',
  tip: '#cde077',
  dust: '#efbc76',
  sand: '#db9d62',
  dune: '#df9953',
  honey: '#ffd28c',
  ink: '#45293c',
  snow: '#fff7ce',
  foam: '#caf9ed',
  deep: '#0095e9',
  shade: '#22548227',
  dawn: '#ffe58918',
  cloud: '#62898a36',
  sunset: '#f78e5131',
  gold: '#ffb927',
  lake: '#13b0ab',
  rope: '#874037',
  teal: '#188a84',
  red: '#bd4d38',
  twilight: '#22244269',
  canopy: '#283b4388',
  canopyDusk: '#22203d42',
  peach: '#ffdda437',
  petal: '#fff190',
  bush: '#347447',
  bushLight: '#72a843',
  leaf: '#529639',
  shallows: '#08bbd7',
  current: '#009ed9',
};
const floorSchemes = [
  ['grass', 'moss', 'tip'],
  ['dust', 'sand', 'honey'],
  ['sand', 'dune', 'honey'],
  ['grass', 'moss', 'tip'],
  ['moss', 'marsh', 'grass'],
  ['dust', 'sand', 'honey'],
];
async function decodeSheet(path) {
  const img = new Image();
  img.src = import.meta.env.BASE_URL + path;
  await img.decode();
  return img;
}

function blankSheet() {
  const sheet = document.createElement('canvas');
  sheet.width = sheet.height = 1;
  return sheet;
}

// Share successful sheets between the trail, the museum and the paddocks. A
// broken image gets a second request, then its own transparent stand-in.
// Leave it uncached so the next visit can recover without a page reload.
export function createFieldArt(sheets, decode = decodeSheet, blank = blankSheet) {
  const loaded = new Map();
  const sheet = (path) => {
    if (!loaded.has(path)) {
      const image = Promise.resolve()
        .then(() => decode(path))
        .catch(() => decode(path))
        .catch(() => {
          loaded.delete(path);
          return blank();
        });
      loaded.set(path, image);
    }
    return loaded.get(path);
  };
  return async function artwork() {
    const rows = await Promise.all(
      Object.entries(sheets).map(async ([name, path]) => [name, await sheet(path)])
    );
    return Object.fromEntries(rows);
  };
}
export const artwork = createFieldArt(atlas);
// Native 16 px tiles, including the 16x24 walker and the player's chosen clothing.
export function paintTrail(canvas, art, view, frame = 0, walker = null) {
  const c = canvas.getContext('2d');
  c.imageSmoothingEnabled = false;
  const {
    site = 0,
    row = 0,
    weather = 'shams',
    guest,
    slot = 0,
    position = start,
    goal,
    friend,
    mount = false,
    plots = [],
    cover = 0,
    phase = 0,
    clean = true,
  } = view;
  const m = maps[site],
    [gx, gy, gw, gh] = m.pond;
  const [ground, dark, light] = floorSchemes[site];
  const fill = (x, y, w, h, col) => {
    c.fillStyle = palette[col];
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const oval = (x, y, w, h, col) => {
    for (let j = -h; j <= h; j++) {
      const dx = Math.round(w * Math.sqrt(1 - (j * j) / (h * h)));
      fill(x - dx, y + j, 2 * dx + 1, 1, col);
    }
  };
  const put = (name, x, y, u = 0, v = 0, w = art[name].width, h = art[name].height) =>
    c.drawImage(art[name], u, v, w, h, Math.round(x), Math.round(y), w, h);
  const at = (i) => xy(i).map((n) => n * 16);
  const flower = (x, y, n) =>
    put('flowers', x, y, (n % 5) * 16, (Math.floor(n / 5) % 5) * 16, 16, 16);
  const fish = (x, y) => put('spring-fish', x + Math.round(Math.sin(frame / 9) * 5), y);
  const shadow = (x, y, size = 6) => oval(x, y, size, 2, 'shadow');
  const rawTree = (name, x, y) => {
    if (name === 'palm') put('palm', x - 24, y - 54);
    if (name === 'acacia') put('acacia', x - 40, y - 50);
    if (name === 'oak') put('medium-oak-tree', x - 16, y - 41, 32, 0, 32, 48);
    if (name === 'birch') put('medium-birch-tree', x - 16, y - 41, 32, 0, 32, 48);
    if (name === 'fruit') put('big-fruit-tree', x - 16, y - 53, 32, 0, 32, 64);
  };
  const person = (x, y, index, dir = 0, step = 0) => {
    shadow(x + 8, y + 14);
    put('people', x, y - 8, dir * 64 + step * 16, index * 24, 16, 24);
  };
  const animal = (id, x, y, moving = false, flip = false, coat) => {
    const size = spriteSize(id),
      camel = id === 'camel';
    const count = id === 'capybara' ? 9 : 2;
    const offset = moving && ['horse', 'camel'].includes(id) ? (camel ? 32 : 96) : 0;
    const col = offset ? frame % 6 : Math.floor(frame / 4) % count;
    c.save();
    c.translate(Math.round(x + 8), Math.round(y + 15));
    if (flip) c.scale(-1, 1);
    if (coat != null) c.filter = coatFilter(id, coat);
    if (id === 'capybara') {
      // The sheet includes an opaque water background. Blend its edge into the pool.
      c.beginPath();
      c.ellipse(0, 0, 15, 13, 0, 0, Math.PI * 2);
      c.clip();
    }
    const height = camel ? 32 : size;
    put(
      wildSprites[id],
      -size / 2,
      -height + (camel ? 2 : id === 'vulture' ? 12 : id === 'capybara' ? 16 : 5),
      col * size,
      offset,
      size,
      height
    );
    c.restore();
  };
  fill(0, 0, 320, 192, ground);
  let seed = 3807 + site * 177;
  const rnd = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * n);
  };
  // Walking paths between the entrance and the keeper.
  const [kx, ky] = at(m.items.keeper);
  for (let y = ky + 8; y < 192; y++) {
    const x = Math.round(168 + ((kx + 8 - 168) * (192 - y)) / (184 - ky));
    fill(x - 13 - rnd(4), y, 26 + rnd(5), 1, 'sand');
    fill(x - 11 - rnd(3), y, 22 + rnd(4), 1, 'dust');
    fill(x - 12 + rnd(24), y, 2, 1, 'honey');
  }
  for (let i = 0; i < 570; i++) {
    const x = rnd(320),
      y = rnd(192);
    fill(x, y, 1 + rnd(4), 1, i % 3 ? dark : light);
    if (i % 8 === 0) {
      fill(x, y - 1, 1, 2, dark);
      fill(x + 2, y - 2, 1, 2, dark);
      fill(x + 3, y - 2, 1, 1, light);
    }
  }
  // Short clumps at the edge leave the centre open for readable paths.
  function brush(x, y, r) {
    oval(x, y, r, 5, 'bush');
    for (let n = 0; n < r * 2; n++) {
      const left = x + rnd(2 * r) - r,
        top = y - rnd(8) - rnd(4);
      oval(left, top, 3, 3, n % 2 ? 'leaf' : 'bushLight');
      fill(left, top - 2, 2, 1, 'tip');
      if (n % 6 === 0) fill(left + 1, top, 1, 2, 'petal');
    }
  }
  for (let i = 0; i < 20; i++) {
    if (i % 4 !== 2) rawTree(m.trees, i * 17, 12 + rnd(8));
    if (i % 4 !== 0) brush(i * 16 + 2, 13 - rnd(3), 11);
    if (i === 9 || i === 10 || i === 11) continue;
    put('fences', i * 16, 176, 32, 0, 16, 16);
    if (i % 3 === 0) flower(i * 16, 170, site + i);
    else brush(i * 16, 193 - rnd(3), 10);
  }
  for (let j = 1; j < 11; j++) {
    for (const x of [0, 304]) {
      put('fences', x, j * 16, 0, 16, 16, 16);
      if (j % 3 === 0) rawTree(m.trees, x + 7, j * 16 + 16);
    }
  }
  // Draw the pond's edge directly from the same tile rectangle used for collision.
  for (const cell of m.water) {
    const [x, y] = xy(cell);
    put(
      'pond9',
      x * 16,
      y * 16,
      x === gx ? 0 : x === gx + gw - 1 ? 32 : 16,
      y === gy ? 0 : y === gy + gh - 1 ? 32 : 16,
      16,
      16
    );
  }
  const lx = gx * 16,
    ly = gy * 16,
    rw = gw * 16,
    rh = gh * 16;
  if (site === 4 && guest === 'capybara') {
    // The water around the licensed swimming sprite is opaque blue.
    oval(232, 75, 43, 27, 'shallows');
    oval(232, 75, 37, 26, 'current');
    oval(232, 75, 30, 25, 'deep');
  }
  if (m.falls) {
    for (let x = lx; x < lx + rw; x += 32) put('spring-cliff', x, ly - 64);
    put(
      'spring-falls',
      lx + Math.floor(rw / 2) - 24,
      ly - 46,
      (Math.floor(frame / 2) % 6) * 48,
      0,
      48,
      80
    );
  }
  if (m.boat) put('boat', lx + rw - 56, ly + 12 + (frame % 12 < 6 ? 0 : 1));

  for (let i = 0; i < 20; i++) {
    const x = lx + 10 + ((i * 29 + Math.floor(frame / 2)) % (rw - 23)),
      y = ly + 20 + ((i * 11) % (rh - 32));
    if (!m.boat || x < lx + rw - 55) fill(x, y, 2 + (i % 3), 1, i % 2 ? 'lake' : 'foam');
  }
  fish(lx + 19, ly + rh - 24);
  put('spring-lily', lx + rw - 32, ly + rh - 24);
  for (let i = 0; i < 1 + cover; i++)
    put('spring-cattail', lx + 4 + 16 * i, ly + rh - 20 - (i % 2) * 2);
  const layers = [];
  const layer = (y, draw) => layers.push([y, draw]);
  for (const [id, spot] of Object.entries(m.items)) {
    const [x, y] = at(spot);
    layer(y + 15, () => {
      if (id === 'palm' || id === 'tree')
        rawTree(id === 'palm' ? 'palm' : m.trees === 'palm' ? 'acacia' : m.trees, x + 8, y + 14);
      if (id === 'rock') {
        flower(x + 1, y - 9, 6);
        shadow(x + 8, y + 12);
        put('rock', x + 2, y + 2);
        put('rock', x - 5, y - 5);
      }
      if (id === 'well') put('well', x, y - 32);
      if (id === 'flowers')
        for (let j = 0; j < 4; j++)
          flower(x - 6 + (j % 2) * 10, y - 7 + Math.floor(j / 2) * 8, j * 3 + site);
      if (id === 'sign') {
        put('signpost', x, y);
        if (view.signed) {
          for (let n = 0; n < 6; n++) fill(x + 9, y - 3 + n, 8 - Math.abs(3 - n), 1, 'red');
          fill(x + 9, y - 4, 1, 8, 'ink');
          fill(x + 10, y - 2, 4, 1, 'gold');
        }
      }
      if (id === 'keeper') person(x, y, 25);
      if (id === 'garden')
        for (let j = 0; j < 4; j++) {
          const px = x + 16 * (j % 2),
            py = y + 16 * Math.floor(j / 2),
            plot = plots[j];
          fill(px, py, 16, 16, 'sand');
          fill(px + 1, py + 1, 14, 14, 'rope');
          fill(px + 2, py + 2, 12, 11, 'dune');
          if (plot) {
            if (plot[1] === 2) flower(px, py - 2, plot[0] * 4 + 1);
            else if (plot[1] === 1) {
              fill(px + 7, py + 6, 2, 6, 'marsh');
              fill(px + 5, py + 5, 4, 3, 'grass');
              fill(px + 9, py + 4, 3, 2, 'tip');
            } else fill(px + 7, py + 7, 3, 2, 'honey');
            if (plot[2]) fill(px + 2, py + 12, 11, 1, 'foam');
          }
        }
    });
  }
  if (guest) {
    const [x, y] = at(m.homes[slot]);
    layer(y + 14, () => animal(guest, x, y));
  }
  const [px, py] = walker ? [walker.x, walker.y] : at(position);
  if (friend && !mount) {
    const [x, y] = at(view.follow ?? position);
    if (x !== px || y !== py) layer(y + 14, () => animal(friend, x, y, false, false, view.coat));
  }
  layer(py + 15, () => {
    if (mount && friend) {
      const flip = (walker?.dir ?? view.dir) === 2;
      animal(friend, px, py, !!walker, flip, view.coat);
      const dy = friend === 'horse' ? 21 : 23;
      put('people', px + (flip ? -3 : 3), py - dy, flip ? 128 : 64, row * 24, 16, 18);
    } else person(px, py, row, walker?.dir ?? view.dir ?? 0, walker?.step ?? 0);
  });
  layers.sort(([a], [b]) => a - b).forEach(([, fn]) => fn());
  if (!clean) {
    for (const x of [lx + 14, lx + 39]) {
      fill(x, ly + rh - 9, 5, 3, 'snow');
      fill(x + 1, ly + rh - 6, 4, 1, 'ink');
    }
  }
  // Colour and shadow follow the light, with an open route down the middle.
  const side = c.createLinearGradient(0, 0, 320, 0);
  side.addColorStop(0, palette.canopyDusk);
  side.addColorStop(0.13, 'transparent');
  side.addColorStop(0.88, 'transparent');
  side.addColorStop(1, palette.canopyDusk);
  c.fillStyle = side;
  c.fillRect(0, 0, 320, 192);
  for (let i = 0; i < 3; i++) {
    const pos = (site % 2 === 0 ? 98 : 34) + 65 * i;
    c.save();
    c.beginPath();
    c.moveTo(pos, 0);
    c.lineTo(pos + 14, 0);
    c.lineTo(pos - 36, 170);
    c.lineTo(pos - 80, 170);
    c.closePath();
    const ray = c.createLinearGradient(0, 0, 0, 155);
    ray.addColorStop(0, palette.peach);
    ray.addColorStop(1, 'transparent');
    c.fillStyle = ray;
    c.fill();
    c.restore();
  }
  if (m.light === 'sunset') fill(0, 0, 320, 192, 'sunset');
  if (m.light === 'dawn') fill(0, 0, 320, 192, 'dawn');
  if (m.light === 'blue') fill(0, 0, 320, 192, 'shade');
  if (weather === 'sahab' || weather === 'matar') fill(0, 0, 320, 192, 'cloud');
  if (phase === 2) {
    fill(0, 0, 320, 192, 'twilight');
    for (const spot of [m.items.keeper, m.items.sign, m.items.well]) {
      const [x, y] = at(spot),
        g = c.createRadialGradient(x + 8, y + 4, 0, x + 8, y + 4, 40);
      g.addColorStop(0, palette.honey);
      g.addColorStop(1, 'transparent');
      c.globalAlpha = 0.46;
      c.fillStyle = g;
      c.fillRect(x - 32, y - 36, 80, 80);
      c.globalAlpha = 1;
    }
  }
  if (weather === 'matar')
    for (let i = 0; i < 80; i++)
      fill((i * 53 - frame + 32000) % 320, (i * 31 + frame * 3) % 192, 1, 3, 'foam');
  if (Number.isInteger(goal)) {
    const [x, y] = at(goal),
      h = y + 3 - (frame % 16 < 8 ? 0 : 2);
    for (let i = 0; i < 6; i++) fill(x + 2 + i, h + i, 12 - i * 2, 1, 'ink');
    for (let i = 0; i < 4; i++) fill(x + 4 + i, h + 1 + i, 8 - i * 2, 1, 'gold');
    fill(x + 6, h + 1, 4, 1, 'snow');
  }
}
