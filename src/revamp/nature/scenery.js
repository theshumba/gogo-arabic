// Draw the keeper's rooms in the original 16px grid. Animals are always
// cropped at native scale from the game's licensed Kenmi sheets.
import { wildSprites, spriteSize } from './trailArt.js';
import { coatFilter } from './coats.js';
import { xy, width, height, yards, start } from './yards.js';
import { draw as clothed } from '../character/tailor.js';

const colours = {
  ink: '#321d31',
  brown: '#542838',
  wall: '#8a453f',
  brick: '#ac4c42',
  red: '#d75c46',
  orange: '#e08147',
  gold: '#f5b947',
  corn: '#f9d887',
  rim: '#ffe99e',
  white: '#fff6db',
  rope: '#874539',
  beam: '#a55d36',
  wood: '#bf7644',
  oak: '#d29155',
  grain: '#f5b672',
  floor: '#8e4c35',
  plank: '#bf7646',
  paper: '#eed99b',
  clay: '#d77f61',
  salmon: '#ea9c72',
  tan: '#e3a867',
  plum: '#9b465a',
  rose: '#ec6480',
  tip: '#edf882',
  peach: '#ffcf9a',
  pine: '#1d5544',
  deep: '#214a4e',
  grass: '#78b34c',
  reed: '#508b43',
  olive: '#54843e',
  moss: '#95bc51',
  leaf: '#9fd34c',
  sun: '#c9e974',
  teal: '#168381',
  green: '#2ca795',
  mint: '#91dbc0',
  aqua: '#8aceef',
  sky: '#52a3d1',
  pool: '#1d82a9',
  river: '#2ca8ca',
  pond: '#16a8c7',
  ripples: '#87dddf',
  haze: '#93b9b3',
  water: '#0095e9',
  ground: '#daa05e',
  sand: '#efbf72',
  trail: '#f4ce80',
  stone: '#b67d62',
  slate: '#676074',
  shade: '#262246',
  night: '#282448',
  dusk: '#57426b',
  navy: '#24476d',
  canvas: '#faf0c1',
  frost: '#ceefe1',
};
const themes = {
  barn: {
    shadow: 'wall',
    roof: 'red',
    eave: 'orange',
    flag: 'teal',
    light: 'corn',
    soil: 'grass',
    dark: 'olive',
  },
  water: {
    shadow: 'deep',
    roof: 'teal',
    eave: 'green',
    flag: 'rose',
    light: 'mint',
    soil: 'moss',
    dark: 'reed',
  },
  orchard: {
    shadow: 'pine',
    roof: 'reed',
    eave: 'grass',
    flag: 'brick',
    light: 'sun',
    soil: 'leaf',
    dark: 'grass',
  },
  sand: {
    shadow: 'plum',
    roof: 'brick',
    eave: 'clay',
    flag: 'teal',
    light: 'peach',
    soil: 'sand',
    dark: 'ground',
  },
};
const bird = (id) => ['goose', 'duck', 'chicken'].includes(id);
const wild = (id) => ['swan', 'mouse', 'capybara', 'frog', 'vulture'].includes(id);
const at = (p) => xy(p).map((x) => x * 16);
const faces = ['down', 'left', 'right', 'up'];
const foot = {
  duck: 23,
  horse: 30,
  sheep: 23,
  cow: 26,
  chicken: 23,
  frog: 20,
  goose: 23,
  swan: 23,
  mouse: 20,
  capybara: 23,
  camel: 30,
  vulture: 34,
};
const mintInterior = ['mint', 'aqua', 'sun', 'rose'];
export const yardSize = [width * 16, height * 16];
export const roomSize = [320, 176];
function pen(g, art, id, { frame = 0, season = 0, period = 0, lanterns = false }) {
  const theme = themes[yards[id].style],
    night = period === 2;
  g.imageSmoothingEnabled = false;
  function box(x, y, w, h, c) {
    g.fillStyle = colours[c];
    g.fillRect(Math.round(x), Math.round(y), w, h);
  }
  const stripe = (x, y, w, c) => box(x, y, w, 1, c);
  function rect(x, y, w, h, c, d = 'ink') {
    box(x, y, w, h, d);
    box(x + 1, y + 1, w - 2, h - 2, c);
  }
  function oval(x, y, w, h, c) {
    for (let j = -h; j <= h; j++) {
      const r = Math.round(Math.sqrt(1 - (j / h) ** 2) * w);
      stripe(x - r, y + j, r * 2 + 1, c);
    }
  }
  function shade(x, y, w, h = 3) {
    g.globalAlpha = 0.24;
    oval(x, y, w, h, 'brown');
    g.globalAlpha = 1;
  }
  function put(name, x, y, u = 0, v = 0, w = art[name].width, h = art[name].height) {
    g.drawImage(art[name], u, v, w, h, Math.round(x), Math.round(y), w, h);
  }
  function animal(u, v, coat) {
    const size = spriteSize(id),
      h = id === 'camel' ? 32 : size;
    const k = Math.floor(frame / 5) % (id === 'capybara' ? 9 : 2);
    if (coat != null) g.filter = coatFilter(id, coat);
    put(wildSprites[id], u - size / 2, v - foot[id], k * size, 0, size, h);
    g.filter = 'none';
  }
  function person(x, y, row, dir = 'down', step = 0, fit) {
    shade(x + 8, y + 14, 7, 2);
    if (fit)
      clothed(g, fit, x, y - 8, dir, step, step ? 'walk' : 'idle', Math.floor(frame / 6) % 4);
    else put('people', x, y - 8, faces.indexOf(dir) * 64 + step * 16, row * 24, 16, 24);
  }
  function lamp(x, y, on = night || lanterns) {
    rect(x - 5, y - 2, 10, 5, 'beam');
    rect(x - 4, y + 1, 8, 11, on ? 'gold' : 'oak');
    box(x - 2, y + 2, 4, 7, on ? 'rim' : 'paper');
    box(x - 1, y + 3, 2, 5, on ? 'white' : 'corn');
    rect(x - 5, y + 10, 10, 4, 'wood');
    box(x - 1, y + 14, 2, 3, 'ink');
    if (on)
      for (const r of [15, 11, 8]) {
        g.globalAlpha = 0.09;
        oval(x, y + 6, r, r, 'gold');
        g.globalAlpha = 1;
      }
  }
  function leaves(x, y, k) {
    put('flowers', x, y, (k % 5) * 16, Math.floor((k % 25) / 5) * 16, 16, 16);
  }
  function jar(x, y, c) {
    oval(x, y - 4, 4, 4, 'ink');
    oval(x, y - 5, 3, 3, c);
    rect(x - 3, y - 10, 7, 4, c);
    stripe(x - 3, y - 5, 7, 'paper');
    box(x - 2, y - 7, 1, 2, 'white');
  }
  function post(x, y, h = 32) {
    rect(x, y, 6, h, 'beam');
    box(x + 1, y + 1, 2, h - 3, 'oak');
    rect(x - 1, y - 1, 8, 5, 'wood');
    stripe(x, y, 6, 'grain');
    rect(x - 1, y + h - 8, 8, 8, 'wall');
    stripe(x, y + h - 6, 6, 'wood');
  }
  function rail(x, y, w) {
    for (const d of [1, 8]) {
      rect(x, y + d, w, 5, 'beam');
      stripe(x + 1, y + d + 1, w - 2, 'oak');
    }
    const sections = Math.max(1, Math.round((w - 6) / 21));
    for (let i = 0; i <= sections; i++) post(x + Math.round((i * (w - 6)) / sections), y, 15);
  }
  function flags(x, y, w) {
    for (let i = 0; i < w; i++) {
      const v = y + Math.round(5 * Math.sin((i * Math.PI) / w));
      box(x + i, v, 1, 1, 'brown');
      if (i % 11 < 7)
        box(x + i, v + 1, 1, 7 - 2 * Math.abs(3 - (i % 11)), i % 22 < 7 ? theme.flag : 'gold');
    }
  }
  function chest(x, y, w = 26) {
    rect(x, y, w, 14, 'beam');
    rect(x - 1, y - 1, w + 2, 6, 'oak');
    stripe(x, y, w, 'grain');
    for (const u of [x + 3, x + w - 6]) rect(u, y - 1, 4, 14, 'wood');
    rect(x + Math.floor(w / 2) - 2, y + 3, 6, 6, 'gold');
  }
  function basket(x, y, c = 'corn') {
    rect(x, y, 17, 9, 'wood');
    stripe(x + 1, y + 3, 15, 'grain');
    stripe(x + 1, y + 6, 15, 'beam');
    oval(x + 8, y, 8, 3, 'wall');
    oval(x + 8, y - 1, 6, 2, c);
    for (let j = 0; j < 4; j++) box(x + 3 + j * 3, y - 2 + (j % 2), 2, 1, 'paper');
  }
  function tray(x, y, w) {
    rect(x + 3, y, w - 6, 11, 'beam');
    stripe(x + 4, y + 8, w - 8, 'wall');
    rect(x, y - 4, w, 8, 'oak');
    stripe(x + 1, y - 3, w - 2, 'grain');
    for (const col of [x + 3, x + w - 8]) rect(col, y + 4, 5, 10, 'wood');
  }
  function well(x, y, w) {
    rect(x, y, w, 12, 'wood');
    rect(x - 1, y - 2, w + 2, 8, 'oak');
    stripe(x, y - 1, w, 'paper');
    box(x + 3, y, w - 6, 4, 'pool');
    box(x + 4, y + 1, w - 8, 3, 'sky');
    stripe(x + 7, y + 2, 9, 'aqua');
    for (const u of [x + 5, x + w - 8]) rect(u, y + 5, 4, 8, 'slate');
  }
  function thatch(x, y, w, levels) {
    for (let j = 0; j < levels; j++) {
      const d = (levels - 1 - j) * 3,
        v = y + j * 5;
      rect(x + d, v, w - d * 2, 8, theme.roof, theme.shadow);
      stripe(x + d + 1, v + 1, w - d * 2 - 2, theme.eave);
      for (let i = 5 + (j % 2) * 6; i < w - d * 2 - 2; i += 12) {
        box(x + d + i, v + 2, 1, 4, theme.shadow);
        stripe(x + d + i - 2, v + 2, 2, theme.eave);
      }
    }
    rect(x - 1, y + levels * 5, w + 2, 6, 'wall');
    stripe(x, y + levels * 5 + 1, w, 'oak');
  }
  function pond(x, y, w, h) {
    for (let v = 0; v < h; v++) {
      const cut = Math.max(0, Math.abs(v - Math.floor(h / 2)) - Math.floor(h / 2) + 5);
      stripe(x + cut, y + v, w - 2 * cut, 'stone');
      if (v > 0 && v < h - 1) stripe(x + cut + 1, y + v, w - 2 - 2 * cut, 'sand');
      if (v > 1 && v < h - 2)
        stripe(x + cut + 2, y + v, w - 4 - 2 * cut, v === 2 ? 'pool' : 'river');
    }
    if (w >= 64) put('spring-stone', x + w - 28, y + h - 15);
    for (let i = 0; i < 8; i++) {
      const v = y + 4 + ((i * 17) % (h - 7));
      stripe(x + 4 + ((i * 13 + frame) % Math.max(2, w - 16)), v, 3 + (i % 4), 'ripples');
    }
    put('spring-cattail', x - 1, y - 6);
    put('spring-lily', x + w - 18, y + h - 14);
  }
  function mood(w, h) {
    if (period !== 1) {
      g.globalAlpha = night ? 0.24 : 0.055;
      box(0, 0, w, h, night ? 'night' : 'corn');
      g.globalAlpha = 1;
    }
  }
  return {
    box,
    stripe,
    rect,
    oval,
    shade,
    put,
    animal,
    person,
    lamp,
    leaves,
    jar,
    post,
    rail,
    flags,
    chest,
    basket,
    tray,
    well,
    thatch,
    pond,
    mood,
    theme,
    night,
    season,
  };
}

