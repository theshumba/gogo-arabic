import { useState, useEffect, useRef, useMemo } from 'react';
import { readLook } from '../../shell/looks.js';
import { traveller } from '../../character/traveller.js';
import { readSettings } from '../../shell/settings.js';
import { stopWord } from '../../shell/sound.js';
import { connectFieldPad } from '../fieldPad.js';
import { loadArt } from '../fieldPaint.js';
import { directions } from '../walk.js';
import { district, town } from './local.js';
import { direction, compass, openLanes, path, width, height } from './plan.js';
import { viewport, paint, size, streets } from './street.js';
import { laneNames } from './care.js';
import { finishStreet } from './life.js';
import Tasks from './Tasks.jsx';
import './quarter.css';

const stepTime = 16000 / 60;
const equal = (a, b) => a.x === b.x && a.y === b.y;
const idle = (at, dir = 'up') => ({ at, dir, path: [] });
const walk = (at, path, ms, name) => ({
  at,
  path,
  ms,
  name,
  dir: direction(at, path[0]),
  start: performance.now(),
});
const atTime = (m, time, slow) => {
  if (!m.path.length || slow) return { ...m.at, dir: m.dir };
  const next = m.path[0],
    p = Math.max(0, Math.min(1, (time - m.start) / m.ms));
  return {
    x: m.at.x + (next.x - m.at.x) * p,
    y: m.at.y + (next.y - m.at.y) * p,
    dir: m.dir,
    step: 1 + (Math.floor(3 * p) % 3),
  };
};
function Canvas({ q, walk: motion, slow, aim, mini }) {
  const ref = useRef(null),
    cam = useRef(null);
  const [row] = useState(() => traveller(readLook().row));
  const [art, load] = useState(null);
  const { world, data, today, board, aim: goal, stamp, shift } = q;
  const { air, care } = board;
  const fixed = useMemo(() => openLanes(town(world).layout, air, care), [air, care, world]);
  const goalId = goal?.id ?? null,
    returned = data.stage === 5;
  useEffect(() => {
    let alive = true;
    loadArt().then((result) => {
      if (alive) load(result);
    });
    return () => {
      alive = false;
    };
  }, []);
  const scene = useMemo(
    () =>
      art
        ? finishStreet(
            streets(fixed, art, data.choice, returned, goalId, data.seen, shift),
            data.sealed
          )
        : null,
    [art, fixed, data.choice, returned, goalId, data.seen, shift, data.sealed]
  );
  useEffect(() => {
    if (!scene) return;
    const el = ref.current;
    const g = el.getContext('2d');
    if (mini) {
      g.drawImage(scene.background, 0, 0);
      for (const p of [...fixed.pins, ...(stamp ? [stamp] : []), motion.at]) {
        g.fillStyle = world.palette[2];
        g.fillRect(p.x * 16 - 5, p.y * 16 - 6, 26, 28);
        g.fillStyle =
          p === motion.at
            ? world.palette[3]
            : p.id === goalId
              ? world.palette[3]
              : world.palette[1];
        g.fillRect(p.x * 16 - 2, p.y * 16 - 3, 20, 22);
        if (p === motion.at || p.id === goalId) {
          g.fillStyle = world.palette[0];
          if (p === motion.at) g.fillRect(p.x * 16 + 4, p.y * 16 + 4, 8, 8);
          else
            for (let k = -6; k <= 6; k++) {
              const a = 6 - Math.abs(k);
              g.fillRect(p.x * 16 + 8 - a, p.y * 16 + 8 + k, 2 * a + 1, 1);
            }
        }
      }
      return;
    }
    let raf,
      last = -Infinity;
    function draw(t) {
      if (t - last > 120 || motion.path.length) {
        const point = atTime(motion, t, slow);
        paint(
          el,
          scene,
          { ...point, row, weather: today.weather, path: motion.path, goal: goalId, stamp },
          slow ? 0 : Math.floor(t * 0.06)
        );
        cam.current = viewport(point);
        last = t;
      }
      if (!slow) raf = requestAnimationFrame(draw);
    }
    draw(performance.now());
    return () => cancelAnimationFrame(raf);
  }, [world, scene, goalId, slow, mini, motion, row, today.weather, fixed, stamp]);
  function tap(e) {
    if (!scene || (!cam.current && !mini)) return;
    const el = ref.current,
      rect = el.getBoundingClientRect(),
      origin = mini ? { x: 0, y: 0 } : cam.current;
    const x = Math.floor((origin.x + ((e.clientX - rect.left) * el.width) / rect.width) / 16);
    const y = Math.floor((origin.y + ((e.clientY - rect.top) * el.height) / rect.height) / 16);
    const piece = board.things.find(
      (o) => o.id !== null && x >= o.x && x < o.x + o.w && y >= o.y && y < o.y + o.h
    );
    const guess =
      mini &&
      [...board.pins, ...(stamp ? [stamp] : [])].find(
        (p) => Math.abs(p.x - x) <= 1 && Math.abs(p.y - y) <= 1
      );
    aim(guess || board.pins[piece?.id] || { x, y });
  }
  return (
    <canvas
      className="ef-country"
      width={mini ? width * 16 : size[0]}
      height={mini ? height * 16 : size[1]}
      onClick={tap}
      ref={ref}
      aria-label={(mini ? 'Street plan of ' : 'Walking in ') + q.memory.name}
    />
  );
}
const place = (p) =>
  p.id === 4 ? p.name : (p.id < 4 ? compass[p.id] : laneNames[p.id - 5]) + ' · ' + p.name;
