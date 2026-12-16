// One tick is one 16-pixel step. A full match can be recovered from its draft
// and a small list of orders. A spectator plays through the same simulation.
import { courses, scale } from './match.js';
import { athletes, kit, legal, sideCount, teamColours } from './athletes.js';
import {
  lanes,
  camps,
  startCells,
  distance,
  walkable,
  stepToward,
  isTarget,
  alternateTile,
  siteAt,
  directions,
  episode,
  gameLength,
  cols,
} from './court.js';

export const weatherRule = {
  Rain: 'Springs refill ten beats sooner.',
  'Dust storm': 'Markets provide five extra tokens.',
  Blizzard: 'Stamina returns two beats sooner.',
};
export const seasons = ['Blossom', 'High sun', 'Harvest', 'Lanterns'];
export const inPlay = (g) => g && g.tick < gameLength;
const maxEnergy = (p) => athletes[p.id].capacity + Number(p.badge === 2) * 2;
const fill = (p, n) => {
  p.stamina = Math.min(maxEnergy(p), p.stamina + n);
};
const targetLane = (cell) => lanes.findIndex((l) => l.cell === cell);
const has = (p, n) => p.bag.includes(n);
const sideName = (g, team) =>
  g.config.format === 'open' ? athletes[g.people[team].id].name : teamColours[team];
const near = (g, p, r) => g.people.filter((o) => p.team === o.team && distance(p.pos, o.pos) <= r);
const indexAt = (g, lane) => g.towers[lane]?.owner;
const lit = (g) => Math.floor(Math.min(gameLength - 1, g.tick) / episode);
export const ceiling = maxEnergy;
export const laneType = (g, i) =>
  (courses[g.config.course].terrain[i] + g.season * 3 + lit(g) * 5) % 24;
export function openCourt(config) {
  if (!legal(config) || !Number.isInteger(config.course) || !courses[config.course])
    throw new Error('Invalid fixture');
  const n = sideCount(config.format),
    starts = startCells(config.format);
  const people = config.picks.map((id, i) => {
    const a = athletes[id],
      team = Math.floor(i / n);
    const badge = i === 0 ? config.badge : (i + config.seed + id) % 3;
    return {
      id,
      team,
      slot: i % n,
      row: a.row,
      pos: starts[i],
      dir: starts[i] % cols < 12 ? 2 : 1,
      prev: starts[i],
      stamina: a.capacity + Number(badge === 2) * 2,
      badge,
      coins: 25,
      bag: [],
      cd: [0, 0, 0, 0],
      cue: 'alam',
      goal: i === 0 ? lanes[1].cell : null,
      home: [1, 0, 2, 0, 2][i % n],
      sprint: badge === 0 ? 3 : 0,
      power: 0,
      boost: 0,
      flash: 0,
      moves: 0,
      stops: 0,
      calls: 0,
      captures: 0,
      time: 0,
      assists: 0,
    };
  });
  return {
    config,
    tick: 0,
    weather: courses[config.course].weather,
    hot: config.seed % 3,
    people,
    season: config.season ?? 0,
    stock: [0, 0, 0, 0],
    towers: lanes.map(() => ({ owner: null, claim: null, progress: 0 })),
    score: Array(people.length / n).fill(0),
    order: null,
    feed: [],
    result: null,
  };
}

