import { useState, useRef, useLayoutEffect } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { useMenuPad } from '../vault/deckInput.js';
import { Room } from './Room.jsx';
import { desks } from './school.js';
import { Ar, Btn, Card, Write } from './Pieces.jsx';
import { Sort, Sorted, Delivery, Delivered, Listening } from './Stations.jsx';
import { handsCount, filled, complete, ids, key, isHands, openBook, stamp } from './archive.js';
import { lessons } from './lessons.js';
import { nextDesk } from './writing.js';
import './hands.css';

function read() {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return { book: openBook() };
    const book = JSON.parse(saved);
    if (isHands(book)) return { book };
  } catch {
    /* The classroom can be used without local storage. */
  }
  return { book: openBook(), blocked: true };
}
function Pigeonholes({ l, book, visit, close }) {
  const [section, turn] = useState(l.number > 28 ? 4 : Math.floor((l.number - 1) / 8));
  const shelves = ['1 to 8', '9 to 16', '17 to 24', '25 to 28', 'Marks'];
  const start = [0, 8, 16, 24, 28, 36];
  return (
    <>
      <h3>Which sheet?</h3>
      <p>
        Try them in any order. Each finished sheet goes into a pigeonhole. You can practise again
        without losing it.
      </p>
      <div className="hb-bar">
        {shelves.map((title, k) => (
          <Btn key={title} aria-pressed={section === k} data-page={k} onClick={() => turn(k)}>
            {title}
          </Btn>
        ))}
      </div>
      <div className="hb-shelf">
        {lessons.slice(start[section], start[section + 1]).map((lesson) => {
          const n = book.work[lesson.id] || 0;
          return (
            <Btn
              key={lesson.id}
              first={l === lesson}
              data-sheet={lesson.id}
              aria-pressed={lesson === l}
              onClick={() => visit(lesson)}
            >
              <Ar>{lesson.glyph}</Ar>
              <b>
                {lesson.number} · {lesson.name}
              </b>
              <small>
                {complete(n)
                  ? 'Filed'
                  : n
                    ? filled(n).filter(Boolean).length + ' of 4 desks'
                    : 'Open sheet'}
              </small>
            </Btn>
          );
        })}
      </div>
      <Btn onClick={close}>Back to {l.name}</Btn>
    </>
  );
}
const stamps = [[1, 2], [4, 8], [16], [32]];
const names = ['Tasnim’s board', 'Hamid’s copy', 'Wafa’s line', 'Najwa’s errand'];
function Step({ l, desk, index, win, help }) {
  switch (desk) {
    case 0:
      return <Sort l={l} index={index} finish={win} help={help} />;
    case 1:
      return (
        <>
          <p>
            Copy {index + 1} of 2. Begin on the right. Watch the shape change as the letters meet.
          </p>
          <Write w={l.copy[index]} l={l} mode="Copy" finish={() => win()} first />
        </>
      );
    case 2:
      return <Listening l={l} finish={win} />;
    default:
      return <Delivery l={l} finish={win} help={help} />;
  }
}
function Finished({ l, desk, index, heard }) {
  if (desk === 0) return <Sorted l={l} index={index} />;
  if (desk === 3) return <Delivered l={l} />;
  const w = desk === 2 ? l.listen : l.copy[index];
  return (
    <>
      <div className="hb-model">
        <Card w={w} lesson={l} />
      </div>
      <p>
        {desk === 1
          ? 'The copy matches Hamid’s sheet.'
          : heard
            ? 'Written from the recording.'
            : 'Written with reading practice.'}
      </p>
    </>
  );
}
function firstTask(n, desk) {
  return Math.max(
    0,
    stamps[desk].findIndex((s) => !(s & n))
  );
}
export default function Hands({ onClose }) {
  const [initial] = useState(read);
  const [book, show] = useState(initial.book);
  const [warning, warn] = useState(initial.blocked);
  const [index, set] = useState(() => firstTask(book.work[book.id] || 0, book.desk));
  const [done, finish] = useState(false),
    [shelf, browse] = useState(false);
  const [help, meaning] = useState(true),
    [wide, expand] = useState(false);
  const [heard, record] = useState(false);
  const shell = useRef(null),
    main = useRef(null);
  const { id, desk, work } = book;
  const l = lessons[ids.indexOf(id)],
    n = work[id] || 0,
    ready = filled(n);
  const another = index + 1 < stamps[desk].length;
  const next = nextDesk(n, desk);
  const later = [...lessons.slice(l.number), ...lessons.slice(0, l.number - 1)].find(
    (t) => !complete(work[t.id])
  );
  function save(b) {
    show(b);
    if (initial.blocked) return;
    try {
      localStorage.setItem(key, JSON.stringify(b));
      warn(false);
    } catch {
      warn(true);
    }
  }
  function win(audio) {
    save(stamp(book, stamps[desk][index], audio === true));
    record(audio === true);
    finish(true);
  }
  function take(j, k, lesson = l) {
    save({ ...book, id: lesson.id, desk: j });
    set(k);
    finish(false);
    browse(false);
    expand(false);
  }
  function go(j) {
    take(j, firstTask(n, j));
  }
  function visit(lesson) {
    const saved = work[lesson.id] || 0,
      station = Math.max(0, nextDesk(saved, 3));
    take(station, firstTask(saved, station), lesson);
  }
  function back() {
    if (shelf) browse(false);
    else if (wide) expand(false);
    else onClose();
  }
  useNavKeys(shell, { onBack: back });
  useMenuPad(shell, true, back);
  const view = [id, desk, index, done, shelf].join('/');
  useLayoutEffect(() => {
    const focus =
      main.current.querySelector('[data-nav-first]') || main.current.querySelector('[data-nav]');
    focus?.focus({ preventScroll: true });
    main.current.scrollTop = 0;
    shell.current.scrollTop = 0;
  }, [view]);
  return (
    <div
      className="screen-dim hb-wrap"
      role="dialog"
      aria-modal="true"
      aria-label="Letters by hand"
    >
      <section ref={shell} className={'ppanel hb-panel' + (wide ? ' hb-open' : '')}>
        <header>
          <strong>
            Letters by hand · {handsCount(book)}/{ids.length}
          </strong>
          <div className="hb-bar">
            <Btn
              data-lesson-list
              aria-expanded={shelf}
              onClick={() => {
                browse(!shelf);
                expand(false);
              }}
            >
              {shelf ? 'Back to desk' : 'All sheets'}
            </Btn>
            <Btn className="hb-fold" aria-expanded={wide} onClick={() => expand(!wide)}>
              {wide ? 'Fold room' : 'Room'}
            </Btn>
            <Btn onClick={onClose}>Close</Btn>
          </div>
        </header>
        {warning && (
          <p role="alert">This visit is for practice. The sheets cannot be saved on this device.</p>
        )}
        <div className="hb-grid">
          <aside>
            <Room book={book} go={go} />
            <nav aria-label="Classroom desks">
              {desks.map((d, j) => (
                <Btn
                  key={j}
                  data-desk={j}
                  aria-pressed={!shelf && desk === j}
                  onClick={() => go(j)}
                >
                  {d.name}
                  <small>
                    {ready[j]
                      ? 'Done'
                      : stamps[j].length === 2 && n & stamps[j][0]
                        ? '1 of 2'
                        : j + 1 + ' of 4'}
                  </small>
                </Btn>
              ))}
            </nav>
            <p className="hb-note">Library · Optional practice · Draft Arabic</p>
          </aside>
          <main ref={main} data-active={id} data-station={desk}>
            {shelf ? (
              <Pigeonholes {...{ book, l, visit }} close={() => browse(false)} />
            ) : (
              <>
                <div className="hb-head">
                  <Ar>{l.glyph}</Ar>
                  <div>
                    <strong>
                      {l.number} · {l.name}
                    </strong>
                    <small>{names[desk]}</small>
                  </div>
                  {(desk === 0 || desk === 3) && (
                    <Btn aria-pressed={help} onClick={() => meaning(!help)}>
                      {help ? 'Hide help' : 'Word help'}
                    </Btn>
                  )}
                </div>
                <h3>{l.title}</h3>
                {done ? (
                  <div className="hb-stack">
                    <Finished {...{ l, desk, index, heard }} />
                    {another ? (
                      <Btn main first data-next onClick={() => take(desk, index + 1)}>
                        {desk === 0 ? 'Sort the other six' : 'Copy the second word'}
                      </Btn>
                    ) : next !== -1 ? (
                      <Btn main first data-next onClick={() => go(next)}>
                        Walk to {names[next]}
                      </Btn>
                    ) : (
                      <>
                        <b>
                          Filed · {l.name} · {n & 64 ? 'Dictation by ear' : 'Reading practice'}
                        </b>
                        {later ? (
                          <Btn main first data-next onClick={() => visit(later)}>
                            Next sheet · {later.name}
                          </Btn>
                        ) : (
                          <Btn main first data-next onClick={() => browse(true)}>
                            All sheets filed · Browse
                          </Btn>
                        )}
                      </>
                    )}
                    <Btn onClick={() => take(desk, index)}>Try again</Btn>
                  </div>
                ) : (
                  <Step key={view} {...{ l, desk, index, win, help }} />
                )}
                <p className="hb-small">Optional · Draft Arabic</p>
              </>
            )}
          </main>
        </div>
      </section>
    </div>
  );
}
