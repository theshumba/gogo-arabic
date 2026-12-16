import { travel } from '../grounds/maps.js';
import { siteAt, lanes, distance, episode } from '../court.js';
import { eventFor, budget, stage, trade, secondSeat } from './rules.js';
import { signalFor, decoders } from './signals.js';
import { athletes, teamColours, kit } from '../athletes.js';

export function setup(g) {
  if (g.config.circuit !== 2) return g;
  const start = budget(g.config).start;
  for (const p of g.people)
    Object.assign(p, {
      coins: start,
      spending: 0,
      earnings: { allowance: 0, camps: 0, beacons: 0, skills: 0, events: 0, signals: 0 },
      events: 0,
      signals: 0,
      reads: 0,
      answers: [],
      decoded: -1,
      tried: -1,
      pickup: 0,
      held: 0,
    });
  g.meet = {
    period: 0,
    relay: g.score.map(() => 0),
    winner: null,
    history: [],
    points: g.score.map(() => 0),
    lights: g.score.map(() => [0, 0, 0]),
  };
  return g;
}
export function copyMeet(g) {
  if (!g.meet) return {};
  return {
    meet: {
      ...g.meet,
      relay: [...g.meet.relay],
      lights: g.meet.lights.map((scores) => [...scores]),
      points: [...g.meet.points],
    },
  };
}
export function income(p, kind, n) {
  p.coins += n;
  if (p.earnings) p.earnings = { ...p.earnings, [kind]: p.earnings[kind] + n };
}
export const costOf = (p, i) =>
  Math.max(0, kit[i].price - Number(!!p.earnings && trade(p) === 'Weaver' && !p.bag.length) * 5);
