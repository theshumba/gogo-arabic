import { useEffect, useRef, useState, useMemo } from 'react';
import { athletes } from '../athletes.js';
import { districts, clubs } from '../straits/coast.js';
import { fileWatch } from '../straits/council.js';
import { Board } from './Board.jsx';
import { Spoken, Radio, Request } from './Radio.jsx';
import { Waterway } from './Waterway.jsx';
import {
  current,
  stageOf,
  lineOf,
  auxiliary,
  received,
  rivalTape,
  resultOf,
  routeMarks,
  steer,
} from './service.js';
import {
  chart,
  atPost,
  engines,
  flood,
  holds,
  limits,
  path,
  replay,
  report,
  steady,
  names,
} from './pilot.js';
import { bearings, sequence, xOf, yOf, indexOf } from './lanes.js';
import { logs, kits } from './calls.js';
import { useRudder } from './rudder.js';
import './watch.css';

function Finish({ s, set }) {
  const entry = resultOf(s),
    text = logs[entry.col];
  return (
    <div>
      <b>Three crews home</b>
      <Spoken speech={text.end} />
      <p>
        {entry.total} beats{entry.pilot ? ' · A plotted line helped' : ' · Steered by hand'}
      </p>
      {entry.other > 0 && (
        <p>
          {clubs[entry.opponent][0]} · {entry.other} beats.{' '}
          {entry.won === 0
            ? 'The crews tied.'
            : entry.won === 1
              ? 'Your crew won.'
              : 'Their crew won.'}{' '}
          The rescue counts either way.
        </p>
      )}
      <button className="relay-primary hw-begin" onClick={() => set(fileWatch)}>
        Sign the watch book
      </button>
      <p>This uses one week. The council will post the result at all three stops.</p>
    </div>
  );
}

function condition(b, g) {
  if (b.stage === 1)
    return flood(b, g) ? 'High water · Gates open' : 'Low water · Wait for the tide';
  return (
    (b.stage === 0 ? 'Lift ' : 'Winch ') +
    g.charge +
    ' / ' +
    b.limit +
    (g.charge === b.limit ? ' · Ready to cross' : '')
  );
}
function Guide({ b, g, incoming }) {
  return (
    <details className="lc-box">
      <summary>How to steer · {engines[b.stage]}</summary>
      <p>
        Keep the gold arrow with you. Move one space in any direction. Take your passenger to the
        chequered arch on the right. The three posts have one, two and three marks from top to
        bottom.
      </p>
      <p>
        {
          [
            'A striped barrier is a cloud bank. Climb twice or cross a spiral for enough height. Flying through a bank uses that lift.',
            'Cross the lock while the striped barrier is up. The water changes every beat. With a passenger aboard the boat rides through currents.',
            'A striped barrier is a raised bridge. Turn the winch three times or pass over a wheel to lower the next one.',
          ][b.stage]
        }
      </p>
      <p>
        Arrows push you one more space. A lamp gives a full start, a shelter blocks the first six
        beats of drift, and a provision store refills lift or winch at pickup.
      </p>
      {incoming && (
        <p>
          {incoming.en} · {b.stage === 1 ? incoming.water : incoming.land}
        </p>
      )}
      <p>
        Tap an open space to plot a line. You can steer it yourself or follow the line. The crew
        only marks a reading as helped if you ask for a translation, the key or the route to the
        right passenger.
      </p>
      <p>
        Move with arrows, WASD or a controller. E or A to wait or board. Z or B to undo. H or X to
        ask the pilot. P or Y for live play. The clock counts moves, including corrections. It stops
        for reading.
      </p>
      <p>{report(b, g)}</p>
    </details>
  );
}

