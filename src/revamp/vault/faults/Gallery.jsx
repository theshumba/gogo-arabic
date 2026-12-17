import { useLayoutEffect, useRef, useMemo } from 'react';
import { back, paint, view } from './stage.js';
import { useSettings } from '../../shell/settings.js';

export default function Gallery({ panel, state, description }) {
  const ref = useRef(null),
    prior = useRef(null);
  const { reducedMotion } = useSettings();
  const bg = useMemo(() => {
    const wall = document.createElement('canvas');
    [wall.width, wall.height] = view;
    back(wall.getContext('2d'), panel.id);
    return wall;
  }, [panel]);
  useLayoutEffect(() => {
    const ctx = ref.current.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const before = prior.current ?? state;
    const change = before.some((n, i) => n !== state[i]) && !reducedMotion;
    let animation;
    const start = performance.now();
    function frame(now) {
      const t = change ? Math.min(1, (now - start) / 460) : 1;
      const ease = t * t * (3 - 2 * t);
      const values = state.map((n, i) => before[i] + (n - before[i]) * ease);
      paint(ctx, panel, state, values, change ? Math.sin(t * Math.PI) : 0, bg);
      prior.current = values;
      if (t < 1) animation = requestAnimationFrame(frame);
    }
    frame(start);
    return () => cancelAnimationFrame(animation);
  }, [panel, bg, state, reducedMotion]);
  return (
    <canvas
      className="ff-picture"
      ref={ref}
      width={view[0]}
      height={view[1]}
      aria-label={description}
      role="img"
    />
  );
}
