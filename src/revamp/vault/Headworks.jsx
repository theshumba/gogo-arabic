import { useState, useEffect, useMemo, useRef } from 'react';
import LastFault from './faults/LastFault.jsx';
import { adjust, byId, faults } from './faults/cabinet.js';
import { neighbours } from '../town/town.js';
import { Roster } from './MachineRoom.jsx';
import {
  ControlFloor,
  Readout,
  Instruments,
  WorksView,
  Label,
  Ticket,
  Challenge,
} from './ControlFloor.jsx';
import { staff, leaders, outfit, sizes } from './shifts.js';
import { routes, modifiers, wheels } from './works.js';
import { commissions } from './commissions.js';
import { rules, phases, leadSkills, company, shape, system, law, modifier } from './fieldRules.js';
import { dispatch, incident, districts, eventCount, villages, scales } from './events.js';
import { plans, court } from './headworks.js';
import { clerk, seal } from './inspections.js';
import { startJob, beat, inputNames } from './service.js';
import { choose, enlist, release, benefits } from './dockets.js';
import Bench, { Status } from './Bench.jsx';
import { assign, review, topicOf } from './coach.js';
import Fair, { Delivery } from './Fair.jsx';
import { stagesFor } from './fairRuns.js';
import Tournament, { Result } from './Tournament.jsx';
import { captains, runRival } from './championships.js';
import './headworks.css';

