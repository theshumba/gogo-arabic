import { useState, useRef, useLayoutEffect } from 'react';
import { useMenuPad } from '../vault/deckInput.js';
import { useNavKeys } from '../shell/keys.js';
import { stopWord } from '../shell/sound.js';
import { Button } from '../reading/Message.jsx';
import { Line } from '../thread/Reading.jsx';
import { readDesk, saveDesk, resultOf, step } from './progress.js';
import { lessons } from './catalogue.js';
import { invite } from './invitations.js';
import { courtOpen, metTeacher, knownPlace } from './entrance.js';
import { questions, isHearing } from './progress.js';
import { Sections, Docket, Hearing } from './Hearings.jsx';
import { matterById } from './docket.js';
import { Scene } from './Scene.jsx';
import { Work, SortedSlips } from './Work.jsx';
import '../reading/reading.css';
import './desk.css';

function Table({ items, opening, log, open, take, filter, find, scope, seek, page }) {
  const [fold] = useState(() => invite(opening, log));
  const offer = fold && !filter.trim() && scope === 'All' && !page;
  const entries = items.map((l) => ({ l, n: resultOf(log, l.id).marks.length }));
  const match = entries.filter(
    ({ l, n }) =>
      (scope === 'All' ||
        (scope === 'Kept'
          ? n === l.tasks.length
          : scope === 'Started'
            ? n > 0 && n < l.tasks.length
            : n === 0)) &&
      [l.title, l.brief, l.id].join(' ').toLowerCase().includes(filter.trim().toLowerCase())
  );
  const max = Math.ceil(match.length / 6),
    p = Math.max(0, Math.min(page, max - 1)),
    rows = match.slice(p * 6, p * 6 + 6);
  return (
    <>
      <div className="rr-row">
        <h2>Tasnim’s table</h2>
        <span className="rr-by">
          {entries.filter(({ l, n }) => n === l.tasks.length).length} / {items.length} kept
        </span>
      </div>
      <Scene />
      <p>
        Look for a pattern in the signs and letters. Sort the slips, then write something for the
        class.
      </p>
      {offer && (
        <article className="rr-quote" data-letter={fold.id}>
          <span className="rr-by">A folded corner from Tasnim</span>
          <p>
            You met this {fold.place}. {fold.prompt}
          </p>
          <Line ar={fold.card.ar} />
          <p>{fold.card.en}</p>
          <Button main first onClick={() => open(fold.id)}>
            Try · {fold.lesson.title}
          </Button>
        </article>
      )}
      {items.length > 1 && (
        <>
          <div className="rr-switch">
            {['All', 'New', 'Started', 'Kept'].map((k) => (
              <Button flat key={k} aria-pressed={k === scope} onClick={() => take(k)}>
                {k}
              </Button>
            ))}
          </div>
          {items.length > 5 && (
            <input
              className="rr-search"
              type="search"
              aria-label="Find a pattern"
              placeholder="Name or clue"
              value={filter}
              onChange={(e) => find(e.target.value)}
            />
          )}
        </>
      )}
      {max > 1 && (
        <div className="rr-row">
          <Button flat onClick={() => seek(p - 1)} disabled={!p}>
            Earlier
          </Button>
          <small>
            {p + 1} / {max}
          </small>
          <Button flat onClick={() => seek(p + 1)} disabled={p + 1 >= max}>
            Later
          </Button>
        </div>
      )}
      {!rows.length && (
        <p>
          No slips here.{' '}
          <Button
            flat
            onClick={() => {
              take('All');
              find('');
            }}
          >
            See everything
          </Button>
        </p>
      )}
      {rows.map(({ l, n }, i) => (
        <article key={l.id} className="rr-cover" data-pattern={l.id}>
          <h3>{l.title}</h3>
          <p>{l.brief}</p>
          <div className="rr-row">
            <Button main first={!offer && i === 0} onClick={() => open(l.id)}>
              {n === l.tasks.length ? 'Read again' : n ? 'Carry on' : 'Look for the pattern'}
            </Button>
            <small>
              {n} / {l.tasks.length}
            </small>
          </div>
        </article>
      ))}
      <small className="rr-note">
        Draft Arabic · Only lines with a matching recording can be heard.
      </small>
    </>
  );
}
function Kept({ lesson, marks, practise, next, open }) {
  const difficult = Array.from(marks, (s, i) => (s === '0' ? -1 : i)).filter((i) => i >= 0);
  const [view, read] = useState(false);
  return (
    <>
      <Scene phase={3} room={lesson.room} />
      <p>{lesson.finish}</p>
      <div className="rr-quote">
        <span className="rr-by">What you found</span>
        <p>{lesson.why}</p>
      </div>
      <p>
        {marks.length - difficult.length} / {marks.length} on the first try without a clue.
        Rehearsal leaves that record alone.
      </p>
      <div className="rr-row">
        {!!difficult.length && (
          <Button first main onClick={() => practise(difficult)}>
            Try the tricky parts · {difficult.length}
          </Button>
        )}
        {next && (
          <Button first={!difficult.length} main onClick={() => open(next.id)}>
            Next · {next.title}
          </Button>
        )}
        <Button flat onClick={() => practise(lesson.tasks.map((_, i) => i))}>
          Try it all again
        </Button>
        <Button flat aria-expanded={view} onClick={() => read(!view)}>
          {view ? 'Fold the pages' : 'Read the class book'}
        </Button>
      </div>
      <SortedSlips lesson={lesson} through={lesson.sort.length} />
      {view &&
        lesson.ink.map(([en, ar]) => (
          <div className="rr-quote" key={ar}>
            <Line ar={ar} />
            <span>{en}</span>
          </div>
        ))}
    </>
  );
}
export default function Desk({ opening, onClose, onSection, entry, placeId }) {
  const [snapshot, setSnapshot] = useState(() => readDesk());
  const live = useRef(snapshot);
  const { log, locked } = snapshot;
  const [canHear] = useState(() => courtOpen(opening, placeId));
  const teacher = metTeacher(opening);
  const fallback = teacher ? 'all' : questions > 0 ? 'traces' : 'court';
  const [code, select] = useState(entry || fallback);
  const [style, swap] = useState('tray');
  const [byEar, setEar] = useState(false);
  const [queue, review] = useState(null);
  const [filter, find] = useState(''),
    [scope, take] = useState('All'),
    [page, seek] = useState(0);
  const lesson = !locked && teacher && lessons.find((l) => l.id === code);
  const selected = Object.hasOwn(matterById, code) && matterById[code];
  const card =
    !locked &&
    selected &&
    (isHearing(code) ? canHear : knownPlace(selected.world, opening, placeId)) &&
    selected;
  const section =
    (code === 'court' || (card && isHearing(code))) && canHear
      ? 'court'
      : (code === 'traces' || (card && !isHearing(code))) && questions > 0
        ? 'traces'
        : lesson
          ? 'all'
          : fallback;
  const file = lesson || card ? resultOf(log, code) : undefined;
  const at = queue?.[0] ?? file?.marks.length;
  const done = lesson && at === lesson.tasks.length;
  function open(id) {
    stopWord();
    review(null);
    select(id);
    onSection?.(id);
  }
  const back = () => (queue ? review(null) : lesson || card ? open(section) : onClose());
  const pane = useRef(null);
  useMenuPad(pane, true, back);
  useNavKeys(pane, {
    onBack: back,
    onKey: (e) => {
      if (e.target?.matches?.('textarea,input,select,[contenteditable]')) {
        if (e.code === 'Escape') e.target.blur();
        return true;
      }
      return false;
    },
  });
  useLayoutEffect(() => {
    const el = pane.current;
    el.scrollTop = 0;
    const first = el.querySelector('[data-nav-first]:not(:disabled)') || el.querySelector('h2');
    first?.focus?.({ preventScroll: true });
  }, [code, at, locked, page]);
  function submit(outcome, choice) {
    if (queue) {
      if (outcome === 'right') review(queue.length > 1 ? queue.slice(1) : null);
      return;
    }
    if (live.current.locked) return;
    const change = step(live.current.log, code, at, outcome, choice);
    if (change === live.current.log) return;
    const state = saveDesk(live.current, change);
    live.current = state;
    setSnapshot(state);
  }
  return (
    <div className="rr-veil" role="dialog" aria-label="The inquiry desk" aria-modal="true">
      <section className="ppanel rr-sheet iq-desk" ref={pane}>
        <header className="rr-row">
          {lesson || card ? (
            <Button flat onClick={back}>
              {queue ? 'End rehearsal' : card ? 'All files' : 'All patterns'}
            </Button>
          ) : (
            <span className="rr-by">
              {section === 'all'
                ? 'Script court'
                : section === 'court'
                  ? 'Palace'
                  : 'The field desk'}
            </span>
          )}
          <Button flat onClick={onClose}>
            Close
          </Button>
        </header>
        {locked ? (
          <div role="alert">
            <p>
              The desk couldn’t save this turn. A newer copy may be open. Your earlier pages are
              safe.
            </p>
            <Button
              first
              onClick={() => {
                live.current = readDesk();
                setSnapshot(live.current);
                review(null);
              }}
            >
              Read the latest copy
            </Button>
          </div>
        ) : card ? (
          <Hearing
            key={code}
            {...{ card, at, file, open, style, swap, log }}
            send={submit}
            practise={review}
            review={!!queue}
          />
        ) : !lesson ? (
          <>
            <Sections {...{ section, open, opening, canHear }} />
            {section !== 'all' ? (
              <Docket
                key={section}
                court={section === 'court'}
                {...{ opening, placeId, log, open }}
              />
            ) : (
              <Table
                items={lessons}
                opening={opening}
                {...{ log, open, scope, filter, page, seek }}
                find={(x) => {
                  seek(0);
                  find(x);
                }}
                take={(x) => {
                  seek(0);
                  take(x);
                }}
              />
            )}
          </>
        ) : (
          <div key={lesson.id}>
            <div className="rr-row rr-head">
              <h2 tabIndex={-1}>{lesson.title}</h2>
              <span className="rr-by">
                {queue
                  ? 'Rehearsal · ' + queue.length + ' left'
                  : done
                    ? 'Kept'
                    : at + ' / ' + lesson.tasks.length}
              </span>
            </div>
            {done ? (
              <Kept
                lesson={lesson}
                marks={file.marks}
                practise={review}
                next={lessons[lessons.indexOf(lesson) + 1]}
                open={open}
              />
            ) : (
              <div key={at} className="iq-work">
                <Work
                  lesson={lesson}
                  at={at}
                  mark={file.now}
                  style={style}
                  swap={swap}
                  byEar={byEar}
                  setEar={setEar}
                  review={!!queue}
                  send={submit}
                />
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