function clone(g) {
  return {
    ...g,
    towers: g.towers.map((t) => ({ ...t })),
    score: [...g.score],
    stock: [...g.stock],
    people: g.people.map((p) => ({ ...p, cd: [...p.cd] })),
    feed: [...g.feed],
  };
}
function announce(g, note, kind = 'play') {
  g.feed = [{ at: g.tick + 1, note, kind }, ...g.feed].slice(0, 8);
}
export function canBuy(p, index) {
  return (
    Number.isInteger(index) &&
    kit[index] &&
    p.coins >= kit[index].price &&
    p.bag.length < 2 &&
    !has(p, index)
  );
}
function buy(p, index) {
  if (!canBuy(p, index)) return;
  p.bag = [...p.bag, index];
  p.coins -= kit[index].price;
}
export function canUse(p, index) {
  const move = athletes[p.id].skills[index];
  return Number.isInteger(index) && !!move && p.cd[index] === 0 && p.stamina >= move.cost;
}
function power(g, p, index) {
  if (!canUse(p, index)) return false;
  const a = athletes[p.id],
    move = a.skills[index],
    fx = move.fx;
  p.cd[index] = Math.max(5, move.cd - (a.role === 3 ? 2 : 0) - (has(p, 3) ? 3 : 0));
  p.stamina -= move.cost;
  p.calls++;
  const crew = fx.share ? near(g, p, fx.share) : [p];
  for (const friend of crew) {
    if (fx.sprint)
      friend.sprint = Math.max(
        friend.sprint,
        fx.sprint + (athletes[friend.id].role === 0 ? 2 : 0) + (has(friend, 0) ? 3 : 0)
      );
    if (fx.restore) fill(friend, fx.restore);
    if (fx.power) {
      friend.power = Math.max(friend.power, fx.power);
      friend.boost = Math.max(friend.boost, fx.duration);
    }
    if (fx.reset != null) friend.cd[fx.reset] = 0;
    if (fx.refresh) friend.cd = [0, 0, 0, p.cd[3]];
    if (fx.coins) friend.coins += fx.coins;
    friend.flash = 5;
  }
  p.assists += crew.length - 1;
  if (fx.restock) {
    const empty = camps
      .map((c, i) => [i, g.stock[i] ? distance(p.pos, c.cell) : Infinity])
      .sort((a, b) => a[1] - b[1])[0];
    if (empty && Number.isFinite(empty[1])) g.stock[empty[0]] = 0;
  }
  if (p === g.people[0])
    announce(g, move.name + (crew.length > 1 ? ' · ' + crew.length + ' runners' : ''), 'skill');
  return true;
}
function collect(g, p) {
  const i = camps.findIndex((c) => c.cell === p.pos);
  if (i < 0 || g.stock[i]) return;
  const spring = camps[i].type === 'spring';
  const extra = athletes[p.id].role === 2 ? 10 : 0;
  p.coins += extra + (spring ? 5 : g.weather === 'Dust storm' ? 25 : 20);
  if (spring) {
    fill(p, 4);
    p.sprint = Math.max(p.sprint, 5);
  }
  if (has(p, 4)) fill(p, 3);
  g.stock[i] = spring && g.weather === 'Rain' ? 30 : 40;
  p.stops++;
  p.flash = 4;
  if (p === g.people[0])
    announce(
      g,
      camps[i].name + ' · ' + (spring ? 'Fresh water and a sprint' : 'Supplies collected'),
      'camp'
    );
}
export function strength(g, p, i) {
  const a = athletes[p.id];
  const surface = Math.round(10 * scale(a.element, laneType(g, i)));
  const anchor = Number(a.role === 1 && indexAt(g, i) === p.team) * 4;
  const company =
    Number(a.role === 4 && (g.config.format === 'open' || near(g, p, 3).length > 1)) * 3;
  return (
    surface +
    anchor +
    company +
    (p.badge === 1 && g.hot === i ? 2 : 0) +
    (has(p, 2) ? 2 : 0) +
    p.power
  );
}
function capture(g, i) {
  const t = g.towers[i],
    count = g.score.map(() => 0);
  const group = g.people.filter((p) => siteAt(p.pos) === i);
  for (const p of group) {
    count[p.team] += strength(g, p, i);
    p.time++;
  }
  const [first, second] = count.map((s, i) => [i, s]).sort((a, b) => b[1] - a[1]);
  const [team, max] = first;
  if (max > second[1]) {
    const pace = Math.min(35, Math.max(3, max - second[1]));
    if (t.claim === team || t.claim == null) {
      t.claim = team;
      t.progress = Math.min(100, t.progress + pace);
    } else {
      t.progress -= pace;
      if (t.progress <= 0) {
        t.owner = null;
        t.claim = team;
        t.progress = -t.progress;
      }
    }
    if (t.progress >= 100 && t.owner !== team) {
      t.owner = team;
      g.score[team] += 3;
      for (const p of group.filter((o) => o.team === team)) {
        p.captures++;
        p.coins += 5;
        p.flash = 5;
      }
      announce(g, sideName(g, team) + ' lit ' + lanes[i].name + ' · +3', 'flag');
    }
  }
  if (t.owner != null && (g.tick + 1) % 4 === 0) g.score[t.owner] += i === g.hot ? 2 : 1;
}

