import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useRef, useState } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { mix, compareWritten } from '../study/text.js';
import { Arabic, Key } from './Leaf.jsx';
import { firstEpisode, recapDue, longPages } from './serialLog.js';
import { firstDifference, seriesEvent } from './serial.js';

const position = (file) =>
  file.step < 3
    ? 'Page ' + (file.step + 1) + ' of 3'
    : file.step < 12
      ? 'Reply ' + (file.step - 2) + ' of 9'
      : recapDue(file)
        ? 'Summary ' + (file.summary + 1) + ' of 5'
        : 'Choose a keepsake';
const kept = (tale, file, n) => tale.nights[n]?.keepsakes[Number(file.marks[n])];

function Lines({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
    </>
  );
}
function Bookmark({ choice, meaning }) {
  return (
    <div className="ev-before">
      <small>Your keepsake{meaning ? ' · ' + choice.en : ''}</small>
      <Arabic>{choice.after}</Arabic>
      {meaning && <p className="ev-gloss">{choice.meaning}</p>}
    </div>
  );
}
function ReadingAid({ line, meaning, label, children, small = false }) {
  const [at, setAt] = useState(-1);
  const words = line.ar.split(' ');
  return (
    <>
      <Arabic className={small ? 'ev-request' : 'ev-read'}>
        {words.map((word, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            {at === i ? <mark>{word}</mark> : word}
          </span>
        ))}
      </Arabic>
      {!small && <ReadingGuide row={line} />}
      {at >= 0 && (
        <small aria-live="polite">
          Word {at + 1} of {words.length}
        </small>
      )}
      {meaning && <p className="ev-gloss">{line.en}</p>}
      <div className="ev-actions">
        {children}
        {label}
        {at >= 0 && <Key onClick={() => setAt(at - 1)}>Previous word</Key>}
        <Key onClick={() => setAt(at === words.length - 1 ? -1 : at + 1)}>
          {at === -1 ? 'Word by word' : at === words.length - 1 ? 'Whole line' : 'Next word'}
        </Key>
      </div>
    </>
  );
}

function Evening({ tale, book, file, meaning, label, send, open }) {
  const [earlier, move] = useState(null),
    i = earlier ?? file.step;
  const clue = kept(tale, file, file.marks.length - 1);
  const predict =
    tale.Forecast && i === 1 && file.step === 1 && (!tale.askOn || tale.askOn(book.number));
  return (
    <>
      <div className="ev-kicker">
        Night {book.number} · {book.title} · {i + 1} of 3
      </div>
      {i === 0 && clue && <Bookmark choice={clue} meaning={meaning} />}
      <ReadingAid key={i} line={book.pages[i]} meaning={meaning} label={label}>
        {!predict && (
          <Key
            first
            className="ev-primary"
            onClick={() => {
              if (i === file.step) {
                move(null);
                send('read');
              } else move(i + 1);
            }}
          >
            {i < 2 ? 'Next page' : 'Where were we?'}
          </Key>
        )}
        {i > 0 && <Key onClick={() => move(i - 1)}>Previous</Key>}
      </ReadingAid>
      {predict && <tale.Forecast file={file} book={book} send={send} meaning={meaning} />}
      {tale.Receipt && i === 2 && <tale.Receipt file={file} book={book} meaning={meaning} />}
      {tale.pilot && book.number === 1 && (
        <Key onClick={() => open('long')}>Read the extended first night</Key>
      )}
    </>
  );
}

