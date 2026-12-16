import { course } from './coast.js';
import { crossing } from './crossings.js';
import { letters } from './letters.js';

const fields = new WeakMap();
function steps(b, destination) {
  let records = fields.get(b);
  if (!records) {
    records = new Map();
    fields.set(b, records);
  }
  if (records.has(destination)) return records.get(destination);
  const queue = [destination],
    dist = new Int16Array(375);
  dist.fill(500);
  dist[destination] = 0;
  for (let i = 0; i < queue.length; i++) {
    const n = queue[i];
    for (const next of b.links[n])
      if (dist[next] > dist[n] + 1) {
        dist[next] = dist[n] + 1;
        queue.push(next);
      }
  }
  if (records.size > 12) records.clear();
  records.set(destination, dist);
  return dist;
}
export function nearest(g) {
  const b = course(g.district),
    from = g.crew[g.pilot].pos;
  const [a, c] = crossing(g.district).pads;
  return steps(b, a)[from] <= steps(b, c)[from] ? 0 : 1;
}
export function stationName(trip, start) {
  return trip.up ? ['north', 'south'][start] : ['west', 'east'][start];
}
// An invitation belongs to the worker taking the trip. Switching to a
// teammate gives the courier back to the local guide, even in turn play.
export function tripOrder(g, a) {
  const trip = g.trip;
  if (!trip || a.side !== 0 || a.slot !== trip.slot) return null;
  const line = crossing(g.district),
    stop = line.pads[trip.start];
  if (!trip.boarded)
    return {
      target: stop,
      label:
        a.pos === stop
          ? 'Ride the ' + line.name.toLowerCase()
          : 'Board at the ' + stationName(line, trip.start) + ' stop',
    };
  const post = letters[g.district].choices[trip.choice].post;
  return {
    target: course(g.district).marks[post],
    label: 'Take the steward’s parcel to post ' + (post + 1),
  };
}
export function arrange(g, start, choice = -1) {
  if (g.finished || g.trip || ![0, 1].includes(start) || ![-1, 0, 1].includes(choice)) return g;
  if (choice !== -1 && (g.bracket || g.posted || g.delivered != null || g.shortcuts)) return g;
  const trip = { slot: g.pilot, start, choice, boarded: false };
  return {
    ...g,
    trip,
    target: crossing(g.district).pads[start],
    notice: 'Advance to board. Use the crossing desk to cancel this trip.',
  };
}
export function callOff(g) {
  return !g.trip
    ? g
    : { ...g, target: null, trip: null, notice: 'Trip cancelled. The regular route is open.' };
}
// Rival crews weigh the real path around a bank against reaching its station.
// This never relocates a runner from an adjacent cell. Every ride starts on a pad.
export function connection(g, a, goal) {
  if ((g.trip?.slot === a.slot && !a.side) || a.surge > 0 || g.rideSlot >= 0) return -1;
  const b = course(g.district),
    line = crossing(g.district);
  const walk = steps(b, goal)[a.pos];
  let best = -1,
    threshold = walk - (a.side && g.rating === 2 ? 1 : 2);
  for (let i = 0; i < 2; i++) {
    const via =
      steps(b, line.pads[i])[a.pos] + 1 + steps(b, line.pads[1 - i])[goal] + Number(g.rough);
    if (via < threshold) {
      threshold = via;
      best = i;
    }
  }
  return best;
}
export function boardCar(g, a, i, start) {
  const line = crossing(g.district);
  if (line.pads[start] !== a.pos || g.rideSlot >= 0) return false;
  g.rideSlot = i;
  g.rideFrom = start;
  g.rideTo = 1 - start;
  a.via = null;
  a.bump = null;
  a.from = a.pos;
  a.pos = line.pads[1 - start];
  a.dir = line.up ? (start ? 3 : 1) : start ? 2 : 0;
  a.delay = Number(g.rough && (a.side || !g.accurate) && !a.rig && !a.surge);
  const parcel = g.trip && g.trip.slot === i && g.trip.choice >= 0;
  if (g.trip?.slot === i) g.trip = parcel ? { ...g.trip, boarded: true } : null;
  if (i === g.pilot) {
    g.target = parcel ? tripOrder(g, a).target : null;
    g.notice = line.name + ' arrived.' + (a.delay ? ' Wait one beat for the weather.' : '');
  }
  return true;
}
export function handOver(g, a, i) {
  if (!g.trip?.boarded || g.trip.slot !== i || a.pos !== tripOrder(g, a).target) return;
  g.delivered = g.trip.choice;
  g.trip = null;
  g.notice = 'Parcel delivered. The steward will meet you after the run.';
}
