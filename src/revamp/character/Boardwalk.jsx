import { useEffect, useRef } from 'react';
import { view, point, at, destAt, facing, merchantWord } from './quays.js';
import { paintHarbour, paintTraveller } from './quayArt.js';

const beat = 1000 / 60,
  turn = 8 * beat,
  stepTime = 16 * beat;
const dimensions = (width) => (width < 420 ? [19, 13] : width < 600 ? [24, 16] : [30, 19]);
// Keep all camera easing in native pixels. A changing camera needs one
// extra strip of street tiles. Cache those, then move the walker separately.
function camera(from, pos, w, h, t) {
  const a = view(from, w, h),
    b = view(pos, w, h),
    x = Math.min(a.x, b.x),
    y = Math.min(a.y, b.y);
  const page = { x, y, w: w + Math.abs(a.x - b.x), h: h + Math.abs(a.y - b.y) };
  return {
    page,
    dx: Math.round(16 * (x - a.x - (b.x - a.x) * t)),
    dy: Math.round(16 * (y - a.y - (b.y - a.y) * t)),
  };
}

export default function Boardwalk({ p, goal, trail, motion, progress, finish, walk, still, wave }) {
  const surface = useRef(null),
    done = useRef(finish),
    box = useRef(null);
  useEffect(() => {
    done.current = finish;
  });
  useEffect(() => {
    surface.current.focus({ preventScroll: true });
  }, []);
  const { work } = p,
    t = work.active;
  const target = goal.position,
    route = trail.join(',');
  useEffect(() => {
    const node = surface.current,
      g = node.getContext('2d');
    if (!g) return;
    const fit = { ...p.fit, tools: p.kit },
      hand =
        t.choice !== -1 ? merchantWord(t.id) : t.bag.length ? merchantWord(t.bag.at(-1)) : null;
    const cache = document.createElement('canvas'),
      base = cache.getContext('2d');
    const squares = motion?.squares || [],
      crumbs = route ? route.split(',').map(Number) : [];
    const start = performance.now();
    const pivot = motion && motion.dir !== t.dir ? turn : 0;
    const duration = motion?.bump ? turn * 2 : pivot + squares.length * stepTime;
    let id,
      delay,
      last = '';
    function paint(now) {
      const elapsed = Math.max(0, now - start);
      const end = motion && (still || elapsed >= duration);
      const [w, h] = dimensions(node.parentNode.clientWidth);
      if (node.width !== 16 * w || node.height !== 16 * h) {
        node.width = 16 * w;
        node.height = 16 * h;
        g.imageSmoothingEnabled = false;
      }
      const count = motion ? Math.max(0, (elapsed - pivot) / stepTime) : 0;
      const index = end ? squares.length : Math.min(squares.length, Math.floor(count));
      if (motion) progress.current = index;
      const from = squares[index - 1] ?? t.pos;
      const pos = elapsed < pivot && !end ? from : (squares[index] ?? from);
      const dir =
        facing(from, pos) || facing(squares[index - 2] ?? t.pos, from) || motion?.dir || t.dir;
      const amount = from === pos ? 1 : Math.round((count - index) * 16) / 16;
      const { page, dx, dy } = camera(from, pos, w, h, amount);
      box.current = view(pos, w, h);
      const frame = still ? Number(wave) : Math.floor(elapsed / 215);
      const key = [page.x, page.y, page.w, page.h, index, frame].join(',');
      if (last !== key) {
        cache.width = page.w * 16;
        cache.height = page.h * 16;
        paintHarbour(base, page, {
          mode: work.light,
          awards: work.records,
          frame,
          goal: squares.at(-1) ?? target,
          route: squares.length ? squares.slice(index) : crumbs,
        });
        last = key;
      }
      g.drawImage(cache, dx, dy);
      g.save();
      g.translate(dx, dy);
      if (motion?.bump && !end) {
        const [x, y] = point(from),
          [a, b] = point(from + { up: -72, down: 72, left: -1, right: 1 }[dir]);
        const bounce = Math.round(Math.sin((elapsed / duration) * Math.PI) * 3);
        g.translate((a - x) * bounce, (b - y) * bounce);
      }
      paintTraveller(g, page, {
        pos,
        from,
        fit,
        dir,
        hand,
        elapsed: amount,
        steps: t.steps + index,
        frame,
        action: wave && !motion ? 'emote' : 'idle',
      });
      g.restore();
      if (end) {
        done.current(squares.length);
        return;
      }
      if (motion) id = requestAnimationFrame(paint);
      else if (!still)
        delay = setTimeout(() => {
          id = requestAnimationFrame(paint);
        }, 210);
    }
    paint(start);
    const resize = () => {
      if (still && !motion) paint(performance.now());
    };
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(delay);
      window.removeEventListener('resize', resize);
    };
  }, [t, p.fit, p.kit, target, route, motion, progress, still, wave, work.light, work.records]);
  function tap(e) {
    if (motion || !box.current) return;
    const frame = box.current,
      b = surface.current.getBoundingClientRect();
    const x = frame.x + Math.floor((frame.w * (e.clientX - b.left)) / b.width),
      y = frame.y + Math.floor((frame.h * (e.clientY - b.top)) / b.height);
    walk(destAt(at(x, y)));
  }
  return (
    <div className="wc-street-frame">
      <canvas
        ref={surface}
        tabIndex={0}
        width={304}
        height={208}
        className="wc-street"
        onClick={tap}
        aria-label="Harbour streets. Tap a counter, follow the gold dots or walk with the arrow keys."
      />
    </div>
  );
}
