import { useRef, useEffect, useState } from 'react';
import { CAST_URL, readLook } from '../shell/looks.js';
import { useSettings } from '../shell/settings.js';
import { readCharacter } from '../character/profile.js';
import { desks, school } from './school.js';
import { ids, filled, complete } from './archive.js';
import { journey } from './writing.js';

function pupil() {
  try {
    const c = readCharacter();
    return c.enabled ? { fit: c.fit } : { row: readLook().row };
  } catch {
    return { row: 0 };
  }
}
let sheet;
function people() {
  return (sheet ??= new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = CAST_URL;
  }));
}
export function Room({ book, go }) {
  const canvas = useRef(null),
    place = useRef({ x: 160, y: 146, dir: 'up' });
  const [actor] = useState(pupil);
  const { reducedMotion } = useSettings();
  const { desk, id, work } = book;
  useEffect(() => {
    const g = canvas.current.getContext('2d');
    if (!g) return;
    const n = work[id] || 0,
      number = ids.indexOf(id) + 1;
    const room = {
      number,
      found: 6 * ((n & 1 ? 1 : 0) + (n & 2 ? 1 : 0)),
      ready: filled(n),
      station: desk,
      done: ids.map((k) => complete(work[k])),
      look: actor.row,
      late: number > 24,
    };
    let alive = true,
      frame;
    const from = place.current,
      to = desks[desk],
      same = from.x === to.x && from.y === to.y;
    people().then((cast) => {
      if (!alive) return;
      const start = performance.now();
      let last = -200;
      function paint(ts) {
        if (!alive) return;
        const at = reducedMotion || same ? to : journey(from, to, ts - start);
        if (ts - start - last > (at.walking ? 30 : 200) || last < 0) {
          last = ts - start;
          place.current = at;
          school(
            g,
            cast,
            { ...room, actor: { ...at, fit: actor.fit } },
            reducedMotion ? 0 : Math.floor(ts / 240)
          );
        }
        if (!reducedMotion) frame = requestAnimationFrame(paint);
      }
      paint(start);
    });
    return () => {
      alive = false;
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion, desk, id, work, actor]);
  return (
    <div className="hb-art">
      <canvas
        width={320}
        height={224}
        ref={canvas}
        aria-label="Tasnim’s classroom with a chalkboard, copy desk, listening bench and delivery table."
      />
      {desks.map(({ name, hit: [x, y, w, h] }, i) => (
        <button
          type="button"
          key={i}
          title={name}
          aria-label={'Walk to ' + name}
          onClick={() => go(i)}
          style={{
            left: x / 3.2 + '%',
            top: y / 2.24 + '%',
            width: w / 3.2 + '%',
            height: h / 2.24 + '%',
          }}
        />
      ))}
    </div>
  );
}
