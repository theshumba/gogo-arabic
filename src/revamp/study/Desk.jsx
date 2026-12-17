import { noteMilestones, deskMilestones } from '../progress/trades.js';
import { useEffect, useRef, useState } from 'react';
import { store } from '../../store/store.js';
import { setOpeningProfile, answerOpeningWord } from '../../store/slices/openingSlice.js';
import { modes, skills, profiles, readStart, fromOpening, saveStart } from './starting.js';
import {
  shelves,
  groups,
  cards,
  byId,
  voiced,
  forMode,
  initialBook,
  nextUnseen,
  canonical,
} from './shelf.js';
import {
  loadStudy,
  saveStudy,
  bookmark,
  taskKey,
  accounting,
  dueList,
  newSitting,
  chooseSitting,
  sittingCard,
  advanceSitting,
  record,
} from './progress.js';
import { quiet } from '../shell/sound.js';
import { worldOf } from '../atlas.js';
import Starting from './Starting.jsx';
import Paths from './paths/Paths.jsx';
import Practice, { Arabic } from './Practice.jsx';
import './study.css';

function Shelf({ book, setBook, progress, open }) {
  const [group, setGroup] = useState(book.group);
  const [q, query] = useState('');
  const [page, turn] = useState(0);
  const [english, show] = useState(false);
  const [onlySpoken, filter] = useState(false);
  const search = canonical(q.toLowerCase(), false);
  const items = book.items.filter(
    (c) =>
      (!onlySpoken || c.voice) &&
      (!search || canonical(c.ar + ' ' + c.en.toLowerCase(), false).includes(search))
  );
  const visible = items.slice(page * 6, page * 6 + 6);
  function change(id) {
    setBook(id);
    turn(0);
    query('');
    filter(false);
  }
  return (
    <>
      <h3>Choose a shelf</h3>
      <div className="study-prefs">
        <label>
          Collection
          <select
            aria-label="Collection"
            value={group}
            onChange={(e) => {
              const g = e.target.value;
              setGroup(g);
              change(shelves.find((b) => b.group === g).id);
            }}
          >
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label>
          Book
          <select aria-label="Book" value={book.id} onChange={(e) => change(e.target.value)}>
            {shelves
              .filter((b) => b.group === group)
              .map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title}
                </option>
              ))}
          </select>
        </label>
        <label>
          Find a word
          <input
            type="search"
            value={q}
            dir="auto"
            onChange={(e) => {
              query(e.target.value);
              turn(0);
            }}
          />
        </label>
        <label className="desk-check">
          <input
            type="checkbox"
            checked={onlySpoken}
            onChange={(e) => {
              filter(e.target.checked);
              turn(0);
            }}
          />
          Only with a recording
        </label>
      </div>
      <div className="desk-line">
        <span>{items.length} entries in view</span>
        <button className="desk-inline" onClick={() => show(!english)}>
          {english ? 'Hide meanings' : 'Show meanings'}
        </button>
      </div>
      {visible.map((c) => (
        <div key={c.uid} className="study-index">
          <div>
            <Arabic ar={c.ar} large={false} />
            {english && <p>{c.en}</p>}
          </div>
          <div className="desk-actions">
            {modes.map((m) => (
              <button
                key={m}
                className="pbtn"
                disabled={m === 'listen' && (!c.voice || quiet())}
                onClick={() => open(m, c, true)}
              >
                {skills[m][0]}
                {progress.seen[taskKey(m, c)] ? ' ·' : ''}
              </button>
            ))}
          </div>
        </div>
      ))}
      {items.length > 6 && (
        <div className="desk-line">
          <button className="pbtn" disabled={!page} onClick={() => turn(page - 1)}>
            Previous
          </button>
          <span>
            {page + 1} / {Math.ceil(items.length / 6)}
          </span>
          <button
            className="pbtn"
            disabled={page * 6 + 6 >= items.length}
            onClick={() => turn(page + 1)}
          >
            Next six
          </button>
        </div>
      )}
    </>
  );
}

