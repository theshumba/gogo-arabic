import { useRef, useEffect, useState } from 'react';
import { CAST_URL, readLook } from '../shell/looks.js';
import { traveller } from '../character/traveller.js';
import { districtReport } from './district.js';
import { sceneSize, drawRoom } from './rooms.js';

let roster;
function loadCast() {
  return (roster ||= new Promise((resolve) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = CAST_URL;
  }));
}
function selectedLook() {
  try {
    return traveller(readLook().row);
  } catch {
    return 0;
  }
}
export function Atelier({ job, b, state }) {
  const canvas = useRef(null);
  const completed = districtReport(state, job.district).total;
  const [row] = useState(selectedLook);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const g = el.getContext('2d');
    let open = true,
      frame,
      people,
      last = -Infinity;
    const movement =
      [0, 2, 4].includes(job.district) &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = (ms) => {
      if (!open) return;
      if (ms - last >= 160) {
        if (ms === 0 || el.offsetWidth)
          drawRoom(g, job, b, people, row, Math.floor(ms / 160), completed);
        last = ms;
      }
      if (movement) frame = requestAnimationFrame(draw);
    };
    draw(0);
    loadCast().then((c) => {
      if (open) {
        people = c;
        drawRoom(g, job, b, people, row, 0, completed);
      }
    });
    return () => {
      open = false;
      cancelAnimationFrame(frame);
    };
  }, [job, b, row, completed]);
  return (
    <canvas
      ref={canvas}
      className="cr-art"
      width={sceneSize[0]}
      height={sceneSize[1]}
      aria-label={job.title + ' · ' + job.bench + ' · ' + job.guild}
      role="img"
    />
  );
}
export function Tabs({ job, b, act }) {
  return (
    <div className="cr-specs" role="group" aria-label="Specialism">
      {job.specs.map((name, k) => (
        <button key={name} aria-pressed={b.focus === k} onClick={() => act('focus', k)}>
          {name}
        </button>
      ))}
    </div>
  );
}
export function Meter({ name, value, max }) {
  return (
    <div className="cr-meter">
      <div className="cr-row cr-ends">
        <strong>{name}</strong>
        <span>
          {value} / {max}
        </span>
      </div>
      <progress aria-label={name} value={value} max={max} />
    </div>
  );
}
export const count = (n, noun) => n + ' ' + noun + (n === 1 ? '' : 's');
