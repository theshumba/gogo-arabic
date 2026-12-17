import { useEffect, useLayoutEffect, useMemo, useState, useRef } from 'react';
import { CAST_URL, readLook } from '../../shell/looks.js';
import { traveller } from '../../character/traveller.js';
import { size, background, animate, post, rail } from './wireArt.js';
export default function Carriage({ order, steps, focus, done, still, move }) {
  const ref = useRef(null);
  const [who] = useState(() => traveller(readLook().row));
  const [cast, show] = useState(null);
  const base = useMemo(() => {
    const layer = document.createElement('canvas');
    layer.width = size[0];
    layer.height = size[1];
    background(layer.getContext('2d'), order);
    return layer;
  }, [order]);
  useEffect(() => {
    const img = new Image();
    img.onload = () => show(img);
    img.src = CAST_URL;
    return () => {
      img.onload = null;
    };
  }, []);
  const last = useRef(steps.length),
    clock = useRef(-1000);
  useLayoutEffect(() => {
    const ctx = ref.current.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    if (last.current + 1 === steps.length) clock.current = performance.now();
    else if (steps.length < last.current) clock.current = -1000;
    last.current = steps.length;
    let frame = 0,
      previous = -1000;
    const weather = ['Rain', 'Blizzard', 'Ash fall'].includes(order.forecast);
    function draw(t) {
      const pct = still ? 1 : Math.min(1, Math.max(0, (t - clock.current) / 360));
      if (t - previous >= (pct < 1 || previous < clock.current + 360 ? 30 : 125)) {
        const wind = still ? 0 : Math.floor(t / 125);
        animate(
          ctx,
          base,
          { ...order, wind, steps, focus, done: done && pct === 1 },
          cast,
          who,
          1 - (1 - pct) ** 2
        );
        previous = t;
      }
      if (!still && (weather || pct < 1 || previous < clock.current + 360))
        frame = requestAnimationFrame(draw);
    }
    draw(performance.now());
    return () => cancelAnimationFrame(frame);
  }, [order, cast, base, who, steps, focus, done, still]);
  function target(e) {
    if (steps.length >= 6) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) * size[0]) / rect.width;
    const y = ((e.clientY - rect.top) * size[1]) / rect.height;
    if (Math.abs(x - post(steps.length + 1)) > 19) return;
    const level = [0, 1, 2].find((n) => Math.abs(y - rail(n) - 8) < 20);
    if (level != null) move(level);
  }
  return (
    <canvas
      ref={ref}
      width={size[0]}
      height={size[1]}
      onClick={target}
      aria-label={
        'The basket has reached ' +
        steps.length +
        ' of six pulleys. Choose a floor using the controls.'
      }
    />
  );
}
