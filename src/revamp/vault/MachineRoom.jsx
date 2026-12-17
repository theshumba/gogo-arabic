import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { store } from '../../store/store.js';
import { hearOpeningWord } from '../../store/slices/openingSlice.js';
import { CAST_URL, readLook } from '../shell/looks.js';
import { traveller } from '../character/traveller.js';
import { quiet, playWord, stopWord, voiceFor } from '../shell/sound.js';
import { useSettings } from '../shell/settings.js';
import { neighbours } from '../town/town.js';
import { renderWorks } from './worksArt.js';
import {
  halls,
  governors,
  stations,
  stationAt,
  stationIndex,
  goal,
  currentRoom,
  signals,
  angleFor,
  cols,
  grid,
  rows,
  tile,
  path,
  facing,
  wheels,
  programs,
  faults,
} from './works.js';
import { act, atGoal, suggestion, surge, controls } from './operation.js';
import { jobs, staff, safeLimit, tankSize, deadline, dodgeCost, shifts } from './shifts.js';

const input = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyA: 'left',
  KeyS: 'down',
  KeyD: 'right',
  KeyZ: 'tap',
  KeyX: 'press',
  KeyR: 'rest',
  KeyC: 'guard',
  Space: 'dash',
  Digit1: 'crew0',
  Digit2: 'crew1',
  Digit3: 'crew2',
  Digit4: 'crew3',
};
export function Word({ id }) {
  const word = WORDS[id];
  const [silent, mute] = useState(false);
  useEffect(() => {
    mute(false);
    return () => stopWord();
  }, [id]);
  return (
    <span className="op-word">
      <bdi dir="rtl" lang="ar">
        {word.ar}
      </bdi>{' '}
      <span>
        {word.tr} · {word.en}
      </span>
      {!silent && !quiet() && voiceFor(id, word.ar) && (
        <button
          onClick={async () => {
            if (await playWord(id, word.ar))
              store.dispatch(hearOpeningWord({ id, at: Date.now() }));
            else mute(true);
          }}
        >
          Hear
        </button>
      )}
    </span>
  );
}
const frame = (1000 * 16) / 60;
export function RoomImage({
  run,
  move,
  paused = false,
  draw = renderWorks,
  wear = draw === renderWorks,
}) {
  const ref = useRef(null),
    current = useRef(run);
  const [row] = useState(() => (wear ? traveller(readLook().row) : readLook().row));
  const [cast] = useState(() => new Image());
  const { reducedMotion } = useSettings();
  const [loaded, ready] = useState(false);
  useEffect(() => {
    cast.onload = () => ready(true);
    cast.src = CAST_URL;
    return () => {
      cast.onload = null;
    };
  }, [cast]);
  current.current = run;
  useEffect(() => {
    if (!loaded || reducedMotion || paused) return;
    let id,
      last = -80,
      stamp = 0,
      prior = null;
    function paint(time) {
      const r = current.current;
      if (r !== prior) {
        stamp = time;
        prior = r;
      }
      const t = Math.min(1, (time - stamp) / frame);
      if (time - last >= (t < 1 ? 23 : 115)) {
        draw(ref.current, cast, r, row, Math.floor(time / 115), t);
        last = time;
      }
      id = requestAnimationFrame(paint);
    }
    id = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(id);
  }, [loaded, reducedMotion, paused, cast, row, draw]);
  useEffect(() => {
    if (loaded && (reducedMotion || paused)) draw(ref.current, cast, run, row);
  }, [loaded, reducedMotion, paused, cast, run, row, draw]);
  return (
    <canvas
      ref={ref}
      width={cols * grid}
      height={rows * grid}
      className="op-room"
      aria-label="Follow the gold marker. The route button also moves you."
      onClick={(e) => {
        if (!move || paused) return;
        const bounds = e.currentTarget.getBoundingClientRect();
        move(
          tile(
            Math.floor(((e.clientX - bounds.left) * cols) / bounds.width),
            Math.floor(((e.clientY - bounds.top) * rows) / bounds.height)
          )
        );
      }}
    />
  );
}

