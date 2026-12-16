// Indoors shares the lane's index stride. A 20x12 window has its own
// collision set, so no route can escape to a street behind the wall.
import { neighbours } from './town.js';
import { tile, xy, stride, path } from './lane.js';
import { partner, record } from './society.js';

export const roomSize = { width: 20, height: 12 };
export const arrival = tile(9, 10);
export const crafts = {
  Baker: ['Brick oven', 'furn', 'Bread board', 'khubz', 'Loaf'],
  Weaver: ['Floor loom', 'nawl', 'Weaving table', 'makkuk', 'Scroll'],
  Courier: ['Mail pigeonholes', 'palaceChanceryMail', 'Dispatch desk', 'risala', 'Letter'],
  Gardener: ['Glass cabinet', 'nabta', 'Planting bench', 'zahra', 'Leaf pot'],
  Bookbinder: ['Binding press', 'kitab', 'Binding bench', 'kitab', 'Book'],
  Potter: ['Tile kiln', 'tin', 'Turning wheel', 'jarra', 'Blue vase'],
  Beekeeper: ['Honey cabinet', 'asal', 'Packing bench', 'asal', 'Honey jar'],
  Carpenter: ['Timber rack', 'lawh', 'Joinery bench', 'lawh', 'Pebble tray'],
  'Tea seller': ['Tea stove', 'shay', 'Tea counter', 'shay', 'Teapot'],
  Dyer: ['Drying frame', 'qumash', 'Dye basin', 'sibgh', 'Cut roses'],
};
export function roomFor(s, id = s.id) {
  const host = neighbours[id];
  if (!host) return null;
  const history = record(s, id).studio || {};
  const season = Math.floor(s.day / 7) % 4;
  const caller =
    Number.isInteger(history.guest) && neighbours[history.guest] && history.guest !== id
      ? history.guest
      : partner(id, (s.day + id) % 2);
  const reverse = (Math.floor(id / 10) + host.lane) % 2 === 1;
  const plan = (id + Math.floor(id / 10) + 2 * host.lane) % 4;
  const craft = crafts[host.job];
  const nodes = [],
    open = new Set();
  for (let y = 4; y < 11; y++) for (let x = 1; x < 19; x++) open.add(tile(x, y));
  function put(key, title, word, x, y, w = 1, h = 1, drawHeight = 1) {
    if (reverse) x = roomSize.width - x - w;
    const pos = tile(x + Math.floor(w / 2), y);
    const item = { key, title, word, x, y, w, h, drawHeight, pos };
    nodes.push(item);
    for (let xx = x; xx < x + w; xx++)
      for (let yy = y - h + 1; yy <= y; yy++) open.delete(tile(xx, yy));
    return item;
  }
  put('stock', 'Supplies', 'sunduq', 1, 3, 3, 1, 3);
  put('craft', craft[0], craft[1], 5, 3, 3, 1, 3);
  put('window', 'Window garden', 'nabta', 9, 3, 2, 1, 3);
  put('book', 'Family shelf', 'kitab', 12, 3, 3, 1, 3);
  put('post', 'Letter box', 'risala', 16, 3, 3, 1, 2);
  const left = plan === 2 ? 3 : plan === 1 ? 5 : 4;
  const right = plan === 3 ? 14 : plan === 1 ? 12 : 13;
  put('bench', craft[2], craft[3], left, 7, 3, 1, 2);
  put('table', 'Visitor’s table', 'siniyya', right, 7, 3, 1, 2);
  const chair = plan % 2 ? 2 : 1;
  put('seat', 'Window seat', 'maqad', chair, 10, 3, 1, 2);
  put('shelf', 'Finished work', craft[3], 16 - chair, 10, 3, 1, 2);
  put('lamp', 'Reading light', 'misbah', 1, 7, 1, 1, 2);
  put('plant', 'Flower stand', 'zahra', 18, 7, 1, 1, 2);
  const [u, v] = [
    [left + 1, 5],
    [left + 2, 6],
    [left - 1, 5],
  ][s.period];
  put('host', host.name, null, u, v, 1, 1, 1.5);
  const [a, b] = [
    [right + 1, 6],
    [right + 1, 5],
    [right, 6],
  ][s.period];
  put('guest', neighbours[caller].name, null, a, b, 1, 1, 1.5);
  put('exit', 'Door to the lane', 'bab', 9, 11, 2);
  nodes.sort((a, b) => a.y - b.y || a.x - b.x);
  const byKey = Object.fromEntries(nodes.map((n) => [n.key, n]));
  return { nodes, byKey, open, plan, reverse, caller, host, history, season, craft };
}
export function approaches(room, node) {
  if (!node) return [];
  const list = [];
  if (node.y === 3) {
    for (let j = 0; j < node.w; j++) list.push(tile(node.x + j, 4));
  } else {
    for (let j = 0; j < node.w; j++) {
      list.push(tile(node.x + j, node.y + 1));
      list.push(tile(node.x + j, node.y - node.h));
    }
    for (let j = 0; j < node.h; j++) {
      list.push(tile(node.x - 1, node.y - j));
      list.push(tile(node.x + node.w, node.y - j));
    }
  }
  return list.filter((p) => room.open.has(p));
}
export const beside = (room, key, pos) => approaches(room, room.byKey[key]).includes(pos);
export function roomPath(room, from, key) {
  if (typeof key === 'number') return path(room, from, key);
  let route = null;
  for (const p of approaches(room, room.byKey[key])) {
    const candidate = path(room, from, p);
    if (candidate && (!route || candidate.length < route.length)) route = candidate;
  }
  return route;
}
export function hitRoom(room, x, y) {
  const node = room.nodes.findLast(
    (o) => x >= o.x && x < o.x + o.w && y >= o.y + 1 - o.drawHeight && y < o.y + 1
  );
  return node?.key ?? tile(Math.floor(x), Math.floor(y));
}
export function roomDirection(room, position, key) {
  const node = room.byKey[key];
  if (!node) return 'up';
  const [x, y] = xy(position);
  if (y === node.y) return x < node.x ? 'right' : 'left';
  return y < node.y ? 'down' : 'up';
}
export function roomFacing(room, position, dir) {
  const [x, y] = xy(position + stride[dir]);
  return room.nodes.find((o) => y === o.y && x >= o.x && x < o.x + o.w)?.key;
}