export function grant(g, p, fill) {
  const { interval } = budget(g.config);
  if ((g.tick + 1) % interval === 0)
    income(
      p,
      'allowance',
      5 + Number(!!g.meet && trade(p) === 'Baker' && g.tick + 1 === interval) * 5
    );
  if (g.meet && trade(p) === 'Tea seller' && (g.tick + 1) % 14 === 0) fill(p, 1);
}
export function special(g, p, index, fill) {
  if (!g.meet) return;
  if (index === 2 && trade(p) === 'Carpenter') p.cd[0] = 0;
  if (index === 0 && trade(p) === 'Beekeeper') {
    for (const q of g.people)
      if (
        q.team === p.team &&
        (q !== p || g.config.format === 'open') &&
        distance(p.pos, q.pos) <= 3
      )
        fill(q, 1);
  }
}
export function openPeriod(g) {
  if (!g.meet || g.meet.period === stage(g)) return;
  g.meet = { ...g.meet, period: stage(g), relay: g.score.map(() => 0), winner: null };
  for (const p of g.people) {
    p.pickup = 0;
    p.held = 0;
  }
}
function signal(g, p, method, announce, fill) {
  if (p.decoded === stage(g)) return;
  p.signals++;
  if (method === 'read') p.reads++;
  p.decoded = stage(g);
  p.sprint = Math.max(4, p.sprint);
  fill(p, 2);
  income(p, 'signals', trade(p) === 'Bookbinder' ? 10 : 5);
  if (p === g.people[0])
    announce(
      g,
      (method === 'read' ? 'Signal read' : 'Decoder crossed') +
        ' · Sprint, supply tokens and two stamina.',
      'signal'
    );
}
export function answer(g, p, command, announce, fill) {
  if (
    !g.meet ||
    p.decoded === stage(g) ||
    p.tried === stage(g) ||
    !Number.isInteger(command.code) ||
    command.code < 0 ||
    command.code > 3
  )
    return;
  p.tried = stage(g);
  p.answers = [...p.answers, { period: p.tried, code: command.code, at: g.tick + 1 }];
  const call = signalFor(g);
  if (call.token === command.code) signal(g, p, 'read', announce, fill);
  else
    announce(
      g,
      'The call meant ' + call.choices[call.token] + '. Cross a decoder for the same bonus.',
      'signal'
    );
}
export function focus(g, p, event = eventFor(g)) {
  if (!event || g.meet.winner != null) return null;
  const stage = event.k === 1 ? g.meet.relay[p.team] : p.pickup;
  if (stage >= event.stops.length) return lanes[event.destination]?.cell ?? null;
  const stops = event.stops[stage];
  return stops.reduce((best, k) => (travel(g, p.pos, k) < travel(g, p.pos, best) ? k : best));
}
export function diversion(g, p, event) {
  if (!g.meet || !event || g.meet.winner != null) return null;
  if (!g.config.watching && p.team === 0 && g.order?.slot === p.slot && g.order.expires > g.tick)
    return null;
  if (p.pickup || p.held) return focus(g, p, event);
  if (g.config.format === 'open') {
    if ((p.id + stage(g)) % 3 !== 1) return null;
  } else {
    const plan = g.meet.plans[p.team];
    if (p.slot !== plan.delivery && p.slot !== plan.helper) return null;
    if (p.slot === plan.helper && event.k === 1 && !g.meet.relay[p.team]) {
      const [a, b] = event.stops[1];
      return travel(g, p.pos, a) < travel(g, p.pos, b) ? a : b;
    }
    if (p.slot === plan.helper && event.destination >= 0) return lanes[event.destination].cell;
  }
  if (g.config.difficulty === 0 && g.tick % episode < 6) return null;
  return focus(g, p, event);
}
function complete(g, p, event, announce) {
  const m = g.meet;
  if (m.winner != null) return;
  const team = p.team;
  m.winner = team;
  g.score[team] += event.points;
  m.points[team] += event.points;
  p.events++;
  p.flash = 5;
  if (trade(p) === 'Courier') p.sprint = Math.max(p.sprint, 6);
  income(p, 'events', 10);
  const name = g.config.format === 'open' ? athletes[p.id].name : teamColours[team];
  const message = name + ' · ' + event.name + ' +' + event.points;
  m.history = [
    ...m.history,
    { at: g.tick + 1, team, id: p.id, label: event.name, points: event.points },
  ];
  announce(g, message, 'event');
}
// Trigger plates on each real footfall, including both steps of a sprint.
// A time trial is checked separately once per complete game beat.
export function contact(g, p, event, announce, fill) {
  if (!g.meet) return;
  if (p.decoded !== stage(g) && decoders.includes(p.pos)) signal(g, p, 'track', announce, fill);
  if (!event || event.k === 2 || g.meet.winner != null) return;
  const shared = event.k === 1;
  const index = shared ? g.meet.relay[p.team] : p.pickup;
  if (event.stops[index]?.includes(p.pos)) {
    if (shared) g.meet.relay[p.team]++;
    else p.pickup++;
    if (p === g.people[0])
      announce(g, event.name + ' · mark ' + (index + 1) + ' reached.', 'event');
  }
  if (
    (shared ? g.meet.relay[p.team] : p.pickup) >= event.stops.length &&
    (event.destination === -1 || siteAt(p.pos) === event.destination)
  )
    complete(g, p, event, announce);
}
export function timeTrial(g, event, announce) {
  if (event?.k !== 2 || g.meet.winner != null) return;
  for (let i = 0; i < g.people.length; i++) {
    const p = g.people[(g.tick + i) % g.people.length];
    p.held = event.stops[0].includes(p.pos) ? p.held + 1 : 0;
    if (p.held >= 3) complete(g, p, event, announce);
  }
}
export const keys = [
  'step',
  'lane',
  'hold',
  'skill',
  'rally',
  'goal',
  'code',
  'routeRun',
  'after',
  'buy',
  'shape',
  'carrier',
  'route0',
  'route1',
  'route2',
  'route3',
  'route4',
];
export function secondInput(command) {
  const result = {};
  for (const k of keys) if (command['two_' + k] != null) result[k] = command['two_' + k];
  return result;
}
export function localSeat(g, i) {
  return !g.config.watching && (i === 0 || i === secondSeat(g.config));
}
