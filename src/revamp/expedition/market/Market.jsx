import { useState, useMemo, useEffect, useRef } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { useSettings } from '../../shell/settings.js';
import { stopWord } from '../../shell/sound.js';
import { seasons, worlds } from '../routes.js';
import { directions } from '../walk.js';
import { connectFieldPad } from '../fieldPad.js';
import { Listen, Token } from '../FieldWords.jsx';
import { Tile } from '../quarters/Tasks.jsx';
import { memories } from '../quarters/memories.js';
import { points, bearing, cell, X, Y, stationAt, steps } from './plans.js';
import { market, instruction, register } from './year.js';
import Workshop, { Arabic } from './Workshop.jsx';
import Stalls, { strideMs } from './Stalls.jsx';
import './market.css';

const bridges = ['West', 'Middle', 'East'];
const location = (i) => (i >= 5 && i <= 7 ? bridges[i - 5] + ' bridge · ' + (i - 4) : points[i]);
function Line({ text, meaning }) {
  return (
    <div className="ym-card">
      <Arabic key={text.ar} text={text.ar} />
      {meaning && <p>{text.en}</p>}
    </div>
  );
}
function Year({ m, send, disabled, book, show }) {
  return (
    <div className="ym-year">
      <div className="ym-seasons">
        {seasons.map((season, i) => (
          <span
            key={season}
            className={m.bits & (1 << i) ? 'ym-done' : ''}
            aria-current={i === m.s ? 'date' : undefined}
          >
            {season}
            <small>{m.bits & (1 << i) ? 'Open' : i === m.s ? 'Today' : '·'}</small>
          </span>
        ))}
      </div>
      <div className="ex-actions">
        <button onClick={() => send('season')} disabled={disabled}>
          Rest {m.days} {m.days === 1 ? 'day' : 'days'} until {seasons[(m.s + 1) % 4]}
        </button>
        <button aria-expanded={book} onClick={() => show(!book)}>
          {book ? 'Close stamps' : 'My stamps'}
        </button>
        <button disabled={disabled} onClick={() => send('leave')}>
          Back to quarter
        </button>
      </div>
      <small>
        {m.board.restored
          ? 'All three crossings stay wide, even in winter.'
          : 'Finish all four jobs in ' +
            m.world.cluster +
            ' to widen every bridge. Unfinished jobs keep until next year.'}
      </small>
    </div>
  );
}
function Ledger({ st, m, go }) {
  const { finished, discovered, cleared, read } = register(st);
  const [c, change] = useState(m.c);
  return (
    <div className="ym-ledger">
      <h3>Market stamps</h3>
      <p>
        {finished.length}/48 seasonal jobs · {discovered.length}/300 hidden finds
      </p>
      <small>
        First tries without help · {cleared.length} jobs and {read.length} finds.
      </small>
      <label>
        Region{' '}
        <select value={c} aria-label="Region of stamps" onChange={(e) => change(+e.target.value)}>
          {worlds
            .filter((w) => w.id % 25 === 0)
            .map((w) => (
              <option key={w.c} value={w.c}>
                {w.cluster}
              </option>
            ))}
        </select>
      </label>
      <p>
        {seasons.filter((_, i) => finished.includes(4 * c + i)).join(' · ') ||
          'Seasonal workshop stamps will appear here.'}
      </p>
      <div className="ym-atlas">
        {worlds.slice(c * 25, c * 25 + 25).map((w) => (
          <button key={w.id} disabled={m.id === w.id} onClick={() => go(w.sites[0])}>
            {discovered.includes(w.id) ? (
              <Tile world={w} />
            ) : (
              <span aria-label="Still hidden">{(w.id % 25) + 1}</span>
            )}
            <small>{memories[w.id].name}</small>
          </button>
        ))}
      </div>
      <small>
        Choose a town to plan a journey. A stamp appears here when you answer its bridge clue.
      </small>
    </div>
  );
}
const sign = (m, i, help) => (help ? m.board.stations[i].name : points[i]);
function Card({ m, send, aim, busy, act, showHint, wrong }) {
  const { order, data, here, job, plates, board } = m;
  const i = here?.id ?? -1,
    clue = data.clue;
  const step = job.stage;
  const help = clue ? data.help : !!(job.help & (1 << step));
  const done = clue ? data.found : step === 3;
  const [showHelp, choose] = useState(false);
  const translate = done || showHelp;
  const puzzle = !clue && i === 1 && step === 2;
  const [showCall, unfold] = useState(false);
  function read() {
    if (!help && !done) send('help');
    choose(!showHelp);
  }
  return (
    <div className="ym-message">
      <div className="ex-kicker">
        {clue ? m.picture.host + ' · ' + m.picture.name : m.today.season + ' · ' + m.world.cluster}
      </div>
      <h3>{clue ? 'A word under the bridge' : order.title}</h3>
      {clue ? (
        <Line text={m.find} meaning={translate} />
      ) : (
        <>
          {step === 0 || showCall ? <Line text={order.call} meaning={translate} /> : null}
          {step > 0 && <Line text={order.lines[step - 1]} meaning={translate} />}
        </>
      )}
      <div className="ex-actions ym-marks">
        {!done && (
          <button className="ex-link" aria-pressed={showHelp} onClick={read} disabled={busy}>
            {showHelp ? 'Hide English' : 'Read in English'}
          </button>
        )}
        {!clue && step > 0 && (
          <button className="ex-link" onClick={() => unfold(!showCall)}>
            {showCall ? 'Fold order' : 'Original order'}
          </button>
        )}
        {!done && !puzzle && (
          <button className="ex-link" disabled={busy} onClick={showHint}>
            Point it out
          </button>
        )}
      </div>
      {wrong && (
        <p className="ym-correction" role="status">
          {wrong}
        </p>
      )}
      {done ? (
        clue ? (
          <>
            <div className="ym-found">
              <Tile world={m.world} large />
              <Token id={m.picture.word} show />
              <Listen id={m.picture.word} />
            </div>
            <p>{m.picture.firstVisit}</p>
            <small>Stamped at {location(5 + plates.right)} · One sample collected.</small>
            <p>{m.picture.reply}</p>
            <button onClick={() => send('clue', false)} disabled={busy}>
              Seasonal job
            </button>
          </>
        ) : (
          <>
            <p>
              {board.restored
                ? 'The last carpenters are home. All three bridges are wide in every town in ' +
                  m.world.cluster +
                  '.'
                : 'One more crossing paid for. The carpenters will widen the bridges when they have all four stamps.'}
            </p>
            <small>One travel fare earned · {m.today.season} stamp</small>
            <div className="ex-actions">
              {!data.found && (
                <button onClick={() => send('clue', true)} disabled={busy}>
                  Find the hidden word
                </button>
              )}
              <button onClick={() => send('season')} disabled={busy}>
                Rest until {seasons[(m.s + 1) % 4]} · {m.days}d
              </button>
            </div>
          </>
        )
      ) : clue ? (
        <>
          <p>Which word fits? Walk to its bridge, then show the keeper.</p>
          <div className="ym-choices">
            {plates.words.map((id, k) => (
              <div key={id}>
                <button
                  data-stop={5 + k}
                  disabled={busy}
                  aria-pressed={i === 5 + k}
                  onClick={() => aim(board.stations[k + 5].n)}
                >
                  <small>
                    {k + 1} · {bridges[k]}
                  </small>
                  <Token id={id} show={showHelp || !!(data.miss & (1 << k))} />
                </button>
                <Listen id={id} />
              </div>
            ))}
          </div>
          {i >= 5 && i <= 7 && (
            <button data-act="find" className="primary ym-go" onClick={act} disabled={busy}>
              Show the keeper · {bridges[i - 5]}
            </button>
          )}
        </>
      ) : puzzle ? (
        <Workshop m={m} send={send} help={showHelp} />
      ) : (
        <>
          <p>
            {step === 2
              ? 'Both supplies are here. Take them to the tall workshop.'
              : step === 1
                ? 'One more supply. Where will you ask next?'
                : 'Which stall should we visit first? Read the signs and choose a stall.'}
          </p>
          {i >= 0 && i < 5 && step < 2 && (
            <button data-act="take" className="primary ym-go" onClick={act} disabled={busy}>
              Ask here · {points[i]}
            </button>
          )}
          <div className="ym-stops">
            {(step === 2 ? [1] : [0, 2, 4, 3]).map((k) => (
              <button
                key={k}
                data-stop={k}
                disabled={busy}
                aria-pressed={i === k}
                onClick={() => aim(board.stations[k].n)}
              >
                <small>
                  {sign(m, k, showHelp)}
                  {step >= 1 && order.stations[0] === k ? ' · Collected' : ''}
                </small>
                <Arabic text={m.names[k]} block={false} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Market({ st, change, go }) {
  const m = useMemo(() => market(st), [st]),
    { job, data, here, board, order, pos } = m;
  const { reducedMotion: slow } = useSettings();
  const root = useRef(null),
    card = useRef(null),
    land = useRef(null);
  const [walk, set] = useState(null),
    [face, look] = useState('up'),
    [locate, point] = useState(-1),
    [book, show] = useState(false);
  const [note, tell] = useState(''),
    [wrong, explain] = useState('');
  const motion = useMemo(() => walk || { dir: face }, [walk, face]);
  const busy = !!walk;
  useEffect(() => connectFieldPad(root.current), []);
  useEffect(() => () => stopWord(), []);
  const narrow = () => window.innerWidth <= 810;
  function focus(node) {
    node?.focus({ preventScroll: true });
    if (narrow()) node?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function send(act, value) {
    if (walk && !['move', 'help'].includes(act)) return;
    stopWord();
    const next = change(instruction(m, act, value));
    if (!next) return;
    if (act !== 'help') {
      point(-1);
      tell('');
      explain('');
    }
    if (['clue', 'season'].includes(act)) {
      show(false);
      look('up');
      focus(act === 'season' ? land.current : card.current);
    }
    if (act === 'find' || act === 'take' || act === 'lever') {
      const now = market(next);
      if (act === 'find' && !now.data.found)
        explain(
          'That word means ' +
            WORDS[m.plates.words[here.id - 5]].en +
            '. The keeper remembers something else. Try another bridge.'
        );
      else if (act === 'take' && now.job.stage === job.stage) {
        explain(
          here.name +
            ' · ' +
            (job.stage && here.id === order.stations[0]
              ? 'You already have their share.'
              : 'They have no parcel for you just yet.') +
            ' Read the order again.'
        );
      }
      if (act !== 'lever' || now.job.stage === 3) focus(card.current);
      else if (narrow())
        card.current
          ?.querySelector('.ym-machine')
          ?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }
  function inspect() {
    if (busy) return;
    if (book) {
      show(false);
      focus(card.current);
      return;
    }
    const i = here?.id;
    if (data.clue && i >= 5 && i <= 7 && !data.found) send('find');
    else if (!data.clue && i < 5 && job.stage < 2) send('take');
    else
      focus(
        card.current?.querySelector(
          '.ym-machine button:not(:disabled),[data-stop]:not(:disabled),.ym-message button:not(:disabled)'
        ) || card.current
      );
  }
  function arrive(n, dir, scroll) {
    set(null);
    look(stationAt(board, n) ? 'up' : dir);
    send('move', n);
    if (scroll && stationAt(board, n)) focus(card.current);
  }
  useEffect(() => {
    if (!walk) return;
    const timer = setTimeout(
      () => {
        const { to, rest, start } = walk;
        if (!rest.length) {
          arrive(to, bearing(walk.at, to), walk.scroll);
          return;
        }
        const now = performance.now();
        set({
          ...walk,
          at: to,
          to: rest[0],
          rest: rest.slice(1),
          start: Math.max(start + strideMs, now - 16),
        });
      },
      Math.max(0, walk.start + strideMs - performance.now())
    );
    return () => clearTimeout(timer);
  });
  function stop() {
    if (walk) arrive(walk.at, bearing(walk.at, walk.to), false);
  }
  function aim(n, byHand = false) {
    if (busy) return;
    const path = steps(board, pos, n);
    if (!path) {
      tell('Try the paving, the doorway or one of the three bridges.');
      return;
    }
    if (!path.length) {
      focus(card.current);
      return;
    }
    const dir = bearing(pos, path[0]);
    tell('');
    explain('');
    show(false);
    if (slow) {
      arrive(n, dir, !byHand);
      return;
    }
    const now = performance.now();
    if (!byHand) focus(land.current);
    set({
      at: pos,
      to: path[0],
      rest: path.slice(1),
      start: now,
      began: now,
      scroll: !byHand,
      goal: n,
      manual: byHand,
    });
  }
  function stride(d) {
    if (walk && (!walk.manual || walk.rest.length > 0)) return;
    const n = walk ? walk.to : pos,
      to = cell(X(n) + d.dx, Y(n) + d.dy);
    if (!board.open.has(to)) {
      tell('The path ends here. Try a turn.');
      return;
    }
    if (walk) set({ ...walk, rest: [to], goal: to });
    else aim(to, true);
  }
  useEffect(() => {
    const handle = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('select,input') || book) return;
      const d = directions.find((d) => d.keys.includes(e.code));
      if (!d && e.code !== 'KeyE') return;
      e.preventDefault();
      e.stopPropagation();
      if (d) stride(d);
      else if (!e.repeat) inspect();
    };
    window.addEventListener('keydown', handle, true);
    return () => window.removeEventListener('keydown', handle, true);
  });
  function guide() {
    const i = data.clue ? 5 + m.plates.right : order.stations[job.stage];
    send('help');
    point(i);
    tell('Follow the marker to ' + location(i).toLowerCase() + '.');
    focus(land.current);
  }
  const dest = walk && stationAt(board, walk.goal);
  const name = here
    ? here.id < 5 && here.id !== 1 && !data.clue && job.stage < 2
      ? points[here.id]
      : here.id < 5
        ? here.name
        : location(here.id)
    : 'Paving';
  const boardHelp =
    note ||
    (walk
      ? (dest ? 'Walking to ' + location(dest.id).toLowerCase() + ' · ' : '') +
        (walk.rest.length + 1) +
        ' steps left'
      : 'Tap a place or use arrows or WASD. Choose E at your destination. A visit by itself never counts as an answer.');
  return (
    <div className="ef-world ym-market" ref={root} tabIndex={-1}>
      <section className="ef-land" ref={land} tabIndex={-1}>
        <p className="ef-controller">Controller · Stick to walk, A to interact, Y to browse.</p>
        <div className="ef-caption">
          <h3>{board.title}</h3>
          <small>
            {m.picture.name} · {m.today.weather}
          </small>
        </div>
        <Stalls market={m} motion={motion} slow={slow} locate={locate} aim={aim} />
        <div className="ef-controls">
          <div className="ex-pad" role="group" aria-label="Market directions">
            {directions.map((d) => (
              <button
                key={d.name}
                aria-label={'Step ' + d.name.toLowerCase()}
                onClick={() => stride(d)}
              >
                {d.icon}
              </button>
            ))}
          </div>
          <div>
            <div className="ef-where">{walk ? 'Walking' : name}</div>
            <div className="ex-actions">
              {busy ? (
                <button onClick={stop}>Stop here</button>
              ) : (
                <button
                  className="primary"
                  onClick={() => {
                    show(false);
                    inspect();
                  }}
                >
                  Interact (E)
                </button>
              )}
              <select
                aria-label="Walk around the market"
                disabled={busy}
                value=""
                onChange={(e) => aim(board.stations[+e.target.value].n)}
              >
                <option value="" disabled>
                  Walk to…
                </option>
                {board.stations.map((p) => (
                  <option key={p.id} value={p.id}>
                    {location(p.id)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <p className="ef-hint" role="status">
          {boardHelp}
        </p>
        <Year m={m} send={send} disabled={busy} book={book} show={show} />
      </section>
      <section className="ex-side ef-card" ref={card} tabIndex={-1}>
        <div className="ef-tabs">
          {[false, true].map((v) => (
            <button
              key={String(v)}
              disabled={busy}
              aria-pressed={!book && data.clue === v}
              onClick={() => {
                show(false);
                if (v !== data.clue) send('clue', v);
              }}
            >
              {v ? 'Hidden word' : 'Seasonal job'}
            </button>
          ))}
        </div>
        {book ? (
          <Ledger st={st} m={m} go={go} />
        ) : (
          <Card
            key={[m.k, data.clue, job.stage, data.found].join('.')}
            m={m}
            send={send}
            aim={aim}
            busy={busy}
            act={inspect}
            showHint={guide}
            wrong={wrong}
          />
        )}
        <div className="ym-return">
          <button className="ex-link" onClick={() => focus(land.current)}>
            See the street
          </button>
        </div>
      </section>
    </div>
  );
}
