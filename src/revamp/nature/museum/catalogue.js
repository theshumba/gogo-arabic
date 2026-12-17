// The museum keeps references, not a second inventory. Every record name,
// count and available plant comes from the saved guide and household.
import { SPECIES } from '../catalogue.js';
import { gear } from '../beds.js';
import { fossils, sites } from '../field.js';
import { insects, insectRoute } from '../insects.js';
import { plantNames } from '../wildlife.js';
import { wildNodes } from '../../life/gardens.js';
import { seasons } from '../../life/catalog.js';
import { pressStops } from './plants.js';
import { plan } from './tours.js';
export const siteIndex = (n) => Number.isInteger(n) && n >= 0 && n < sites.length;
const valid = (a, n = 5) => Number.isInteger(a) && a >= 0 && a < n;
const ids = [0, 1, 2, 3, 4];
const suitable = Array.isArray;
export function records(state, farm, site) {
  const found = [[], [], [], [], []];
  const add = (kind, id, name, tag) => found[kind].push({ kind, id, name, tag });
  if (!siteIndex(site)) return found;
  const r = state.reserve,
    zone = r.zones?.[site];
  if (state.excavated.includes(site) && suitable(r.rubbings) && r.rubbings.includes(site))
    add(0, site, fossils[site], 'Rubbing · Four pieces reunited');
  SPECIES.forEach(([name, scientific], i) => {
    const log = state.guide?.[i];
    if (gear(i).site === site && Number.isInteger(log?.best) && log.best > 0)
      add(
        1,
        i,
        name,
        scientific + ' · Best ' + log.best + ' marks' + (log.trophy ? ' · Trophy' : '')
      );
  });
  insects.forEach((name, i) => {
    if (!state.bugs.includes(i) || insectRoute(i).site !== site) return;
    const count = r.bugLog?.[i]?.count;
    add(2, i, name, 'Released after observation' + (count ? ' · Seen ' + count : ''));
  });
  const stop = pressStops[site];
  if (farm?.gathered?.[stop] > 0) {
    wildNodes[stop].foods.forEach((name, season) => {
      const day = farm.pressed?.[site * 4 + season];
      if (
        Number.isSafeInteger(day) &&
        day > 0 &&
        day <= farm.day &&
        Math.floor((day - 1) / 7) % 4 === season
      )
        add(3, season, name, stop + ' · ' + seasons[season] + ' · Day ' + day);
    });
    // A previous save recorded the visit but did not keep a seasonal name.
    add(3, 4, stop, 'Foraging path · ' + farm.gathered[stop] + ' gathered');
  }
  if (zone?.harvest > 0) {
    if (suitable(zone.plantReturns))
      plantNames.forEach((name, id) => {
        if (zone.plantReturns.includes(id))
          add(4, id, name + ' bed', 'The stalks went back to the garden.');
      });
    add(4, 4, 'Garden bed', sites[site] + ' · Harvested ' + zone.harvest);
  }
  return found;
}
export function where(guide) {
  const index = guide.reserve?.halls?.site;
  return siteIndex(index) ? index : siteIndex(guide.site) ? guide.site : 0;
}
const arrangement = (v) => suitable(v) && v.length === 5 && ids.every((n) => v.includes(n));
export function display(guide, farm, site = where(guide)) {
  if (!siteIndex(site)) return null;
  const book = guide.reserve?.halls?.rooms?.[site] ?? {};
  const sources = records(guide, farm, site);
  const order = arrangement(book.order) ? book.order.slice() : ids.slice();
  const shown = sources.map(
    (list, kind) => list.find((v) => v.id === book.shown?.[kind])?.id ?? null
  );
  const count = shown.filter((v) => v !== null).length;
  const light = valid(book.light, 3) ? book.light : 0;
  const focus = valid(book.focus) ? book.focus : 0;
  const tickets = suitable(book.tickets) ? [0, 1].filter((n) => book.tickets.includes(n)) : [];
  const visit = valid(book.visit, 2) && count === 5 ? book.visit : null;
  const layout = visit !== null && arrangement(book.layout) ? book.layout.slice() : null;
  const room = { order, shown, tickets, light, focus, visit, layout };
  const cases = layout ?? order;
  const labels = shown.map((v, k) => sources[k].find((rec) => rec.id === v));
  const items = cases.map((kind) => ({ kind, id: shown[kind], selected: kind === focus }));
  const guest = visit !== null ? plan(site, visit) : null;
  return { site, room, sources, labels, count, items, cases, guest };
}
export function walk(site, guest, order) {
  const arrangement = plan(site, guest);
  const indices = arrangement.rtl ? [4, 3, 2, 1, 0] : ids;
  const to = indices.find((slot) => order[slot] !== arrangement.order[slot]);
  return to === undefined ? null : { to, from: order.indexOf(arrangement.order[to]) };
}
export function saveRoom(guide, farm, site, command) {
  if (!siteIndex(site) || !command) return guide;
  const { room, sources, count, cases, guest } = display(guide, farm, site);
  const { type, kind, id, slot } = command;
  switch (type) {
    case 'enter':
      break;
    case 'lamp':
      if (!valid(id, 3)) return guide;
      room.light = id;
      break;
    case 'choose':
      if (!valid(kind)) return guide;
      room.focus = kind;
      break;
    case 'attach':
      if (
        guest ||
        !valid(kind) ||
        command.answer !== kind ||
        !sources[kind].some((row) => row.id === id) ||
        room.shown[kind] === id
      )
        return guide;
      room.shown[kind] = id;
      room.focus = ids.find((k) => room.shown[k] === null && sources[k].length) ?? kind;
      break;
    case 'store':
      if (guest || !valid(kind) || room.shown[kind] === null) return guide;
      room.shown[kind] = null;
      room.focus = kind;
      break;
    case 'swap': {
      if (!valid(kind) || !valid(slot)) return guide;
      const original = cases.indexOf(kind);
      if (original === slot) return guide;
      [cases[slot], cases[original]] = [cases[original], cases[slot]];
      if (guest) room.layout = cases;
      else room.order = cases;
      room.focus = kind;
      break;
    }
    case 'invite':
      if (!valid(id, 2) || count !== 5 || guest) return guide;
      room.visit = id;
      room.layout = room.order.slice();
      break;
    case 'welcome':
      if (!guest || room.visit !== id || walk(site, id, cases)) return guide;
      if (!room.tickets.includes(id)) room.tickets.push(id);
      room.visit = null;
      room.layout = null;
      break;
    case 'pause':
      if (!guest) return guide;
      room.visit = null;
      room.layout = null;
      break;
    default:
      return guide;
  }
  const rooms = {};
  for (let i = 0; i < sites.length; i++) {
    if (site === i) rooms[i] = room;
    else if (guide.reserve?.halls?.rooms?.[i]) rooms[i] = display(guide, farm, i).room;
  }
  return { ...guide, reserve: { ...guide.reserve, halls: { site, rooms } } };
}
export function museumTotals(s, farm) {
  const rooms = sites.map((_, i) => display(s, farm, i));
  const sum = (column) => rooms.reduce((n, d) => n + column(d), 0);
  return {
    rooms,
    cases: sum((d) => d.count),
    tickets: sum((d) => d.room.tickets.length),
    prints: sum((d) => d.sources[3].filter((r) => r.id !== 4).length),
  };
}
