import { Postscript } from './Postscript.jsx';
import { noteFor } from './correspondents.js';
import { useEffect, useLayoutEffect, useState, useRef } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { Line } from '../thread/Reading.jsx';
import { stopWord } from '../shell/sound.js';
import { books, unlocked, area } from './catalogue.js';
import { mainCount, loadLog, saveLog, act, pageAt, record, flag } from './log.js';
import { Evidence, Compose, Delivered, Quotation, Button } from './Message.jsx';
import { drawFile } from './drawing.js';
import { twists } from './paper.js';
import { onShelf, shelfStart } from './shelf.js';
import './reading.css';

function Window({ book, f }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const c = ref.current.getContext?.('2d');
    if (!c) return;
    drawFile(
      (x, y, w, h, ink) => {
        c.fillStyle = ink;
        c.fillRect(x, y, w, h);
      },
      book.scene,
      f.turn,
      f.chosen
    );
  }, [book.scene, f.turn, f.chosen]);
  return <canvas className="rr-window" aria-hidden="true" ref={ref} width="192" height="64" />;
}
function Shelf({ log, available, choose, history, backToStudy, shelf, setShelf }) {
  const { filter, query, district } = shelf;
  const { rows, districts, current, pages, count, offset } = onShelf(log, available, shelf);
  const update = (values) => setShelf({ ...shelf, page: 0, ...values });
  const jump = useRef(null);
  function move(page) {
    jump.current?.scrollIntoView?.({ block: 'start' });
    update({ page });
  }
  const featured = rows[0];
  const status = record(log);
  return (
    <>
      <div className="rr-row rr-intro">
        <div>
          <h2>The reading room</h2>
          <p>Someone has left you a note. Read the clues and write back in Arabic.</p>
        </div>
        <Button flat onClick={history}>
          My record
        </Button>
      </div>
      {featured && <Window book={featured} f={pageAt(log, featured).f} />}
      {available.length > 1 && (
        <div className="rr-row rr-follow">
          <nav className="rr-switch">
            {['All', 'Open', 'New', 'Kept'].map((s) => (
              <Button
                flat
                key={s}
                aria-pressed={filter === s}
                onClick={() => update({ filter: s })}
              >
                {s}
              </Button>
            ))}
          </nav>
          {districts.length > 1 && (
            <select
              data-nav
              className="rr-search"
              aria-label="Choose a district"
              value={district}
              onChange={(e) => update({ district: e.target.value })}
            >
              <option value="all">All districts</option>
              {districts.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.en}
                </option>
              ))}
            </select>
          )}
          {available.length > 4 && (
            <input
              className="rr-search"
              type="search"
              aria-label="Find a case"
              value={query}
              placeholder="Person, place or word"
              dir="auto"
              onChange={(e) => update({ query: e.target.value })}
            />
          )}
        </div>
      )}
      {!rows.length && (
        <p>
          No papers in this pile.{' '}
          <Button
            flat
            onClick={() => {
              setShelf(shelfStart);
            }}
          >
            Show all
          </Button>
        </p>
      )}
      <div ref={jump} className="rr-row rr-turn">
        {pages > 1 && (
          <Button flat disabled={!current} onClick={() => move(current - 1)}>
            Previous cases
          </Button>
        )}
        {count > 0 && (
          <small role="status">
            {offset + 1} to {offset + rows.length} of {count}
          </small>
        )}
        {pages > 1 && (
          <Button flat disabled={current + 1 === pages} onClick={() => move(current + 1)}>
            Next cases
          </Button>
        )}
      </div>
      <div className="rr-pile">
        {rows.map((b, j) => {
          const { f, phase } = pageAt(log, b);
          return (
            <article className="rr-cover" key={b.id}>
              <div className="rr-row">
                <div>
                  <small>
                    {area(b).en} · {b.person}
                  </small>
                  <h3>{b.title}</h3>
                </div>
                <Line ar={b.subject} />
              </div>
              {(!j || log.files[b.id]) && (
                <p>{f.chosen != null ? b.options[f.chosen][2] : b.brief}</p>
              )}
              <div className="rr-row">
                <Button first={!j} main={!j} data-file={b.id} onClick={() => choose(b.id)}>
                  {phase === 'closed'
                    ? 'Read again'
                    : f.chosen != null
                      ? 'Look closer'
                      : log.files[b.id]
                        ? 'Carry on'
                        : 'Take the case'}
                </Button>
                <small>
                  {f.flags.slice(0, mainCount(b)).filter((m) => m & flag.sent).length} of{' '}
                  {mainCount(b)} messages{b.find != null ? ' + a hidden paper' : ''}
                </small>
              </div>
            </article>
          );
        })}
      </div>
      {pages > 1 && (
        <nav aria-label="Browse more cases" className="rr-row">
          <Button flat disabled={!current} onClick={() => move(current - 1)}>
            Go back a page
          </Button>
          <Button flat disabled={current + 1 === pages} onClick={() => move(current + 1)}>
            More cases
          </Button>
        </nav>
      )}
      <footer className="rr-row">
        <Button flat onClick={backToStudy}>
          Practise at the long table
        </Button>
        <small>{status.sent} delivered</small>
      </footer>
    </>
  );
}
function MyRecord({ log, back }) {
  const s = record(log);
  const seconds = (ms) => Math.floor(ms / 100) / 10;
  return (
    <>
      <h2>My record</h2>
      <p>
        {s.sent} {s.sent === 1 ? 'message' : 'messages'} delivered · {s.cases}{' '}
        {s.cases === 1 ? 'decision' : 'decisions'} kept
      </p>
      <dl className="rr-stats">
        <dt>Clues solved on the first try without a meaning</dt>
        <dd>{s.readAlone}</dd>
        <dt>Replies typed on the first try without a tray or example</dt>
        <dd>{s.written}</dd>
        <dt>Replies made on the word tray</dt>
        <dd>{s.arranged}</dd>
        <dt>Messages with help or another try</dt>
        <dd>{s.assisted}</dd>
      </dl>
      <h3>First attempts at this desk</h3>
      <p>
        {seconds(s.read)} s reading · {seconds(s.write)} s composing
      </p>
      <p className="rr-note">
        These are small samples. They cover the first moments after opening a note and quick gaps
        between edits. Time in menus, retries and recordings is left out. The same message can
        appear in more than one row above.
      </p>
      <Button main first onClick={back}>
        Find another paper
      </Button>
    </>
  );
}
function Review({ page, back }) {
  const { f, book } = page;
  const [leaf, show] = useState(0);
  const l = book.letters[leaf];
  const options = book.options[f.chosen];
  return (
    <>
      {options && (
        <>
          <h3>{options[0]}</h3>
          <p>{options[1]}</p>
        </>
      )}
      <div className="rr-row">
        <h3>{l.title}</h3>
        <span>
          {leaf + 1} / {f.turn}
        </span>
      </div>
      {l.lines.map((line, i) => (
        <Quotation key={leaf + '-' + i} row={line} translate />
      ))}
      <div className="rr-by">Your message to {l.to}</div>
      <Quotation row={l.report} translate />
      <p>{l.result}</p>
      <div className="rr-row">
        <Button flat disabled={leaf === 0} onClick={() => show(leaf - 1)}>
          Earlier
        </Button>
        <Button flat onClick={back}>
          Find another case
        </Button>
        <Button main first disabled={leaf === f.turn - 1} onClick={() => show(leaf + 1)}>
          Later
        </Button>
      </div>
    </>
  );
}
function RecordChoice({ page, change }) {
  const { book } = page;
  return (
    <>
      <h3>{book.decision}</h3>
      <p>Choose what the neighbours will remember.</p>
      <div className="rr-answers">
        {book.options.map(([option], i) => (
          <Button first={!i} key={option} onClick={() => change('choose', i)}>
            {option}
          </Button>
        ))}
      </div>
    </>
  );
}
function Kept({ page, back, choose }) {
  const { book, f } = page;
  const [title, action] = book.options[f.chosen];
  const more = book.find === f.turn;
  return (
    <>
      <h3>{title}</h3>
      <p>{action}</p>
      {more && (
        <div className="rr-quote">
          <div className="rr-by">A little further</div>
          <p>{book.extra || 'The corner of a second paper is sticking out of the envelope.'}</p>
          <Button main first onClick={() => choose(book.id + '-extra')}>
            Unfold it
          </Button>
        </div>
      )}
      <div className="rr-row rr-follow">
        <Button main={!more} first={!more} onClick={back}>
          Find another case
        </Button>
        <Button flat onClick={() => choose(book.id + '-kept')}>
          Read the account
        </Button>
      </div>
    </>
  );
}
function Frame({ children, back, close, top, anchor }) {
  const pane = useRef(null);
  useNavKeys(pane, {
    onBack: back,
    onKey: (e) => {
      if (e.target?.matches?.('input,textarea,select,audio,[contenteditable]')) {
        if (e.code === 'Escape') e.target.blur();
        return true;
      }
      if (e.target?.closest?.('.own-voice,.letter-tray')) return e.code !== 'Escape';
      return false;
    },
  });
  useLayoutEffect(() => {
    pane.current.scrollTop = 0;
    (
      pane.current.querySelector('[data-nav-first]:not(:disabled)') ||
      pane.current.querySelector('h2,h3')
    )?.focus?.({ preventScroll: true });
  }, [anchor]);
  return (
    <div role="dialog" aria-modal="true" aria-label="The reading room" className="rr-veil">
      <section className="ppanel rr-sheet" ref={pane}>
        <header className="rr-row">
          {top ? (
            <span className="rr-by">Messages</span>
          ) : (
            <Button flat onClick={back}>
              All papers
            </Button>
          )}
          <Button flat onClick={close}>
            Close
          </Button>
        </header>
        {children}
      </section>
    </div>
  );
}
export default function Room({ opening, onClose, onSection, onActivity, entry, sound }) {
  const [log, setLog] = useState(() => loadLog());
  const [shelf, setShelf] = useState(shelfStart);
  const state = useRef(log);
  const [warning, warn] = useState(false);
  const [mode, style] = useState('type');
  const [reading, choose] = useState(entry || 'all');
  const available = books.filter((b) => unlocked(b, opening.facts));
  const code = reading.replace(/-(kept|extra)$/, '');
  const book = available.find((b) => b.id === code);
  const page = book && pageAt(log, book);
  const lead = book && noteFor(book.id, log, opening.facts);
  const { f, l, phase } = page || {};
  const showKept = f?.chosen != null && (!l || reading.endsWith('-kept'));
  const showEnd =
    f?.chosen != null &&
    !showKept &&
    book.find === f.turn &&
    !reading.endsWith('-extra') &&
    !f.open;
  const top = !book && reading !== 'record';
  function go(key) {
    style('type');
    choose(key);
    onSection?.(key);
    sound?.shot?.('page');
  }
  const back = () => (top ? onClose() : go('all'));
  useEffect(() => () => stopWord(), []);
  function change(action, value, ms) {
    const next = act(state.current, book.id, f.turn, action, value, ms);
    if (next === state.current) return;
    if (action === 'next') style('type');
    if (!warning && !saveLog(next)) warn(true);
    state.current = next;
    setLog(next);
    if (action === 'open' || (action === 'next' && next.files[book.id].turn < book.letters.length))
      sound?.shot?.('page');
    if (
      action === 'choose' ||
      (action === 'next' && next.files[book.id].turn === book.letters.length)
    )
      go(book.id);
  }
  const anchor =
    reading +
    '-' +
    (f?.turn ?? 0) +
    '-' +
    (phase === 'ask' ? 'read' : phase) +
    '-' +
    String(f?.chosen);
  return (
    <Frame close={onClose} back={back} top={top} anchor={anchor}>
      {warning && (
        <p role="alert">
          This copy could not save. Your earlier papers are safe. Return to the last saved copy
          before continuing in another tab.
        </p>
      )}
      {log.locked ? (
        <p role="alert">
          This copy of the reading room cannot read your papers. The saved copy has been left alone.
        </p>
      ) : reading === 'record' ? (
        <MyRecord log={log} back={back} />
      ) : !book ? (
        <Shelf
          shelf={shelf}
          setShelf={setShelf}
          log={log}
          available={available}
          choose={go}
          history={() => go('record')}
          backToStudy={() => onActivity?.('study')}
        />
      ) : (
        <div className="rr-file" key={book.id}>
          <div className="rr-row rr-head">
            <h2>{book.title}</h2>
            <Line ar={book.subject} />
          </div>
          {(!l || !f.open || phase === 'result' || showEnd) && <Window book={book} f={f} />}
          {showKept && reading.endsWith('-kept') ? (
            <Review page={page} back={back} />
          ) : showEnd || showKept ? (
            <>
              {lead && <Postscript lead={lead} />}
              <Kept page={page} back={back} choose={go} />
            </>
          ) : phase === 'decision' ? (
            <RecordChoice page={page} change={change} />
          ) : (
            <div key={f.turn}>
              <div className="rr-meta">
                <span>
                  {f.turn === book.find
                    ? 'Hidden paper'
                    : 'Note ' + (f.turn + 1) + ' / ' + mainCount(book)}
                </span>
                <span>{twists[l.twist]}</span>
              </div>
              <h3>{l.title}</h3>
              {f.turn === 0 && !f.open && <p>{book.brief}</p>}
              {f.turn === 0 && !f.open && lead && <Postscript lead={lead} />}
              {phase === 'compose' ? (
                <Compose page={page} change={change} style={mode} onStyle={style} />
              ) : phase === 'result' ? (
                <Delivered page={page} change={change} />
              ) : (
                <Evidence page={page} change={change} />
              )}
            </div>
          )}
        </div>
      )}
    </Frame>
  );
}
