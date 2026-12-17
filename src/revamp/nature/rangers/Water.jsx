import { useRef, useState, useEffect } from 'react';
import { readCharacter } from '../../character/profile.js';
import { readLook } from '../../shell/looks.js';
import { useSettings } from '../../shell/settings.js';
import { artwork } from '../trailArt.js';
import { frame, at, pier } from './spans.js';
import { paintCrossing } from './water.js';

const [width, height] = frame;
export default function Water({ scene, canPick, choose, title }) {
  const ref = useRef(null),
    atTime = useRef(0);
  const [pics, show] = useState(null);
  const [look] = useState(() => {
    const who = readCharacter();
    return { row: readLook().row, fit: who.enabled ? who.fit : null };
  });
  const still = useSettings().reducedMotion;
  useEffect(() => {
    let active = true;
    artwork()
      .then((x) => {
        if (active) show(x);
      })
      .catch(() => {
        if (active) show(false);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas?.getContext?.('2d', { alpha: false });
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    let visible = true,
      handle,
      loop;
    function render() {
      const frame = still ? 40 : atTime.current;
      paintCrossing(ctx, pics, { ...scene, ...look, frame });
      if (still || !visible || document.hidden) return;
      atTime.current = (frame + 1) % 360;
      loop = setTimeout(
        () => {
          handle = requestAnimationFrame(render);
        },
        scene.built ? 95 : 150
      );
    }
    function begin() {
      clearTimeout(loop);
      cancelAnimationFrame(handle);
      if (visible && !document.hidden) render();
    }
    const ob =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(([el]) => {
            if (el.isIntersecting === visible) return;
            visible = el.isIntersecting;
            begin();
          })
        : null;
    ob?.observe(canvas);
    begin();
    document.addEventListener('visibilitychange', begin);
    return () => {
      ob?.disconnect();
      clearTimeout(loop);
      cancelAnimationFrame(handle);
      document.removeEventListener('visibilitychange', begin);
    };
  }, [scene, look, pics, still]);
  return (
    <div className="rp-water">
      <canvas role="img" ref={ref} width={width} height={height} aria-label={title} />
      {canPick &&
        Array.from({ length: 6 }, (_, i) => {
          const [x, y] = pier(scene.site, i);
          return (
            <button
              key={i}
              type="button"
              data-pier={i}
              tabIndex={-1}
              style={{
                left: ((x - 29) * 100) / width + '%',
                top: ((y - 34) * 100) / height + '%',
                width: 5800 / width + '%',
                height: 5300 / height + '%',
              }}
              aria-label={'Point to ' + at(scene.site, i)}
              onClick={() => choose(i)}
            />
          );
        })}
    </div>
  );
}
