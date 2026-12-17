import { travel, hasGround } from '../grounds/maps.js';
// All coaches see the same public rules, rings and supplies as the player.
// Planning happens at a whistle. Nobody sees a future order, walks through
// a gate, raises free stamina or gets different item prices.
import { athletes, sideCount, teamColours } from '../athletes.js';
import { lanes, distance, siteAt, camps, episode } from '../court.js';
import { bonusValue, eventFor, stage, secondSeat } from './rules.js';
import { decoders } from './signals.js';
import { plays } from './captains.js';
import { scale, courses } from '../match.js';

export const formations = [
  ['Three lanes', 'Cover every tower. Extra runners help in the two outer lanes.'],
  ['Crossing pair', 'Keep two runners near Crossing, then fill the wings.'],
  ['Rolling wing', 'Two or three runners follow the highlighted beacon.'],
  ['Relay pair', 'Send a second runner to back up the field event, then take the finishing lane.'],
  ['Supply line', 'Make a supply stop before settling into a lane. Return when stamina runs low.'],
  ['Find the gap', 'Group around the most open rings and move again on the next whistle.'],
  [
    'Draw your own',
    'Give each runner a lane. The carrier returns to their lane after the field event.',
  ],
];
export const approaches = [
  [
    'Wide play',
    'Spreads out to light unguarded wings.',
    'A pair at the highlighted ring can build a lead.',
  ],
  ['Bridge club', 'Builds strength around Crossing.', 'Watch for an unattended wing.'],
  [
    'Fast rotation',
    'Shifts early to the highlighted ring.',
    'Claim a quiet ring before the next switch.',
  ],
  [
    'First delivery',
    'Sends two runners after field points.',
    'Hold two towers while the pair is away.',
  ],
  ['Supply crew', 'Refills often to call more skills.', 'Use the opening whistle to get ahead.'],
  [
    'Open lanes',
    'Looks for rings with little pressure.',
    'Send a teammate to the least guarded tower.',
  ],
];
export const clubStyle = (cfg, team = 1) =>
  hasGround(cfg) && team === 0 && Number.isInteger(cfg.homeStyle) && approaches[cfg.homeStyle]
    ? cfg.homeStyle
    : hasGround(cfg) &&
        team === 1 &&
        cfg.ranked &&
        Number.isInteger(cfg.coach) &&
        approaches[cfg.coach]
      ? cfg.coach
      : team === 1 && Number.isInteger(cfg.rival) && approaches[cfg.rival] && !cfg.ranked
        ? cfg.rival
        : (cfg.seed + cfg.season * 3 + team + 5) % approaches.length;