function Samples({ progress, startSample, continueSample }) {
  return (
    <>
      <h3>Find a comfortable starting point</h3>
      <p>
        Try up to ten short questions in a skill. Two misses bring one easier finish. Leave and
        return any time.
      </p>
      <p className="study-note">
        You can use help. Each skill has its own record. These samples give no qualification or
        story credit.
      </p>
      {progress.attempt && (
        <div className="desk-line">
          <strong>
            {skills[progress.attempt.mode][0]} · {progress.attempt.history.length} tried
          </strong>
          <button
            className="pbtn primary"
            onClick={continueSample}
            disabled={progress.attempt.mode === 'listen' && quiet()}
          >
            Carry on
          </button>
        </div>
      )}
      {modes.map((m) => {
        const attempts = progress.results[m] || [];
        const recent = attempts[0];
        const distinct = new Set(attempts.map((t) => new Date(t.when).toDateString())).size;
        return (
          <div key={m} className="study-index">
            <div className="desk-line">
              <strong>{skills[m][0]}</strong>
              <button
                className="pbtn"
                disabled={progress.attempt?.mode === m || (m === 'listen' && quiet())}
                onClick={() => startSample(m)}
              >
                {progress.waiting[m] ? 'Resume' : 'Try'} {skills[m][0].toLowerCase()}
              </button>
            </div>
            {!recent ? (
              <p>No sample yet.</p>
            ) : m === 'speak' ? (
              <p>{recent.rounds} spoken prompts. Your pronunciation hasn’t been assessed.</p>
            ) : (
              <>
                <p>
                  {recent.independent} of {recent.rounds} matched unaided across {recent.topics}{' '}
                  books. {recent.supported} with support. {recent.missed} to revisit.
                </p>
                <small>
                  {distinct < 2
                    ? 'A first impression. Come back another day.'
                    : recent.independent < 2 || recent.topics < 2
                      ? 'Try a different topic before drawing conclusions.'
                      : 'Use these results to choose the help you want.'}
                </small>
              </>
            )}
          </div>
        );
      })}
      {quiet() && <p>Listening stays open for a day when you want sound.</p>}
    </>
  );
}
function Track({ progress, open, review }) {
  const counts = accounting(progress);
  const labels = [
    ['Reading', counts.reading],
    ['Listening', counts.listening],
    ['Writing', counts.writing],
  ];
  const due = dueList(progress).filter((t) => t.mode !== 'listen' || !quiet());
  return (
    <>
      <h3>Pages to revisit</h3>
      {due.length > 0 ? (
        <button className="pbtn" onClick={() => review(due.slice(0, 5))}>
          Practise up to five
        </button>
      ) : (
        <p>Nothing due here just now.</p>
      )}
      <div className="study-numbers">
        {modes.map((m) => {
          const list = Object.entries(progress.seen).filter(([key]) => key[0] === m[0]);
          return (
            <div key={m}>
              <strong>{skills[m][0]}</strong>
              <br />
              {list.length} tried
              <small>
                {m === 'speak'
                  ? 'Self-reported'
                  : list.filter(([, v]) => v[0] === 2).length + ' first matches unaided'}
              </small>
            </div>
          );
        })}
      </div>
      <h3>Active practice at this table</h3>
      <p>{(counts.all / 1000).toFixed(1)} seconds sampled in this journey.</p>
      <p className="study-note">
        {labels.map(([k, t]) => k + ' ' + (t / 1000).toFixed(1) + ' s').join(' · ')}
      </p>
      <p className="study-note">
        Only deliberate reading holds, first playback and connected typing are sampled. Overlapping
        seconds count once. Menus, repeated tasks and time away add nothing. Your voice is never
        measured.
      </p>
      <h3>Kept pages</h3>
      {!progress.stars.length && <p>Keep a page after trying it to find it here.</p>}
      {progress.stars.map((uid) => (
        <button className="desk-star" key={uid} onClick={() => open('read', cards.get(uid), true)}>
          <Arabic ar={cards.get(uid).ar} large={false} />
        </button>
      ))}
    </>
  );
}