export function useControls(
  active,
  send,
  pause,
  close,
  padMap = [
    'tap',
    'press',
    'guard',
    'dash',
    'crew0',
    'crew1',
    'crew2',
    'crew3',
    'rest',
    'pause',
    null,
    null,
    'up',
    'down',
    'left',
    'right',
  ]
) {
  const ref = useRef();
  ref.current = { active, send, pause, close, padMap };
  useEffect(() => {
    function blur() {
      if (ref.current.active) ref.current.pause(true);
    }
    function key(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'SELECT') return;
      const { active, send, pause, close } = ref.current;
      if (e.code === 'Escape' && !e.repeat) {
        if (active) pause(true);
        else close();
        return;
      }
      if (e.code === 'KeyP' && !e.repeat) {
        pause(!active);
        return;
      }
      if (active && input[e.code]) {
        e.preventDefault();
        if (!e.repeat || e.code.startsWith('Arrow')) send(input[e.code]);
      }
    }
    window.addEventListener('keydown', key);
    window.addEventListener('blur', blur);
    let last = [],
      id;
    function check() {
      const pad = navigator.getGamepads?.()[0],
        cur = ref.current;
      if (pad)
        last = cur.padMap.map((key, i) => {
          const pressed = pad.buttons[i]?.pressed;
          if (pressed && !last[i] && key) {
            if (key === 'pause') cur.pause(!cur.active);
            else if (cur.active) cur.send(key);
          }
          return pressed;
        });
      id = requestAnimationFrame(check);
    }
    id = requestAnimationFrame(check);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('keydown', key);
      window.removeEventListener('blur', blur);
    };
  }, []);
}

export function Blueprint({ config: c }) {
  const m = governors[c.machine];
  return (
    <div className="op-blueprint">
      <b>{m.name}</b>
      <p>{wheels[m.shape].clue}</p>
      <p>
        {programs[m.pattern].name} · {programs[m.pattern].steps.map((a) => controls[a]).join(' · ')}
      </p>
      <small>{faults[m.fault].join(' · ')}</small>
    </div>
  );
}
function Gauges({ r, play, paused }) {
  return (
    <div className="op-gauges">
      {jobs.map((j, i) => (
        <button key={j.name} disabled={paused || r.jobs[i] < 100} onClick={() => play('crew' + i)}>
          <b>
            {i + 1} · {j.name}
          </b>
          <progress value={r.jobs[i]} max={100} />
          <small>
            {r.jobs[i] >= 100 ? j.signal : r.output[i] + ' tasks · ' + Math.floor(r.jobs[i]) + '%'}
          </small>
        </button>
      ))}
    </div>
  );
}
export function Roster({ config: c, edit }) {
  const crew = staff(c);
  return (
    <>
      <h3>Four shifts · {crew.length} teammates</h3>
      <p>
        Each member works on the bank beside your route. Every finished job fills a meter. Assign
        more people to charge a skill faster.
      </p>
      <div className="op-shifts">
        {shifts.map((name, i) => {
          const team = crew.filter((w) => w.shift === i);
          return (
            <div className="op-blueprint" key={name}>
              <label>
                {name} · {team.length}
                <select
                  disabled={!edit}
                  value={c.duty[i]}
                  onChange={(e) =>
                    edit({ duty: c.duty.map((n, k) => (k === i ? Number(e.target.value) : n)) })
                  }
                >
                  {jobs.map((j, k) => (
                    <option key={k} value={k}>
                      {j.name}
                    </option>
                  ))}
                </select>
              </label>
              <p>{jobs[c.duty[i]].hint}</p>
              <details>
                <summary>Meet the shift</summary>
                {team.map((w) => (
                  <div className="op-line" key={w.person}>
                    <span>{neighbours[w.person].name}</span>
                    <small>Every {w.cycle} beats</small>
                  </div>
                ))}
              </details>
            </div>
          );
        })}
      </div>
    </>
  );
}
function Instructions({ r }) {
  return (
    <>
      <p>
        Move with the arrows or WASD. Tap the map or use the route button to follow a path. You stop
        before a surge. On the last beat, guard with C for a perfect return, or dodge with Space.
      </p>
      <p>
        At each station use Z to tap and X to press. On the first floor turn the pointer, then lock
        it. The gallery and governor ask for short patterns. A full chain staggers the machine.
        Protect your chain by guarding.
      </p>
      <p>
        Rest with R to regain three stamina. The four numbered meters call in your crew. Pause with
        P.
      </p>
      <p>
        On a controller, use the direction pad to move. The bottom face button taps, right presses,
        left guards and top dodges. The four shoulder buttons call your crews. Select rests. Start
        pauses.
      </p>
      <Blueprint config={r.config} />
      <Roster config={r.config} />
    </>
  );
}
const arrows = ['↑', '→', '↓', '←'];
function Pattern({ r }) {
  if (!r.hall)
    return (
      <div className="op-pattern">
        <span>
          Target{' '}
          <b>
            {arrows[angleFor(r)]} {stations[angleFor(r)].name}
          </b>
        </span>
        <span>
          Valve{' '}
          <b>
            {arrows[r.angle]} {stations[r.angle].name}
          </b>
        </span>
      </div>
    );
  return (
    <div className="op-pattern">
      {signals(r).map((a, i) => (
        <span key={i} className={i === r.progress ? 'op-now' : i < r.progress ? 'op-past' : ''}>
          {i + 1} · {controls[a]}
        </span>
      ))}
    </div>
  );
}

