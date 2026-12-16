import { art, prior, surface } from './blockArt.mjs';
import { finish, save, place } from './estateProof.mjs';
import {
  quarter,
  streetFloor,
  streetLife,
  streetLight,
} from '../../../src/revamp/life/streetArt.js';
import { newFarm } from '../../../src/revamp/life/farm.js';
import { pieceName, designByShape, findPiece } from '../../../src/revamp/life/furnishings.js';
import { orderId } from '../../../src/revamp/life/joinery.js';
import { plotH } from '../../../src/revamp/life/streetMap.js';
if (!process.env.GOGO_ESTATE_PROOF) throw Error('Choose a proof directory with GOGO_ESTATE_PROOF.');
function crop(g, x, y, w, h) {
  const out = surface(w, h);
  for (let j = 0; j < h; j++) {
    const at = ((y + j) * g.width + x) * 4;
    out.sheet.set(g.sheet.subarray(at, at + 4 * w), j * w * 4);
  }
  return out;
}
function compare(a, b) {
  const x = surface(b.width, b.height);
  x.fillRect(0, 0, x.width, x.height);
  for (let j = 0; j < a.height; j++)
    x.sheet.set(
      a.sheet.subarray(j * a.width * 4, (j + 1) * a.width * 4),
      ((j + Math.floor((b.height - a.height) / 2)) * b.width +
        Math.floor((b.width - a.width) / 2)) *
        4
    );
  return x;
}
function study(area, day, clock, tag) {
  const farm = newFarm(),
    old = prior(farm, area);
  farm.day = day;
  farm.light = clock;
  const lots = farm[area];
  lots[0].porch = { item: pieceName(designByShape.Hammock.s, 1, 9) };
  lots[1].porch = { item: pieceName(orderId(23, 5, 5), 3, 11) };
  lots[3].porch = { item: pieceName(orderId(5, 1, 2), 1, 6) };
  lots[4].paving = 1;
  lots[5].paving = 5;
  lots[5].porch = { item: pieceName(orderId(25, 2, 5), 4, 12) };
  lots[6].paving = 4;
  lots[7].paving = 2;
  lots[7].porch = { item: pieceName(orderId(9, 2, 4), 7, 11) };
  const map = quarter(farm, area),
    g = surface(map.w, map.h),
    person = { x: 256, y: 128, row: 0, dir: 'up' };
  streetFloor(g, map, art);
  streetLife(g, map, art, 1820, person);
  streetLight(g, map);
  const things = [place('Visitor', 'player', person.x - 8, person.y - 24, 16, 24)];
  for (const b of map.lots) {
    things.push(place(b.id || 'Common', 'lot', b.west, b.north, b.w, b.h));
    things.push(place('Window box', 'garden', b.lampX - 12, b.base - 8, 24, 20));
    things.push(place('Lantern', 'light', b.lampX - b.pivot * 4 - 5, b.base - 24, 10, 32));
    if (b.cell?.porch)
      things.push(
        place(
          findPiece(b.cell.porch.item).shape,
          'furniture',
          b.porchX - 24,
          b.base - 32,
          48,
          48,
          '48px furniture canvas'
        )
      );
    if (b.host)
      things.push(
        place(
          b.host.name,
          'neighbour',
          b.cx + b.pivot * 16 - 8,
          b.base -
            (map.weather === 'Rain' || map.weather === 'Heat' || map.light === 'Night' ? 18 : 4),
          16,
          24
        )
      );
  }
  for (let i = 0; i < map.rows; i++)
    things.push(place('Canal bridge', 'road', 296, i * plotH + 105, 48, 34));
  save(tag + '-whole', [g], 1, 2, things);
  if (clock === 'Noon') {
    save(area + '-before', [old.g], 1, 2, old.things);
    save(tag + '-comparison', [compare(old.g, g), g], 2, 1, things);
  }
  for (const [name, w, h] of [
    ['phone', 352, 208],
    ['laptop', 480, 304],
    ['desktop', 640, 384],
  ]) {
    const x = Math.max(0, 272 - w / 2),
      y = 0;
    const visible = things.filter(
      (t) => t.x * 16 < x + w && t.y * 16 < y + h && (t.x + t.w) * 16 > x && (t.y + t.h) * 16 > y
    );
    const image = crop(g, x, y, w, h);
    save(tag + '-' + name, [image], 1, 1, visible, [x / 16, y / 16]);
    save(tag + '-' + name + '-4x', [image], 1, 4, visible, [x / 16, y / 16]);
  }
}
study('Village', 1, 'Noon', 'village');
study('Village', 2, 'Night', 'lamplight');
study('Town', 15, 'Noon', 'town');
study('Town', 22, 'Dusk', 'evening');
finish();