export const baseLanes = [1, 0, 2, 0, 2];
export const validShape = (id) => Number.isInteger(id) && !!formations[id];
export function startingPlan(config) {
  const size = sideCount(config.format);
  const shape = validShape(config.shape)
    ? config.shape
    : config.tactic === 2
      ? 2
      : config.tactic === 3
        ? 4
        : 0;
  const custom = baseLanes.slice(0, size).map((fallback, i) => {
    const value = config.slots?.[i];
    return Number.isInteger(value) && lanes[value] ? value : fallback;
  });
  return {
    shape,
    custom,
    carrier:
      Number.isInteger(config.carrier) && config.carrier >= 0 && config.carrier < size
        ? config.carrier
        : -1,
  };
}
function weakest(g, team) {
  return lanes
    .map((l, i) => ({
      i,
      cost:
        g.people.filter((p) => p.team !== team && siteAt(p.pos) === i).length * 8 +
        Number(g.towers[i].owner === team) * 4 -
        Number(g.hot === i) * bonusValue(g),
    }))
    .sort((a, b) => a.cost - b.cost || a.i - b.i)
    .map((n) => n.i);
}
export function targets(shape, hot, custom = baseLanes, gaps = [0, 2, 1], eventLane = -1) {
  const next = (hot + 1) % 3,
    other = (hot + 2) % 3,
    finish = eventLane >= 0 ? eventLane : hot;
  switch (shape) {
    case 1:
      return [1, 1, hot === 1 ? 2 : hot, 0, 2];
    case 2:
      return [hot, hot, next, hot, other];
    case 3:
      return [finish, hot, finish, next, other];
    case 4:
      return [hot, 0, 2, 1, next];
    case 5:
      return [gaps[0], gaps[1], gaps[0], gaps[1], hot];
    case 6:
      return custom;
    default:
      return baseLanes;
  }
}
export function mood(g, team) {
  const margin = g.score[team] - Math.max(...g.score.filter((_, i) => i !== team));
  const own = g.towers.filter((t) => t.owner === team).length;
  const club = clubStyle(g.config, team);
  if (!g.config.difficulty || g.tick === 0) return [club, approaches[club][1]];
  if (g.config.difficulty === 2 && margin <= -10 && g.tick >= 90)
    return g.tick >= 150
      ? [3, 'The last field event can close the gap.']
      : [2, 'Behind at half time. Chase the highlighted beacon.'];
  if (own === 0) return [5, 'No lights. Look for a quieter opening.'];
  if (own === 3 || margin > 22) return [0, 'Protect the lead by covering every lane.'];
  if (g.config.difficulty === 2 && g.towers[g.hot].owner !== team)
    return [2, 'Send help to the high value ring.'];
  return [club, approaches[club][1]];
}
function split(g, team, plan, event) {
  const side = g.people.filter((p) => p.team === team);
  let runners = side.filter((p) => !isLocal(g, p));
  if (!runners.length) return { ...plan, delivery: -1, helper: -1 };
  const need = event?.stops[0] || [];
  function weight(p, targets) {
    const speed =
      Number(athletes[p.id].role === 0) * 2 + Number(p.sprint > 0) + Number(p.stamina > 1);
    return (
      (targets.length ? Math.min(...targets.map((cell) => travel(g, p.pos, cell))) : 0) - speed
    );
  }
  function nearest(a, b) {
    return weight(a, need) - weight(b, need) || a.slot - b.slot;
  }
  runners.sort(nearest);
  const delivery = plan.carrier >= 0 ? plan.carrier : runners[0].slot;
  runners = runners.filter((p) => p.slot !== delivery);
  if (event?.k === 1) runners.sort((a, b) => weight(a, event.stops[1]) - weight(b, event.stops[1]));
  const helper = plan.shape === 3 && runners.length ? runners[0].slot : -1;
  return { ...plan, delivery, helper };
}
function isLocal(g, p) {
  return !g.config.watching && (p === g.people[0] || p === g.people[secondSeat(g.config)]);
}
export function computer(g, team) {
  const rival = secondSeat(g.config);
  return g.config.watching || (team !== 0 && !(rival >= 0 && g.people[rival].team === team));
}
function createPlan(g, team, previous, event, selection) {
  const auto = computer(g, team);
  const [next, reason] = mood(g, team);
  const base = auto
    ? { shape: next, custom: baseLanes, carrier: -1 }
    : (selection ?? previous ?? startingPlan(g.config));
  const shape = base.shape;
  const places = [
    ...targets(shape, g.hot, base.custom, weakest(g, team), event?.destination),
  ].slice(0, sideCount(g.config.format));
  // Captains stay in front. For automatic teams give each other runner the
  // strongest remaining opening for their surface among the assigned lanes.
  if (auto && g.config.difficulty) {
    for (let i = 1; i < places.length - 1; i++) {
      const p = g.people[team * places.length + i];
      function value(lane) {
        const surface = (courses[g.config.course].terrain[lane] + g.season * 3 + stage(g) * 5) % 24;
        return (
          Math.round(scale(athletes[p.id].element, surface) * 10) -
          travel(g, p.pos, lanes[lane].cell) / 2
        );
      }
      let best = i;
      for (let j = i + 1; j < places.length; j++)
        if (value(places[j]) > value(places[best])) best = j;
      [places[i], places[best]] = [places[best], places[i]];
    }
  }
  const changes = previous?.changes ?? 0;
  const plan = {
    shape,
    custom: [...base.custom],
    slots: places,
    reason: auto ? reason : formations[shape][1],
    carrier: base.carrier,
    changes: changes + Number(!!selection),
  };
  const chosen = split(g, team, plan, event);
  if (
    g.tick === 0 &&
    team === 1 &&
    auto &&
    hasGround(g.config) &&
    (g.config.away === 1 || g.config.pennant != null) &&
    [0, 1, 2, 4].includes(g.config.response)
  ) {
    // Leave one runner free for the field event. Choose a pair on the
    // remembered lane without moving the carrier away from the first mark.
    const lane = g.config.response === 4 ? g.hot : g.config.response;
    const pair = places
      .map((_, i) => i)
      .filter((i) => i !== chosen.delivery)
      .slice(0, 2);
    for (const i of pair) places[i] = lane;
    chosen.reason = 'Open with two runners at ' + lanes[lane].name + ' after the last visit.';
  }
  return chosen;
}
export function preparePlans(g, announce) {
  if (!g.meet || g.config.format === 'open' || (g.meet.plans && g.meet.whistle === stage(g)))
    return;
  const event = eventFor(g);
  g.meet.plans = g.score.map((_, team) => {
    const prev = g.meet.plans?.[team];
    const plan = createPlan(g, team, prev, event);
    if (announce && prev && plan.shape !== prev.shape)
      announce(g, teamColours[team] + ' change to ' + formations[plan.shape][0] + '.', 'shape');
    return plan;
  });
  g.meet.whistle = stage(g);
}
export function setPlay(g, p, command, announce) {
  if (!g.meet?.plans || !validShape(command.shape) || p.slot !== 0) return;
  const prev = g.meet.plans[p.team];
  if (prev.changes >= 3 || computer(g, p.team)) return;
  const selection = startingPlan({
    format: g.config.format,
    shape: command.shape,
    carrier: command.carrier,
    slots: baseLanes.map((_, i) => command['route' + i]),
  });
  const plan = createPlan(g, p.team, prev, eventFor(g), selection);
  g.meet.plans = g.meet.plans.map((current, team) => (team === p.team ? plan : current));
  announce(g, teamColours[p.team] + ' call ' + formations[plan.shape][0] + '.', 'shape');
}
function closest(g, p, options) {
  return options.reduce((best, cell) =>
    travel(g, p.pos, cell) < travel(g, p.pos, best) ? cell : best
  );
}
function stop(g, p, plan) {
  const scout = athletes[p.id].role === 2;
  const fresh = camps.filter(
    (camp, j) => !g.stock[j] && !g.people.some((q) => q.pos === camp.cell && q !== p)
  );
  if (!fresh.length) return null;
  const target = closest(
    g,
    p,
    fresh.map((c) => c.cell)
  );
  const range = travel(g, p.pos, target);
  if (plan?.shape === 4 && range <= 9 && (p.stamina < 3 || p.stops < 1 || g.tick % episode < 7))
    return target;
  if (scout && range <= 3 && (g.tick < 10 || p.stamina <= 2)) return target;
  if (range <= 5 && p.stamina === 0 && p.cd[2] > 6) return target;
  return null;
}
function extraGoal(g, p, site) {
  if (!computer(g, p.team) || p.slot || g.config.difficulty === 0) return null;
  if (p.wonHalf === p.playHalf || g.tick % 90 >= 40) return null;
  const goal = plays[p.id].goal;
  if (goal === 9 && p.decoded !== stage(g)) return closest(g, p, decoders);
  if (goal === 3 || goal === 7 || goal === 11 || goal === 14)
    return lanes[goal === 3 ? 0 : goal === 7 ? 2 : goal === 11 ? 1 : g.hot].cell;
  if (goal === 13 || goal === 16 || goal === 5) {
    const options = camps.filter(
      (c, i) => !g.stock[i] && (goal === 5 || c.type === (goal === 13 ? 'spring' : 'market'))
    );
    if (options.length)
      return closest(
        g,
        p,
        options.map((c) => c.cell)
      );
  }
  if (goal === 4 && site >= 0 && p.visits) return lanes[(site + 1) % 3].cell;
  return null;
}
export function runAssignment(g, p, i, strength) {
  const plan = g.meet.plans?.[p.team];
  const site = siteAt(p.pos);
  const bonus = extraGoal(g, p, site);
  if (bonus != null) return bonus;
  if (plan?.shape === 6) return lanes[plan.slots[p.slot]].cell;
  const supply = stop(g, p, plan);
  if (supply != null) return supply;
  if (plan) return lanes[plan.slots[p.slot]].cell;
  // Free-for-all runners commit to a beacon for several beats. They look
  // again sooner if there is more than one other colour on the same ring.
  const delay = [13, 9, 6][g.config.difficulty];
  if (p.goal != null && lanes.some((l) => l.cell === p.goal) && (g.tick + i) % delay !== 0)
    return p.goal;
  const picks = lanes.map(({ cell }, index) => {
    const pressure = g.people.filter((o) => o !== p && siteAt(o.pos) === index).length;
    const hold = Number(site === index && g.towers[index].owner !== p.team) * 5;
    const rank =
      strength(g, p, index) +
      hold -
      travel(g, p.pos, cell) -
      pressure * 6 +
      Number(g.hot === index) * bonusValue(g) * 3 -
      Number(g.towers[index].owner === p.team && !pressure) * 8;
    return { cell, rank };
  });
  return picks.sort((a, b) => b.rank - a.rank)[0].cell;
}
const kitByRole = [
  [0, 1],
  [2, 3],
  [4, 0],
  [3, 1],
  [1, 2],
];
export function shopping(g, p) {
  const plan = g.meet.plans?.[p.team];
  const list =
    plan?.delivery === p.slot
      ? [0, 3]
      : plan?.shape === 4
        ? [4, 1]
        : kitByRole[athletes[p.id].role];
  return list[p.bag.length];
}
export function skillChoice(g, p, i, canUse) {
  const site = siteAt(p.pos),
    inRing = site !== -1 && p.goal === lanes[site].cell;
  const level = g.config.difficulty;
  if ((g.tick + i) % [7, 3, 2][level] !== 0) return -1;
  const allies = g.people.filter(
    (o) => o.team === p.team && o !== p && distance(o.pos, p.pos) <= 4
  );
  if (
    canUse(p, 2) &&
    (p.stamina < 2 || (allies.some((o) => o.stamina <= 1) && athletes[p.id].skills[2].fx.share))
  )
    return 2;
  if (inRing) {
    const contested = g.people.some((q) => q.team !== p.team && siteAt(q.pos) === site);
    if (g.towers[site].owner === p.team && !contested) return -1;
    if (canUse(p, 3) && !p.power && g.tick >= 12 && (level < 2 || contested || g.hot === site))
      return 3;
    if (!p.power && canUse(p, 1)) return 1;
  } else if (p.goal != null && !p.sprint && travel(g, p.pos, p.goal) > 1) {
    if (athletes[p.id].role === 4 && allies.length && canUse(p, 3) && g.tick >= 20) return 3;
    if (canUse(p, 0)) return 0;
  }
  return -1;
}
