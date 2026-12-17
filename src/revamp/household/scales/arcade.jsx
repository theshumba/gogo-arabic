import { useLayoutEffect, useMemo, useRef } from 'react';
import { paint, frame, tiltFor } from './beam.js';
import { yard } from './yard.js';

// Both pans hang vertically. The beam swings around the central pin.
// Restarting a swing from its current angle avoids a jump on quick taps.
export default function Arcade({ t, h, still, closed }) {
  const ref = useRef(null),
    arm = useRef(null);
  const lane = t.lane,
    season = Math.floor((h.day - 1) / 7) % 4,
    period = h.town.period,
    level = t.level;
  const view = useMemo(() => {
    const bg = document.createElement('canvas');
    [bg.width, bg.height] = frame;
    const q = { lane, season, period, level };
    yard(bg.getContext('2d'), q);
    return { bg, q };
  }, [lane, season, period, level]);
  const { bg, q } = view;
  const { target, job } = t;
  const tied = closed || !!t.work?.tied;
  const mask = closed ? t.mask : t.work?.mask || 0;
  useLayoutEffect(() => {
    const ctx = ref.current.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const dest = tiltFor(target, mask),
      initial = arm.current ?? dest;
    const start = performance.now(),
      diff = initial - dest;
    let id;
    function tick(now) {
      const time = (now - start) / 1000,
        run = !still && diff !== 0 && time < 0.54;
      const move = run
        ? Math.exp(-9.8 * time) * (Math.cos(16 * time) + 0.6125 * Math.sin(16 * time))
        : 0;
      arm.current = Math.max(-0.238, Math.min(0.238, dest + move * diff));
      paint(ctx, { ...q, target, mask, tied, job }, arm.current, bg);
      if (run) id = requestAnimationFrame(tick);
    }
    tick(start);
    return () => cancelAnimationFrame(id);
  }, [q, bg, target, job, tied, mask, still]);
  const result =
    tied || t.picked === target
      ? 'Both pans are level.'
      : t.picked < target
        ? 'The parcel is heavier.'
        : 'The brass weights are heavier.';
  return (
    <canvas
      className="bs-view"
      role="img"
      aria-label={t.street + ' Lane. ' + result}
      width={frame[0]}
      height={frame[1]}
      ref={ref}
    />
  );
}
