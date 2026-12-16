import { findPiece, interior, pieceName } from './furnishings.js';
import { orderAt, plansFor } from './joinery.js';
import {
  materialPrices,
  covers,
  difference,
  describe,
  entries,
  transfer,
  gain,
} from './workshop.js';

export const joint = (cell) => orderAt(findPiece(cell?.item)?.s);
export const inLocker = (cell) => Object.values(cell?.locker || {}).reduce((n, k) => n + k, 0);
export const fixedToFloor = (cell) => !!cell?.open && joint(cell)?.base.id === 0;
export function cleanJoint(cell, spec) {
  if (!spec?.plan) return cell;
  const locker = {};
  let remaining = spec.holds;
  for (const material of Object.keys(materialPrices)) {
    const amount = cell.locker?.[material];
    if (!Number.isInteger(amount) || amount <= 0) continue;
    if (!remaining) break;
    locker[material] = Math.min(amount, remaining);
    remaining -= locker[material];
  }
  if (Object.keys(locker).length) cell.locker = locker;
  else delete cell.locker;
  if (cell.open !== true) delete cell.open;
  if (cell.doors !== true) delete cell.doors;
  return cell;
}
export function restorePlans(farm) {
  const clean = {};
  for (const [title, dir] of entries(farm.sketchbook)) {
    if (!orderAt(findPiece(title)?.s) || !Number.isInteger(dir) || dir < 0 || dir > 3) continue;
    clean[title] = dir;
  }
  farm.sketchbook = clean;
}
export function billForAlteration(old, choice, crafted = true) {
  return {
    due: difference(old.cost, choice.cost),
    returned: crafted ? difference(choice.cost, old.cost) : {},
  };
}
export const studioActions = [
  'saveOrder',
  'alterFrame',
  'fitMaterial',
  'changeBase',
  'openLocker',
  'unloadLocker',
];
export function studioAction(next, { place, i, type, name, turn, amount }) {
  const no = (msg) => [null, msg],
    ok = (msg) => [next, msg];
  if (type === 'saveOrder') {
    if (!orderAt(findPiece(name)?.s) || !Number.isInteger(turn) || turn < 0 || turn > 3)
      return no('Pick a design to save.');
    next.sketchbook ||= {};
    if (next.sketchbook[name] === turn) {
      delete next.sketchbook[name];
      return ok('Removed this drawing from your sketchbook.');
    }
    next.sketchbook[name] = turn;
    return ok('Plan and direction saved in your sketchbook.');
  }
  if (!interior(place) || !Number.isInteger(i) || i < 0 || i >= 24)
    return no('Choose a room first.');
  const cell = next[place][i],
    spec = joint(cell);
  if (!spec) return no('Choose a fitted piece.');
  if (type === 'changeBase') {
    if (![0, 5, 11].includes(spec.base.id)) return no('Use the fitting on this support.');
    cell.open = !cell.open;
    if (spec.base.id === 0)
      return ok(cell.open ? 'Frame braced. Release it before moving.' : 'Brace released.');
    return ok(cell.open ? 'Footboard extended. Take a quiet moment.' : 'Footboard tucked away.');
  }
  if (type === 'alterFrame') {
    const target = findPiece(name),
      choice = orderAt(target?.s);
    if (!choice || spec.plan.id !== choice.plan.id)
      return no('Restyle the same kind of furniture.');
    if (!Number.isInteger(turn) || turn < 0 || turn > 3) return no('Choose an orientation.');
    if (fixedToFloor(cell)) return no('Release the brace first.');
    if (inLocker(cell) > choice.holds)
      return no('Take out supplies before fitting the smaller base.');
    const { due, returned } = billForAlteration(spec, choice, cell.crafted);
    if (!covers(next.materials, due))
      return no('Missing ' + describe(difference(next.materials, due)) + '.');
    transfer(next.materials, due, -1);
    transfer(next.materials, returned);
    cell.item = pieceName(choice.s, target.p, target.f);
    cell.turn = turn;
    if (choice.base.id !== spec.base.id) delete cell.open;
    return ok(
      'Refitted ' +
        choice.plan.name +
        '.' +
        (Object.keys(returned).length ? ' Returned ' + describe(returned) + '.' : '')
    );
  }
  if (!spec.holds) return no('This frame has no storage.');
  if (type === 'openLocker') {
    const base = spec.base.id;
    if ([0, 5, 11].includes(base)) {
      cell.doors = !cell.doors;
      return ok(cell.doors ? 'Cabinet opened.' : 'Cabinet closed.');
    }
    cell.open = !cell.open;
    return ok(cell.open ? 'Storage opened.' : 'Storage closed.');
  }
  if (type === 'unloadLocker') {
    if (!inLocker(cell)) return no('Already empty.');
    transfer(next.materials, cell.locker);
    delete cell.locker;
    return ok('All supplies returned to the workshop.');
  }
  if (
    type !== 'fitMaterial' ||
    !Object.hasOwn(materialPrices, name) ||
    !Number.isSafeInteger(amount) ||
    !amount
  )
    return no('Choose a workshop material.');
  if (amount > 0) {
    if (inLocker(cell) + amount > spec.holds) return no('Free a space first.');
    if ((next.materials[name] || 0) < amount) return no('Gather more ' + name + '.');
  } else if ((cell.locker?.[name] || 0) < -amount) return no('Check the drawer first.');
  cell.locker ||= {};
  gain(next.materials, name, -amount);
  gain(cell.locker, name, amount);
  if ([0, 5, 11].includes(spec.base.id)) cell.doors = true;
  else cell.open = true;
  return ok((amount > 0 ? 'Stowed ' : 'Took out ') + Math.abs(amount) + ' ' + name + '.');
}
export function selectPlans(field) {
  const words = field.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const result = [];
  for (const model of field.models) {
    for (const s of plansFor(model.id)) {
      const d = orderAt(s);
      if (field.base !== null && d.base.id !== field.base) continue;
      if (field.filters.has('Storage') && !d.holds) continue;
      if (field.filters.has('Ready') && !covers(field.materials, d.cost)) continue;
      if (field.filters.has('Surfaces') && !d.slots) continue;
      if (field.filters.has('Small') && d.plan.width > 26) continue;
      const text = (
        d.shape +
        ' ' +
        d.group +
        ' ' +
        d.use +
        ' ' +
        Object.keys(d.cost).join(' ') +
        ' ' +
        d.base.action
      ).toLowerCase();
      if (words.every((word) => text.includes(word))) result.push(s);
    }
  }
  return result;
}
