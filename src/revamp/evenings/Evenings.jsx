import { useEffect, useRef, useState } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { readLook } from '../shell/looks.js';
import { eveningPlaces } from '../story/rooftops.js';
import { books, library } from './catalogue.js';
import { blank, loadLog, saveLog, validId } from './log.js';
import {
  regions,
  shelves,
  attempt,
  spoken,
  progress,
  openTo,
  action,
  invitation,
  isDone,
  nextDoor,
} from './play.js';
import { castArt, paint } from './art/twilight.js';
import * as oasis from './art/twilight.js';
import * as gallery from './art/gallery.js';
import * as yard from './art/yard.js';
const backdrop = { OAS: oasis, LIB: gallery, MKT: yard };
const inSentence = (name) => name.replace(/^The /, 'the ');
const privateNotes = (book) => book.id === 'EVE-LIB-15';
import './dusk.css';

const Arabic = ({ children, ...props }) => (
  <div dir="rtl" lang="ar" {...props}>
    {children}
  </div>
);
const Key = ({ children, first, ...props }) => (
  <button type="button" data-nav="" data-nav-first={first ? '' : undefined} {...props}>
    {children}
  </button>
);
function Painting({ book, morning }) {
  const ref = useRef(null);
  useEffect(() => {
    const { composition, scene } = backdrop[book.world];
    const info = composition(book.number, morning, readLook().row),
      paper = scene(info);
    const canvas = ref.current;
    let live = true;
    paint(canvas, paper, null, info.seats);
    castArt()
      .then((art) => {
        if (live) paint(canvas, paper, art, info.seats);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [book, morning]);
  return (
    <canvas
      ref={ref}
      width="352"
      height="144"
      role="img"
      aria-label={
        morning
          ? privateNotes(book)
            ? 'A morning alone with the register'
            : 'Sitting with ' + book.listener + ' in the morning'
          : 'An evening with ' + book.teller + ' in the ' + regions[book.world].name
      }
    />
  );
}
function Invitation({ log, visit, world, chooseWorld, earned }) {
  const [shelf, showShelf] = useState(false);
  const book = invitation(log.files, log.current, world);
  const file = log.files[book.id];
  const local = books.filter((b) => b.world === world);
  const done = local.filter((b) => isDone(log.files[b.id])).length;
  const trail = isDone(file) && local.find((b) => !openTo(log.files, b.id));
  const [filter, setFilter] = useState('All');
  const choices = local.filter(
    (b) =>
      filter === 'All' ||
      (filter === 'Retold'
        ? isDone(log.files[b.id])
        : filter === 'In the streets'
          ? eveningPlaces[b.id]
          : openTo(log.files, b.id) && !isDone(log.files[b.id]))
  );
  return (
    <>
      <Painting book={book} morning={file?.page === 8} />
      <section className="ev-paper">
        <div className="ev-kicker">
          {regions[world].name} · {done} of {local.length} retold
        </div>
        <h2>{book.title}</h2>
        <p>
          {privateNotes(book)
            ? 'Latif tells the story. Keep the morning for your own notes.'
            : book.teller === book.listener
              ? book.teller + ' tells the story. Come back with an answer in the morning.'
              : book.teller +
                ' tells the story. In the morning, tell it to ' +
                inSentence(book.listener) +
                '.'}
        </p>
        <p>{book.aim}</p>
        {trail && <p>Another story is waiting. {eveningPlaces[trail.id].clue}</p>}
        <div className="ev-actions">
          <Key first className="ev-primary" onClick={() => visit(book.id)}>
            {file
              ? isDone(file)
                ? 'Read again'
                : 'Continue · ' + progress(file, book)
              : 'Sit with ' + inSentence(book.teller)}
          </Key>
          <Key aria-expanded={shelf} onClick={() => showShelf(!shelf)}>
            {shelf ? 'Close the shelf' : 'Choose a story'}
          </Key>
        </div>
        {shelf && (
          <div className="ev-shelf">
            {earned.length > 1 && (
              <div className="ev-actions" role="group" aria-label="Reached worlds">
                {earned.map((code) => (
                  <Key
                    key={code}
                    aria-pressed={code === world}
                    onClick={() => {
                      chooseWorld(code);
                      setFilter('All');
                    }}
                  >
                    {regions[code].name} ·{' '}
                    {books.filter((b) => b.world === code && isDone(log.files[b.id])).length}/
                    {books.filter((b) => b.world === code).length}
                  </Key>
                ))}
              </div>
            )}
            <div className="ev-actions">
              {['All', 'Unfinished', 'In the streets', 'Retold'].map((name) => (
                <Key key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
                  {name}
                </Key>
              ))}
            </div>
            {!choices.length && <p>No stories here yet.</p>}
            <div className="ev-grid">
              {choices.map((b) =>
                openTo(log.files, b.id) ? (
                  <Key key={b.id} onClick={() => visit(b.id)}>
                    <strong>{b.title}</strong>
                    <small>
                      {b.teller} to {b.listener} · {progress(log.files[b.id], b)}
                    </small>
                  </Key>
                ) : (
                  <article key={b.id}>
                    <strong>{b.title}</strong>
                    <small>{eveningPlaces[b.id].clue}</small>
                  </article>
                )
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function Words({ book }) {
  return (
    <div className="ev-words">
      {book.words.map((w) => (
        <div key={w.ar}>
          <Arabic>{w.ar}</Arabic>
          <small>
            {w.read} · {w.en}
          </small>
        </div>
      ))}
    </div>
  );
}
function Reading({ file, book, send }) {
  const [n, setN] = useState(file.page);
  const [at, step] = useState(null);
  const [meaning, show] = useState(false);
  const [words, toggle] = useState(false);
  const line = book.pages[n],
    parts = line.ar.split(' ');
  function turn(delta) {
    if (delta > 0 && file.page === n) send('next');
    setN(Math.min(7, n + delta));
    step(null);
    show(false);
  }
  return (
    <>
      <div className="ev-kicker">
        {book.teller} · {n + 1} of 8
      </div>
      <Arabic className="ev-read" aria-live="polite">
        {parts.map((s, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            {at === i ? <mark>{s}</mark> : s}
          </span>
        ))}
      </Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
      {at !== null && (
        <div className="ev-feature" role="status">
          <span lang="ar" dir="rtl">
            {parts[at]}
          </span>
          <small>
            Word {at + 1} of {parts.length}
          </small>
        </div>
      )}
      <div className="ev-actions">
        <Key first className="ev-primary" onClick={() => turn(1)}>
          {n === 7
            ? privateNotes(book)
              ? 'Open your notebook'
              : book.teller === book.listener
                ? 'Answer ' + inSentence(book.listener)
                : 'Retell to ' + inSentence(book.listener)
            : 'Next line'}
        </Key>
        <Key disabled={n === 0} onClick={() => turn(-1)}>
          Previous
        </Key>
        <Key
          aria-pressed={meaning}
          onClick={() => {
            if (!meaning && n === file.page) send('help');
            show(!meaning);
          }}
        >
          Meaning
        </Key>
      </div>
      <div className="ev-actions">
        <Key onClick={() => step(at === null ? 0 : at + 1 === parts.length ? null : at + 1)}>
          {at === null ? 'Word by word' : at + 1 === parts.length ? 'Whole line' : 'Next word'}
        </Key>
        {at !== null && (
          <Key disabled={!at} onClick={() => step(at - 1)}>
            Previous word
          </Key>
        )}
        <Key aria-expanded={words} onClick={() => toggle(!words)}>
          Three words
        </Key>
      </div>
      {words && <Words book={book} />}
    </>
  );
}
function Transcript({ book, retold = false }) {
  const [meaning, show] = useState(false);
  return (
    <section className="ev-script">
      <div className="ev-actions">
        <h3>
          {retold
            ? privateNotes(book)
              ? 'Your three notes'
              : 'What you told ' + book.listener
            : book.teller + '’s story'}
        </h3>
        <Key aria-pressed={meaning} onClick={() => show(!meaning)}>
          Show English
        </Key>
      </div>
      {(retold ? book.turns : book.pages).map((line) => (
        <div key={line.ar}>
          {retold && (
            <>
              <Arabic>{line.question.ar}</Arabic>
              {meaning && <p className="ev-gloss">{line.question.en}</p>}
            </>
          )}
          <Arabic>{line.ar}</Arabic>
          {meaning && <p className="ev-gloss">{line.en}</p>}
        </div>
      ))}
      {retold && book.proof && <Citation book={book} meaning={meaning} />}
      <Words book={book} />
    </section>
  );
}
function Slate({ book, file, send, practice }) {
  const [typed, write] = useState(false);
  const [answer, setAnswer] = useState('');
  const [meaning, show] = useState(false);
  const [model, note] = useState(false);
  const [repair, setRepair] = useState('');
  const [prior, read] = useState(false);
  const [piece, step] = useState(null);
  const { turn, slate } = file;
  const prompt = book.turns[turn],
    speech = prompt.question.ar.split(' ');
  const input = useRef(null),
    area = useRef(null);
  useEffect(() => {
    if (typed) input.current.focus();
    else if (practice) area.current.querySelector('button:not([disabled])')?.focus();
  }, [typed, practice]);
  function focus() {
    requestAnimationFrame(() => {
      const first = area.current?.querySelector('button:not([disabled])');
      first?.focus({ preventScroll: true });
    });
  }
  function tell() {
    const v = typed ? answer : undefined;
    const result = attempt(prompt, slate, v);
    send('answer', v);
    if (!result.ok) {
      setRepair(result.message);
      if (typed) input.current?.focus();
      else focus();
    }
  }
  const ready = typed ? answer.trim().length > 0 : slate.length === 3;
  return (
    <>
      <div className="ev-kicker">
        {practice ? 'Practice' : 'Morning'} ·{' '}
        {privateNotes(book)
          ? 'Private note ' + (Math.floor(turn / 2) + 1) + ' of 3'
          : book.listener}{' '}
        · {turn + 1} of 6
      </div>
      <Arabic aria-live="polite" className="ev-request">
        {speech.map((word, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            {i === piece ? <mark>{word}</mark> : word}
          </span>
        ))}
      </Arabic>
      {meaning && <p className="ev-gloss">{prompt.question.en}</p>}
      {prompt.task && <p>{prompt.task}</p>}
      {meaning && <p className="ev-gloss">Your reply · {prompt.en}</p>}
      {model && (
        <div className="ev-feature">
          <small>Notebook</small>
          <Arabic>{prompt.ar}</Arabic>
        </div>
      )}
      {repair && (
        <p className="ev-message" role="status">
          {repair}
        </p>
      )}
      {typed ? (
        <>
          <label>
            Write the notebook line. Vowels are optional.
            <input
              ref={input}
              lang="ar"
              dir="rtl"
              value={answer}
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              maxLength={190}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.repeat && !e.nativeEvent.isComposing && ready) {
                  e.preventDefault();
                  tell();
                }
              }}
            />
          </label>
        </>
      ) : (
        <>
          <div className="ev-slate" aria-live="polite">
            <small>{slate.length} / 3</small>
            {slate ? (
              <Arabic>{spoken(prompt, slate)}</Arabic>
            ) : (
              <span>Pick three pieces in order.</span>
            )}
          </div>
          <div ref={area} className="ev-pieces" dir="rtl">
            {prompt.order.map((k, i) => (
              <Key
                lang="ar"
                key={k}
                first={slate.length < 3 && i === prompt.order.findIndex((d) => !slate.includes(d))}
                disabled={slate.includes(k) || slate.length === 3}
                aria-pressed={slate.includes(k)}
                onClick={() => {
                  send('tile', k);
                  if (slate.length === 2)
                    requestAnimationFrame(() =>
                      area.current?.nextElementSibling
                        ?.querySelector('button')
                        ?.focus({ preventScroll: true })
                    );
                  else focus();
                }}
              >
                {prompt.choices[k]}
              </Key>
            ))}
          </div>
        </>
      )}
      <div className="ev-actions">
        <Key first={slate.length === 3} className="ev-primary" disabled={!ready} onClick={tell}>
          {privateNotes(book)
            ? 'Keep this line'
            : book.teller === book.listener
              ? 'Answer ' + inSentence(book.listener)
              : 'Tell ' + inSentence(book.listener)}
        </Key>
        {!typed && (
          <Key
            disabled={!slate}
            onClick={() => {
              send('undo');
              focus();
            }}
          >
            Undo
          </Key>
        )}
        <Key onClick={() => write(!typed)}>{typed ? 'Use pieces' : 'Type instead'}</Key>
      </div>
      <div className="ev-actions">
        <Key
          aria-pressed={meaning}
          onClick={() => {
            if (!meaning) send('help');
            show(!meaning);
          }}
        >
          Meaning
        </Key>
        <Key
          onClick={() => step(piece === null ? 0 : piece + 1 === speech.length ? null : piece + 1)}
        >
          {piece === null
            ? 'Word by word'
            : piece + 1 === speech.length
              ? 'Whole question'
              : 'Next word'}
        </Key>
        <Key
          aria-pressed={model}
          onClick={() => {
            if (!model) send('help');
            note(!model);
          }}
        >
          Notebook line
        </Key>
        <Key
          aria-expanded={prior}
          onClick={() => {
            if (!prior) send('help');
            read(!prior);
          }}
        >
          Read the story
        </Key>
      </div>
      {prior && (
        <>
          <p>{book.aim}</p>
          {turn > 0 && (
            <div className="ev-before">
              <small>Last line</small>
              <Arabic>{book.turns[turn - 1].ar}</Arabic>
            </div>
          )}
          <Transcript book={book} />
        </>
      )}
    </>
  );
}
function Evidence({ book, send, practice = false }) {
  const [meaning, show] = useState(false);
  const [keyWords, point] = useState(false);
  const [miss, mark] = useState(null);
  const [at, step] = useState(null);
  const { goal, page, quote, options, note, right, heading } = book.proof;
  const { claims } = note;
  const lines = claims || book.pages;
  const [source, showSource] = useState(false);
  const words = note.question.split(' ');
  const reminder = useRef(null),
    tools = useRef(null);
  const help = (active, change) => {
    if (!active) send('help');
    change(!active);
  };
  useEffect(() => {
    if (practice)
      reminder.current?.closest('.ev-paper')?.querySelector('[data-nav-first]')?.focus();
  }, [practice]);
  function choose(i) {
    if (i === right) {
      send('prove', i);
      return;
    }
    mark(i);
    // Keep the hint and keyboard focus together, including on a narrow display.
    tools.current?.querySelector('button')?.focus();
    reminder.current?.scrollIntoView?.({ block: 'start' });
  }
  return (
    <>
      <div ref={reminder} className="ev-kicker">
        {heading} · {book.teller}’s story
      </div>
      <p>
        {claims
          ? 'Choose what you can fairly say. ' + book.aim
          : 'Choose the line that answers the question.'}
      </p>
      <Arabic aria-live="polite" className="ev-request">
        {words.map((word, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            {i === at ? <mark>{word}</mark> : word}
          </span>
        ))}
      </Arabic>
      {meaning && <p className="ev-gloss">{goal}</p>}
      <div ref={tools} className="ev-actions">
        <Key aria-pressed={meaning} onClick={() => help(meaning, show)}>
          Meaning
        </Key>
        <Key aria-pressed={keyWords} onClick={() => help(keyWords, point)}>
          Key words
        </Key>
        {claims && (
          <Key aria-expanded={source} onClick={() => help(source, showSource)}>
            Read the source
          </Key>
        )}
        <Key onClick={() => step(at === null ? 0 : at === words.length - 1 ? null : at + 1)}>
          {at === null ? 'Word by word' : at === words.length - 1 ? 'Whole question' : 'Next word'}
        </Key>
      </div>
      {keyWords && (
        <div className="ev-feature">
          <small>Look for</small>
          <Arabic>{quote}</Arabic>
        </div>
      )}
      {source && (
        <section className="ev-before">
          <small>
            Line {page + 1} · {book.teller}
          </small>
          <Arabic>{book.pages[page].ar}</Arabic>
          {meaning && <p className="ev-gloss">{book.pages[page].en}</p>}
        </section>
      )}
      {miss !== null && (
        <p role="status" className="ev-message">
          {claims ? (
            'Reconsider report ' + (options.indexOf(miss) + 1) + '. ' + note.repairs[miss - 1]
          ) : (
            <>
              Line {miss + 1} gives another detail.{' '}
              {keyWords ? 'Try the line with these words.' : 'Try again or look for the key words.'}
            </>
          )}
        </p>
      )}
      {options.map((i, k) => (
        <Key first={!k} className="ev-end" key={i} onClick={() => choose(i)}>
          <small>{claims ? 'Report ' + (k + 1) : 'Line ' + (i + 1)}</small>
          <Arabic>{lines[i].ar}</Arabic>
          {meaning && <small>{lines[i].en}</small>}
        </Key>
      ))}
    </>
  );
}
function Citation({ book, meaning }) {
  const { page, quote, note } = book.proof;
  return (
    <div className="ev-before">
      {note.claims && (
        <>
          <small>Your account</small>
          <Arabic>{note.claims[0].ar}</Arabic>
          {meaning && <p className="ev-gloss">{note.claims[0].en}</p>}
        </>
      )}
      <small>Marked in your notebook · Line {page + 1}</small>
      <Arabic>{quote}</Arabic>
      {meaning && <p className="ev-gloss">{book.pages[page].en}</p>}
      <Arabic>{note.ar}</Arabic>
      {meaning && <p className="ev-gloss">{note.en}</p>}
    </div>
  );
}
function Goodbye({ book, send }) {
  const [meaning, show] = useState(false);
  const [retold, showRetold] = useState(false);
  return (
    <>
      {book.proof && <Citation book={book} meaning={meaning} />}
      {privateNotes(book) ? (
        <div className="ev-kicker">One last entry. Choose how to leave the page.</div>
      ) : (
        <>
          <div className="ev-kicker">One last thing for {book.listener}</div>
          <p>Choose your last words. {book.listener} will remember.</p>
        </>
      )}
      {book.endings.map((line, i) => (
        <Key first={!i} className="ev-end" key={line.ar} onClick={() => send('end', i)}>
          <Arabic>{line.ar}</Arabic>
          {meaning && <small>{line.en}</small>}
        </Key>
      ))}
      <div className="ev-actions">
        <Key
          aria-pressed={meaning}
          onClick={() => {
            if (!meaning) send('help');
            show(!meaning);
          }}
        >
          Meaning
        </Key>
        <Key aria-expanded={retold} onClick={() => showRetold(!retold)}>
          Your retelling
        </Key>
      </div>
      {retold && <Transcript book={book} retold />}
    </>
  );
}
function Remember({ book, file, practice, shelf, pair, visit }) {
  const [meaning, show] = useState(false);
  const [page, setPage] = useState('');
  const line = book.endings[file.ending];
  return (
    <>
      <div className="ev-kicker">You</div>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
      <div className="ev-kicker">{privateNotes(book) ? 'In your notebook' : book.listener}</div>
      <Arabic>{line.reply}</Arabic>
      {meaning && <p className="ev-gloss">{line.meaning}</p>}
      <p role="status">{line.consequence}</p>
      <div className="ev-actions">
        <Key first className="ev-primary" onClick={shelf}>
          Another evening
        </Key>
        <Key aria-pressed={meaning} onClick={() => show(!meaning)}>
          Meaning
        </Key>
        <Key onClick={practice}>Practise retelling</Key>
      </div>
      <div className="ev-actions">
        {['Read the story', 'Your retelling'].map((t) => (
          <Key key={t} aria-expanded={page === t} onClick={() => setPage(page === t ? '' : t)}>
            {t}
          </Key>
        ))}
      </div>
      {page && <Transcript key={page} book={book} retold={page === 'Your retelling'} />}
      {pair && (
        <aside className="ev-script">
          {pair.news ? (
            <>
              <small>
                {privateNotes(pair.book)
                  ? 'From your private notes'
                  : 'Since you told ' + pair.book.listener}
              </small>
              <Arabic>{pair.news.ar}</Arabic>
              {meaning && <p className="ev-gloss">{pair.news.en}</p>}
            </>
          ) : (
            <small>Finish the other half of this pair to see what changes in both stories.</small>
          )}
          {pair.clue ? (
            <p>{pair.clue}</p>
          ) : (
            <div className="ev-actions">
              <Key onClick={() => visit(pair.book.id)}>
                {pair.news ? 'Revisit' : 'Next door'} · {pair.book.title}
              </Key>
            </div>
          )}
        </aside>
      )}
    </>
  );
}

// A second telling is practice. Leave the first ending and the learner's history intact.
function Rehearsal({ book, finish }) {
  const [copy, set] = useState(() => action(blank(), { type: 'street', value: book.id }));
  const file = { ...copy.files[book.id], page: 8 };
  const send = (type, value) => {
    const next = action({ ...copy, files: { [book.id]: file } }, { type, value });
    if (next.files[book.id].turn === 6 && (!book.proof || next.files[book.id].proven)) finish();
    else set(next);
  };
  if (file.turn === 6) return <Evidence book={book} send={send} practice />;
  return (
    <>
      <Slate key={file.turn} book={book} file={file} send={send} practice />
    </>
  );
}
export default function Evenings({ opening, placeId, entry, onClose, onSection }) {
  const root = useRef(null);
  const [log, setLog] = useState(() => loadLog());
  const { earned, local } = shelves(opening, placeId, log.files);
  const [arrival] = useState(() =>
    validId(entry) && earned.includes(library[entry].world) ? entry : null
  );
  const [world, chooseWorld] = useState(
    () => library[arrival]?.world || local || library[log.current]?.world || 'OAS'
  );
  const [id, setId] = useState(arrival);
  const [practice, rehearse] = useState(false);
  const current = useRef(log);
  const book = library[id],
    file = log.files[id];
  function send(type, value) {
    const old = current.current,
      next = action(old, { type, value });
    if (next === old) return;
    if (old.locked || !saveLog(next, old)) next.locked = true;
    current.current = next;
    setLog(next);
  }
  useEffect(() => {
    if (arrival) send('street', arrival);
  }, [arrival]);
  function visit(value) {
    if (value && !openTo(current.current.files, value)) return;
    rehearse(false);
    if (value) {
      chooseWorld(library[value].world);
      send('visit', value);
    }
    setId(value);
    onSection?.(value || undefined);
  }
  const shelf = () => visit(null);
  const back = practice ? () => rehearse(false) : book ? shelf : onClose;
  useNavKeys(root, {
    onBack: back,
    onKey: (e, el) => {
      if (e.key === 'Tab') {
        const all = Array.from(root.current.querySelectorAll('button:enabled,input:enabled'));
        const at = all.indexOf(document.activeElement);
        if (at < 0 || (e.shiftKey ? at === 0 : at === all.length - 1)) {
          e.preventDefault();
          (e.shiftKey ? all.at(-1) : all[0])?.focus();
        }
        return true;
      }
      if (el?.closest('.ev-pieces') && ['ArrowRight', 'ArrowLeft'].includes(e.code)) {
        e.preventDefault();
        const keys = Array.from(el.parentElement.querySelectorAll('button:enabled'));
        keys[
          (keys.indexOf(el) + (e.code === 'ArrowLeft' ? 1 : -1) + keys.length) % keys.length
        ]?.focus();
        return true;
      }
    },
  });
  const phase = !book
    ? 'shelf'
    : practice
      ? 'practice'
      : isDone(file)
        ? 'memory'
        : file?.page < 8
          ? 'read'
          : 'tell';
  const step = phase === 'tell' ? (file?.proven ? 7 : file?.turn) : null;
  useEffect(() => {
    root.current.scrollTop = 0;
    root.current.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [id, phase, step]);
  return (
    <div ref={root} className="ev-room" role="region" aria-label="Evening stories">
      <div className="ev-bound">
        <header>
          <Key onClick={back}>
            {practice ? 'Leave practice' : book ? 'Stories' : 'Back to game'}
          </Key>
          <h2>{book ? book.title : 'Evening stories'}</h2>
          {book && <Key onClick={onClose}>Close</Key>}
        </header>
        {log.locked && (
          <p className="ev-message" role="alert">
            This notebook has changed or cannot be saved. Your earlier copy is safe. Progress here
            lasts until you close the stories.
          </p>
        )}
        {!book ? (
          <Invitation
            log={log}
            visit={visit}
            world={world}
            chooseWorld={chooseWorld}
            earned={earned}
          />
        ) : (
          file && (
            <>
              <Painting book={book} morning={file.page === 8} />
              <section className="ev-paper" key={id}>
                {practice ? (
                  <Rehearsal book={book} finish={() => rehearse(false)} />
                ) : isDone(file) ? (
                  <Remember
                    pair={nextDoor(id, log.files)}
                    visit={visit}
                    book={book}
                    file={file}
                    practice={() => rehearse(true)}
                    shelf={shelf}
                  />
                ) : file.page < 8 ? (
                  <Reading book={book} file={file} send={send} />
                ) : file.turn < 6 ? (
                  <Slate key={file.turn} book={book} file={file} send={send} />
                ) : book.proof && !file.proven ? (
                  <Evidence book={book} send={send} />
                ) : (
                  <Goodbye book={book} send={send} />
                )}
              </section>
            </>
          )
        )}
      </div>
    </div>
  );
}
