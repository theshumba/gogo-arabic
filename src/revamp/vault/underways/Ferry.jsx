import { useEffect, useRef, useState } from 'react';
import { RoomImage, Word } from '../MachineRoom.jsx';
import { readCharacter } from '../../character/profile.js';
import { xy } from '../works.js';
import { menuAction, useDeckInput } from '../deckInput.js';
import { drawFerry } from './ferryArt.js';
import { along, clear, landingWord, waterway, passenger } from './channels.js';
import { manifest, sailPlan, driftIn, lockOrder, nextBerth } from './ferry.js';
import { issue } from './register.js';
import { teamName, full } from './watch.js';
export default function Ferry({ s, save, resumed }) {
  const r = s.underways.active,
    f = r.ferry,
    c = waterway(r.config, r.phase);
  const [pause, hold] = useState(resumed),
    [target, setTarget] = useState(null),
    [look] = useState(() => readCharacter());
  const auto = target !== null && !pause && !f.done;
  const next = sailPlan(r, auto ? target : nextBerth(r)),
    near = along(f.pos, c.sluice) && !f.open;
  const panel = useRef(null),
    handler = useRef(null);
  const seq = lockOrder(r);
  function send(a) {
    setTarget(null);
    if (a === 'pause') hold(!pause);
    else save(issue(s, a));
  }
  handler.current = (a) => save(issue(s, a));
  useEffect(() => {
    if (pause || f.done || (!auto && r.config.calm)) return;
    if (auto && !next.route.length) {
      setTarget(null);
      return;
    }
    const t = setTimeout(() => handler.current(auto ? next.action : 'tick'), auto ? 265 : 1000);
    return () => clearTimeout(t);
  }, [pause, auto, r, f, next.route.length, next.action]);
  function plot(q) {
    if (pause || f.done) return;
    if (q === f.pos || (c.pick.includes(q) && along(f.pos, q))) return send('tap');
    if (q === c.sluice || c.pick.includes(q) || clear(c, q, f.open)) setTarget(q);
  }
  useDeckInput((a, pad) => {
    if (a === 'blur') {
      if (!f.done) hold(true);
      setTarget(null);
      return;
    }
    if ((a === 'pause' || a === 'escape') && !f.done) return send('pause');
    if (pause || f.done) {
      if (pad) menuAction(panel.current, a);
      return false;
    }
    if (a === 'travel' || a === 'dash') return plot(nextBerth(r));
    if (a === 'primary' || a === 'tap') return send('tap');
    if (
      ['up', 'down', 'left', 'right', 'guard', 'rest', 'crew0', 'crew1', 'crew2', 'crew3'].includes(
        a
      )
    )
      send(a);
  });
  const at = manifest(r);
  const move = (q) => {
    const [x, y] = xy(q);
    if (x >= 1 && x <= 24 && y >= 2 && y <= 13)
      plot(Math.floor((x - 1) / 2) + 12 * Math.floor((y - 2) / 2));
  };
  return (
    <div className="op-layout uw-water">
      <div>
        <div className="op-line">
          <h3>
            {c.name} · {f.landed.length}/2 ashore
          </h3>
          {!pause && !f.done && <button onClick={() => send('pause')}>Pause</button>}
        </div>
        <RoomImage
          run={{ ...r, fit: look.enabled ? look.fit : null, route: next.route }}
          move={move}
          draw={drawFerry}
          paused={pause || f.done}
        />
        <div className="op-line">
          <span>{f.time} strokes</span>
          <span>{f.secured ? 'Anchor · ' + f.secured : 'Current in ' + driftIn(r)}</span>
          <span>{f.load !== null ? at[f.load] + ' aboard' : 'One seat free'}</span>
        </div>
      </div>
      <section ref={panel}>
        {f.done ? (
          <div className="op-blueprint">
            <h3>Both neighbours are home</h3>
            <p>The next watch starts at full power. Two extra bolts are due on completion.</p>
            <Word id={landingWord[r.config.machine % 10]} />
            <button className="op-primary" onClick={() => send('leave')}>
              Return to dry land
            </button>
          </div>
        ) : pause ? (
          <div className="op-blueprint">
            <h3>Moored for now</h3>
            <button className="op-primary" onClick={() => send('pause')}>
              Resume
            </button>
            <button onClick={() => send('leave')}>Send another launch</button>
          </div>
        ) : (
          <>
            <div className="op-blueprint">
              <b>{next.label}</b>
              <div className="uw-people">
                {at.map((name, i) => (
                  <span key={i}>
                    {i + 1} · {passenger(r, i).name.split(' ')[0]} ·{' '}
                    {f.landed.includes(i) ? 'ashore' : f.load === i ? 'aboard' : name.toLowerCase()}
                  </span>
                ))}
              </div>
              <p>
                {near
                  ? 'At the lock. Call the benches below, in order.'
                  : f.load === null
                    ? 'Row beside a raised landing and collect a neighbour.'
                    : 'Bring your passenger to the dock striped in green.'}
              </p>
              {!f.open && <small>Lock order · {seq.map((i) => i + 1).join(' → ')}</small>}
            </div>
            <div className="cis-keys">
              <button onClick={() => send('guard')}>Anchor</button>
              <button onClick={() => send('up')}>Up</button>
              <button onClick={() => send('rest')}>Rest</button>
              <button onClick={() => send('left')}>Left</button>
              <button onClick={() => send('tap')}>{f.load === null ? 'Collect' : 'Land'}</button>
              <button onClick={() => send('right')}>Right</button>
              <button onClick={() => send('pause')}>Moor</button>
              <button onClick={() => send('down')}>Down</button>
              <button onClick={() => setTarget(auto ? null : nextBerth(r))}>
                {auto ? 'Stop' : 'Row'}
              </button>
            </div>
            {near && (
              <div className="op-gauges">
                {r.teams.map((team, i) => (
                  <button
                    disabled={!full(r, i) || f.shifts.includes(i)}
                    key={i}
                    onClick={() => send('crew' + i)}
                  >
                    <b>{i + 1}</b>
                    <small>{teamName(r, i).split(' ')[0]}</small>
                    {team.work}%
                  </button>
                ))}
              </div>
            )}
            <p className="uw-note" role="status">
              {r.note}
            </p>
            <details>
              <summary>How to row</summary>
              <p>
                Use arrows or tap open water. Space follows the route to the next stop. Z takes a
                passenger aboard or lands them. C anchors against the current. Call benches with 1
                to 4 at the lock. Rest with R. P pauses.
              </p>
              <p>
                Use the arrows on a pad, A to collect or land, X to anchor and Y to follow the
                route. Call the lock crew with the shoulders and triggers.
              </p>
            </details>
          </>
        )}
      </section>
    </div>
  );
}
