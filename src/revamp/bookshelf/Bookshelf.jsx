import { useState, useRef, useEffect } from 'react';
import { useSettings } from '../shell/settings.js';
import { useNavKeys } from '../shell/keys.js';
import { buttonEdges } from '../expedition/fieldPad.js';
import { readCharacter } from '../character/profile.js';
import { loadJournal } from '../thread/journal.js';
import { hash } from '../study/text.js';
import { findOnShelf } from './find.js';
import { stall, width, height } from './stall.js';
import { folio, plateWidth, plateHeight } from './folio.js';
import { Table, LastWord } from './seventh/Table.jsx';
import Lamp from './seventh/Lamp.jsx';
import Box from './seventh/Box.jsx';
import Strip from './Strip.jsx';
import BlueThread from './BlueThread.jsx';
import Continuous from './Continuous.jsx';
import LongRead from './LongRead.jsx';
import { hasReading, unfold, lengthsFor } from './long.js';
import { chapterKey, keepLong, readLongMarks } from './longMarks.js';
import { titles as books, openVolume } from './volumes.js';
import { available, arrange, stops, nearby } from './catalogue.js';
import { readBookshelf, changeMark } from './progress.js';
import { Ar, Reading, Recall, CloseRead, Recommendation } from './Page.jsx';
import Binding from './Binding.jsx';
import Casebook from './Casebook.jsx';
import './shelf.css';

