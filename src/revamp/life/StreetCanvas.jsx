import { useEffect, useRef, useState } from 'react';
import { loadArt } from './paint.js';
import { StepPad } from './RoomWalk.jsx';
import { directions } from './walk.js';
import { findPiece, designFor } from './furnishings.js';
import { parcelAt } from './streetWork.js';
import { atBlock, front } from './streetMap.js';
import { quarter, streetFloor, streetLife, streetLight } from './streetArt.js';
import { promenade, cameraFor } from './streetWalk.js';
import { tools, inks } from './pixels.js';

function paper(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function edge(t, x, y, w, h, colour) {
  for (const a of [0, w])
    for (const b of [0, h]) {
      const u = x + a - (a ? 7 : 0),
        v = y + b - (b ? 7 : 0);
      t.r(u, v + (b ? 4 : 0), 7, 3, inks.ink);
      t.r(u + (a ? 4 : 0), v, 3, 7, inks.ink);
      t.r(u + 1, v + (b ? 5 : 1), 5, 1, colour);
      t.r(u + (a ? 5 : 1), v + 1, 1, 5, colour);
    }
}
function mark(t, b, colour) {
  edge(t, b.left + 6, b.top + 4, 148, 112, colour);
}
function seated(person, b) {
  const piece = findPiece(b?.cell?.porch?.item),
    d = designFor(piece?.s);
  if (d && ['rest', 'sleep'].includes(d.use)) {
    const spin = b.cell.porch.turn || 0;
    return {
      ...person,
      x: b.porchX,
      y: b.base + 2,
      dir: ['down', 'right', 'up', 'left'][spin],
      stride: 0,
      rested: d.model === 'hammock' ? 'hammock' : 'chair',
    };
  }
  return person;
}
export default function StreetCanvas(props) {
  const {
    farm,
    place,
    canvas,
    controls,
    photo,
    walking,
    move,
    destination,
    goTo,
    viewAll,
    toggleMap,
  } = props;
  const [assets, set] = useState(null);
  const latest = useRef(props),
    camera = useRef(null);
  latest.current = props;
  useEffect(() => {
    let on = true;
    loadArt().then((a) => {
      if (on) set(a);
    });
    return () => {
      on = false;
    };
  }, []);
  useEffect(() => {
    if (!assets) return;
    const { index } = latest.current,
      rover = promenade(farm, place, index);
    const map = quarter(farm, place),
      base = paper(map.w, map.h),
      s = base.getContext('2d'),
      buffer = paper(map.w, map.h),
      g = buffer.getContext('2d'),
      t = tools(g);
    streetFloor(s, map, assets);
    const parcel = parcelAt(farm),
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const selected = (i) => map.lots[i];
    let frame,
      last = 0,
      previous = index,
      held = false;
    const root = canvas.current,
      ctx = root.getContext('2d');
    const user = {
      stop() {
        held = false;
        rover.stop();
      },
      walk(dir, repeat = true) {
        const u = latest.current;
        if (u.photo || !u.walking || u.move) return;
        if (u.destination != null) u.travel(null);
        held = repeat;
        rover.step(dir, repeat);
      },
      release(dir) {
        held = false;
        rover.lift(dir);
      },
      go(i) {
        const u = latest.current;
        if (u.photo) return;
        if (!u.walking || u.move) {
          u.choose(i);
          return;
        }
        if (!selected(i)) return;
        const p = rover.current(),
          at = front(place, i, farm[place][i]);
        if (p.x === at.x && p.y === at.y && !rover.active()) {
          if (u.index !== i) u.focusPlot(i);
          return;
        }
        held = false;
        if (rover.route(i) && rover.active()) u.travel(i);
      },
      use() {
        const u = latest.current;
        if (rover.active() || u.photo || u.move || !u.walking) return;
        const i = u.index,
          p = rover.current(),
          at = front(place, i, farm[place][i]);
        if (Math.abs(at.x - p.x) + Math.abs(at.y - p.y) > 48) {
          user.go(i);
          return;
        }
        u.useAt(i);
      },
    };
    controls.current = user;
    if (latest.current.destination !== null) latest.current.travel(null);
    const draw = (time) => {
      frame = requestAnimationFrame(draw);
      const u = latest.current;
      const elapsed = time - last;
      const reduced = reduce.matches;
      if (last && elapsed < (rover.active() ? 29 : reduced ? 140 : 82)) return;
      const state = rover.tick(last ? elapsed : 0, reduced);
      last = time;
      if (state.arrived !== null) {
        previous = state.arrived;
        u.arrive(previous);
      } else if (u.destination === null && walking && state.index !== previous) {
        previous = state.index;
        u.focusPlot(previous);
      }
      g.drawImage(base, 0, 0);
      const b = selected(u.index);
      const active = walking ? state : front(place, u.index, farm[place][u.index]);
      const person = { ...active, row: u.row };
      const now = u.peace ? seated(person, b) : person;
      const scene = u.sky ? { ...map, weather: u.sky } : map;
      streetLife(g, scene, assets, reduced ? 0 : time, walking || u.peace ? now : null, u.fit);
      streetLight(g, scene);
      if (!u.photo) {
        if (parcel?.stop.place === place) {
          const marker = selected(parcel.stop.i);
          t.box(marker.entry - 6, marker.base - 26, 13, 10, inks.cream);
          t.line(marker.entry - 5, marker.base - 24, marker.entry, marker.base - 20, inks.edge);
          t.line(marker.entry + 5, marker.base - 24, marker.entry, marker.base - 20, inks.edge);
          t.dot(marker.entry, marker.base - 20, inks.red);
        }
        if (u.destination !== null) mark(t, selected(u.destination), inks.gold);
        else if (b && !state.busy) mark(t, b, inks.glint);
        if (walking) edge(t, active.x - 11, active.y - 27, 22, 30, inks.gold);
      }
      const cameraTarget = u.peace ? now : active;
      const view = cameraFor(map, cameraTarget, !u.viewAll && !u.move, window.innerWidth <= 700);
      camera.current = view;
      if (root.width !== view.w || root.height !== view.h) {
        root.width = view.w;
        root.height = view.h;
      }
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(buffer, view.x, view.y, view.w, view.h, 0, 0, view.w, view.h);
    };
    const blur = () => {
      if (held) user.release();
    };
    const down = (e) => {
      const u = latest.current;
      if (
        u.photo ||
        u.move ||
        !u.walking ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target?.matches?.('select,input,textarea')
      )
        return;
      const dir = directions[e.code];
      if (dir) {
        e.preventDefault();
        if (!e.repeat) user.walk(dir);
      } else if (!e.repeat && ['KeyE', 'KeyZ'].includes(e.code)) {
        e.preventDefault();
        user.use();
      }
    };
    const up = (e) => {
      if (directions[e.code]) user.release(directions[e.code]);
    };
    window.addEventListener('blur', blur);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    frame = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('blur', blur);
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      cancelAnimationFrame(frame);
      if (controls.current === user) controls.current = null;
    };
  }, [farm, place, assets, walking, controls, canvas]);
  function pick(e) {
    const rect = e.currentTarget.getBoundingClientRect(),
      v = camera.current;
    if (!v || photo) return;
    const point = {
      x: v.x + ((e.clientX - rect.left) * v.w) / rect.width,
      y: v.y + ((e.clientY - rect.top) * v.h) / rect.height,
    };
    const i = atBlock(place, point);
    if (i === null) return;
    if (walking && !move && i === props.index && destination === null) controls.current?.use();
    else goTo(i);
  }
  return (
    <div className="hs-stage hs-vista">
      <div className="hs-scene">
        <canvas
          ref={canvas}
          role="img"
          aria-label={place + ' streets. Select a destination below or tap a doorway.'}
          onClick={pick}
        />
      </div>
      {!photo && !move && (
        <div className="hs-stage-tools">
          {walking && <StepPad controls={controls} />}
          <button aria-pressed={viewAll} onClick={toggleMap}>
            {viewAll ? 'Close view' : 'Street map'}
          </button>
        </div>
      )}
    </div>
  );
}
