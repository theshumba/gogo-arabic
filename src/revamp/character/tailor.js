import { plain, actions, manners, flourishes, adorn, threadColours } from './thread/needle.js';
// Named dyes keep the native 16 by 24 silhouette and the cast's dark outlines.
// Each fabric has a mid tone, a fold and a lit edge.
import { dress, supports, signals, postures, habits } from './finishes.js';
export const ink = '#20141a';
export const dyes = [
  ['Lagoon', '#2f7f86', '#1c585f', '#6db4aa'],
  ['Madder', '#c46a4a', '#8f4632', '#f4a16c'],
  ['Indigo', '#496376', '#2b3e4e', '#7292a2'],
  ['Parchment', '#e0d1ad', '#ae9b78', '#fff2cb'],
  ['Saffron', '#daa54c', '#956235', '#f5d679'],
  ['Fern', '#5b916d', '#2e5b3d', '#97bc79'],
  ['Mulberry', '#844466', '#4f2947', '#ca7090'],
  ['Thistle', '#8071a5', '#514771', '#b7a4d9'],
  ['Apricot', '#e7a37b', '#a56546', '#ffce8d'],
  ['Pine', '#335e54', '#1d3535', '#619182'],
  ['Lapis', '#426dae', '#2c4677', '#77a5cf'],
  ['Midnight', '#453a55', '#292039', '#726686'],
  ['Walnut', '#805343', '#4a2920', '#bf8050'],
  ['Ochre', '#b7936b', '#876037', '#e7d6af'],
  ['Henna', '#a24440', '#642b37', '#db7755'],
  ['Mist', '#8eb4b1', '#5e8485', '#c7d9c5'],
];
export const skinTones = [
  ['Light', '#f6ca9f', '#d29f70'],
  ['Warm', '#e0ac7a', '#b88256'],
  ['Honey', '#cc8f5d', '#a46c45'],
  ['Amber', '#b0774e', '#865036'],
  ['Umber', '#915e3d', '#684130'],
  ['Deep', '#6c4630', '#4e3020'],
  ['Ebony', '#57382e', '#382124'],
];
export const hairTones = [
  ['Black', '#2b1d16', '#1a1319'],
  ['Brown', '#4a2920', '#321b1d'],
  ['Chestnut', '#875139', '#573025'],
  ['Auburn', '#9b674e', '#613228'],
  ['Silver', '#a69789', '#756459'],
  ['Sand', '#c9985b', '#936343'],
];
export const covers = [
  'Hijab',
  'Kufi',
  'Ghutra',
  'Patterned hijab',
  'Short hair',
  'Khimar',
  'Turban',
  'Hood',
];
export const robes = [
  'Long dress',
  'Tunic',
  'Thobe',
  'Open coat',
  'Travel cloak',
  'Long waistcoat',
];
export const stitches = [
  'Plain',
  'Running stitch',
  'Diamonds',
  'Fine stripes',
  'Squares',
  'Twin bands',
];
export const footwear = ['Soft shoes', 'Laced boots', 'Cuffed boots', 'Walking shoes'];
export const baggage = [
  'None',
  'Side satchel',
  'Rucksack',
  'Rolled blanket',
  'Map case',
  'Water flask',
];
export const aids = [
  'None',
  'Wrist wrap',
  'Forearm support',
  'Walking brace',
  'Prosthetic hand',
  'Prosthetic foot',
  ...supports,
];
export const gestures = [
  'Wave',
  'Nod',
  'Open book',
  'Signal flag',
  'Parcel',
  'Hands together',
  ...signals,
  ...actions,
];
export const idles = ['Still', 'Breathe', 'Rock gently', 'Look around', ...habits, ...flourishes];
export const stances = [
  'At ease',
  'Ready',
  'Hands folded',
  'Carrying a map',
  ...postures,
  ...manners,
];
export const directions = ['down', 'left', 'right', 'up'];
export const presets = [
  // Head, dye, garment, dye, edging, skin, hair and pattern.
  [0, 0, 0, 1, 4, 0, 0, 0],
  [1, 13, 1, 2, 3, 1, 0, 4],
  [2, 3, 2, 0, 3, 2, 0, 0],
  [3, 5, 0, 13, 3, 5, 0, 4],
  [4, 4, 2, 3, 13, 0, 3, 0],
  [5, 5, 3, 12, 13, 5, 1, 0],
  [6, 7, 4, 11, 15, 4, 1, 2],
  [7, 14, 5, 2, 4, 3, 0, 1],
];
export const outfitNames = [
  'Lagoon',
  'Indigo',
  'Breeze',
  'Garden',
  'Sand',
  'Cedar',
  'Twilight',
  'Autumn',
];
export function outfit(index = 0) {
  const [cover, head, robe, body, trim, skin, hair, pattern] = presets[index] ?? presets[0];
  return {
    cover,
    head,
    robe,
    body,
    trim,
    skin,
    hair,
    pattern,
    boot: 12,
    foot: 0,
    pack: 0,
    support: 0,
    height: 2,
    width: 1,
    hem: 1,
    cuff: 1,
    fold: 1,
    detail: 1,
    stance: 0,
    idle: 1,
    gesture: 0,
    outer: 0,
    edge: 0,
    badge: 0,
    ...plain,
  };
}

