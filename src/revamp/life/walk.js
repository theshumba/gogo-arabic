import {
  spaces,
  seedBank,
  findPiece,
  designFor,
  interior,
  outdoors,
  wallHeight,
} from './catalog.js';
import { flowers, livestock, forageAt, growth } from './gardens.js';
import { inks } from './pixels.js';
import { describe } from './workshop.js';
import { ready, yieldOf } from './farm.js';
import { draw as tailor } from '../character/tailor.js';
import { frameRect } from '../shell/looks.js';

export const directions = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowRight: 'right',
  ArrowLeft: 'left',
  KeyW: 'up',
  KeyS: 'down',
  KeyD: 'right',
  KeyA: 'left',
};
export function neighbour(place, index, dir) {
  const [cols, rows] = spaces[place];
  if (dir === 'up' && index >= cols) return index - cols;
  if (dir === 'down' && index < cols * (rows - 1)) return index + cols;
  if (dir === 'left' && index % cols > 0) return index - 1;
  if (dir === 'right' && index % cols < cols - 1) return index + 1;
  return index;
}

// Each plot opens onto the path immediately below it. Go around the edge of
// the beds or houses to change rows, including when every plot is occupied.
export function doorstep(place, i) {
  const [cols, , w, h] = spaces[place];
  return {
    x: ((i % cols) + 0.5) * w,
    y: (interior(place) ? wallHeight : 0) + (1 + Math.floor(i / cols)) * h - (w === 96 ? 6 : 2),
  };
}
export function pathTo(place, from, to) {
  const [cols, , w] = spaces[place];
  const a = doorstep(place, from),
    b = doorstep(place, to);
  const legs = [];
  let { x, y } = a;
  const leg = (tx, ty) => {
    if (tx === x && ty === y) return;
    const dir = tx < x ? 'left' : tx > x ? 'right' : ty > y ? 'down' : 'up';
    const distance = Math.abs(tx - x) + Math.abs(ty - y);
    legs.push({ x, y, dx: tx - x, dy: ty - y, dir, duration: (distance / 16) * (8000 / 60) });
    x = tx;
    y = ty;
  };
  if (a.y !== b.y) {
    const lane = a.x + ((a.x < b.x || (a.x === b.x && from % cols === 0) ? 1 : -1) * w) / 2;
    leg(lane, y);
    leg(lane, b.y);
  }
  leg(b.x, b.y);
  return legs;
}
export function walkFrame(legs, elapsed) {
  let remaining = elapsed;
  for (const leg of legs) {
    if (remaining < leg.duration) {
      const t = remaining / leg.duration;
      return {
        x: Math.round(leg.x + leg.dx * t),
        y: Math.round(leg.y + leg.dy * t),
        dir: leg.dir,
        step: Math.floor(elapsed / 80) % 4,
      };
    }
    remaining -= leg.duration;
  }
  return null;
}

export function drawWalker(canvas, art, row, { x, y, dir = 'down', step = 0 }, fit = null) {
  if (!art.people) return;
  const g = canvas.getContext('2d');
  const f = frameRect(row, dir, step);
  g.save();
  g.globalAlpha = 0.24;
  g.fillStyle = 'black';
  g.fillRect(x - 6, y - 2, 12, 2);
  g.restore();
  if (fit) tailor(g, fit, x - 8, y - 24, dir, step, step ? 'walk' : 'idle');
  else g.drawImage(art.people, f.x, f.y, f.w, f.h, x - 8, y - 24, 16, 24);
}

