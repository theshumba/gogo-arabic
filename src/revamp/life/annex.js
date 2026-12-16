import { groupRoom } from './workgroups.js';
import { roomPlans, furnish } from './addresses.js';
import { findPiece, designFor, defaultStyles } from './furnishings.js';
import { stopsFor, streets, streetAreas } from './streetMap.js';
import { doors } from './roomMotion.js';
import { byRecipe } from './catalog.js';
import { roomAction } from './rooms.js';
import { studioAction, studioActions, fixedToFloor } from './joineryStore.js';
import { houseCall, sharedMeal } from './tableCall.js';
import { attachedPlate } from './dishLabels.js';
import { offer } from './cooking.js';
import { materialPrices, gain } from './workshop.js';

const valid = (i) => Number.isInteger(i) && i >= 0 && i < 24;
export function planFor(farm, area, site) {
  const address = streets(area) && farm[area]?.[site];
  return address && Object.hasOwn(roomPlans, address.item) ? roomPlans[address.item] : null;
}
export function returnRoom(farm, cell) {
  const room = cell?.inside;
  if (!room) return;
  // Stock fittings stay at their own address. Never lose the player's
  // supplies or their own pieces if the street is redesigned.
  for (const piece of [...Object.values(room.pieces), ...room.locker]) {
    if (!piece.loan) farm.packed.push(piece);
    else
      for (const [material, n] of Object.entries(piece.locker || {}))
        if (Object.hasOwn(materialPrices, material) && Number.isSafeInteger(n) && n > 0)
          gain(farm.materials, material, n);
  }
  delete cell.inside;
}
export function restoreRooms(farm, clean, style) {
  for (const area of streetAreas)
    for (const cell of Object.values(farm[area])) {
      const raw = cell.inside;
      if (!raw || typeof raw !== 'object' || !Object.hasOwn(roomPlans, cell.item)) {
        delete cell.inside;
        continue;
      }
      const room = {
        pieces: {},
        locker: [],
        style: style(raw.style || {}, roomPlans[cell.item].style || defaultStyles.Loft),
      };
      function restore(piece) {
        const value = clean(piece);
        if (!value) return null;
        if (value.loan) {
          value.loan = true;
          value.crafted = false;
        }
        return value;
      }
      for (const [at, obj] of Object.entries(raw.pieces || {})) {
        if (!valid(+at) || String(+at) !== at) continue;
        const value = restore(obj);
        if (value) room.pieces[at] = value;
      }
      if (Array.isArray(raw.locker))
        for (const v of raw.locker) {
          const item = restore(v);
          if (item?.loan) room.locker.push(item);
          else if (item) farm.packed.push(item);
        }
      if (raw.groups === false) room.groups = false;
      if (raw.textile === false) room.textile = false;
      if (
        raw.lastMeal &&
        Object.hasOwn(byRecipe, raw.lastMeal.name) &&
        Number.isSafeInteger(raw.lastMeal.day) &&
        raw.lastMeal.day > 0 &&
        raw.lastMeal.day <= farm.day &&
        valid(raw.lastMeal.i) &&
        room.pieces[raw.lastMeal.i]
      )
        room.lastMeal = {
          name: raw.lastMeal.name,
          day: raw.lastMeal.day,
          i: raw.lastMeal.i,
          ...attachedPlate(raw.lastMeal),
          place: 'Loft',
        };
      cell.inside = room;
    }
  farm.roomNotes = Object.fromEntries(
    Object.entries(farm.roomNotes || {}).filter(
      ([id, n]) =>
        Object.hasOwn(roomPlans, id) &&
        Number.isSafeInteger(n?.day) &&
        n.day > 0 &&
        n.day <= farm.day &&
        Number.isInteger(n.progress) &&
        n.progress >= 0 &&
        n.progress <= 3 &&
        Number.isSafeInteger(n.times) &&
        n.times >= 0
    )
  );
}