function Passage({ s, set }) {
  const a = current(s),
    q = lineOf(a),
    j = stageOf(a),
    l = logs[a.col];
  const col = a.col,
    target = received(a).post,
    kit = a.kits[j],
    works = s.areas[indexOf(col, j)].improvements,
    season = s.season;
  const b = useMemo(
    () => chart(col, j, target, season, works, kit),
    [col, j, target, season, works, kit]
  );
  const g = replay(b, q.tape),
    post = atPost(b, g),
    waiting = post !== -1 && !g.picked;
  const other = useMemo(() => rivalTape(b, a.opponent), [b, a.opponent]);
  const rival = other ? replay(b, other.slice(0, q.spent)) : null;
  const [mode, play] = useState(''),
    [plan, plot] = useState(''),
    [tip, tell] = useState(''),
    [confirm, ask] = useState(false);
  const ready = !q.dialog && !confirm,
    visible = ready && mode;
  const details = useRef(null),
    desk = useRef(null);
  const incoming = kits[b.kit];
  const row = athletes[s.picks[j]].row;
  const pause = () => play('');
  function action(kind) {
    pause();
    ask(false);
    plot('');
    tell('');
    set((old) => auxiliary(old, kind));
  }
  function move(i) {
    if (!ready) return;
    pause();
    plot('');
    tell('');
    set((old) => steer(old, i));
  }
  function trace(n) {
    if (!ready) return;
    pause();
    if (n === g.pos) {
      move(4);
      return;
    }
    if (n !== null && b.mask[n] === '#') {
      tell('Choose open ground, a post or the arch.');
      plot('');
      return;
    }
    const tape = path(b, g, n);
    if (!tape) {
      tell('No safe line from here. Undo the last move or start this crossing again.');
      plot('');
      return;
    }
    plot(tape);
    tell(
      n === null ? 'The pilot has marked the next safe steps.' : 'A line to the place you chose.'
    );
    if (n === null) set((old) => auxiliary(old, 'pilot'));
  }
  function next() {
    if (!plan || !ready) return;
    set((old) => steer(auxiliary(old, 'route'), +plan[0]));
    plot(plan.slice(1));
    tell('');
    if (plan.length <= 1) pause();
  }
  function toggle() {
    if (!ready) return;
    if (mode) {
      pause();
      return;
    }
    if (plan) play('follow');
    else if (waiting) tell('Choose whether to take this passenger before the next beat.');
    else play('live');
  }
  useRudder({
    pause,
    ready,
    order: (n) => {
      if (n === 7) toggle();
      else if (n === 6) trace(null);
      else if (n === 5) action('undo');
      else change(n);
    },
  });
  const tick = useRef(null);
  tick.current = () => {
    if (!ready || document.hidden) {
      pause();
      return;
    }
    if (mode === 'follow') next();
    else if (mode === 'live') {
      if (waiting) {
        pause();
        return;
      }
      set((old) => steer(old, 4));
    }
  };
  useEffect(() => {
    if (!ready || !mode) return;
    const handle = setTimeout(() => tick.current(), mode === 'follow' ? 300 : 950);
    return () => clearTimeout(handle);
  }, [ready, mode, q.spent]);
  useEffect(() => {
    if (!q.dialog) {
      desk.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      return;
    }
    play('');
    plot('');
    tell('');
    ask(false);
    details.current?.focus({ preventScroll: true });
    const target = window.innerWidth > 840 ? desk : details;
    target.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [q.dialog, j]);
  const rowName = districts[b.district].name;
  const postName = waiting ? names[post] + ' post · Board' : holds[j];
  const change = (n) => {
    if (mode === 'live' && n !== 4) {
      set((old) => steer(old, n));
      tell('');
      plot('');
    } else move(n);
  };
  return (
    <section className="hw-play" aria-label="Harbour Watch crossing" ref={desk}>
      <div className="lc-line hw-title">
        <h3>
          {rowName} · {j + 1} of 3
        </h3>
        <b>{l.title}</b>
      </div>
      <div className="lc-split">
        <div>
          <div className="hw-path">
            {sequence.map((label, i) => (
              <span key={i} className={i === j ? 'hw-now' : ''}>
                {i < j ? 'Home' : label}
              </span>
            ))}
          </div>
          <Waterway
            b={b}
            g={g}
            rival={rival}
            row={row}
            trail={routeMarks(b, g, plan)}
            tap={ready ? trace : null}
            label={rowName}
          />
          <div className="lc-ink hw-gauges">
            <b>{condition(b, g)}</b>
            <span>
              {q.spent} beats{rival ? ' · Rival ' + rival.steps + ' / ' + other.length : ''}
            </span>
          </div>
          {ready && (
            <>
              <p className="lc-order" role="status">
                {tip ||
                  g.message ||
                  (waiting
                    ? 'Are you at the right post? Take someone aboard or keep going.'
                    : g.picked
                      ? 'Head for the chequered arch.'
                      : limits[j])}
              </p>
              <div className="hw-pad" aria-label="Steer one space">
                {[3, 2, 4, 0, 1].map((n) => (
                  <button
                    key={n}
                    className={'hw-d' + n + (n === 4 && waiting ? ' relay-primary' : '')}
                    onClick={() => change(n)}
                  >
                    {n === 4 ? postName : bearings[n]}
                  </button>
                ))}
              </div>
              <div className="hw-controls">
                <button disabled={!g.steps} onClick={() => action('undo')}>
                  Undo
                </button>
                <button onClick={() => action('letter')}>Read call</button>
                <button onClick={() => trace(null)}>Ask pilot</button>
              </div>
              {plan && (
                <p className="hw-prompt">
                  Next · {+plan[0] === 4 ? postName : bearings[+plan[0]]} · {plan.length} beats on
                  this line
                </p>
              )}
              <div className="hw-controls">
                {plan && (
                  <button
                    onClick={() => {
                      pause();
                      next();
                    }}
                  >
                    One step
                  </button>
                )}
                <button onClick={toggle} aria-pressed={!!visible}>
                  {visible ? 'Pause' : plan ? 'Follow line' : 'Live play'}
                </button>
                {plan && (
                  <button
                    onClick={() => {
                      pause();
                      plot('');
                      tell('');
                    }}
                  >
                    Clear line
                  </button>
                )}
                {!plan && <button onClick={() => action('restart')}>Restart leg</button>}
              </div>
            </>
          )}
        </div>
        <div className="hw-receiver" tabIndex={-1} ref={details}>
          <div className="lc-box hw-paper">
            {confirm ? (
              <>
                <b>Call a relief crew?</b>
                <p>
                  The current trip will end. Your reading notes stay in the watch book. No week or
                  pass will be spent.
                </p>
                <button onClick={() => ask(false)}>Keep going</button>{' '}
                <button onClick={() => action('leave')}>Call for relief</button>
              </>
            ) : q.dialog === 'finish' && j === 2 ? (
              <Finish s={s} set={set} />
            ) : q.dialog ? (
              <Radio key={q.dialog} s={s} set={set} g={g} advance={() => action('sail')} />
            ) : (
              <>
                <b>{g.picked ? 'Passenger aboard' : 'The call for help'}</b>
                {g.picked ? <Spoken speech={l.thanks[j]} /> : <Request s={s} set={set} />}
                <p>
                  Column {xOf(g.pos) + 1} · Row {yOf(g.pos) + 1} ·{' '}
                  {steady(b, g) ? 'Steady' : 'Watch for arrows'}
                </p>
              </>
            )}
          </div>
          {!confirm && (
            <>
              {rival && (
                <div className="lc-box">
                  <b>Blue diamond · {clubs[a.opponent][0]}</b>
                  <p>
                    Playing for {districts[a.district].name}. The sum of all three times decides who
                    wins. A tie keeps the current flag.
                  </p>
                  <button onClick={() => action('withdraw')}>
                    Leave competition · Keep helping
                  </button>
                </div>
              )}
              <Guide b={b} g={g} incoming={incoming} />
              <button
                className="hw-support"
                onClick={() => {
                  pause();
                  ask(true);
                }}
              >
                End this trip early
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
export function Watch({ s, set, go }) {
  return current(s) ? (
    <Passage key={stageOf(current(s))} s={s} set={set} />
  ) : (
    <Board s={s} set={set} go={go} />
  );
}
