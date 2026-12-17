import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { useSettings } from '../../shell/settings.js';
import { CAST_URL, readLook } from '../../shell/looks.js';
import { traveller } from '../../character/traveller.js';
import { gardens } from './calls.js';
import { paint, roof, view } from './window.js';
import { bells, valid } from './floor.js';
import { coordinate } from './guide.js';
import { pick } from './sunroom.js';

export function Roof({ run, aim, hint, paused, trail }) {
  const ref = useRef(null),
    last = useRef(run.turns);
  const [actor] = useState(() => traveller(readLook().row)),
    [cast] = useState(() => new Image());
  const { reducedMotion } = useSettings();
  const id = run.garden,
    garden = gardens[id];
  const bg = useMemo(() => {
    const pane = document.createElement('canvas');
    [pane.width, pane.height] = view;
    roof(pane.getContext('2d'), id);
    return pane;
  }, [id]);
  useLayoutEffect(() => {
    const ctx = ref.current.getContext('2d');
    let handle;
    const began = performance.now();
    const changed = last.current < run.turns && !paused && !reducedMotion;
    last.current = run.turns;
    const frames = paused || reducedMotion;
    let lastAt = -100,
      hidden = false;
    const draw = (now) => {
      if (hidden) return;
      const q = changed ? Math.min(1, (now - began) / 245) : 1;
      if (now - lastAt >= (q < 1 ? 24 : 112) || frames) {
        paint(ctx, run, cast, actor, frames ? 1 : Math.floor(now / 80), q, bg, null, hint, trail);
        lastAt = now;
      }
      if (!frames) handle = requestAnimationFrame(draw);
    };
    cast.onload = () => {
      lastAt = -100;
      if (frames) draw(performance.now());
    };
    if (!cast.src) cast.src = CAST_URL;
    draw(began);
    return () => {
      hidden = true;
      cast.onload = null;
      cancelAnimationFrame(handle);
    };
  }, [run, cast, bg, actor, reducedMotion, paused, hint, trail]);
  const names = run.labels.map((k) => garden.words[k]);
  function point(e) {
    if (!aim) return;
    const box = ref.current.getBoundingClientRect();
    const tile = pick(
      ((e.clientX - box.left) * view[0]) / box.width,
      ((e.clientY - box.top) * view[1]) / box.height
    );
    if (valid(tile)) aim(tile);
  }
  const label =
    'Standing on ' +
    coordinate(run.at) +
    '. Aiming at ' +
    coordinate(run.aim) +
    '. The wheel is in H5.';
  return (
    <div className="gl-roof" data-aim={!!aim}>
      <canvas
        width={view[0]}
        height={view[1]}
        ref={ref}
        onClick={point}
        role="img"
        aria-label={label}
      />
      {names.map((word, j) => {
        const n = bells[j],
          spoken = run.sounded.includes(n);
        const sign = (
          <bdi lang="ar" dir="rtl">
            {WORDS[word].ar}
          </bdi>
        );
        const style = { left: (100 * [77, 176, 275][j]) / view[0] + '%' };
        return aim ? (
          <button
            type="button"
            className="gl-sign"
            key={word}
            data-rung={spoken}
            data-bell={j}
            aria-pressed={run.aim === n}
            onClick={() => aim(n)}
            style={style}
          >
            {sign}
          </button>
        ) : (
          <span key={word} className="gl-sign" data-rung={spoken} style={style}>
            {sign}
          </span>
        );
      })}
    </div>
  );
}
