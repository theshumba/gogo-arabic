import { mapSize, walkingField, front, atBlock } from './streetMap.js';

const advance = { left: [-16, 0], right: [16, 0], up: [0, -16], down: [0, 16] };
export function paving(from, to, clear, w) {
  if (!clear(from) || !clear(to)) return null;
  const encode = ({ x, y }) => x + y * w,
    decode = (k) => ({ x: k % w, y: Math.floor(k / w) });
  const start = encode(from),
    end = encode(to),
    line = [start],
    history = new Map([[start, null]]);
  for (const k of line) {
    if (k === end) {
      const result = [];
      for (let back = end; back !== start; back = history.get(back)) result.push(decode(back));
      return result.reverse();
    }
    const { x, y } = decode(k);
    const near = Object.values(advance).map(([dx, dy]) => ({ x: x + dx, y: y + dy }));
    const distance = (q) => Math.abs(q.x - to.x) + Math.abs(q.y - to.y);
    near.sort((a, b) => distance(a) - distance(b));
    for (const pt of near) {
      const n = encode(pt);
      if (clear(pt) && !history.has(n)) {
        history.set(n, k);
        line.push(n);
      }
    }
  }
  return null;
}
const direction = (a, b) => (a.x > b.x ? 'left' : a.x < b.x ? 'right' : a.y > b.y ? 'up' : 'down');
export function promenade(farm, place, index, start = null) {
  const clear = walkingField(farm, place),
    { w } = mapSize(place);
  let here = start && clear(start) ? { ...start } : front(place, index, farm[place][index]);
  let course = [],
    target,
    elapsed = 0,
    walked = 0,
    heading = null,
    finish = null,
    rushing = false;
  const block = () => atBlock(place, here);
  const towards = () => (target ? direction(here, target) : here.dir);
  function onward(dir) {
    const dx = advance[dir];
    if (!dx) return false;
    const next = { x: here.x + dx[0], y: here.y + dx[1] };
    here.dir = dir;
    if (clear(next)) target = next;
    return !!target;
  }
  return {
    current: () => ({ ...here }),
    stop() {
      heading = null;
      elapsed = 0;
      finish = null;
      target = null;
      course = [];
      rushing = false;
    },
    active: () => !!target,
    where: block,
    route(i) {
      const dest = front(place, i, farm[place][i]),
        plan = paving(target || here, dest, clear, w);
      if (!plan) return false;
      rushing = finish === i;
      finish = i;
      heading = null;
      course = plan;
      if (!target) target = course.shift();
      if (!target) {
        here.dir = 'up';
        finish = null;
      }
      return true;
    },
    step(dir, repeat = true) {
      heading = repeat ? dir : null;
      finish = null;
      rushing = false;
      course = [];
      if (!target) return onward(dir);
      if (!repeat) {
        const [dx, dy] = advance[dir],
          next = { x: target.x + dx, y: target.y + dy };
        if (clear(next)) course.push(next);
      }
      return true;
    },
    lift(dir) {
      if (dir === heading || !dir) heading = null;
    },
    tick(ms, reduced = false) {
      elapsed += Math.min(84, Math.max(0, ms));
      const duration = rushing ? 132 : 267;
      let arrived = null;
      while (target && (elapsed >= duration || (reduced && finish !== null))) {
        elapsed = Math.max(0, elapsed - duration);
        walked++;
        here = { ...target, dir: towards() };
        target = course.shift();
        if (!target && heading) onward(heading);
        if (!target && finish !== null) {
          here.dir = 'up';
          arrived = finish;
          finish = null;
          rushing = false;
        }
      }
      if (!target) elapsed = 0;
      const p = elapsed / duration,
        delta = target && !reduced ? p : 0;
      return {
        x: Math.round(here.x + ((target?.x ?? here.x) - here.x) * delta),
        y: Math.round(here.y + ((target?.y ?? here.y) - here.y) * delta),
        dir: towards(),
        stride: target && !reduced ? (walked % 2 === 0 ? 1 : 3) * (p < 0.68 ? 1 : 0) : 0,
        arrived,
        index: block(),
        busy: !!target,
      };
    },
  };
}
export function cameraFor(map, pose, zoom, phone) {
  const width = zoom ? Math.min(phone ? 320 : 416, map.w) : map.w,
    height = zoom ? Math.min(phone ? 208 : 288, map.h) : map.h;
  return {
    x: Math.max(0, Math.min(map.w - width, pose.x - width / 2)),
    y: Math.max(0, Math.min(map.h - height, pose.y - height / 2 - 20)),
    w: width,
    h: height,
  };
}
