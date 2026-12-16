import { useEffect } from 'react';
import { Label, Readout, WorksView } from './ControlFloor.jsx';
import {
  topicOf,
  grade,
  gradeName,
  training,
  model,
  assign,
  rehearse,
  recommendation,
  preview,
  explain,
} from './coach.js';
import { systems } from './mechanisms.js';
import { system, shape, shuffled, solution, rules, law } from './fieldRules.js';
import { commissions } from './commissions.js';
import { startJob } from './service.js';

export function Status({ d, id }) {
  const q = topicOf(d, id);
  const lift = training(q);
  return (
    <div className="hw-rank">
      <div className="op-line">
        <b>
          {gradeName[grade(q)]} · {q.credit}/12
        </b>
        <small>
          {q.field} repairs · {q.samples} studies
        </small>
      </div>
      <progress max="12" value={q.credit} />
      <small>
        {lift
          ? 'Your role recovers ' +
            lift +
            ' ' +
            (lift === 1 ? 'beat' : 'beats') +
            ' faster on these machines.'
          : 'Reach 6 and 12 to refresh your role a beat sooner.'}
      </small>
    </div>
  );
}
function Lesson({ s, card, save }) {
  const r = model(card),
    m = system(r);
  const guide = solution(r)[0];
  const help = () => save(rehearse(s, 'hint'));
  const capped = card.record.length >= 256;
  const clean = !card.hints && !card.undo && r.minimum === card.record.length;
  const scene = {
    ...startJob({ ...s.config, machine: card.machine }),
    dial: r.dial,
    target: r.target,
    phase: 2,
    done: r.done ? 'Restored' : '',
    stun: 4,
    links: r.links,
  };
  return (
    <>
      <div className="op-line">
        <h3>{m.name}</h3>
        <Label id={m.word} />
      </div>
      <div className="hw-study-image" aria-hidden="true">
        <WorksView r={scene} paused />
      </div>
      <Readout r={r} />
      {law(r) === 11 && (
        <p>
          Handles trade places after each move. They are now {shuffled(r) ? 'reversed' : 'in order'}
          .
        </p>
      )}
      <p>{m.tip}</p>
      <div className="op-line">
        <b>Moves · {card.record.length}</b>
        <span>Shortest · {r.minimum}</span>
      </div>
      {r.done ? (
        <div className="op-blueprint" role="status">
          <b>{clean ? 'Shortest route, without help' : 'Reading matched'}</b>
          <p>
            {clean ? 'Two practice points, up to 12.' : 'One practice point, up to 12.'} The next
            setting follows your progress.
          </p>
          <button className="op-primary" onClick={() => save(assign(s, shape(r)))}>
            Next setting
          </button>
        </div>
      ) : (
        <>
          <div className="op-pair">
            {['tap', 'press'].map((a) => {
              const p = preview(r, a);
              return (
                <button
                  key={a}
                  aria-label={a === 'tap' ? 'Study tap' : 'Study press'}
                  disabled={capped}
                  className={card.hints && a === guide ? 'hw-suggest' : ''}
                  onClick={() => save(rehearse(s, a))}
                >
                  {a === 'tap' ? 'Z · Tap' : 'X · Press'} · {p.move}
                  <small>
                    {p.value}
                    {p.changed ? '' : ' · Unchanged'}
                  </small>
                </button>
              );
            })}
          </div>
          {capped && <p>Start the setting again to keep playing.</p>}
          <div className="op-line">
            <button disabled={!card.record} onClick={() => save(rehearse(s, 'back'))}>
              Step back
            </button>
            <button disabled={!card.record} onClick={() => save(rehearse(s, 'reset'))}>
              Reset dial
            </button>
            {!card.hints && <button onClick={help}>Explain the next move</button>}
          </div>
          {card.hints && <p role="status">{explain(r)}</p>}
        </>
      )}
    </>
  );
}
export default function Bench({ s, save, select }) {
  const d = s.headworks,
    school = d.school;
  const id = school.focus,
    q = topicOf(d, id);
  const target = recommendation(d, id),
    c = commissions[target];
  useEffect(() => {
    function key(e) {
      if (
        !school.bench ||
        e.repeat ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.target?.tagName === 'SELECT'
      )
        return;
      const a = { KeyZ: 'tap', KeyX: 'press', KeyH: 'hint', KeyB: 'back' }[e.code];
      if (a) {
        e.preventDefault();
        save(rehearse(s, a));
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [s, save, school]);
  return (
    <div className="op-layout">
      <section>
        {school.bench ? (
          <Lesson {...{ s, save }} card={school.bench} />
        ) : (
          <button className="op-primary" onClick={() => save(assign(s, id))}>
            Set up the bench
          </button>
        )}
      </section>
      <section>
        <label>
          Study an instrument
          <select value={id} onChange={(e) => save(assign(s, +e.target.value))}>
            {systems.map((m, i) => (
              <option value={i} key={i}>
                {m.name} · {topicOf(d, i).credit}/12
              </option>
            ))}
          </select>
        </label>
        <Status d={d} id={id} />
        <p>
          Try the controls without walking, stamina or surges. The two buttons show where each move
          leads.
        </p>
        <p>
          Each completed setting is worth a point. Take the shortest route on your own for a second.
          Repairs also earn credit. Finish without hints, spills or wasted moves for both points.
        </p>
        <small>Z taps · X presses · B takes back a move · H explains</small>
        {q.last && (
          <button className="op-choice" onClick={() => save(assign(s, id, q.last))}>
            Practise the missed reading
          </button>
        )}
        <div className="op-blueprint">
          <b>
            {q.last ? 'Retry' : 'Suggested dispatch'} · {c.name}
          </b>
          <p>{c.issue}</p>
          <small>{rules[c.rule].join(' · ')}</small>
          <button className="op-primary" onClick={() => select(target)}>
            View repair plan
          </button>
        </div>
      </section>
    </div>
  );
}
