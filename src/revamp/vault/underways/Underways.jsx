import { spanKinds } from './crossings.js';
import Ferry from './Ferry.jsx';
import { useRef, useEffect, useState } from 'react';
import { Word } from '../MachineRoom.jsx';
import { menuAction, useDeckInput } from '../deckInput.js';
import { path, facing, routes } from '../works.js';
import { message } from './calls.js';
import { signs } from './plant.js';
import { Lodge, Return, Hands, View } from './Lodge.jsx';
import { hand, goal, guide, control, house } from './journey.js';
import { issue, release } from './register.js';
import { deck } from './floor.js';
import {
  callsAtGate,
  mod,
  passages,
  limit,
  until,
  constraints,
  law,
  roles,
  trade,
  teamName,
  full,
} from './watch.js';
import './underways.css';

function Letter({ r, send }) {
  const msg = message(r);
  return (
    <section className="op-blueprint uw-letter">
      <h3>{teamName(r, r.phase)} · message from shore</h3>
      <p>Choose a reply to open a spare crossing where possible and refill every bench.</p>
      <p>
        <bdi dir="rtl" lang="ar">
          {msg.ar}
        </bdi>
      </p>
      <Word id={msg.word} />
      <details open={r.wrong || undefined}>
        <summary>Read in English</summary>
        <p>{msg.en}</p>
      </details>
      {r.wrong && <p role="status">{r.note}</p>}
      {msg.choices.map((s, i) => (
        <button key={i} className="op-choice" onClick={() => send('choice' + i)}>
          {i + 1} · {s}
        </button>
      ))}
      <button onClick={() => send('leave')}>Keep the pass and go</button>
    </section>
  );
}
function Benches({ r, send, atExit }) {
  const seq = callsAtGate(r),
    gate = atExit && r.cleared && !r.service;
  return (
    <div className="uw-bench">
      <div className="op-line">
        <b>
          {r.service
            ? 'Call for support'
            : gate
              ? 'Hold together'
              : r.cleared
                ? 'Benches · meet at the gate'
                : 'Call a bench to use its plate'}
        </b>
        <small>{r.config.size} people</small>
      </div>
      {gate && (
        <p>
          {seq.map((v, i) => (
            <span className={i === r.gate ? 'uw-now' : ''} key={i}>
              {i ? ' → ' : ''}
              {v + 1}
              {i < r.gate ? ' held' : ''}
            </span>
          ))}
          {r.window > 0 ? ' · ' + r.window + ' beats left' : ''}
        </p>
      )}
      <div className="op-gauges">
        {r.teams.map((t, i) => {
          const duty = r.config.duty[i],
            name = teamName(r, i);
          return (
            <button
              key={i}
              className={r.focus === i ? 'uw-focus' : ''}
              aria-label={'Call bench ' + (i + 1) + ' · ' + name}
              disabled={
                !full(r, i) || (r.cleared && !r.service && (!atExit || r.gate === seq.length))
              }
              onClick={() => send('crew' + i)}
            >
              <b>
                {i + 1} · {name.split(' ')[0]}
              </b>
              <small>{r.service ? trade(r, i) : gate ? 'Hold' : control(r, i)}</small>
              <progress value={t.work} max={100} />
              <small>{full(r, i) ? (r.service ? roles[duty][0] : 'Ready') : t.work + '%'}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}
function Brief({ r, side, abandon, send }) {
  const [confirm, ask] = useState(false);
  const underway = !r.stopped && !r.between;
  return (
    <section ref={side} className="op-blueprint">
      <h3>{r.stopped ? 'High water' : r.between ? 'The gate opens' : 'Watch paused'}</h3>
      <p>{underway ? 'Every move is saved here. The tide is still.' : r.note}</p>
      {r.between && (
        <p>{r.aided ? message(r).result : 'The crew take the line around the next bend.'}</p>
      )}
      {confirm ? (
        <>
          <p>
            Leave this journey? Earlier awards stay yours. This three-room job will restart from its
            first landing.
          </p>
          <button onClick={() => ask(false)}>Keep this job</button>
          <button onClick={abandon}>Leave this journey</button>
        </>
      ) : (
        <>
          <button
            className="op-primary"
            onClick={() => send(underway ? 'pause' : r.stopped ? 'retry' : 'next')}
          >
            {underway
              ? 'Resume'
              : r.stopped
                ? 'Retry this room'
                : 'Enter ' + house(r).rooms[r.phase + 1]}
          </button>
          {r.between && !r.milestones[r.phase]?.rescue && (
            <>
              <button className="op-choice" onClick={() => send('sail')}>
                Launch rescue ferry
              </button>
              <small>
                Optional · collect two stranded neighbours for two bolts and start the next room at
                full power.
              </small>
            </>
          )}
          <button onClick={() => ask(true)}>Back to planning</button>
        </>
      )}
    </section>
  );
}
function logline(r) {
  const rule = law(r);
  if (rule === 2) return 'Heat ' + r.heat + '/3';
  if (rule === 7) return 'Parts ' + r.parts + '/3';
  if ([3, 13].includes(rule)) return r.brake ? 'Brake set' : 'Brake released';
  if (rule === 4) return r.moves % 2 ? 'Bench turn' : 'Floor turn';
  if (rule === 8) return r.loose ? 'Setting loose' : 'Setting secure';
  return '';
}
function Watch({ s, save, resumed, turn }) {
  const r = s.underways.active;
  const current = useRef(s),
    side = useRef(null),
    dispatch = useRef(null);
  const [pause, setPause] = useState(resumed),
    [to, setTo] = useState(null);
  const inactive = pause || r.between || r.stopped;
  const reading = r.desk && !inactive;
  const active = !inactive && !reading;
  const m = deck(r),
    atExit = m.exit === r.pos,
    i = m.consoles.indexOf(r.pos),
    dest = goal(r),
    p = hand(r);
  const route = to == null ? [] : path(m.open, r.pos, to) || [];
  const seq = callsAtGate(r),
    onLetter = r.pos === m.desk;
  const go = guide(r);
  const mark = r.cleared ? m.exit : dest;
  const context = onLetter ? 'Read' : atExit ? 'Cross' : i >= 0 ? 'Use ' + signs[i] : 'Use';
  const help = r.cleared
    ? atExit
      ? r.gate === seq.length
        ? 'Cross to finish this room.'
        : 'Fill the marked benches and call them in order.'
      : 'Walk to the east gate.'
    : onLetter
      ? 'Read the blue slip. Time stops.'
      : i >= 0
        ? 'Use · ' + control(r, i)
        : 'Walk to a numbered plate or call a ready bench.';
  current.current = s;
  function apply(a) {
    const old = current.current;
    const next = issue(old, a);
    if (next !== old) {
      current.current = next;
      save(next);
    }
  }
  dispatch.current = apply;
  function send(a) {
    setTo(null);
    if (a === 'pause') {
      setPause((v) => !v);
      return;
    }
    if ((a === 'undo' || a === 'reset') && r.cleared) return;
    apply(a);
  }
  function move(q) {
    if (!active) return;
    if (q === r.pos) {
      send('tap');
      return;
    }
    const way = path(m.open, r.pos, q);
    if (!way?.length) return;
    setTo(q);
    apply(facing(way[0] - r.pos));
  }
  function guideWalk() {
    if (to != null) return setTo(null);
    if (r.pos !== mark) move(mark);
  }
  useEffect(() => {
    if (!active || to == null) return;
    const way = path(deck(r).open, r.pos, to);
    if (!way?.length) {
      setTo(null);
      return;
    }
    const t = setTimeout(
      () => dispatch.current(facing(way[0] - r.pos)),
      r.config.leader === 2 ? 185 : 266
    );
    return () => clearTimeout(t);
  }, [active, to, r]);
  useEffect(() => {
    if (!active || r.config.calm) return;
    const t = setTimeout(() => dispatch.current('tick'), 1000);
    return () => clearTimeout(t);
  }, [active, r]);
  useDeckInput((a, pad) => {
    if (a === 'blur') {
      setTo(null);
      if (active) setPause(true);
      return;
    }
    if (reading && a === 'escape') return send('leave');
    if (a === 'pause' || a === 'escape') {
      if (!r.stopped && !r.between) send('pause');
      return;
    }
    if (inactive || reading) {
      if (reading && /^crew[012]$/.test(a)) {
        send('choice' + a.at(-1));
        return;
      }
      if (reading && a === 'secondary') {
        send('leave');
        return;
      }
      if (pad) menuAction(side.current, a);
      return false;
    }
    if (a === 'travel' || a === 'dash') {
      guideWalk();
      return;
    }
    if (a === 'lead') {
      send('hint');
      return;
    }
    const action = { primary: 'tap', secondary: 'press', alternate: 'undo' }[a] || a;
    if (action !== 'compare') send(action);
  });
  const leave = () => {
    save(release(s));
    turn('Underways');
  };
  const crest = until(r),
    note = logline(r);
  return (
    <>
      <div className="op-layout uw-play">
        <div>
          <div className="op-line">
            <b>
              {r.phase + 1}/3 · {house(r).rooms[r.phase]}
            </b>
            <span>
              {r.config.calm ? r.beats + ' beats' : limit(r) - r.turn + ' until high water'}
            </span>
            {active && <button onClick={() => send('pause')}>Pause</button>}
          </div>
          <View r={r} move={move} trail={route} marker={mark} paused={!active} />
          {active && (
            <>
              <div className="uw-values">
                <div>
                  <small>Now</small> <b>{p.readout(r.dial)}</b>
                </div>
                <div>
                  <small>Goal</small> <b>{p.target}</b>
                </div>
              </div>
              <Benches r={r} atExit={atExit} send={send} />
            </>
          )}
        </div>
        {inactive ? (
          <Brief key={r.phase + '-' + r.stopped} r={r} side={side} abandon={leave} send={send} />
        ) : reading ? (
          <div ref={side}>
            <Letter r={r} send={send} />
          </div>
        ) : (
          <section>
            <div
              className={'op-status ' + (crest <= 3 && r.guard < 2 && !r.hold ? 'op-imminent' : '')}
            >
              <b>{r.cleared ? 'Gate relay' : p.name}</b>
              <p>
                {r.cleared
                  ? 'Call ' + seq.map((v) => v + 1).join(' → ') + ' from the east gate.'
                  : p.tip}
              </p>
              <small>
                Crest in {crest} ·{' '}
                {r.guard > 1
                  ? 'Guard ' + (r.guard - 1)
                  : r.hold
                    ? 'Holding ' + r.hold + ' crests'
                    : 'Guard at 1'}{' '}
                {note && ' · ' + note}
              </small>
            </div>
            <p className="uw-help">{help}</p>
            <div className="cis-keys">
              <button onClick={() => send('guard')}>Guard</button>
              <button onClick={() => send('up')}>Up</button>
              <button onClick={() => send('rest')}>Rest</button>
              <button onClick={() => send('left')}>Left</button>
              <button onClick={() => send('tap')}>{context}</button>
              <button onClick={() => send('right')}>Right</button>
              <button onClick={() => send('press')} aria-pressed={r.service}>
                Support
              </button>
              <button onClick={() => send('down')}>Down</button>
              <button onClick={() => send('relay')}>Priority {r.focus + 1}</button>
            </div>
            <div className="op-line">
              <button onClick={guideWalk} disabled={r.pos === mark && to == null}>
                {to == null ? (r.cleared ? 'Walk to gate' : 'Walk to gold') : 'Stop walking'}
              </button>
              <button onClick={() => move(m.desk)}>{r.aided ? 'Restock' : 'Blue letter'}</button>
              <button onClick={() => send('hint')} aria-pressed={r.guided}>
                Hint
              </button>
            </div>
            {r.guided && (
              <div className="op-blueprint">
                <b>Next · {go.label}</b>
              </div>
            )}
            <p className="uw-note" role="status">
              {r.note}
            </p>
            {law(r) !== 0 && (
              <small>
                {constraints[law(r)][0]} · {constraints[law(r)][1]}
              </small>
            )}
            <details>
              <summary>Floor controls and help</summary>
              <p>
                {routes[r.config.course].district} · {passages[mod(r)][1]}
              </p>
              <p>{spanKinds[p.shape].join(' · ')}</p>
              {r.teams.map((_, j) => (
                <p key={j}>
                  <b>
                    {signs[j]} · {control(r, j)}
                  </b>{' '}
                  · {roles[r.config.duty[j]][1]}
                </p>
              ))}
              <p>
                Tap a tile to walk. On a plate, Use turns the mechanism. A full bench can turn it
                from anywhere. After Support, the next call only uses that bench’s trade. Priority
                gives one shift more power. Rest refills all four.
              </p>
              <p>
                Arrows or WASD move. Z uses, X selects support, 1 to 4 call, C guards, R rests, Q
                moves priority, Space walks to gold, H gives a hint and P pauses. On a pad use the
                directional buttons, A and B, shoulders and triggers, X for Guard, Y to walk, left
                stick button for a hint and Start to pause.
              </p>
              <p>
                At the east gate, fill the benches first. Call the numbers in the order shown before
                they let go. Once all hold, cross at your own pace.
              </p>
              <div className="op-line">
                <button disabled={!r.history.length || r.cleared} onClick={() => send('undo')}>
                  Undo change
                </button>
                <button disabled={r.cleared} onClick={() => send('reset')}>
                  Reset machine
                </button>
              </div>
            </details>
          </section>
        )}
      </div>
      <Hands r={r} />
    </>
  );
}
export default function Underways(props) {
  const r = props.s.underways.active;
  if (!r) return <Lodge {...props} />;
  if (r.ferry) return <Ferry {...props} />;
  return r.done ? <Return {...props} /> : <Watch {...props} />;
}
