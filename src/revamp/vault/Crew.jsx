import Underways from './underways/Underways.jsx';
import { archive, release as releaseUnderways } from './underways/register.js';
import { houses } from './underways/calls.js';
import { useMenuPad } from './deckInput.js';
import Headworks from './Headworks.jsx';
import { readLedger, release } from './dockets.js';
import { commissions } from './commissions.js';
import { useEffect, useState, useRef } from 'react';
import MachineRoom, { Roster, RoomImage, Blueprint, Word } from './MachineRoom.jsx';
import { launch, loadOffice, equip, buy, leaderBoard, details } from './operation.js';
import { governors, modifiers, routes } from './works.js';
import { leaders, sizes, outfit } from './shifts.js';
import { ClubCup, CupRace } from './ClubCup.jsx';
import { readCup, wards } from './contests.js';
import './crew.css';

const count = (n, label) => n + ' ' + label + (n === 1 ? '' : 's');
function Briefing({ s, edit, begin }) {
  const c = s.config,
    route = routes[c.course],
    preview = launch(s).active;
  return (
    <div className="op-layout">
      <section>
        <RoomImage run={preview} />
        <div className="op-blueprint">
          <div className="op-line">
            <b>{modifiers[route.mod][0]}</b>
            <Word id="islah" />
          </div>
          <p>{modifiers[route.mod][1]}</p>
          <small>Kit · {c.kit.map((i) => outfit[i][0]).join(' · ') || 'No kit needed'}</small>
        </div>
      </section>
      <section>
        <h3>Bring water to {route.district}</h3>
        <p>
          Turn two valves, pass the signals and steady the governor. Walk to each gold marker. Guard
          before the water rises.
        </p>
        <label>
          Route · {s.stamp.length} of {routes.length} restored
          <select value={c.course} onChange={(e) => edit({ course: +e.target.value })}>
            {routes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.id + 1} · {r.name}
                {s.stamp.includes(r.id) ? ' · restored' : ''}
              </option>
            ))}
          </select>
        </label>
        <div className="op-pair">
          <label>
            Layout
            <select value={c.variant} onChange={(e) => edit({ variant: +e.target.value })}>
              {Array.from({ length: 8 }, (_, i) => (
                <option key={i} value={i}>
                  Plan {i + 1}
                </option>
              ))}
            </select>
          </label>
          <label>
            Crew
            <select value={c.size} onChange={(e) => edit({ size: +e.target.value })}>
              {sizes.map((n) => (
                <option key={n} value={n}>
                  {n} people
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Your role
          <select value={c.leader} onChange={(e) => edit({ leader: +e.target.value })}>
            {leaders.map((l, i) => (
              <option key={i} value={i}>
                {l.name}
              </option>
            ))}
          </select>
          <small>{leaders[c.leader].benefit}</small>
        </label>
        <label>
          Governor · {governors.length} machines
          <select value={c.machine} onChange={(e) => edit({ machine: +e.target.value })}>
            {governors.map((g) => (
              <option key={g.id} value={g.id}>
                {g.id + 1} · {g.name}
              </option>
            ))}
          </select>
        </label>
        <details>
          <summary>Machine notes</summary>
          <Blueprint config={c} />
        </details>
        <label>
          <input
            type="checkbox"
            checked={c.calm}
            onChange={(e) => edit({ calm: e.target.checked })}
          />{' '}
          Only advance when I move
        </label>
        <p>
          {c.calm
            ? 'Take as long as you need.'
            : 'Each action takes a beat. After 0.6 seconds of waiting a beat passes. Finish before the tide comes in.'}
        </p>
        <button className="op-primary" onClick={begin}>
          Start operation
        </button>
      </section>
    </div>
  );
}
function Workshop({ s, save }) {
  const kit = s.config.kit;
  return (
    <>
      <h3>
        {s.bolts} bolts · {kit.length}/2 equipped
      </h3>
      <p>
        Restore a cistern to earn bolts and a piece of kit. Equipping a third item replaces your
        first. You keep everything you own.
      </p>
      <div className="op-inventory">
        {outfit.map(([name, hint], i) => (
          <div key={name} className="op-blueprint">
            <b>{name}</b>
            <p>{hint}</p>
            {s.owned.includes(i) ? (
              <button
                aria-label={(kit.includes(i) ? 'Remove ' : 'Equip ') + name}
                aria-pressed={kit.includes(i)}
                onClick={() => save(equip(s, i))}
              >
                {kit.includes(i) ? 'Equipped · remove' : 'Equip'}
              </button>
            ) : (
              <button
                aria-label={'Buy ' + name}
                disabled={s.bolts < 6}
                onClick={() => save(buy(s, i))}
              >
                6 bolts
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
function Records({ s, retry }) {
  const [route, choose] = useState(s.config.course);
  const best = leaderBoard(s, route);
  return (
    <>
      <h3>
        {s.fixes} repairs · {s.stamp.length} routes restored
      </h3>
      <label>
        Personal records
        <select value={route} onChange={(e) => choose(+e.target.value)}>
          {routes.map((r) => (
            <option key={r.id} value={r.id}>
              {r.id + 1} · {r.name}
              {s.stamp.includes(r.id) ? ' · restored' : ''}
            </option>
          ))}
        </select>
      </label>
      {!best.length && <p>Complete this route to set a record.</p>}
      {best.map(({ key, beats, course, machine, variant, size, calm }) => (
        <div className="op-line op-blueprint" key={key}>
          <b>{beats} beats</b>{' '}
          <span>
            {governors[machine].name} · Plan {variant + 1} · {size} crew · {calm ? 'Calm' : 'Timed'}
          </span>
          <button onClick={() => retry({ course, machine, variant, size, calm })}>
            Plan again
          </button>
        </div>
      ))}
      <h3>Last repairs</h3>
      {s.history.map((entry, i) => (
        <div className="op-line op-status" key={i}>
          <span>
            {routes[+entry.key.split('/')[0]].name} · {entry.beats} beats
          </span>
          <small>
            {count(entry.calls, 'call')} · {count(entry.parries, 'perfect guard')} ·{' '}
            {count(entry.spills, 'spill')}
          </small>
        </div>
      ))}
    </>
  );
}
function Debrief({ s, retry, end }) {
  const r = s.active,
    c = r.config,
    b = r.bonus;
  return (
    <div className="op-layout">
      <RoomImage run={r} />
      <section>
        <h2>{r.done}</h2>
        <p>{r.prompt}</p>
        <small>{details(r)}</small>
        <p>
          {r.beats} beats · {r.perfect} chains · {count(r.parries, 'perfect guard')} ·{' '}
          {count(r.calls, 'call')} · {count(r.spills, 'spill')}
        </p>
        {b && (
          <div className="op-blueprint">
            <b>
              {b.record ? 'Personal best · ' : ''}+{b.bolts} bolts
            </b>
            <p>
              {b.fresh ? 'New kit' : 'Already owned'} · {outfit[b.id][0]}
            </p>
            <small>{outfit[b.id][1]}</small>
          </div>
        )}
        <div className="op-line">
          {b && (
            <button
              className="op-primary"
              onClick={() =>
                end('Mission', {
                  course: (c.course + 1) % routes.length,
                  machine: (c.machine + 1) % governors.length,
                })
              }
            >
              Next route
            </button>
          )}
          <button onClick={retry}>Try again</button>
          <button onClick={() => end('Workshop')}>Workshop</button>
          <button onClick={() => end('Mission')}>Return to plans</button>
        </div>
      </section>
    </div>
  );
}
export default function Crew({ legacy, onChange, back, onClose, sound, issue, openWorks }) {
  const [s, set] = useState(() => {
    const value = loadOffice(legacy);
    const ops = { ...value, cup: readCup(value.cup), headworks: readLedger(value) };
    return { ...ops, underways: archive(ops) };
  });
  const hr = s.headworks.active;
  const watch = s.underways.active;
  const [page, turn] = useState(
      watch ? 'Underways' : s.cup.race ? 'Club races' : hr || openWorks ? 'Headworks' : 'Mission'
    ),
    [resumed, resume] = useState(!!s.active || !!s.cup.race || !!hr || !!watch);
  const ref = useRef(null);
  const r = s.active;
  const race = s.cup.race;
  const outside = (!r || !!r.done) && !race && (!hr || !!hr.done) && (!watch || !!watch.done);
  useMenuPad(ref, outside, onClose);
  const screen = watch
    ? 'watch' +
      watch.phase +
      watch.done +
      watch.between +
      watch.stopped +
      watch.desk +
      !!watch.ferry
    : hr
      ? 'work' + hr.phase + hr.done
      : r
        ? 'operation' + r.done
        : race
          ? 'race' + race.done
          : page;
  useEffect(() => {
    if (!outside) return;
    function key(e) {
      if (e.code === 'Escape' && e.target.tagName !== 'SELECT') onClose();
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [outside, onClose]);
  useEffect(() => {
    ref.current.scrollTop = 0;
  }, [screen]);
  function save(next) {
    if ((!s.cup.race && next.cup.race) || watch) resume(false);
    set(next);
    onChange(next);
  }
  const edit = (delta) => save({ ...s, config: { ...s.config, ...delta } });
  function end(where, delta) {
    save({ ...s, active: null, config: { ...s.config, ...delta } });
    turn(where);
  }
  function begin() {
    resume(false);
    save(launch({ ...s, active: null }));
  }
  return (
    <div className="cis op" ref={ref} role="dialog" aria-label="Crew operations">
      <div className="cis-frame">
        <header>
          <strong>
            {watch
              ? houses[watch.config.machine % 10].title
              : hr
                ? commissions[hr.config.machine].name
                : r
                  ? routes[r.config.course].name
                  : race
                    ? wards[race.id].name
                    : 'Crew operations'}
          </strong>
          {outside && (
            <button
              onClick={() => {
                if (r) save({ ...s, active: null });
                if (hr) save(release(s));
                if (watch) save(releaseUnderways(s));
                back();
              }}
            >
              Cisterns
            </button>
          )}
          <button onClick={onClose}>{outside ? 'Close' : 'Save and close'}</button>
        </header>
        {issue && <p>Progress cannot be stored in this browser.</p>}
        {race ? (
          <CupRace office={s} save={save} close={onClose} sound={sound} resumed={resumed} />
        ) : r ? (
          r.done ? (
            <Debrief s={s} retry={begin} end={end} />
          ) : (
            <MachineRoom office={s} save={save} close={onClose} sound={sound} resumed={resumed} />
          )
        ) : (
          <>
            {!hr && !watch && (
              <nav className="op-line">
                {[
                  'Mission',
                  'Headworks',
                  'Underways',
                  'Shifts',
                  'Workshop',
                  'Records',
                  'Club races',
                ].map((tab) => (
                  <button key={tab} aria-pressed={page === tab} onClick={() => turn(tab)}>
                    {tab}
                  </button>
                ))}
              </nav>
            )}
            {page === 'Underways' && (
              <Underways {...{ s, save, turn, resumed }} launch={() => resume(false)} />
            )}
            {page === 'Headworks' && (
              <Headworks
                {...{ s, save, turn, edit, resumed }}
                close={onClose}
                onStart={() => resume(false)}
              />
            )}
            {page === 'Club races' && <ClubCup office={s} save={save} />}
            {page === 'Mission' && <Briefing s={s} edit={edit} begin={begin} />}
            {page === 'Shifts' && (
              <>
                <Roster config={s.config} edit={edit} />
                <button className="op-primary" onClick={() => turn('Mission')}>
                  Return to mission
                </button>
              </>
            )}
            {page === 'Workshop' && <Workshop s={s} save={save} />}
            {page === 'Records' && (
              <Records
                s={s}
                retry={(c) => {
                  edit(c);
                  turn('Mission');
                }}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