const stops = {
  House: 'Home',
  Farmhouse: 'Home',
  'Garden hut': 'Garden',
  Stable: 'Pasture',
  'Tool shed': 'Workshop',
  Market: 'Market',
  'Fruit stall': 'Market',
  'Honey stall': 'Market',
  'Cloth stall': 'Market',
  'Spice shop': 'Market',
  'Tool shop': 'Market',
  'Date store': 'Market',
  Bakery: 'Kitchen',
  'Farm kitchen': 'Kitchen',
};
const routes = {
  sleep: { label: 'Rest until tomorrow', action: { type: 'day' } },
  rest: { label: 'Settle in', relax: true },
  read: { label: 'Read a garden word', read: true },
  dress: { label: 'Try on clothes', dress: true },
  food: { label: 'Check the pantry', tab: 'Kitchen', section: 'Pantry' },
  serve: { label: 'Set the table', tab: 'Kitchen', section: 'Serve' },
  tea: { label: 'Prepare a drink', tab: 'Kitchen', section: 'Drinks' },
  cook: { label: 'Open cookbook', tab: 'Kitchen', section: 'Cookbook' },
  bake: { label: 'Choose a bake', tab: 'Kitchen', section: 'Bakery' },
  water: { label: 'Water all beds', action: { type: 'water' } },
  pack: { label: 'See stored furniture', tab: 'Workshop', section: 'Stored' },
  craft: { label: 'Make furniture', tab: 'Workshop', section: 'Furniture' },
  sell: { label: 'Visit the market', tab: 'Market' },
  journey: { label: 'Visit village', tab: 'Village' },
  album: { label: 'Open collections', tab: 'Workshop', section: 'Collections' },
  seeds: { label: 'Tend kitchen beds', tab: 'Garden' },
  garden: { label: 'Follow the foraging path', tab: 'Wilds' },
  ranch: { label: 'Visit the ranch', tab: 'Pasture' },
  bees: { label: 'Visit the bee garden', tab: 'Apiary' },
  store: { label: 'Check materials', tab: 'Workshop', section: 'Materials' },
  palette: { label: 'Choose a finish', finish: true },
  decorate: { label: 'Decorate the top', edit: true },
  ornament: { label: 'Play word pairs', tab: 'Games', section: 'Word pairs' },
};
export function visit(farm, place, index, perks, slot) {
  const c = farm[place][index];
  const edit = { label: 'Edit this plot', edit: true };
  if (place === 'Wilds') {
    const source = forageAt(c, farm.day);
    if (!source) return { label: 'Take a quiet break', relax: true };
    return source.taken
      ? { label: 'Gathered today', disabled: true, note: 'Come back tomorrow.' }
      : { label: 'Gather ' + describe(source.reward), action: { type: 'forage' } };
  }
  if (!c)
    return {
      ...edit,
      label: interior(place)
        ? 'Furnish here'
        : outdoors(place)
          ? 'Plant or build here'
          : 'Build here',
    };
  if (c.crop)
    return {
      label: ready(c)
        ? 'Harvest ' + yieldOf(c, farm.day, perks)
        : c.pest
          ? 'Remove pests and water'
          : 'Water this plot',
      action: { type: 'care' },
      note: ready(c) ? 'Ready to pick' : seedBank[c.crop].days - c.age + ' growth left',
    };
  if (c.output) return { label: 'Collect × ' + c.output, action: { type: 'care' } };
  const id = c.item;
  if (livestock[id]) {
    if (!c.fed && !(id !== 'Hen' && growth(farm, index, place).graze))
      return { label: 'Feed 1 wheat', action: { type: 'care' } };
    return c.brushed !== farm.day
      ? { label: 'Groom', action: { type: 'brush' } }
      : { ...edit, note: 'Fed and groomed today.' };
  }
  if (['Well', 'Fountain', 'Irrigation', 'Rain barrel'].includes(id)) return routes.water;
  if (id === 'Hive' && c.brushed !== farm.day)
    return { label: 'Tend the hive', action: { type: 'brush' } };
  if (flowers[id] && c.gathered !== farm.day)
    return { label: 'Gather petals', action: { type: 'snip' } };
  if (stops[id]) return { label: 'Visit ' + stops[id], tab: stops[id] };
  if (['Date palm', 'Fruit tree'].includes(id)) {
    const name = id === 'Date palm' ? 'Date' : 'Apple';
    return farm.picked[name] === farm.day
      ? { ...edit, note: 'Picked today. Fresh fruit tomorrow.' }
      : { label: 'Pick one ' + name.toLowerCase(), action: { type: 'pick' } };
  }
  if (id === 'Weaving room' || id === 'Laundry') return routes.dress;
  if (['Orchard', 'Hive', 'Compost bin', 'Greenhouse', 'Worm bed'].includes(id))
    return routes.sleep;
  const piece = findPiece(id);
  if (!piece) return edit;
  const design = designFor(piece.s);
  const part = design.main && ['main', 'left', 'right'].includes(slot) ? design[slot] : design;
  const { use } = part;
  if (use === 'light')
    return { label: c.off ? 'Light up' : 'Put out light', action: { type: 'switch' } };
  if (['herb', 'fruit', 'petals'].includes(use))
    return { label: 'Gather ' + use, action: { type: 'trim', slot } };
  if (routes[use]) return routes[use];
  return { label: 'Work at the ' + use.toLowerCase(), tab: 'Workshop', section: use };
}

// Front-facing resting pose. The pillow covers the lower part of the
// sprite under a quilt. Seat cushions take the same 16 px figure as a walk.
export function restPose(canvas, art, row, place, index, cell, fit = null) {
  const piece = findPiece(cell?.item);
  if (!piece || !art.people) return false;
  const { group, use, model } = designFor(piece.s);
  if (!['sleep', 'rest', 'tea', 'serve'].includes(use)) return false;
  const g = canvas.getContext('2d');
  const frame = frameRect(row, 'down', 0);
  const { x, y } = doorstep(place, index);
  g.save();
  if (use === 'serve' || use === 'tea') {
    // Sit facing the tray, with the upper back in front of the table edge.
    const turned = frameRect(row, 'up', 0);
    g.fillStyle = inks.shade;
    g.fillRect(x - 7, y - 3, 14, 3);
    if (fit) tailor(g, fit, x - 8, y - 22, 'up', 0, 'idle');
    else g.drawImage(art.people, turned.x, turned.y, 16, 21, x - 8, y - 22, 16, 21);
    g.restore();
    return true;
  }
  g.translate(x, y - 30);
  if (group === 'Beds' || group === 'Textiles') g.rotate(((cell.turn || 0) * Math.PI) / 2);
  const top = use === 'sleep' ? -15 : model === 'hammock' ? -14 : group === 'Textiles' ? -10 : -9;
  const height = use === 'sleep' ? 12 : 21;
  if (fit) {
    g.beginPath();
    g.rect(-10, top, 20, height);
    g.clip();
    tailor(g, fit, -8, top);
  } else g.drawImage(art.people, frame.x, frame.y, 16, height, -8, top, 16, height);
  g.restore();
  return true;
}
