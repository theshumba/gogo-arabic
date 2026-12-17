import { useState, useRef, useEffect } from 'react';
import { readLook } from '../../shell/looks.js';
import { traveller } from '../../character/traveller.js';
import { loadArt } from '../fieldPaint.js';
import { foregroundMotion, paintYard } from './setting.js';
import { approach, bearing, center, screen } from './plans.js';

export const strideMs = 16000 / 60;
const position = (n, m, now) => {
  const pt = center(n);
  if (!m) return { point: pt, dir: 'up', step: 0 };
  if (!m.to) return { point: pt, dir: m.dir, step: 0 };
  const from = center(m.at),
    to = center(m.to);
  const u = Math.min(1, Math.max(0, (now - m.start) / strideMs));
  return {
    point: from.map((x, i) => x + (to[i] - x) * u),
    dir: bearing(m.at, m.to),
    step: Math.floor((now - m.began) / 106) % 4,
  };
};
export default function Stalls({ market: m, motion, slow, locate, aim }) {
  const node = useRef(null),
    [art, load] = useState(),
    [row] = useState(() => traveller(readLook().row));
  const { board, pos, today, job, order, data, plates } = m;
  useEffect(() => {
    let ok = true;
    loadArt().then((assets) => {
      if (ok) load(assets);
    });
    return () => {
      ok = false;
    };
  }, []);
  const yard = useRef(null);
  useEffect(() => {
    if (!art) return;
    const ctx = node.current.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const key = [board.world.id, board.season, board.done, job.stage, data.found].join('.');
    if (yard.current?.key !== key) {
      const cut = document.createElement('canvas');
      [cut.width, cut.height] = screen;
      yard.current = { key, cut, ctx: cut.getContext('2d'), tick: -1 };
    }
    const cache = yard.current;
    let raf = 0,
      timer = 0;
    const walk = motion.to !== undefined;
    function draw() {
      if (document.hidden) return;
      const now = performance.now(),
        tick = slow ? 0 : Math.floor(now / 148);
      if (tick !== cache.tick) {
        paintYard(cache.ctx, art, board, tick, {
          supplied: order.stations.slice(0, job.stage),
          secret: data.found ? plates.right : -1,
        });
        cache.tick = tick;
      }
      ctx.drawImage(cache.cut, 0, 0);
      foregroundMotion(ctx, art, board, pos, row, {
        ...position(pos, motion, now),
        weather: today.weather,
        tick,
        locate,
      });
      if (!slow) {
        if (walk) raf = requestAnimationFrame(draw);
        else timer = setTimeout(draw, 151);
      }
    }
    function stop() {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    }
    function start() {
      stop();
      draw();
    }
    start();
    document.addEventListener('visibilitychange', start);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', start);
    };
  }, [
    art,
    row,
    board,
    job.stage,
    data.found,
    order,
    slow,
    pos,
    plates.right,
    motion,
    locate,
    today.weather,
  ]);
  function point(event) {
    const r = node.current.getBoundingClientRect();
    const x = Math.floor((((event.clientX - r.left) / r.width) * screen[0]) / 16);
    const y = Math.floor((((event.clientY - r.top) / r.height) * screen[1]) / 16);
    aim(approach(board, x, y));
  }
  return (
    <canvas
      ref={node}
      className="ef-country ym-street"
      width={screen[0]}
      height={screen[1]}
      onClick={point}
      role="img"
      aria-label={
        board.title +
        '. Three doors to the north, three marked crossings and two covered benches. Use the signs below to walk.'
      }
    />
  );
}
