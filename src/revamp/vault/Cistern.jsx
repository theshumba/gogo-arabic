import { useEffect, useState, useRef } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { CAST_URL, readLook } from '../shell/looks.js';
import { traveller } from '../character/traveller.js';
import { quiet, voiceFor, playWord, stopWord } from '../shell/sound.js';
import {
  trials,
  machines,
  enter,
  key,
  initial,
  tick,
  phase,
  warning,
  affixes,
  chambers,
} from './engine.js';
import { paint } from './draw.js';
import './vault.css';
import { useMenuPad } from './deckInput.js';
import Crew from './Crew.jsx';
import { doorFor } from './glasshouse/doors.js';
import Glasshouse from './glasshouse/Glasshouse.jsx';
import { loadOffice } from './operation.js';
const buttonMap = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowRight: 'right',
  ArrowLeft: 'left',
  KeyW: 'up',
  KeyS: 'down',
  KeyA: 'left',
  KeyD: 'right',
  KeyZ: 'tap',
  KeyX: 'press',
  KeyC: 'guard',
  Space: 'dash',
  KeyR: 'wait',
};
const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem(key));
    if (trials[s?.course] && machines[s.machine] && s.bests && (!s.run || WORDS[s.run.word]))
      return s;
  } catch {
    /* disposable */
  }
  return initial();
};
function Room({ game }) {
  const ref = useRef(null),
    [row] = useState(() => traveller(readLook().row)),
    [image] = useState(() => new Image());
  useEffect(() => {
    image.src = CAST_URL;
  }, [image]);
  useEffect(() => {
    const render = () => {
      if (ref.current) paint(ref.current, image, game, row);
    };
    image.onload = render;
    render();
    return () => {
      image.onload = null;
    };
  }, [game, row, image]);
  return (
    <div className="cis-map">
      <canvas
        width="360"
        height="246"
        ref={ref}
        aria-label="Three doors at the top. Step between the columns. Blue tiles warn of water."
      />
      {game.run.signs.map((id, i) => (
        <bdi key={id} style={{ left: ((92 + i * 88) * 100) / 360 + '%' }} lang="ar">
          {WORDS[id].ar}
        </bdi>
      ))}
    </div>
  );
}
function Cistern({ onClose, sound, entry }) {
  const [s, set] = useState(load),
    [crew, openCrew] = useState(() =>
      entry === 'crew' && !s.run
        ? true
        : (doorFor(entry) != null || s.glasshouse?.active) && (!s.run || s.run.ended)
          ? 'glass'
          : false
    ),
    [hold, pause] = useState(true),
    [help, show] = useState(false),
    [issue, flag] = useState(false);
  const input = useRef(),
    r = s.run,
    active = !crew && r && !r.ended && !hold;
  const menuRef = useRef(null);
  useMenuPad(menuRef, !crew && (!r || r.ended), onClose);
  function play(move) {
    if (!active) return;
    const next = tick(s, move);
    if (next.run.stage !== r.stage || next.run.ended) sound.shot('door-open');
    else if (next.run.flash) sound.shot(next.run.flash === 'splash' ? 'water' : 'bump');
    else if (move !== 'wait') sound.shot('step');
    if (next.run.stage !== r.stage) show(false);
    set(next);
  }
  input.current = play;
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(s));
    } catch {
      flag(true);
    }
  }, [s]);
  useEffect(() => {
    if (!active || s.calm) return;
    const id = setInterval(() => input.current('wait'), 500);
    return () => clearInterval(id);
  }, [active, s.calm]);
  useEffect(() => {
    if (crew) return;
    const blur = () => pause(true);
    function keydown(e) {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.code === 'KeyP' && !e.repeat) pause((v) => !v);
      if (buttonMap[e.code] && active && e.target.tagName !== 'SELECT') {
        e.preventDefault();
        if (!e.repeat || e.code.startsWith('Arrow')) input.current(buttonMap[e.code]);
      }
    }
    window.addEventListener('keydown', keydown);
    window.addEventListener('blur', blur);
    let last = [],
      id;
    const pad = () => {
      const controller = navigator.getGamepads?.()[0];
      if (controller)
        last = [12, 13, 14, 15, 0, 1, 2, 3].map((button, i) => {
          const down = controller.buttons[button]?.pressed;
          if (down && !last[i])
            input.current(['up', 'down', 'left', 'right', 'tap', 'press', 'guard', 'dash'][i]);
          return down;
        });
      id = requestAnimationFrame(pad);
    };
    if (active) pad();
    return () => {
      cancelAnimationFrame(id);
      stopWord();
      window.removeEventListener('keydown', keydown);
      window.removeEventListener('blur', blur);
    };
  }, [active, onClose, crew]);
  function begin() {
    set(enter(s));
    pause(false);
    show(false);
  }
  if (crew === 'glass')
    return (
      <Glasshouse
        {...{ legacy: s, onClose, sound, issue }}
        room={doorFor(entry)}
        back={() => openCrew(false)}
        save={(glasshouse, bolts) =>
          set((old) => {
            if (!bolts) return { ...old, glasshouse };
            const ops = loadOffice(old);
            return { ...old, glasshouse, ops: { ...ops, bolts: ops.bolts + bolts } };
          })
        }
      />
    );
  if (crew)
    return (
      <Crew
        openWorks={crew === 'Headworks'}
        legacy={s}
        onChange={(ops) => set((old) => ({ ...old, ops }))}
        back={() => openCrew(false)}
        onClose={onClose}
        sound={sound}
        issue={issue}
      />
    );
  const w = r && WORDS[r.word];
  const action = (move, label) => (
    <button type="button" disabled={!active} onClick={() => play(move)}>
      {label}
    </button>
  );
  const m = machines[s.machine];
  return (
    <div className="cis" ref={menuRef} role="dialog" aria-label="Cisterns">
      <div className="cis-frame">
        <header>
          <strong>Cisterns</strong>
          <span>{Object.keys(s.bests).length} cleared</span>
          {r && !r.ended && (
            <button onClick={() => pause(!hold)}>{hold ? 'Resume' : 'Pause'}</button>
          )}
          {(!r || r.ended) && (
            <>
              {!s.ops?.active &&
                !s.ops?.cup?.race &&
                !s.ops?.headworks?.active &&
                !s.ops?.underways?.active && (
                  <button onClick={() => openCrew('Headworks')}>Headworks</button>
                )}
              <button onClick={() => openCrew('glass')}>
                {s.glasshouse?.active ? 'Resume glasshouse' : 'Glasshouse'}
              </button>
              <button onClick={() => openCrew(true)}>
                {s.ops?.active ||
                s.ops?.cup?.race ||
                s.ops?.headworks?.active ||
                s.ops?.underways?.active
                  ? 'Resume crew'
                  : 'Crew operations'}
              </button>
            </>
          )}
          <button onClick={onClose}>Close</button>
        </header>
        {issue && <p>Progress cannot be stored in this browser.</p>}
        {!r ? (
          <div className="cis-layout">
            <Room game={enter(s)} />
            <div>
              <h3>The water stopped again.</h3>
              <p>
                Two sealed rooms lead to a jammed waterwheel. Read the signs, turn back the surges
                and set the wheel running.
              </p>
              <label>
                Route
                <select value={s.course} onChange={(e) => set({ ...s, course: +e.target.value })}>
                  {trials.map((t, i) => (
                    <option value={i} key={t}>
                      {t} · {affixes[i % 5]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Machine
                <select value={s.machine} onChange={(e) => set({ ...s, machine: +e.target.value })}>
                  {machines.map((v, i) => (
                    <option key={v.id} value={i}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>
              <p>
                Current {m.force} · Pattern {m.cycle} · Offset {m.shift + 1} · Pulse {m.pulse}
              </p>
              <label>
                <input
                  type="checkbox"
                  checked={s.calm}
                  onChange={(e) => set({ ...s, calm: e.target.checked })}
                />{' '}
                Only advance when I move
              </label>
              <p>
                {s.calm
                  ? 'No time limit.'
                  : 'One beat every half second, plus your actions. Each room closes after 360 beats.'}
              </p>
              <button onClick={begin}>Enter the cistern</button>
            </div>
          </div>
        ) : (
          <div className="cis-layout">
            <div>
              <p>
                {chambers[r.stage]} · {r.stage + 1} / 3 · {r.steps} beats
              </p>
              <Room game={s} />
              <p>
                Strength {r.hearts}/5 · Stamina {r.energy}/9 · Surge in {warning(s).left}
              </p>
              {r.stage === 2 && (
                <p>
                  {m.name} · Phase {phase(r) + 1} · Resistance {r.hp}/18 · Chain {r.combo}/2
                </p>
              )}
            </div>
            <div>
              {r.ended ? (
                <>
                  <h2>{r.ended}</h2>
                  <p>{r.note}</p>
                  <p>
                    Best here ·{' '}
                    {s.bests[[s.course, s.machine, Number(s.calm)].join('-')] ?? 'Still to come'}
                  </p>
                  <button onClick={begin}>Try this route again</button>
                </>
              ) : (
                <>
                  <h3>{r.unlocked ? 'Release the brake' : 'Find the sign for ' + w.en}</h3>
                  {!r.unlocked && (
                    <>
                      <button onClick={() => show(!help)}>
                        {help ? 'Hide hint' : 'Show hint'}
                      </button>
                      {voiceFor(r.word, w.ar) && !quiet() && (
                        <button onClick={() => playWord(r.word, w.ar)}>Hear it</button>
                      )}
                      {help && (
                        <p>
                          <bdi lang="ar">{w.ar}</bdi> · {w.tr}
                        </p>
                      )}
                    </>
                  )}
                  <p aria-live="polite">{r.note}</p>
                  <div className="cis-keys">
                    {action('guard', 'Guard')}
                    {action('up', 'Up')}
                    {action('dash', 'Dodge')}
                    {action('left', 'Left')}
                    {action('wait', 'Rest')}
                    {action('right', 'Right')}
                    {action('tap', 'Tap')}
                    {action('down', 'Down')}
                    {action('press', 'Press')}
                  </div>
                  <p>
                    Use arrows or WASD. Dodge with Space. Guard with C when a blue tile turns red. R
                    rests. Z taps and X presses the brake.
                  </p>
                  {r.flash && WORDS[r.flash] && <p>That sign means {WORDS[r.flash].en}.</p>}
                </>
              )}
              <button onClick={() => set({ ...s, run: null })}>
                {r.ended ? 'Choose another route' : 'Leave this run'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default Cistern;
