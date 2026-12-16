import { useEffect, useRef, useState } from 'react';
import { readLook, CAST_URL } from '../shell/looks.js';
import { readCharacter } from '../character/profile.js';
import { useSettings } from '../shell/settings.js';
import { kitchen, seats } from './kitchen.js';

function appearance() {
  try {
    const c = readCharacter();
    return c.enabled ? { fit: c.fit } : { row: readLook().row };
  } catch {
    return { row: 0 };
  }
}
let atlas;
function people() {
  if (!atlas)
    atlas = new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = CAST_URL;
    });
  return atlas;
}
export function move(from, to, elapsed) {
  let { x, y } = from;
  // Pass behind the table at y=87. At the right-hand edge come down
  // through the clear aisle rather than over the journey basket.
  const route = [];
  const leftSide = x <= 90,
    oven = to.x < 90;
  if (y > 117) route.push([x, 109]);
  if (leftSide && !oven) route.push([90, y], [90, 87], [to.x, 87]);
  else if (oven) {
    if (!leftSide) route.push([x, 87], [90, 87]);
    if (x < 90) route.push([x, to.y]);
    else route.push([90, to.y]);
  } else route.push([to.x, y > 117 ? 109 : y]);
  route.push([to.x, to.y]);
  let left = (elapsed * 60) / 1000;
  for (const [u, v] of route) {
    const span = Math.abs(u - x) + Math.abs(v - y);
    if (span > left) {
      return {
        x: x + Math.sign(u - x) * left,
        y: y + Math.sign(v - y) * left,
        dir: x === u ? (y < v ? 'down' : 'up') : x < u ? 'right' : 'left',
        step: Math.floor(elapsed / 85) % 4,
        walking: true,
      };
    }
    x = u;
    y = v;
    left -= span;
  }
  return to;
}
export function Table({ visit, seat, world, stitches, count, item }) {
  const ref = useRef(null),
    position = useRef(seats[1]),
    state = useRef(null);
  const [reader] = useState(appearance);
  const reduced = useSettings().reducedMotion;
  state.current = { world, stitches, count, item };
  useEffect(() => {
    const g = ref.current?.getContext('2d');
    if (!g) return;
    let active = true,
      frame,
      from = position.current;
    people().then((cast) => {
      if (!active) return;
      const now = performance.now();
      let last = -100;
      function paint(ts) {
        if (!active) return;
        const elapsed = ts - now;
        const at = move(from, seats[seat], reduced ? 1e6 : elapsed);
        if (elapsed - last >= (at.walking ? 30 : 190) || last < 0) {
          position.current = at;
          kitchen(
            g,
            cast,
            { ...state.current, actor: { ...at, fit: reader.fit }, look: reader.row },
            reduced ? 0 : Math.floor(ts / 190)
          );
          last = elapsed;
        }
        if (!reduced) frame = requestAnimationFrame(paint);
      }
      paint(now);
    });
    return () => {
      active = false;
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced, reader, seat, count, world, stitches, item]);
  return (
    <div className="mr-art">
      <canvas
        ref={ref}
        width={320}
        height={224}
        aria-label="Two cups, a shaded lamp and Mum beside the table."
      />
      {seats.map((s, i) => {
        const [x, y, w, h] = s.hit;
        return (
          <button
            type="button"
            key={s.id}
            title={s.title}
            aria-label={s.title}
            data-seat={i}
            onClick={() => visit(i)}
            style={{
              left: x / 3.2 + '%',
              top: y / 2.24 + '%',
              width: w / 3.2 + '%',
              height: h / 2.24 + '%',
            }}
          />
        );
      })}
    </div>
  );
}
