import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { useMenuPad } from '../vault/deckInput.js';
import { Action, Pair } from '../mumsRoad/Line.jsx';
import { Chamber } from './Chamber.jsx';
import { Moment, Receipt } from './Pages.jsx';
import { labels } from './sites.js';
import { stories } from './stories/index.js';
import { read, write, step, page } from './route.js';
import { ids, canOpen, done, after, roadsCount, ready } from './archive.js';
import { afterword, echoes, evidenceIndex } from './ledger.js';
import '../mumsRoad/lamp.css';
import './roads.css';

function Index({ s, open }) {
  return (
    <>
      <h3>Choose a road</h3>
      <p>Keep your place at each stop. Finished journeys stay open to read again.</p>
      {labels.map((label, i) => {
        const list = stories.filter((e) => e.road === i);
        return !list.length ? null : (
          <section key={label} className="mr-stack">
            <strong>{label}</strong>
            {list.map((e) => {
              const allowed = canOpen(s, e.id);
              return (
                <Action
                  data-story={e.id}
                  key={e.id}
                  disabled={!allowed}
                  first={e.id === s.active}
                  onClick={() => open(e.id)}
                >
                  {e.index + 1} · {e.world}
                  {allowed ? ' · ' + e.title : ' · Finish the stop before this one'}
                  {allowed && (
                    <span>
                      {done(s, e.id) ? 'Complete' : s.records[e.id] ? 'Resume' : e.action}
                    </span>
                  )}
                </Action>
              );
            })}
          </section>
        );
      })}
    </>
  );
}
function Kept({ s, p, show, open, help, browse, toggle }) {
  const memories = afterword(s, p.id),
    later = after(p.id);
  return (
    <>
      <div className="mr-row">
        <h3>Kept · {p.story.title}</h3>
        <Action aria-pressed={help} onClick={toggle}>
          {help ? 'Fold meaning' : 'Show meaning'}
        </Action>
      </div>
      <div className="mr-inset">
        <Pair row={p.order.ending} help={help} />
      </div>
      {memories?.length > 0 && (
        <div className="mr-stack" data-tail>
          {memories.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      )}
      <div className="mr-row">
        {later && (
          <Action primary first data-later onClick={() => open(later)}>
            Continue to {stories.find((e) => e.id === later).world}
          </Action>
        )}
        <Action first={!later} onClick={browse}>
          Choose a road
        </Action>
        <Action data-again onClick={() => show(0)}>
          Read from the start
        </Action>
      </div>
      <strong>Your six notes</strong>
      {p.story.parts.map((part, i) => (
        <div key={part.name} className="mr-inset">
          <Pair row={part.line} help={help} />
          <Action onClick={() => show(i * 8)}>Read {part.name}</Action>
        </div>
      ))}
    </>
  );
}
function Route({ opening, entry, onSection, onClose }) {
  const [load] = useState(() => read(entry));
  const [s, update] = useState(load.s),
    [warning, warn] = useState(load.locked);
  const [help, explain] = useState(!opening?.profile || opening.profile === 'beginner');
  const [shelf, browse] = useState(false),
    [review, show] = useState(null),
    [receipt, hold] = useState(null);
  const [room, expand] = useState(true);
  const [notice, tell] = useState(
    entry && ids.includes(entry) && !canOpen(load.s, entry)
      ? 'Finish the earlier job on that road first.'
      : ''
  );
  const shell = useRef(null),
    paper = useRef(null),
    head = useRef(s);
  const active = page(s),
    p = page(s, review),
    scene = receipt?.p || p;
  const { id, story, r } = p;
  const [history, recall] = useState(() => echoes(s.active, undefined, s.records[s.active]));
  const key = [id, p.at, r.trail.length, shelf, !!receipt, review].join('-');
  function enter(op, value) {
    const before = head.current,
      next = step(before, op, value, evidenceIndex(before.active, history));
    if (op !== 'go' && before === next) return;
    if (!load.locked) warn(!write(next));
    head.current = next;
    update(next);
    tell('');
    show(null);
    browse(false);
    if (op === 'go') {
      hold(null);
      recall(echoes(value, undefined, next.records[value]));
    } else if (op !== 'amend' && (op !== 'read' || p.job))
      hold({ p, op, value: op === 'write' ? null : value });
  }
  function go(id) {
    enter('go', id);
  }
  function home() {
    browse(false);
    show(null);
    hold(null);
  }
  function visit(k) {
    if (k * 8 > r.at) return;
    home();
    if (k * 8 < r.at) show(k * 8);
  }
  function back() {
    if (shelf || review != null || receipt) home();
    else onClose();
  }
  useNavKeys(shell, {
    onBack: back,
    onKey: (e) => {
      if (e.target?.matches?.('input,textarea,select')) {
        if (e.code === 'Escape') e.target.blur();
        return true;
      }
      return (
        e.target?.matches?.('button:not([data-nav]),summary') && ['Space', 'Enter'].includes(e.code)
      );
    },
  });
  useMenuPad(shell, true, back);
  useEffect(() => {
    onSection?.(id);
  }, [id, onSection]);
  useLayoutEffect(() => {
    shell.current.scrollTop = 0;
    paper.current.scrollTop = 0;
    const b =
      paper.current.querySelector('[data-nav-first]:enabled') ||
      paper.current.querySelector('[data-nav]:enabled');
    b?.focus({ preventScroll: true });
  }, [key]);
  const finished = done(s, id);
  return (
    <div role="dialog" aria-modal="true" className="screen-dim mr-wrap" aria-label="Three roads">
      <section className={'ppanel mr-panel tr-panel' + (room ? ' mr-wide' : '')} ref={shell}>
        <header>
          <strong>
            {labels[story.road]} · {story.world}
          </strong>
          <div className="mr-row">
            <Action className="mr-expand" onClick={() => expand(!room)}>
              {room ? 'Fold room' : 'Room'}
            </Action>
            <Action
              data-index
              onClick={() => {
                if (shelf) home();
                else browse(true);
              }}
            >
              {shelf ? 'Back to the job' : 'Roads · ' + roadsCount(s) + '/' + ids.length}
            </Action>
            <Action onClick={onClose}>Close</Action>
          </div>
        </header>
        {warning && (
          <p role="alert">This job cannot be saved here. You can keep going for this visit.</p>
        )}
        {notice && <p role="status">{notice}</p>}
        <div className="mr-room">
          <div className="mr-window">
            <Chamber p={scene} visit={visit} />
            <div className="tr-chips">
              {story.parts.map((part, j) => (
                <Action
                  key={j}
                  title={j * 8 <= r.at ? part.name : 'Later stop'}
                  data-stop={j}
                  aria-pressed={j === scene.k}
                  disabled={j * 8 > r.at}
                  onClick={() => visit(j)}
                >
                  {j + 1}
                </Action>
              ))}
              {(review != null || shelf) && (
                <Action primary data-home onClick={home}>
                  {finished ? 'Ending' : 'Back to work'}
                </Action>
              )}
            </div>
            <small className="tr-where">
              {story.title} · {story.parts[scene.k].name}
            </small>
            <small className="tr-where">Draft Arabic · Quiet captions · No timed answers</small>
          </div>
          <main ref={paper} className="mr-stack" key={key} data-roads={id} data-at={p.at}>
            {shelf ? (
              <Index s={s} open={go} />
            ) : (
              <>
                {history.length > 0 && p.at === 0 && (
                  <aside className="mr-inset">
                    <strong>What happened before</strong>
                    {history.map((e) => (
                      <p key={e.id}>{e.text}</p>
                    ))}
                  </aside>
                )}
                {p.at === 0 && (
                  <>
                    <strong>{story.title}</strong>
                    <p>{story.intro}</p>
                  </>
                )}
                {receipt ? (
                  <Receipt action={receipt} p={receipt.p} help={help} next={() => hold(null)} />
                ) : p.kind === 'end' ? (
                  <Kept
                    toggle={() => explain(!help)}
                    {...{ s, p, show, help }}
                    open={go}
                    browse={() => browse(true)}
                  />
                ) : (
                  <Moment
                    {...{ p, help }}
                    toggle={() => explain(!help)}
                    go={enter}
                    review={review != null}
                    next={() => show(review + 1 >= active.at ? null : review + 1)}
                    back={() => show(Math.max(0, review - 1))}
                  />
                )}
                {review == null && !receipt && p.at > 0 && p.kind !== 'end' && (
                  <div className="mr-row">
                    <Action data-review onClick={() => show(p.at - 1)}>
                      Look back
                    </Action>
                    <small>
                      {r.picks.length} replies · {Math.floor(r.at / 8)} notes
                    </small>
                  </div>
                )}
                <small className="tr-label">Draft Arabic · Quiet captions</small>
              </>
            )}
          </main>
        </div>
      </section>
    </div>
  );
}
export default function ThreeRoads(props) {
  return ready(props.opening) ? (
    <Route {...props} />
  ) : (
    <div className="screen-dim">
      <section className="ppanel confirm">
        <p>Bind the last page before setting out.</p>
        <Action onClick={props.onClose}>Close</Action>
      </section>
    </div>
  );
}
