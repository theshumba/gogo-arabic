import { useRef, useEffect, useState } from 'react';
import { readLook, CAST_URL } from '../shell/looks.js';
import { readCharacter } from '../character/profile.js';
import { useSettings } from '../shell/settings.js';
import { longLoaf, spots } from './bread.js';
import { secondCircle } from './circle.js';
import { mailbag } from './mailbag.js';
import { cross } from './route.js';

function clothes() {
  try {
    const p = readCharacter();
    return p.enabled ? { fit: p.fit } : { look: readLook().row };
  } catch {
    return { look: 0 };
  }
}
let cached = null;
function sheet() {
  return (cached ??= new Promise((resolve) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = CAST_URL;
  }));
}
export function Chamber({ p, visit }) {
  const [wardrobe] = useState(clothes);
  const ref = useRef(null),
    point = useRef({ x: 160, y: 148, dir: 'up' });
  const calm = useSettings().reducedMotion;
  const { story, k, r } = p,
    finished = Math.floor(r.at / 8),
    witnesses = r.witness,
    corrected =
      story.id === 'ROA-TEA-5'
        ? [0, 6, 12, 20, 28, 34, 40][finished + (r.at % 8 > 2 ? 1 : 0)] + (r.fixed || 0)
        : undefined,
    finale = p.at === 48 ? r.trail.length : 0;
  useEffect(() => {
    const g = ref.current?.getContext('2d');
    if (!g) return;
    let alive = true,
      frame;
    const from = point.current;
    sheet().then((cast) => {
      if (!alive) return;
      const start = performance.now();
      let last = -500;
      function draw(ts) {
        if (!alive) return;
        const elapsed = ts - start;
        const actor = cross(from, spots[k], calm ? 50000 : elapsed);
        if (elapsed - last > (actor.moving ? 30 : 200) || last < 0) {
          last = elapsed;
          point.current = actor;
          const paint = [longLoaf, secondCircle, mailbag][story.road];
          paint(
            g,
            cast,
            {
              ...wardrobe,
              actor,
              index: story.index,
              current: k,
              done: finished,
              corrected,
              witnesses,
              finale,
            },
            calm ? 0 : Math.floor(ts / 180)
          );
        }
        if (!calm) frame = requestAnimationFrame(draw);
      }
      draw(start);
    });
    return () => {
      alive = false;
      if (frame) cancelAnimationFrame(frame);
    };
  }, [story, k, finished, calm, wardrobe, witnesses, finale, corrected]);
  return (
    <div className="mr-art tr-place">
      <canvas
        width={320}
        height={224}
        ref={ref}
        aria-label={story.title + ' in ' + story.world + '. ' + story.parts[k].name}
      />
      {spots.map(({ hit: [x, y, w, h] }, j) => (
        <button
          type="button"
          key={j}
          data-visit={j}
          title={j > finished ? 'Later stop' : story.parts[j].name}
          aria-label={j > finished ? 'Later stop ' + (j + 1) : 'Visit ' + story.parts[j].name}
          disabled={j > finished}
          onClick={() => visit(j)}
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
