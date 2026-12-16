import { mix, worlds, siteFor, weatherAt, move, surveyed } from './routes.js';
import { stories } from './stories.js';
import { plans, flags, harbour, shipAt, steer, delivered } from './shipping.js';
import { tend } from './habitats.js';
import { mapCopies } from './inside/benefits.js';
import { fieldNotes } from './fieldNotes.js';

export const guides = ['careers', 'cisterns', 'beacons', 'nature', 'homestead'];
export const links = ['Careers', 'Cisterns', 'Beacon trials', 'Field guide', 'Homestead'];
export const fittings = [
  ['Field lens', 2, 'Reveal a hidden box from any distance once you file the report.'],
  ['Sample rack', 3, 'Collect an extra sample with every report.'],
  ['Sail trim', 4, 'Ignore currents when piloting your ship.'],
];
export const bearingsWords = ['shamal', 'sharq', 'janub', 'gharb'];
export const colours = ['color_red', 'color_green', 'color_blue', 'color_yellow'];

const valid = (n) => Number.isSafeInteger(n) && n >= 0;
const dict = (n) => (n && typeof n === 'object' && !Array.isArray(n) ? n : {});
export function field(st) {
  const f = dict(st.field);
  return {
    studies: dict(f.studies),
    care: dict(f.care),
    stories: dict(f.stories),
    spares: valid(f.spares) ? f.spares : 0,
    gear: valid(f.gear) ? f.gear & 7 : 0,
    crossed: valid(f.crossed) ? f.crossed & 4095 : 0,
    location: f.location,
    boat: f.boat,
    fitted: valid(f.fitted) ? Math.min(plans.length, f.fitted) : 0,
    flag: flags.some((t) => t.id === f.flag) ? f.flag : null,
    voyages: valid(f.voyages) ? f.voyages : 0,
  };
}
export function progress(st, site = siteFor(st.site)) {
  const n = field(st).studies[site.id];
  return [1, 2, 3].includes(n) ? n : 0;
}
export const canRide = (st, trail) => Boolean(trail?.mount || field(st).crossed & (1 | 4 | 64));
export const benefits = [
  'Every report in this cluster earns an extra fare.',
  'Every reading in this cluster restores one habitat point.',
];
export function chapter(st, c = worlds[siteFor(st.site).world].c) {
  const record = field(st).stories[c],
    card = stories[c];
  const home = siteFor(record?.home);
  if (
    !record ||
    ![1, 2, 3, 4].includes(record.step) ||
    ![0, 1].includes(record.choice) ||
    home.id !== record.home ||
    worlds[home.world].c !== c
  )
    return { ...card, step: 0, stop: 0, target: null };
  const next = worlds[c * 25 + (((home.world % 25) + 1 + (mix(home.seed) % 24)) % 25)].sites[0];
  const route = card.branches[record.choice];
  const target =
    record.step === 1 ? home : record.step === 2 ? next : record.step === 3 ? home : null;
  const stop = record.step === 1 ? route.pin : 0;
  return { ...card, step: record.step, choice: record.choice, route, home, next, target, stop };
}

