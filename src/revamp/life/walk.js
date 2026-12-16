import { spaces, seedBank } from './catalog.js';
import { ready, yieldOf } from './farm.js';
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
    y: (place === 'Home' ? 35 : 0) + (1 + Math.floor(i / cols)) * h - (w === 96 ? 6 : 2),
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
    legs.push({ x, y, dx: tx - x, dy: ty - y, dir, duration: (distance / w) * 215 });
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

export function drawWalker(canvas, art, row, { x, y, dir = 'down', step = 0 }) {
  if (!art.people) return;
  const g = canvas.getContext('2d');
  const f = frameRect(row, dir, step);
  g.save();
  g.globalAlpha = 0.24;
  g.fillStyle = 'black';
  g.fillRect(x - 6, y - 2, 12, 2);
  g.restore();
  g.drawImage(art.people, f.x, f.y, f.w, f.h, x - 8, y - 24, 16, 24);
}

const stops = {
  House: 'Home',
  Farmhouse: 'Home',
  'Garden hut': 'Garden',
  Stable: 'Garden',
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
export function visit(farm, place, index) {
  const c = farm[place][index];
  const edit = { label: 'Edit this plot', edit: true };
  if (!c)
    return {
      ...edit,
      label:
        place === 'Garden'
          ? 'Plant or build here'
          : place === 'Home'
            ? 'Furnish here'
            : 'Build here',
    };
  if (c.crop) {
    return {
      label: ready(c)
        ? 'Harvest ' + yieldOf(c, farm.day)
        : c.pest
          ? 'Remove pests and water'
          : 'Water this plot',
      action: { type: 'care' },
      note: ready(c) ? 'Ready to pick' : seedBank[c.crop].days - c.age + ' growth left',
    };
  }
  if (c.output) return { label: 'Collect × ' + c.output, action: { type: 'care' } };
  const id = c.item;
  if (['Cow', 'Sheep', 'Hen'].includes(id)) {
    return c.fed
      ? { ...edit, note: 'Fed today. Come back tomorrow.' }
      : { label: 'Feed 1 wheat', action: { type: 'care' } };
  }
  if (['Well', 'Fountain', 'Irrigation'].includes(id))
    return { label: 'Water all beds', action: { type: 'water' } };
  if (stops[id]) return { label: 'Visit ' + stops[id], tab: stops[id] };
  if (['Date palm', 'Fruit tree'].includes(id)) {
    const name = id === 'Date palm' ? 'Date' : 'Apple';
    if (farm.picked?.[name] === farm.day)
      return { ...edit, note: 'Picked today. Fresh fruit tomorrow.' };
    return { label: 'Pick one ' + name.toLowerCase(), action: { type: 'pick' } };
  }
  if (
    /^(Bed|Low bed|Daybed|Hammock|Window seat|Couch|Armchair|Bench|Cushion|Ottoman|Chair|Stool) ·/.test(
      id
    )
  )
    return { label: 'Rest until tomorrow', action: { type: 'day' } };
  if (/^(Dining table|Tea table) ·/.test(id)) return { label: 'Prepare a meal', tab: 'Kitchen' };
  if (/^(Bookcase|Desk|Shelves) ·/.test(id)) return { label: 'Read a garden word', read: true };
  if (/^(Cupboard|Chest|Cabinet|Sideboard) ·/.test(id))
    return { label: 'Check the pantry', tab: 'Kitchen' };
  if (/^Plant stand ·/.test(id)) return { label: 'Water all beds', action: { type: 'water' } };
  if (id === 'Weaving room' || id === 'Laundry' || /^(Dresser|Wardrobe|Screen) ·/.test(id))
    return { label: 'Try on clothes', dress: true };
  if (['Orchard', 'Hive', 'Compost bin', 'Greenhouse'].includes(id))
    return { label: 'Rest until tomorrow', action: { type: 'day' } };
  return edit;
}