function Trace({ evidence, meaning, children }) {
  const [show, reveal] = useState(false);
  return (
    <>
      <Key aria-expanded={show} onClick={() => reveal(!show)}>
        {children}
      </Key>
      {show &&
        evidence.map(({ citation, line }) => (
          <div className="ev-before" key={citation}>
            <small>{citation}</small>
            <Lines line={line} meaning={meaning} />
          </div>
        ))}
    </>
  );
}
function Respond({ tale, book, file, meaning, label, send, typed, setTyped }) {
  const summary = recapDue(file),
    i = summary ? file.summary : file.step - 3;
  const step = summary ? book.recap[i] : book.questions[i];
  const Editor = summary ? 'textarea' : 'input';
  const passage = summary ? null : (step.source?.line ?? book.pages[step.page]);
  const answer = summary ? step.ar : step.answer;
  const cards = summary ? mix(book.recap.slice(i), book.id + ':catchup' + i) : step.choices;
  const [text, setText] = useState(''),
    [wrong, report] = useState(false),
    [show, source] = useState(false),
    [help, model] = useState(false);
  const top = useRef(null),
    field = useRef(null);
  useEffect(() => {
    if (typed) field.current?.focus({ preventScroll: true });
  }, [typed]);
  const submit = (value) => {
    if (!['exact', 'letters'].includes(compareWritten(value, answer))) {
      report(true);
      top.current?.scrollIntoView?.({ block: 'start' });
    }
    send(summary ? 'recap' : 'reply', value);
  };
  return (
    <>
      <div ref={top} className="ev-kicker">
        Night {book.number} · {summary ? 'A late listener' : (step.task ?? 'Where were we?')} ·{' '}
        {position(file)}
      </div>
      {summary ? (
        <>
          <p>
            Help a late listener catch up on nights {book.number - 5} to {book.number}. Rebuild the
            five lines in order.
          </p>
          {i > 0 && (
            <div className="ev-before">
              <small>Last line</small>
              <Lines line={book.recap[i - 1]} meaning={meaning} />
            </div>
          )}
          <p>
            {i === 0
              ? 'How did these six nights begin?'
              : i === 4
                ? 'How did this part end?'
                : 'What comes next?'}
          </p>
          <div className="ev-actions">
            {label}
            <Key aria-expanded={show} onClick={() => source(!show)}>
              Your summary
            </Key>
          </div>
          <Trace evidence={step.evidence} meaning={meaning}>
            Look back at the story
          </Trace>
          {show && (
            <div className="ev-before">
              {i === 0 ? (
                <p>Your first line will go here.</p>
              ) : (
                book.recap
                  .slice(0, i)
                  .map((row, j) => <Lines key={j} line={row} meaning={meaning} />)
              )}
            </div>
          )}
        </>
      ) : (
        <>
          <ReadingAid small line={step} meaning={meaning} label={label}>
            <Key aria-expanded={show} onClick={() => source(!show)}>
              {book.teller}’s words
            </Key>
          </ReadingAid>
          {show && (
            <div className="ev-before">
              <small>
                {step.source && 'Night ' + step.source.night + ' · '}Page {step.page + 1}
              </small>
              <Lines line={passage} meaning={meaning} />
              {step.evidence && (
                <Trace evidence={step.evidence} meaning={meaning}>
                  {step.traceLabel ?? 'In the extended reading'}
                </Trace>
              )}
            </div>
          )}
        </>
      )}
      {tale.Ledger && <tale.Ledger file={file} meaning={meaning} task={step.task ?? 'Summary'} />}
      {wrong && (
        <div className="ev-message" role="status">
          {typed ? 'Check word ' + firstDifference(text, answer) + ' against the notebook. ' : ''}
          {summary ? 'Look for the next event after the one you placed.' : step.hint}
        </div>
      )}
      {help && (
        <div className="ev-before">
          <small>Notebook line</small>
          <Lines line={summary ? step : cards.find((q) => q.ar === answer)} meaning={meaning} />
        </div>
      )}
      {typed ? (
        <>
          <label>
            Write the notebook line. Vowels are optional.
            <Editor
              rows={summary ? 4 : undefined}
              lang="ar"
              dir="rtl"
              ref={field}
              maxLength={420}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                report(false);
              }}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.repeat && !e.nativeEvent.isComposing && text.trim()) {
                  e.preventDefault();
                  submit(text);
                }
              }}
            />
          </label>
          <Key disabled={!text.trim()} className="ev-primary" onClick={() => submit(text)}>
            Keep this line
          </Key>
        </>
      ) : (
        <div className="ev-cards">
          {cards.map((choice, j) => (
            <Key first={j === 0} key={j} className="ev-end" onClick={() => submit(choice.ar)}>
              <Arabic>{choice.ar}</Arabic>
              {meaning && <small>{choice.en}</small>}
            </Key>
          ))}
        </div>
      )}
      <div className="ev-actions">
        <Key
          onClick={() => {
            report(false);
            setTyped(!typed);
          }}
        >
          {typed ? 'Choose instead' : 'Type instead'}
        </Key>
        <Key aria-expanded={help} onClick={() => model(!help)}>
          Notebook line
        </Key>
      </div>
    </>
  );
}

