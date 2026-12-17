import { useState, useEffect, useRef, useMemo } from 'react';
import { readLook } from '../../shell/looks.js';
import { traveller } from '../../character/traveller.js';
import { readSettings } from '../../shell/settings.js';
import { directions } from '../walk.js';
import { connectFieldPad } from '../fieldPad.js';
import { loadArt } from '../fieldPaint.js';
import { W, H, S, n, xy, gap, label, area, pathTo } from './land.js';
import { returnPicture } from './aftercare.js';
import { notice, plots } from './season.js';
import { draw, landscape, panels, spot } from './panorama.js';
import { survey, log } from './log.js';
import { notebook, toolNames } from './observations.js';
import { Card, nextMessage, walkNeeded, Journal } from './Cards.jsx';
import './ranges.css';

function point(motion, time) {
  const { route, ms, begin } = motion;
  const progress = Math.max(0, (time - begin) / ms);
  const i = Math.min(route.length - 2, Math.floor(progress)),
    fraction = Math.min(1, progress - i);
  const cell = route[i],
    next = route[i + 1];
  const [x, y] = xy(cell),
    [xx, yy] = xy(next);
  return {
    x: x + (xx - x) * fraction,
    y: y + (yy - y) * fraction,
    dir: x < xx ? 'right' : x > xx ? 'left' : y < yy ? 'down' : 'up',
    slot: 1 + (Math.floor(fraction * 3) % 3),
    at: fraction < 0.5 ? cell : next,
    path: route.slice(i + 1),
    goal: route.at(-1),
  };
}
function Country({ q, move, goal, still, tap, facing }) {
  const { land, r, weather } = q,
    canvas = useRef(null),
    offset = useRef(null);
  const [row] = useState(() => traveller(readLook().row)),
    [art, ready] = useState(null);
  useEffect(() => {
    let mounted = true;
    loadArt().then((images) => {
      if (mounted) ready(images);
    });
    return () => {
      mounted = false;
    };
  }, []);
  const { choice, secret, returned, stamp, day, orders, work: solved, cuts, depth } = r;
  const { open, weather: forecast, dim } = weather;
  const scene = useMemo(() => {
    if (!art) return null;
    const state = { choice, secret, returned, stamp };
    return returnPicture(landscape(land, art, { weather: forecast, open, dim }, state), state);
  }, [land, art, open, dim, forecast, choice, secret, returned, stamp]);
  const work = useMemo(
    () => panels(land, { day, orders, work: solved, cuts, depth }),
    [land, day, orders, solved, cuts, depth]
  );
  useEffect(() => {
    if (!scene) return;
    let id = 0,
      last = -1000;
    const tick = (now) => {
      if (now - last > (move ? 15 : 70)) {
        const view = spot(land, r.at, {
          row,
          goal,
          dir: facing,
          frame: still ? 0 : Math.floor(now / 90),
        });
        if (move && !still) Object.assign(view, point(move, now));
        offset.current = draw(canvas.current, scene, work, view);
        last = now;
      }
      if (!still) id = requestAnimationFrame(tick);
    };
    tick(performance.now());
    return () => cancelAnimationFrame(id);
  }, [work, scene, land, still, move, r.at, goal, row, facing]);
  return (
    <canvas
      width="352"
      height="208"
      className="ef-country"
      ref={canvas}
      aria-label={
        land.title + ' in ' + land.site.name + '. Tap a path or use the walking controls.'
      }
      onClick={(event) => {
        if (!offset.current || move) return;
        const box = event.currentTarget.getBoundingClientRect(),
          { x, y } = offset.current;
        const a = Math.floor((x + ((event.clientX - box.left) * 352) / box.width) / S);
        const b = Math.floor((y + ((event.clientY - box.top) * 208) / box.height) / S);
        if (a >= 0 && b >= 0 && a < W && b < H) tap(n(a, b));
      }}
    />
  );
}
function response(q, st, act, tool) {
  const { r, land } = q,
    next = st ? log(st, land) : r;
  switch (act) {
    case 'note':
      if (next.read !== r.read)
        return next.read === 2
          ? 'Both marks agree. The terrace is ready.'
          : 'First mark recorded. Read the other colour.';
      if (next.stone !== r.stone)
        return next.secret
          ? 'The second stone bears the vault plan. The door is marked on your walk.'
          : 'A small arrow is exposed. Follow the direction in the inscription.';
      return 'The reading does not fit. Try the English note for a clue.';
    case 'press':
      if (next.work) return 'The terrace is running. Your survey kit is ready.';
      if (next.orders === r.orders) return 'Nothing moved. Check the order or ask for a guide.';
      return '';
    case 'dig':
      if (next.depth > r.depth) {
        if (next.depth === 2)
          return 'Illustrated find added to the field book. The vault plan starts at the arcade.';
        const [find, text] = notebook(land)[r.depth];
        return 'You recorded ' + find + '. ' + text;
      }
      if (next.miss !== r.miss || r.at !== q.clue.D.cells[q.clue.D.answer])
        return 'Only loose soil here. Check the row and column.';
      return toolNames[tool] + ' is not the tool on this label. Try another.';
    case 'stamp':
      return next.latch !== r.latch
        ? next.latch === 2
          ? 'The second seal opens the keeper’s box.'
          : 'First seal in place.'
        : 'Check the order in your notes.';
    case 'care':
      return next.choice === 1
        ? 'The crew starts building the raised walk.'
        : 'The keeper has fenced the seedling bed.';
    case 'inspect':
      return land.profile.after + ' The crew has prepared the deepest layer.';
    case 'file':
      return next.cared
        ? 'Report filed. Earned one fare and ' + (r.choice === 2 ? 'two samples.' : 'one sample.')
        : 'Try the English note for the keeper’s words.';
    case 'tend':
      if (next.stamp !== r.stamp)
        return (
          'New gold stitch. One fare and ' +
          (q.weather.season === land.site.season ? 'two samples.' : 'one sample.')
        );
      return next.started !== r.started
        ? 'First job done. Now follow the second verb.'
        : 'Check both the side of the bed and the order of the verbs.';
    case 'rest':
      return 'A new day. Provisions full.';
    case 'undo':
      return 'Last press undone.';
    case 'reset':
      return 'Back to the original arrangement.';
    default:
      return '';
  }
}
function nearby(cells, p) {
  if (cells.includes(p)) return p;
  const options = cells.filter((t) => gap(t, p) === 1);
  return options.length === 1 ? options[0] : null;
}
export default function Beyond({ st, change }) {
  const q = useMemo(() => survey(st), [st]);
  const { land, r, weather, goal, here } = q;
  const { pins } = land;
  const root = useRef(null),
    card = useRef(null),
    view = useRef(null);
  const [still] = useState(() => readSettings().reducedMotion);
  const [facing, face] = useState('up');
  const [move, setMove] = useState(null),
    [note, tell] = useState('');
  const target = walkNeeded(q)
    ? pins[goal]
    : r.cared && !notice(land, r, weather).done && here !== 'L'
      ? pins.L
      : null;
  const [x, y] = xy(r.at);
  const send = (act, extra = {}) => change({ type: 'range', site: st.site, act, ...extra });
  function act(key, value) {
    if (move) return;
    const next = send(key, { value, tool: value });
    tell(response(q, next, key, value));
  }
  function rest() {
    if (move) return;
    const next = change({ type: 'rest' });
    if (next) tell(response(q, next, 'rest'));
  }
  const exit = () => send('exit');
  function focus() {
    const el = card.current;
    if (!el) return;
    (
      el.querySelector('.erx-tools button:enabled') ||
      el.querySelector('button:enabled') ||
      el
    ).focus({ preventScroll: true });
    el.scrollIntoView({ block: 'nearest' });
  }
  function stop() {
    if (!move) return;
    const { at, dir } = point(move, performance.now());
    face(dir);
    setMove(null);
    if (!still) send('walk', { cell: at });
    tell('Stopped on the path.');
  }
  function walk(cell, then) {
    if (move) return;
    const list = pathTo(land, weather, r.at, cell);
    if (!list) {
      tell(
        land.quick.has(cell)
          ? 'This crossing is closed today. Follow the main walk.'
          : 'Blocked. Look for a path around it.'
      );
      return;
    }
    tell('');
    if (!list.length) {
      if (then) act(then);
      else focus();
      return;
    }
    const close = area(land, cell) === here && here && list.length < 16;
    const ms = still ? Math.min(32, 280 / list.length) : then ? 102 : close ? 125 : 110;
    if (!close) {
      root.current?.focus({ preventScroll: true });
      view.current?.scrollIntoView({ block: 'nearest' });
    }
    setMove({ route: [r.at, ...list], begin: performance.now(), ms, then, close });
  }
  useEffect(() => {
    if (!move) return;
    const { route, begin, ms, then } = move;
    const id = setTimeout(
      () => {
        setMove(null);
        face(
          !move.close && area(land, route.at(-1))
            ? 'up'
            : point(move, begin + route.length * ms).dir
        );
        const next = send('walk', { cell: route.at(-1), then });
        if (then) tell(response(q, next, then));
        if (
          !move.close &&
          area(land, route.at(-1)) === goal &&
          window.matchMedia('(max-width:810px)').matches
        ) {
          requestAnimationFrame(() => card.current?.scrollIntoView({ block: 'nearest' }));
        }
      },
      Math.max(0, begin + (route.length - 1) * ms - performance.now())
    );
    return () => clearTimeout(id);
  });
  function stride(d) {
    if (move) {
      if (move.route.length > 2) stop();
      return;
    }
    const cell = n(x + d.dx, y + d.dy);
    if (gap(cell, r.at) !== 1 || !pathTo(land, weather, r.at, cell)) {
      tell('Look for a gap or a crossing.');
      return;
    }
    tell('');
    setMove({
      route: [r.at, cell],
      ms: still ? 36 : land.marsh.has(cell) && !r.returned ? 355 : 266,
      begin: performance.now(),
      close: true,
    });
    root.current?.focus({ preventScroll: true });
    view.current?.querySelector('canvas')?.scrollIntoView({ block: 'nearest' });
  }
  function interact() {
    if (move) return;
    if (here === goal) {
      if ((goal === 'U' || (goal === 'L' && !r.choice)) && q.clue[goal].cells.includes(r.at)) {
        act('note');
        return;
      }
      if (goal === 'C' && land.plate.includes(r.at)) {
        act('press');
        return;
      }
    }
    focus();
  }
  useEffect(() => {
    root.current?.focus({ preventScroll: true });
    view.current?.scrollIntoView({ block: 'nearest' });
    return connectFieldPad(root.current);
  }, []);
  useEffect(() => {
    function key(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest?.('select,input'))
        return;
      const d = directions.find((item) => item.keys.includes(event.code));
      const number = /^(?:Digit|Numpad)([1-9])$/.exec(event.code);
      if (number && !move && !event.repeat) {
        const k = Number(number[1]) - 1;
        const control = card.current?.querySelector(
          '[data-cell="' + k + '"],[data-cut="' + k + '"],[data-seal="' + k + '"]'
        );
        if (control) {
          event.preventDefault();
          event.stopPropagation();
          control.click();
          return;
        }
      }
      if (!d && event.code !== 'KeyE') return;
      event.preventDefault();
      event.stopPropagation();
      if (d) stride(d);
      else if (!event.repeat) interact();
    }
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  });
  function tap(p) {
    const tag = area(land, p);
    if (tag === 'L' && r.cared) {
      const bed = nearby(plots(land), p);
      if (bed !== null) {
        walk(bed);
        return;
      }
    }
    if (tag && goal === tag) {
      const cells =
        tag === 'C'
          ? land.plate
          : tag === 'D'
            ? land.dig
            : tag === 'U'
              ? land.hollows
              : tag === 'L' && !r.choice
                ? land.sensors
                : null;
      const cell = cells ? nearby(cells, p) : null;
      if (cell !== null) {
        walk(cell, tag === 'C' ? 'press' : tag === 'D' ? null : 'note');
        return;
      }
    }
    const [a, b] = xy(p);
    const prop = land.props.find(
      (o) =>
        Math.abs(o.x - a) <= Math.floor(o.width / 2) && b <= o.y && b > o.y - Math.max(o.height, 4)
    );
    walk(prop ? pins[prop.tag] : p);
  }
  const where = here
    ? label(land, here)
    : land.marsh.has(r.at)
      ? 'Rough ground'
      : land.deck.has(r.at)
        ? 'Crossing'
        : 'Open path';
  const hidden = here === 'V' && !r.secret;
  return (
    <div className="ef-world erx" ref={root} tabIndex={-1}>
      <section className="ef-land" ref={view}>
        <p className="ef-controller">
          Controller · Stick to walk, A to inspect, X for the task, Y to browse, B to go back.
        </p>
        <div className="ef-caption">
          <h3>{land.title}</h3>
          <small>
            {land.site.name}
            <br />
            {weather.weather} · Day {st.turn + 1}
          </small>
        </div>
        <Country q={q} move={move} goal={target} still={still} tap={tap} facing={facing} />
        <div className="ef-controls">
          <div className="ex-pad" role="group" aria-label="Walking directions">
            {directions.map((d) => (
              <button
                key={d.name}
                aria-label={'Move ' + d.name.toLowerCase()}
                onClick={() => stride(d)}
              >
                {d.icon}
              </button>
            ))}
          </div>
          <div>
            <div className="ef-where">
              {move ? 'On the path' : (hidden ? 'Stone wall' : where) + ' · ' + x + ', ' + y}
            </div>
            <div className="ex-actions">
              {move ? (
                <button onClick={stop}>Stop here</button>
              ) : (
                <button onClick={interact} className="primary">
                  Interact (E)
                </button>
              )}
              <select
                aria-label="Explore beyond the outpost"
                value=""
                disabled={!!move}
                onChange={(e) => walk(pins[e.target.value])}
              >
                <option disabled value="">
                  Walk to…
                </option>
                {['O', 'L', 'C', 'D', 'U', 'V']
                  .filter((k) => k !== 'V' || r.secret)
                  .map((k) => (
                    <option key={k} value={k}>
                      {label(land, k)}
                      {k === goal ? ' · Next' : ''}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </div>
        <p className="ef-hint" role="status">
          {note || 'Tap a path or use arrows or WASD. Press E on a mark to inspect it.'}
        </p>
        <div className="ex-actions">
          <button disabled={!!move} onClick={exit}>
            Back to field
          </button>
          <small>
            {weather.health}/5 habitat
            {land.quick.size > 0
              ? ' · ' + (weather.open ? 'All bridges open' : 'Main bridges only')
              : ''}
          </small>
        </div>
      </section>
      <section className="ex-side ef-card" tabIndex={-1} ref={card}>
        <div className="ex-kicker">{nextMessage(q)}</div>
        <fieldset disabled={!!move}>
          <Card q={q} st={st} act={act} walk={walk} exit={exit} rest={rest} />
        </fieldset>
        <Journal q={q} st={st} />
      </section>
    </div>
  );
}
