// Draw at the same 16 px square used by the native objects. Site plans have
// larger plots, so an entire house fits before the board scales to its frame.
import { CAST_URL } from '../shell/looks.js';
import { furniture, spaces, sites, seedBank } from './catalog.js';
import { ready, growth, weather } from './farm.js';
const palettes = [
  'b93a55',
  'd86346',
  'd67e22',
  'ddb443',
  'd9cc60',
  'b5b848',
  '74843c',
  '86a983',
  '4bb790',
  '278765',
  '238c98',
  '4a97ba',
  '3159a2',
  '43457a',
  '735da7',
  '854579',
  '963f62',
  'b36e4c',
  '824830',
  '626984',
];
const ink = '#372333',
  wood = '#894633',
  bark = '#59302e',
  sun = '#ffd893',
  light = '#fff1be',
  leaf = '#477437',
  clover = '#94c652',
  pool = '#367b87',
  blue = '#86d9d0',
  shade = '#46263338',
  sand = '#ebc88f',
  earth = '#ae7245',
  plank = '#d29159';
export const swatch = (i) => '#' + palettes[i];
const pieces = Object.fromEntries(furniture.map((f) => [f.name, f]));
const root = import.meta.env.BASE_URL;
const sources = Object.fromEntries(
  [...new Set(Object.values(sites).map((q) => q[0]))].map((id) => [
    id,
    root + 'revamp/places/' + id + '/objects.png',
  ])
);
sources.people = CAST_URL;
sources.crops = root + 'assets/kenmi/base/crops/crops.png';
let loaded;
export function loadArt() {
  return (loaded ||= Promise.all(
    Object.entries(sources).map(
      ([id, src]) =>
        new Promise((resolve) => {
          const im = new Image();
          im.onload = () => resolve([id, im]);
          im.onerror = () => resolve([id, null]);
          im.src = src;
        })
    )
  ).then(Object.fromEntries));
}
function painter(g, assets) {
  const rect = (x, y, w, h, color) => {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const dot = (x, y, c) => rect(x, y, 1, 1, c);
  const box = (x, y, w, h, c) => {
    rect(x, y, w, h, ink);
    rect(x + 1, y + 1, w - 2, h - 2, c);
    rect(x + 1, y + 1, w - 2, 1, light);
    rect(x + 1, y + h - 2, w - 2, 1, shade);
  };
  const gem = (x, y, c) => {
    rect(x - 1, y, 3, 1, c);
    rect(x, y - 1, 1, 3, c);
  };
  const pattern = (x, y, w, h, p, f) => {
    rect(x, y, w, h, swatch(f));
    for (let a = 0; a < w; a++)
      for (let b = 0; b < h; b++) {
        const i = a % 6,
          j = b % 6,
          d = Math.abs(i - 3) + Math.abs(j - 3);
        if (
          [
            d === 2,
            i === j || i + j === 5,
            j === Math.abs(i - 3),
            j % 3 === 0,
            i % 3 === 0 && j % 3 === 0,
            d <= 1,
            i < 3 !== j < 3,
            j === Math.abs(i - 3) || j === Math.abs(i - 3) + 2,
            (i + j) % 4 === 0,
            j === 2 + (i % 3),
          ][p]
        )
          dot(a + x, b + y, light);
      }
  };
  function item({ s, p, f }) {
    const trim = (x, y, w, h) => {
      box(x, y, w, h, bark);
      pattern(x + 2, y + 2, w - 4, h - 4, p, f);
    };
    const legs = (x, y, w, h) => {
      for (const u of [x, x + w - 4]) box(u, y, 4, h, wood);
    };
    const pillow = (x, y) => {
      box(x, y, 11, 6, light);
      rect(x + 2, y + 3, 7, 2, sun);
    };
    const leafPot = (x, y) => {
      box(x - 5, y - 6, 11, 8, wood);
      for (let i = -1; i <= 1; i++) {
        rect(x + i * 4 - 2, y - 14 + Math.abs(i) * 2, 5, 9, leaf);
        rect(x + i * 4 - 2, y - 14 + Math.abs(i) * 2, 4, 4, clover);
        gem(x + i * 4, y - 13 + Math.abs(i) * 2, light);
      }
    };
    rect(6, 39, 31, 4, shade);
    if (s === 0 || s === 24) {
      const y = s === 0 ? 2 : 5;
      box(7, y, 26, 40, wood);
      box(9, y + 4, 22, 32, light);
      trim(9, y + 13, 22, 22);
      pillow(14, y + 6);
      box(7, y + 34, 26, 6, plank);
      for (const x of [7, 29]) box(x, y, 4, 8, earth);
    } else if ([1, 2, 3, 25].includes(s)) {
      const y = [0, 12, 16, 21][s] || 9;
      legs(4, 30, 32, 12);
      trim(3, y, 34, 34 - y);
      box(4, 29, 32, 8, plank);
      if (s !== 3) {
        trim(6, 24, 28, 10);
        pillow(7, 22);
        if (s === 2) pillow(19, 22);
      }
      if (s === 25) {
        box(7, 5, 26, 15, pool);
        rect(19, 5, 2, 13, sun);
        rect(7, 11, 26, 1, sun);
      }
    } else if ([4, 5, 6, 7, 23].includes(s)) {
      const x = s === 4 ? 11 : s === 6 ? 6 : 9,
        w = 40 - 2 * x;
      if (s !== 7) legs(x + 1, 31, w - 2, 11);
      if (s === 5 || s === 6) trim(x, 12, w, 20);
      if (s === 23) box(x, 27, w, 15, wood);
      trim(x, 25, w, 12);
      if (s === 7) trim(x, 28, w, 13);
      if (s === 6) legs(x, 23, w, 14);
    } else if (s === 8) {
      legs(1, 12, 38, 30);
      for (let i = 0; i < 3; i++) trim(4 + i * 10, 18 + (i === 1 ? 5 : 0), 12, 12);
    } else if (s === 9) {
      trim(1, 13, 38, 29);
      for (let k = 1; k < 39; k += 3) rect(k, 41, 1, 4, light);
    } else if ([10, 11, 12, 22].includes(s)) {
      const x = s === 22 ? 10 : s === 10 ? 3 : 1,
        y = s === 12 ? 26 : 18;
      legs(x + 1, y, 38 - 2 * x, 41 - y);
      box(x, y, 40 - 2 * x, 14, plank);
      trim(x + 2, y + 1, 36 - 2 * x, 10);
      if (s === 10) {
        box(20, 15, 11, 8, light);
        rect(21, 17, 6, 1, wood);
        box(7, 17, 6, 6, pool);
      }
      if (s === 22) leafPot(20, 21);
      if (s === 12) {
        box(12, 25, 8, 6, pool);
        box(23, 25, 5, 6, light);
      }
    } else {
      const y = { 13: 16, 14: 3, 15: 3, 16: 9, 17: 25, 18: 12, 19: 4, 20: 10, 21: 22 }[s];
      const x = s === 14 ? 6 : s === 21 ? 1 : 4,
        w = 40 - 2 * x;
      box(x, y, w, 42 - y, wood);
      box(x - 1, y - 1, w + 2, 5, plank);
      if (s === 15 || s === 20) {
        for (let j = y + 6; j < 34; j += 9) {
          box(x + 2, j, w - 4, 9, bark);
          for (let k = x + 4; k < 34; k += 4) rect(k, j + 1, 3, 6, swatch((k + j + f) % 20));
        }
        trim(x + 1, 33, w - 2, 8);
      } else if ([13, 18, 21].includes(s)) {
        for (let j = y + 4; j <= 34; j += 7) {
          trim(x + 2, j, w - 4, 8);
          gem(20, j + 4, sun);
        }
      } else {
        const n = s === 19 ? 3 : 2;
        for (let j = 0; j < n; j++) {
          const a = Math.floor((w - 2) / n);
          trim(x + 1 + j * a, y + 5, a, 35 - y);
          if (s !== 19) gem(x + 5 + j * a, y + 9, sun);
        }
      }
    }
  }
  function atlas(id, x, y) {
    const [file, u, v, w, h] = sites[id];
    if (assets[file]) g.drawImage(assets[file], u, v, w, h, (x - w / 2) | 0, y - h, w, h);
  }
  function garden(c, i, f) {
    const soil = c?.soil || 1;
    box(3, 9, 42, 39, soil === 1 ? earth : soil === 2 ? wood : bark);
    for (let j = 0; j < 4; j++) {
      rect(6, 14 + j * 8, 36, 3, shade);
      for (let k = 0; k < 6; k++) dot(8 + k * 6, 13 + j * 8, sand);
    }
    if (!c) {
      rect(20, 28, 9, 1, sun);
      rect(24, 24, 1, 9, sun);
      return;
    }
    if (c.crop) {
      const seed = seedBank[c.crop],
        stage = Math.min(5, 2 + Math.floor((c.age * 3) / seed.days));
      if (growth(f, i).watered) rect(4, 44, 40, 3, blue);
      const row =
        {
          Tomato: 1,
          Carrot: 2,
          Aubergine: 3,
          Pumpkin: 4,
          Turnip: 5,
          Cabbage: 6,
          'Green bean': 7,
          Watermelon: 8,
        }[c.crop] ?? seed.row;
      if (seed.orchard && stage > 3) atlas('Fruit tree', 24, 44);
      else
        for (const y of [11, 26])
          for (const x of [8, 24]) {
            if (assets.crops) g.drawImage(assets.crops, stage * 16, row * 32, 16, 16, x, y, 16, 16);
            else gem(x + 8, y + 8, leaf);
          }
      if (c.pest) box(29, 6, 12, 11, swatch(0));
    } else if (sites[c.item]) {
      atlas(c.item, 24, 35);
    } else if (c.item === 'Orchard') atlas('Fruit tree', 24, 45);
    else if (c.item === 'Greenhouse') {
      box(7, 21, 34, 22, pool);
      for (let x = 9; x < 40; x += 8) rect(x, 22, 6, 18, blue);
      for (let j = 0; j < 13; j++) rect(5 + j, 22 - j, 38 - 2 * j, 1, j % 4 ? blue : light);
      box(19, 29, 10, 14, leaf);
    } else if (c.item === 'Irrigation') {
      box(0, 22, 48, 14, pool);
      for (let x = 3; x < 48; x += 9) rect(x, 25 + (x % 4), 6, 2, blue);
    } else if (c.item === 'Garden flowers') {
      for (let j = 0; j < 14; j++) {
        const x = 9 + ((j * 9) % 31),
          y = 15 + ((j * 11) % 23);
        rect(x, y, 2, 6, leaf);
        gem(x, y, swatch((j % 3) + 1));
        dot(x, y, light);
      }
    } else if (c.item === 'Hive') {
      box(12, 19, 24, 23, earth);
      for (let j = 1; j <= 4; j++) box(10, 11 + j * 5, 28, 6, sun);
      rect(20, 36, 9, 3, bark);
      for (let j = 0; j < 4; j++) {
        const x = 8 + j * 9;
        gem(x, 9 + (j % 2) * 4, light);
        dot(x, 9 + (j % 2) * 4, ink);
      }
    } else {
      box(10, 20, 28, 22, wood);
      for (let i = 0; i < 4; i++) box(9, 20 + i * 5, 30, 6, plank);
      rect(12, 17, 24, 4, leaf);
    }
    if (ready(c) || c.output) {
      box(32, 5, 11, 11, leaf);
      gem(37, 10, light);
    }
  }
  function plot(place, c, i, f, w, h) {
    if (place === 'Home') {
      for (let j = 0; j < 48; j += 8) {
        rect(0, j, 40, 8, swatch(f.floor));
        rect(0, j, 40, 1, shade);
        rect(j % 16 ? 14 : 31, j, 1, 8, shade);
        if (f.ground) rect(0, j + 1, 40, 1, sun);
      }
      if (c && pieces[c.item]) item(pieces[c.item]);
      return;
    }
    rect(0, 0, w, h, [sand, clover, plank, blue][place === 'Garden' ? 0 : f.exterior]);
    for (let j = 0; j < w; j++)
      rect((i * 23 + j * 17) % w, (j * 7 + i * 3) % h, 2, 1, j % 2 ? shade : sun);
    if (place === 'Garden') {
      garden(c, i, f);
      return;
    }
    rect(0, h - 14, w, 13, earth);
    rect(0, h - 13, w, 11, plank);
    for (let j = 0; j < 6; j++) rect(j * 16, h - 13, 1, 11, earth);
    if (c && sites[c.item]) atlas(c.item, w / 2, h - 14);
    else {
      for (let j = 0; j < 4; j++) {
        rect(15 + j * 17, 42 + (j % 2) * 15, 5, 3, leaf);
        gem(18 + j * 17, 40 + (j % 2) * 15, light);
      }
    }
  }
  return { plot, pattern, box, rect };
}

export function paintBoard(canvas, f, place, selected, assets, photo = false) {
  const [cols, rows, w, h] = spaces[place],
    header = place === 'Home' ? 35 : 0;
  canvas.width = cols * w;
  canvas.height = rows * h + header;
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  const { plot, pattern, rect, box } = painter(g, assets);
  if (header) {
    pattern(0, 0, canvas.width, header, f.wall, f.wallpaper);
    for (let x = 0; x < canvas.width; x += 40) box(x, header - 6, 40, 6, plank);
    for (let x of [45, 165]) {
      box(x, 3, 29, 22, pool);
      rect(x + 2, 6, 25, 14, blue);
      rect(x + 14, 4, 2, 20, wood);
      rect(x + 2, 13, 26, 2, wood);
      box(x - 2, 23, 33, 5, plank);
    }
  }
  for (let i = 0; i < cols * rows; i++) {
    g.save();
    g.translate((i % cols) * w, header + Math.floor(i / cols) * h);
    plot(place, f[place][i], i, f, w, h);
    g.restore();
  }
  if (!header && weather(f.day) === 'Rain') {
    for (let j = 0; j < 70; j++)
      rect((j * 101) % canvas.width, (j * 37) % canvas.height, 1, 4, '#cee8ffb5');
  }
  if (!photo && selected != null) {
    g.strokeStyle = light;
    g.lineWidth = 2;
    g.strokeRect(
      (selected % cols) * w + 1,
      header + Math.floor(selected / cols) * h + 1,
      w - 2,
      h - 2
    );
  }
}
