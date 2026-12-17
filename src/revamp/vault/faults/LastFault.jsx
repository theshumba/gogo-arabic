import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Word } from '../MachineRoom.jsx';
import Post, { Message, Envelope } from './Post.jsx';
import { filed, matchesFilter } from './post.js';
import { systems } from '../mechanisms.js';
import { seals } from '../inspections.js';
import { commissions } from '../commissions.js';
import { adjust, cabinets, faults, byId, gauge } from './cabinet.js';
import { fittings } from './plans.js';
import { move } from './instrument.js';
import Gallery from './Gallery.jsx';
import './lastFault.css';

const typeSlugs = ['', 'قَ', 'لَ', 'مٌ'];
const steps = (n) => n + ' ' + (n === 1 ? 'move' : 'moves');
const nameOf = (k) => commissions[k].name;
const tag = (c, k) =>
  c.gold[k] ? 'Gold' : c.best[k] ? 'Fixed' : c.work[k]?.tape ? 'Started' : 'New';
const title = (p) => systems[commissions[p.id].shape].name;
function Cue({ panel }) {
  const [help, show] = useState(true);
  return (
    <div className="ff-cue">
      <Message ar={panel.ar} />
      {help && <p>{panel.en}</p>}
      <button type="button" className="ff-text" onClick={() => show(!help)}>
        {help ? 'Fold meaning' : 'Show meaning'}
      </button>
    </div>
  );
}
function Directory({ c, active, open, exit, completed }) {
  const [family, pick] = useState(active % 10),
    [filter, show] = useState('all');
  const shows = (k) => matchesFilter(filter, c, completed, k);
  const list = cabinets[family].filter((p) => shows(p.id));
  return (
    <section>
      <div className="op-line">
        <h3>Book of repairs</h3>
        <button onClick={exit}>Back to {nameOf(active)}</button>
      </div>
      <p>
        Choose a governor to see the fault behind its controls. The book keeps your place at each
        one.
      </p>
      <div className="ff-selects">
        <label>
          Instrument
          <select value={family} onChange={(e) => pick(Number(e.target.value))}>
            {cabinets.map((rows, i) => (
              <option value={i} key={i}>
                {title(rows[0])} · {rows.reduce((n, row) => n + Number(!!c.best[row.id]), 0)} of{' '}
                {rows.length}
              </option>
            ))}
          </select>
        </label>
        <label>
          Show
          <select value={filter} onChange={(e) => show(e.target.value)}>
            <option value="all">All faults</option>
            <option value="left">Still to fix</option>
            <option value="pair">Crew waiting for me</option>
            <option value="mail">Unread notes</option>
            <option value="gold">Still to earn gold</option>
          </select>
        </label>
      </div>
      {!list.length && (
        <p>
          No work of that kind in this part of the book. Pick another instrument or show all faults.
        </p>
      )}
      <div className="ff-catalogue">
        {list.map((p) => (
          <button key={p.id} onClick={() => open(p.id)} aria-pressed={active === p.id}>
            <b>{nameOf(p.id)}</b>
            <span>
              {tag(c, p.id)}
              {c.best[p.id] ? (filed(c.mail[p.id]) ? ' · Note filed' : ' · New note') : ''}
              {completed[p.id] ? ' · Crew done' : ''}
            </span>
            <span>{p.en}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
function Controls({ view, send }) {
  const { tape, panel, help, next, state, done, par } = view;
  const lost = next.rewind > 0;
  const hint = lost
    ? 'Undo ' + steps(next.rewind) + ' to free the mechanism.'
    : next.path
      ? 'Try “' + panel.actions[Number(next.path[0])].name + '”.'
      : 'The readings match.';
  const [peek, set] = useState(null);
  const after = move(panel, state, peek);
  const diff =
    after &&
    after
      .map((v, i) => (v === state[i] ? null : panel.labels[i] + ' ' + state[i] + ' to ' + v))
      .filter(Boolean)
      .join(', ');
  return (
    <>
      <div className="ff-buttons">
        {panel.actions.map(({ name }, i) => {
          const available = !lost && !!move(panel, state, i);
          return (
            <button
              type="button"
              key={name}
              disabled={!available}
              onPointerEnter={() => set(i)}
              onPointerLeave={() => set(null)}
              onFocus={() => set(i)}
              onBlur={() => set(null)}
              onClick={() => send(i)}
            >
              <kbd aria-hidden="true">{i + 1}</kbd>
              {name}
            </button>
          );
        })}
      </div>
      <div className="ff-preview" aria-live="polite">
        {lost ? hint : help ? hint : diff || 'The number in gold is the one to reach.'}
      </div>
      <div className="ff-options">
        <button
          onClick={() => send('undo')}
          disabled={!tape || done}
          className={lost ? 'op-primary' : ''}
        >
          Undo
        </button>
        <button onClick={() => send('reset')} disabled={!tape && !help}>
          Reset
        </button>
        {!help && <button onClick={() => send('hint')}>A hint</button>}
      </div>
      <p className="ff-tally">
        {steps(tape.length)} · Best possible {par}
        {help ? ' · With help' : ''}
      </p>
    </>
  );
}
function Result({ view, send, another, back, complete, outcome }) {
  const { panel, tape, help, par, gold } = view;
  return (
    <div className="ff-result">
      <h3 role="status">{!help && tape.length === par ? 'Gold repair' : 'Back in service'}</h3>
      {panel.id === 5 && (
        <p>
          <bdi className="ff-type" dir="rtl" lang="ar">
            قَلَمٌ
          </bdi>{' '}
          A pen
        </p>
      )}
      <p>{panel.after}</p>
      <p>
        {steps(tape.length)} · Best possible {par}
        {help ? ' · With help' : ''}
      </p>
      <p>
        {complete
          ? 'Both parts of this job are done.'
          : 'Your crew can now use this repair at the governor.'}
      </p>
      <div className="ff-options">
        <button onClick={() => send('post')}>
          {filed(outcome) ? 'Read note again' : 'Read the note'}
        </button>
        <button className="op-primary" onClick={another}>
          Next fault
        </button>
        <button onClick={back}>{complete ? 'Back to repairs' : 'Meet the crew'}</button>
        <button onClick={() => send('reset')}>{gold ? 'Play again' : 'Try for gold'}</button>
      </div>
    </div>
  );
}
export default function LastFault({ s, save, board, enter }) {
  const h = s.headworks,
    c = h.faults;
  const id = c.open ?? (byId[s.config.machine] ? s.config.machine : faults[0].id);
  const [browsing, choose] = useState(false);
  const ref = useRef(null);
  const part = useMemo(() => gauge(c, id), [c, id]);
  const { state, panel, done, help, par } = part;
  const job = commissions[id];
  const resolved = Object.keys(c.best).length;
  const outcome = c.mail[id],
    notes = Object.values(c.mail).filter(filed).length;
  const pending = faults.filter((p) => p.id !== id && c.best[p.id] && !filed(c.mail[p.id]));
  function nextMessage() {
    const target = (pending.find((p) => p.id > id) || pending[0])?.id;
    if (target == null) return;
    const updated = adjust(s, target, 'visit');
    save(adjust(updated, target, 'post'));
  }

  const paired = Object.keys(c.best).filter((i) => h.cases[i]).length;
  const send = (key) => save(adjust(s, id, key));
  const press = (e) => {
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.repeat ||
      browsing ||
      e.target?.closest?.('select,input,textarea,[contenteditable]')
    )
      return;
    const k = e.key?.toLowerCase();
    const code = /^[1-4]$/.test(k) ? Number(k) - 1 : k === 'u' ? 'undo' : k === 'h' ? 'hint' : null;
    if (c.reading) {
      if ((typeof code === 'number' && code < 3) || code === 'hint') {
        e.preventDefault();
        if (!filed(outcome)) {
          if (code === 'hint') send('clue');
          else ref.current.querySelectorAll('.ff-post .ff-buttons button')[code]?.click();
        }
      }
      return;
    }
    if (code !== null && !done) {
      e.preventDefault();
      if (!part.next.rewind || typeof code !== 'number') send(code);
    }
  };
  // A control can disable itself immediately after a tap. Firefox may then
  // put focus on the document. Shortcuts still belong to the mounted job.
  useLayoutEffect(() => {
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  });
  useLayoutEffect(() => {
    if (c.reading && !browsing) return;
    ref.current.focus({ preventScroll: true });
    ref.current.scrollIntoView({ block: 'start' });
  }, [id, browsing, done, c.reading]);
  const reading = panel.labels
    .map((name, i) => name + ' ' + state[i] + ', target ' + panel.last[i])
    .join('. ');
  const look = (k) => {
    enter(k);
    choose(false);
  };
  function another() {
    const i = faults.indexOf(panel);
    const all = [...faults.slice(i + 1), ...faults.slice(0, i)];
    const other = all.find((p) => !c.best[p.id]) || all[0];
    look(other.id);
  }
  return (
    <section className="last-fault" aria-label="The last fault" tabIndex={-1} ref={ref}>
      {browsing ? (
        <Directory
          {...{ c, active: id, completed: h.cases, open: look, exit: () => choose(false) }}
        />
      ) : (
        <>
          <div className="op-line ff-header">
            <h3>
              {job.name} <small>· {title(panel)}</small>
            </h3>
            <div className="ff-options">
              <button onClick={() => choose(true)}>Book of repairs</button>
              <button onClick={board}>Crew board</button>
            </div>
          </div>
          <div className="ff-grid">
            <div className="ff-scene">
              {c.reading ? (
                <Envelope key={id} {...{ panel, outcome }} />
              ) : (
                <Gallery key={id} {...{ panel, state, description: reading }} />
              )}
              <div className="ff-captions" aria-live="polite">
                {panel.labels.map((label, i) => (
                  <span
                    key={label}
                    aria-label={label + ' ' + state[i] + ', target ' + panel.last[i]}
                  >
                    {id === 5 && (
                      <bdi className="ff-type" dir="rtl" lang="ar">
                        {typeSlugs[state[i]]}
                      </bdi>
                    )}
                    <b>{label}</b> {state[i]} <span aria-hidden="true">→</span>{' '}
                    <strong>{panel.last[i]}</strong>
                  </span>
                ))}
              </div>
            </div>
            <div className="ff-main" key={id}>
              {c.reading ? (
                <Post {...{ id, outcome, send, another: nextMessage, waiting: !!pending.length }} />
              ) : done ? (
                <Result
                  view={part}
                  {...{ send, another, outcome, complete: !!h.cases[id], back: board }}
                />
              ) : (
                <>
                  <Cue panel={panel} />
                  <Controls view={part} send={send} />
                  <details open={help || undefined}>
                    <summary>How it works</summary>
                    <p>{panel.tip}</p>
                    {fittings(id).some((k) => k === 'vane' || k === 'fan') && (
                      <p>
                        North is 0 at the top. Going clockwise, east is 2, south is 4 and west is 6.
                        The points between them have odd numbers.
                      </p>
                    )}
                    {fittings(id).includes('arrow') && (
                      <p>
                        North is 0 at the top. One quarter turn takes you east to 1, then south to 2
                        and west to 3.
                      </p>
                    )}
                    <p>
                      Use numbers 1 to {panel.actions.length} or the named controls. H gives a hint.
                      U undoes a move.
                    </p>
                    <p>
                      A gold repair takes {steps(par)} without hints or undo. Reset to try again.
                      The book remembers your best result.
                    </p>
                  </details>
                </>
              )}
            </div>
            <div className="ff-note">
              {id === 5 && (
                <p>
                  Title on the order ·{' '}
                  <bdi dir="rtl" lang="ar">
                    قَلَمٌ
                  </bdi>{' '}
                  · A pen
                </p>
              )}
              {c.best[id] && !done && !c.reading && (
                <button onClick={() => send('post')}>
                  {filed(outcome) ? 'Read note again' : 'Read the note'}
                </button>
              )}
              <p>{job.issue}</p>
              <Word id={seals[id].word} />
              <p>
                {resolved} of {faults.length} fixed · {Object.keys(c.gold).length} gold · {paired}{' '}
                paired with crew · {notes} notes filed
              </p>
              <small>
                One workshop bolt for the first fix. Your crew recovers its role one beat sooner on
                this job, up to two beats with training.
              </small>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
