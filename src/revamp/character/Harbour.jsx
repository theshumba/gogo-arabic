import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../shell/settings.js';
import { gestures } from './tailor.js';
import Friend from './thread/Friend.jsx';
import { chapter } from './yesterday.js';
import { greetings } from './greetings.js';
import { commissionFor } from './commissions.js';
import {
  limits,
  journey,
  stage,
  destination,
  routeTo,
  walking,
  activeEquipment,
} from './journey.js';
import { lights } from './quayArt.js';
import { stepDir, point, facing, stopAt, sector, districts, path } from './quays.js';
import { Counter, Cargo, Toolkit, StreetGuide } from './Counter.jsx';
import { chapters, label, good, Receipt } from './HarbourDesk.jsx';
import Boardwalk from './Boardwalk.jsx';

const dirs = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowRight: 'right',
  ArrowLeft: 'left',
  KeyW: 'up',
  KeyS: 'down',
  KeyD: 'right',
  KeyA: 'left',
};
const tabs = ['Order', 'Tools', 'Map'];
function Vitals({ p }) {
  const cap = limits(p),
    t = p.work.active;
  return (
    <div className="wc-vitals">
      {['energy', 'charge', 'heat'].map((k) => (
        <div key={k} className="wc-meter">
          <small>
            <span>{k}</span> {t[k]}/{cap[k]}
          </small>
          <progress aria-label={k} value={t[k]} max={cap[k]} />
        </div>
      ))}
    </div>
  );
}
function note(p, cmd, next) {
  const t = next.active;
  if (cmd.kind === 'unload') return 'Shelved · ' + p.work.active.bag.map(good).join(' · ');
  if (cmd.kind === 'service') return 'Pack serviced. Charge and energy are full.';
  if (cmd.kind === 'rest') return 'Ready again. ' + t.energy + ' energy · ' + t.charge + ' charge.';
  if (cmd.kind === 'use')
    return activeEquipment(p, next)[cmd.slot].label + ' used. ' + t.charge + ' charge left.';
  if (cmd.kind === 'collect') return 'Packed · ' + good(t.bag.at(-1));
  if (cmd.kind === 'choose')
    return 'Address tied on · ' + commissionFor(t.id).choices[t.choice].label;
  return '';
}
function Route({ p, back, tools, saveWork, complete }) {
  const w = p.work,
    t = w.active,
    goal = destination(p, t),
    place = stopAt(t.pos);
  const region = districts[sector(...point(t.pos))];
  const trail = routeTo(w, goal);
  const [motion, travel] = useState(null),
    [info, tell] = useState(''),
    [panel, turn] = useState('Order');
  const [wave, greet] = useState(false),
    [quick, hurry] = useState(false);
  const root = useRef(null),
    progress = useRef(0),
    still = useSettings().reducedMotion;
  const toTop = () => {
    root.current.closest('.wc').scrollTop = 0;
  };
  const save = (next) => next !== w && saveWork(next);
  function act(command) {
    if (motion) return;
    const next = journey(p, w, command);
    if (next === w) {
      tell('Everything is ready.');
      return;
    }
    if (!save(next)) return;
    if (!next.active) {
      complete({ trip: t, gain: next.stock.map((n, i) => n - w.stock[i]) });
      return;
    }
    tell(note(p, command, next));
    greet(false);
    if (command.kind === 'collect' || command.kind === 'choose') turn('Order');
  }
  function arrive(length) {
    if (!motion) return;
    const steps = motion.squares.slice(0, length);
    const now = walking(p, t, steps);
    const active = length ? now : { ...now, dir: motion.dir };
    if (length || motion.dir !== t.dir) save({ ...w, active });
    const stop = stopAt(active.pos);
    travel(null);
    if (stop && !motion.bump) turn('Order');
    tell(
      motion.bump
        ? 'That way is blocked. Try a paving stone.'
        : active.rests > t.rests
          ? 'You stopped to rest on the way.'
          : ''
    );
  }
  function walk(pos, dir) {
    if (motion) return;
    const squares = path(t.pos, pos, w.careful);
    greet(false);
    if (!squares?.length && !dir) {
      tell(pos === t.pos ? 'You are here.' : 'Choose a counter or a clear paving stone.');
      return;
    }
    tell('');
    const route = squares || [],
      heading = dir || facing(t.pos, route[0]);
    if (still || quick) {
      const now = route.length ? walking(p, t, route) : { ...t, dir: heading };
      if (save({ ...w, active: now })) {
        if (stopAt(now.pos)) turn('Order');
        if (!route.length) tell('That way is blocked. Try a paving stone.');
        else if (now.rests > t.rests) tell('You stopped to rest on the way.');
      }
    } else {
      progress.current = 0;
      travel({ dir: heading, squares: route, bump: !route.length });
    }
  }
  function signal() {
    if (place?.kind === 'stall' && !wave) {
      const next = journey(p, w, { kind: 'greet' });
      if (next !== w && !save(next)) return;
      tell(
        next.active.assist > t.assist
          ? 'A neighbour shared a workbench tip. One more guided step.'
          : ''
      );
    } else tell('');
    greet(!wave);
  }
  function go(stop) {
    toTop();
    walk(stop.position);
  }
  function manual(d) {
    walk(t.pos + stepDir[d], d);
  }
  useEffect(() => {
    const node = root.current;
    function key(e) {
      if (
        e.defaultPrevented ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target?.matches?.('select,input')
      )
        return;
      if (e.code === 'Escape') {
        if (!e.repeat) {
          if (motion) arrive(progress.current);
          else back();
        }
      } else if (dirs[e.code]) {
        const menu = e.target?.closest?.('.wc-labels,.wc-list,.wc-options');
        if (menu && e.code.startsWith('Arrow')) {
          const items = Array.from(menu.querySelectorAll('button:not(:disabled)')),
            i = items.indexOf(e.target);
          const delta =
            (e.code === 'ArrowLeft' || e.code === 'ArrowUp' ? -1 : 1) *
            (menu.matches('.wc-labels') && (e.code === 'ArrowUp' || e.code === 'ArrowDown')
              ? 2
              : 1);
          items[(i + delta + items.length) % items.length]?.focus();
        } else if (!motion) manual(dirs[e.code]);
      } else if (
        ['KeyE', 'KeyZ'].includes(e.code) ||
        (e.code === 'Enter' && e.target.matches?.('.wc-street'))
      ) {
        if (!e.repeat) {
          const task = node.querySelector('[data-task]:not(:disabled)');
          if (task?.closest('.wc-labels,.wc-list,.wc-options')) task.focus();
          else task?.click();
        }
      } else return;
      e.preventDefault();
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  return (
    <div className="wc-route" ref={root}>
      <div className="wc-header">
        <h1>{region}</h1>
        <button
          disabled={!!motion}
          onClick={() => save({ ...w, light: (w.light + 1) % lights.length })}
          aria-label={'Change light. ' + lights[w.light]}
        >
          {lights[w.light]}
        </button>
        <button onClick={() => (motion ? arrive(progress.current) : back())}>
          {motion ? 'Stop' : 'Pause'}
        </button>
      </div>
      <div className="wc-port">
        <div className="wc-panorama">
          <Boardwalk
            p={p}
            goal={goal}
            trail={trail}
            motion={motion}
            progress={progress}
            finish={arrive}
            walk={walk}
            still={still}
            wave={wave}
          />
          <div className="wc-line wc-place">
            <span>
              {place ? label(place) : 'On the street'} · {t.steps} steps
            </span>
            <b>
              {chapters[stage(t)]} · {label(goal)}
            </b>
          </div>
          <Vitals p={p} />
          <div className="wc-line wc-remote">
            <div className="wc-compass">
              {['left', 'up', 'down', 'right'].map((d, i) => (
                <button
                  key={d}
                  disabled={!!motion}
                  aria-label={'Step ' + d}
                  onClick={() => manual(d)}
                >
                  {['←', '↑', '↓', '→'][i]}
                </button>
              ))}
            </div>
            <button disabled={!!motion} onClick={signal} aria-pressed={wave}>
              {gestures[p.fit.gesture]}
              {place?.kind === 'stall' && <small>{wave ? 'Close reply' : 'Greet'}</small>}
            </button>
          </div>
        </div>
        <section className="wc-task">
          {motion ? (
            <div className="wc-detail">
              <h3>{motion.bump ? 'Turning back' : 'Walking the quay'}</h3>
              <p>
                {motion.squares.length} steps ·{' '}
                {label(stopAt(motion.squares.at(-1)) || { name: 'Street' })}
              </p>
              <button
                className="wc-main"
                data-task=""
                onClick={() => arrive(motion.squares.length)}
              >
                Arrive now
              </button>
            </div>
          ) : (
            <>
              {info && <small role="status">{info}</small>}
              {wave && place?.kind === 'stall' && (
                <div className="wc-message" aria-live="polite">
                  <b>{label(place)}</b>
                  <p>{greetings[place.id]}</p>
                  {p.origin === place.id && chapter(p) && <p>{chapter(p).reply}</p>}
                  <Friend
                    p={p}
                    id={place.id}
                    answer={(word) => save(journey(p, w, { kind: 'sign', word }))}
                  />
                </div>
              )}
              <div className="wc-detail wc-next">
                <Counter p={p} goal={goal} go={go} act={act} />
              </div>
              <div className="wc-options">
                {tabs.map((n) => (
                  <button key={n} onClick={() => turn(n)} aria-pressed={panel === n}>
                    {n}
                  </button>
                ))}
              </div>
              <div className="wc-extras">
                {panel === 'Order' ? (
                  <Cargo p={p} go={go} />
                ) : panel === 'Tools' ? (
                  <Toolkit p={p} go={go} act={act} tools={tools} />
                ) : (
                  <StreetGuide
                    p={p}
                    trail={trail}
                    go={go}
                    preferences={(prefs) => save({ ...w, ...prefs })}
                  />
                )}
              </div>
              {!still && (
                <button aria-pressed={quick} onClick={() => hurry(!quick)}>
                  {quick ? 'Instant walks on' : 'Skip walking animation'}
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default function Harbour({ p, start, back, tools, saveWork, notice }) {
  const [record, show] = useState(null);
  useEffect(() => {
    if (!record || p.work.active) return;
    function key(e) {
      if (e.code === 'Escape' && !e.repeat) back();
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [record, p.work.active, back]);
  return (
    <>
      {notice && (
        <p role="alert" className="wc-message">
          {notice}
        </p>
      )}
      {p.work.active ? (
        <Route p={p} saveWork={saveWork} complete={show} back={back} tools={tools} />
      ) : record ? (
        <Receipt record={record} work={p.work} start={start} back={back} tools={tools} />
      ) : (
        <button onClick={back}>Return to wardrobe</button>
      )}
    </>
  );
}