function botGoal(g, p, index) {
  const open = g.config.format === 'open';
  const diff = g.config.difficulty;
  const called = p.team === 0 && g.order?.expires > g.tick && g.order.slot === p.slot;
  if (called) return lanes[g.order.lane].cell;
  const tactic = p.team === 0 && !open ? g.config.tactic : 0;
  if (tactic === 1) return lanes[p.home].cell;
  if (tactic === 2 && p.slot <= 2) return lanes[g.hot].cell;
  if (p.goal != null && g.tick % 8 !== index % 8) return p.goal;
  const scout = athletes[p.id].role === 2;
  let target = p.home;
  if (open) {
    target = (index + g.config.seed + lit(g)) % 3;
    if (diff > 0 && g.tick > 15)
      target = lanes
        .map((lane, i) => [
          i,
          (indexAt(g, i) == null ? 8 : 0) +
            (i === g.hot ? 10 : 0) -
            distance(p.pos, lane.cell) -
            g.people.filter((o) => o !== p && siteAt(o.pos) === i).length * 5,
        ])
        .sort((a, b) => b[1] - a[1])[0][0];
  } else if (p.slot === 0 || p.slot >= 3) {
    const flex = (lit(g) + g.config.seed + Math.floor(index / 3)) % 3;
    target = diff > 0 && (p.slot === 0 || p.slot === 3) ? g.hot : flex;
    if (diff === 2 && g.tick > 18) {
      const order = lanes.map((l, i) => [
        i,
        (i === g.hot ? 12 : 0) +
          (indexAt(g, i) !== p.team ? 6 : 0) +
          strength(g, p, i) -
          distance(p.pos, l.cell) -
          g.people.filter((o) => o !== p && o.team === p.team && siteAt(o.pos) === i).length * 10,
      ]);
      target = order.sort((a, b) => b[1] - a[1])[0][0];
    }
  } else if (diff === 0 && g.tick % 30 < 5) target = (p.home + 1) % 3;

  if ((scout || p.slot >= 3 || open || tactic === 3) && p.stops < 4) {
    const range = p.stamina < 2 || tactic === 3 ? 7 : 4;
    const campsNear = camps.filter((c, j) => !g.stock[j] && distance(p.pos, c.cell) <= range);
    if (campsNear.length && (tactic === 3 || g.tick < 8 || p.stamina < 2 || g.tick % 45 < 10)) {
      return campsNear.sort((a, b) => distance(p.pos, a.cell) - distance(p.pos, b.cell))[0].cell;
    }
  }
  return lanes[target].cell;
}
function bot(g, p, i) {
  const diff = g.config.difficulty;
  const lane = siteAt(p.pos);
  if (p.bag.length < 2 && g.tick % 6 === i % 6) {
    const plan = [(p.id + 1) % 5, (p.id + 3) % 5];
    buy(p, plan[p.bag.length]);
  }
  p.goal = botGoal(g, p, i);
  if ((g.tick + i) % (diff === 0 ? 9 : diff === 1 ? 4 : 2) !== 0) return;
  if (p.stamina <= 1 && canUse(p, 2)) power(g, p, 2);
  else if (lane >= 0 && p.goal === lanes[lane].cell) {
    if (canUse(p, 3) && g.tick > 15) power(g, p, 3);
    else if (!p.power) power(g, p, 1);
  } else if (!p.sprint) power(g, p, 0);
}
function move(g, p, i, occupied) {
  const from = p.pos,
    lane = targetLane(p.goal);
  const dest = lane >= 0 ? alternateTile(lane, from, occupied, i) : p.goal;
  if (from === dest || dest == null) return;
  occupied.delete(from);
  const next = stepToward(from, dest, occupied, g.tick + i, lane);
  if (from !== next) {
    p.dir = { 1: 2, '-1': 1, [cols]: 0, [-cols]: 3 }[next - from];
    p.pos = next;
    p.moves++;
    collect(g, p);
    if (p.pos === p.goal) {
      const stopped = camps.some((c) => c.cell === p.goal);
      p.goal = stopped && p.resume != null ? p.resume : null;
      p.resume = null;
    }
  }
  occupied.add(p.pos);
}
function order(g, command) {
  const p = g.people[0];
  if (canBuy(p, command.buy)) buy(p, command.buy);
  if (Number.isInteger(command.lane) && lanes[command.lane]) {
    p.goal = lanes[command.lane].cell;
    p.cue = lanes[command.lane].word;
    p.resume = null;
    if (g.config.format !== 'open' && command.rally) {
      const allies = g.people.filter((o) => o.team === 0 && o !== p);
      const others = allies.filter((o) => siteAt(o.pos) !== command.lane);
      const help = (others.length ? others : allies).sort(
        (a, b) => distance(a.pos, p.goal) - distance(b.pos, p.goal)
      )[0];
      g.order = { slot: help.slot, lane: command.lane, expires: g.tick + 24 };
      announce(
        g,
        athletes[help.id].name + ' joins you at ' + lanes[command.lane].name + '.',
        'order'
      );
    }
  } else if (isTarget(command.goal)) {
    p.resume =
      camps.some((c) => c.cell === command.goal) && targetLane(p.goal) >= 0 ? p.goal : null;
    p.goal = command.goal;
    p.cue = camps.find((c) => c.cell === command.goal)?.word ?? 'masar';
  } else if (directions.includes(command.step)) {
    p.cue = { [cols]: 'janub', [-cols]: 'shamal', 1: 'sharq', '-1': 'gharb' }[command.step];
    p.goal = walkable.has(p.pos + command.step) ? p.pos + command.step : null;
    p.resume = null;
  } else if (command.hold) {
    p.cue = 'waqfa';
    p.goal = null;
    p.resume = null;
  }
  if (canUse(p, command.skill)) {
    p.cue = athletes[p.id].skills[command.skill].word;
    power(g, p, command.skill);
  }
}

