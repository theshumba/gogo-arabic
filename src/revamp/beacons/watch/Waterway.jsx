import { useEffect, useRef } from 'react';
import { loadArt } from '../courtArt.js';
import { useSettings } from '../../shell/settings.js';
import { size, spot, pitch, background } from './harbour.js';
import { journey } from './crossing.js';
import { report } from './pilot.js';
import { stride, height } from './lanes.js';

function point(p, q, t) {
  if (!p || t >= 1 || q.pos === p.pos || q.steps !== p.steps + 1) return spot(q.pos);
  const two = q.wave >= 0,
    first = two && t < 0.5;
  const u = two ? t * 2 - (first ? 0 : 1) : t;
  const a = spot(!two || first ? p.pos : q.wave),
    b = spot(first ? q.wave : q.pos);
  const f = u * u * (3 - 2 * u);
  return a.map((n, i) => Math.round(n + (b[i] - n) * f));
}
// At rest only the water and lamps move. Cache the landscape for a travelling
// crew. A delta of more than one beat is a return, reset or change of course.
export function Waterway({ b, g, rival = null, row = 5, trail = [], tap, label }) {
  const ref = useRef(null),
    still = useSettings().reducedMotion;
  const latest = useRef(null),
    position = useRef(null);
  const routeKey = trail.join(',');
  latest.current = { b, g, rival, row, trail };
  useEffect(() => {
    const c = ref.current,
      ctx = c?.getContext('2d');
    if (!ctx) return;
    const back = document.createElement('canvas');
    back.width = size[0];
    back.height = size[1];
    const bg = back.getContext('2d');
    if (!bg) return;
    const id = b.col * 3 + b.stage;
    let closed = false,
      players = null,
      raf = 0,
      timer = 0,
      last = -1;
    const draw = (time) => {
      if (closed) return;
      const f = latest.current;
      const old = position.current;
      if (!old || old.id !== id || old.g.steps !== f.g.steps || old.g.pos !== f.g.pos)
        position.current = {
          g: f.g,
          rival: f.rival,
          id,
          start: time,
          from: old?.id === id ? old.g : null,
          other: old?.id === id ? old.rival : null,
        };
      const { from, other, start } = position.current;
      const t =
        still || !from || from.steps + 1 !== f.g.steps ? 1 : Math.min(1, (time - start) / 235);
      const tick = still ? 0 : Math.floor(time / 130) % 240;
      if (tick !== last) {
        background(bg, f.b, tick);
        last = tick;
      }
      journey(ctx, players, f.b, f.g, {
        back,
        tick,
        here: point(from, f.g, t),
        row: f.row,
        trail: f.trail,
        travelling: t < 1,
        ghost: f.rival ? point(other, f.rival, t) : null,
      });
      if (!still) {
        if (t < 1) raf = requestAnimationFrame(draw);
        else
          timer = setTimeout(() => {
            if (!closed) raf = requestAnimationFrame(draw);
          }, 129);
      }
    };
    draw(performance.now());
    loadArt()
      .then((img) => {
        if (closed) return;
        players = img.people;
        if (still) draw(performance.now());
      })
      .catch(() => {});
    return () => {
      closed = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [
    b.col,
    b.stage,
    b.season,
    g.steps,
    g.pos,
    g.picked,
    rival?.pos,
    rival?.steps,
    routeKey,
    still,
    row,
  ]);
  function mark(e) {
    if (!tap) return;
    const box = e.currentTarget.getBoundingClientRect(),
      [x, y] = spot(0);
    const X = Math.round((((e.clientX - box.left) * size[0]) / box.width - x) / pitch);
    const Y = Math.round((((e.clientY - box.top) * size[1]) / box.height - y) / pitch);
    if (X >= 0 && X < stride && Y >= 0 && Y < height) tap(X + Y * stride);
  }
  return (
    <canvas
      className={'lc-course hw-painted' + (tap ? '' : ' hw-static')}
      width={size[0]}
      height={size[1]}
      role="img"
      aria-label={(label ? label + '. ' : '') + report(b, g)}
      ref={ref}
      onClick={mark}
    />
  );
}