function building(b, x, y, id, level, coat) {
  const { box, rect, theme, stripe, thatch, shade, post, flags, animal, put, lamp, leaves } = b;
  shade(x + 48, y - 2, 48, 5);
  if (wild(id)) {
    const wet = ['swan', 'frog', 'capybara'].includes(id);
    rect(x + 3, y - 55, 90, 48, 'pine');
    box(x + 5, y - 53, 86, 44, wet ? 'water' : 'grass');
    if (wet) {
      for (let j = 0; j < 9; j++) stripe(x + 9 + j * 8, y - 48 + (j % 4) * 8, 5, 'ripples');
      put('spring-lily', x + 67, y - 27);
    } else {
      for (let i = 0; i < 4; i++) leaves(x + 16 + 8 * i, y - 24 - (i % 2) * 8, i + 2);
      put('rock', x + 60, y - 25);
    }
    for (const u of [x + 2, x + 87]) post(u, y - 58, 51);
    thatch(x + 1, y - 74, 94, 3);
    for (let j = 0; j < 3; j++) {
      if (wet) put('spring-cattail', x + j * 6, y - 29 - (j % 2) * 5);
      else leaves(x + j * 6, y - 27, j + 2);
    }
    if (level > 0) animal(x + 46, y - (id === 'capybara' ? 20 : 17));
    b.rail(x + 3, y - 14, 90);
    if (level > 1) lamp(x + 6, y - 46, true);
    if (level > 2) flags(x + 12, y - 55, 75);
    return;
  }
  rect(x + 4, y - 53, 88, 51, 'beam');
  for (let j = 0; j < 8; j++) {
    box(x + 6, y - 49 + j * 6, 84, 5, j % 2 ? 'wood' : 'oak');
    stripe(x + 7, y - 49 + j * 6, 82, 'grain');
  }
  rect(x + 16, y - 45, 53, 41, 'wall');
  rect(x + 19, y - 43, 47, 37, 'brown');
  for (let i = 0; i < 9; i++) box(x + 20 + i * 5, y - 41, 2, 31, 'ink');
  rect(x + 18, y - 10, 50, 8, 'grain');
  for (const u of [x + 12, x + 66]) post(u, y - 46, 42);
  rect(x + 74, y - 35, 15, 19, 'wall');
  box(x + 76, y - 33, 11, 14, b.night ? 'gold' : 'pool');
  box(x + 81, y - 34, 2, 17, 'wall');
  stripe(x + 75, y - 27, 13, 'wall');
  thatch(x + 1, y - 75, 94, 5);
  if (level > 0) flags(x + 12, y - 47, 60);
  if (level > 1) {
    lamp(x + 8, y - 27, true);
    lamp(x + 86, y - 48, true);
  }
  if (level > 2) {
    rect(x + 38, y - 70, 19, 13, theme.flag);
    stripe(x + 40, y - 68, 15, 'corn');
    box(x + 44, y - 66, 7, 6, 'gold');
  }
  shade(x + 43, y - 11, bird(id) ? 9 : 16, 3);
  animal(x + 43, y - 11, coat);
  if (bird(id)) {
    put('hay-bales', x + 72, y - 17, 0, 0, 16, 16);
    leaves(x + 1, y - 13, 12);
  }
  if (id === 'horse' || id === 'camel') put('hay-bales', x + 71, y - 15, 16, 0, 16, 16);
  if (id === 'cow') b.well(x + 64, y - 13, 31);
  if (id === 'sheep') {
    for (let j = 0; j < 4; j++)
      b.oval(x + 73 + j * 4, y - 8 - (j % 2) * 4, 5, 4, j % 2 ? 'canvas' : 'paper');
    rect(x + 68, y - 8, 25, 7, 'wood');
    stripe(x + 69, y - 6, 23, 'grain');
  }
  if (id === 'camel') {
    rect(x + 4, y - 70, 21, 22, 'plum');
    for (let i = 0; i < 6; i++) stripe(x + 6, y - 68 + i * 3, 17, i % 2 ? 'corn' : 'clay');
  }
  if (id === 'duck' || id === 'goose') b.pond(x, y - 16, 24, 15);
}
function place(b, item, id, level, coat) {
  const { id: key, x: a, y: v, w, h } = item;
  const x = a * 16,
    y = (v + 1) * 16;
  const {
    shade,
    rect,
    box,
    stripe,
    oval,
    theme,
    put,
    leaves,
    jar,
    post,
    rail,
    flags,
    chest,
    basket,
    tray,
    well,
    thatch,
    pond,
    lamp,
  } = b;
  if (key === 'home') return building(b, x, y, id, level, coat);
  shade(x + w * 8, y - 3, w * 8 - 2, 4);
  switch (key) {
    case 'desk':
      post(x + 6, y - 31, 29);
      post(x + 36, y - 31, 29);
      rect(x + 3, y - 37, 42, 26, 'wood');
      rect(x + 6, y - 35, 36, 21, 'wall');
      rect(x + 8, y - 33, 19, 17, 'paper');
      for (let i = 0; i < 3; i++) stripe(x + 11, y - 30 + i * 4, 8 + i * 2, 'wood');
      rect(x + 29, y - 32, 9, 13, theme.flag);
      box(x + 31, y - 29, 5, 4, 'gold');
      thatch(x + 2, y - 46, 44, 2);
      lamp(x + 1, y - 26);
      break;
    case 'wash':
      well(x + 3, y - 14, 41);
      rect(x + 9, y - 28, 6, 18, 'wood');
      rect(x + 8, y - 29, 17, 6, 'oak');
      box(x + 21, y - 23, 2, 12, 'aqua');
      jar(x + 37, y - 14, 'teal');
      break;
    case 'shade':
      post(x + 3, y - 43, 39);
      post(x + 55, y - 43, 39);
      rect(x + 1, y - 49, 62, 10, theme.flag);
      for (let i = 0; i < 7; i++) {
        const u = x + i * 9;
        rect(u, y - 41, 10, 10, i % 2 ? 'paper' : theme.flag);
        box(u + 1, y - 33, 8, 3, i % 2 ? 'corn' : theme.flag);
      }
      tray(x + 11, y - 17, 40);
      jar(x + 21, y - 20, 'teal');
      basket(x + 30, y - 28);
      lamp(x + 51, y - 39);
      break;
    case 'gate':
      post(x + 3, y - 38, 36);
      post(x + 39, y - 38, 36);
      rect(x, y - 43, 48, 8, theme.roof);
      stripe(x + 2, y - 41, 44, 'grain');
      flags(x + 6, y - 35, 36);
      rail(x + 5, y - 16, 38);
      leaves(x - 2, y - 15, 10);
      break;
    case 'food':
      tray(x + 2, y - 16, 44);
      basket(x + 6, y - 26);
      basket(x + 23, y - 26, 'orange');
      put('hay-bales', x + 31, y - 17, 32, 0, 16, 16);
      break;
    case 'store':
      rect(x + 3, y - 17, 42, 11, 'wood');
      rect(x + 1, y - 18, 46, 6, 'oak');
      for (const u of [x + 10, x + 36]) {
        oval(u, y - 7, 7, 7, 'ink');
        oval(u, y - 7, 6, 6, 'beam');
        oval(u, y - 7, 4, 4, 'grain');
        box(u - 1, y - 12, 3, 11, 'wall');
        box(u - 5, y - 8, 11, 3, 'wall');
        box(u - 1, y - 8, 3, 3, 'gold');
      }
      chest(x + 6, y - 31, 21);
      basket(x + 27, y - 25, theme.flag);
      break;
    case 'garden':
      rect(x + 2, y - 19, 44, 17, 'wall');
      box(x + 4, y - 17, 40, 11, 'brown');
      for (let i = 0; i < 4; i++) {
        leaves(x + i * 10, y - 28 + (i % 2) * 6, 6 + i + b.season);
        box(x + 9 + i * 10, y - 9, 1, 4, 'leaf');
      }
      rect(x, y - 10, 48, 8, 'wood');
      stripe(x + 2, y - 8, 44, 'grain');
      break;
    case 'stream':
      pond(x, y - h * 16, w * 16, h * 16);
      break;
    case 'rail':
      rail(x, y - 16, w * 16);
      break;
    case 'pots':
      rect(x + 1, y - 8, 46, 7, 'beam');
      stripe(x + 2, y - 7, 44, 'grain');
      for (let i = 0; i < 5; i++) jar(x + 5 + i * 9, y - 7, i % 2 ? 'clay' : theme.flag);
      break;
    case 'hay':
      for (let i = 0; i < w; i++) put('hay-bales', x + i * 16, y - 16, (i % 3) * 16, 0, 16, 16);
      break;
  }
}
let paving;
function walks() {
  if (paving) return paving;
  paving = [];
  const [w, h] = yardSize;
  for (let y = 0; y < h; y++) {
    let start = -1;
    for (let x = 0; x <= w; x += 2) {
      const v = Math.sin(x / 40) * 2 + Math.cos(y / 11) * 2,
        tx = x + (Math.floor(y / 41) % 3);
      const path =
        x < w &&
        (Math.abs(y - 91 - v) < 11 ||
          Math.abs(y - 182 - v) < 10 ||
          Math.abs(tx - 184 - v) < 14 ||
          Math.abs(x - 30 - v) < 9 ||
          Math.abs(x - 350 - v) < 9);
      if (path && start === -1) start = x;
      if (!path && start >= 0) {
        paving.push([start, y, x - start]);
        start = -1;
      }
    }
  }
  return paving;
}
export function renderYard(
  g,
  art,
  {
    id,
    level = 0,
    position = start,
    previous = position,
    animation = 1,
    frame = 0,
    season = 0,
    period = 0,
    row = 0,
    fit,
    dir = 'down',
    rival,
    goal,
    route = [],
    coat,
    upgrades = {},
  }
) {
  const map = yards[id];
  const b = pen(g, art, id, { frame, period, season, lanterns: upgrades[0] });
  const { box, stripe, rect, put, theme, leaves, rail, person, oval, mood } = b;
  const [w, h] = yardSize;
  box(0, 0, w, h, theme.soil);
  for (let y = 0; y < h; y += 2)
    for (let x = 0; x < w; x += 4) {
      const f = (x * 17 + y * 19 + x * y) % 151;
      if (f < 13) stripe(x, y, 2 + (f % 3), f % 2 ? theme.dark : 'sun');
    }
  const path = map.style === 'sand' ? 'trail' : 'sand';
  for (const [u, v, span] of walks()) stripe(u, v, span, path);
  for (let i = 0; i < 52; i++) {
    const x = (i * 19) % 368;
    stripe(x, 87 + ((i * 11) % 9), 2 + (i % 3), 'ground');
    stripe(x, 180 + ((i * 11) % 9), 2 + (i % 4), 'ground');
  }
  for (let i = 0; i < 16; i++) {
    if (map.style === 'sand') put('palm', i * 28 - 10, -26 - (i % 2) * 14);
    else
      put(
        i % 2 ? 'medium-birch-tree' : 'medium-oak-tree',
        i * 27 - 6,
        -12 - (i % 3) * 5,
        32,
        0,
        32,
        48
      );
  }
  for (let i = 0; i < 12; i++) {
    const x = i * 32;
    if (map.style === 'sand') {
      box(x, 0, 31, 17, 'wood');
      box(x + 2, 0, 27, 14, 'clay');
      stripe(x + 2, 10, 27, 'salmon');
      b.flags(x, 8, 34);
    } else {
      oval(x + 16, 4, 16, 10, 'pine');
      oval(x + 12, 1, 12, 9, 'reed');
      leaves(x + 3, 4, 4 + (i % 4));
    }
  }
  for (let i = 0; i < 10; i++)
    for (const offset of [0, w - 16]) {
      if (map.style === 'water' && i > 2) put('spring-cattail', offset, i * 18 + 19);
      else leaves(offset, i * 18 + 19, i + season * 3);
    }
  for (let i = 0; i < 10; i++) {
    const x = i * 39 + 5;
    if (x < 162 || x > 198) leaves(x, h - 27, i + season + 7);
  }
  rail(0, h - 15, 159);
  rail(211, h - 15, w - 211);
  if (upgrades[0]) {
    b.lamp(154, h - 19, true);
    b.lamp(218, h - 19, true);
  }
  if (upgrades[1]) {
    rect(56, h - 22, 38, 8, 'oak');
    stripe(57, h - 20, 36, 'grain');
  }
  if (upgrades[2]) {
    b.chest(281, h - 27, 30);
    leaves(298, h - 35, 8);
  }
  rect(163, h - 13, 43, 13, theme.flag);
  stripe(165, h - 10, 39, 'paper');
  // A pale paving tile marks each viewing spot. No colour discloses the answer.
  for (const item of Object.values(map.spots)) {
    const [x, y] = at(item.pos);
    rect(x + 1, y + 3, 14, 11, 'grain', 'stone');
    rect(x + 3, y + 4, 10, 8, 'paper', 'oak');
    box(x + 6, y + 6, 4, 4, theme.flag);
  }
  for (const pos of route) {
    const [x, y] = at(pos);
    oval(x + 8, y + 8, 2, 2, 'brown');
    box(x + 7, y + 7, 3, 3, 'gold');
  }
  const [u, v] = at(position),
    [a, c] = at(previous);
  const x = Math.round(a + (u - a) * animation),
    y = Math.round(c + (v - c) * animation);
  const layers = map.cover.map((item) => ({
    depth: item.y * 16 + 9,
    draw: () => place(b, item, id, level, coat),
  }));
  if (rival && rival.pos !== position) {
    const [rx, ry] = at(rival.pos);
    layers.push({
      depth: ry + 12,
      draw: () => {
        person(rx, ry, rival.row, 'down', frame % 2);
        rect(rx + 3, ry - 14, 10, 5, 'rose');
      },
    });
  }
  layers.push({
    depth: y + 12,
    draw: () =>
      person(x, y, row, dir, animation < 1 ? [1, 2, 3, 0][Math.floor(animation * 4)] : 0, fit),
  });
  layers.sort((i, j) => i.depth - j.depth).forEach((layer) => layer.draw());
  mood(w, h);
  if (goal && map.spots[goal]) {
    const [tx, ty] = at(map.spots[goal].pos);
    if (tx !== x || ty !== y) {
      rect(tx + 1, ty + 1, 14, 14, 'gold');
      rect(tx + 4, ty + 4, 8, 8, 'brick');
      box(tx + 6, ty + 6, 4, 4, 'white');
    }
  }
  for (let i = 0; i < 5; i++) stripe(x + 3 + i, y - 15 + i, 10 - i * 2, 'ink');
  for (let i = 0; i < 3; i++) stripe(x + 5 + i, y - 14 + i, 6 - i * 2, 'white');
}

