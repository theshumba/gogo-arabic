import { useEffect, useRef, useState } from 'react';
import { readLook, CAST_URL } from '../shell/looks.js';
import { readCharacter } from '../character/profile.js';
import { useSettings } from '../shell/settings.js';
import { desks, paintAtelier } from './atelier.js';

const castRows = [33, 50, 61, 42, 8, 12, 27, 29, 18, 22, 3, 38, 44, 52];
let atlas;
function people() {
  if (!atlas)
    atlas = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = CAST_URL;
    });
  return atlas;
}
function appearance() {
  try {
    const c = readCharacter();
    return c?.enabled ? { fit: c.fit } : { look: readLook().row };
  } catch {
    return { look: 0 };
  }
}
// Go down into the aisle before crossing so the writer never walks
// through a desk, an exhibit or a reader's stool.
export function transit(from, to, time) {
  let x = from.x,
    y = from.y;
  const dist = (16 * 60) / 16000;
  const viaDoor = y > 133 || to.y > 133;
  let remaining = time * dist;
  const points = viaDoor
    ? [
        [x, 130],
        [to.x, 130],
        [to.x, to.y],
      ]
    : [
        [x, 127],
        [to.x, 127],
        [to.x, to.y],
      ];
  for (const [u, v] of points) {
    const size = Math.abs(x - u) + Math.abs(y - v);
    if (remaining < size) {
      const dir = x === u ? (y > v ? 'up' : 'down') : x > u ? 'left' : 'right';
      return {
        x: x + Math.sign(u - x) * remaining,
        y: y + Math.sign(v - y) * remaining,
        dir,
        walking: true,
        step: Math.floor(time / 85) % 4,
      };
    }
    remaining -= size;
    x = u;
    y = v;
  }
  return { x: to.x, y: to.y, walking: false, dir: 'up' };
}
export function Room({ book, page, target, bound, visit }) {
  const canvas = useRef(null);
  const motion = useSettings().reducedMotion;
  const [actor] = useState(appearance);
  const latest = useRef();
  const pos = useRef(desks[3]);
  const [finish, skip] = useState(0);
  const [walking, setWalking] = useState(false);
  const number = book.id.split('').reduce((n, c) => n + c.charCodeAt(0), 0);
  latest.current = {
    ...actor,
    page,
    target,
    bound,
    guest: castRows[(number + page) % castRows.length],
    reader: castRows[(number + 7) % castRows.length],
    form: book.form,
    world: book.world,
  };
  useEffect(() => {
    const g = canvas.current?.getContext('2d');
    if (!g) return;
    let frame,
      active = true,
      last = 0,
      first = null,
      cast = null;
    const from = pos.current,
      to = desks[target];
    const move = !motion && Math.abs(from.x - to.x) + Math.abs(from.y - to.y) > 2;
    setWalking(move);
    let wasMoving = move;
    function paint(ts) {
      if (!active) return;
      if (first === null) first = ts;
      if (ts - last >= (wasMoving ? 30 : 160) || !last) {
        last = ts;
        const run = transit(from, to, move ? ts - first : 1e5);
        pos.current = run;
        if (wasMoving && !run.walking) {
          wasMoving = false;
          setWalking(false);
        }
        paintAtelier(g, cast, { ...latest.current, ...run }, motion ? 0 : Math.floor(ts / 160));
      }
      if (!motion) frame = requestAnimationFrame(paint);
    }
    people().then((img) => {
      cast = img;
      if (motion && active) paintAtelier(g, img, { ...latest.current, ...to }, 0);
    });
    if (motion) pos.current = to;
    else frame = requestAnimationFrame(paint);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [target, book.id, motion, finish, page, bound]);
  return (
    <figure className="wl-window">
      <div className="wl-stage">
        <canvas ref={canvas} width="320" height="224" aria-label={'Writing room · ' + book.world} />
        {desks.map((d, i) => {
          const [x, y, w, h] = d.hit;
          return (
            <button
              key={d.name}
              type="button"
              className="wl-hit"
              aria-label={d.name}
              title={d.name}
              data-room={i}
              style={{
                left: (100 * x) / 320 + '%',
                top: (100 * y) / 224 + '%',
                width: (100 * w) / 320 + '%',
                height: (100 * h) / 224 + '%',
              }}
              onClick={() => visit(i)}
            />
          );
        })}
      </div>
      <figcaption>
        <span>
          {book.world} · {desks[target].name}
        </span>
        {walking ? (
          <button
            type="button"
            data-nav
            onClick={() => {
              pos.current = desks[target];
              skip((v) => v + 1);
            }}
          >
            Arrive now
          </button>
        ) : (
          <span>
            {bound} {bound === 1 ? 'page' : 'pages'} kept
          </span>
        )}
      </figcaption>
    </figure>
  );
}
