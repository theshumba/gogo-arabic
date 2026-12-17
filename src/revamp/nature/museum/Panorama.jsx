import { useEffect, useState, useRef } from 'react';
import { useSettings } from '../../shell/settings.js';
import { artwork } from '../trailArt.js';
import { paintHall, positions, shelf } from './glass.js';
import { cabinetSize } from './window.js';
import { headings } from './visitors.js';
import { sites } from '../field.js';

const [width, height] = cabinetSize;
export default function Panorama({ hall, select, photo }) {
  const ref = useRef(null),
    [art, setArt] = useState(null),
    [failed, warn] = useState(false);
  const { reducedMotion } = useSettings();
  useEffect(() => {
    let live = true;
    artwork()
      .then((v) => {
        if (live) setArt(v);
      })
      .catch(() => {
        if (live) warn(true);
      });
    return () => {
      live = false;
    };
  }, []);
  const { site, room, items } = hall;
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    ctx.imageSmoothingEnabled = false;
    let last = -1,
      handle = 0,
      visible = true;
    function step(time) {
      const frame = Math.floor(time / 112) % 128;
      if (frame !== last) {
        paintHall(ctx, art, {
          site,
          items,
          light: room.light,
          visit: room.tickets.length > 0,
          frame,
        });
        last = frame;
      }
      if (visible && !reducedMotion && !document.hidden) handle = requestAnimationFrame(step);
    }
    function sync() {
      cancelAnimationFrame(handle);
      step(reducedMotion ? 0 : performance.now());
    }
    const observer =
      !reducedMotion && typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(([entry]) => {
            if (visible === entry.isIntersecting) return;
            visible = entry.isIntersecting;
            if (visible) sync();
            else cancelAnimationFrame(handle);
          })
        : null;
    observer?.observe(canvas);
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(handle);
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [art, site, room.light, room.tickets.length, items, reducedMotion]);
  const label =
    sites[site] +
    ' · ' +
    items.map(({ kind }, i) => i + 1 + ' ' + (hall.labels[kind]?.name || 'empty')).join(', ');
  function download() {
    const a = document.createElement('a');
    a.href = ref.current.toDataURL('image/png');
    a.download = 'GoGo-' + sites[site].replaceAll(' ', '-') + '.png';
    a.click();
  }
  return (
    <>
      <div className="mu-frame">
        <canvas width={width} height={height} role="img" aria-label={label} ref={ref} />
        {!photo &&
          items.map(({ kind, selected }, i) => (
            <button
              key={kind}
              type="button"
              aria-label={'Inspect case ' + (i + 1) + ' · ' + headings[kind]}
              aria-pressed={selected}
              style={{
                left: (100 * (positions[i] - 22)) / width + '%',
                width: 4400 / width + '%',
                top: (100 * (shelf - 5)) / height + '%',
                height: 5800 / height + '%',
              }}
              onClick={() => select(kind)}
            />
          ))}
      </div>
      {failed && <small>Field pictures unavailable. A paper record marks each observation.</small>}
      {photo && (
        <div className="fg-row">
          <span>Picture · {sites[site]}</span>
          <button disabled={!art && !failed} onClick={download}>
            Save museum picture
          </button>
        </div>
      )}
    </>
  );
}
