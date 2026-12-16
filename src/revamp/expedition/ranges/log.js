// Save only choices and replayable presses. Terrain and art are derived.
import { landFor, clear, pathTo, conditions, area } from './land.js';
import { readings, seal, report } from './observations.js';
import { notice } from './season.js';
import { model, playback, press } from './works.js';

const valid = (n, max) => (Number.isInteger(n) && n >= 0 && n <= max ? n : 0);
export function log(st, land = landFor(st.site)) {
  const s = st.ranges?.[st.site] || {};
  const day = valid(s.day, st.turn);
  const v = playback(model(land, day), s.orders);
  const read = valid(s.read, 2),
    work = read === 2 && v.done;
  const depth = work ? valid(s.depth, 3) : 0;
  const stone = depth >= 2 ? valid(s.stone, 2) : 0,
    secret = stone === 2;
  const latch = secret ? valid(s.latch, 2) : 0;
  const choice = latch === 2 ? valid(s.choice, 2) : 0;
  const returned = choice > 0 && !!s.returned;
  const rec = {
    day,
    read,
    work,
    orders: read === 2 ? v.orders : '',
    depth,
    stone,
    secret,
    latch,
    choice,
    returned,
    closed: valid(s.closed, st.turn),
    cuts: 0,
    miss: valid(s.miss, 511),
    cared: returned && depth === 3 && !!s.cared,
  };
  // Derive the cut pattern so an invalid mask cannot block a fresh dig.
  for (let i = 0; i < depth; i++) rec.cuts |= 1 << readings(land, { ...rec, depth: i }).D.answer;
  if (rec.cared) {
    rec.stamp = valid(s.stamp, 15);
    rec.worked = valid(s.worked, 8);
    rec.started = typeof s.started === 'string' ? s.started.slice(0, 2) : '';
  }
  const weather = conditions(st, land, rec);
  const at = clear(land, weather, s.at) ? s.at : land.pins.O;
  return { ...rec, at };
}
export function nextStep(rec, turn) {
  if (rec.read < 2) return 'L';
  if (!rec.work) return 'C';
  if (rec.depth < 2) return 'D';
  if (!rec.secret) return 'U';
  if (!rec.choice) return 'V';
  if (!rec.returned) return turn > rec.closed ? 'L' : 'O';
  if (rec.depth < 3) return 'D';
  return rec.cared ? '' : 'O';
}
export function price(weather, rec) {
  return rec.returned
    ? 0
    : weather.dim || ['Heat wave', 'Dust storm', 'Electrical storm'].includes(weather.weather)
      ? 2
      : 1;
}
export function survey(st) {
  const land = landFor(st.site),
    r = log(st, land);
  const weather = conditions(st, land, r),
    here = area(land, r.at),
    goal = nextStep(r, st.turn);
  return {
    land,
    r,
    weather,
    here,
    goal,
    clue: readings(land, r),
    cost: price(weather, r),
    atPin: r.at === land.pins[here],
  };
}
export function rangeMove(st, a) {
  if (a.site !== st.site || st.below?.site === st.site) return st;
  const { land, r, here, goal, weather, clue, cost, atPin } = survey(st);
  function save(patch, inventory = {}) {
    return { ...st, ...inventory, ranges: { ...st.ranges, [st.site]: { ...r, ...patch } } };
  }
  if (a.act === 'enter' && st.backcountry !== st.site)
    return save({ day: st.ranges?.[st.site] ? r.day : st.turn }, { backcountry: st.site });
  if (st.backcountry !== st.site) return st;
  if (a.act === 'exit') return { ...st, backcountry: null };
  if (a.act === 'walk') {
    if (!pathTo(land, weather, r.at, a.cell)) return st;
    const moved = a.cell === r.at ? st : save({ at: a.cell });
    if (['press', 'note'].includes(a.then)) return rangeMove(moved, { ...a, act: a.then });
    return moved;
  }

  const health = (d) => ({
    ...st.health,
    [land.world.id]: Math.min(5, Math.max(1, weather.health + d)),
  });
  if (a.act === 'tend' && r.cared && here === 'L') {
    const job = notice(land, r, weather);
    if (job.done || r.at !== job.cells[job.side] || a.value !== job.answer || !st.supplies)
      return st;
    if (!job.ready) return save({ worked: job.marker, started: job.token });
    return save(
      { stamp: r.stamp | job.marker, started: '', worked: 0 },
      {
        supplies: st.supplies - 1,
        health: health(1),
        fares: st.fares + 1,
        samples: st.samples + (weather.season === land.site.season ? 2 : 1),
      }
    );
  }
  if (!goal || here !== goal) return st;
  const miss = (i) => save({ miss: r.miss | (1 << i) });
  switch (a.act) {
    case 'note': {
      if (here !== 'U' && (here !== 'L' || r.read === 2)) break;
      const t = clue[here],
        i = t.cells.indexOf(r.at);
      if (i < 0) break;
      if (i !== t.answer) return miss(i);
      if (here === 'L') return save({ read: r.read + 1, miss: 0 });
      return save({ stone: r.stone + 1, secret: r.stone === 1, miss: 0 });
    }
    case 'undo':
    case 'reset':
      if (here === 'C' && r.orders)
        return save({ orders: a.act === 'undo' ? r.orders.slice(0, -1) : '' });
      break;
    case 'press': {
      if (here !== 'C' || r.orders.length >= 90) break;
      const i = land.plate.indexOf(r.at),
        m = model(land, r.day),
        v = playback(m, r.orders);
      if (i < 0 || press(m, v.state, i) === v.state) break;
      const orders = r.orders + i,
        work = playback(m, orders).done;
      return save({ orders, work }, work ? { supplies: Math.min(6, st.supplies + 2) } : {});
    }
    case 'dig': {
      if (
        here !== 'D' ||
        st.supplies < cost ||
        !Number.isInteger(a.tool) ||
        a.tool < 0 ||
        a.tool > 2
      )
        break;
      const i = land.dig.indexOf(r.at);
      if (i < 0 || r.depth === 3) break;
      if (i !== clue.D.answer) return miss(i);
      if (a.tool !== clue.D.tool) break;
      return save(
        { depth: r.depth + 1, cuts: r.cuts | (1 << i), miss: 0 },
        { supplies: st.supplies - cost, samples: st.samples + 1 }
      );
    }
    case 'stamp':
      if (here === 'V' && atPin && r.latch < 2 && a.value === seal(land, r).answer)
        return save({ latch: r.latch + 1 });
      break;
    case 'care': {
      if (here !== 'V' || !atPin || r.latch !== 2 || ![1, 2].includes(a.value)) break;
      const road = a.value === 1;
      return save(
        { choice: a.value, closed: st.turn },
        road ? { fares: st.fares + 2 } : { supplies: 6, health: health(1) }
      );
    }
    case 'inspect':
      if (atPin && here === 'L' && r.choice && st.turn > r.closed)
        return save({ returned: true }, { health: health(1) });
      break;
    case 'file':
      if (atPin && here === 'O' && r.depth === 3 && a.value === report(r).answer)
        return save(
          { cared: true },
          { samples: st.samples + (r.choice === 2 ? 2 : 1), fares: st.fares + 1 }
        );
      break;
  }
  return st;
}