function Keepsake({ book, meaning, label, send, finish }) {
  return (
    <>
      <div className="ev-kicker">
        Night {book.number} · {book.title}
      </div>
      <h3>
        {book.number === 24
          ? 'How will you end ' + book.teller + '’s story?'
          : 'What will you keep until tomorrow?'}
      </h3>
      <p>
        {book.number === 24
          ? 'You can visit this ending again.'
          : 'Your choice stays in the notebook and returns on the next night.'}
      </p>
      <div className="ev-cards">
        {book.keepsakes.map((mark, j) => (
          <Key
            key={j}
            first={!j}
            className="ev-end"
            onClick={() => {
              send('choose', j);
              finish();
            }}
          >
            <Arabic>{mark.ar}</Arabic>
            {meaning && <small>{mark.en}</small>}
          </Key>
        ))}
      </div>
      <div className="ev-actions">{label}</div>
    </>
  );
}

function LongBook({ tale, file, label, meaning, open, send }) {
  const { pilot } = tale;
  const at = file.long;
  const [index, show] = useState(false);
  const page = pilot.paragraphs[at],
    chapter = pilot.chapters[page?.chapter];
  return (
    <>
      <div className="ev-kicker">
        Extended first night ·{' '}
        {page ? 'Passage ' + (at + 1) + ' of ' + longPages : 'End of the reading'}
      </div>
      {page ? (
        <>
          <h3>
            {page.chapter + 1} · {chapter.title}
          </h3>
          <ReadingAid key={at} label={label} meaning={meaning} line={page}>
            <Key first className="ev-primary" onClick={() => send('page', at + 1)}>
              {at === longPages - 1
                ? 'Close the chapter'
                : page.line + 1 === chapter.length
                  ? 'Next chapter'
                  : 'Next passage'}
            </Key>
            {at > 0 && <Key onClick={() => send('page', at - 1)}>Previous passage</Key>}
          </ReadingAid>
        </>
      ) : (
        <>
          <p>
            Jaddah has asked you to keep two promises in mind. The nine replies belong to the
            shorter first reading.
          </p>
          <Key
            first
            className="ev-primary"
            onClick={() => open(file.marks.length ? 'overview' : 'play')}
          >
            {file.marks.length ? 'Return to the tale' : 'Return to the first night'}
          </Key>
          <Key onClick={() => send('page', longPages - 1)}>Last passage</Key>
        </>
      )}
      <div className="ev-actions">
        <Key aria-expanded={index} onClick={() => show(!index)}>
          Chapters
        </Key>
        {page && (
          <Key onClick={() => open(file.marks.length ? 'overview' : 'play')}>
            {file.marks.length ? 'Return to the tale' : 'Return to the first night'}
          </Key>
        )}
      </div>
      {index && (
        <>
          <small>
            Choosing a chapter moves your bookmark. The shorter reading keeps its own place.
          </small>
          <div className="ev-grid">
            {pilot.chapters.map((ch, i) => (
              <Key
                key={i}
                aria-pressed={i === page?.chapter}
                onClick={() => {
                  show(false);
                  send('page', ch.start);
                }}
              >
                {i + 1} · {ch.title}
                <small>Passage {ch.start + 1}</small>
              </Key>
            ))}
          </div>
        </>
      )}
    </>
  );
}

function Review({ tale, file, n, meaning, label, open }) {
  const book = tale.nights[n],
    [what, set] = useState('Reading');
  return (
    <>
      <div className="ev-kicker">
        Night {book.number} · {book.title}
      </div>
      <Bookmark choice={kept(tale, file, n)} meaning={meaning} />
      {tale.Receipt && <tale.Receipt file={file} book={book} meaning={meaning} />}
      <div className="ev-actions">
        {['Reading', 'Replies', ...(book.recap ? ['Summary'] : [])].map((name, i) => (
          <Key key={name} first={i === 0} aria-pressed={what === name} onClick={() => set(name)}>
            {name}
          </Key>
        ))}
        {label}
      </div>
      <div className="ev-script">
        {what === 'Replies'
          ? book.questions.map((q, i) => (
              <div key={i}>
                <Lines line={q} meaning={meaning} />
                <div className="ev-before">
                  <Lines line={q.choices.find((c) => q.answer === c.ar)} meaning={meaning} />
                </div>
              </div>
            ))
          : (what === 'Reading' ? book.pages : book.recap).map((page, i) => (
              <div key={i}>
                <Lines line={page} meaning={meaning} />
              </div>
            ))}
      </div>
      <Key onClick={() => open('overview')}>Back to the tale</Key>
    </>
  );
}

