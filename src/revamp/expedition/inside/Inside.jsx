import { useEffect, useMemo, useRef, useState } from 'react';
import { readLook } from '../../shell/looks.js';
import { traveller } from '../../character/traveller.js';
import { readSettings } from '../../shell/settings.js';
import { stopWord } from '../../shell/sound.js';
import { directions } from '../walk.js';
import { loadArt } from '../fieldPaint.js';
import { same } from '../country.js';
import { drawRoom, render } from './scene.js';
import { beside, covers, gap, route, tile, width, height, roomNames } from './rooms.js';
import { connectFieldPad } from '../fieldPad.js';
import { explore } from './visit.js';
import { Journal, Brief } from './Journal.jsx';
import './inside.css';

const facing = { North: 'up', South: 'down', East: 'right', West: 'left' };
const towards = (a, b) =>
  directions.find((d) => d.dx === b.x - a.x && d.dy === b.y - a.y)?.name || 'North';
const duration = (1000 * 16) / 60;
function stepNumber(route, time) {
  return Math.max(
    0,
    Math.min(route.path.length, (time - route.began) / (route.auto ? 148 : duration))
  );
}
function interpolate(at, motion, dir, time) {
  if (!motion) return { ...at, slot: 0, dir: facing[dir] };
  const step = stepNumber(motion, time),
    index = Math.min(Math.floor(step), motion.path.length - 1);
  const here = motion.path[index - 1] || at,
    to = motion.path[index];
  const progress = step - index;
  return {
    x: here.x + (to.x - here.x) * progress,
    y: here.y + (to.y - here.y) * progress,
    dir: facing[towards(here, to)],
    slot: 1 + (Math.floor(3 * progress) % 3),
    path: motion.path.slice(index),
  };
}
function Picture({ board, data, at, motion, dir, focus, reduced, aim }) {
  const [row] = useState(() => traveller(readLook().row));
  const [art, setArt] = useState(null);
  const canvas = useRef(null);
  useEffect(() => {
    let active = true;
    loadArt().then((art) => {
      if (active) setArt(art);
    });
    return () => {
      active = false;
    };
  }, []);
  const scene = useMemo(
    () => art && drawRoom(board, data, art, data.weather.weather),
    [board, data, art]
  );
  useEffect(() => {
    if (!scene) return;
    const surface = canvas.current;
    let raf,
      last = -Infinity;
    function draw(time) {
      if (time - last >= 110 || motion) {
        const pose = interpolate(at, motion, dir, time);
        render(surface, scene, { ...pose, row, focus }, reduced ? 0 : Math.floor(time / 110));
        last = time;
      }
      if (!reduced && (motion || board.n === 3)) raf = requestAnimationFrame(draw);
    }
    draw(performance.now());
    return () => cancelAnimationFrame(raf);
  }, [at, motion, dir, row, scene, reduced, focus, board.n]);
  function tap(event) {
    const rect = canvas.current.getBoundingClientRect();
    const x = Math.floor(((event.clientX - rect.left) * width) / rect.width),
      y = Math.floor(((event.clientY - rect.top) * height) / rect.height);
    const interactive = board.things.filter((o) => o.id);
    const hit =
      interactive.find((o) => covers(o, x, y)) ||
      interactive.find((o) => o.solid && covers(o, x, y + 1)) ||
      interactive.find(
        (o) =>
          ['left', 'right', 'panel', 'vault', 'dial', 'arch', 'work'].includes(o.kind) &&
          covers(o, x, y + 2)
      );
    aim(hit || { x, y });
  }
  return (
    <canvas
      ref={canvas}
      className={reduced ? 'ef-country' : 'ef-country er-arrival'}
      width={352}
      height={208}
      aria-label={'Inside ' + board.name}
      onClick={tap}
    />
  );
}

