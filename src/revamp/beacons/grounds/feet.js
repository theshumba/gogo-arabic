import { lanes, siteAt } from '../court.js';
import { stage } from '../circuit/rules.js';
import { pitchOf, travel } from './maps.js';
import { routeCall } from './phrases.js';

export const footing =
  'Double arrows give a sprint. Three ridges cost one beat unless you sprint over them.';
export function lace(p) {
  Object.assign(p, {
    recover: 0,
    sunk: 0,
    pads: 0,
    lastPad: -10,
    deliveries: 0,
    parcel: -1,
    delivered: -1,
    litSites: 0,
    ringTime: [0, 0, 0],
  });
}
export function tread(g, p, m, announce) {
  if (m.fast.has(p.pos) && g.tick - p.lastPad >= 5) {
    p.pads++;
    p.sprint = Math.max(3, p.sprint);
    p.lastPad = g.tick;
    if (p === g.people[0]) announce(g, 'Quick mat · Three beats of sprint.', 'pace');
  } else if (m.slow.has(p.pos) && !p.sprint) {
    p.recover = 1;
    if (p === g.people[0]) announce(g, 'Deep footing · Recover for one beat, or sprint.', 'pace');
  }
}
export function routeGoal(g, p) {
  const call = routeCall(g);
  if (!call || p.delivered === call.period) return null;
  if (p.parcel === call.period) return lanes[call.lane].cell;
  const stops = call.stops.filter((cell) => !g.people.some((q) => p !== q && q.pos === cell));
  return (stops.length ? stops : call.stops).reduce((a, b) =>
    travel(g, p.pos, a) <= travel(g, p.pos, b) ? a : b
  );
}
export function carry(g, p, announce, fill) {
  if (!pitchOf(g) || stage(g) % 2 === 0 || p.delivered === stage(g)) return;
  const call = routeCall(g);
  if (call.stops.includes(p.pos) && p.parcel !== call.period) {
    p.parcel = call.period;
    if (p === g.people[0])
      announce(g, 'Route started · Finish at ' + lanes[call.lane].name + '.', 'signal');
  }
  if (p.parcel !== call.period || siteAt(p.pos) !== call.lane) return;
  p.deliveries++;
  p.delivered = call.period;
  p.flash = 5;
  p.boost = Math.max(p.boost, 10);
  p.power = Math.max(p.power, 6);
  fill(p, 2);
  if (p === g.people[0])
    announce(
      g,
      'Route complete · Two stamina and at least six extra strength for ten beats.',
      'signal'
    );
}
// Rivals run a route for a reason. Ignore detours that would cost the end
// of the period or take the captain off a contested home ring.
export function considerRoute(g, p) {
  if (
    !pitchOf(g) ||
    stage(g) % 2 === 0 ||
    !g.config.difficulty ||
    p.slot !== 0 ||
    p.delivered === stage(g)
  )
    return null;
  const at = siteAt(p.pos);
  if (at >= 0 && g.people.some((q) => q.team !== p.team && siteAt(q.pos) === at)) return null;
  const call = routeCall(g);
  const target = lanes[call.lane].cell;
  if (p.parcel === call.period) return target;
  if (g.config.difficulty === 1 && call.lane !== g.hot) return null;
  const stop = routeGoal(g, p);
  if (stop === null) return null;
  const travelTime = travel(g, p.pos, stop) + travel(g, stop, target);
  if (travelTime + 2 >= 30 - (g.tick % 30) || travelTime > 15) return null;
  return stop;
}