function roomTools(b, id, season) {
  const { rect, box, stripe, oval, put, theme, leaves } = b;
  const x = 14;
  const stand = (u, v) => {
    rect(u, v, 49, 5, 'beam');
    stripe(u + 1, v + 1, 47, 'oak');
  };
  stand(x, 111);
  stand(251, 111);
  if (id === 'camel') {
    for (let i = 0; i < 4; i++) {
      rect(x + i * 9, 91 - (i % 2) * 3, 12, 20 + (i % 2) * 3, i % 2 ? 'plum' : 'teal');
      for (let j = 0; j < 3; j++) stripe(x + 2 + i * 9, 93 + j * 7, 8, j === 1 ? 'gold' : 'paper');
    }
  } else if (id === 'sheep') {
    for (let j = 0; j < 4; j++) {
      oval(x + 9 + j * 9, 103, 7, 7, 'brown');
      oval(x + 9 + j * 9, 102, 6, 6, j % 2 ? 'paper' : 'canvas');
      stripe(x + 5 + j * 9, 102, 8, 'oak');
    }
    rect(x + 2, 105, 43, 6, 'wood');
  } else if (id === 'horse' || id === 'cow') {
    for (let j = 0; j < 3; j++) {
      const u = x + 4 + j * 14;
      rect(u, 96, 9, 11, 'wood');
      rect(u - 1, 95, 11, 6, j % 2 ? 'teal' : 'brick');
      box(u + 3, 101, 3, 8, 'grain');
      for (let i = 0; i < 4; i++) box(u + 2 * i, 106, 1, 5, 'paper');
    }
  } else {
    rect(x + 3, 92, 34, 19, 'wood');
    rect(x + 5, 94, 30, 15, 'paper');
    for (let j = 0; j < 3; j++) stripe(x + 10, 97 + j * 4, 11 + j * 3, 'wall');
    box(x + 28, 97, 5, 6, theme.flag);
    leaves(x + 31, 95, season + 4);
  }
  if (bird(id)) {
    put('hay-bales', 257, 95, 16, 0, 16, 16);
    put('hay-bales', 276, 95, 32, 0, 16, 16);
  } else {
    rect(257, 92, 34, 19, theme.flag);
    for (let j = 0; j < 4; j++) stripe(260, 94 + j * 4, 28, j % 2 ? 'gold' : 'paper');
    rect(269, 93, 9, 17, 'wood');
    box(272, 99, 3, 4, 'corn');
  }
}
export function renderShelter(
  g,
  art,
  {
    id,
    frame = 0,
    level = 0,
    season = 0,
    period = 0,
    row = 0,
    fit,
    coat,
    complete = [],
    upgrades = {},
  }
) {
  const b = pen(g, art, id, { frame, season, period, lanterns: upgrades[0] }),
    [w, h] = roomSize;
  const {
    box,
    rect,
    stripe,
    put,
    theme,
    oval,
    shade,
    well,
    flags,
    person,
    post,
    rail,
    chest,
    jar,
    animal,
    leaves,
    lamp,
    basket,
    tray,
    night,
  } = b;
  const hide = wild(id);
  box(0, 0, w, h, 'brown');
  for (let j = 0; j < 16; j++)
    for (let i = 0; i < 11; i++) {
      const x = i * 32 - (j % 2) * 16,
        y = 62 + j * 8;
      box(x, y, 31, 7, (i + j) % 3 ? 'floor' : 'beam');
      stripe(x + 2, y + 1, 26, 'wood');
      box(x + 4, y + 5, 1, 1, 'brown');
    }
  box(0, 0, w, 64, 'wall');
  for (let i = 0; i < 20; i++) {
    const x = i * 16;
    rect(x, 0, 17, 61, 'wood', 'beam');
    box(x + 3, 2, 2, 55, 'oak');
    rect(x, 4, 17, 13, theme.flag, 'wall');
    box(x + 3, 7, 10, 1, 'paper');
    box(x + 7, 9, 3, 4, 'corn');
    rect(x, 47, 17, 17, 'beam', 'wall');
    stripe(x + 2, 49, 13, 'oak');
  }
  const sky = night ? 'night' : season === 3 ? 'haze' : 'aqua';
  rect(82, 16, 156, 58, 'wall');
  rect(85, 19, 150, 51, sky);
  for (let i = 0; i < 6; i++)
    put(
      yards[id].style === 'sand' ? 'palm' : 'medium-oak-tree',
      82 + i * 25,
      25 - (i % 3) * 3,
      yards[id].style === 'sand' ? 0 : 32,
      0,
      32,
      48
    );
  box(86, 53, 148, 16, theme.soil);
  stripe(86, 57, 148, 'sun');
  if (hide && id !== 'mouse' && id !== 'vulture') {
    box(87, 57, 146, 12, 'river');
    for (let i = 0; i < 12; i++) stripe(89 + i * 11, 59 + (i % 3) * 3, 6, 'ripples');
  }
  for (const x of [90, 121, 158, 195, 226]) {
    box(x, 18, 4, 52, 'wall');
    box(x + 1, 18, 2, 52, 'oak');
  }
  rect(82, 66, 156, 6, 'beam');
  stripe(83, 67, 154, 'grain');
  for (const x of [6, 250]) {
    rect(x, 21, 64, 50, 'beam');
    for (let j = 0; j < 3; j++) {
      const y = 24 + j * 14;
      rect(x + 3, y, 58, 15, 'wall');
      if ((x + j) % 2 === 0)
        for (let i = 0; i < 5; i++) jar(x + 10 + i * 11, y + 13, i % 2 ? theme.flag : 'clay');
      else
        for (let i = 0; i < 7; i++) {
          rect(x + 7 + i * 7, y + 3 + (i % 3), 8, 11 - (i % 3), i % 2 ? 'paper' : theme.roof);
          stripe(x + 9 + i * 7, y + 9, 4, 'corn');
        }
    }
  }
  for (const x of [4, 75, 239, 310]) post(x, 1, 73);
  for (const x of [69, 251]) lamp(x, 10, true);
  if (upgrades[0]) {
    lamp(88, 15, true);
    lamp(233, 15, true);
  }
  if (upgrades[1]) {
    rect(10, 153, 54, 14, 'wood');
    rect(8, 154, 58, 9, 'oak');
    stripe(10, 155, 53, 'grain');
  }
  if (upgrades[2]) {
    chest(257, 152, 41);
    leaves(273, 142, 16);
  }
  if (level > 0) flags(89, 17, 141);
  if (level >= 2)
    for (const x of [83, 226]) {
      rect(x, 21, 11, 39, theme.flag);
      box(x + 4, 24, 3, 33, 'corn');
    }
  if (level >= 3) {
    rect(150, 8, 20, 20, 'oak');
    rect(152, 10, 16, 16, 'gold');
    rect(155, 13, 10, 10, theme.flag);
    box(158, 16, 4, 4, 'white');
  }
  for (const x of [16, 274]) {
    chest(x, 76, 30);
    leaves(x + 6, 62, 4 + season);
  }
  roomTools(b, id, season);
  if (!hide) {
    rect(89, 75, 142, 53, 'oak');
    rect(91, 77, 138, 49, complete.includes('home') ? 'corn' : 'sand');
    for (let i = 0; i < 70; i++)
      stripe(94 + ((i * 17) % 128), 82 + ((i * 11) % 40), 4, i % 3 ? 'grain' : 'rim');
    rail(82, 78, 20);
    rail(219, 78, 20);
    put('hay-bales', 94, 80, 0, 0, 16, 16);
    put('hay-bales', 106, 80, 16, 0, 16, 16);
    well(186, 86, 35);
    if (complete.includes('wash')) {
      jar(219, 89, 'teal');
      box(191, 87, 23, 3, 'ripples');
    }
    shade(161, 107, 14, 4);
    animal(161, 107, coat);
    if (complete.includes('food')) basket(112, 103);
    if (bird(id)) basket(184, 109, 'grain');
    else if (!complete.includes('food')) {
      rect(112, 102, 19, 9, 'wood');
      stripe(114, 104, 15, 'paper');
    }
  } else {
    rect(84, 68, 152, 59, 'pine');
    box(86, 69, 148, 56, 'reed');
    const wet = ['swan', 'capybara', 'frog'].includes(id);
    if (wet) {
      box(90, 73, 140, 48, 'water');
      for (let i = 0; i < 25; i++)
        stripe(96 + ((19 * i + frame) % 126), 78 + ((i * 7) % 38), 6, 'ripples');
      put('spring-lily', 117, 96);
      put('spring-lily', 192, 84);
    }
    for (let i = 0; i < 4; i++) {
      if (wet) put('spring-cattail', 87 + i * 9, 70 + i * 8);
      else leaves(94 + i * 26, 72 + (i % 2) * 22, i + 5);
    }
    if (level > 0) animal(160, 103);
    rail(82, 118, 156);
  }
  // Everything handled by the visitor is on a separate keeper's table.
  tray(7, 134, 69);
  basket(12, 124);
  jar(39, 129, 'clay');
  jar(50, 129, 'teal');
  rect(56, 121, 12, 9, 'paper');
  box(57, 124, 10, 2, 'brick');
  tray(242, 134, 69);
  rect(252, 114, 24, 17, 'paper');
  for (let j = 0; j < 3; j++) stripe(255, 118 + j * 4, 12 + j, 'wood');
  jar(284, 129, theme.flag);
  lamp(302, 111, true);
  rect(101, 142, 118, 32, 'corn');
  rect(104, 145, 112, 26, theme.flag);
  for (let i = 0; i < 12; i++) {
    box(109 + 9 * i, 148, 3, 2, mintInterior[season]);
    box(109 + 9 * i, 167, 3, 2, 'paper');
  }
  person(120, 139, 12, 'right');
  person(179, 139, row, 'left', 0, fit);
  shade(158, 157, 15, 3);
  tray(145, 146, 27);
  rect(151, 136, 15, 9, 'paper');
  stripe(153, 139, 10, 'beam');
  stripe(153, 141, 6, 'beam');
  if (night) {
    g.globalAlpha = 0.16;
    box(0, 0, w, h, 'night');
    g.globalAlpha = 1;
    for (const x of [45, 280]) {
      g.globalAlpha = 0.08;
      oval(x, 112, 42, 46, 'corn');
      g.globalAlpha = 1;
    }
  }
}
