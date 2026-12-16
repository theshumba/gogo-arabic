import { useState, useRef, useEffect, useMemo } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { readCharacter } from '../character/profile.js';
import { useSettings } from '../shell/settings.js';
import { neighbours } from '../town/town.js';
import { useDeckInput, menuAction } from './deckInput.js';
import { seal, clerk } from './inspections.js';
import { RoomImage } from './MachineRoom.jsx';
import { commissions } from './commissions.js';
import { preview, explain } from './coach.js';
import { stagesFor } from './fairRuns.js';
import { underway, preferred, assist, drills } from './teamwork.js';
import { jobs, staff, leaders, tankSize, dodgeCost } from './shifts.js';
import { wheels, modifiers, facing } from './works.js';
import { court, approach, plans } from './headworks.js';
import { drawHeadworks } from './headArt.js';
import {
  rules,
  system,
  limit,
  phases,
  leadSkills,
  shape,
  location,
  law,
  wave,
  dueGuard,
  physical,
  here,
  locked,
  timedLimit,
  guidance,
  solution,
  cost,
  modifier,
} from './fieldRules.js';
import { blocked } from './service.js';
import { order, release } from './dockets.js';

export const sentence = (id) => WORDS[id].tr + ' · ' + WORDS[id].en;
export function Label({ id }) {
  return (
    <span className="op-word">
      <bdi dir="rtl" lang="ar">
        {WORDS[id].ar}
      </bdi>
      <span>{sentence(id)}</span>
    </span>
  );
}
export function WorksView({ r, paused, move, auto }) {
  const [outfit] = useState(() => readCharacter());
  const model = useMemo(() => {
    const target = location(r);
    return {
      ...r,
      fit: outfit.enabled ? outfit.fit : null,
      warning: wave(r),
      mark: r.done ? null : target.pos,
      optional: r.done ? null : target.other?.pos,
      path: auto == null ? [] : approach(r.config, r.phase, r.pos, auto),
    };
  }, [r, auto, outfit]);
  return <RoomImage run={model} paused={paused} move={move} draw={drawHeadworks} />;
}
export function Compare({ r }) {
  return (
    <div className="op-pair hw-predictions">
      {['tap', 'press'].map((a) => {
        const p = preview(r, a);
        return (
          <div key={a} className="op-blueprint">
            <b>
              {a === 'tap' ? 'Tap' : 'Press'} · {p.move}
            </b>
            <p>{p.value}</p>
            <small>
              {!p.changed ? 'Same setting' : p.finish ? 'Target reading' : 'Next setting'}
            </small>
          </div>
        );
      })}
    </div>
  );
}
export function Readout({ r }) {
  const meter = system(r);
  return (
    <div className="hw-readout">
      <span>Now</span>
      <b>{meter.read(r.dial)}</b>
      <span>{r.monitor === 'sample' ? 'Inspect' : 'Target'}</span>
      <b>{meter.read(r.target)}</b>
      {r.monitor === 'sample' && (
        <>
          <span>Then</span>
          <b>{meter.read(r.final)}</b>
        </>
      )}
    </div>
  );
}
function CurrentRule({ r }) {
  const rule = law(r);
  if (r.freeMoves) return 'Bench service · ' + r.freeMoves + ' free moves, brake included.';
  if (rule === 1) return r.parts ? 'Carrying a seal. Walk or take the lift.' : 'Seal needed.';
  if (rule === 2) return 'Heat · ' + r.heat + (r.heat >= 3 ? ' · Rest now' : ' / 3');
  if (rule === 3 || rule === 13) return r.braked ? 'Brake held' : 'Guard to hold the brake';
  if (rule === 4) return 'Gold · ' + location(r).handle + ' · Blue · ' + location(r).other.handle;
  if (rule === 5) return 'Press costs four stamina. Tap restores one.';
  if (rule === 6) return r.shifted ? 'Key settled' : 'First surge can shift the key.';
  if (rule === 7) return 'Parts left · ' + r.parts;
  if (rule === 8) return r.loose ? 'Guard or step before resting.' : 'Last reading secure';
  if (rule === 9) return r.echo ? 'Return wave now' : 'Expect two waves';
  if (rule === 10) return r.lit ? 'Lantern lit' : 'Optional · Tap the blue plate for light.';
  if (rule === 11) return r.links % 2 ? 'Handles reversed' : 'Handles in order';
  if (rule === 12)
    return r.parts === 3 ? 'Permits collected' : 'Permits · ' + Number(!!r.parts) + '/2';
  if (rule === 14)
    return solution(r).length ? 'Guard once the dials match.' : 'Guard on this plate now.';
  if (rule === 15)
    return r.links % 2
      ? 'Carriage moves after one more input.'
      : 'Carriage moves after two inputs.';
  return 'Each third clean adjustment stalls the machine.';
}
function warningText(danger, r) {
  if (r.suppress) return 'Waves held · ' + r.suppress;
  if (r.stun) return 'Stagger · ' + r.stun;
  if (danger.echo) return 'Return wave now';
  return (danger.crisis ? 'High tide · ' : 'Surge in ') + danger.remaining;
}
export function Instruments({ r }) {
  const danger = wave(r),
    atRisk = danger.show && danger.cells.has(r.pos);
  return (
    <div className={'op-line op-status' + (dueGuard(r, danger) ? ' op-imminent' : '')}>
      <b>{warningText(danger, r)}</b>
      <span>
        {r.guard
          ? 'Guard · ' + r.guard
          : r.dodge
            ? 'Dodging'
            : atRisk && !danger.blocked
              ? 'Move or guard'
              : 'Chain · ' + r.chain}
      </span>
      <span>
        {r.config.calm ? r.beats + ' beats' : Math.max(0, timedLimit(r) - r.turn) + ' left'}
      </span>
    </div>
  );
}
function CrewHands({ r }) {
  const crew = staff(r.config);
  return (
    <>
      <h3>Shift report</h3>
      <p>
        Two successful repairs with a worker make them a veteran. Their contributions then charge
        their team 25% faster.
      </p>
      <div className="op-shifts">
        {r.config.duty.map((job, i) => (
          <div key={i} className="op-blueprint">
            <b>
              Shift {i + 1} · {jobs[job].name}
            </b>
            {crew.map((member, j) =>
              member.shift === i ? (
                <div className="op-line" key={j}>
                  <span>
                    {neighbours[member.person].name}
                    {r.rebuilt.veterans?.includes(j) ? ' · Veteran' : ''}
                  </span>
                  <small>{r.labour[j]} tasks</small>
                </div>
              ) : null
            )}
          </div>
        ))}
      </div>
    </>
  );
}
export function Handbook({ r }) {
  const m = system(r);
  return (
    <div className="hw-help">
      <h3>{m.name}</h3>
      <Label id={m.word} />
      <p>{m.tip}</p>
      <p>{rules[law(r)].join(' · ')}</p>
      <p>
        {wheels[shape(r)].clue} Red crosses show where the water will rise. A perfect guard on a
        flooded tile restores three stamina and stalls the machine.
      </p>
      <p>{modifiers[modifier(r)].join(' · ')}</p>
      <p>
        Tap the map or use the arrows to walk. The outer plates sit on the walk. The inner plates
        sit on the deck beside the governor. Take the bridge to the gold marker. Use the blue plate
        for an alternative where available.
      </p>
      <p>
        Match the target by changing the panel. Try different routes. Three moves closer to the
        target in a row stall the wheel. The next phase changes the bridges and resets your stamina.
      </p>
      <p>
        {r.config.calm
          ? 'Only your actions advance the water.'
          : 'After 0.6 seconds without a move, one rest beat passes. The last 24 beats bring faster, wider surges. The clock stops between phases and in this book.'}
      </p>
      <h3>
        {leaders[r.config.leader].name} · {leadSkills[r.config.leader][0]}
      </h3>
      <p>{leadSkills[r.config.leader][1]}</p>
      <p>
        Give one shift priority to double its output. The others work at three quarters. Cycle again
        after shift four to restore normal pace.
      </p>
      <div className="op-shifts">
        {jobs.map((job, i) => (
          <div className="op-blueprint" key={i}>
            <b>{job.name}</b>
            <Label id={job.word} />
            <p>{job.hint}</p>
          </div>
        ))}
      </div>
      <h3>Joint calls</h3>
      <p>
        Call two different trades no more than four beats apart. Either can go first. You can make
        one joint call in each phase. Unstaffed trades need an initial charge from kit or a crew of
        forty.
      </p>
      {drills.map((d) => (
        <p key={d.id}>
          <b>
            {d.name} · {d.signal}
          </b>
          <br />
          {d.effect}
        </p>
      ))}
      <h3>Master seals</h3>
      <p>
        At the start of phase three, request an inspection before collecting parts or adjusting the
        controls. This adds 65 beats on a live run. Follow the gold marker to the clerk, Tap, then
        match the Arabic word. Take as long as you like to read. Match the inspection reading and
        then the final target. Earn a seal and start future visits to this machine with 15 more
        charge per trade.
      </p>
      <p>
        For a gold seal, use no hints and choose the correct ticket on your first try. The first
        seal and any upgrade earn two extra bolts each.
      </p>
      <h3>Controls</h3>
      <p>
        Arrows or WASD move. E walks to gold, V walks to blue. Repeat to stop. Z taps, X presses, C
        guards. Space dodges in the direction you face. R rests. Use 1 to 4 for shift calls, F for
        your role, Q for priority, H for hints, I for an inspection, K to compare handles and P to
        pause. Choose a ticket with 1, 2 or 3.
      </p>
      <p>
        Controller · Left stick or D-pad to move. Away from a panel, the bottom button walks to
        gold. Use the right button to reach blue. At a panel the bottom button taps, right presses,
        left guards, top dodges. Shoulders and triggers call shifts. Click the left stick for your
        role and the right stick to change priority. Select rests. Start pauses. In menus, move up
        or down, change values with left or right and use the bottom button to choose. Pause to
        select an inspection.
      </p>
      <CrewHands r={r} />
    </div>
  );
}
export function Challenge({ c, done }) {
  const d = preferred(c);
  return (
    <details>
      <summary>{done ? 'Crew badge earned' : 'Crew badge · ' + d.name}</summary>
      <p>
        {d.signal} · Call one, then the other within four beats in the same phase. Make this your
        first pair that phase. Earn two extra bolts the first time you complete this repair with the
        joint call.
      </p>
      <p>
        {d.name} · {d.effect}
      </p>
    </details>
  );
}
function Pairing({ r }) {
  const d = preferred(r.config);
  if (r.paired)
    return (
      <small role="status">
        {drills[r.teamwork.at(-1)].name} · Next joint call in a new phase.
      </small>
    );
  if (underway(r))
    return (
      <small role="status">
        {jobs[r.partner].name} ready · Another trade within {4 + r.partnerTurn - r.turn} beats for a
        joint call.
      </small>
    );
  return (
    <small>
      Joint call · {d.signal} within four beats{r.teamwork.includes(d.id) ? ' · Done' : ''}
    </small>
  );
}
export function Ticket({ r, choose }) {
  const card = seal(r);
  return (
    <article className="op-blueprint hw-ticket">
      <h3>Inspection desk</h3>
      <p>
        Find the ticket for <b>{WORDS[card.word].en}</b>. The water will wait.
      </p>
      {card.answers.map((id, i) => {
        const closed = !!(r.tried & (1 << i));
        return (
          <button
            key={id}
            disabled={closed || !choose}
            className="op-choice"
            onClick={() => choose('ticket' + i)}
          >
            {i + 1} ·{' '}
            <bdi dir="rtl" lang="ar">
              {WORDS[id].ar}
            </bdi>
            {(closed || !!r.hints) && <small>{sentence(id)}</small>}
          </button>
        );
      })}
    </article>
  );
}
export function ControlFloor({ s, save, close, resumed }) {
  const r = s.headworks.active,
    c = r.config;
  const [panel, set] = useState(resumed ? 'pause' : 'play'),
    [auto, route] = useState(null),
    [msg, say] = useState('');
  const { reducedMotion } = useSettings();
  const ref = useRef(null),
    section = useRef(null);
  useEffect(() => {
    const node = section.current?.closest('.cis');
    if (node) node.scrollTop = 0;
  }, [panel]);
  const danger = wave(r),
    job = location(r),
    spot = here(r),
    machine = system(r),
    plan = court(c, r.phase);
  const next = guidance(r),
    reading = clerk(r),
    active = panel === 'play';
  const recommend = r.hints || dueGuard(r, danger) ? next.action : null;
  function menu(k) {
    route(null);
    set(k);
    say('');
  }
  function pause(p) {
    menu(p ? 'pause' : 'play');
  }
  function send(a, walking = false) {
    if (!active || ref.current.current !== r) return;
    if (!walking) route(null);
    const error = blocked(r, a);
    if (error) {
      say(error);
      return;
    }
    const after = order(s, a);
    if (after === s) return;
    say('');
    const latest = after.headworks.active;
    ref.current.current = latest;
    if (latest.phase !== r.phase && !c.calm) menu('between');
    else if (latest.pos === auto || latest.done || latest.phase !== r.phase) route(null);
    save(after);
  }
  function move(to) {
    if (!active || reading) return;
    say('');
    if (!plan.open.has(to)) {
      route(null);
      say('That square is closed. Tap a path or a marked plate.');
      return;
    }
    route(to === r.pos ? null : to);
  }
  ref.current = { send, current: r };
  useDeckInput((a, controller) => {
    if (a === 'blur') {
      if (active) pause(true);
      return;
    }
    if (a === 'pause') {
      pause(active);
      return;
    }
    if (a === 'compare') {
      menu(panel === 'compare' ? 'play' : 'compare');
      return;
    }
    if (a === 'escape') {
      if (panel === 'pause') close();
      else menu('pause');
      return;
    }
    if (!active) {
      if (!controller) return false;
      if (a === 'secondary') menu('play');
      else menuAction(section.current, a);
      return;
    }
    if (reading) {
      if (controller) menuAction(section.current?.querySelector('.hw-reading'), a);
      else if (/^crew[012]$/.test(a)) send('ticket' + a.at(-1));
      else if (a === 'hint') send(a);
      return;
    }
    if (a === 'primary') a = spot ? 'tap' : 'travel';
    if (a === 'secondary') a = spot && !spot.task && spot.handle !== 'tap' ? 'press' : 'alternate';
    if (a === 'travel' || a === 'alternate') {
      const target = a === 'travel' ? job : job.other;
      if (target) move(auto === target.pos ? r.pos : target.pos);
      else say('There is only one plate to visit.');
      return;
    }
    send(a);
  });
  useEffect(() => {
    if (!active || reading) return;
    if (auto != null) {
      const path = approach(c, r.phase, r.pos, auto);
      if (!path?.length) {
        route(null);
        return;
      }
      if (dueGuard(r)) {
        route(null);
        say('Walk paused. Guard, then continue.');
        return;
      }
      const id = setTimeout(
        () => ref.current.current === r && ref.current.send(facing(path[0] - r.pos), true),
        reducedMotion ? 36 : (1000 * 16) / 60
      );
      return () => clearTimeout(id);
    }
    if (c.calm) return;
    const id = setTimeout(() => ref.current.current === r && ref.current.send('rest'), 600);
    return () => clearTimeout(id);
  }, [c, r, auto, active, reducedMotion, reading]);
  if (panel === 'book' || panel === 'leave' || panel === 'compare')
    return (
      <section ref={section}>
        <div className="op-line">
          <h3>
            {panel === 'book'
              ? 'Crew handbook'
              : panel === 'compare'
                ? 'Compare handles'
                : 'Leave this job?'}
          </h3>
          <button onClick={() => menu('play')}>Return to deck</button>
        </div>
        {panel === 'book' ? (
          <Handbook r={r} />
        ) : panel === 'compare' ? (
          <>
            <Readout r={r} />
            <Compare r={r} />
            <p>{machine.tip}</p>
            <p>{rules[law(r)][1]}</p>
            <p>
              These are the next instrument readings. Plate errands and collecting a ticket leave
              the instrument unchanged.
            </p>
            {r.hints ? (
              <p>{explain(r)}</p>
            ) : (
              <button onClick={() => save(order(s, 'hint'))}>Explain the next move</button>
            )}
          </>
        ) : (
          <>
            <p>Leaving ends this attempt. Save and close to keep your exact position.</p>
            <button onClick={() => save(release(s))}>Leave job</button>
          </>
        )}
      </section>
    );
  const action = (a, label, tip, off = false) => (
    <button
      key={a}
      onClick={() => send(a)}
      disabled={!active || reading || off}
      aria-label={label}
      className={recommend === a ? 'hw-suggest' : ''}
    >
      {label}
      {tip && <small>{tip}</small>}
    </button>
  );
  function panelButton(a) {
    const value = spot?.task && a === 'tap' ? spot.task : machine[physical(r, a)];
    return action(a, a === 'tap' ? 'Tap' : 'Press', value, !!(active && locked(r, a)));
  }
  function walkButton(target) {
    if (!target || target.pos === r.pos) return null;
    const label = auto === target.pos ? 'Stop walk' : 'Go to ' + target.name.toLowerCase();
    return (
      <button
        className={target === job ? 'op-primary' : ''}
        disabled={!active}
        onClick={() => (auto === target.pos ? route(null) : move(target.pos))}
      >
        {label}
      </button>
    );
  }
  const urgent = dueGuard(r, danger);
  const focus = spot?.task
    ? spot.task + ' with Tap.'
    : spot?.handle
      ? 'Use the ' + spot.handle + ' handle here.'
      : spot
        ? (locked(r, 'tap') && locked(r, 'press')) || 'Match the target using Tap and Press.'
        : 'Walk to the ' + job.name.toLowerCase() + '.';
  const prompt = !active
    ? 'Paused. Resume when ready.'
    : msg || (urgent || r.hints ? next.text : focus);
  const inspect = r.phase === 2 && !blocked(r, 'inspect');
  return (
    <section className="hw-play" ref={section}>
      <div className="op-line op-vitals">
        <h3>
          {r.phase + 1}/{stagesFor(c)} · {phases[r.phase]}
        </h3>
        <span>
          Safety {r.safety}/{limit(r)} · Stamina {r.stamina}/{tankSize(r)}
        </span>
        <button onClick={() => pause(active)}>{active ? 'Pause' : 'Resume'}</button>
      </div>
      <div className="hw-layout">
        <div className="hw-view">
          <WorksView r={r} paused={!active} move={move} auto={auto} />
          <Instruments r={r} />
        </div>
        <section className="hw-right">
          <div className="op-line">
            <b>{machine.name}</b>
            <Label id={job.word} />
          </div>
          {reading ? (
            <div className="hw-reading">
              <Ticket r={r} choose={active ? send : null} />
              <p>{r.note}</p>
              {!r.hints && (
                <button onClick={() => send('hint')} disabled={!active}>
                  Show meanings
                </button>
              )}
            </div>
          ) : (
            <>
              <Readout r={r} />
              {inspect && (
                <button
                  className="op-choice hw-inspect"
                  onClick={() => {
                    menu('play');
                    save(order(s, 'inspect'));
                  }}
                >
                  Request inspection
                  <small>Match an Arabic ticket and a second reading for a master seal.</small>
                </button>
              )}
              {r.monitor === 'signed' && (
                <small>Inspection passed · Finish to claim the seal</small>
              )}
              {r.monitor === 'sample' && <Label id={seal(r).word} />}
              <div role="status" className="hw-callout">
                <b>{prompt}</b>
                <small>
                  <CurrentRule r={r} />
                </small>
              </div>
              <div className="op-line hw-walk">
                {walkButton(job)}
                {job.other && walkButton(job.other)}
              </div>
              <div className="hw-controls">
                {action('guard', 'Guard', '1 stamina', !r.stamina)}
                {action('up', 'Up')}
                {action('dash', 'Dodge', dodgeCost(r) + ' stamina', r.stamina < dodgeCost(r))}
                {action('left', 'Left')}
                {action('rest', 'Rest', '+3 stamina')}
                {action('right', 'Right')}
                {panelButton('tap')}
                {action('down', 'Down')}
                {panelButton('press')}
              </div>
              <p className="hw-feedback">{r.note}</p>
              <small>
                Tap · {cost(r, 'tap')} stamina · Press · {cost(r, 'press')} stamina
              </small>
              <p>{machine.tip}</p>
            </>
          )}
          <div className="op-line">
            {!r.hints && !reading && (
              <button
                onClick={() => {
                  if (!active) {
                    menu('play');
                    save(order(s, 'hint'));
                  } else send('hint');
                }}
              >
                Show next move
              </button>
            )}
            <button onClick={() => menu('compare')}>Compare handles</button>
            <button onClick={() => menu('book')}>Handbook</button>
            <button onClick={() => menu('leave')}>Leave deck</button>
          </div>
        </section>
        <section className="hw-crew">
          <div className="op-gauges">
            {jobs.map((v, i) => (
              <button
                key={i}
                onClick={() => send('crew' + i)}
                disabled={!active || reading || r.jobs[i] < 100}
                className={recommend === 'crew' + i ? 'hw-suggest' : ''}
              >
                {i + 1} · {v.name}
                <progress max="100" value={r.jobs[i]} />
                <small>{assist(r, i)?.name ?? v.signal}</small>
              </button>
            ))}
          </div>
          <Pairing r={r} />
          <div className="op-pair">
            {action(
              'lead',
              leadSkills[c.leader][0],
              r.cool ? 'Ready in ' + r.cool + ' beats' : leadSkills[c.leader][1],
              !!blocked(r, 'lead')
            )}
            {action(
              'relay',
              'Shift priority',
              r.focus < 0
                ? 'All equal'
                : 'Double · ' + (r.focus + 1) + ' · ' + jobs[c.duty[r.focus]].name
            )}
          </div>
          <small>
            {c.size} people · {plans[plan.plan][0]} · {commissions[c.machine].name}
          </small>
          <p className="hw-keys">
            Arrows move · E gold · V blue · Z tap · X press · C guard · R rest · Space dodge · F
            role · Q priority · K compare · H hints · P pause
          </p>
        </section>
      </div>
    </section>
  );
}
