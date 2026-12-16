import { useEffect, useState, useRef } from 'react';
import {
  advance,
  chart,
  cost,
  courses,
  danger,
  elements,
  engines,
  fresh,
  modes,
  names,
  passives,
  rank,
  roles,
  runners,
  scale,
  start,
  supply,
  surface,
  warning,
} from './match.js';
import { WORDS } from '../../data/opening/learning.js';
import './trials.css';
import Arena from './Arena.jsx';
import { whenOpened } from '../shell/WhenOpened.jsx';

const Lantern = whenOpened('Lantern Coast', () => import('./straits/Lantern.jsx'));

const saveKey = 'gogo-revamp:beacons-v1';
const root = import.meta.env.BASE_URL + 'assets/opening/';
const roads = ['North', 'Middle', 'South'];
const signs = ['shamal', 'maabar', 'janub'];
const inputMap = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, ArrowUp: 4, ArrowDown: 5 };
function read() {
  try {
    const s = JSON.parse(localStorage.getItem(saveKey));
    if (
      runners[s.runner] &&
      courses[s.course] &&
      engines[s.engine] &&
      s.lane >= 0 &&
      s.lane <= 2 &&
      s.results
    )
      return s;
  } catch {
    /* defaults */
  }
  return fresh();
}
function Runner({ row, side, position }) {
  return (
    <span className={'relay-person team-' + side} style={{ left: position + '%' }}>
      <span
        style={{
          backgroundImage: 'url(' + root + 'people.png)',
          backgroundPosition: (side ? '-64' : '-128') + 'px -' + row * 24 + 'px',
        }}
      />
    </span>
  );
}
function Track({ s, choose }) {
  const game = s.game;
  const c = courses[s.course];
  return (
    <div
      className="relay-map"
      style={{ backgroundImage: 'url(' + root + 'ground-eveningsquare.png)' }}
    >
      {roads.map((rd, i) => {
        const x = surface(s, i);
        return (
          <button
            key={i}
            aria-pressed={s.lane === i}
            onClick={() => choose(i)}
            disabled={game.teams[0].track[i] >= c.length || game.winner !== null || s.mode === 2}
          >
            <span className="relay-name">
              {rd} {WORDS[signs[i]] && <bdi lang="ar">{WORDS[signs[i]].ar}</bdi>} · {elements[x]} ×
              {scale(runners[s.runner].element, x)} {warning(s) && i === danger(s) ? ' · Gust' : ''}
              {i === supply(s) ? ' · Supply' : ''}
            </span>
            <span className="relay-run">
              {[0, 1].map((j) => (
                <span key={j} className={'relay-line side-' + j}>
                  <span style={{ width: (game.teams[j].track[i] / c.length) * 100 + '%' }} />
                  <Runner
                    row={j ? runners[(s.engine * 7 + 13) % 200].row : runners[s.runner].row}
                    side={j}
                    position={(game.teams[j].track[i] / c.length) * 100}
                  />
                  <strong>
                    {game.teams[j].track[i] === c.length
                      ? 'Lit'
                      : game.teams[j].track[i] + '/' + c.length}
                  </strong>
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}
function Picker({ label, options, value, set }) {
  return (
    <label>
      {label}
      <select onChange={(e) => set(Number(e.target.value))} value={value}>
        {options.map((o, i) => (
          <option value={i} key={i}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
export default function Trials({ onClose, sound, entry }) {
  const [s, set] = useState(read),
    [coast, dock] = useState(false),
    [arena, enter] = useState(() => entry === 'arena' && !s.game),
    [paused, pause] = useState(true),
    [detail, open] = useState(false),
    [failed, warn] = useState(false);
  const update = (patch) => set((old) => ({ ...old, ...patch }));
  const hero = runners[s.runner],
    c = courses[s.course],
    e = engines[s.engine],
    g = s.game;
  const running = g && g.winner === null;
  const timed = running && s.mode !== 0;
  const step = (move) => {
    sound?.shot('page');
    set((old) => advance(old, move));
  };
  const choose = (lane) => update({ lane });
  const act = useRef();
  act.current = (i) => {
    if (!running || detail || s.mode === 2 || (paused && timed)) return;
    if (i < 4) step(i);
    else
      for (let j = 1; j <= 3; j++) {
        const lane = (s.lane + j * (i === 4 ? -1 : 1) + 3) % 3;
        if (g.teams[0].track[lane] < c.length) {
          choose(lane);
          break;
        }
      }
  };
  useEffect(() => {
    try {
      localStorage.setItem(saveKey, JSON.stringify(s));
    } catch {
      warn(true);
    }
  }, [s]);
  useEffect(() => {
    if (!timed || paused || detail) return;
    const id = setTimeout(() => set((old) => advance(old)), s.mode === 2 ? 950 : 4500);
    return () => clearTimeout(id);
  }, [g, timed, paused, s.mode, detail]);
  useEffect(() => {
    if (arena || coast) return;
    function key(e) {
      if (e.code === 'Escape') {
        if (detail) open(false);
        else onClose();
        return;
      }
      if (e.code in inputMap && running && !e.repeat) {
        e.preventDefault();
        act.current(inputMap[e.code]);
      }
    }
    function blur() {
      pause(true);
    }
    window.addEventListener('keydown', key);
    window.addEventListener('blur', blur);
    let id,
      last = [];
    const gamepad = () => {
      const pad = navigator.getGamepads?.()[0];
      if (pad)
        last = [0, 1, 2, 3, 12, 13].map((button, i) => {
          const down = pad.buttons[button]?.pressed;
          if (down && !last[i]) act.current(i);
          return down;
        });
      id = requestAnimationFrame(gamepad);
    };
    if (running) gamepad();
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('blur', blur);
      cancelAnimationFrame(id);
    };
  }, [onClose, detail, running, arena, coast]);
  const begin = () => {
    set(start(s));
    pause(false);
  };
  if (coast)
    return (
      <Lantern
        leader={s.runner}
        size={s.size === 5 ? 5 : 3}
        onClose={onClose}
        back={() => dock(false)}
      />
    );
  if (arena)
    return (
      <Arena
        relay={s}
        update={update}
        onClose={onClose}
        back={() => enter(false)}
        sound={sound}
        failed={failed}
      />
    );
  return (
    <section role="dialog" aria-label="Beacon trials" className="relay">
      <div className="relay-card">
        <header>
          <b>Beacon trials</b>
          {!detail && !g && (
            <button className="ba-link" onClick={() => enter(true)}>
              {s.arena?.active ? 'Resume arena' : 'Team arena'}
            </button>
          )}
          {!detail && !g && (
            <button className="ba-link" onClick={() => dock(true)}>
              Lantern Coast
            </button>
          )}
          <button onClick={() => open(!detail)}>{detail ? 'Back' : 'Type chart'}</button>
          <button onClick={onClose}>Close</button>
        </header>
        {failed && <p role="alert">This match could not be saved.</p>}
        {detail ? (
          <>
            <p>Row against column. A larger number moves you further. These are game rules.</p>
            <div className="relay-table" tabIndex={0}>
              <table>
                <tbody>
                  {chart.map(([k, ...values]) => (
                    <tr key={k}>
                      <th>{k}</th>
                      {values.map((n, j) => (
                        <td key={j} data-value={n}>
                          {n}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <a
              download="beacon-types.csv"
              href={
                'data:text/csv;charset=utf-8,' +
                encodeURIComponent(chart.map((row) => row.join(',')).join('\n'))
              }
            >
              Download chart
            </a>
          </>
        ) : (
          <>
            <p>
              {rank(s)} · {s.wins} wins · {s.credits} tokens · {Object.keys(s.results).length}{' '}
              courses cleared
            </p>
            {!g ? (
              <>
                <div
                  className="relay-hero"
                  style={{ backgroundImage: 'url(' + root + 'ground-eveningsquare.png)' }}
                >
                  <div>
                    <Runner row={hero.row} side={0} position={0} />
                    <b>
                      {hero.name} · {roles[hero.role]} · {elements[hero.element]}
                    </b>
                    <p>{hero.story}</p>
                    {passives[hero.role]}.
                  </div>
                </div>
                <div className="relay-pick">
                  <Picker
                    label="Choose a captain"
                    options={runners.map((h) => h.name + ' · ' + roles[h.role])}
                    value={s.runner}
                    set={(runner) => update({ runner })}
                  />
                  <Picker
                    label="Route"
                    options={courses.map((c) => c.name + ' · ' + c.length + ' paces')}
                    value={s.course}
                    set={(course) => update({ course })}
                  />
                  <Picker
                    label="Opposing relay"
                    options={engines.map((e) => e.name)}
                    value={s.engine}
                    set={(engine) => update({ engine })}
                  />
                  <Picker
                    label="Format"
                    options={['3 a side', '5 a side', '10 a side', '20 a side', '40 a side']}
                    value={[3, 5, 10, 20, 40].indexOf(s.size)}
                    set={(i) => update({ size: [3, 5, 10, 20, 40][i] })}
                  />
                  <Picker
                    label="Pace"
                    options={modes}
                    value={s.mode}
                    set={(mode) => update({ mode })}
                  />
                  <label>
                    Kit
                    <select
                      value={s.boost}
                      onChange={(ev) => {
                        const boost = Number(ev.target.value);
                        update({ boost, credits: s.credits - (boost ? 3 : 0) });
                      }}
                    >
                      <option value={0}>Standard</option>
                      <option disabled={s.credits < 3} value={1}>
                        Flask · 3 tokens
                      </option>
                      <option disabled={s.credits < 3} value={2}>
                        Windproof coat · 3 tokens
                      </option>
                    </select>
                  </label>
                </div>
                <p>
                  Light two towers first. Your team runs in gold. Reach supplies to earn tokens on a
                  win. The surfaces change twice. Guard against gusts every {e.pulse} turns.
                </p>
                <p>
                  The flask adds two stamina. The coat adds two paces when guarding against a gust.
                  Keep the kit until you switch.
                </p>
                <button className="relay-primary" onClick={begin}>
                  Start relay
                </button>
              </>
            ) : (
              <>
                <p>
                  {c.name} · {hero.name} · {elements[hero.element]} · Phase {g.phase + 1}/3 · Round{' '}
                  {Math.min(g.round + 1, 18)}/18
                </p>
                <Track s={s} choose={choose} />
                <p aria-live="polite">{g.report}</p>
                {running ? (
                  <>
                    <p>
                      Stamina {g.teams[0].stamina} · Chain {g.teams[0].combo} · {roads[s.lane]} lane
                      {warning(s) ? ' · Gust on ' + roads[danger(s)] : ''}
                    </p>
                    {s.mode !== 2 && (
                      <div className="relay-moves">
                        {names.map((name, i) => (
                          <button
                            key={name}
                            disabled={cost[i] > g.teams[0].stamina || (paused && timed)}
                            onClick={() => step(i)}
                          >
                            {i + 1}. {name}
                            <small>{['Recover 1', 'Spend 3', 'Recover 3', 'Spend 4'][i]}</small>
                          </button>
                        ))}
                      </div>
                    )}
                    <p>
                      {s.mode === 2
                        ? 'Both teams move automatically.'
                        : 'Tap a lane or press up or down. Step to recover, chain surges, guard a gust or relay to move all three lanes.'}
                      {s.mode === 1 ? ' Your team covers you after 4.5 seconds.' : ''}
                    </p>
                    {timed && (
                      <button onClick={() => pause(!paused)}>{paused ? 'Resume' : 'Pause'}</button>
                    )}
                  </>
                ) : (
                  <p role="status">
                    <b>
                      {
                        [
                          'Both towers lit. You won!',
                          'The other team won.',
                          'Level at the finish.',
                        ][g.winner]
                      }
                    </b>{' '}
                    {g.round} rounds. Best here{' '}
                    {s.results[[s.course, s.engine, s.size].join('-')] ?? 'still to come'}.
                  </p>
                )}
                <button onClick={() => update({ game: null })}>
                  {running ? 'Leave match' : 'Choose next relay'}
                </button>
                {!running && <button onClick={begin}>Play again</button>}
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