const count = (x) => Object.keys(x).length;
const labels = {
  inspect: 'Inspection',
  ticket0: 'Ticket 1',
  ticket1: 'Ticket 2',
  ticket2: 'Ticket 3',
  tap: 'Tap',
  press: 'Press',
  guard: 'Guard',
  dash: 'Dodge',
  lead: 'Role',
  relay: 'Shift priority',
  rest: 'Rest',
  hint: 'Hints',
  crew0: 'Mechanics',
  crew1: 'Carriers',
  crew2: 'Surveyors',
  crew3: 'Riggers',
  left: 'Left',
  up: 'Up',
  down: 'Down',
  right: 'Right',
};
function Instructions({ r }) {
  const m = system(r);
  return (
    <article className="op-blueprint">
      <div className="op-line">
        <b>{m.name}</b>
        <Label id={m.word} />
      </div>
      <p>{m.tip}</p>
      <p>
        Tap · {m.tap}
        <br />
        Press · {m.press}
      </p>
      <b>{rules[law(r)][0]}</b>
      <p>{rules[law(r)][1]}</p>
      <small>{wheels[shape(r)].clue} Red crosses mark the next surge.</small>
    </article>
  );
}
function Common({ c, edit }) {
  return (
    <>
      <label>
        Your role
        <select value={c.leader} onChange={(e) => edit({ leader: Number(e.target.value) })}>
          {leaders.map((row, i) => (
            <option key={i} value={i}>
              {row.name}
            </option>
          ))}
        </select>
      </label>
      <small>
        {leaders[c.leader].benefit} {leadSkills[c.leader][1]}
      </small>
      <label>
        <input
          type="checkbox"
          checked={c.calm}
          onChange={(e) => edit({ calm: e.target.checked })}
        />{' '}
        Calm turns
      </label>
      <small>
        {c.calm
          ? 'Play one action at a time. The water waits for you.'
          : 'Idle for 0.6 seconds and a beat passes. Faster surges in the last 24 beats.'}
      </small>
    </>
  );
}
function Plans({ s, begin, edit, turn, study, fault }) {
  const d = s.headworks,
    c = s.config;
  const [shapeId, filter] = useState(-1);
  const r = useMemo(() => startJob(c, benefits(d, c)), [d, c]);
  const job = commissions[c.machine];
  const list = commissions.filter((x) => shapeId === -1 || x.shape === shapeId);
  const route = routes[c.course],
    team = company[sizes.indexOf(c.size)];
  const best = d.records[c.machine + '/' + Number(c.calm)];
  return (
    <div className="op-layout">
      <section>
        <WorksView r={r} />
        <div className="op-line">
          <h3>{job.name}</h3>
          <span>
            {best
              ? 'Best · ' + best.beats + ' beats'
              : d.cases[c.machine]
                ? 'Repaired'
                : 'New assignment'}
          </span>
        </div>
        <p>{job.issue}</p>
        <Challenge c={c} done={!!d.teams[c.machine]} />
        <details>
          <summary>
            {d.stamps[c.machine] === 2
              ? 'Gold seal · +15 crew charge'
              : d.stamps[c.machine]
                ? 'Master seal · +15 crew charge'
                : 'Optional master seal'}
          </summary>
          <p>
            Ask the clerk for an inspection in phase three. Match the following word and an extra
            reading to gain 15 starting charge in future repairs on this machine. For gold, take the
            right ticket first with hints off.
          </p>
          <Label id={seal(r).word} />
          <p>Inspection · {system(r).read(seal(r).target)}</p>
        </details>
        <Instructions r={r} />
        <Status d={d} id={job.shape} />
        <button onClick={() => study(s, job.shape)}>Practise this instrument</button>
        <p>{modifiers[modifier(r)].join(' · ')}</p>
      </section>
      <section>
        <h3>Governor repairs · {count(d.cases)}/160</h3>
        <p>Walk to the gold plate, match the readings and keep the deck clear in three phases.</p>
        <label>
          Machine family
          <select
            value={shapeId}
            onChange={(e) => {
              const v = Number(e.target.value);
              filter(v);
              if (v >= 0 && job.shape !== v) edit({ machine: v });
            }}
          >
            <option value={-1}>All mechanisms</option>
            {wheels.map((_, i) => (
              <option key={i} value={i}>
                {system({ config: { machine: i } }).name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Dispatch
          <select value={c.machine} onChange={(e) => edit({ machine: Number(e.target.value) })}>
            {list.map((q) => (
              <option value={q.id} key={q.id}>
                {q.id + 1} · {q.name}
                {d.stamps[q.id] === 2
                  ? ' · gold'
                  : d.stamps[q.id]
                    ? ' · seal'
                    : d.cases[q.id]
                      ? ' · repaired'
                      : ''}
              </option>
            ))}
          </select>
        </label>
        <label>
          Water route · {count(d.sites)}/120
          <select value={c.course} onChange={(e) => edit({ course: Number(e.target.value) })}>
            {routes.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
                {d.sites[v.id] ? ' · flowing' : ''}
              </option>
            ))}
          </select>
        </label>
        <div className="op-pair">
          <label>
            First layout
            <select value={c.variant} onChange={(e) => edit({ variant: Number(e.target.value) })}>
              {plans.map((_, i) => (
                <option key={i} value={i}>
                  {plans[(i + c.course) % plans.length][0]}
                </option>
              ))}
            </select>
          </label>
          <label>
            Crew size
            <select value={c.size} onChange={(e) => edit({ size: Number(e.target.value) })}>
              {sizes.map((n) => (
                <option key={n} value={n}>
                  {n} people
                </option>
              ))}
            </select>
          </label>
        </div>
        <p>
          <b>{team[0]}</b> · {team[1]}
        </p>
        <Common c={c} edit={edit} />
        <button className="op-primary" onClick={() => begin(c)}>
          Begin repair
        </button>
        {byId[c.machine] && (
          <div className="op-line">
            <button onClick={() => fault(c.machine)}>Open last fault</button>
            <small>
              {d.faults.gold[c.machine]
                ? 'Gold repair'
                : d.faults.best[c.machine]
                  ? 'Fixed · faster recovery'
                  : d.faults.work[c.machine]?.tape
                    ? 'Resume your puzzle'
                    : 'A puzzle for one'}
            </small>
          </div>
        )}
        <div className="op-line">
          <button onClick={() => turn('Shifts')}>Assign shifts</button>
          <button onClick={() => turn('Workshop')}>Equip kit</button>
        </div>
        <small>
          {route.district} · {r.rebuilt.veterans.length} veterans ·{' '}
          {c.kit.map((i) => outfit[i][0]).join(' · ') || 'No equipment needed'}
        </small>
        {(r.rebuilt.tools > 0 || r.rebuilt.water > 0) && (
          <p>
            District support · +{r.rebuilt.tools * 15} charge · +{r.rebuilt.water} safety
          </p>
        )}
        <details>
          <summary>Order of work</summary>
          {phases.map((name, i) => (
            <p key={i}>
              {i + 1} · {name} · {plans[court(c, i).plan][0]}
            </p>
          ))}
          <Roster config={c} edit={edit} />
        </details>
      </section>
    </div>
  );
}
function Events({ s, begin, edit }) {
  const d = s.headworks,
    c = s.config;
  const [region, pick] = useState(
    Math.max(
      0,
      districts.findIndex((q) => villages(d, q.id).length < 3)
    )
  );
  const [side, set] = useState(0);
  const area = districts[region],
    served = villages(d, region),
    index = served.length;
  const config = dispatch(d, region, side, c);
  const job = incident(d, region, side);
  const preview = config && startJob(config, benefits(d, config));
  return (
    <div className="op-layout">
      <section>
        <div className="op-line">
          <h3>
            District watch · {eventCount(d)}/{districts.length}
          </h3>
          <Label id={area.word} />
        </div>
        <label>
          Choose district
          <select value={region} onChange={(e) => pick(+e.target.value)}>
            {districts.map((q) => (
              <option key={q.id} value={q.id}>
                {q.name} · {villages(d, q.id).length}/3
              </option>
            ))}
          </select>
        </label>
        {preview ? (
          <WorksView r={preview} />
        ) : (
          <WorksView
            r={{ ...startJob({ ...c, course: region * 10 + 6 }), done: 'Restored', phase: 2 }}
          />
        )}
        <p>{index === 3 ? area.ending : area.issue}</p>
        {index < 3 && (
          <p>
            Choose where to send the next crew. Three visits open the main supply. Each decision
            gives a lasting benefit on all ten routes in this district.
          </p>
        )}
        {served.map((v, i) => (
          <div className="op-line op-status" key={i}>
            <b>
              {scales[i]} people · {area.sites[v]}
            </b>
            <small>{v === 0 ? '+15 crew charge' : '+1 safety'}</small>
          </div>
        ))}
      </section>
      {job ? (
        <section>
          <h3>
            {index + 1}/3 · {job.title}
          </h3>
          <p>
            {job.size} people · {job.conditions}
          </p>
          {area.sites.map((target, i) => (
            <button key={i} className="op-choice" aria-pressed={side === i} onClick={() => set(i)}>
              {target}
              <small>{incident(d, region, i).benefit}</small>
            </button>
          ))}
          <h3>
            {job.place} · {commissions[job.machine].name}
          </h3>
          <p>{commissions[job.machine].issue}</p>
          <Instructions r={preview} />
          <Common c={c} edit={edit} />
          <button className="op-primary" onClick={() => begin(config)}>
            Send {job.size} people
          </button>
          <small>
            Your choice becomes permanent on success. Crews include you and local neighbours. You
            can leave an unfinished job without changing the district.
          </small>
        </section>
      ) : (
        <section>
          <h3>Main supply open</h3>
          <p>{area.ending}</p>
          {eventCount(d) < districts.length && (
            <button onClick={() => pick(districts.findIndex((q) => villages(d, q.id).length < 3))}>
              Next district
            </button>
          )}
        </section>
      )}
    </div>
  );
}
function Recall({ log, finish }) {
  const [index, jump] = useState(0),
    [playing, auto] = useState(false);
  const trace = useMemo(() => {
    try {
      const list = [startJob(log.config, log.rebuilt)];
      for (const symbol of log.record) {
        const previous = list.at(-1),
          next = beat(previous, inputNames[symbol]);
        if (next === previous) return [];
        list.push(next);
      }
      return list;
    } catch {
      return [];
    }
  }, [log]);
  const r = trace[index],
    end = trace.length - 1;
  const captain =
    log.rival == null
      ? null
      : captains(log.config.cupRun.id, log.config.cupRun.season)[log.rival + 1];
  useEffect(() => {
    if (!playing || index === end) return;
    const timer = setTimeout(() => jump(index + 1), 325);
    return () => clearTimeout(timer);
  }, [playing, index, end]);
  if (!r) return <button onClick={finish}>Recording unavailable · Back</button>;
  function seek(n) {
    auto(false);
    jump(n);
  }
  return (
    <div className="op-layout">
      <section>
        <WorksView r={r} paused={!playing || index === end} />
        <Instruments r={r} />
        <input
          className="hw-scrub"
          aria-label="Replay position"
          type="range"
          min={0}
          max={end}
          value={index}
          onChange={(e) => seek(+e.target.value)}
        />
        <div className="op-line">
          <button onClick={() => seek(index - 1)} disabled={!index}>
            Back a step
          </button>
          <button
            onClick={() => {
              if (index === end) {
                jump(0);
                auto(true);
              } else auto(!playing);
            }}
          >
            {index === end ? 'From start' : playing ? 'Pause replay' : 'Play replay'}
          </button>
          <button onClick={() => seek(index + 1)} disabled={index === end}>
            Next step
          </button>
        </div>
      </section>
      <section>
        <h3>{commissions[log.config.machine].name}</h3>
        <div className="op-line">
          <span>
            Step {index}/{end}
          </span>
          <b>{index ? labels[inputNames[log.record[index - 1]]] : 'Start'}</b>
        </div>
        {clerk(r) ? <Ticket r={r} /> : <Readout r={r} />}
        <p>{r.note}</p>
        {phases.slice(0, stagesFor(r.config)).map((name, i) => (
          <button
            key={name}
            className="op-choice"
            aria-pressed={r.phase === i}
            onClick={() => seek(trace.findIndex((v) => v.phase === i))}
            disabled={!trace.some((v) => v.phase === i)}
          >
            {i + 1} · {name}
          </button>
        ))}
        <p>
          {captain ? captain + ' · Local rival.' : 'Your own recording.'} Replaying never changes
          results or rewards.
        </p>
        <button onClick={finish}>{captain ? 'Back to standings' : 'Back to archive'}</button>
      </section>
    </div>
  );
}
function Archive({ s, edit, back }) {
  const d = s.headworks;
  const [index, play] = useState(null),
    [filter, show] = useState(-1);
  if (index != null) return <Recall log={d.logs[index]} finish={() => play(null)} />;
  const workers = Object.entries(d.staff).sort(([, a], [, b]) => b.work - a.work);
  const best = Object.values(d.records)
    .filter((r) => filter < 0 || r.config.size === filter)
    .sort((a, b) => a.beats - b.beats);
  return (
    <div className="op-layout">
      <section>
        <h3>
          {d.total} successful repairs · {count(d.cases)}/160 dispatches
        </h3>
        <p>
          {count(d.teams)}/160 crew badges · {count(d.stamps)}/160 master seals ·{' '}
          {Object.values(d.stamps).filter((v) => v === 2).length} gold
        </p>
        <p>The last six successful runs are available to replay on this device.</p>
        {d.logs.map((log, i) => (
          <div className="op-blueprint op-line" key={i}>
            <div>
              <b>{commissions[log.config.machine].name}</b>
              <p>
                {routes[log.config.course].district} · {log.beats} beats · {log.config.size} people
              </p>
            </div>
            <button onClick={() => play(i)}>Watch replay {i + 1}</button>
          </div>
        ))}
        <h3>Workers · {workers.length}/500 met</h3>
        <p>Every returning veteran earns a 25% boost to their charge after two successful jobs.</p>
        <div className="hw-list">
          {workers.map(([i, w]) => (
            <div className="op-line" key={i}>
              <span>
                {neighbours[i].name} · {neighbours[i].job}
                {w.visits >= 2 ? ' · Veteran' : ''}
              </span>
              <small>
                {w.visits} visits · {w.work} tasks
              </small>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h3>Personal bests</h3>
        <p>One record for each dispatch and pace. A better run replaces a slower crew’s time.</p>
        <select
          aria-label="Filter best runs"
          value={filter}
          onChange={(e) => show(+e.target.value)}
        >
          <option value={-1}>All best runs</option>
          {sizes.map((n) => (
            <option key={n} value={n}>
              {n} people
            </option>
          ))}
        </select>
        <div className="hw-list">
          {best.map(({ config: c, beats, hints }) => (
            <article key={c.machine + '/' + c.calm} className="op-blueprint">
              <b>{commissions[c.machine].name}</b>
              <p>
                {c.size} people · {c.calm ? 'Calm' : 'Live'} · {beats} beats
                {hints ? ' · Guided' : ''}
              </p>
              <button
                onClick={() => {
                  const v = { ...c };
                  v.event = null;
                  v.cupRun = null;
                  v.fair = null;
                  edit(v);
                  back();
                }}
              >
                Use this plan
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
function Finish({ s, save, begin, turn, study, fault }) {
  const r = s.headworks.active,
    c = r.config,
    award = r.receipt;
  const [log, replay] = useState(null);
  if (log) return <Recall log={log} finish={() => replay(null)} />;
  const staffList = staff(c),
    best = r.labour.indexOf(Math.max(...r.labour));
  const done = (t) => {
    save(release(s));
    turn(t);
  };
  return (
    <div className="op-layout">
      <section>
        <WorksView r={r} />
        <h3>
          {r.done} · {routes[c.course].district}
        </h3>
        <p>{r.note}</p>
        {c.cupRun && award && (
          <Result d={s.headworks} c={c} watch={(i) => replay(runRival(c, r.rebuilt, i))} />
        )}
        <p>
          {r.beats} beats · {r.parries} perfect guards · {r.spills} spills · Best chain {r.top}
        </p>
        <p>{review(r)}</p>
        <Status d={s.headworks} id={shape(r)} />
        <p>Completed phases · {r.splits.join(' + ') || 'None yet'}</p>
        <small>
          {neighbours[staffList[best].person].name} led the shift with {r.labour[best]} tasks. Your
          crew answered {r.calls} calls.
        </small>
      </section>
      <section>
        <h3>{commissions[c.machine].name}</h3>
        {award && c.fair && <Delivery c={c} />}
        {award?.short ? (
          <p>One bolt added for this visit.</p>
        ) : award ? (
          <article className="op-blueprint">
            <b>
              {award.fresh ? 'First restoration' : award.best ? 'New best' : 'Repaired again'} ·{' '}
              {award.bolts} bolts
            </b>
            {award.team && <p>Crew badge earned · Two bonus bolts included.</p>}
            {!!award.stamp && (
              <>
                <p>
                  {award.stamp === 2 ? 'Gold seal' : 'Master seal'} ·{' '}
                  {award.better
                    ? 'Two bonus bolts included. Future visits start with 15 extra crew charge.'
                    : 'Previously earned.'}
                </p>
                <Label id={seal(r).word} />
              </>
            )}
            {c.event && (
              <p>
                {districts[c.event.region].sites[c.event.side]} completed.{' '}
                {c.event.index === 2
                  ? districts[c.event.region].ending
                  : c.event.side === 0
                    ? 'Crew charge rises by 15 across this district.'
                    : 'All routes in this district gain one safety point.'}
              </p>
            )}
            {award.claimed == null ? (
              <>
                <p>Choose one extra from the workshop.</p>
                {award.goods.map((i) => (
                  <button className="op-choice" key={i} onClick={() => save(choose(s, i))}>
                    {outfit[i][0]}
                    <small>{outfit[i][1]}</small>
                  </button>
                ))}
                <button className="op-choice" onClick={() => save(choose(s, 'bolts'))}>
                  Take two extra bolts
                </button>
              </>
            ) : (
              <p>
                {award.claimed === 'bolts'
                  ? 'Two extra bolts added.'
                  : outfit[award.claimed][0] + ' added to the workshop.'}
              </p>
            )}
          </article>
        ) : (
          <>
            <button
              onClick={() => study(release(s), shape(r), topicOf(s.headworks, shape(r)).last)}
            >
              Review at the bench
            </button>
            <button className="op-primary" onClick={() => begin(c)}>
              Retry repair
            </button>
            {!c.calm && <button onClick={() => begin({ ...c, calm: true })}>Try calm turns</button>}
          </>
        )}
        <div className="op-line">
          {award && !award.short && award.claimed != null && byId[c.machine] && (
            <button className="op-primary" onClick={() => fault(c.machine)}>
              {s.headworks.faults.best[c.machine] ? 'Revisit last fault' : 'Solve the last fault'}
            </button>
          )}
          <button onClick={() => done('Headworks')}>Return to board</button>
          <button onClick={() => done('Workshop')}>Workshop</button>
        </div>
        {award && !award.short && award.claimed == null && (
          <small>Leaving the board keeps the base reward only.</small>
        )}
      </section>
    </div>
  );
}
export default function Headworks({ s, save, turn, edit, resumed, close, onStart }) {
  const r = s.headworks.active;
  const [tab, view] = useState(
    !r && s.headworks.faults.open != null
      ? 'Last fault'
      : r?.config.fair
        ? 'Fair route'
        : r?.config.cupRun
          ? 'Championships'
          : r?.config.event
            ? 'District watch'
            : 'Repairs'
  );
  const [week, setWeek] = useState(r?.config.fair?.week ?? null);
  const [id, select] = useState(r?.config.cupRun?.id ?? 0);
  const nav = useRef(null);
  useEffect(() => {
    const node = nav.current?.closest('.cis');
    if (node && tab !== 'Last fault') node.scrollTop = 0;
  }, [tab]);
  const study = (source, index, card = null) => {
    save(assign(source, index, card));
    view('Bench');
  };
  const fault = (machine) => {
    save(adjust(release(s), machine, 'visit'));
    view('Last fault');
  };
  const active = s.headworks.faults.open;
  const openTab = (k) => {
    if (k === 'Last fault')
      return fault(active ?? (byId[s.config.machine] ? s.config.machine : faults[0].id));
    const base = active == null ? s : adjust(s, active, 'close');
    if (k === 'Bench' && !base.headworks.school.bench) study(base, base.config.machine % 10);
    else {
      if (base !== s) save(base);
      view(k);
    }
  };
  const board = () => {
    const base = adjust(s, active, 'close');
    save({ ...base, config: { ...base.config, machine: active ?? s.config.machine } });
    view('Repairs');
  };
  const begin = (c) => {
    onStart();
    save(enlist(release(s), c));
  };
  if (r)
    return r.done ? (
      <Finish {...{ s, save, begin, turn, study, fault }} />
    ) : (
      <ControlFloor {...{ s, save, resumed, close }} />
    );
  return (
    <>
      <div className="op-line hw-nav" ref={nav}>
        {[
          'Repairs',
          'Last fault',
          'Bench',
          'District watch',
          'Fair route',
          'Championships',
          'Archive',
        ].map((key) => (
          <button key={key} aria-pressed={key === tab} onClick={() => openTab(key)}>
            {key}
          </button>
        ))}
      </div>
      {tab === 'Repairs' ? (
        <Plans {...{ s, begin, edit, turn, study, fault }} />
      ) : tab === 'Last fault' ? (
        <LastFault {...{ s, save, board, enter: fault }} />
      ) : tab === 'Bench' ? (
        <Bench
          {...{ s, save }}
          select={(machine) => {
            edit({ machine });
            view('Repairs');
          }}
        />
      ) : tab === 'District watch' ? (
        <Events {...{ s, begin, edit }} />
      ) : tab === 'Fair route' ? (
        <Fair {...{ s, begin, edit, week, Common, Instructions }} select={setWeek} />
      ) : tab === 'Championships' ? (
        <Tournament {...{ s, begin, edit, id, select, Common, Recall, Instructions }} />
      ) : (
        <Archive {...{ s, edit }} back={() => view('Repairs')} />
      )}
      <p>
        <small>Local crews and events · Draft dispatches · Arabic from the game’s word book.</small>
      </p>
    </>
  );
}
