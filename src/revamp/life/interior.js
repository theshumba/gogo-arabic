import { inks, tools, ornament, swatch } from './pixels.js';
import { textile } from './annexTiles.js';
import { byRecipe } from './catalog.js';
import { drawPiece } from './fittings.js';
import { supports } from './suites.js';
import { wallPieces, styling, wallHeight, designFor, findPiece } from './furnishings.js';

const {
  ink,
  oak,
  ochre,
  sand,
  edge,
  cream,
  glint,
  gold,
  rust,
  night,
  stone,
  limestone,
  leaf,
  pine,
  jade,
  sea,
  light,
  shade,
  deepShade,
} = inks;
const wallGlaze = '#f8d89eab',
  floorGlaze = '#e1a67148';
export const lightLevels = {
  Dawn: { sky: '#f5b18c', haze: '#f9886524', ray: '#ffd28942', glass: '#ffd491' },
  Noon: { sky: '#96d8de', haze: null, ray: '#ffea9c35', glass: '#c8ede6' },
  Dusk: { sky: '#ca6975', haze: '#6a294932', ray: '#ffbd8039', glass: '#fb996f' },
  Night: { sky: '#303d76', haze: '#25175e63', ray: '#a4bbfe20', glass: '#7096e9' },
};
function wallArt(t, x, name, style, clock, ribbons) {
  const { r, dot, box, line, oval, gem, sprig, tile, aureole } = t;
  const { sky, ray, glass } = lightLevels[clock];
  const colour = swatch(style.wallpaper);
  if (name === 'Bare') return;
  if (name === 'Window' || name === 'Shutters' || name === 'Lattice') {
    const width = name === 'Shutters' ? 20 : 26;
    const start = x - width / 2;
    box(start - 2, 18, width + 4, 20, oak);
    oval(x, 19, width / 2 + 1, 10, ink);
    oval(x, 20, width / 2, 10, oak);
    oval(x, 20, width / 2 - 2, 8, sky);
    r(start + 2, 20, width - 4, 16, sky);
    r(start + 2, 27, width - 4, 8, glass);
    if (clock === 'Night') {
      gem(x + 5, 17, cream);
      dot(x - 5, 21, gold);
    } else if (name !== 'Lattice') {
      r(x - 7, 19, 5, 2, glint);
      r(x + 5, 30, 4, 1, glint);
    }
    const spacing = name === 'Lattice' ? 4 : width / 2;
    for (let u = start + spacing; u < start + width - 1; u += spacing) r(u - 1, 12, 2, 24, edge);
    r(start + 1, 24, width - 2, 2, edge);
    box(start - 4, 35, width + 8, 5, sand);
    if (name === 'Shutters') {
      for (const offset of [-19, 10]) {
        box(x + offset, 19, 9, 17, colour);
        for (let j = 0; j < 4; j++) r(x + offset + 2, 22 + 3 * j, 5, 1, ink);
      }
    }
    if (name !== 'Lattice') {
      for (let j = 0; j < (clock === 'Dusk' ? 101 : 62); j++) {
        const a = start + 1 + Math.floor(j * (clock === 'Dawn' ? 0.58 : 0.26));
        r(a, wallHeight + j, width / 2 - 2, 1, ray);
        r(a + width / 2 + 1, wallHeight + j, width / 2 - 2, 1, ray);
      }
    }
  } else if (name === 'Lantern') {
    box(x - 2, 10, 4, 12, oak);
    box(x - 4, 16, 8, 4, sand);
    r(x, 19, 1, 4, ink);
    box(x - 5, 21, 10, 11, gold);
    r(x - 3, 23, 4, 7, glint);
    r(x, 22, 1, 9, rust);
    box(x - 3, 31, 6, 3, edge);
    aureole(x, 26, 14);
  } else if (name === 'Hanging basket') {
    r(x - 1, 8, 2, 10, edge);
    line(x, 13, x - 8, 26, edge);
    line(x, 13, x + 8, 26, edge);
    box(x - 7, 26, 14, 7, ochre);
    box(x - 9, 24, 18, 4, cream);
    sprig(x - 4, 25, 7);
    sprig(x + 2, 25, 8);
    for (const u of [-6, 0, 6]) gem(x + u, 21, rust);
    r(x + 8, 25, 1, 11, pine);
    gem(x + 8, 31, leaf);
    gem(x + 8, 36, leaf);
  } else if (name === 'Kitchen ribbons') {
    box(x - 17, 14, 34, 5, oak);
    const medals = Object.values(ribbons || {})
      .sort((a, b) => b - a)
      .slice(0, 3);
    for (let j = 0; j < 3; j++) dot(x + 10 * j - 10, 16, gold);
    medals.forEach((v, k) => {
      const dx = x + 10 * k - 10;
      for (const d of [-1, 1]) {
        r(dx + d * 2 - 1, 17, 3, 16, night);
        r(dx + d * 2 - 1, 18, 3, 13, [jade, rust, sea][k]);
      }
      oval(dx, 23, 5, 5, ink);
      oval(dx, 23, 4, 4, [ochre, ochre, limestone, gold][v]);
      gem(dx, 22, glint);
    });
  } else if (name === 'Clock') {
    box(x - 6, 18, 12, 17, oak);
    r(x, 24, 1, 6, gold);
    gem(x, 31, gold);
    oval(x, 20, 9, 9, ink);
    oval(x, 20, 8, 8, oak);
    oval(x, 20, 6, 6, cream);
    for (let j = 0; j < 12; j++)
      dot(x + 5 * Math.cos((j * Math.PI) / 6), 20 + 5 * Math.sin((j * Math.PI) / 6), edge);
    line(x, 20, x + 2, 18, ink);
    line(x, 20, x - 4, 19, ink);
  } else if (name === 'Tiled shelf') {
    box(x - 14, 27, 28, 5, oak);
    box(x - 11, 31, 4, 4, ochre);
    box(x + 7, 31, 4, 4, ochre);
    ornament(t, 'Blue vase', x - 8, 28);
    ornament(t, 'Teapot', x, 28, colour);
    ornament(t, 'Honey jar', x + 8, 28);
  } else if (name === 'Wall carpet') {
    box(x - 15, 12, 30, 3, oak);
    box(x - 12, 13, 24, 20, edge);
    tile(x - 11, 14, 22, 18, style.wall, colour);
    for (let u = -10; u < 11; u += 3) r(x + u, 32, 1, 4, gold);
  } else {
    box(x - 16, 13, 32, 22, oak);
    box(x - 14, 15, 28, 18, sand, edge);
    const moon = name === 'Moon print';
    r(x - 12, 17, 24, 14, moon ? night : name === 'Palm print' ? cream : rust);
    oval(x + 5, 21, 3, 3, moon ? glint : gold);
    r(x - 12, 26, 24, 5, moon ? sea : ochre);
    line(x - 8, 28, x + 7, 28, light);
    if (name === 'Palm print') {
      r(x - 4, 22, 2, 8, edge);
      for (let j = -2; j <= 2; j++) line(x - 3, 21, x - 3 + j * 4, 20 + j * j, leaf);
      r(x - 7, 20, 9, 2, pine);
    } else {
      line(x - 12, 26, x - 5, 21, ink);
      line(x - 5, 21, x + 2, 26, ink);
      r(x - 12, 27, 24, 1, cream);
    }
  }
}
function floor(g, t, w, h, style) {
  const { r, dot, line, gem } = t;
  const tone = swatch(style.floor);
  g.save();
  g.beginPath();
  g.rect(0, wallHeight, w, h - wallHeight);
  g.clip();
  if (style.ground < 2) {
    for (let j = 0; j < Math.ceil(h / 10); j++) {
      const y = wallHeight + j * 10;
      for (let x = -(j % 2) * 19; x < w; x += 38) {
        r(x, y, 38, 10, edge);
        r(x, y, 37, 9, tone);
        r(x, y, 37, 9, floorGlaze);
        r(x, y, 37, 1, sand);
        r(x + 1, y + 2, 1, 6, shade);
        const start = 6 + ((Math.abs(x) + j) % 13);
        r(x + start, y + 3, 12, 1, shade);
        r(x + start + 5, y + 4, 4, 1, shade);
        dot(x + start + 3, y + 5, shade);
        if ((j + x) % 3 === 1) r(x, y, 37, 9, shade);
        if (style.ground) r(x, y + 8, 37, 1, ochre);
      }
    }
  } else if (style.ground === 5) {
    r(0, wallHeight, w, h, tone);
    for (let y = wallHeight - 16; y < h; y += 8)
      for (let x = 0; x < w; x += 28) {
        line(x, y, x + 14, y + 9, edge);
        line(x + 14, y + 9, x + 28, y, edge);
        line(x, y + 1, x + 14, y + 10, sand);
        line(x + 14, y + 10, x + 28, y + 1, sand);
      }
  } else {
    const tileSize = style.ground === 4 ? 24 : 16;
    for (let y = wallHeight; y < h; y += tileSize)
      for (let x = style.ground === 4 && y % 48 ? -12 : 0; x < w; x += tileSize) {
        const alt = (x + y) % 32 === 0;
        const colour = style.ground === 3 && alt ? limestone : tone;
        r(x, y, tileSize, tileSize, style.ground === 4 ? stone : edge);
        r(x + 1, y + 1, tileSize - 1, tileSize - 1, colour);
        if (style.ground === 2) r(x + 1, y + 1, tileSize - 1, tileSize - 1, wallGlaze);
        r(x + 2, y + 1, tileSize - 2, 1, cream);
        r(x + 1, y + 2, 1, tileSize - 2, shade);
        if (style.ground === 2) {
          for (const dx of [0, 1])
            for (const dy of [0, 1]) line(x + dx * 16, y + 8, x + 8, y + dy * 16, sand);
          gem(x + 8, y + 8, alt ? cream : jade);
        } else if (style.ground === 4) {
          r(x + 3, y + 11, 4, 1, shade);
          dot(x + 5, y + 8, shade);
          r(x + 12, y + 6, 5, 1, shade);
        }
      }
  }
  r(0, 48, w, 4, shade);
  r(0, 48, w, 2, deepShade);
  r(0, 48, 3, h, shade);
  r(w - 3, 48, 3, h, shade);
  g.restore();
}
export function drawInterior(g, farm, place, lightMode, { walking = false, layer, onPiece } = {}) {
  const dx = walking ? 64 : 48,
    dy = walking ? 64 : 56;
  const anchorX = walking ? 8 : 0,
    anchorY = walking ? 6 : 0;
  const t = tools(g);
  const { r, box, tile, aureole } = t;
  const { width: w, height: h } = g.canvas;
  const style = styling(farm, place);
  const accent = swatch(style.wallpaper);
  if (layer !== 'light') {
    floor(g, t, w, h, style);
    r(0, 0, w, 48, cream);
    tile(0, 8, w, 32, style.wall, accent, light);
    r(0, 8, w, 32, wallGlaze);
    r(0, 0, w, 8, edge);
    r(0, 1, w, 6, accent);
    r(0, 7, w, 1, gold);
    r(0, 38, w, 10, edge);
    for (let x = 0; x < w; x += 16) {
      box(x, 39, 16, 8, oak, edge);
      r(x + 3, 41, 10, 3, shade);
      r(x + 7, 3, 3, 2, gold);
    }
    for (let k = 0; k < 6; k++)
      wallArt(t, k * dx + dx / 2, wallPieces[style.hang[k]], style, lightMode, farm.ribbons);
    if (farm.privateRoom && farm.textile) textile(t, farm.privateRoom, dx, dy);
    const meal = farm.lastMeal;
    const recipe = meal?.day === farm.day && meal.place === place && byRecipe[meal.name];
    const setting =
      recipe &&
      ({
        Drinks: ['Teacup', recipe.method === 'Coffee' ? 'Coffee pot' : 'Teapot', 'Teacup'],
        Bakery: ['Teacup', 'Loaf', 'Date plate'],
        Dessert: ['Coffee pot', 'Date plate', 'Teacup'],
        Breakfast: ['Loaf', 'Honey jar', 'Teacup'],
        Preserves: ['Loaf', 'Honey jar', 'Fruit bowl'],
      }[recipe.category] || ['Water jug', 'Fruit bowl', 'Loaf']);
    for (const [position, cell] of Object.entries(farm[place])) {
      const x = (position % 6) * dx + anchorX,
        y = 48 + Math.floor(position / 6) * dy + anchorY;
      const furnished = setting && +position === meal.i ? { ...cell, decor: setting } : cell;
      if (onPiece) onPiece(furnished, x, y, +position);
      else {
        g.save();
        g.translate(x, y);
        drawPiece(g, furnished);
        g.restore();
      }
    }
  }
  if (layer === 'room') return;
  const sky = lightLevels[lightMode];
  if (sky.haze) {
    r(0, 0, w, h, sky.haze);
    for (const [pos, cell] of Object.entries(farm[place])) {
      if (!cell.off && cell.decor?.some((it) => it === 'Lantern' || it === 'Candle')) {
        const slot = cell.decor.findIndex((it) => it === 'Lantern' || it === 'Candle');
        const offset = cell.decor.length === 1 ? 0 : -10 + (slot / (cell.decor.length - 1)) * 20;
        aureole((pos % 6) * dx + dx / 2 + offset, 48 + anchorY + Math.floor(pos / 6) * dy + 18, 11);
      }
    }
    for (let k = 0; k < 6; k++)
      if (wallPieces[style.hang[k]] === 'Lantern') aureole(k * dx + dx / 2, 26, 24);
    for (const [pos, cell] of Object.entries(farm[place])) {
      const piece = findPiece(cell.item);
      if (!piece || cell.off) continue;
      const model = designFor(piece.s);
      if (
        supports(model, 'light') ||
        cell.decor?.includes('Lantern') ||
        cell.decor?.includes('Candle') ||
        ['oven', 'breadoven', 'kiln', 'stove', 'hob', 'kettle', 'furnace', 'simmer'].includes(
          model.model
        )
      ) {
        aureole((pos % 6) * dx + dx / 2, 48 + anchorY + Math.floor(pos / 6) * dy + 24, 34);
      }
    }
  }
}
