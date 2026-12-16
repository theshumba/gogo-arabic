// A native comparison to the existing Street scene. Recreate its daylight
// paint order directly to keep the study offline and avoid browser startup.
import { readFileSync } from 'node:fs';
import { PNG } from 'playwright-core/lib/utilsBundle';
import { surface } from './blockArt.mjs';
import { place as box, save, finish } from './estateProof.mjs';
import { tools } from '../../../src/revamp/life/pixels.js';
import { neighbours, place } from '../../../src/revamp/town/town.js';
import { drawStall, stallSprites, trayLeft } from '../../../src/revamp/life/shopFront.js';
const art = stallSprites.map((id) =>
  PNG.sync.read(readFileSync('public/assets/opening/' + id + '.png'))
);
const ui = Object.fromEntries(
  [
    ...readFileSync('src/revamp/town/town.css', 'utf8').matchAll(
      /--lane-([a-z]+): (#[0-9a-f]+);/gi
    ),
  ].map((m) => [m[1], m[2]])
);
function current(d) {
  const g = surface(320, 156),
    t = tools(g),
    things = [];
  const { r, oval } = t;
  const person = d.visitor || neighbours[0],
    lane = person.lane,
    day = d.day - 1;
  function draw(i, x, y) {
    const { width: w, height: h } = art[i];
    g.drawImage(art[i], 0, 0, w, h, x, y, w, h);
    things.push(box(stallSprites[i], 'prop', x, y, w, h));
  }
  g.drawImage(art[0], 188, 157, 320, 156, 0, 0, 320, 156);
  for (const [j, x] of [-25, 54, 156, 240].entries()) {
    const type = 1 + ((j + lane) % 3);
    oval(x + 49, 82, 49, 8, ui.shadow);
    draw(type, x, 87 - art[type].height);
  }
  for (const [x, y] of [
    [-5, 86],
    [68, 95],
    [215, 86],
    [283, 85],
    [-15, 146],
    [279, 158],
  ]) {
    oval(x + 24, y, 22, 5, ui.shadow);
    draw(5, x, y - 64);
  }
  for (const x of [99, 151]) {
    oval(x + 22, 98, 24, 5, ui.shadow);
    draw(4, x, 55);
    draw(8, x + 12, 74);
    draw(9, x + 24, 74);
  }
  for (const x of [38, 87, 209, 268]) draw(7, x, 72);
  for (let j = 0; j < 14; j++) {
    draw([10, 9, 8][lane % 3], j * 22 + 9, 138 + (j % 3) * 2);
    if (j % 3 === 0) draw(10, j * 22, 136);
  }
  const s = Math.floor(day / 7) % 4,
    c = [ui.blossom, ui.sky, ui.harvest, ui.water][s];
  for (let x = 0; x < 320; x++) {
    const y = Math.round(6 + 13 * Math.abs(Math.sin((Math.PI * x) / 160)));
    r(x, y, 1, 1, ui.ink);
    if (x % 16 === 8)
      for (let j = 0; j < 5; j++)
        r(x - 4 + j, y + 1 + j * 2, 9 - j * 2, 2, (x + 8) % 32 === 0 ? ui.gold : c);
  }
  if (s === 0 || s === 2)
    for (let j = 0; j < 54; j++)
      r((j * 19 + lane * 9) % 320, 111 + ((j * 31 + lane) % 39), 2, 1, c);
  if (s === 3)
    for (let j = 0; j < 83; j++) {
      const x = (j * 59 + lane) % 320,
        y = (j * 31 + lane) % 156;
      r(x, y, 1, 3, ui.drop);
      r(x - 1, y + 3, 1, 2, ui.drop);
    }
  const location = place(person.id, day, d.period);
  for (let j = 0; j < 4; j++) {
    const group = neighbours
      .filter((n) => n.lane === lane && place(n.id, day, d.period) === j && n !== person)
      .slice(0, 2);
    if (j === location) group.push(person);
    for (const [k, n] of group.entries()) {
      const x = 40 + j * 63 + k * 16,
        y = k === 2 ? 108 : 85 + ((n.id * 7) % 11);
      oval(x + 9, y + 23, 9, 3, ui.shadow);
      g.drawImage(art[6], k === 0 ? 128 : k === 1 ? 64 : 0, n.row * 24, 16, 24, x, y, 16, 24);
      things.push(box(n.name, 'resident', x, y, 16, 24));
      if (n === person) {
        r(x + 4, y - 10, 9, 4, ui.ink);
        r(x + 5, y - 9, 7, 3, ui.gold);
        r(x + 7, y - 6, 3, 2, ui.gold);
      }
    }
  }
  if (d.period === 0) r(0, 0, 320, 156, ui.morning);
  if (d.period === 2) r(0, 0, 320, 156, ui.evening);
  return { g, things };
}
const fixtures = ['weigh', 'bench', 'cool', 'cart'];
const goods = [
  'Carrot',
  'Tomato',
  'Date and milk coffee',
  'Wheat',
  'Onion skillet bread',
  'Honey',
].map((name, i) => ({
  name,
  kind: [2, 4].includes(i) ? 'dishes' : 'crops',
  count: [3, 2, 1, 4, 1, 2][i],
  rate: i % 3,
}));
for (const [j, title] of ['spring', 'summer', 'autumn', 'winter'].entries()) {
  const day = j * 7 + 1,
    id = (((day - 1) * 7) % 25) * 20 + day - 1;
  const vendors = [
    { row: 45, offers: ['Wheat', 'Carrot', 'Potato'] },
    { row: 10, offers: ['Date', 'Honey', 'Milk'] },
  ];
  const d = {
    day,
    period: j === 2 ? 2 : 0,
    market: {
      trays: j === 0 ? goods.slice(0, 1) : goods,
      colour: j,
      fixtures: j === 0 ? [] : fixtures,
      shipments: goods.slice(0, 2),
    },
    visitor: neighbours[id % 500],
    vendors,
    queue: neighbours.slice(17, 22 - j),
    focus: j - 1,
  };
  const previous = current(d),
    g = surface(320, 156);
  drawStall(g, art, d, 1);
  const things = [
    box('Main awning', 'stall', 60, 23, 200, 25),
    box('Service counter', 'shelf', 68, 78, 184, 34),
    box('Counter host', 'resident', 153, 59, 16, 24),
    box(d.visitor.name, 'customer', 153, 114, 16, 24),
    ...vendors.map((v, i) =>
      box('Supply booth', 'stall', 260 * i, 27, 60, 58, v.offers.join(', '))
    ),
    ...Array.from({ length: 6 }, (_, i) =>
      box(d.market.trays[i]?.name || 'Empty tray', 'stock', trayLeft(i), 78, 27, 30)
    ),
  ];
  if (j)
    things.push(
      box('Handcart', 'cart', 6, 109, 50, 28),
      box('Cold cupboard', 'cabinet', 198, 49, 41, 27),
      box('Scale', 'tool', 92, 51, 24, 24),
      box('Bench', 'seat', 262, 94, 55, 18)
    );
  save(title + '-compare', [previous.g, g], 1, 3, [
    ...previous.things,
    ...things.map((v) => ({ ...v, y: v.y + 156 / 16 })),
  ]);
  for (const device of ['phone', 'laptop', 'desktop']) {
    save(title + '-' + device, [g], 1, 1, things);
    save(title + '-' + device + '-4x', [g], 1, 4, things);
  }
}
finish();
