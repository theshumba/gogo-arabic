import { useRef, useState, useLayoutEffect, useEffect } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { useMenuPad } from '../vault/deckInput.js';
import { canonical } from '../study/text.js';
import { visitorsBook } from './encounters.js';
import { anthology } from './bindings.js';
import { newspaper } from './clippings.js';
import { actionFor, Reading } from './Reading.jsx';
import { Room } from './Room.jsx';
import { Button, Earlier, Writing, ReadingSlip, Printed, Personal } from './Writing.jsx';
import { labels, partLabel } from './forms.js';
import { works } from './cases.js';
import {
  read,
  save,
  openTo,
  total,
  view,
  ready,
  started,
  positionOf,
  nextBook,
  change,
  plainCopy,
  noteKey,
} from './studio.js';
import './writers.css';

function Shelf({ s, allowed, act, mine, query, setQuery, returnHome }) {
  const [page, turn] = useState(0);
  const q = canonical(query.search.toLowerCase(), false);
  const filtered = works.filter((w) => allowed(w) && (!mine || started(s, w)));
  const groups = Object.keys(labels).filter((kind) => filtered.some((w) => w.form === kind));
  const areas = [...new Set(filtered.map((w) => w.world))];
  const shown = filtered.filter(
    (w) =>
      (!query.area || w.world === query.area) &&
      (!query.kind || w.form === query.kind) &&
      (!q ||
        canonical(
          [
            w.world,
            labels[w.form],
            w.title,
            w.id,
            w.about,
            ...(s.files[w.id]?.bound || []).flatMap((pair, j) =>
              [
                ...w.pages[j].parts.map((rows, k) => rows[pair[k]].ar),
                w.pages[j].witness.ar,
                w.pages[j].answers?.[pair[0]].ar,
              ].filter(Boolean)
            ),
          ]
            .join(' ')
            .toLowerCase(),
          false
        ).includes(q))
  );
  const offset = Math.min(page, Math.max(0, Math.ceil(shown.length / 5) - 1)) * 5;
  const set = (v) => {
    setQuery({ ...query, ...v });
    turn(0);
  };
  return (
    <div className="wl-paper">
      <h3>{mine ? 'My shelf' : 'Across the worlds'}</h3>
      {mine ? (
        <p>{total(s)} pages kept. Reopen a draft or look through your earlier pages.</p>
      ) : (
        <p>
          New rooms open as you travel. Visitors make one visit each. You can read your answer
          afterwards.
        </p>
      )}
      {groups.length > 1 && (
        <div className="wl-row wl-filters">
          {['', ...groups].map((k) => (
            <Button
              key={k}
              main={k === query.kind}
              aria-pressed={k === query.kind}
              onClick={() => set({ kind: k })}
            >
              {labels[k] || 'All'}
            </Button>
          ))}
        </div>
      )}
      {filtered.length > 2 && (
        <div className="wl-find">
          <input
            type="search"
            placeholder="Name or kept Arabic"
            aria-label="Find a work"
            dir="auto"
            value={query.search}
            onChange={(e) => set({ search: e.target.value })}
          />
          {areas.length > 1 && (
            <select
              data-nav
              aria-label="World"
              value={query.area}
              onChange={(e) => set({ area: e.target.value })}
            >
              <option value="">All worlds</option>
              {areas.map((a) => (
                <option value={a} key={a}>
                  {a}
                </option>
              ))}
            </select>
          )}
        </div>
      )}
      {shown.slice(offset, offset + 5).map((w, i) => (
        <Button key={w.id} data-work={w.id} first={!i} onClick={() => act('open', w.id)}>
          <small>
            {w.world} · {labels[w.form]}
            {w.form === 'news' && ' · ' + w.id.slice(-2)}
          </small>
          <strong>{w.title}</strong>
          <span>
            {s.files[w.id]?.draft
              ? 'Resume · '
              : ready(s, w)
                ? 'Read · '
                : started(s, w)
                  ? 'Continue · '
                  : 'Begin · '}
            {positionOf(s, w)} / {w.pages.length}
          </span>
        </Button>
      ))}
      {returnHome &&
        !mine &&
        (!query.kind || query.kind === 'project') &&
        (!query.area || query.area === 'Home') && (
          <p>
            For one last commission, take your bound manuscript home and talk to Mum in the kitchen.
          </p>
        )}
      {shown.length === 0 && (
        <p>{filtered.length ? 'Nothing matches here.' : 'Your first page will appear here.'}</p>
      )}
      {shown.length === 0 && filtered.length > 0 && (
        <Button onClick={() => set(blank)}>Show everything</Button>
      )}
      {shown.length > 5 && (
        <div className="wl-row">
          <Button disabled={!offset} onClick={() => turn(offset / 5 - 1)}>
            Previous
          </Button>
          <span>
            {offset + 1} to {Math.min(shown.length, offset + 5)} of {shown.length}
          </span>
          <Button disabled={offset + 5 >= shown.length} onClick={() => turn(offset / 5 + 1)}>
            More
          </Button>
        </div>
      )}
      <Button onClick={() => act(mine ? 'stacks' : 'owned')}>
        {mine ? 'Find a new piece' : 'My shelf'}
      </Button>
    </div>
  );
}
const blank = { search: '', area: '', kind: '' };
const actions = {
  book: 'Open the first page',
  news: 'Visit the quay',
  visitor: 'Meet this visitor',
  project: 'Take the commission',
  play: 'Read the first cue',
};
function Open({ v, act, s, help }) {
  const { book: w, page, i, draft, f } = v;
  return (
    <div className="wl-paper">
      <small>
        {w.world} · {labels[w.form]}
      </small>
      <h3>{w.title}</h3>
      <p>{w.about}</p>
      <Earlier s={s} v={v} act={act} help={help} />
      <div className="wl-inset">
        <small>
          {partLabel(w, i)} · {i + 1} of {w.pages.length}
        </small>
        <strong>{page.title}</strong>
        <p>
          {w.form === 'visitor'
            ? 'This visitor comes once. Your first line changes the answer you receive. You can read word by word or open a translation.'
            : w.form === 'news'
              ? 'Write for the people standing here. A week later, one of them will write back.'
              : w.form === 'project'
                ? 'Work with your first readers. Some pages become part of the finished copy. Your editorial notes stay beside them on your shelf.'
                : w.form === 'play'
                  ? 'Write the cues and replies for two actors. At the end, take a speaking part or let them perform your script.'
                  : 'Find a detail in Arabic, then put two lines together. Your reader will respond to what you keep.'}
        </p>
        <Button first main onClick={() => act('begin')}>
          {draft ? 'Resume writing' : i ? 'Continue writing' : actions[w.form]}
        </Button>
      </div>
      {f.bound.length > 0 && (
        <Button onClick={() => act('read', f.bound.length - 1)}>Read my last page</Button>
      )}
      <Button onClick={() => act('stacks')}>Choose another piece</Button>
    </div>
  );
}
function Kept(props) {
  const { s, v, act, help, show, notes, allowed } = props;
  const { book: w, i, page, f, selected } = v;
  const prior = noteKey(w, i);
  const hasNext = f.bound.length > i + 1;
  const next = nextBook(s, allowed);
  const move = hasNext
    ? () => act('read', i + 1)
    : f.draft || !ready(s, w)
      ? () => act('begin')
      : next
        ? () => act('open', next.id)
        : () => act('stacks');
  const text = hasNext
    ? 'Next kept page'
    : f.draft
      ? 'Resume writing'
      : !ready(s, w)
        ? {
            news: 'A week later',
            play: 'Rehearse the next scene',
            project: 'Next step',
            book: 'Write the next page',
          }[w.form]
        : next
          ? 'Next · ' + next.title
          : 'Choose another piece';
  return (
    <div className="wl-paper">
      <small>
        {w.title} · {partLabel(w, i)} · {i + 1} of {w.pages.length}
      </small>
      <h3>{page.title}</h3>
      <Printed v={v} help={help} note={notes[prior]} />
      <div className="wl-reply">
        <small>{w.form === 'play' ? 'Stage directions' : page.person + ' · After reading'}</small>
        <p>
          {selected[0].response} {selected[1].response}
        </p>
      </div>
      <Earlier {...props} />
      {ready(s, w) && actionFor(w) && (
        <Button main first data-performance onClick={() => props.point(0)}>
          {actionFor(w)}
        </Button>
      )}
      <Button first={!ready(s, w)} main={!ready(s, w)} data-next onClick={move}>
        {text}
      </Button>
      <div className="wl-row">
        {!!i && <Button onClick={() => act('read', i - 1)}>Previous page</Button>}
        <Button onClick={() => show(!help)}>{help ? 'Hide meaning' : 'Help with Arabic'}</Button>
        <Button onClick={props.copy}>Download this work (.txt)</Button>
      </div>
      {f.bound.length > 1 && (
        <details>
          <summary>Contents · {f.bound.length} pages kept</summary>
          {f.bound.map((_r, j) => (
            <Button key={j} disabled={j === i} onClick={() => act('read', j)}>
              {j + 1}. {w.pages[j].title}
            </Button>
          ))}
        </details>
      )}
      {w.form !== 'visitor' && !f.draft && (
        <Button onClick={() => act('revise')}>Rewrite this page</Button>
      )}
      <Personal {...props} />
      <details>
        <summary>Read the source</summary>
        <ReadingSlip {...props} />
      </details>
    </div>
  );
}
function download(s, notes, finished, paper, allowed) {
  const url = URL.createObjectURL(
    new Blob(
      [
        paper?.kind !== undefined
          ? anthology(s, notes, allowed, paper.kind)
          : paper?.reverse
            ? plainCopy(s, notes, true, true)
            : paper === 'visits'
              ? visitorsBook(s, notes, allowed)
              : paper
                ? newspaper(s, notes)
                : plainCopy(s, notes, finished),
      ],
      {
        type: 'text/plain;charset=utf-8',
      }
    )
  );
  const a = document.createElement('a');
  a.href = url;
  a.download =
    paper?.kind !== undefined
      ? 'My-home-pages-' + (paper.kind + 1) + '.txt'
      : paper?.reverse
        ? 'First-moments-' + s.work + '.txt'
        : paper === 'visits'
          ? 'My-visitors.txt'
          : paper
            ? 'My-harbour-paper.txt'
            : (finished ? 'Reading-copy-' : 'My-writing-') + s.work + '.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function fallback(s, allowed) {
  if (allowed(works.find((w) => w.id === s.work))) return s;
  return change(s, 'open', works.find(allowed)?.id);
}
export default function Writers({ opening, placeId, onClose, onActivity }) {
  const allowed = (w) => openTo(w, opening, placeId);
  const [file] = useState(() => read());
  const [s, update] = useState(() => fallback(file.state, allowed));
  const v = view(s);
  const [notes, annotate] = useState({});
  const [help, explain] = useState({ key: s.work, on: v.book.form !== 'visitor' });
  const [warning, warn] = useState(file.locked);
  const [query, setQuery] = useState(blank);
  const [away, confirm] = useState(false);
  const [station, visit] = useState(null);
  const [scene, point] = useState(null);
  const [copied, setCopied] = useState('');
  const wrap = useRef(null),
    paper = useRef(null);
  const hand = useRef(s);
  const { stage, book, draft } = v;
  const shelf = ['stacks', 'owned'].includes(s.mode);
  const gesture = (op, value) => {
    const next = change(hand.current, op, value, allowed);
    if (next === hand.current) return false;
    hand.current = next;
    point(null);
    if (!file.locked) warn(!save(next));
    setCopied('');
    if (['stacks', 'owned', 'open'].includes(op)) {
      setQuery(blank);
    }
    if (op === 'open' && next.work !== s.work)
      explain({ key: next.work, on: view(next).book.form !== 'visitor' });
    visit(null);
    update(next);
    return true;
  };
  function edit(k, value) {
    setCopied('');
    annotate((old) => ({ ...old, [k]: value }));
  }
  const unsaved = works.filter((w) => w.pages.some((_, i) => notes[noteKey(w, i)]?.trim()));
  function copy(w = book, finished = false, paper = false) {
    try {
      download({ ...s, work: w.id, mode: 'invite' }, notes, finished, paper, allowed);
      setCopied(
        'Text copy requested · ' +
          (paper?.kind !== undefined
            ? 'My home pages'
            : paper === 'visits'
              ? 'My visitors'
              : paper === true
                ? 'Harbour paper'
                : w.title)
      );
    } catch {
      setCopied('The download did not open. Keep the room open and copy your writing by hand.');
    }
  }
  function visitMum(id) {
    if (unsaved.length) confirm(id);
    else onActivity('mumsRoad', id);
  }
  function leave() {
    if (unsaved.length) confirm(true);
    else onClose();
  }
  function back() {
    if (away) confirm(false);
    else if (station !== null) visit(null);
    else if (scene !== null) point(null);
    else if (shelf) gesture('open', s.work);
    else leave();
  }
  const panel = away
    ? 'close'
    : scene !== null
      ? 'show' + scene
      : station !== null
        ? 'station' + station
        : stage;
  const anchor =
    s.work +
    panel +
    v.i +
    (stage === 'sort' ? '/' + draft.proof : stage === 'choose' ? v.pair.length : '');
  useNavKeys(wrap, {
    onBack: back,
    onKey(e) {
      if (e.target?.matches?.('input,textarea,select')) {
        if (e.code === 'Escape') e.target.blur();
        return true;
      }
      // Native controls and summaries inside a folded source should not
      // trap focus when the player is navigating solely by arrows.
      const arrow = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.code);
      if (arrow >= 0) {
        const buttons = [...wrap.current.querySelectorAll('button:enabled,summary')].filter(
          (el) => el.getClientRects().length
        );
        if (buttons.length) {
          e.preventDefault();
          const at = buttons.indexOf(document.activeElement);
          buttons[
            at < 0 ? 0 : (at + (arrow % 2 ? 1 : -1) + buttons.length) % buttons.length
          ].focus();
          return true;
        }
      }
      if (e.target?.tagName === 'SUMMARY') {
        if (['Space', 'Enter'].includes(e.code)) return true;
        if (e.code === 'KeyZ') {
          e.preventDefault();
          if (!e.repeat) e.target.click();
          return true;
        }
      }
      if (e.target?.matches?.('button.wl-hit') && ['Enter', 'Space', 'KeyZ'].includes(e.code)) {
        e.preventDefault();
        if (!e.repeat) e.target.click();
        return true;
      }
      return false;
    },
  });
  useMenuPad(wrap, true, back);
  useLayoutEffect(() => {
    const node = wrap.current;
    node.scrollTop = 0;
    paper.current.scrollTop = 0;
    const focus =
      paper.current.querySelector('[data-nav-first]:not(:disabled),h3[tabindex]') ||
      paper.current.querySelector('button:enabled');
    focus?.focus({ preventScroll: true });
  }, [anchor]);
  useEffect(() => {
    if (!unsaved.length) return;
    function hold(e) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener('beforeunload', hold);
    return () => window.removeEventListener('beforeunload', hold);
  }, [unsaved.length]);
  const props = {
    s,
    v,
    act: gesture,
    help: help.key === s.work && help.on,
    show: (on) => explain({ key: s.work, on }),
    allowed,
    copy: () => copy(),
    clean: () => copy(book, true),
    beginning: () => copy(book, true, { reverse: true }),
    gather: (kind) => copy(book, true, { kind }),
    journal: () => copy(book, true, true),
    visitors: () => copy(book, true, 'visits'),
    visitMum: onActivity ? visitMum : undefined,
    notes,
    point,
    edit,
  };
  const full = away || shelf || stage === 'invite' || (scene !== null && book.form === 'play');
  function look(i) {
    if (i === 3) return gesture('stacks');
    if (i === 1 && shelf && ready(s, book) && !draft) return gesture('open', book.id);
    if (i === 1) return gesture('begin') || visit(null);
    if (i === 2) return gesture('owned');
    if (shelf && ready(s, book) && !draft) return gesture('open', book.id);
    if (shelf || stage === 'invite') return gesture('begin');
    visit(0);
  }
  return (
    <div className="screen-dim wl-wrap" role="dialog" aria-modal="true" aria-label="Writing room">
      <section className={'ppanel wl-panel ' + (full ? 'wl-full' : 'wl-work')} ref={wrap}>
        <header className="wl-bar">
          <strong>Writing room</strong>
          {!away && (
            <nav className="wl-row">
              <Button onClick={() => (shelf ? back() : gesture('stacks'))}>
                {shelf ? 'Return' : 'Browse'}
              </Button>
              {!shelf && <Button onClick={() => gesture('owned')}>My shelf</Button>}
              <Button onClick={leave}>Close</Button>
            </nav>
          )}
        </header>
        {warning && (
          <p role="alert">
            This writing couldn’t be saved on this device. Keep a text copy before you leave.
          </p>
        )}
        <div className="wl-desk">
          {!away && (
            <div className="wl-left">
              <Room
                book={book}
                page={scene !== null && book.form === 'play' ? scene + 1 : positionOf(s, book)}
                bound={total(s)}
                target={station ?? (scene !== null ? 1 : v.target)}
                visit={look}
              />
              <div className="wl-row">
                <small>Draft Arabic</small>
                <span>
                  {scene !== null || away ? (
                    <Button onClick={() => point(null)}>Return</Button>
                  ) : (
                    labels[book.form]
                  )}
                </span>
              </div>
              {!!draft && !shelf && stage !== 'invite' && (
                <div className="wl-guide">
                  <strong>{book.title}</strong>
                  {['Reader', 'Write', 'Read back'].map((x, k) => (
                    <span key={x} aria-current={v.target === k ? 'step' : undefined}>
                      {k + 1}. {x}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
          <main ref={paper} className="wl-right">
            {copied && <small role="status">{copied}</small>}
            {away ? (
              <div className="wl-paper">
                <h3>Keep your personal writing?</h3>
                <p>
                  Only the guided lines return next time. Your private words leave with you when the
                  room closes.
                </p>
                {unsaved.map((w) => (
                  <Button key={w.id} onClick={() => copy(w)}>
                    Download {w.title} (.txt)
                  </Button>
                ))}
                <Button main first onClick={() => confirm(false)}>
                  Stay in the room
                </Button>
                {typeof away === 'string' ? (
                  <Button onClick={() => onActivity('mumsRoad', away)}>
                    Visit Mum without keeping private text in the game
                  </Button>
                ) : (
                  <Button onClick={onClose}>Close without keeping private text in the game</Button>
                )}
              </div>
            ) : station !== null ? (
              <div className="wl-paper">
                <ReadingSlip {...props} />
                <Button main first onClick={() => visit(null)}>
                  Return to my page
                </Button>
              </div>
            ) : shelf ? (
              <Shelf
                {...props}
                key={s.mode}
                mine={s.mode === 'owned'}
                returnHome={!!(opening?.facts?.boundManuscript && !opening?.facts?.heardMumRoad)}
                query={query}
                setQuery={setQuery}
              />
            ) : scene !== null ? (
              <Reading {...props} />
            ) : stage === 'invite' ? (
              <Open {...props} />
            ) : stage === 'read' ? (
              <Kept key={anchor} {...props} />
            ) : (
              <Writing key={anchor} {...props} />
            )}
          </main>
        </div>
      </section>
    </div>
  );
}