function Overview({ tale, file, open, meaning, label, review }) {
  const n = file.marks.length,
    book = tale.nights[n];
  return (
    <>
      <div className="ev-kicker">
        {tale.hosts ?? tale.nights[0].teller} · {n} of 24 nights retold
      </div>
      {book ? (
        <>
          <h3>
            {book.number} · {book.title}
          </h3>
          {n === 0 && file.step === 0 && <p>{tale.intro}</p>}
          <Key first className="ev-primary" onClick={() => open('play')}>
            {file.step === 0
              ? 'Start night ' + book.number
              : 'Continue night ' + book.number + ' · ' + position(file)}
          </Key>
        </>
      ) : (
        <>
          <h3>{tale.closing}</h3>
          <Bookmark choice={kept(tale, file, 23)} meaning={meaning} />
          <div className="ev-actions">
            <Key first className="ev-primary" onClick={() => review(23)}>
              Return to the last night
            </Key>
            {label}
          </div>
        </>
      )}
      {tale.Ledger && <tale.Ledger file={file} meaning={meaning} label={book ? label : null} />}
      {tale.MatchingLink && <tale.MatchingLink file={file} open={open} />}
      {tale.pilot && (
        <Key onClick={() => open('long')}>
          {file.long === 0
            ? 'Extended first night · 8 chapters'
            : file.long === longPages
              ? 'Extended first night · Last page'
              : 'Extended first night · Passage ' + (file.long + 1)}
        </Key>
      )}
      {n === 0 ? (
        tale.pilot && (
          <small>
            The extended version has its own bookmark. You can move between both versions of the
            same night.
          </small>
        )
      ) : (
        <>
          <h3>Your nights</h3>
          <div className="ev-grid">
            {Array.from({ length: n }, (_, j) => {
              const i = n - 1 - j,
                earlier = tale.nights[i];
              return (
                <Key key={i} onClick={() => review(i)}>
                  <strong>
                    {i + 1} · {earlier.title}
                  </strong>
                  <small>
                    {kept(tale, file, i).en}
                    {earlier.recap ? ' · Summary' : ''}
                  </small>
                </Key>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

export default function Serial({ tale, title, log, commit, onClose, leave, leaveLabel, Painting }) {
  const { id, nights } = tale;
  const root = useRef(null),
    file = log.series?.[id] ?? firstEpisode();
  const [view, setView] = useState('overview'),
    [selected, select] = useState(0),
    [meaning, show] = useState(false),
    [typed, setTyped] = useState(false);
  const n = file.marks.length,
    book =
      nights[
        view === 'matching'
          ? tale.desk(file)
          : view === 'long'
            ? 0
            : view === 'review'
              ? selected
              : view === 'finish'
                ? n - 1
                : Math.min(23, n)
      ];
  const current =
    view === 'matching' ||
    (view === 'play' && file.step >= 3) ||
    view === 'finish' ||
    (view === 'overview' && n === 24);
  const step =
    view === 'matching'
      ? (file.packed ??
        file.written ??
        file.mapped ??
        file.jobs ??
        file.sorted ??
        file.sent ??
        file.lined ??
        file.filed ??
        file.scheduled ??
        file.located ??
        file.restored ??
        file.settled ??
        file.orders?.length ??
        file.checked ??
        file.called ??
        file.served ??
        file.linked ??
        file.traced ??
        file.assigned ??
        file.hung ??
        file.heard ??
        file.labelled ??
        file.bench ??
        file.guests ??
        file.initials ??
        file.testimony ??
        file.versions ??
        file.routes ??
        file.handoffs ??
        file.mail ??
        file.seasons ??
        file.guidance ??
        file.gestures ??
        file.bridges ??
        file.bowls ??
        file.motions ??
        file.postmarks ??
        file.soundings ??
        file.crossings ??
        file.statements ??
        file.claims ??
        file.requests ??
        file.rulings ??
        file.plots ??
        file.honours ??
        file.findings ??
        0)
      : view === 'long'
        ? file.long
        : view === 'play'
          ? file.step +
            '-' +
            file.summary +
            (file.turned
              ? '-pass'
              : file.flipped
                ? '-back'
                : file.pivot
                  ? '-turn'
                  : file.asked
                    ? '-asked'
                    : '')
          : view === 'review'
            ? selected
            : n;
  const send = (type, value) => commit((old) => seriesEvent(old, { type, value }, nights, id));
  const open = (next) => {
    if (next !== 'overview' && !log.series?.[id]) send('begin');
    setView(next);
  };
  const review = (i) => {
    select(i);
    open('review');
  };
  const back = view === 'overview' ? leave : () => open('overview');
  useNavKeys(root, {
    onBack: back,
    onKey: (e) => {
      if (e.key !== 'Tab') return;
      const keys = Array.from(
        root.current.querySelectorAll('button:enabled,input:enabled,textarea:enabled')
      );
      const i = keys.indexOf(document.activeElement);
      if (i < 0 || (e.shiftKey ? i === 0 : i === keys.length - 1)) {
        e.preventDefault();
        (e.shiftKey ? keys.at(-1) : keys[0])?.focus();
      }
      return true;
    },
  });
  useEffect(() => {
    root.current.scrollTop = 0;
    const field =
      root.current.querySelector('input,textarea') ||
      root.current.querySelector('[data-nav-first]');
    field?.focus({ preventScroll: true });
  }, [step, view]);
  const label = (
    <Key aria-pressed={meaning} onClick={() => show(!meaning)}>
      Meaning
    </Key>
  );
  const props = { tale, book, file, send, meaning, label, open };
  return (
    <div ref={root} role="region" className="ev-room" aria-label={book.teller + '’s long tale'}>
      <div className="ev-bound">
        <header>
          <Key onClick={back}>
            {view === 'overview' ? (leaveLabel ?? 'Stories') : 'Your nights'}
          </Key>
          <h2>{title}</h2>
          <Key onClick={onClose}>Close</Key>
        </header>
        {log.locked && (
          <p className="ev-message" role="alert">
            This notebook cannot be saved. Progress lasts until you close the stories.
          </p>
        )}
        <Painting book={book} morning={current} artwork={tale.artwork} />
        <section className="ev-paper">
          {tale.Address && view !== 'matching' && <tale.Address book={book} current={current} />}
          {view === 'overview' ? (
            <Overview {...props} review={review} />
          ) : view === 'matching' ? (
            <tale.Matching
              key={step}
              file={file}
              open={open}
              commit={commit}
              label={label}
              meaning={meaning}
            />
          ) : view === 'review' ? (
            <Review {...props} n={selected} />
          ) : view === 'finish' ? (
            <>
              <div className="ev-kicker">
                Night {book.number} · {book.title}
              </div>
              <Bookmark choice={kept(tale, file, n - 1)} meaning={meaning} />
              <div className="ev-actions">
                <Key
                  first
                  className="ev-primary"
                  onClick={() => open(n === 24 ? 'overview' : 'play')}
                >
                  {n === 24 ? 'All 24 nights' : 'Start night ' + (n + 1)}
                </Key>
                {label}
                <Key onClick={() => review(n - 1)}>Your retelling</Key>
              </div>
              {tale.MatchingLink && n % (tale.interval ?? 6) === 0 && (
                <tale.MatchingLink file={file} open={open} />
              )}
            </>
          ) : view === 'long' ? (
            <LongBook {...props} />
          ) : file.step < 3 ? (
            <Evening key={file.step} {...props} />
          ) : file.step < 12 || recapDue(file) ? (
            <Respond {...props} key={step} typed={typed} setTyped={setTyped} />
          ) : (
            <Keepsake {...props} finish={() => open('finish')} />
          )}
        </section>
      </div>
    </div>
  );
}