export default function Desk({
  opening,
  placeId,
  onClose,
  entry,
  onSection,
  sound,
  onActivity,
  onTravel,
}) {
  const [paths, showPaths] = useState(() => entry === 'Two paths');
  const [progress, set] = useState(loadStudy);
  const [starting, change] = useState(readStart);
  const start = starting || fromOpening(opening);
  const [selected, select] = useState(() => progress.last?.book || initialBook(starting, placeId));
  const book = byId.get(selected) || shelves[0];
  const tabs = ['This morning', 'Shelves', 'Try a sample', 'My pages'];
  const [tab, pick] = useState(() => (tabs.includes(entry) ? entry : tabs[0]));
  const [run, setRun] = useState(null);
  const [setup, preferences] = useState(false);
  const [warning, warn] = useState('');
  const pane = useRef();
  const session = useRef(0);
  const go = (t) => {
    pick(t);
    onSection?.(t);
    setRun(null);
    sound?.shot?.('page');
  };
  const write = (p) => {
    set(p);
    if (!saveStudy(p)) warn('Storage unavailable. These pages cannot be saved this visit.');
    else noteMilestones(deskMilestones(p));
  };
  const scroll = () => {
    if (pane.current) pane.current.scrollTop = 0;
  };
  useEffect(scroll, [tab, run?.id, selected, setup]);
  function back() {
    if (run) {
      setRun(null);
      scroll();
      return;
    }
    onClose();
  }
  useEffect(() => {
    if (setup || paths) return;
    const onKey = (e) => {
      if (e.code === 'Escape' && !e.repeat && !e.defaultPrevented) {
        e.preventDefault();
        back();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  function begin(mode, card, explicit = false, context = book) {
    const source = !card || context.items.includes(card) ? context : byId.get(card?.book);
    if (!source) return;
    const list = forMode(source, mode);
    const first = nextUnseen(source, mode, progress.seen);
    const index = card ? list.indexOf(card) : Math.max(0, first);
    if (!list[index]) return;
    const rest = [...list.slice(index + 1), ...list.slice(0, index)].filter(
      (c) => !progress.seen[taskKey(mode, c)]
    );
    const queue = [list[index], ...rest.slice(0, 4)].map((c) => ({ card: c, mode, book: source }));
    startRun(queue, explicit);
  }
  function startRun(queue, assisted = false, at = 0) {
    const { card, mode, book: source = byId.get(card.book) } = queue[at];
    const index = forMode(source, mode).indexOf(card);
    write({ ...progress, last: { mode, book: source.id, index } });
    setRun({ queue, at, card, book: source, mode, id: ++session.current, assisted });
  }
  function sit(a) {
    const c = sittingCard(a);
    if (!c) return;
    write(chooseSitting(progress, a));
    setRun({ mode: a.mode, card: c, book: byId.get(c.book), sample: true, id: ++session.current });
  }
  function result(mark, sample, mode) {
    const { card } = run;
    if (run.assisted && mark === 2) mark = 1;
    const now = Date.now();
    let p = record(progress, mode, card, mark, sample, now);
    if (run.sample && mode === run.mode) p = advanceSitting(p, card, mark, now);
    if (mode !== run.mode) setRun((r) => ({ ...r, fallback: true }));
    write(p);
    // Only a due, unassisted match in the same skill can update a taught village word.
    const known = opening.words?.[card.source];
    if (
      !run.sample &&
      card.kind === 'word' &&
      known?.taughtAt &&
      known.primary === mode &&
      (known.modalities?.[mode]?.dueAt ?? Infinity) <= now &&
      [0, 2].includes(mark)
    ) {
      store.dispatch(
        answerOpeningWord({
          id: card.source,
          at: now,
          modality: mode,
          correct: mark === 2,
          context: 'table',
          token: crypto.randomUUID(),
        })
      );
    }
  }
  function next() {
    if (run.fallback) {
      go(run.sample ? 'Try a sample' : 'This morning');
      return;
    }
    if (run.sample) {
      if (progress.attempt) sit(progress.attempt);
      else go('Try a sample');
    } else if (run.at + 1 >= run.queue.length) go('This morning');
    else startRun(run.queue, false, run.at + 1);
  }
  if (paths)
    return (
      <Paths
        opening={opening}
        placeId={placeId}
        preference={start}
        onClose={onClose}
        onTravel={onTravel}
        onBack={() => {
          showPaths(false);
          go(tabs[0]);
        }}
      />
    );
  if (setup)
    return (
      <Starting
        initial={start}
        onBack={() => preferences(false)}
        onSave={(p) => {
          if (!saveStart(p)) warn('This preference could not be saved.');
          change(p);
          store.dispatch(setOpeningProfile(profiles[p.read]));
          select(p.topic);
          preferences(false);
          go(tabs[0]);
        }}
      />
    );
  return (
    <section role="dialog" className="study-room" aria-label="The long table" aria-modal="true">
      <div className="ppanel study-sheet" ref={pane}>
        <div className="desk-line">
          <h2 className="ptitle">The long table</h2>
          <button className="pbtn" onClick={onClose}>
            Back to game
          </button>
        </div>
        {warning && <p role="alert">{warning}</p>}
        {run ? (
          <Practice
            key={run.id}
            card={run.card}
            mode={run.mode}
            book={run.book}
            seed={progress.batch}
            start={start}
            assisted={run.assisted}
            round={run.sample ? 'Optional sample' : run.at + 1 + ' / ' + run.queue.length}
            onResult={result}
            onLeave={back}
            onNext={next}
            onStar={() => write(bookmark(progress, run.card))}
            starred={progress.stars.includes(run.card.uid)}
            finished={
              run.fallback || (run.sample ? !progress.attempt : run.at + 1 >= run.queue.length)
            }
          />
        ) : (
          <>
            <nav className="desk-tabs">
              {tabs.map((t) => (
                <button key={t} className="pbtn" aria-pressed={t === tab} onClick={() => go(t)}>
                  {t}
                </button>
              ))}
            </nav>
            {tab === tabs[0] && (
              <>
                <div className="desk-line">
                  <h3>{book.title}</h3>
                  <button className="desk-inline" onClick={() => preferences(true)}>
                    My Arabic
                  </button>
                </div>
                <button
                  type="button"
                  className="bp-invite"
                  onClick={() => {
                    onSection?.('Two paths');
                    showPaths(true);
                  }}
                >
                  <strong>Two paths</strong>
                  <span>
                    Carry a parcel or compare two accounts in{' '}
                    {worldOf(placeId)?.en || 'Oasis Village'}.
                  </span>
                </button>
                <p>Choose what you want to do. You can stop after any page.</p>
                {opening?.facts?.errand && onActivity && (
                  <button className="desk-inline" onClick={() => onActivity('reading')}>
                    Take a case in the reading room
                  </button>
                )}
                <div className="desk-grid">
                  {modes.map((mode) => {
                    const total = forMode(book, mode);
                    const count = total.filter((c) => progress.seen[taskKey(mode, c)]).length;
                    return (
                      <button
                        key={mode}
                        className="pbtn"
                        onClick={() => begin(mode, null, false, book)}
                        disabled={!total.length || (mode === 'listen' && quiet())}
                      >
                        <strong>{skills[mode][0]}</strong>
                        <small>
                          {mode === 'listen' && quiet()
                            ? 'Quiet play'
                            : total.length
                              ? count + ' / ' + total.length + ' tried'
                              : 'No recording here'}
                        </small>
                      </button>
                    );
                  })}
                </div>
                {progress.last &&
                  byId.has(progress.last.book) &&
                  !(progress.last.mode === 'listen' && quiet()) && (
                    <button
                      className="desk-inline"
                      onClick={() => {
                        const last = byId.get(progress.last.book),
                          m = progress.last.mode;
                        const item = forMode(last, m)[progress.last.index];
                        begin(
                          m,
                          item && !progress.seen[taskKey(m, item)] ? item : null,
                          false,
                          last
                        );
                      }}
                    >
                      Pick up the last book · {byId.get(progress.last.book).title}
                    </button>
                  )}
                {!quiet() && !book.voiced && (
                  <button
                    className="desk-inline"
                    onClick={() => {
                      select('greetings');
                      begin('listen', null, false, byId.get('greetings'));
                    }}
                  >
                    Hear the first morning
                  </button>
                )}
                <p className="study-note">
                  The shelves hold {voiced.length} recorded entries. Written exercises are available
                  without sound. These are learning drafts awaiting language review.
                </p>
              </>
            )}
            {tab === tabs[1] && (
              <Shelf book={book} setBook={select} progress={progress} open={begin} />
            )}
            {tab === tabs[2] && (
              <Samples
                progress={progress}
                startSample={(m) => sit(progress.waiting[m] || newSitting(m))}
                continueSample={() => sit(progress.attempt)}
              />
            )}
            {tab === tabs[3] && <Track progress={progress} open={begin} review={startRun} />}
          </>
        )}
      </div>
    </section>
  );
}
