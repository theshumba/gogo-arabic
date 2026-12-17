import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../../shell/settings.js';
import { artwork } from '../trailArt.js';
import { breeds } from '../herd.js';
import { paintRoom, roomSize, spot } from './room.js';
import { bedName } from './hints.js';

const [w, h] = roomSize;
export default function Picture({ scene, pick, choosing }) {
  const canvas = useRef(null),
    ticks = useRef(0);
  const [sprites, setSprites] = useState(null);
  const { reducedMotion } = useSettings();
  useEffect(() => {
    let active = true;
    artwork()
      .then((data) => {
        if (active) setSprites(data);
      })
      .catch(() => {
        if (active) setSprites(false);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext?.('2d', { alpha: false });
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    let handle,
      visible = true,
      last;
    function step(t) {
      if (last == null || t - last > 113) {
        paintRoom(ctx, sprites, { ...scene, frame: reducedMotion ? 1 : ticks.current % 256 });
        last = t;
        ticks.current++;
      }
      if (!document.hidden && !reducedMotion && visible) handle = requestAnimationFrame(step);
    }
    function begin() {
      cancelAnimationFrame(handle);
      last = null;
      if (visible) step(performance.now());
    }
    const ob =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(([entry]) => {
            if (visible === entry.isIntersecting) return;
            visible = entry.isIntersecting;
            begin();
          })
        : null;
    begin();
    ob?.observe(node);
    document.addEventListener('visibilitychange', begin);
    return () => {
      ob?.disconnect();
      cancelAnimationFrame(handle);
      document.removeEventListener('visibilitychange', begin);
    };
  }, [scene, sprites, reducedMotion]);
  const group = breeds[scene.kind];
  return (
    <>
      <div className="sl-scene">
        <canvas
          role="img"
          aria-label={
            group.home + ' looking out over water, a lamp, flowers and a tree from left to right'
          }
          ref={canvas}
          width={w}
          height={h}
        />
        {!scene.print &&
          scene.items.map((item, i) => {
            const [x, y] = spot(i);
            const label =
              (choosing ? 'Move to ' : 'Look at ') +
              bedName(i) +
              ' · ' +
              (item ? group.names[item.id] : 'Empty');
            return (
              <button
                key={i}
                aria-label={label}
                aria-pressed={i === scene.focus}
                data-bed={i}
                disabled={choosing ? i === scene.focus || item?.rested : !item}
                style={{
                  left: ((x - 27) * 100) / w + '%',
                  top: ((y - 30) * 100) / h + '%',
                  width: 5400 / w + '%',
                  height: 4500 / h + '%',
                }}
                onClick={() => pick(i)}
              />
            );
          })}
      </div>
      {sprites === false && (
        <small>Pictures unavailable. The list has the same eight places.</small>
      )}
    </>
  );
}
