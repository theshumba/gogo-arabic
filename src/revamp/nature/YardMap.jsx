import { useEffect, useRef, useState } from 'react';
import { readCharacter } from '../character/profile.js';
import { readLook } from '../shell/looks.js';
import { useSettings } from '../shell/settings.js';
import { artwork } from './trailArt.js';
import { trainee } from './companion.js';
import { renderYard, renderShelter, roomSize, yardSize } from './scenery.js';
import { atTile, cell, path, shifts, direction, yards, start, targets, atStop } from './yards.js';
import { walkRoute, trialRival, station, trialPace, level, seasonIndex } from './keeperJobs.js';

const keys = {
  ArrowLeft: 'left',
  ArrowDown: 'down',
  ArrowUp: 'up',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyA: 'left',
  KeyS: 'down',
  KeyD: 'right',
};
const tileTime = (1000 * 16) / 60;
export function Picture({ t, s, id, inside = false, run, here, route = [], walker, point }) {
  const canvas = useRef(null);
  const [images, set] = useState(null),
    [failed, fail] = useState(false);
  const [look] = useState(() => {
    const custom = readCharacter();
    return { row: readLook().row, fit: custom.enabled ? custom.fit : null };
  });
  const still = useSettings().reducedMotion;
  const size = inside ? roomSize : yardSize;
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
    if (!images) return;
    const g = canvas.current.getContext('2d');
    let ref, idle;
    const pos = walker?.position ?? run?.pos ?? start;
    const info = {
      ...look,
      id,
      period: t.period,
      season: run?.season ?? seasonIndex(t),
      level: level(t, id),
      coat: trainee(s, id)?.coat,
      position: pos,
      previous: walker?.previous ?? pos,
      dir: walker?.dir ?? 'up',
      route,
      upgrades: t.keepers?.upgrades,
      goal: run?.assisted && station(run)?.station,
      complete: here ?? [],
    };
    if (run?.round != null) {
      const elapsed = trialPace({ ...run, steps: run.steps + (walker?.partial ?? 0) });
      info.rival = { row: trialRival(id, run.round).row, pos: elapsed.ghost };
    }
    function draw(now) {
      const t =
        still || !walker ? 1 : Math.min(1, Math.max(0, (now - walker.time) / walker.duration));
      const scene = { ...info, animation: t, frame: still ? 0 : Math.floor(now / 90) };
      if (inside) renderShelter(g, images, scene);
      else renderYard(g, images, scene);
      if (t < 1) ref = requestAnimationFrame(draw);
      else if (!walker && !still)
        idle = setTimeout(() => {
          ref = requestAnimationFrame(draw);
        }, 380);
    }
    draw(performance.now());
    return () => {
      cancelAnimationFrame(ref);
      clearTimeout(idle);
    };
  }, [images, t, s, run, id, here, look, inside, route, walker, still]);
  function tap(e) {
    const bounds = canvas.current.getBoundingClientRect();
    const x = Math.floor(((e.clientX - bounds.left) * size[0]) / bounds.width / 16);
    const y = Math.floor(((e.clientY - bounds.top) * size[1]) / bounds.height / 16);
    const item = atTile(yards[id], x, y);
    point(targets[item?.id] ? item.pos : cell(x, y));
  }
  return failed ? (
    <p>Map image unavailable. Use the list of stops below.</p>
  ) : (
    <canvas
      width={size[0]}
      height={size[1]}
      ref={canvas}
      className={'fg-canvas y-map' + (point ? ' y-pickable' : '')}
      onClick={point ? tap : undefined}
      aria-label={inside ? 'Keeper’s room' : yards[id].name}
    />
  );
}

// Commit an entire verified path when the player stops. Leaving a trip in
// mid-step safely resumes at the previous stop, with no charge for lost steps.
export function YardMap({ t, s, run, update, busy, moving, notice }) {
  const map = yards[run.id],
    still = useSettings().reducedMotion;
  const [fast, sprint] = useState(false),
    [route, set] = useState([]),
    [walker, move] = useState(null);
  const [to, choose] = useState('home');
  const current = useRef(null);
  const origin = walker?.position ?? run.pos;
  const duration = still ? 0 : fast ? tileTime / 2 : tileTime;
  function finish(steps) {
    if (steps.length) update(walkRoute(t, steps));
    set([]);
    move(null);
    moving(false);
  }
  function startRoute(target) {
    if (busy) return;
    notice('');
    const steps = path(map, run.pos, target);
    if (!steps) {
      notice('That way is closed. Choose a clear path or one of the eight stops.');
      return;
    }
    if (!steps.length) {
      notice('You are already here.');
      return;
    }
    if (still) {
      finish(steps);
      return;
    }
    moving(true);
    set(steps);
    move({
      position: steps[0],
      previous: run.pos,
      dir: direction(steps[0] - run.pos),
      time: performance.now(),
      duration,
      partial: 1,
    });
  }
  function stop() {
    if (walker) finish(route.slice(0, walker.partial));
  }
  function step(dir) {
    if (busy) return;
    const target = origin + shifts[dir];
    startRoute(target);
  }
  current.current = { finish, step, stop, startRoute, busy, selected: map.spots[to].pos };
  useEffect(() => {
    if (!walker) return;
    const done = walker.partial;
    const id = setTimeout(() => {
      if (done === route.length) {
        current.current.finish(route);
        return;
      }
      const next = route[done];
      move({
        position: next,
        previous: walker.position,
        dir: direction(next - walker.position),
        time: performance.now(),
        duration,
        partial: done + 1,
      });
    }, walker.duration);
    return () => clearTimeout(id);
  }, [walker, route, duration]);
  useEffect(() => {
    function press(e) {
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        ['SELECT', 'INPUT', 'TEXTAREA'].includes(e.target.tagName)
      )
        return;
      const ctl = current.current;
      if (keys[e.code]) {
        e.preventDefault();
        ctl.step(keys[e.code]);
      }
      if (e.code === 'KeyZ' && !e.repeat) {
        e.preventDefault();
        if (ctl.busy) ctl.stop();
        else ctl.startRoute(ctl.selected);
      }
    }
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, []);
  const here = atStop(map, origin);
  return (
    <div>
      <Picture
        {...{ t, s, run, walker }}
        id={run.id}
        point={startRoute}
        route={walker ? route.slice(walker.partial) : []}
      />
      <div className="fg-row">
        <b>
          {busy && walker
            ? route.length - walker.partial + ' steps left'
            : here
              ? targets[here][0]
              : map.name}
        </b>
        {busy ? (
          <button onClick={stop}>Stop here</button>
        ) : !still ? (
          <button aria-pressed={fast} onClick={() => sprint(!fast)}>
            {fast ? 'Running' : 'Walking'}
          </button>
        ) : null}
      </div>
      <div className="y-move">
        {['left', 'up', 'down', 'right'].map((k) => (
          <button disabled={busy} key={k} onClick={() => step(k)}>
            {k[0].toUpperCase() + k.slice(1)}
          </button>
        ))}
      </div>
      <div className="fg-actions">
        <select
          aria-label="Keeper stop"
          value={to}
          disabled={busy}
          onChange={(e) => choose(e.target.value)}
        >
          {Object.entries(targets).map(([k, [label]]) => (
            <option value={k} key={k}>
              {label}
            </option>
          ))}
        </select>
        <button disabled={busy} onClick={() => startRoute(map.spots[to].pos)}>
          Go to stop
        </button>
      </div>
      <small>
        Tap a place, choose a stop, or use the arrows. Z follows the list or stops your walk.
      </small>
    </div>
  );
}
