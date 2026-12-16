// Native pixel drawing primitives. All dimensions are on the same pixel grid
// as the 16 by 24 cast. No individual object is stretched for the preview.
export const inks = {
  ink: '#3e2530',
  edge: '#67382d',
  dark: '#4f2e2d',
  oak: '#925434',
  ochre: '#be7542',
  sand: '#df9c60',
  cream: '#ffe8b0',
  glint: '#fff4d9',
  gold: '#ffbd4a',
  rust: '#bd5439',
  red: '#982f36',
  violet: '#78517f',
  night: '#272439',
  charcoal: '#41384a',
  grey: '#766568',
  stone: '#ab8a77',
  limestone: '#dec4a0',
  leaf: '#457538',
  pine: '#29533b',
  green: '#75a747',
  lime: '#bfd766',
  jade: '#286862',
  sea: '#4aa2a5',
  water: '#80d4cc',
  air: '#9ae1e0',
  light: '#fff0bc',
  plum: '#843861',
  shade: '#36192b3d',
  blush: '#f78467',
  deepShade: '#29192a61',
  ray: '#ffe49136',
  linen: '#e4c692',
};
export const palettes = [
  '#b93a55',
  '#d86346',
  '#d67e22',
  '#ddb443',
  '#d9cc60',
  '#b5b848',
  '#74843c',
  '#86a983',
  '#4bb790',
  '#278765',
  '#238c98',
  '#4a97ba',
  '#3159a2',
  '#43457a',
  '#735da7',
  '#854579',
  '#963f62',
  '#b36e4c',
  '#824830',
  '#626984',
];
export const swatch = (i) => palettes[i] || palettes[10];
export function tools(g) {
  const { ink, cream, shade, deepShade, leaf, green, lime, pine, gold } = inks;
  function r(x, y, w, h, colour) {
    if (w <= 0 || h <= 0) return;
    g.fillStyle = colour;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function dot(x, y, c) {
    r(x, y, 1, 1, c);
  }
  function box(x, y, w, h, c, line = ink) {
    r(x, y, w, h, line);
    r(x + 1, y + 1, w - 2, h - 2, c);
    if (h > 4 && w > 4) {
      r(x + 1, y + 1, w - 2, 1, cream);
      r(x + 1, y + h - 2, w - 2, 1, shade);
      r(x + w - 2, y + 2, 1, h - 4, shade);
    }
  }
  function line(x, y, tx, ty, c) {
    const dx = tx - x,
      dy = ty - y,
      steps = Math.max(Math.abs(dx), Math.abs(dy));
    if (!steps) {
      dot(x, y, c);
      return;
    }
    for (let n = 0; n <= steps; n++) dot(x + (dx * n) / steps, y + (dy * n) / steps, c);
  }
  function oval(x, y, rx, ry, c) {
    for (let j = -ry; j <= ry; j++) {
      const w = Math.round(rx * Math.sqrt(1 - (j * j) / (ry * ry)));
      r(x - w, y + j, w * 2 + 1, 1, c);
    }
  }
  function gem(x, y, c) {
    r(x - 1, y, 3, 1, c);
    r(x, y - 1, 1, 3, c);
  }
  function shadow(x, y, w, d = 3) {
    r(x + 1, y, w, d, shade);
    r(x + 2, y, w - 2, 1, deepShade);
  }
  function sprig(x, y, w = 5) {
    r(x, y - w, 1, w, pine);
    for (let j = 0; j < w; j += 2) {
      const s = j % 4 === 0 ? 1 : -1;
      line(x, y - j, x + s * (w - j / 2), y - j - 3, leaf);
      line(x + s, y - j, x + s * (w - j / 2), y - j - 2, pine);
      line(x + s, y - j - 1, x + s * (w - j / 2), y - j - 4, green);
      dot(x + s * (w - j / 2), y - j - 4, lime);
    }
  }
  function tile(x, y, w, h, p, colour, trim = cream, phase = 0) {
    r(x, y, w, h, colour);
    for (let a = 0; a < w; a++)
      for (let b = 0; b < h; b++) {
        const i = (a + phase) % 8,
          j = b % 8,
          d = Math.abs(i - 4) + Math.abs(j - 4);
        let mark = false;
        switch (p) {
          case 0:
            mark = d === 3 || d === 0;
            break;
          case 1:
            mark = i === j || i + j === 8;
            break;
          case 2:
            mark = j === Math.abs(i - 4) || j === Math.abs(i - 4) + 4;
            break;
          case 3:
            mark = j === 1 || j === 3 || j === 4;
            break;
          case 4:
            mark = i === 2 || j === 2 || (i === 4 && j === 4);
            break;
          case 5:
            mark = d === 1 || (d === 4 && Math.min(Math.abs(i - 4), Math.abs(j - 4)) === 0);
            break;
          case 6:
            mark = i < 4 !== j < 4;
            break;
          case 7:
            mark = j === Math.abs(i - 4) || j === Math.abs(i - 4) + 1;
            break;
          case 8:
            mark = (i + j) % 5 === 0;
            break;
          case 9:
            mark = j === [2, 2, 3, 4, 5, 5, 4, 3][i];
            break;
        }
        if (mark) dot(x + a, y + b, trim);
      }
    r(x, y + h - 1, w, 1, shade);
  }
  function aureole(x, y, size, colour = gold) {
    g.save();
    for (const level of [1, 0.7, 0.4]) {
      g.globalAlpha = level * 0.2;
      oval(x, y, Math.round(size * level), Math.round(size * level), colour);
    }
    g.restore();
  }
  return { r, dot, box, line, oval, gem, shadow, sprig, tile, aureole };
}

// Surface decorations use a bottom-centre anchor. The largest is 9 px
// wide, smaller than a person's head. No freestanding food on the floor.
export function ornament(t, name, x, y, accent = inks.jade, on = true) {
  const { r, dot, box, gem, line, oval, aureole } = t;
  const {
    ink,
    oak,
    sand,
    glint,
    cream,
    grey,
    water,
    sea,
    green,
    pine,
    gold,
    shade,
    rust,
    red,
    leaf,
  } = inks;
  const jar = (colour, w = 3) => {
    r(x - 1, y - 7, 3, 3, ink);
    box(x - w, y - 5, 2 * w + 1, 5, colour);
    dot(x - w + 1, y - 3, glint);
  };
  const tray = () => {
    r(x - 3, y - 1, 7, 1, ink);
    r(x - 4, y - 2, 9, 1, sand);
    r(x - 4, y - 3, 9, 1, cream);
  };
  switch (name) {
    case 'Book':
      box(x - 4, y - 6, 9, 6, glint);
      r(x, y - 5, 1, 4, oak);
      r(x + 2, y - 4, 1, 3, accent);
      dot(x - 2, y - 4, grey);
      break;
    case 'Letter':
      box(x - 3, y - 5, 7, 5, cream);
      r(x - 2, y - 4, 5, 1, grey);
      dot(x, y - 3, red);
      break;
    case 'Ink pot':
      box(x - 2, y - 4, 5, 4, accent);
      line(x, y - 4, x + 3, y - 8, ink);
      r(x + 2, y - 8, 2, 2, glint);
      break;
    case 'Scroll':
      box(x - 4, y - 5, 9, 5, cream);
      r(x - 1, y - 5, 2, 5, rust);
      break;
    case 'Teacup':
      r(x + 1, y - 4, 3, 3, oak);
      box(x - 3, y - 5, 6, 5, cream);
      r(x - 2, y - 4, 4, 1, rust);
      break;
    case 'Coffee pot':
    case 'Teapot':
      r(x + 2, y - 6, 3, 5, ink);
      r(x + 3, y - 5, 1, 3, sand);
      line(x - 4, y - 6, x - 1, y - 3, ink);
      jar(name === 'Teapot' ? accent : oak, 2);
      r(x - 1, y - 7, 3, 1, gold);
      break;
    case 'Water jug':
    case 'Honey jar':
    case 'Blue vase':
    case 'Glass flask':
      jar({ 'Water jug': sand, 'Honey jar': gold, 'Blue vase': sea, 'Glass flask': water }[name]);
      r(x - 2, y - 8, 5, 2, ink);
      r(x - 2, y - 3, 5, 1, cream);
      break;
    case 'Date plate':
    case 'Fruit bowl':
    case 'Pebble tray':
      tray();
      for (let i = -1; i <= 1; i++)
        gem(
          x + i * 2,
          y - 5 + Math.abs(i),
          name === 'Date plate' ? oak : name === 'Fruit bowl' ? [green, rust, gold][i + 1] : grey
        );
      break;
    case 'Loaf':
      oval(x, y - 3, 4, 2, ink);
      oval(x, y - 3, 3, 1, sand);
      r(x - 2, y - 4, 1, 2, cream);
      r(x + 1, y - 4, 1, 2, cream);
      break;
    case 'Blossom':
    case 'Leaf pot':
    case 'Cut roses':
      box(x - 2, y - 4, 5, 4, accent);
      r(x, y - 7, 1, 4, pine);
      r(x - 2, y - 6, 5, 1, leaf);
      gem(x, y - 8, name === 'Leaf pot' ? green : name === 'Cut roses' ? red : gold);
      dot(x, y - 8, cream);
      if (name === 'Cut roses') gem(x + 2, y - 6, rust);
      break;
    case 'Candle':
    case 'Lantern':
      if (on) aureole(x, y - 6, 9);
      if (name === 'Lantern') {
        box(x - 2, y - 7, 5, 7, on ? gold : grey);
        r(x - 1, y - 8, 3, 1, ink);
      } else {
        r(x - 2, y - 1, 5, 1, ink);
        r(x - 1, y - 6, 3, 5, cream);
      }
      if (on) {
        gem(x, y - 7, gold);
        dot(x, y - 7, glint);
      }
      break;
    case 'Thread':
      box(x - 2, y - 6, 5, 6, accent);
      r(x - 3, y - 6, 7, 1, oak);
      r(x - 3, y - 1, 7, 1, oak);
      break;
    case 'Cloth roll':
      box(x - 4, y - 6, 9, 6, accent);
      r(x - 2, y - 4, 6, 1, cream);
      r(x + 2, y - 5, 1, 4, shade);
      break;
    case 'Spice box':
      box(x - 4, y - 5, 9, 5, oak);
      r(x - 3, y - 4, 7, 1, gold);
      dot(x, y - 2, cream);
      break;
    case 'Shell':
      oval(x, y - 3, 3, 2, cream);
      r(x - 2, y - 1, 5, 1, sand);
      r(x, y - 5, 1, 4, shade);
      break;
  }
}