function Walk({ visit, st, change, onActivity }) {
  const { at, data: q, board: b } = visit;
  const [motion, move] = useState(null),
    [focus, select] = useState(null),
    [dir, look] = useState('North');
  const [feedback, tell] = useState(''),
    [reduced] = useState(() => readSettings().reducedMotion);
  const root = useRef(null),
    panel = useRef(null),
    land = useRef(null);
  useEffect(() => connectFieldPad(root.current), []);
  const chosen = focus ? b.get(focus) : null;
  const candidate = beside(b, at, dir);
  const doorway = candidate && ['right', 'left', 'passage'].includes(candidate.id);
  const near =
    chosen && gap(at, chosen) <= chosen.range
      ? chosen
      : doorway && dir === 'North'
        ? null
        : candidate;
  const completed = [q.sent, q.moved, q.aligned, q.released, q.choice, q.pinned];
  const cue = motion ? motion.id : near?.id;
  const message = motion
    ? motion.id
      ? 'Walking to ' + b.get(motion.id)?.label.toLowerCase() + '.'
      : 'Walking…'
    : feedback || 'Tap a workbench or a doorway. Use arrows or WASD to move. Press E to interact.';
  const doors = ['left', 'right', 'exit', ...(q.hidden ? ['passage'] : [])];
  const perform = (act, id = near?.id, value) =>
    change({ type: 'room', site: st.site, room: b.n, act, id, value });
  function desk() {
    const button = panel.current?.querySelector(
      'button.primary:not(:disabled),button[data-action]:not(:disabled)'
    );
    (button || panel.current)?.focus({ preventScroll: true });
    (button || panel.current)?.scrollIntoView({ block: 'nearest' });
  }
  function focusMap() {
    root.current?.focus({ preventScroll: true });
    land.current?.scrollIntoView({ block: 'nearest' });
  }
  useEffect(() => {
    focusMap();
    return () => stopWord();
  }, []);
  function act(action, value, success = '', fail = '') {
    if (motion) return false;
    const next = perform(action, near?.id, value);
    if (next) {
      tell(success);
      if (action === 'reset') select(null);
      if (action === 'push') focusMap();
      return true;
    }
    tell(fail);
    return false;
  }
  function interact() {
    if (motion) return;
    if (near && doors.includes(near.id)) perform('door');
    else desk();
  }
  function finish(path, id) {
    const end = path.at(-1);
    move(null);
    if (path.length) look(towards(path.at(-2) || at, end));
    select(id || null);
    if (end && !same(at, end)) perform('walk', null, tile(end.x, end.y));
  }
  useEffect(() => {
    if (!motion) return;
    const spent = performance.now() - motion.began;
    const timer = setTimeout(
      () => finish(motion.path, motion.id),
      Math.max(0, motion.path.length * (motion.auto ? 148 : duration) - spent)
    );
    return () => clearTimeout(timer);
  });
  function stop() {
    const index = Math.floor(stepNumber(motion, performance.now()));
    finish(motion.path.slice(0, index));
  }
  function walk(path, id, auto) {
    tell('');
    if (auto) focusMap();
    if (!path.length || reduced) {
      finish(path, id);
      return;
    }
    move({ path, id, auto, began: performance.now() });
  }
  function aim(to, id = to?.id) {
    if (!to || motion) return;
    const path = route(b, at, to);
    if (!path) {
      tell('That square is blocked. Try a clear tile or choose an object below.');
      return;
    }
    if (!path.length && near?.id === id && id) {
      interact();
      return;
    }
    walk(path, id, true);
  }
  function stride(direction) {
    if (motion?.auto) {
      stop();
      return;
    }
    const path = motion?.path || [];
    if (path.length >= 3) return;
    const who = path.at(-1) || at;
    const next = { x: who.x + direction.dx, y: who.y + direction.dy };
    if (b.clear(next.x, next.y)) {
      if (motion) move({ ...motion, path: [...path, next] });
      else walk([next], null, false);
      return;
    }
    if (path.length) return;
    look(direction.name);
    const item = b.things.find((item) => item.id && covers(item, next.x, next.y));
    select(item?.id || null);
    if (item?.id === 'wagon' && !q.moved) {
      tell(
        perform('push', 'wagon')
          ? 'The cart moved one square.'
          : 'No space behind the cart. Turn it from another side or reset.'
      );
    } else
      tell(
        item ? 'Press E here. ' + item.label + '.' : 'The way is blocked. Try another approach.'
      );
  }
  useEffect(() => {
    function key(event) {
      if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.target.closest?.('select,input,textarea')
      )
        return;
      const d = directions.find((item) => item.keys.includes(event.code));
      if (!d && !['KeyE', 'Escape'].includes(event.code)) return;
      event.preventDefault();
      event.stopPropagation();
      if (d) stride(d);
      else if (!event.repeat) {
        if (event.code === 'Escape') perform('leave');
        else interact();
      }
    }
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  });
  const go = (id) => aim(b.get(id));
  return (
    <div className="ef-world er-rooms" tabIndex={-1} ref={root}>
      <section className="ef-land" ref={land}>
        <p className="ef-controller">
          Controller · Stick to move, A to interact, Y for the list, B to go back. Use left and
          right to choose, then A.
        </p>
        <div className="ef-caption">
          <h3>{b.name}</h3>
          <small>
            {q.site.name} · {roomNames[b.n]}
          </small>
        </div>
        <Picture
          board={b}
          data={q}
          at={at}
          motion={motion}
          reduced={reduced}
          dir={dir}
          focus={cue}
          aim={aim}
        />
        <div className="ef-controls">
          <div className="ex-pad" role="group" aria-label="Room directions">
            {directions.map((d) => (
              <button
                key={d.name}
                aria-label={'Step ' + d.name.toLowerCase()}
                onClick={() => stride(d)}
              >
                {d.icon}
              </button>
            ))}
          </div>
          <div>
            <div className="ef-where">
              {motion ? 'On the way' : near?.label || 'Floor · ' + at.x + ', ' + at.y}
            </div>
            <div className="ex-actions">
              {motion ? (
                <button onClick={stop}>Stop here</button>
              ) : (
                <button className="primary" onClick={interact}>
                  Interact (E)
                </button>
              )}
              <select
                disabled={!!motion}
                value=""
                aria-label="Walk inside"
                onChange={(event) => {
                  const id = event.target.value;
                  if (id) go(id);
                }}
              >
                <option disabled value="">
                  Walk to…
                </option>
                {b.things
                  .filter((o) => o.id)
                  .map((o) => (
                    <option value={o.id} key={o.id}>
                      {o.label}
                      {o.id === near?.id ? ' · Here' : ''}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </div>
        <p className="ef-hint" role="status">
          {message}
        </p>
        <div className="ex-actions er-route">
          {b.get('left') && (
            <button disabled={!!motion} onClick={() => go('left')}>
              ← {roomNames[b.n - 1]}
            </button>
          )}
          <button onClick={() => perform('leave')}>Back to field</button>
          {(b.get('right') || (b.n === 4 && q.hidden)) && (
            <button disabled={!!motion} onClick={() => go(b.n === 4 ? 'passage' : 'right')}>
              {roomNames[b.n + 1]} →
            </button>
          )}
        </div>
      </section>
      <section tabIndex={-1} ref={panel} className="ex-side ef-card">
        <div className="ex-kicker">
          {q.open ? 'Vault open' : q.ready ? 'Vault ready' : q.marks + ' of ' + q.need + ' stamps'}{' '}
          · {q.weather.weather} · order day {q.snapshot.day + 1}
        </div>
        <div className="er-route-book" aria-label="Work stamped">
          {roomNames.slice(0, q.hidden ? 6 : 5).map((name, i) => (
            <span
              key={i}
              className={completed[i] ? 'er-done' : ''}
              aria-current={i === b.n ? 'step' : undefined}
            >
              {completed[i] ? '✓ ' : ''}
              {name}
            </span>
          ))}
        </div>
        {motion && <Brief b={b} q={q} />}
        <div hidden={!!motion}>
          <Journal {...{ st, q, b, near, act, go, onActivity, at, aim, feedback }} />
        </div>
      </section>
    </div>
  );
}
export default function Inside(props) {
  const visit = useMemo(() => explore(props.st), [props.st]);
  return visit ? <Walk key={visit.board.n + ':' + props.st.site} {...props} visit={visit} /> : null;
}
