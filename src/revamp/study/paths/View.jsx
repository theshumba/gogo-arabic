import { useEffect, useRef } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { CAST_URL, readLook } from '../../shell/looks.js';
import { useSettings } from '../../shell/settings.js';
import { bounds, theatre } from './veranda.js';
import { setOut } from './parcels.js';
import { setPlaces } from './landings.js';
import { places } from './roads.js';

// The balcony is a picture of progress, separate from map physics. The
// walker uses the native four frames and original stride. Never gate taps.
function Painting({ v, lane, done, available, items, addresses = false, children }) {
  const surface = useRef(null),
    pos = useRef({ w: v.w, i: v.i }),
    cast = useRef(null);
  const { reducedMotion } = useSettings();
  const id = v.world.id,
    stops = done.join(':'),
    tray = items?.join(':'),
    open = Array.isArray(available) ? available.join(':') : available;
  useEffect(() => {
    if (typeof CanvasRenderingContext2D === 'undefined') return;
    const canvas = surface.current,
      ctx = canvas?.getContext('2d');
    if (!ctx) return;
    let run = true,
      timer;
    const sprite = cast.current ?? new Image();
    if (!cast.current) {
      cast.current = sprite;
      sprite.src = CAST_URL;
    }
    const at = v.i,
      from = pos.current.w === v.w && !tray ? pos.current.i : at,
      start = performance.now();
    pos.current = { w: v.w, i: at };
    const duration = !reducedMotion && from !== at ? (Math.abs(from - at) * 2 * 16 * 1000) / 60 : 0,
      goods = tray ? tray.split(':') : null,
      row = readLook().row,
      counter = goods ? (addresses ? setPlaces(goods) : setOut(goods)) : null;
    const stamps = stops ? stops.split(':').map(Number) : [];
    const draw = () => {
      if (!run) return;
      clearTimeout(timer);
      if (document.hidden) return;
      const age = performance.now() - start,
        walk = duration ? Math.min(1, age / duration) : 1;
      theatre(ctx, {
        id,
        at,
        from,
        walk,
        available: typeof open === 'number' ? open : open.split(':').map(Number),
        done: stamps,
        night: !!lane,
        frame: reducedMotion ? 0 : Math.floor(age / 180),
        row,
        cast: sprite.naturalWidth ? sprite : null,
        counter,
      });
      if (!reducedMotion) timer = setTimeout(draw, walk < 1 ? 33 : 180);
    };
    draw();
    sprite.addEventListener('load', draw);
    document.addEventListener('visibilitychange', draw);
    return () => {
      run = false;
      clearTimeout(timer);
      sprite.removeEventListener('load', draw);
      document.removeEventListener('visibilitychange', draw);
    };
  }, [id, lane, v.w, v.i, stops, open, tray, addresses, reducedMotion]);
  return (
    <div className="bp-art">
      <canvas
        ref={surface}
        width={bounds[0]}
        height={bounds[1]}
        aria-label={
          items
            ? 'The three pictures on the counter'
            : v.world.en + ', stop ' + (v.i + 1) + ' of 7. ' + done.length + ' finished.'
        }
        role="img"
      />
      {children}
    </div>
  );
}
export function BalconyView({ v, lane, done, available, selectStop, status }) {
  return (
    <Painting v={v} lane={lane} done={done} available={available}>
      {selectStop && (
        <div className="bp-rail">
          {Array.from({ length: 7 }, (_, n) => (
            <button
              key={n}
              type="button"
              data-nav
              aria-label={status(n)}
              aria-current={n === v.i ? 'step' : undefined}
              onClick={() => selectStop(n)}
              disabled={!available.includes(n)}
            />
          ))}
        </div>
      )}
    </Painting>
  );
}
export function Pictures({ v, items, addresses, select, study = false, chosen }) {
  return (
    <Painting v={v} lane={0} done={[]} available={7} items={items} addresses={addresses}>
      <div className="bp-counter">
        {items.map((k, i) => {
          const label = addresses ? places[k][1] : WORDS[k].en;
          return (
            <button
              key={k}
              type="button"
              data-nav
              aria-label={(study ? 'Study ' : addresses ? 'Deliver ' : 'Pack ') + label}
              data-picture={i}
              aria-pressed={study ? k === chosen : undefined}
              onClick={() => select(k)}
            />
          );
        })}
      </div>
    </Painting>
  );
}