// One letter is one native pixel. The head is drawn separately from sleeves,
// hems and footwear so that posture can change without stretching a frame.
// A blank featureless skin field is never painted with marks or patterns.
const scarf = [
  '.....######.....',
  '...##HHHHHH##...',
  '..#HHHHHHHHHH#..',
  '.#HHHHHHHHHHHh#.',
  '.#HHHsSSSSsHHh#.',
  '.#HHsSSSSSSsHh#.',
  '.#HHSSSSSSSShh#.',
  '.#HHSSSSSSSShh#.',
  '.#HHSSSSSSSShh#.',
  '.#HHHsSSSSsHhh#.',
  '#HHHHHsSSsHHHhh#',
  '#HHHHHHHHHHHHhh#',
  '#HHHHHHHHHHHhhh#',
  '.#HHHHHHHHHhhh#.',
];
const cap = [
  '.....######.....',
  '....#HHHHHH#....',
  '...#HHHHHHHH#...',
  '..#HHHHHHHHHH#..',
  '..#FFFFFFFFFF#..',
  '..#FSSSSSSSSF#..',
  '..#SSSSSSSSSS#..',
  '..#SSSSSSSSSS#..',
  '..#SSSSSSSSSS#..',
  '..#sSSSSSSSSs#..',
  '...#sSSSSSSs#...',
  '....#ssSSss#....',
  '.....#sSSs#.....',
];
const scarfSide = [
  '.....######.....',
  '...##HHHHHH##...',
  '..#HHHHHHHHHH#..',
  '.#HHHHHHHHHHHh#.',
  '.#SSsHHHHHHHHh#.',
  '.#SSSHHHHHHHHh#.',
  '#SSSSHHHHHHHHh#.',
  '.#SSSHHHHHHHHh#.',
  '.#SSSHHHHHHHHh#.',
  '.#SSsHHHHHHHHh#.',
  '.#HHHHHHHHHHHhh#',
  '.#hHHHHHHHHHHhh#',
  '.#hHHHHHHHHHHhh#',
  '..#hHHHHHHHHhh#.',
];
const capSide = [
  '.....######.....',
  '....#HHHHHH#....',
  '...#HHHHHHHH#...',
  '..#HHHHHHHHHH#..',
  '..#FFFFFFFFFF#..',
  '..#SSFFFFFFFF#..',
  '..#SSSSFFFFFF#..',
  '.#SSSSSSFFFFF#..',
  '..#SSSSSFFFFF#..',
  '...#SSSSSSFFF#..',
  '...#SSSSsFFf#...',
  '....#ssSSss#....',
  '.....#sSSs#.....',
];
function motif(n, x, y) {
  switch (n) {
    case 1:
      return y % 3 === 1 && x % 3 !== 0;
    case 2:
      return (x + y) % 6 === 0 || (x - y) % 6 === 0;
    case 3:
      return (x + y) % 4 === 0;
    case 4:
      return (x + 2 * y) % 4 === 0;
    case 5:
      return y % 6 === 1 || y % 6 === 3;
    default:
      return false;
  }
}
const row = (n, val) => Array.from({ length: n }, () => val);
export function grid(w, dir = 'down', step = 0, action = 'idle', phase = 0) {
  const right = dir === 'right',
    side = right || dir === 'left',
    back = dir === 'up';
  const pixels = Array.from({ length: 24 }, () => row(16, '.'));
  const set = (x, y, c) => {
    if (y >= 0 && y < 24 && x >= 0 && x < 16) pixels[y][x] = c;
  };
  const line = (x, y, n, c) => {
    for (let i = 0; i < n; i++) set(x + i, y, c);
  };
  const rect = (x, y, width, height, c) => {
    for (let i = 0; i < height; i++) line(x, y + i, width, c);
  };
  const border = (x, y, width, height, c) => {
    rect(x, y, width, height, '#');
    rect(x + 1, y + 1, width - 2, height - 2, c);
  };
  const moving = action === 'walk',
    raised = phase === 1 || phase === 2;
  const pose = action === 'emote' ? w.gesture : -1;
  const lift =
    !moving && ((pose === 1 && raised) || (action === 'idle' && w.idle === 1 && phase === 2))
      ? 1
      : 0;
  const offset = 2 - w.height + lift;
  const rock = action === 'idle' && w.idle === 2 ? (phase === 1 ? 1 : phase === 3 ? -1 : 0) : 0;
  const headX = side ? 0 : rock;
  const narrow = side ? 1 : 0;
  const garmentX = 3 - w.width + narrow;
  const armTop = 13 + offset;
  const base = 21 - (w.hem === 0 ? 1 : 0);
  const wraps = [0, 2, 3, 5, 7].includes(w.cover);
  const sway = moving && (step === 1 || step === 3) ? 1 : 0;
  // Feet always land on the same tile baseline.
  line(4, 22, 8, '#');
  for (let i = 0; i < 2; i++) {
    const raisedFoot = moving && ((step === 1 && i === 0) || (step === 3 && i === 1));
    const x = (i ? 9 : 4) + (side ? (raisedFoot ? -1 : i ? -1 : 1) : 0);
    const y = raisedFoot ? 21 : 22;
    border(x - 1, y - 2, 5, 4, 'b');
    line(x, y, 3, w.support === 5 && i === 0 ? 'D' : 'B');
    if (w.foot === 1) set(x + 1, y, 'T');
    if (w.foot === 2) {
      line(x, y - 1, 3, 'T');
      set(x, y, 't');
    }
    if (w.foot === 3) {
      line(x, y + 1, 3, 't');
      set(x + 2, y, 'T');
    }
  }
  for (let y = armTop - 2; y <= base; y++) {
    const flare = y >= 20 && [0, 3, 4].includes(w.robe) ? 1 : 0;
    const x = Math.min(garmentX - flare, y > 19 ? (side ? 3 : 2) : 4);
    line(x, y, 16 - x * 2, '#');
    line(x + 1, y, 14 - x * 2, 'C');
    line(14 - x - (y >= 19 ? 1 : 0), y, y >= 19 ? 2 : 1, 'c');
    if (w.robe === 1 && y === 17 + Math.min(1, offset)) line(x + 1, y, 14 - x * 2, 'T');
    if (w.robe === 2 && y <= base && !back && !side) line(7, y, 2, 'T');
    if (w.robe === 3 && !back && !side) line(7, y, 2, 'T');
    if (w.robe === 4 && y <= 18) line(x + 1, y, 14 - x * 2, 'h');
    if (w.robe === 5) {
      line(x + 1, y, 2, 't');
      line(13 - x, y, 2, 'T');
    }
    if ((w.hem === 2 && y === base) || (w.detail > 1 && y === base - 1))
      line(x + 1, y, 14 - 2 * x, 'T');
    if (w.detail === 1 && y === base && !w.pattern) {
      set(x + 2, y, 't');
      set(13 - x, y, 't');
    }
    if (w.detail === 3 && y === base - 3) {
      line(x + 1, y, 14 - 2 * x, 't');
    }
    if (w.detail !== 0)
      for (let i = x + 1; i < 15 - x; i++)
        if (motif(w.pattern, i, base - y + 1) && y >= base - w.detail + 1) set(i, y, 'T');
  }
  for (const left of side ? [true] : [true, false]) {
    const x = side
      ? moving && sway
        ? step === 1
          ? 4
          : 7
        : 6
      : left
        ? Math.max(0, garmentX - 1)
        : 14 - garmentX;
    const up = (moving && sway && left === (step === 1)) || (!moving && w.stance === 1);
    const y = Math.min(19, armTop + 4) - (up ? 1 : 0);
    border(x, armTop, 3, y - armTop + 2, 'C');
    if (w.cuff > 0) set(x + 1, y - 1, 'T');
    if (w.cuff === 2) set(x + 1, y - 2, 't');
    set(x + 1, y, left && w.support === 4 ? 'D' : 'S');
    if (left && w.support === 1) line(x, y - 1, 3, 'T');
    if (left && w.support === 2) rect(x, y - 3, 2, 3, 'D');
  }
  if (!side && !back) {
    line(6, armTop, 4, 'T');
  }
  if (w.support === 3) {
    rect(4, 19, 2, 4, 'd');
    line(3, 20, 4, 'D');
    line(3, 22, 3, 'D');
  }
  const mask = wraps ? (side ? scarfSide : scarf) : side ? capSide : cap;
  for (let y = 0; y < mask.length; y++)
    for (let x = 0; x < 16; x++) {
      let token = mask[y][x];
      if (token === '.') continue;
      if (back && 'Ss'.includes(token)) token = wraps ? 'H' : y <= 10 ? 'F' : 's';
      if (w.cover === 4 && token === 'H') token = y === 1 ? 'f' : 'F';
      if (w.cover === 2 && y < 3 && token === 'H') token = '#';
      if (w.cover === 6 && 'HF'.includes(token) && y <= 4)
        token = y === 4 || y === Math.floor(x / 4) ? 'h' : 'H';
      if (w.cover === 7 && 'Hh'.includes(token) && y > 9 && y + (x % 2) === 12) token = 'T';
      if (
        token === 'H' &&
        motif(w.cover === 3 && !w.pattern ? 4 : w.pattern, x, y) &&
        (w.cover === 3 || w.cover === 1 || w.detail === 3)
      )
        token = 'T';
      if (token === 'H' && y > 10 && y === w.fold + 10 + Math.floor(Math.abs(x - 7) / 4))
        token = 'h';
      set(x + headX, y + offset, token);
    }
  if (w.cover === 5) {
    if (side) {
      rect(10, 12 + offset, 4, 4, 'H');
      rect(13, 12 + offset, 1, 4, 'h');
    } else
      for (let i = 0; i < 2 + w.fold; i++) {
        const x = 2 + i;
        line(x, 13 + offset + i, 16 - 2 * x, i === 1 + w.fold ? 'h' : 'H');
      }
  }
  // Packs never cross the skin field. A front strap leads down to a hip pocket.
  if (w.pack) {
    const x = back ? 5 : side ? 10 : 10;
    const y = 15 + Math.min(1, offset);
    if (!side && !back) for (let i = 0; i < 7; i++) set(5 + i, Math.min(19, y - 2 + i), 'b');
    if (w.pack === 2 && back) {
      border(4, y - 2, 8, 8, 'b');
      border(5, y, 6, 5, 'B');
      line(6, y + 1, 4, 'T');
    } else if (w.pack === 3) {
      border(x - 1, y, 6, 4, 'T');
      rect(x + 1, y, 1, 4, 'b');
    } else if (w.pack === 4) {
      border(x, y - 1, 4, 7, 'B');
      line(x + 1, y - 1, 2, 'T');
    } else if (w.pack === 5) {
      border(x, y + 1, 4, 5, 'D');
      line(x + 1, y, 2, 'T');
      line(x + 1, y + 2, 2, 't');
    } else {
      border(x, y + 1, 5, 5, 'B');
      line(x + 1, y + 2, 3, 'T');
      set(x + 2, y + 3, 't');
    }
  }
  if (!moving && !back) {
    const x = side ? 0 : 5;
    const level = 16 + Math.min(1, offset);
    if ((pose === 2 && raised) || (w.stance === 3 && pose === -1)) {
      border(x - 1, level - 1, 8, 6, 'P');
      rect(x + 3, level, 1, 4, 't');
      line(x + 1, level + 1, 2, 't');
      set(x + 4, level + 2, 't');
    } else if (pose === 4 && raised) {
      border(x - 1, level - 1, 8, 6, 'B');
      rect(x + 2, level, 1, 4, 'T');
      line(x, level + 1, 6, 'T');
    } else if ((pose === 5 && raised) || (w.stance === 2 && pose === -1)) {
      border(x - 1, level, 8, 3, 'C');
      line(x + 1, level + 1, 4, 'S');
    }
    if ((pose === 0 || pose === 3) && raised) {
      const y = (phase === 1 ? 12 : 11) + Math.min(offset, 1);
      border(0, y, 4, 7, 'C');
      line(1, y + 2, 2, 'T');
      line(1, y + 1, 2, 'S');
      if (pose === 3) {
        rect(0, y - 5, 1, 8, 'b');
        rect(1, y - 5, 2, 3, 'T');
        line(1, y - 5, 2, 'C');
      }
    }
  }
  const facing = right ? pixels.map((a) => a.reverse()) : pixels;
  return adorn(dress(facing, w, dir, step, action, phase), w, dir, step, action, phase);
}
export function palette(w) {
  const [, H, h] = dyes[w.head],
    [, C, c] = dyes[w.body],
    [, T, t] = dyes[w.trim],
    [, B, b] = dyes[w.boot],
    [, S, s] = skinTones[w.skin],
    [, F, f] = hairTones[w.hair];
  return {
    ...threadColours(w),
    '#': ink,
    H,
    h,
    C,
    c,
    T,
    t,
    B,
    b,
    S,
    s,
    F,
    f,
    D: dyes[15][1],
    d: dyes[2][2],
    P: dyes[3][3],
  };
}
export function draw(g, w, x, y, dir = 'down', step = 0, action = 'idle', phase = 0) {
  const colors = palette(w),
    matrix = grid(w, dir, step, action, phase);
  for (let j = 0; j < 24; j++)
    for (let i = 0; i < 16; i++) {
      const c = matrix[j][i];
      if (c === '.') continue;
      g.fillStyle = colors[c];
      g.fillRect(x + i, y + j, 1, 1);
    }
}