export function tick(before, command = {}) {
  if (!inPlay(before)) return before;
  const g = clone(before);
  g.hot = (g.config.seed + lit(g)) % 3;
  g.stock = g.stock.map((n) => Math.max(0, n - 1));
  for (const p of g.people) {
    p.prev = p.pos;
    p.via = null;
    if (g.tick % 18 === 17) p.coins += 5;
    if ((g.tick + 1) % ((has(p, 1) ? 6 : 8) - (g.weather === 'Blizzard' ? 2 : 0)) === 0) fill(p, 1);
  }
  if (!g.config.watching) order(g, command);
  for (const [i, p] of g.people.entries()) if (i > 0 || g.config.watching) bot(g, p, i);
  const occupied = new Set(g.people.map((p) => p.pos));
  for (let n = 0; n < g.people.length; n++) {
    const i = (g.tick + n) % g.people.length;
    const p = g.people[i];
    move(g, p, i, occupied);
    if (p.sprint && p.goal != null && p.pos !== p.prev) {
      p.via = p.pos;
      move(g, p, i, occupied);
    }
  }
  for (let i = 0; i < 3; i++) capture(g, i);
  for (const p of g.people) {
    p.cd = p.cd.map((n) => Math.max(0, n - 1));
    p.flash = Math.max(0, p.flash - 1);
    p.sprint = Math.max(0, p.sprint - 1);
    p.boost = Math.max(0, p.boost - 1);
    if (!p.boost) p.power = 0;
  }
  g.tick++;
  if (inPlay(g)) g.hot = (g.config.seed + lit(g)) % 3;
  if (!inPlay(g)) {
    const top = Math.max(...g.score);
    const winners = g.score.map((n, i) => (n === top ? i : null)).filter((i) => i != null);
    g.result = {
      winners,
      top,
      winner: winners.length === 1 ? winners[0] : null,
      place: 1 + g.score.filter((v) => v > g.score[0]).length,
    };
  }
  return g;
}

export function replay(fixture, until = gameLength) {
  let g = openCourt(fixture.config);
  const frames = [g];
  for (let i = 0; i < Math.min(gameLength, until); i++) {
    g = tick(g, fixture.orders[i] || {});
    frames.push(g);
  }
  return frames;
}