function Illustration({ t, finished, page, stage, open }) {
  const { reducedMotion } = useSettings();
  const [self] = useState(readCharacter);
  const ref = useRef(null);
  const plate = !!page && !page.test;
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    if (plate) {
      const illumination = {
        key: page.chapter.picture,
        step: page.within,
        total: page.chapter.lines.length,
        tint: t.isCircle ? page.chapter.index : t.region,
      };
      folio(ctx, illumination);
      t.paintLeaves?.(ctx, illumination);
      return;
    }
    let n = 0;
    function paint() {
      stall(ctx, {
        phase: n++ % 4,
        avatar: self.fit,
        stage,
        host: hash(t.reader) % 8,
        location: t.region,
        finished,
        open,
        volume: t.isCircle ? 'Date plate' : 'Book',
      });
    }
    paint();
    if (reducedMotion) return;
    const timer = setInterval(paint, 650);
    return () => clearInterval(timer);
  }, [t, page, plate, self, reducedMotion, stage, open, finished]);
  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      width={plate ? plateWidth : width}
      height={plate ? plateHeight : height}
    />
  );
}
function usePad(ref, back) {
  const exit = useRef(back);
  exit.current = back;
  useEffect(() => {
    if (!navigator.getGamepads) return;
    const edges = buttonEdges();
    const loop = setInterval(() => {
      if (document.hidden || !ref.current) return;
      const edge = edges(Array.from(navigator.getGamepads()).find(Boolean), performance.now());
      if (!edge) return;
      const items = [...ref.current.querySelectorAll('[data-nav]:enabled,select:enabled')];
      const at = items.indexOf(document.activeElement);
      if (edge === 'back') exit.current();
      else if (edge === 'accept') {
        const target = items[at] || ref.current.querySelector('[data-nav-first]:enabled');
        if (target?.matches('select')) {
          target.selectedIndex = (target.selectedIndex + 1) % target.options.length;
          target.dispatchEvent(new Event('change', { bubbles: true }));
        } else target?.click();
      } else if (edge.startsWith('Arrow') && items.length) {
        const next = edge === 'ArrowDown' || edge === 'ArrowRight';
        items[
          at < 0
            ? next
              ? 0
              : items.length - 1
            : (at + (next ? 1 : -1) + items.length) % items.length
        ].focus();
      }
    }, 70);
    return () => clearInterval(loop);
  }, [ref]);
}
function Summary({ t, mark, enter, preview }) {
  const length = lengthsFor(t);
  const at = mark?.[0] || 0,
    saved = mark?.[1],
    favorite = mark?.[3] === 1;
  return (
    <button data-nav onFocus={() => preview(t)} onClick={() => enter(t)}>
      <small>
        {t.place} · {t.isCircle ? 'Circle' : 'Grade ' + t.grade}
        {length.label && ' · ' + length.label}
        {favorite ? ' · Favourite' : ''}
      </small>
      <strong>{t.find && !mark ? 'An unmarked drawer' : t.title}</strong>
      <small>
        {saved
          ? 'Read'
          : mark
            ? 'Ribbon · ' +
              (t.load
                ? 'Leaf ' + (at + 1)
                : t.pages[at]?.chapter.name || 'Note for the next reader')
            : t.find
              ? 'Follow the clue'
              : t.reader + ' · ' + length.words + ' words'}
      </small>
    </button>
  );
}
function Catalogue({ list, book, enter, group, preview }) {
  const [region, filter] = useState(null),
    [grade, choose] = useState(0),
    [length, pickLength] = useState(''),
    [query, search] = useState(''),
    [index, go] = useState(0);
  const worldSet = new Set(list.map((t) => t.place));
  const grades = Array.from(new Set(list.filter((t) => !t.isCircle).map((t) => t.grade))).sort();
  const expanded = list.some((t) => lengthsFor(t).count);
  const results = findOnShelf(list, query, region, grade).filter((t) => {
    if (!length) return true;
    const entry = lengthsFor(t);
    return length === 'both' ? entry.both : entry.count > 0;
  });
  const pages = Math.max(1, Math.ceil(results.length / 6));
  const page = Math.min(index, pages - 1);
  const first = results[page * 6] || null;
  useEffect(() => {
    preview(first);
  }, [first, preview, query, region, grade, length]);
  return (
    <>
      <h3>{group}</h3>
      <div className="ls-row">
        {worldSet.size > 1 && (
          <select
            aria-label="Place"
            value={region || ''}
            onChange={(e) => {
              filter(e.target.value);
              go(0);
            }}
          >
            <option value="">All places</option>
            {[...worldSet].map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
        )}
        {grades.length > 1 && (
          <select
            aria-label="Grade"
            value={grade}
            onChange={(e) => {
              choose(Number(e.target.value));
              go(0);
            }}
          >
            <option value={0}>All grades</option>
            {grades.map((n) => (
              <option key={n} value={n}>
                Grade {n}
              </option>
            ))}
          </select>
        )}
        {expanded && (
          <select
            aria-label="Reading length"
            value={length}
            onChange={(e) => {
              pickLength(e.target.value);
              go(0);
            }}
          >
            <option value="">Any length</option>
            <option value="parts">With longer chapters</option>
            {list.some((t) => lengthsFor(t).both) && (
              <option value="both">Two complete lengths</option>
            )}
          </select>
        )}
        <input
          type="search"
          value={query}
          dir="auto"
          aria-label="Find a book"
          placeholder="Title, place or reader"
          onChange={(e) => {
            search(e.target.value);
            go(0);
          }}
        />
      </div>
      {!results.length && (
        <p>
          {list.length
            ? 'No matching title here. Try a different word or place.'
            : group === 'Evening circle'
              ? 'Visit Sadiqa at the Palace council. Abeer has a cushion by the door.'
              : group === 'Favourites'
                ? 'Mark a favourite inside a book and its copy appears here.'
                : 'Open a book to leave a ribbon between its pages.'}
        </p>
      )}
      <div className="ls-grid">
        {results.slice(page * 6, page * 6 + 6).map((t) => (
          <Summary key={t.id} t={t} mark={book.marks[t.id]} enter={enter} preview={preview} />
        ))}
      </div>
      {pages > 1 && (
        <div className="ls-row">
          <button
            data-nav
            aria-label="Previous shelf"
            onClick={() => go((page + pages - 1) % pages)}
          >
            ‹
          </button>
          <span>
            {page + 1} of {pages}
          </span>
          <button data-nav aria-label="Next shelf" onClick={() => go((page + 1) % pages)}>
            ›
          </button>
        </div>
      )}
    </>
  );
}
function Drawer({ t, open, look, found }) {
  return (
    <>
      <small>Dima has left a clue</small>
      <h3>Choose a drawer</h3>
      <Reading t={t} line={t.find.clue} />
      <div className="ls-row">
        {['Left drawer', 'Middle drawer', 'Right drawer'].map((name, i) => (
          <button
            key={name}
            data-nav
            data-nav-first={!i || undefined}
            aria-pressed={open === i}
            onClick={() => look(i)}
          >
            {name}
          </button>
        ))}
      </div>
      {open === t.find.drawer ? (
        <>
          <h3>{t.title}</h3>
          <p>{t.invitation}</p>
          <button data-nav className="ls-next" onClick={found}>
            Open this copy
          </button>
        </>
      ) : open >= 0 ? (
        <p role="status">A stack of lending slips. Read Dima’s clue again.</p>
      ) : null}
    </>
  );
}
function Bound({ t, yes, typed, reopen, another, practice, bind }) {
  const result = yes ? t.yes : t.no;
  return (
    <>
      <small>
        {practice ? 'Rehearsal finished' : yes ? 'Passed on' : 'Saved for later'} ·{' '}
        {typed ? 'Your words' : 'Model slip'}
      </small>
      <h3>{t.reader}</h3>
      <p role="status">{result.ending}</p>
      {typed ? (
        <small>Your private note wasn’t saved.</small>
      ) : (
        <Reading t={t} line={result.model} />
      )}
      <div className="ls-row">
        <button data-nav data-nav-first className="ls-next" onClick={another}>
          Another invitation
        </button>
        <button data-nav onClick={() => reopen(false)}>
          Read again
        </button>
        <button data-nav onClick={() => reopen(true)}>
          From memory
        </button>
        <button data-nav onClick={bind}>
          Mend loose pages
        </button>
      </div>
      <small>Rereading leaves your first choice in place.</small>
      {t.moments && (
        <>
          <LastWord t={t} />
          {Object.keys(t.moments).map((n) => (
            <Table key={n} t={t} chapter={n} />
          ))}
        </>
      )}
      {t.sources && <Box t={t} />}
      {t.inspectLeaf && <Lamp t={t} />}
      {t.replies && <BlueThread t={t} furthest={t.pages.length} />}
      {t.rehearsals && Object.keys(t.rehearsals).map((n) => <Strip key={n} t={t} chapter={n} />)}
    </>
  );
}
export default function Bookshelf({ opening, placeId, entry, onClose }) {
  const [card, preview] = useState(null);
  const [ribbons, updateRibbons] = useState(readLongMarks);
  const [book, write] = useState(readBookshelf),
    [journal] = useState(loadJournal);
  const [session, enter] = useState(null),
    [open, look] = useState(-1);
  const [section, choose] = useState('Invitation'),
    [offset, turn] = useState(0);
  const [error, failed] = useState(false);
  const [show, expand] = useState(false),
    [terms, study] = useState(false);
  const { largeText } = useSettings();
  const home = nearby(opening, placeId);
  const unlocked = books.filter((t) => available(t, opening, placeId, journal, book));
  const ordered = arrange(unlocked, book, home);
  // At a specific stand, present its invitation before the usual suggestions.
  // Use only earned titles and preserve the order of the player's ribbons.
  const requested = ordered.findIndex((item) => item.id === entry);
  const invitations =
    requested > 0 ? [ordered[requested], ...ordered.filter((_, i) => i !== requested)] : ordered;
  const finished = Object.values(book.marks).filter((m) => m[1]).length;
  const picked = invitations[offset % invitations.length];
  const t = session?.t || (section !== 'Invitation' && card) || picked;
  const page = session?.reading ? t.pages[session.at] : null;
  const m = book.marks[t?.id] || [0, 0, 0, 0];
  const extra = session?.extra;
  const lengths = t && lengthsFor(t);
  const canUnfold = page && !session.recall && hasReading(t, page.chapter.index);
  const mark = canUnfold ? ribbons.pages[chapterKey(t.id, page.chapter.index)] : undefined;
  const plate = extra?.edition
    ? {
        chapter: extra.edition.chapter,
        within: extra.at,
        test: extra.at >= extra.edition.chapter.lines.length,
      }
    : page;
  const drawer = session?.drawer;
  const count = t?.pages?.length;
  const recent = m[1];
  const active = drawer ? 'find' : t?.isCircle ? 'circle' : 'offer';
  const ref = useRef(null);
  const pending = useRef(0);
  useEffect(
    () => () => {
      pending.current += 1;
    },
    []
  );
  function back() {
    pending.current += 1;
    if (session?.extra) enter({ ...session, extra: null, keepLength: false });
    else if (session) enter(null);
    else if (section !== 'Invitation') choose('Invitation');
    else onClose();
  }
  useNavKeys(ref, { onBack: back });
  usePad(ref, back);
  useEffect(() => {
    const root = ref.current;
    root.scrollTop = 0;
    root.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
    study(false);
    expand(false);
  }, [session, section, offset]);
  function save(id, values) {
    const update = changeMark(book, id, values);
    failed(!update);
    if (update) write(update);
    return !!update;
  }
  function start(t, found = false) {
    if (t.load) {
      const request = ++pending.current;
      enter({ t, waiting: true });
      openVolume(t).then(
        (full) => {
          if (request === pending.current) start(full, found);
        },
        () => {
          if (request === pending.current) enter({ t, waiting: true, retry: true });
        }
      );
      return;
    }
    const old = book.marks[t.id];
    look(-1);
    if (!old && t.find && !found) {
      enter({ t, drawer: true });
      return;
    }
    const values = old || [0, 0, 0, 0];
    if (!save(t.id, values)) {
      enter(null);
      return;
    }
    enter({ t, reading: !values[1], at: Math.min(values[0], t.pages.length), practice: false });
  }
  function longer() {
    openLong(session);
  }
  function openLong(target) {
    const request = ++pending.current;
    const current = { ...target, long: false };
    const index = t.pages[target.at].chapter.index;
    const atRibbon = ribbons.pages[chapterKey(t.id, index)];
    enter({ ...current, extra: { loading: true } });
    unfold(t, index).then(
      (edition) => {
        if (request !== pending.current) return;
        const at = atRibbon <= edition.chapter.lines.length ? atRibbon : 0;
        enter({ ...current, extra: { edition, at } });
      },
      () => {
        if (request === pending.current) enter({ ...current, extra: { failed: true } });
      }
    );
  }
  function keepPage(at) {
    if (at <= (mark ?? -1)) return true;
    const saved = keepLong(ribbons, t.id, page.chapter.index, at);
    if (!saved) {
      failed(true);
      return false;
    }
    failed(false);
    updateRibbons(saved);
    return true;
  }
  function turnLong(at) {
    if (at > extra.at && !keepPage(at)) return;
    enter({ ...session, extra: { ...extra, at } });
  }
  function finishLong() {
    if (!keepPage(extra.edition.chapter.lines.length + 1)) return;
    seek(page.chapter.start + page.chapter.lines.length, false);
  }
  function seek(at, long = session.long) {
    if (at < 0 || at > count) return;
    if (!session.practice && at > m[0] && !save(t.id, [at, 0, 0, m[3]])) return;
    const target = { ...session, at, long, extra: null };
    const upcoming = t.pages[at];
    if (
      session.keepLength &&
      !session.recall &&
      at > session.at &&
      upcoming?.within === 0 &&
      !upcoming.test &&
      hasReading(t, upcoming.chapter.index)
    )
      openLong(target);
    else enter(target);
  }
  function finish(choice, typed) {
    const values = [count, choice, Number(typed), m[3]];
    if (!session.practice && !save(t.id, values)) return;
    enter({ ...session, reading: false, values });
  }
  const tabs = {
    'All books': unlocked.filter((t) => !t.isCircle),
    Ribbons: ordered.filter((t) => book.marks[t.id] && !book.marks[t.id][1]),
    Favourites: ordered.filter((t) => book.marks[t.id]?.[3]),
    'Evening circle': unlocked.filter((t) => t.isCircle),
  };
  const invite = !session && section === 'Invitation';
  const reading = session?.reading;
  const showTerms = terms && reading;
  const currentValues = session?.values || m;
  return (
    <div className={'ls-dim' + (largeText ? ' ls-large' : '')}>
      <div
        className={'ls-frame' + (extra ? ' ls-reading-long' : '')}
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="The long shelf"
      >
        <header className="ls-row">
          <h2>The long shelf</h2>
          <small>Draft · Silent reading</small>
          {!!session && (
            <button data-nav onClick={back}>
              {extra ? 'Short copy' : 'My shelf'}
            </button>
          )}
          <button data-nav onClick={onClose}>
            Close
          </button>
        </header>
        {error && (
          <p role="alert">
            The ribbon couldn’t be placed. The save may have changed in another window. Reopen the
            shelf to see its latest position.
          </p>
        )}
        {!session && (
          <nav aria-label="Browse books" className="ls-row">
            {['Invitation', ...Object.keys(tabs)].map((k) => (
              <button
                key={k}
                data-nav
                data-nav-first={(k === section && !invite) || undefined}
                aria-pressed={k === section}
                onClick={() => choose(k)}
              >
                {k}
              </button>
            ))}
          </nav>
        )}
        {!t ? (
          <p>Return here after Mum’s first errand.</p>
        ) : (
          <div className={'ls-spread' + (reading || session?.binding ? ' ls-open' : '')}>
            <aside>
              <Illustration {...{ t, finished, page: plate, open, stage: active }} />
              {(!session || drawer || !reading) && (
                <p>
                  {!session && !invite && !card
                    ? 'The long shelf'
                    : t.isCircle
                      ? 'The second reading circle'
                      : stops[t.region]}
                </p>
              )}
              {reading && (
                <>
                  <div className="ls-booklabel">
                    <small>
                      {t.place} · {t.isCircle ? 'Circle' : 'Grade ' + t.grade}
                      {extra ? ' · Longer reading' : t.shortEdition ? ' · Short edition' : ''}
                    </small>
                    <h3>{t.title}</h3>
                  </div>
                  <div className="ls-row">
                    <button
                      data-nav
                      aria-pressed={!!m[3]}
                      onClick={() => save(t.id, [...m.slice(0, 3), 1 - m[3]])}
                    >
                      {m[3] ? 'Favourite' : 'Mark favourite'}
                    </button>
                    {!extra && (
                      <button data-nav aria-expanded={terms} onClick={() => study(!terms)}>
                        Word help
                      </button>
                    )}
                    {!extra && (
                      <button data-nav aria-expanded={show} onClick={() => expand(!show)}>
                        Ribbon
                      </button>
                    )}
                    {(t.grade >= 4 || t.isCircle) && !session.recall && !extra && (
                      <Casebook
                        key={t.id}
                        t={t}
                        at={session.at}
                        furthest={Math.max(session.at, m[0])}
                      />
                    )}
                  </div>
                  {showTerms && (
                    <div className="ls-bank">
                      {t.vocabulary.map((v) => (
                        <p key={v.ar}>
                          <Ar>{v.ar}</Ar> {v.say} · {v.en}
                        </p>
                      ))}
                      <small>
                        Pronunciation hints are approximate. Capitals mark a distinct Arabic sound.
                      </small>
                    </div>
                  )}
                  {show && (
                    <>
                      <p>
                        {session.practice
                          ? 'Practice. The original choice stays in place.'
                          : 'The ribbon keeps the furthest page you reached, even if you turn back.'}
                      </p>
                      <div className="ls-row">
                        {t.chapters
                          .filter((h) => h.start <= m[0])
                          .map((h) => (
                            <button key={h.index} data-nav onClick={() => seek(h.start)}>
                              {h.name}
                            </button>
                          ))}
                        {!session.practice && session.at < m[0] && (
                          <button data-nav onClick={() => seek(m[0])}>
                            Jump to ribbon
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
              {!session && (
                <p>
                  {finished} finished · {tabs['Ribbons'].length} open
                </p>
              )}
            </aside>
            <article className="ls-sheet">
              {invite ? (
                <section>
                  <small>
                    {t.find && !book.marks[t.id] ? 'A hidden book' : t.reader + ' · ' + t.place}
                  </small>
                  <h3>{t.find && !book.marks[t.id] ? 'An unmarked drawer' : t.title}</h3>
                  {(!t.find || book.marks[t.id]) && <Ar>{t.ar}</Ar>}
                  <p>
                    {t.find && !book.marks[t.id]
                      ? 'One of the catalogue drawers holds a story. Follow Dima’s written clue.'
                      : t.invitation}
                  </p>
                  <small>
                    {t.isCircle ? 'Five evenings' : 'Grade ' + t.grade} · {lengths.words} Arabic
                    words
                    {lengths.label && ' · ' + lengths.label}
                  </small>
                  <div className="ls-row">
                    <button data-nav data-nav-first className="ls-next" onClick={() => start(t)}>
                      {t.find && !book.marks[t.id]
                        ? 'Find the book'
                        : recent
                          ? 'See your slip'
                          : book.marks[t.id]
                            ? 'Back to the ribbon'
                            : 'Open the book'}
                    </button>
                    {ordered.length > 1 && (
                      <button data-nav onClick={() => turn((offset + 1) % ordered.length)}>
                        Something else
                      </button>
                    )}
                  </div>
                  <small>Try a page. Your place is kept if you leave.</small>
                </section>
              ) : !session ? (
                <Catalogue
                  key={section}
                  group={section}
                  list={tabs[section]}
                  preview={preview}
                  book={book}
                  enter={start}
                />
              ) : session.waiting ? (
                session.retry ? (
                  <>
                    <p role="alert">
                      This book hasn’t opened. Your ribbon is safe. You can try again or choose
                      another book.
                    </p>
                    <button data-nav data-nav-first onClick={() => start(t)}>
                      Try again
                    </button>
                  </>
                ) : (
                  <p role="status">Opening the book…</p>
                )
              ) : drawer ? (
                <Drawer {...{ t, open, look }} found={() => start(t, true)} />
              ) : session.binding ? (
                <Binding
                  t={t}
                  reopen={(at) => enter({ t, reading: true, at, practice: true })}
                  close={() => enter({ ...session, binding: false })}
                />
              ) : !reading ? (
                <Bound
                  t={t}
                  yes={currentValues[1] === 1}
                  typed={!!currentValues[2]}
                  practice={session.practice}
                  bind={() => enter({ ...session, binding: true })}
                  reopen={(recall) => enter({ t, reading: true, at: 0, practice: true, recall })}
                  another={() => {
                    enter(null);
                    choose('Invitation');
                    turn(0);
                  }}
                />
              ) : extra ? (
                extra.edition ? (
                  <LongRead
                    edition={extra.edition}
                    at={extra.at}
                    furthest={mark ?? 0}
                    turn={turnLong}
                    fold={back}
                    finish={finishLong}
                    extend={
                      hasReading(t, page.chapter.index + 1)
                        ? () => enter({ ...session, keepLength: !session.keepLength })
                        : null
                    }
                    keepLength={!!session.keepLength}
                  />
                ) : extra.failed ? (
                  <>
                    <p role="alert">The longer chapter couldn’t open. Your two ribbons are safe.</p>
                    <button data-nav data-nav-first onClick={longer}>
                      Try the longer chapter again
                    </button>
                  </>
                ) : (
                  <p role="status">Opening the longer chapter…</p>
                )
              ) : page ? (
                <section key={t.id + session.at + (session.long ? 'long' : '')}>
                  <small>
                    {t.isCircle
                      ? 'Evening ' + (page.chapter.index + 1) + ' of ' + t.chapters.length
                      : t.chapters.length > 1
                        ? 'Chapter ' + (page.chapter.index + 1) + ' of ' + t.chapters.length
                        : 'Reading'}{' '}
                    · {page.chapter.name}
                  </small>
                  {canUnfold && (
                    <div className="ls-row ls-length">
                      <button data-nav onClick={longer}>
                        {mark === undefined ? 'Read the longer chapter' : 'Open longer ribbon'}
                      </button>
                      <small>
                        {lengths.both
                          ? 'Two complete lengths. Each has its own ribbon.'
                          : 'Keep a separate place.'}
                      </small>
                    </div>
                  )}
                  {page.test ? (
                    <CloseRead t={t} chapter={page.chapter} finish={() => seek(session.at + 1)} />
                  ) : session.long && !session.recall ? (
                    <Continuous {...{ t, page, seek }} />
                  ) : (
                    <>
                      {session.recall ? (
                        <Recall
                          line={page.pair}
                          t={t}
                          leave={() => enter({ ...session, recall: false })}
                        />
                      ) : (
                        <Reading line={page.pair} t={t} />
                      )}
                      <div className="ls-row">
                        <button
                          data-nav
                          data-nav-first={!session.recall || undefined}
                          className="ls-next"
                          onClick={() => seek(session.at + 1)}
                        >
                          {t.pages[session.at + 1]?.test
                            ? t.isCircle
                              ? 'Join the circle'
                              : 'Meet the reader'
                            : 'Turn the page'}
                        </button>
                        <small>
                          Page {page.within + 1} of {page.chapter.lines.length}
                        </small>
                      </div>
                      {!session.recall && page.chapter.lines.length >= 5 && (
                        <button data-nav onClick={() => seek(session.at, true)}>
                          Read continuously
                        </button>
                      )}
                      {!session.recall && page.within === 0 && (
                        <small>Underlined words have a gloss. Tap one or choose Word help.</small>
                      )}
                    </>
                  )}
                  {page.test &&
                    t.sources &&
                    !session.recall &&
                    [13, 18, 23, 27].includes(page.chapter.index) && <Box t={t} />}
                  {page.test && t.inspectLeaf && page.chapter.index === 19 && !session.recall && (
                    <Lamp t={t} />
                  )}
                  {page.test &&
                    t.moments &&
                    !session.recall &&
                    (page.chapter.index === t.chapters.length - 1 ? (
                      <LastWord t={t} />
                    ) : (
                      <Table t={t} chapter={page.chapter.index + 1} />
                    ))}
                  {page.test && t.rehearsals && !session.recall && (
                    <Strip t={t} chapter={page.chapter.index + 1} />
                  )}
                  {t.replies && !session.recall && (!session.long || page.test) && (
                    <BlueThread t={t} page={page} furthest={Math.max(m[0], session.at)} />
                  )}
                  {session.at > 0 && (
                    <div className="ls-row">
                      <button data-nav onClick={() => seek(session.at - 1)}>
                        Back a page
                      </button>
                      {page.test && (
                        <button data-nav onClick={() => seek(page.chapter.start)}>
                          Read from the start
                        </button>
                      )}
                    </div>
                  )}
                </section>
              ) : (
                <Recommendation t={t} done={finish} />
              )}
            </article>
          </div>
        )}
      </div>
    </div>
  );
}