export default function MachineRoom({ office, save, close, sound, resumed }) {
  const [paused, setPause] = useState(resumed);
  const [panel, show] = useState('play'),
    [auto, route] = useState(null),
    [info, say] = useState('');
  const r = office.active;
  const c = r.config,
    threat = surge(r),
    target = stationAt(r);
  const latest = useRef(null);
  const active = !paused && panel === 'play';
  const { reducedMotion } = useSettings();
  function stop(value) {
    setPause(value);
    route(null);
    if (!value) show('play');
  }
  function play(a, byPath = false) {
    if (!active) return;
    if (!byPath) route(null);
    say('');
    const next = act(office, a),
      after = next.active;
    if (next === office) return;
    if (after.hall !== r.hall || after.done) {
      route(null);
      sound?.shot('door-open');
    } else if (after.shape === 'splash') sound?.shot('water');
    else if (after.shape === 'finish' || after.shape === 'parry' || after.shape === 'call')
      sound?.shot('word-added');
    else if (after.pos !== r.pos) sound?.shot('step');
    else if (after.shape === 'bump') sound?.shot('bump');
    latest.current.run = after;
    save(next);
  }
  function move(to) {
    if (!active) return;
    if (to === r.pos) return route(null);
    if (!currentRoom(r).open.has(to)) {
      route(null);
      say('That square is blocked. Try a clear slab.');
      return;
    }
    route(to);
    say('');
  }
  latest.current = { run: r, play };
  useControls(active, play, stop, () => (panel === 'play' ? close() : show('play')));
  useEffect(() => {
    if (!active) return;
    if (auto != null) {
      if (auto === r.pos || !currentRoom(r).open.has(auto)) {
        route(null);
        return;
      }
      if (threat.remaining === 1 && !threat.blocked && !r.guard && !r.dodge) {
        route(null);
        say('Path paused before a surge. Guard now, then continue.');
        return;
      }
      const pathHere = path(currentRoom(r).open, r.pos, auto);
      if (!pathHere?.length) {
        route(null);
        return;
      }
      const id = setTimeout(
        () => latest.current.run === r && latest.current.play(facing(pathHere[0] - r.pos), true),
        reducedMotion ? 28 : frame
      );
      return () => clearTimeout(id);
    }
    if (c.calm) return;
    const id = setTimeout(() => latest.current.run === r && latest.current.play('rest'), 600);
    return () => clearTimeout(id);
  }, [r, auto, active, c.calm, threat.remaining, threat.blocked, reducedMotion]);
  function menu(key) {
    setPause(true);
    route(null);
    show(key);
  }
  if (panel !== 'play')
    return (
      <>
        <div className="op-line">
          <h3>{panel === 'help' ? 'Crew handbook' : 'Leave this operation?'}</h3>
          <button onClick={() => stop(false)}>Return to deck</button>
        </div>
        {panel === 'help' ? (
          <Instructions r={r} />
        ) : (
          <>
            <p>Leaving ends this attempt. Save and close to keep your place.</p>
            <button onClick={() => save({ ...office, active: null })}>Leave operation</button>
          </>
        )}
      </>
    );
  const control = (a, label, cost) => (
    <button
      disabled={!active || (cost && r.stamina < cost)}
      className={a === 'guard' && threat.remaining === 1 ? 'op-alert' : ''}
      onClick={() => play(a)}
    >
      {label}
      {!!cost && <small>Cost {cost}</small>}
    </button>
  );
  return (
    <>
      <div className="op-line op-vitals">
        <h3>
          {halls[r.hall][0]} · {r.hall + 1}/3
        </h3>
        <span>
          Safety {r.safety}/{safeLimit(r)} · Stamina {r.stamina}/{tankSize(r)}
        </span>
        <span>
          {c.calm ? r.beats + (r.beats === 1 ? ' beat' : ' beats') : deadline(r) - r.turn + ' left'}
        </span>
        <button onClick={() => stop(active)}>{paused ? 'Resume' : 'Pause'}</button>
      </div>
      <div className="op-layout">
        <section>
          <RoomImage run={r} paused={paused} move={move} />
          <div
            className={
              'op-line op-status' +
              (threat.remaining === 1 && !threat.blocked ? ' op-imminent' : '')
            }
          >
            <span>
              {r.suppress
                ? 'Surges held · ' + r.suppress
                : r.stun
                  ? 'Stagger · ' + r.stun
                  : 'Surge in ' + threat.remaining}
            </span>
            <b>
              {r.guard
                ? 'Guard · ' + r.guard
                : r.dodge
                  ? 'Dodge'
                  : threat.threat && threat.show && !threat.blocked
                    ? 'Move or guard'
                    : 'Chain · ' + r.chain}
            </b>
            <span>
              {r.hall === 2 ? 'Phase ' : 'Station '}
              {r.step + 1}/{r.hall === 2 ? 3 : 2}
            </span>
          </div>
          <Gauges r={r} play={play} paused={paused} />
        </section>
        <section>
          <h3>{r.hall === 2 ? governors[c.machine].name : target.name + ' station'}</h3>
          <Word id={target.word} />
          <p>{paused ? 'Paused. Resume when ready.' : suggestion(r, threat)}</p>
          <Pattern r={r} />
          {!atGoal(r) ? (
            <button
              className="op-primary"
              disabled={paused}
              onClick={() => (auto != null ? route(null) : move(goal(r)))}
            >
              {auto != null ? 'Stop walking' : 'Go to ' + target.name.toLowerCase()}
            </button>
          ) : (
            <small>Station reached · {stationIndex(r) + 1} of four compass points</small>
          )}
          <p className="op-report" role="status">
            {info || r.prompt}
          </p>
          <div className="cis-keys">
            {control('guard', 'Guard', 1)}
            {control('up', 'Up')}
            {control('dash', 'Dodge', dodgeCost(r))}
            {control('left', 'Left')}
            {control('rest', 'Rest')}
            {control('right', 'Right')}
            {control('tap', 'Tap', r.hall ? 1 : 0)}
            {control('down', 'Down')}
            {control('press', 'Press', r.hall ? 2 : 0)}
          </div>
          <small>
            Arrows move · Z tap · X press · C guard · Space dodge · R rest · 1 to 4 call help
          </small>
          <div className="op-line">
            <button onClick={() => menu('help')}>Handbook</button>
            <button onClick={() => menu('leave')}>Leave deck</button>
          </div>
        </section>
      </div>
    </>
  );
}