export function service(item) {
  if (['Bakery', 'Farm kitchen', 'Spice shop', 'Fruit stall'].includes(item)) return 'Kitchen';
  if (['House', 'Farmhouse', 'Laundry'].includes(item)) return 'Home';
  if (['Fruit tree', 'Date palm'].includes(item)) return 'Orchards';
  if (item === 'Honey stall') return 'Apiary';
  if (item === 'Stable') return 'Pasture';
  if (['Fountain', 'Well', 'Garden hut'].includes(item)) return 'Garden';
  if (['Tool shed', 'Tool shop', 'Weaving room'].includes(item)) return 'Workshop';
  return 'Market';
}
export function roomDoors(area, item) {
  const side = service(item);
  const choices = [side === 'Home' ? 'Garden' : 'Home', area, side];
  return doors('Loft').map((d, n) => ({
    ...d,
    to: choices[n],
    title: n === 1 ? 'Back to ' + area.toLowerCase() : choices[n],
    entry: null,
  }));
}
// The familiar room editor needs one active room and one list of packed
// pieces. Loft is a view slot here. Neither the real guest room, its visitor,
// nor any of its tables are written back from this local projection.
function roomView(farm, room, plan) {
  return {
    ...farm,
    Loft: room.pieces,
    styles: { ...farm.styles, Loft: room.style },
    packed: [...room.locker, ...farm.packed],
    lastMeal: room.lastMeal,
    company: null,
    privateRoom: plan.item,
    textile: room.textile !== false,
  };
}
function samePart(c, target) {
  if (!c) return false;
  const id = findPiece(c.item)?.s;
  if (id === target) return true;
  const next = designFor(id)?.plan;
  return next && next.id === designFor(target)?.plan?.id;
}
export function shiftFor(farm, plan, room) {
  const memory = farm.roomNotes?.[plan.item];
  const progress = memory?.day === farm.day ? memory.progress : 0,
    times = memory?.times || 0;
  const task = plan.work[progress];
  if (!task) return { progress, times, complete: true };
  const label = designFor(task.s).plan?.name || designFor(task.s).shape;
  const target = samePart(room.pieces[task.at], task.s)
    ? String(task.at)
    : Object.keys(room.pieces).find((k) => samePart(room.pieces[k], task.s));
  const held = [...room.locker, ...farm.packed].findIndex((c) => samePart(c, task.s));
  return { progress, times, task, label, at: target === undefined ? null : Number(target), held };
}
// Prefer the nearest copy of a room on the current street, then a door on
// the opposite street. Rebuilding a whole street preserves the word history.
function wordsKnown(memory) {
  if (!memory) return 0;
  if (memory.times) return 3;
  return Math.max(
    memory.progress,
    Number.isInteger(memory.known) && memory.known <= 3 ? memory.known : 0
  );
}
export function helpBook(farm, area, here) {
  const other = area === 'Town' ? 'Village' : 'Town';
  const candidates = stopsFor(farm, area);
  const origin = candidates[here];
  const distance = (b) => Math.abs(origin.entry - b.entry) + Math.abs(origin.lat - b.lat);
  const all = [...candidates.sort((a, b) => distance(a) - distance(b)), ...stopsFor(farm, other)];
  return Object.values(roomPlans).map((plan) => {
    const memory = farm.roomNotes?.[plan.item];
    const completed = memory?.times || 0;
    const progress = memory?.day === farm.day ? memory.progress : 0;
    const door = all.find((b) => b.id === plan.item);
    return {
      plan,
      door,
      completed,
      progress,
      words: plan.work.slice(0, wordsKnown(memory)).map((t) => t.word),
    };
  });
}
export function atAddress(farm, area, site) {
  const plan = planFor(farm, area, site);
  if (!plan) return null;
  const room = farm[area][site].inside || furnish(plan);
  const shift = shiftFor(farm, plan, room);
  const host = stopsFor(farm, area)[site].host;
  const view = roomView(farm, room, plan);
  const meal = room.lastMeal?.day === farm.day && valid(room.lastMeal.i) ? room.lastMeal.i : null;
  const rest = Object.keys(room.pieces).find((i) =>
    ['rest', 'read'].includes(designFor(findPiece(room.pieces[i].item)?.s)?.use)
  );
  const service = shift.at ?? (rest === undefined ? 10 : Number(rest));
  const here = meal ?? (farm.light === 'Night' && rest != null ? Number(rest) : service);
  const guest = { id: host.id, at: here, table: meal, guest: host };
  const cluster = groupRoom(plan, room.pieces, room.groups !== false);
  view.Loft = cluster.pieces;
  view.counters = cluster.groups;
  view.arranged = room.groups !== false;
  view.finished = shift.complete;
  view.privateGuest = guest;
  view.privateExits = roomDoors(area, plan.item);
  view.privateTitle = plan.title;
  return { plan, shift, host, view, guest, exits: view.privateExits };
}
export const annexActions = [
  'help',
  'restoreRoom',
  'textile',
  'arrange',
  'move',
  'serve',
  'clearTable',
  'changeBase',
  'unloadLocker',
  'openLocker',
  'fitMaterial',
  'alterFrame',
  'style',
  'put',
  'unpack',
  'clear',
  'pack',
  'rotate',
  'refit',
  'switch',
  'trim',
  'refinish',
  'decorate',
  'discardPack',
];
export function insideAction(next, { place: area, i: site, op }) {
  const refuse = (msg) => [null, msg];
  const plan = planFor(next, area, site);
  if (!plan || !annexActions.includes(op?.type)) return refuse('Visit an open room first.');
  const cell = next[area][site];
  const room = cell.inside || furnish(plan);
  const { type, i, name } = op;
  if (!valid(i)) return refuse('Choose a space in this room.');
  const view = roomView(next, room, plan),
    c = view.Loft[i];
  const save = (msg) => {
    room.pieces = view.Loft;
    room.locker = view.packed.filter((it) => it.loan);
    next.packed = view.packed.filter((it) => !it.loan);
    if (view.lastMeal?.place === 'Loft' && valid(view.lastMeal.i)) room.lastMeal = view.lastMeal;
    else delete room.lastMeal;
    cell.inside = room;
    return [next, msg];
  };
  if (type === 'restoreRoom') {
    if (!cell.inside) return refuse('The original fittings are already in place.');
    returnRoom(next, cell);
    return [next, 'Restored the room. Your own pieces are in storage.'];
  }
  if (type === 'help') {
    const shift = shiftFor(next, plan, room);
    if (shift.complete) return refuse('The work here is done for today.');
    if (!samePart(c, shift.task.s)) return refuse('Look for ' + shift.label + '.');
    if (name !== shift.task.word) return refuse('Read the word on the tag.');
    next.roomNotes ||= {};
    const finished = shift.progress === 2;
    next.roomNotes[plan.item] = {
      day: next.day,
      progress: shift.progress + 1,
      known: Math.max(shift.progress + 1, wordsKnown(next.roomNotes[plan.item])),
      times: shift.times + Number(finished),
    };
    if (finished)
      gain(Object.hasOwn(materialPrices, plan.reward) ? next.materials : next.crops, plan.reward);
    return save(
      finished
        ? 'You received 1 ' + plan.reward + '.'
        : 'Stop ' + (shift.progress + 1) + ' complete. Follow the next clue.'
    );
  }
  if (type === 'arrange') {
    room.groups = room.groups === false;
    return save(
      room.groups ? 'Linked fittings at their original places.' : 'Separated the furniture.'
    );
  }
  if (type === 'textile') {
    room.textile = room.textile === false;
    return save(room.textile ? 'The runners are back in place.' : 'Runners rolled up.');
  }
  if (type === 'move') {
    if (c || !valid(op.from) || !view.Loft[op.from]) return refuse('Choose an empty space.');
    if (fixedToFloor(view.Loft[op.from])) return refuse('Release the brace first.');
    view.Loft[i] = view.Loft[op.from];
    delete view.Loft[op.from];
    if (view.lastMeal?.i === op.from) view.lastMeal.i = i;
    return save('Moved.');
  }
  if (type === 'serve') {
    const d = designFor(findPiece(c?.item)?.s);
    if (!d?.slots || !['serve', 'tea'].includes(d.use) || !Object.hasOwn(byRecipe, name))
      return refuse('Choose a dining table and a dish.');
    const door = stopsFor(next, area)[site];
    const call = houseCall(next, door, name);
    const [ok, msg] = offer(view, name, { place: 'Loft', i });
    if (!ok) return refuse(msg);
    const response = sharedMeal(next, door, view.lastMeal, call);
    return save('Set out ' + name + ' for your neighbour.' + response);
  }
  if (type === 'clearTable') {
    if (view.lastMeal?.i !== i) return refuse('This table is clear.');
    delete view.lastMeal;
    return save('Cleared the table.');
  }
  if (type === 'discardPack') {
    const item = Number.isInteger(op.packed) && view.packed[op.packed];
    if (!item || item.loan) return refuse('The original fittings stay with the address.');
    view.packed.splice(op.packed, 1);
    for (const [key, amount] of Object.entries(item.locker || {}))
      if (Object.hasOwn(materialPrices, key) && Number.isSafeInteger(amount) && amount > 0)
        gain(next.materials, key, amount);
    if (item.crafted) gain(next.materials, 'Timber');
    return save(item.crafted ? 'Salvaged a piece of timber.' : 'Returned the free piece.');
  }
  if (fixedToFloor(c) && ['pack', 'clear', 'rotate'].includes(type))
    return refuse('Release the brace first.');
  if (type === 'rotate' && c?.loan && c.turn == null) {
    const display = groupRoom(plan, room.pieces, room.groups !== false).pieces[i];
    if (display.turn != null) c.turn = display.turn;
  }
  const command = { ...op, place: 'Loft' };
  const [ok, msg] = studioActions.includes(type)
    ? studioAction(view, command)
    : roomAction(view, command);
  if (!ok) return refuse(msg);
  if (type === 'put' && next.project?.kind === 'piece' && next.project.name === name)
    delete next.project;
  return save(
    c?.loan && ['pack', 'clear'].includes(type) ? 'Stored in the cupboard at this address.' : msg
  );
}
