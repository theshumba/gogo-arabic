import { siteFor, worlds, weatherAt, mix, countMarks } from '../routes.js';
import { country, same } from '../country.js';
import { field, startPoint } from '../fieldProgress.js';
import { job } from '../habitats.js';
import { neighbourhoods } from '../ports/people.js';
import { lanes } from './lane.js';
import { orders, weatherKits, meals } from './orders.js';
import { desk } from './tasks.js';

const index = (n) => Number.isSafeInteger(n) && n >= 0;
const bit = (k) => 1 << k;
const season = (day) => Math.floor(day / 6) % 4;
const stamp = (n) => (index(n) ? n & 15 : 0);
const shuffle = (ids, seed) =>
  [...new Set(ids)]
    .map((id, i) => ({ id, rank: mix(seed + 283 * i) }))
    .sort((a, b) => a.rank - b.rank)
    .map((o) => o.id);
function labels(hand, others, seed) {
  const alternatives = shuffle(
    others.filter((s) => !hand.includes(s)),
    seed
  ).slice(0, 3);
  return shuffle([...hand, ...alternatives], seed + 44);
}
export function outlook(st) {
  const site = siteFor(st.site),
    world = worlds[site.world];
  const today = weatherAt(world, site, st.turn),
    tomorrow = weatherAt(world, site, st.turn + 1);
  const record = st.rounds?.[site.id] || {};
  const mask = stamp(record.completed),
    support = stamp(record.support) & mask;
  const total = countMarks(mask);
  const booked =
    index(record.booked) && record.booked <= st.turn && !(mask & bit(season(record.booked)));
  const day = booked ? record.booked : st.turn;
  const quarter = season(day),
    observed = weatherAt(world, site, day);
  const { weather } = observed;
  const finished = !!(mask & bit(quarter));
  const accepted = !!(booked && record.packed);
  const badge = !!(accepted && record.approved);
  const pressing = weather !== 'Clear' && weather !== 'Meteor shower';
  const restored = !!job(st).mask;
  const spring = st.interiors?.[site.id]?.flow === 3;
  const aid = restored || spring || !!support;
  const strength =
    (st.health[world.id] ?? 3) +
    Number(aid) +
    Number(today.season === site.season) -
    Number(today.weather !== 'Clear');
  const condition = Math.max(1, Math.min(5, strength));
  const level =
    accepted && [0, 1, 2].includes(record.level)
      ? record.level
      : Math.max(
          0,
          Math.min(
            2,
            Number(pressing) +
              Number(world.hazard >= 4) +
              Number(observed.humidity > 88) -
              Number(aid)
          )
        );
  const task = orders[world.type];
  const seed = mix(site.seed + 113 * day + 61 * quarter + 17 * level);
  const tool = desk(task.kind, seed, level, accepted ? record.value : null);
  const [a, b, request] = weatherKits[weather];
  const kit = [a, b];
  const pantry = meals.flatMap((m) => m.slice(1));
  const trayDue = !!(index(record.served) && record.served <= st.turn && mask && !record.eaten);
  const dish =
    meals[(world.c + season(index(record.served) ? record.served : day) * 3) % meals.length];
  const shift = (st.turn + site.v) % 3,
    people = neighbourhoods[world.c].people;
  const goal = badge ? 2 : accepted ? 1 : trayDue ? 3 : finished ? null : 0;
  return {
    task,
    day,
    quarter,
    observed,
    today,
    tomorrow,
    world,
    site,
    seed,
    level,
    tool,
    mask,
    total,
    support,
    condition,
    restored,
    spring,
    aid,
    accepted,
    badge,
    finished,
    kit,
    request,
    kitLabels: labels(
      kit,
      Object.values(weatherKits).flatMap((pair) => pair.slice(0, 2)),
      seed
    ),
    meal: dish[0],
    ingredients: dish.slice(1),
    pantry: labels(dish.slice(1), pantry, seed + 85),
    trayDue,
    waiting: !!(index(record.served) && record.served > st.turn && mask && !record.eaten),
    cook: people[(shift + 2) % 3],
    keeper: people[shift],
    buyer: people[(shift + 1) % 3],
    goal,
  };
}
const pair = (a, b) =>
  Array.isArray(a) && a.length === 2 && a[0] !== a[1] && a.every((id) => b.includes(id));
export function roundMove(st, action) {
  if (action.site !== st.site || st.below?.site === st.site) return st;
  const board = lanes(country(siteFor(st.site))),
    at = startPoint(board, st);
  const pin = board.buildings.find((b) => same(b.pin, at))?.pin;
  if (!pin || pin.id !== action.pin) return st;
  const data = outlook(st),
    { accepted, badge, tool, finished, world } = data;
  const old = st.rounds?.[st.site] || {};
  const { value, act } = action;
  const update = (patch, shared = {}) => ({
    ...st,
    ...shared,
    rounds: { ...st.rounds, [st.site]: { ...old, ...patch } },
  });
  if (pin.round === 0 && act === 'pack' && !finished && !accepted && pair(value, data.kit)) {
    return update({
      booked: st.turn,
      packed: true,
      level: data.level,
      approved: false,
      value: null,
    });
  }
  if (pin.round === 1 && accepted && !badge) {
    if (act === 'adjust' && ((index(value) && value < tool.choices.length) || value === -1)) {
      const next = tool.move(value);
      return next === tool.value ? st : update({ value: next });
    }
    if (act === 'reset' && old.value != null) return update({ value: null });
    if (act === 'approve' && tool.solved) return update({ approved: true });
  }
  if (pin.round === 2 && badge && act === 'submit' && (value === 1 || value === 2)) {
    const mask = data.mask | bit(data.quarter),
      priority = value === 1;
    const health = {
      ...st.health,
      [world.id]: Math.min(5, (st.health[world.id] ?? 3) + (priority ? 2 : 1)),
    };
    const earned = Number(
      data.observed.weather === 'Meteor shower' || data.observed.season === data.site.season
    );
    const full = mask === 15;
    return update(
      {
        booked: null,
        packed: false,
        value: null,
        approved: false,
        completed: mask,
        support: priority ? data.support | bit(data.quarter) : data.support,
        // Uncollected invitations stack across seasons. A new filing never
        // postpones an invitation the kitchen has already issued.
        served: old.served != null && !old.eaten ? old.served : st.turn + 1,
        eaten: false,
        pending: Math.min(4, stamp(old.pending) + 1),
      },
      {
        turn: st.turn + 1,
        health,
        fares: st.fares + Number(!priority) * 2,
        samples: st.samples + earned + Number(full),
        field: { ...field(st), spares: field(st).spares + Number(priority) + Number(full) },
      }
    );
  }
  if (pin.round === 3 && data.trayDue && act === 'deliver' && pair(value, data.ingredients)) {
    return update(
      { eaten: true, pending: 0 },
      { samples: st.samples + Math.max(1, Math.min(4, stamp(old.pending))), supplies: 6 }
    );
  }
  return st;
}
