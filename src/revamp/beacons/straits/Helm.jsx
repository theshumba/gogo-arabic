import { useEffect, useRef, useState, useMemo } from 'react';
import { drawCourse } from './signals.js';
import { chart, elements } from '../match.js';
import { athletes } from '../athletes.js';
import { loadArt } from '../courtArt.js';
import { Head } from '../Lineup.jsx';
import { useSettings } from '../../shell/settings.js';
import { course, cardinal, clubs, xy, cell } from './coast.js';
import { radio, answer, missions, affinity, grounds, conditions, quantity } from './briefing.js';
import { houseStyles, mechanics, duties } from './footwork.js';
import {
  roles,
  plans,
  explainSkill,
  peaceful,
  building,
  orders,
  clockModes,
  command,
  effort,
} from './contest.js';
import { awards, gestures, projects, fileResult } from './council.js';
import { trace } from './navigate.js';
import { useHelm, rates, pace } from './useHelm.js';
import { crossing } from './crossings.js';
import { tripOrder } from './transit.js';
import { letters } from './letters.js';
import { Mini } from './Charts.jsx';

function locate(n) {
  const [x, y] = xy(n);
  return 'column ' + (x + 1) + ', row ' + (y + 1);
}
function where(b, n) {
  if (b.home[0][0] === n) return 'Home';
  if (b.home[1][0] === n) return 'Blue base';
  const i = b.marks.indexOf(n);
  return i < 0 ? locate(n) : 'Post ' + (i + 1);
}
function ready(g) {
  return g.answered < 3 && g.tick >= g.answered * 12;
}
function Plot({ g, point, speed }) {
  const [art, load] = useState(null);
  const ref = useRef(null);
  const { reducedMotion } = useSettings();
  const seen = useRef(g.tick);
  const path = useMemo(() => trace(g, g.crew[g.pilot], g.target), [g]);
  useEffect(() => {
    let keep = true;
    loadArt()
      .then((a) => {
        if (keep) load(a);
      })
      .catch(() => {
        if (keep) load(false);
      });
    return () => {
      keep = false;
    };
  }, []);
  useEffect(() => {
    if (!art) return;
    const canvas = ref.current;
    const animate = !reducedMotion && g.tick !== seen.current;
    seen.current = g.tick;
    let id;
    const start = performance.now();
    function draw(now) {
      const t = animate ? Math.min(1, Math.max(0, (now - start) / Math.min(267, rates[speed]))) : 1;
      drawCourse(canvas, art, g, t, t < 1 ? Math.floor(t * 4) + 4 : 0, path);
      if (t < 1) id = requestAnimationFrame(draw);
    }
    draw(start);
    return () => cancelAnimationFrame(id);
  }, [g, art, speed, path, reducedMotion]);
  function choose(e) {
    const r = ref.current.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) * 25) / r.width),
      y = Math.floor(((e.clientY - r.top) * 15) / r.height);
    const b = course(g.district);
    // Tapping a sign rather than its foot selects the same landing.
    const n = cell(x, y),
      post = [...b.marks, b.home[0][0]].find((p) => p === n + 25);
    point(post ?? n);
  }
  return (
    <>
      <canvas
        ref={ref}
        width="400"
        height="240"
        role="img"
        className="lc-course"
        onClick={point ? choose : undefined}
        aria-label={
          'Coast course. You are at ' +
          locate(g.crew[g.pilot].pos) +
          '. Choose a post with its button below.'
        }
      />
      {art === false && (
        <p role="alert">
          The course pictures could not load. The post buttons and crew guide still work.
        </p>
      )}
    </>
  );
}
function ResultScore({ g }) {
  return (
    <div className="lc-line lc-ink">
      <b>
        {g.tick} / {g.limit} beats
      </b>
      {peaceful(g.mode) ? (
        <span>
          {g.points[0]} / 3 {building(g.mode) ? 'fitted' : 'home'}
        </span>
      ) : (
        <>
          <b className="lc-gold">Gold {g.points[0]}</b>
          <b className="lc-blue">Blue {g.points[1]}</b>
        </>
      )}
    </div>
  );
}
function Mode({ s, set, pause }) {
  return (
    <div className="lc-pair">
      <label>
        Controls
        <select
          value={s.clock}
          onChange={(e) => {
            const mode = +e.target.value;
            pause(true);
            set((old) => ({ ...old, clock: mode }));
          }}
        >
          {clockModes.map((name, i) => (
            <option key={i} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Tempo
        <select
          disabled={s.clock === 0}
          value={s.speed}
          onChange={(e) => {
            const v = +e.target.value;
            set((old) => ({ ...old, speed: v }));
          }}
        >
          {pace.map((name, i) => (
            <option key={i} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
function DirectionPad({ helm }) {
  return (
    <div className="lc-pad">
      {cardinal.map((name, i) => (
        <button
          key={name}
          aria-label={'Move ' + name}
          className={'lc-d' + i}
          onPointerDown={(e) => {
            if (!helm.live) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            helm.direct(i);
          }}
          onLostPointerCapture={() => helm.release(i)}
          onClick={(e) => {
            if (!helm.live || e.detail === 0) {
              helm.direct(i);
              helm.release(i);
            }
          }}
        >
          {['→', '↓', '←', '↑'][i]}
        </button>
      ))}
      <button className="lc-middle" onClick={helm.stay}>
        Hold
      </button>
    </div>
  );
}
export function Helm({ s, set, paused, pause, go }) {
  const g = s.active,
    b = course(g.district),
    a = g.crew[g.pilot],
    person = athletes[a.id],
    task = orders(g);
  const helm = useHelm(s, set, paused, pause, go);
  const weather = conditions(g),
    gear = grounds[b.d.region],
    after = conditions(g, weather.remaining);
  const service = crossing(g.district),
    trip = tripOrder(g, a);
  const motion = mechanics[b.d.region];
  const status = g.notice || g.events[0]?.label;
  const idle = s.clock === 0;
  return (
    <div className="lc-split lc-helm">
      <div>
        <ResultScore g={g} />
        <Plot
          g={g}
          speed={s.speed}
          point={(n) => (service.pads.includes(n) ? go('Crossing') : helm.point(n))}
        />
        <div className="lc-line lc-ink">
          <span>
            {weather.name} · {weather.direction}
          </span>
          <span>
            In {weather.remaining} · {after.name.toLowerCase()} {after.direction}
          </span>
        </div>
        <div className="lc-posts">
          {[...b.marks, b.home[0][0]].map((n, i) => (
            <button
              key={n}
              aria-pressed={g.target === n}
              disabled={helm.live && s.clock === 2}
              onClick={() => helm.point(n)}
            >
              {i === 3 ? 'Home' : 'Post ' + (i + 1)}
              <small>
                {i === 3
                  ? 'Restore'
                  : g.mode === 'relay'
                    ? ['Open', 'Gold', 'Blue'][g.claim[i] + 1] + (g.call === i ? ' ×2' : '')
                    : g.mode === 'race'
                      ? g.points[0] > i
                        ? 'Done'
                        : g.points[0] === i
                          ? 'Next'
                          : 'Later'
                      : g.claim[i] === 0
                        ? 'Done'
                        : g.mode === 'aid' && g.crew.some((q) => q.cargo === i)
                          ? 'En route'
                          : building(g.mode)
                            ? 'Build'
                            : 'Pack'}
              </small>
            </button>
          ))}
        </div>
        <div className="lc-order" aria-live="polite">
          <b>
            {trip ? trip.label : g.target === null ? task.label : 'Route to ' + where(b, g.target)}
          </b>
          <small>
            {status ||
              (idle
                ? 'Choose a post to start walking or use Guide one beat.'
                : 'Press Start to run the clock. You can pause at any time.')}
          </small>
        </div>
        <div className="lc-drive">
          <DirectionPad helm={helm} />
          <div>
            <button className="relay-primary" onClick={helm.flip}>
              {idle
                ? g.target === null
                  ? 'Guide one beat'
                  : 'Follow route'
                : helm.live
                  ? 'Pause clock'
                  : 'Start clock'}
            </button>
            <button onClick={() => go('Signal')}>
              Signal{' '}
              {ready(g) ? 'ready' : g.answered === 3 ? 'log' : 'in ' + (g.answered * 12 - g.tick)}
            </button>
          </div>
        </div>
        <button className="lc-answer" onClick={() => go('Crossing')}>
          {service.name} desk ·{' '}
          {g.trip
            ? 'Trip in progress'
            : !g.posted && g.delivered == null && !g.bracket && !g.shortcuts
              ? 'Delivery available'
              : 'Ride between violet stops'}
        </button>
        <Mode s={s} set={set} pause={pause} />
      </div>
      <div>
        <h3>
          {missions[g.mode][0]} · {b.d.name}
        </h3>
        <p>{missions[g.mode][1]}</p>
        {g.mode === 'relay' && (
          <p>
            <b>Lap {1 + (a.laps || 0)}</b> ·{' '}
            {[0, 1, 2]
              .filter((i) => !((a.lap || 0) & (1 << i)))
              .map((i) => 'Post ' + (i + 1))
              .join(' · ')}{' '}
            left
          </p>
        )}
        <div className="lc-box">
          <div className="lc-line">
            <Head id={a.id} />
            <div>
              <b>
                {person.name} · {person.title}
              </b>
              <small>
                {person.type} · {a.energy}/{person.capacity} stamina
              </small>
              <small>
                {motion[0]} {a.meter || 0}/3 · {where(b, a.pos)}
                {a.surge ? ' · Fast ' + a.surge : ''}
                {a.delay ? ' · Slowed' : ''}
                {a.shelter ? ' · Shelter ' + a.shelter : ''}
              </small>
            </div>
            {g.size > 1 && (
              <button onClick={() => helm.order('pilot', (g.pilot + 1) % g.size)}>Swap</button>
            )}
          </div>
          <div className="lc-pair">
            {person.skills.map((skill, i) => (
              <button
                key={i}
                title={explainSkill(a.id, i)}
                disabled={a.cd[i] > 0 || a.energy < skill.cost}
                onClick={() => helm.order('skill', i)}
              >
                {i + 1} · {skill.name}
                <small>
                  {a.cd[i] > 0 ? 'Rest ' + quantity(a.cd[i], 'beat') : skill.cost + ' stamina'}
                </small>
              </button>
            ))}
          </div>
          <button disabled={!!a.rig || a.energy < 2} onClick={() => helm.order('rig')}>
            {gear[4]} · {a.rig ? quantity(a.rig, 'beat') : '2 stamina'}
          </button>
          <small>{gear[5]}</small>
          <small>
            <b>{motion[0]}</b> · {motion[1]}
          </small>
        </div>
        <div className="lc-pair">
          <button onClick={() => go('Crew orders')}>Crew orders</button>
          <button onClick={() => go('Help')}>Course guide</button>
        </div>
        {g.shortcuts === 0 &&
          g.delivered == null &&
          !g.trip &&
          g.clean &&
          !g.bracket &&
          g.mode !== 'redress' && (
            <details>
              <summary>Closed lane</summary>
              <p>
                Get six fast beats. You lose the clean finish reward and owe a repair before you can
                compete again.
              </p>
              <button onClick={() => helm.order('cut')}>Use lane and owe a repair</button>
            </details>
          )}
        <button onClick={() => go('Retire')}>Leave run</button>
      </div>
    </div>
  );
}
export function Signal({ s, set, go }) {
  const g = s.active,
    task = radio(g);
  const [checked, review] = useState(null);
  const q = checked?.task ?? task;
  function pick(i) {
    review({ task, choice: i });
    set({ ...s, active: answer(g, i) });
  }
  return (
    <div className="lc-split">
      <div>
        <h3>Signal station · {g.accurate} correct</h3>
        {checked || ready(g) ? (
          <>
            <p>{q.prompt}</p>
            <div className="lc-word">
              <bdi lang="ar" dir="rtl">
                {q.text}
              </bdi>
            </div>
            {q.options.map((v, i) => (
              <button
                key={i}
                className={'lc-answer' + (checked && i === q.correct ? ' lc-signed' : '')}
                disabled={!!checked}
                onClick={() => pick(i)}
              >
                {v}
              </button>
            ))}
            {checked && <p role="status">{g.notice}</p>}
          </>
        ) : (
          <p>
            {g.answered === 3
              ? 'All three calls have been answered.'
              : 'Come back in ' +
                quantity(12 * g.answered - g.tick, 'beat') +
                ' for the next signal.'}
          </p>
        )}
        <button className="relay-primary" onClick={() => go('Route')}>
          Back to route
        </button>
      </div>
      <div>
        <h3>Read the message</h3>
        <p>
          Correct calls restore your crew’s stamina and give {g.reading ? 'four' : 'three'} fast
          beats. There is no penalty for a miss. The clock is paused.
        </p>
        {(checked || ready(g)) && (
          <>
            <p>{q.tip}</p>
            <details open={!!checked}>
              <summary>See each word</summary>
              {q.terms.map((w, i) => (
                <div className="lc-line lc-box" key={i}>
                  <bdi lang="ar" dir="rtl">
                    {w.ar}
                  </bdi>
                  <span>{w.tr}</span>
                  <strong>{w.en}</strong>
                </div>
              ))}
            </details>
          </>
        )}
      </div>
    </div>
  );
}
export function Huddle({ s, set, go }) {
  const g = s.active,
    b = course(g.district);
  const a = g.crew[g.pilot];
  return (
    <div className="lc-split">
      <div>
        <h3>Gold crew</h3>
        {g.size > 1 && (
          <label>
            Team plan
            <select
              value={g.plan}
              onChange={(e) => set({ ...s, active: { ...g, plan: +e.target.value } })}
              disabled={g.mode !== 'relay'}
            >
              {plans.map((p, i) => (
                <option value={i} key={i}>
                  {p}
                </option>
              ))}
            </select>
          </label>
        )}
        {g.mode !== 'relay' && (
          <p>
            Crew members split up to complete each delivery. Select a captain to steer them
            yourself.
          </p>
        )}
        {g.crew.slice(0, g.size).map((q, i) => (
          <button
            key={q.id}
            className="lc-line lc-member"
            aria-pressed={i === g.pilot}
            onClick={() => set({ ...s, active: { ...g, pilot: i, target: null } })}
          >
            <Head id={q.id} />
            <span>
              {athletes[q.id].name} · {q.energy} stamina<small>{orders(g, q).label}</small>
            </span>
          </button>
        ))}
        <button className="relay-primary" onClick={() => go('Route')}>
          Back to route
        </button>
        {g.mode === 'relay' && (
          <>
            <h3>Ring effort</h3>
            {b.marks.map((n, i) => {
              const x = affinity(g, a, i);
              const sum = (side) =>
                g.crew.filter((q) => q.side === side).reduce((s, q) => s + effort(g, q, i), 0);
              return (
                <p key={n}>
                  Post {i + 1} · {elements[x.type]} ×{x.multiplier}
                  <small>
                    Gold {sum(0)} · Blue {sum(1)}
                  </small>
                </p>
              );
            })}
          </>
        )}
      </div>
      <div>
        <h3>{athletes[a.id].name}</h3>
        {g.mode === 'relay' && (
          <label>
            Assignment for this captain
            <select
              value={a.duty || 0}
              onChange={(e) => set({ ...s, active: command(g, 'duty', +e.target.value) })}
            >
              {duties.map((v, i) => (
                <option key={i} value={i}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        )}
        <p>{athletes[a.id].history}</p>
        <p>{roles[athletes[a.id].role]}</p>
        {athletes[a.id].skills.map((v, i) => (
          <p key={i}>
            <b>{v.name}</b> · {explainSkill(a.id, i)}
          </p>
        ))}
        {!peaceful(g.mode) && (
          <>
            <h3>Blue crew · {clubs[g.rival][0]}</h3>
            {g.crew.slice(g.size).map((q) => (
              <p key={q.id}>
                {athletes[q.id].name} · {athletes[q.id].type} · {where(b, q.pos)}
              </p>
            ))}
          </>
        )}
        <h3>Route log</h3>
        {g.events.map((e, i) => (
          <small key={i}>
            {e.tick} · {e.label}
          </small>
        ))}
      </div>
    </div>
  );
}
export function Guide({ s, go }) {
  const g = s.active,
    b = course(g.district),
    gear = grounds[b.d.region];
  return (
    <div className="lc-split">
      <div>
        <h3>{b.d.name} · course guide</h3>
        <p>
          {missions[g.mode][1]} Each step costs a beat. Gold starts on the left, blue on the right.
          The pointer follows you.
        </p>
        <p>
          Follow the arrows on a {gear[0].toLowerCase()} for a second step. {gear[1]} slows you for
          a beat in {gear[2].toLowerCase()}. A sprint or effort skill keeps your speed up.
        </p>
        <p>
          {gear[4]} · {gear[5]}
        </p>
        <p>
          {mechanics[b.d.region][0]} · {mechanics[b.d.region][1]}
        </p>
        <p>
          {houseStyles[g.club][0]} · {houseStyles[g.club][1]}
        </p>
        {g.mode === 'relay' && (
          <p>
            Touch all three posts for nine extra points. Your last touch begins the next lap. In the
            default plan your leader runs the circuit. Assign duties at Crew orders.
          </p>
        )}
        <p>
          Tap a post or choose it below the map. In turns you take one step at a time. In live mode
          the route continues automatically until you reach it. Use Crew guide to let the captain
          steer and choose skills.
        </p>
        <p>
          Each numbered flag checks its own surface. A matching affinity helps with control. Crews
          may pass each other.
        </p>
        {g.services.map((i) => (
          <p key={i}>
            <b>{projects[i][0]}</b> · {projects[i][1]}
          </p>
        ))}
        <button className="relay-primary" onClick={() => go('Route')}>
          Back to route
        </button>
      </div>
      <div>
        <h3>Keys and controller</h3>
        <p>
          Move with arrows or WASD. Choose skills with 1 to 4. E uses route gear. Q swaps captains.
          R opens the signal desk. C opens the crossing desk. P advances a turn or pauses live play.
          G guides a single beat while stopped.
        </p>
        <p>
          Use the pad or left stick to move. The four face buttons use skills. Left shoulder swaps
          captains, right shoulder uses route gear. Start advances or pauses. Select opens the
          signal desk.
        </p>
        <p>
          On a larger map, use the buttons below the course for the same landings. Open Crew orders
          to see abilities and the rival positions.
        </p>
        <details>
          <summary>All 24 affinities</summary>
          <div className="relay-table" tabIndex={0}>
            <table>
              <tbody>
                {chart.map(([label, ...row], i) => (
                  <tr key={label}>
                    <th>{label}</th>
                    {row.map((x, j) => (
                      <td key={i + '-' + j} data-value={x}>
                        {x}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  );
}
export function Finish({ s, set, go }) {
  const g = s.active,
    b = course(g.district),
    success = g.winner === 0;
  const [gesture, note] = useState(0),
    [award, choose] = useState(0);
  const crew = peaceful(g.mode);
  return (
    <div className="lc-split">
      <div>
        <ResultScore g={g} />
        <Plot g={g} speed={s.speed} />
        <div className="lc-line">
          <Mini district={g.district} />
          <b>
            {g.retired
              ? 'Retired'
              : success
                ? crew
                  ? 'Job complete'
                  : 'Gold wins'
                : g.winner < 0
                  ? 'A draw'
                  : crew
                    ? 'Time ran out'
                    : 'Blue wins'}{' '}
            · {b.d.name}
          </b>
        </div>
        <p>
          {quantity(g.accurate, 'correct call')} · {g.shortcuts ? 'Repair due' : 'Clear lanes'}
        </p>
        {g.crew.slice(0, g.size).map((q) => (
          <small key={q.id}>
            {athletes[q.id].name} · {quantity(q.steps, 'step')} ·{' '}
            {g.mode === 'relay'
              ? quantity(q.work, 'beat') + ' in rings'
              : quantity(q.tags, g.mode === 'race' ? 'checkpoint' : 'handoff')}
          </small>
        ))}
      </div>
      <div>
        {g.delivered != null && (
          <div className="lc-box">
            <b>{letters[g.district].title}</b>
            <p>{letters[g.district].choices[g.delivered].after}</p>
          </div>
        )}
        <h3>Leave a local note</h3>
        <p>Your gesture stays in the journal. Nobody receives a message.</p>
        <label>
          Sportsmanship
          <select value={gesture} onChange={(e) => note(+e.target.value)}>
            {gestures.map((v, i) => (
              <option key={i} value={i}>
                {v}
              </option>
            ))}
          </select>
        </label>
        {success && !g.shortcuts && (
          <small>
            Clean finish · {['one favour', 'one extra XP for your leader', 'one board'][gesture]}
          </small>
        )}
        {success && g.mode === 'aid' && (
          <>
            <h3>What should the crew do next?</h3>
            {awards.map((x, i) => (
              <button
                className="lc-answer"
                aria-pressed={i === award}
                key={i}
                onClick={() => choose(i)}
              >
                {x}
                <small>
                  {
                    [
                      'A neighbour gives a spare board in return.',
                      'Enter one relay away from your routes.',
                      'No club moves here for three weeks.',
                    ][i]
                  }
                </small>
              </button>
            ))}
          </>
        )}
        <button
          className="relay-primary"
          onClick={() => {
            set(fileResult(s, gesture, award));
            go(g.bracket ? 'Cup' : 'Map');
          }}
        >
          Sign the result
        </button>
      </div>
    </div>
  );
}
