import { useRef, useState, useEffect } from 'react';
import { readCharacter } from '../../character/profile.js';
import { readLook } from '../../shell/looks.js';
import { useSettings } from '../../shell/settings.js';
import { artwork } from '../trailArt.js';
import { size, width, height, cell, places } from './places.js';
import { renderCircuit } from './art.js';

export const stride = (16 * 1000) / 60;
export function Picture({ view, point, walker, paint = renderCircuit, dimensions = size, label }) {
  const ref = useRef(null);
  const [art, set] = useState(),
    [failed, fail] = useState(false);
  const still = useSettings().reducedMotion;
  const [look] = useState(() => {
    const custom = readCharacter();
    return { row: readLook().row, fit: custom.enabled ? custom.fit : null };
  });
  useEffect(() => {
    let active = true;
    artwork()
      .then((a) => {
        if (active) set(a);
      })
      .catch(() => {
        if (active) fail(true);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!art || !ref.current) return;
    const g = ref.current.getContext('2d');
    if (!g) return;
    const scene = {
      ...view,
      ...look,
      previous: walker?.position,
      previousCompanion: walker?.companion,
    };
    let frame, timer;
    const draw = (time) => {
      const phase = !walker || still ? 1 : Math.min(1, Math.max(0, (time - walker.time) / stride));
      paint(g, art, scene, still ? 0 : Math.floor(time / 100), phase);
      if (phase < 1) frame = requestAnimationFrame(draw);
      else if (!still)
        timer = setTimeout(() => {
          frame = requestAnimationFrame(draw);
        }, 240);
    };
    draw(performance.now());
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [art, paint, view, walker, look, still]);
  function pick(e) {
    const box = ref.current.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width,
      y = (e.clientY - box.top) / box.height;
    if (x < 0 || y < 0 || x >= 1 || y >= 1) return;
    point(cell(Math.floor(x * width), Math.floor(y * height)), x, y);
  }
  return failed ? (
    <p>Picture unavailable. The route buttons still work.</p>
  ) : (
    <canvas
      ref={ref}
      width={dimensions[0]}
      height={dimensions[1]}
      aria-label={label ?? places[view.id].name}
      className={'cc-picture' + (point ? ' cc-point' : '')}
      onClick={point ? pick : undefined}
    />
  );
}