export default function Quarter({ st, change, go, back }) {
  const q = useMemo(() => district(st), [st]);
  const { board, at, site, today, data, here, world } = q;
  const land = useRef(null),
    card = useRef(null),
    focus = useRef(null);
  const [slow] = useState(() => readSettings().reducedMotion);
  const [motion, move] = useState(null),
    [note, tell] = useState(''),
    [mini, view] = useState(false);
  const [facing, face] = useState('up');
  const current = motion || idle(at, here ? 'up' : facing);
  function send(act, value) {
    stopWord();
    const done = change({
      type: 'quarter',
      site: site.id,
      stage: data.stage,
      pattern: data.pattern,
      act,
      value,
    });
    if (done) tell('');
    return done;
  }
  function rest() {
    if (change({ type: 'rest' })) {
      tell('Morning in ' + q.memory.name + '. Provisions full.');
      stopWord();
    }
  }
  useEffect(() => {
    const el = focus.current;
    el.focus({ preventScroll: true });
    land.current?.scrollIntoView({ block: 'nearest' });
    const disconnect = connectFieldPad(el);
    return () => {
      stopWord();
      disconnect?.();
    };
  }, []);
  useEffect(() => {
    if (!motion) return;
    const delay = Math.max(0, motion.start + motion.ms - performance.now());
    const handle = setTimeout(() => {
      const [next, ...queue] = motion.path;
      if (queue.length) {
        if (queue.length % 7 === 0) send('stand', next);
        move(walk(next, queue, motion.ms, motion.name));
      } else {
        send('stand', next);
        face(motion.dir);
        move(null);
        if (motion.name) tell('At ' + motion.name + '. Press E or tap Interact.');
      }
    }, delay);
    return () => clearTimeout(handle);
  });
  function inspect() {
    if (motion) return;
    view(false);
    const node = card.current;
    (node?.querySelector('.primary,.ef-label:not(:disabled),.eq-tesserae button') || node)?.focus({
      preventScroll: true,
    });
    node?.scrollIntoView({ block: 'nearest' });
  }
  function stop() {
    if (!motion) return;
    face(motion.dir);
    send('stand', motion.at);
    move(null);
  }
  function begin(from, list, name, manual = false) {
    tell('');
    view(false);
    focus.current?.focus({ preventScroll: true });
    land.current?.scrollIntoView({ block: 'nearest' });
    if (slow) {
      face(direction(list.at(-2) || from, list.at(-1)));
      send('stand', list.at(-1));
      move(null);
      if (name) tell('At ' + name + '. Press E or tap Interact.');
    } else move(walk(from, list, manual ? stepTime : 114, name));
  }
  function aim(p) {
    const from = current.at;
    if (equal(p, from)) {
      if (motion) stop();
      else inspect();
      return;
    }
    const steps = path(board, from, p);
    if (!steps) {
      tell('That space is blocked. Try the outer path or choose a stop.');
      return;
    }
    begin(from, steps, p.name);
  }
  function stride(d, repeat = false) {
    const queue = motion?.ms === stepTime ? motion.path : [];
    if (queue.length > 1 || (repeat && queue.length)) return;
    const from = queue.at(-1) || current.at;
    const to = { x: from.x + d.dx, y: from.y + d.dy };
    if (!board.clear(to.x, to.y)) {
      if (!queue.length) {
        stop();
        face(direction(from, to));
      }
      tell('The path ends here. Try a turn or tap the entrance.');
      return;
    }
    if (queue.length) move({ ...motion, path: [...queue, to] });
    else begin(current.at, [to], null, true);
  }
  useEffect(() => {
    const handle = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('select,input')) return;
      const d = directions.find((d) => d.keys.includes(e.code));
      if (!d && e.code !== 'KeyE') return;
      e.preventDefault();
      e.stopPropagation();
      if (d) stride(d, e.repeat);
      else inspect();
    };
    window.addEventListener('keydown', handle, true);
    return () => window.removeEventListener('keydown', handle, true);
  });
  return (
    <div className="ef-world eq-quarter" ref={focus} tabIndex={-1}>
      <section className="ef-land" ref={land}>
        <p className="ef-controller">
          Controller · Stick to walk, A to interact, Y to browse, B to go back.
        </p>
        <div className="ef-caption">
          <h3>{q.memory.name}</h3>
          <small>
            {world.name} · {today.weather}
          </small>
        </div>
        <Canvas q={q} walk={current} slow={slow} aim={aim} mini={mini} />
        <div className="ef-controls">
          <div className="ex-pad" role="group" aria-label="Quarter directions">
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
              {motion
                ? motion.name
                  ? 'Going to ' + motion.name
                  : 'Walking'
                : (here ? place(here) : q.visible ? q.aim.name : 'Path') +
                  ' · ' +
                  at.x +
                  ', ' +
                  at.y}
            </div>
            <div className="ex-actions">
              {motion ? (
                <button onClick={stop}>Stop here</button>
              ) : (
                <button className="primary" onClick={inspect}>
                  Interact (E)
                </button>
              )}
              <button aria-pressed={mini} disabled={!!motion} onClick={() => view(!mini)}>
                {mini ? 'Street view' : 'Map'}
              </button>
              <select
                aria-label="Walk around the quarter"
                value=""
                onChange={(e) => aim(board.pins[Number(e.target.value)])}
              >
                <option value="" disabled>
                  Walk to…
                </option>
                {[board.home, ...board.pins.filter((p) => p !== board.home)].map((p) => (
                  <option key={p.id} value={p.id}>
                    {place(p)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <p className="ef-hint" role="status">
          {note ||
            (motion
              ? motion.path.length + ' steps left'
              : mini
                ? 'Your position is a square. Look for the diamond on your next stop.'
                : 'Tap a door or follow the paths with arrows or WASD. The gold marker shows the next stop.')}
        </p>
        <div className="ex-actions">
          <button
            disabled={!!motion}
            className="primary"
            onClick={() => change({ type: 'year', act: 'enter', site: st.site })}
          >
            Year market
          </button>
          <button disabled={!!motion} onClick={rest}>
            Rest a day
          </button>
          <small>
            Habitat {q.health}/5 · {today.season}
          </small>
          <button disabled={!!motion} onClick={back}>
            Back to field
          </button>
        </div>
      </section>
      <section className="ex-side ef-card" tabIndex={-1} ref={card}>
        {motion ? (
          <>
            <div className="ex-kicker">{site.name}</div>
            <h3>{motion.name || q.memory.name}</h3>
            <p>
              {q.weatherOrder[2]}{' '}
              {q.health < 4
                ? 'Keeping supplies back for the garden helps reopen the path.'
                : q.sheet.task + '.'}
            </p>
          </>
        ) : (
          <Tasks
            key={[at.x, at.y, data.stage, data.walk, q.step, q.finished, q.carrying].join('-')}
            q={q}
            aim={aim}
            send={send}
            rest={rest}
            go={go}
            spend={st.supplies > 0}
          />
        )}
      </section>
    </div>
  );
}