// An observation is fixed until the day changes, even across a reload.
// A report preserves its finding if the player rests or travels in between.
export function instrument(st) {
  const site = siteFor(st.site),
    n = mix(site.seed + st.turn * 113);
  const target = (mix(n + 1) % 7) + 2,
    heading = n % 4;
  switch (site.v % 4) {
    case 0:
      return { kind: 'level', words: ['num_' + target], answer: target };
    case 1:
      return { kind: 'compass', words: [bearingsWords[heading]], answer: heading };
    case 2: {
      const flags = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3]
        .map((colour, i) => ({ colour, n: mix(n + i) }))
        .sort((a, b) => a.n - b.n)
        .map((a) => a.colour);
      return {
        kind: 'flags',
        words: [colours[heading]],
        flags,
        answer: flags.reduce((m, v, i) => (v === heading ? m | (1 << i) : m), 0),
      };
    }
    default: {
      const a = 1 + (n % 2),
        b = 1 + (mix(n + 2) % 2),
        dx = mix(n + 4) % 2 ? 1 : -1,
        dy = mix(n + 3) % 2 ? 1 : -1;
      return {
        kind: 'grid',
        words: [dy > 0 ? 'janub' : 'shamal', 'num_' + a, dx > 0 ? 'sharq' : 'gharb', 'num_' + b],
        answer: 12 + dy * 5 * a + dx * b,
      };
    }
  }
}
export function startPoint(board, st) {
  const pos = field(st).location;
  if (pos?.site === board.site.id && board.clear(pos.x, pos.y)) return { x: pos.x, y: pos.y };
  const { x, y } = board.pins[st.position] || board.pins[0];
  return { x, y };
}
export function shuffle(labels, n) {
  return labels
    .map((id, i) => ({ id, v: mix(n + i * 151) }))
    .sort((a, b) => a.v - b.v)
    .map((entry) => entry.id);
}
export function mission(st, board, pursuit) {
  const story = chapter(st);
  const stage = progress(st);
  if (
    pursuit !== 'Study' &&
    (pursuit === 'Story' || stage === 0 || stage === 3) &&
    story.step < 4 &&
    (!story.target || story.target.id === st.site)
  )
    return board.pins[story.stop];
  if (!stage) return board.source;
  if (stage === 1) return board.record;
  if (stage === 2) return board.cache;
  return (
    board.pins.find((p) => Number.isInteger(p.id) && !(surveyed(st, board.site) & (1 << p.id))) ||
    board.inn
  );
}
export const mapBenefits = (st, trail) => {
  const copies = mapCopies(st);
  return {
    scout: Boolean(trail?.scout || copies.trail || field(st).gear & 1),
    ride: canRide(st, trail),
    replenish: Boolean(trail?.supply || copies.pier),
    care: Boolean(trail?.graze),
    rack: Boolean(field(st).gear & 2),
  };
};
export function fieldMove(st, action, trail) {
  if (action.site !== st.site) return st;
  const site = siteFor(st.site),
    world = worlds[site.world],
    c = world.c;
  const habitat = st.health[world.id] ?? 3,
    data = field(st),
    story = chapter(st);
  const stage = progress(st, site),
    gift = mapBenefits(st, trail);
  const { pin, act, value } = action;
  const restore = (n) => ({ ...st.health, [world.id]: Math.min(5, habitat + n) });
  const update = (patch, global) => ({ ...st, ...global, field: { ...data, ...patch } });
  const study = (n, spares, global) =>
    update({ studies: { ...data.studies, [st.site]: n }, spares: data.spares + spares }, global);
  const advance = (step, global) => {
    const record =
      step === 1 ? { step, choice: value, home: st.site } : { ...data.stories[c], step };
    return update({ stories: { ...data.stories, [c]: record } }, global);
  };
  switch (act) {
    case 'adjust':
    case 'restore':
    case 'collectCare':
      return pin === 'haven' ? tend(st, act, value, trail) : st;
    case 'arrive': {
      const { x, y } = value || {};
      if (!valid(x) || !valid(y) || x >= 38 || y >= 24) return st;
      if (data.location?.site === st.site && x === data.location.x && y === data.location.y)
        return st;
      return update({ location: { site: st.site, x, y } });
    }
    case 'accept':
      if (!story.step && pin === 0 && (value === 0 || value === 1)) return advance(1);
      break;
    case 'reply':
      if (story.target?.id !== st.site || story.stop !== pin) break;
      if (story.step === 1 && story.route.pick[0] === value)
        return advance(2, { fares: st.fares + 1 });
      if (story.step === 2 && story.route.handOver[0] === value)
        return advance(3, { samples: st.samples + 1 });
      if (story.step === 3) return advance(4, { supplies: 6, health: restore(1) });
      break;
    case 'read':
      if (pin === 'source' && stage === 0 && value === instrument(st).answer) {
        return study(1, 0, story.step === 4 && story.choice === 1 ? { health: restore(1) } : {});
      }
      break;
    case 'report': {
      if (pin !== 'record' || stage !== 1 || value !== fieldNotes[world.type].labels[0]) break;
      const { event } = weatherAt(world, site, st.turn);
      return study(2, 2, {
        health: restore(gift.care ? 2 : 1),
        fares: st.fares + 1 + Number(story.step === 4 && story.choice === 0),
        samples: st.samples + Number(gift.rack) + Number(event === 'Rare mineral fall'),
        turn: st.turn + 1,
      });
    }
    case 'claim':
      if (pin === 'cache' && stage === 2)
        return study(3, 1, { supplies: 6, samples: st.samples + 1 });
      break;
    case 'fit': {
      if (pin !== 'inn' || !Number.isInteger(value) || !fittings[value] || data.gear & (1 << value))
        break;
      const cost = fittings[value][1];
      if (data.spares >= cost)
        return update({ gear: data.gear | (1 << value), spares: data.spares - cost });
      break;
    }
    case 'cross': {
      if (!['east', 'west'].includes(pin) || value !== (pin === 'west' ? 'sharq' : 'gharb')) break;
      // The two landing cells are always opposite. Commit the destination
      // before showing the crossing, so closing during the animation is safe.
      return update(
        {
          crossed: data.crossed | (1 << c),
          location: { site: st.site, x: pin === 'west' ? 22 : 15, y: 12 },
        },
        { supplies: gift.replenish ? 6 : st.supplies }
      );
    }
    case 'assemble':
      if (
        st.ship &&
        pin === 'inn' &&
        data.fitted < plans.length &&
        value === plans[data.fitted].labels[0]
      )
        return update({ fitted: data.fitted + 1 });
      break;
    case 'flag':
      if (
        st.ship &&
        pin === 'inn' &&
        data.fitted === plans.length &&
        flags.some((t) => t.id === value)
      )
        return update({ flag: value });
      break;
    case 'steer':
    case 'sail': {
      if (!st.ship || pin !== 'inn') break;
      const sea = harbour(st, nextPort(st)),
        boat = shipAt(sea, data.boat);
      if (act === 'steer') {
        const next = steer(sea, boat, value);
        return next === boat ? st : update({ boat: next });
      }
      if (!delivered(sea, boat)) break;
      const next = move(st, { type: 'travel', mode: 8, site: sea.port });
      if (next !== st) {
        const port = siteFor(next.site).world;
        return {
          ...next,
          field: {
            ...data,
            boat: null,
            location: null,
            voyages: data.voyages + 1,
            spares: data.spares + Number(data.flag === 'color_blue'),
          },
          fares: st.fares + 1 + Number(data.flag === 'color_red'),
          health:
            data.flag === 'color_green'
              ? { ...next.health, [port]: Math.min(5, (next.health[port] ?? 3) + 1) }
              : next.health,
        };
      }
      break;
    }
  }
  return st;
}
export function nextPort(st) {
  const site = siteFor(st.site),
    story = chapter(st),
    world = worlds[site.world];
  if (story.target && story.target.id !== st.site) return story.target;
  const choices = worlds.slice(world.c * 25, world.c * 25 + 25);
  for (let i = 1; i <= 24; i++) {
    const port = choices[(i + site.world) % 25];
    if (port.sites.every((s) => !st.visited[s.id])) return port.sites[0];
  }
  return choices[(site.world + 1) % 25].sites[0];
}
