import { useState } from 'react';
import { RoomImage } from '../MachineRoom.jsx';
import { routes } from '../works.js';
import { commissions } from '../commissions.js';
import { staff, jobs, sizes, leaders, outfit } from '../shifts.js';
import { neighbours } from '../../town/town.js';
import { readCharacter } from '../../character/profile.js';
import { houses } from './calls.js';
import { begin, hand, house, goal } from './journey.js';
import { constraints, law, roles, mod, passages } from './watch.js';
import { drawUnderways } from './paint.js';
import { post, release, start, support } from './register.js';
import { deck } from './floor.js';
const traits = [
  'New work on a floor plate adds 50 power.',
  'Three extra beats for the gate relay.',
  'Faster crossings on guided walks.',
  'A crest drains only 15 power.',
];
const badges = ['Restored', 'All messages', 'No spills or corrections'];
const teams = [
  'The priority bench keeps 20 power after a call.',
  'Each call supplies 18 power to the next bench.',
  'Full power at dawn. Every call guards the next two beats.',
];
export function View({ r, move, paused, trail = [], marker }) {
  const [look] = useState(() => readCharacter());
  return (
    <RoomImage
      run={{ ...r, fit: look.enabled ? look.fit : null, path: trail, marker }}
      paused={paused}
      move={move}
      draw={drawUnderways}
    />
  );
}
function Medals({ v }) {
  if (!v) return null;
  return <small>{badges.filter((_, i) => v & (1 << i)).join(' · ')}</small>;
}
export function Hands({ r }) {
  const workers = staff(r.config);
  return (
    <details className="uw-hands">
      <summary>{workers.length} local teammates · work log</summary>
      <p>
        Two members of each shift are on the gallery below. Their colleagues work the lines inside
        the wall.
      </p>
      <div className="op-shifts">
        {r.teams.map((t, i) => (
          <div className="op-blueprint" key={i}>
            <b>
              {i + 1} · {jobs[r.config.duty[i]].name} · {t.calls} calls
            </b>
            <p>{roles[r.config.duty[i]][1]}</p>
            {workers.map(
              (w, j) =>
                w.shift === i && (
                  <div key={j} className="op-line">
                    <span>
                      {neighbours[w.person].name}
                      {r.support.veterans.includes(j) ? ' · veteran' : ''}
                    </span>
                    <small>{r.labour[j]} shifts</small>
                  </div>
                )
            )}
          </div>
        ))}
      </div>
    </details>
  );
}
function progress(u) {
  return new Set(Object.keys(u.medals).map((n) => Number(n) % 10));
}
export function Lodge({ s, save, launch, turn }) {
  const u = s.underways;
  const [c, set] = useState(() => ({
    ...(u.last || s.config),
    kit: s.config.kit.filter((i) => s.owned.includes(i)),
  }));
  const r = begin(c, support(s, c)),
    p = hand(r),
    q = house(r);
  const update = (props) => set((old) => ({ ...old, ...props }));
  const known = progress(u);
  const go = () => {
    launch();
    save(start(s, c));
  };
  const matches = Object.values(u.times).filter((t) => t.config.machine === c.machine);
  const duty = c.duty;
  return (
    <>
      <div className="op-layout uw-plan">
        <section>
          <div className="op-line">
            <h3>{q.title}</h3>
            <span>{known.size} / 10 houses</span>
          </div>
          <View r={r} marker={goal(r)} />
          <div className="op-blueprint">
            <b>{p.name}</b>
            <p>{q.issue}</p>
            <small>{q.rooms.join(' · ')}</small>
            {r.support.post > 0 && <p>{q.return}</p>}
          </div>
        </section>
        <section>
          <label>
            Underways · three rooms
            <select
              value={q.id}
              onChange={(e) => update({ machine: Number(e.target.value) + law(r) * 10 })}
            >
              {houses.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.id + 1} · {h.title}
                  {known.has(h.id) ? ' · visited' : ''}
                </option>
              ))}
            </select>
          </label>
          <div className="op-pair">
            <label>
              Watch
              <select value={c.size} onChange={(e) => update({ size: +e.target.value })}>
                {sizes.map((n) => (
                  <option value={n} key={n}>
                    {n} people
                  </option>
                ))}
              </select>
            </label>
            <label>
              Lead as
              <select value={c.leader} onChange={(e) => update({ leader: +e.target.value })}>
                {leaders.map((l, i) => (
                  <option value={i} key={i}>
                    {l.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p>
            {teams[sizes.indexOf(c.size)]} {traits[c.leader]}
          </p>
          <label>
            <input
              type="checkbox"
              checked={c.calm}
              onChange={(e) => update({ calm: e.target.checked })}
            />{' '}
            Only advance on my actions
          </label>
          <small>
            {c.calm
              ? 'Unlimited turns. The tide follows you.'
              : 'A beat passes after one idle second. High tide restarts only the current room.'}
          </small>
          <button className="op-primary" onClick={go}>
            Enter the underways
          </button>
          <small>
            {routes[c.course].district} · {passages[mod(r)][0]} · {constraints[law(r)][0]}
          </small>
          <p>
            Walk onto the marked plate and use it. For help across the water, call a ready bench.
            The blue letter is a request from shore.
          </p>
          <details>
            <summary>Routes and machine orders</summary>
            <label>
              Landing
              <select value={c.course} onChange={(e) => update({ course: +e.target.value })}>
                {routes.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.id + 1} · {a.district} · {passages[a.mod][0]}
                    {u.sites[a.id] ? ' · served' : ''}
                  </option>
                ))}
              </select>
            </label>
            <p>{passages[mod(r)][1]}</p>
            <label>
              Headworks order
              <select value={c.machine} onChange={(e) => update({ machine: +e.target.value })}>
                {commissions
                  .filter((a) => a.shape === q.id)
                  .map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} · {constraints[a.rule][0]}
                      {u.medals[a.id] ? ' · done' : ''}
                    </option>
                  ))}
              </select>
            </label>
            <p>{constraints[law(r)][1]}</p>
            <Medals v={u.medals[c.machine]} />
            <label>
              Bridge survey
              <select value={c.variant} onChange={(e) => update({ variant: +e.target.value })}>
                {Array.from({ length: 8 }, (_, i) => (
                  <option value={i} key={i}>
                    Plan {i + 1}
                  </option>
                ))}
              </select>
            </label>
            <small>{deck(r).bridges.length} spare crossings in the first room</small>
          </details>
          <details>
            <summary>Staff the four benches</summary>
            <div className="op-pair">
              {duty.map((d, i) => (
                <label key={i}>
                  Bench {i + 1}
                  <select
                    value={d}
                    onChange={(e) =>
                      update({ duty: duty.map((n, j) => (j === i ? +e.target.value : n)) })
                    }
                  >
                    {jobs.map((j, k) => (
                      <option value={k} key={k}>
                        {j.name}
                      </option>
                    ))}
                  </select>
                  <small>{roles[d][1]}</small>
                </label>
              ))}
            </div>
            <p>
              {r.support.veterans.length} veterans ·{' '}
              {r.support.certificate
                ? 'Headworks has sent extra power.'
                : 'Work the same site or earn its Headworks stamp for a starting boost.'}
            </p>
            <small>
              {r.config.kit.length
                ? 'Workshop · ' + r.config.kit.map((i) => outfit[i][0]).join(' · ')
                : 'Workshop kit is optional.'}
            </small>
          </details>
        </section>
      </div>
      <details>
        <summary>
          Records · {u.total} journeys · {Object.keys(u.sites).length} landings ·{' '}
          {Object.keys(u.medals).length} orders
        </summary>
        <p>
          Earn workshop bolts and three distinctions on each order. Keep a clean watch by avoiding
          crests, wrong replies and restarts. The latest 120 course records stay here.
        </p>
        {matches.length === 0 && <p>Complete this order to set its first time.</p>}
        {matches.map(({ config, beats }, i) => (
          <div className="op-line" key={i}>
            <span>
              {routes[config.course].district} · Plan {config.variant + 1} · {config.size} people ·{' '}
              {config.calm ? 'Turns' : 'Timed'} · {beats} beats
            </span>
            <button onClick={() => update({ ...config, kit: c.kit })}>Set up again</button>
          </div>
        ))}
        <button onClick={() => turn('Workshop')}>Visit workshop · {s.bolts} bolts</button>
      </details>
      <Hands r={r} />
    </>
  );
}
export function Return({ s, save, turn }) {
  const r = s.underways.active,
    q = house(r),
    b = r.receipt;
  function depart(where, next) {
    const value = release(s);
    if (next) {
      const known = progress(s.underways);
      const ids = Array.from({ length: 10 }, (_, i) => (q.id + 1 + i) % 10);
      const id = ids.find((i) => !known.has(i)) ?? ids[0];
      value.underways.last = {
        ...r.config,
        machine: id + 10 * law(r),
        course: (r.config.course + 1) % routes.length,
      };
    }
    save(value);
    turn(where);
  }
  return (
    <>
      <div className="op-layout">
        <section>
          <View r={r} />
          <div className="op-blueprint">
            <b>{q.title}</b>
            <p>{q.ending}</p>
          </div>
        </section>
        <section>
          <h3>Three gates open · +{b.bolts} bolts</h3>
          <p>
            {b.best ? 'Best for this course · ' : ''}
            {r.beats} beats · {r.replies} messages · {r.defences} crests held
          </p>
          <Medals v={s.underways.medals[r.config.machine]} />
          {r.milestones.map((v, j) => (
            <div className="op-line" key={j}>
              <span>
                {q.rooms[j]}
                {v.aided ? ' · replied' : ''}
                {v.rescue ? ' · two ashore' : ''}
              </span>
              <small>{v.beats} beats</small>
            </div>
          ))}
          <div className="op-blueprint">
            {b.post ? (
              <>
                <b>
                  {b.post === 1
                    ? 'Extra hands for the next visit'
                    : 'An extra crossing where possible'}
                </b>
                <p>{q.return}</p>
              </>
            ) : (
              <>
                <b>What should the crew leave here?</b>
                <p>Choose a lasting change for this house. You can change it on another visit.</p>
                <button className="op-choice" onClick={() => save(post(s, 1))}>
                  Train apprentices · faster start
                </button>
                <button className="op-choice" onClick={() => save(post(s, 2))}>
                  Lay a new bridge · shorter walks
                </button>
              </>
            )}
          </div>
          <button className="op-primary" onClick={() => depart('Underways', true)}>
            Plan the next house
          </button>
          <div className="op-line">
            <button onClick={() => depart('Underways')}>Back to underways</button>
            <button onClick={() => depart('Workshop')}>Workshop</button>
          </div>
        </section>
      </div>
      <Hands r={r} />
    </>
  );
}
