import ReadingGuide from '../study/slips/Slip.jsx';
import { useState, useEffect, useRef } from 'react';
import { useSettings } from '../shell/settings.js';
import { useNavKeys } from '../shell/keys.js';
import { buttonEdges } from '../expedition/fieldPad.js';
import { readCorrespondence, sendChoice } from './correspondence.js';
import {
  available,
  enclosureVisible,
  incoming,
  meanings,
  nextStory,
  spell,
  tiles,
  writers,
} from './threads.js';
import { desk, width, height, places } from './sortingRoom.js';
import './correspondence.css';

const boxes = places.filter(([, kind]) => kind === 'mail');
const progress = (story, book) => book.threads[story.id]?.length || 0;
const done = (writer, book) => writer.stories.filter((s) => progress(s, book) === 4).length;
const choose = (who, book) => who.find((w) => w.stories.some((t) => t.id === book.last)) || who[0];
const drawers = (who) =>
  writers
    .map((w) => who.includes(w))
    .map(Number)
    .join('');

function Room({ writer, count, lit, select }) {
  const canvas = useRef(null);
  const { reducedMotion } = useSettings();
  useEffect(() => {
    const g = canvas.current.getContext('2d');
    let i = 0;
    const tick = () => desk(g, writer.i, count, Array.from(lit, Number), i++ % 4);
    tick();
    if (reducedMotion || !select) return;
    const id = setInterval(tick, 580);
    return () => clearInterval(id);
  }, [writer, count, lit, reducedMotion, select]);
  return (
    <canvas
      width={width}
      height={height}
      ref={canvas}
      aria-hidden="true"
      onClick={
        select
          ? (e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const u = ((e.clientX - rect.left) * width) / rect.width,
                v = ((e.clientY - rect.top) * height) / rect.height;
              const idx = boxes.findIndex(
                ([, , x, y, w, h]) => u >= x && v >= y && u < x + w && v < y + h
              );
              if (lit[idx] === '1') select(writers[idx]);
            }
          : undefined
      }
    />
  );
}

export function LongLetters({ mail, open }) {
  const book = readCorrespondence();
  const who = available(mail, book);
  const writer = choose(who, book);
  if (!writer) return null;
  return (
    <button className="ink-door" data-nav onClick={open} aria-label="Long letters">
      <Room writer={writer} count={progress(nextStory(writer, book), book)} lit={drawers(who)} />
      <span>
        <strong>Long letters</strong>
        <small>
          {book.last ? 'Return to ' : 'Write to '}
          {writer.name} ›
        </small>
      </span>
    </button>
  );
}

// One moving highlight, no sound. The original text stays selectable, even
// when paused. Applying pace or stepping is always an explicit reader action.
function Sheet({ line, caption = false, controls = true }) {
  const [shown, show] = useState(false);
  const [cursor, set] = useState(-1);
  const [pace, play] = useState(0);
  const paper = useRef(null);
  const words = line.ar.split(' ');
  const end = words.length - 1;
  useEffect(() => {
    if (!pace) return;
    const id = setTimeout(() => (cursor >= end ? play(0) : set(cursor + 1)), pace);
    return () => clearTimeout(id);
  }, [pace, cursor, end]);
  // Follow long enclosures within the desk, keeping Stop in reach. Starting
  // a second sheet in the transcript stops the preceding moving highlight.
  useEffect(() => {
    if (cursor < 0 || !paper.current) return;
    const sheet = paper.current;
    const frame = sheet.closest('.post-frame');
    if (!frame) return;
    const handoff = () => {
      play(0);
      set(-1);
    };
    for (const other of frame.querySelectorAll('.ink-playing')) {
      if (other !== sheet) other.dispatchEvent(new Event('inkleave'));
    }
    sheet.addEventListener('inkleave', handoff);
    return () => sheet.removeEventListener('inkleave', handoff);
  }, [cursor]);
  useEffect(() => {
    if (cursor < 0 || !paper.current) return;
    const sheet = paper.current;
    const frame = sheet.closest('.post-frame');
    const pos = sheet.querySelector('.ink-mark')?.getBoundingClientRect();
    if (!frame || !pos) return;
    const bounds = frame.getBoundingClientRect();
    const controls = sheet.querySelector('.ink-controls');
    const safeTop = bounds.top + 18;
    const safeBottom = bounds.bottom - (controls?.offsetHeight || 0) - 28;
    if (pos.top < safeTop || pos.bottom > safeBottom) frame.scrollTop += pos.top - safeTop - 18;
  }, [cursor]);
  function step(n) {
    play(0);
    set(Math.max(0, Math.min(end, cursor + n)));
  }
  return (
    <section ref={paper} className={'ink-sheet' + (cursor >= 0 ? ' ink-playing' : '')}>
      <p dir="rtl" lang="ar" className="ink-ar" tabIndex={-1}>
        {words.map((w, i) => (
          <span key={i}>
            <span className={i === cursor ? 'ink-mark' : ''}>{w}</span>
            {i === end ? '' : ' '}
          </span>
        ))}
      </p>
      {controls && <ReadingGuide row={line} onHelp={() => play(0)} />}
      {(caption || shown) && <p className="ink-sub">{line.en}</p>}
      {controls && (
        <div className="ink-controls">
          <button
            data-nav
            onClick={() => {
              if (cursor < 0 || (!pace && cursor === end)) set(0);
              play(pace ? 0 : 850);
            }}
          >
            {pace ? 'Pause' : cursor === end ? 'Read again' : 'Word by word'}
          </button>
          {cursor >= 0 && (
            <>
              <button
                data-nav
                onClick={() => step(-1)}
                disabled={cursor === 0}
                aria-label="Previous word"
              >
                ‹
              </button>
              <span>
                {cursor + 1}/{end + 1}
              </span>
              <button
                data-nav
                onClick={() => step(1)}
                disabled={cursor === end}
                aria-label="Next word"
              >
                ›
              </button>
              {pace > 0 && (
                <button data-nav onClick={() => play(pace === 850 ? 1550 : 850)}>
                  {pace === 850 ? 'Slow' : 'Normal'}
                </button>
              )}
              <button
                data-nav
                onClick={() => {
                  set(-1);
                  play(0);
                }}
              >
                Stop
              </button>
            </>
          )}
          {!caption && (
            <button data-nav onClick={() => show(!shown)} aria-pressed={shown}>
              {shown ? 'Hide caption' : 'English caption'}
            </button>
          )}
        </div>
      )}
    </section>
  );
}

function Compose({ options, pick, post, rehearsal, back }) {
  const line = options[pick];
  const bank = tiles(options, pick);
  const [used, setUsed] = useState([]);
  const [hint, give] = useState(false);
  const [type, change] = useState(false);
  const [draft, write] = useState('');
  const [message, tell] = useState('');
  const head = useRef(null);

  const words = line.ar.split(' ');
  const answer = type ? draft : used.map((i) => bank[i].word).join(' ');
  const right = spell(answer) === spell(line.ar);
  const mismatch = type
    ? spell(answer)
        .split(' ')
        .findIndex((w, i) => spell(words[i] || '') !== w)
    : -1;
  useEffect(() => {
    if (!type) head.current?.querySelector(right ? '[data-send]' : '[data-tile]:enabled')?.focus();
  }, [type, right, used]);
  function add(i) {
    if (spell(bank[i].word) !== spell(words[used.length])) {
      tell('Try another word here, or uncover the next one.');
      return;
    }
    setUsed([...used, i]);
    give(false);
    tell('');
  }
  return (
    <section className="ink-pen" ref={head}>
      <div className="post-row">
        <strong>Write “{line.en}”</strong>
        <button data-nav onClick={back}>
          Other reply
        </button>
      </div>
      {type ? (
        <textarea
          data-nav
          dir="rtl"
          lang="ar"
          aria-label="Type your reply"
          autoComplete="off"
          spellCheck="false"
          maxLength={500}
          rows="2"
          autoFocus
          value={draft}
          onChange={(e) => {
            write(e.target.value);
            tell('');
          }}
        />
      ) : (
        <p className="ink-strip" dir="rtl" lang="ar" aria-live="polite">
          {right ? line.ar : answer + ' ···'}
        </p>
      )}
      {right ? (
        <div className="ink-confirm">
          {type && (
            <p className="ink-ar" dir="rtl" lang="ar">
              {line.ar}
            </p>
          )}
          <button className="post-strong" data-nav data-send onClick={() => post(pick)}>
            {rehearsal ? 'See practice reply' : 'Send reply'}
          </button>
        </div>
      ) : (
        <>
          {!type && (
            <div dir="rtl" className="ink-tiles">
              {bank.map(({ word }, i) => (
                <button
                  key={i}
                  data-nav
                  data-tile
                  lang="ar"
                  disabled={used.includes(i)}
                  onClick={() => add(i)}
                >
                  {word}
                </button>
              ))}
            </div>
          )}
          {hint && (
            <p className="ink-cue">
              {type ? 'Copy in Arabic' : 'Next word'}{' '}
              <b lang="ar" dir="rtl">
                {type ? line.ar : words[used.length]}
              </b>
            </p>
          )}
          <p role="status">
            {message ||
              (type
                ? 'Vowels and punctuation are optional. Only the choice is saved.'
                : 'Pick the words in order. Your reply fills from right to left.')}
          </p>
        </>
      )}
      <div className="ink-controls">
        {type && !right && (
          <button
            data-nav
            onClick={() =>
              tell(
                'Look again at word ' +
                  (mismatch === -1 ? spell(answer).split(' ').length + 1 : mismatch + 1) +
                  '.'
              )
            }
          >
            Check writing
          </button>
        )}
        {!type && !!used.length && (
          <button
            data-nav
            onClick={() => {
              setUsed(used.slice(0, -1));
              tell('');
              give(false);
            }}
          >
            Undo
          </button>
        )}
        {!right && (
          <button data-nav onClick={() => give(!hint)}>
            {hint ? 'Hide help' : type ? 'Show model' : 'Next word'}
          </button>
        )}
        <button
          data-nav
          onClick={() => {
            change(!type);
            tell('');
            give(false);
          }}
        >
          {type ? 'Use tiles' : 'Type Arabic'}
        </button>
      </div>
    </section>
  );
}

function Margin({ story }) {
  const [shown, show] = useState(false);
  const [attempt, chooseWord] = useState('');
  const found = attempt === story.target;
  const words = [
    ...new Set(
      incoming(story, [])
        .ar.replace(/[\p{P}]/gu, '')
        .split(/\s+/u)
    ),
  ];
  return (
    <div className="ink-margin">
      <button data-nav aria-expanded={shown} onClick={() => show(!shown)}>
        {shown ? 'Fold note' : 'Find a word · Grammar'}
      </button>
      {shown && (
        <>
          <p>{story.question}</p>
          <div dir="rtl" className="ink-tiles">
            {words.map((w, i) => (
              <button
                key={i}
                lang="ar"
                data-nav
                aria-pressed={attempt === w}
                onClick={() => chooseWord(w)}
              >
                {w}
              </button>
            ))}
          </div>
          <p role="status">
            {found ? (
              <>
                <b dir="rtl" lang="ar">
                  {story.target}
                </b>{' '}
                · {story.reason}
              </>
            ) : attempt ? (
              'Try another word.'
            ) : (
              'Pick a word from the first letter.'
            )}
          </p>
          {!found && (
            <button data-nav onClick={() => chooseWord(story.target)}>
              Show me
            </button>
          )}
        </>
      )}
    </div>
  );
}
function Turn({ story, trail, post, rehearsal }) {
  const [read, pass] = useState(false);
  const [guess, tryIt] = useState('');
  const [pick, plan] = useState(null);
  const ref = useRef(null);
  const line = incoming(story, trail);
  const options = story.turns[trail.length].options;
  useEffect(() => {
    if (pick === null) ref.current?.querySelector('[data-nav-first]')?.focus();
  }, [read, pick]);
  return (
    <div ref={ref}>
      <Sheet line={line} caption={read} />
      {!trail.length && pick === null && <Margin story={story} />}
      {pick !== null ? (
        <Compose {...{ options, pick, post, rehearsal }} back={() => plan(null)} />
      ) : (
        <section className="ink-ask">
          <strong>{read ? 'What would you like to say?' : 'Which message arrived?'}</strong>
          <div className="post-options">
            {read
              ? options.map(({ en }, i) => (
                  <button key={i} data-nav data-nav-first={!i || undefined} onClick={() => plan(i)}>
                    {en}
                  </button>
                ))
              : meanings(story, trail).map((s, i) => (
                  <button
                    key={s}
                    data-nav
                    data-nav-first={!i || undefined}
                    onClick={() => (s === line.en ? pass(true) : tryIt(s))}
                  >
                    {s}
                  </button>
                ))}
          </div>
          {!read && guess && (
            <p role="status">That belongs to a different letter. Try the English caption.</p>
          )}
        </section>
      )}
    </div>
  );
}

function Transcript({ story, trail, writer }) {
  return (
    <section className="ink-record">
      {trail.map((pick, k) => (
        <div key={k}>
          <strong>
            {k + 1} · {writer.name}
          </strong>
          <Sheet line={incoming(story, trail, k)} />
          <div className="ink-sent">
            <strong>You</strong>
            <Sheet line={story.turns[k].options[pick]} />
          </div>
        </div>
      ))}
    </section>
  );
}

function usePostPad(ref) {
  useEffect(() => {
    if (!navigator.getGamepads) return;
    const edge = buttonEdges();
    const timer = setInterval(() => {
      if (document.hidden || !ref.current) return;
      const key = edge(Array.from(navigator.getGamepads()).find(Boolean), performance.now());
      if (!key) return;
      const list = [...ref.current.querySelectorAll('[data-nav]:enabled')];
      const active = document.activeElement;
      const i = list.indexOf(active);
      if (key === 'back') ref.current.querySelector('[data-back]')?.click();
      else if (key === 'accept') list[i]?.click();
      else if (key.startsWith('Arrow') && list.length)
        list[
          (i + (key === 'ArrowDown' || key === 'ArrowRight' ? 1 : -1) + list.length) % list.length
        ].focus();
    }, 60);
    return () => clearInterval(timer);
  }, [ref]);
}

export function Correspondence({ mail, bound, leave, onClose }) {
  const [book, update] = useState(readCorrespondence);
  const who = available(mail, book);
  const [writer, visit] = useState(() => choose(who, book));
  const [story, open] = useState(null);
  const [mock, rehearse] = useState(null);
  const [history, look] = useState(false);
  const [failed, warn] = useState(false);
  const ref = useRef(null);
  const page = useRef(null);
  const selected = story || nextStory(writer, book);
  const rehearsal = mock !== null;
  const trail = mock || book.threads[selected.id] || [];
  const count = trail.length;
  const finished = count === 4;
  const left = writer.stories.filter((t) => progress(t, book) < 4 && t !== story);
  const next =
    left.find((t) => writer.stories.indexOf(t) > writer.stories.indexOf(story)) || left[0];
  const { largeText } = useSettings();
  function turn(t, m = null) {
    open(t);
    rehearse(m);
    look(false);
    warn(false);
  }
  function back() {
    if (history) look(false);
    else if (rehearsal) turn(story);
    else if (story) turn(null);
    else leave();
  }
  useNavKeys(ref, { onBack: back });
  usePostPad(ref);
  useEffect(() => {
    const p = page.current;
    if (p) {
      p.scrollTop = 0;
      p.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
    }
  }, [story, count, writer, history, rehearsal]);
  function send(pick) {
    if (rehearsal) {
      rehearse([...trail, pick]);
      return;
    }
    const current = sendChoice(book, story.id, pick);
    if (current) {
      update(current);
      warn(false);
    } else warn(true);
  }
  return (
    <div
      className={'post-desk ink-desk' + (largeText ? ' ink-big' : '')}
      role="dialog"
      aria-modal="true"
      aria-label="Long letters"
      ref={ref}
    >
      <div className="post-frame" ref={page}>
        <header className="post-row">
          <button data-nav data-back onClick={back}>
            {history
              ? 'Back to letter'
              : rehearsal
                ? 'End practice'
                : story
                  ? 'All letters'
                  : 'Short letters'}
          </button>
          <h2>{story ? writer.name : 'Long letters'}</h2>
          <button data-nav onClick={onClose}>
            Close
          </button>
        </header>
        {!story ? (
          <div className="ink-home">
            <section>
              <Room writer={writer} count={count} lit={drawers(who)} select={visit} />
              <div className="post-row ink-welcome">
                <h3>
                  {writer.name} · {writer.place}
                </h3>
                <span>
                  {done(writer, book)} / {writer.stories.length} complete
                </span>
              </div>
              <button className="ink-open" data-nav data-nav-first onClick={() => turn(selected)}>
                <strong>
                  {count === 4 ? 'Read again' : count ? 'Continue' : 'Open'} · {selected.title} ›
                </strong>
                <small>{count} of 4 replies sent</small>
              </button>
              <p>
                Read the Arabic, choose a reply and put it into words. What you send changes the
                next letter.
              </p>
              <nav className="ink-who" aria-label="Writers">
                {who.map((w) => (
                  <button
                    key={w.code}
                    data-nav
                    aria-pressed={w === writer}
                    onClick={() => visit(w)}
                  >
                    {w.name}
                  </button>
                ))}
              </nav>
              {who.length < writers.filter((w) => w.stories.length).length && (
                <p>Pass district trials to hear from other writers.</p>
              )}
            </section>
            <nav className="ink-pile" aria-label={'Letters from ' + writer.name}>
              {writer.stories.map((t) => {
                const n = progress(t, book);
                return (
                  <button data-nav key={t.id} onClick={() => turn(t)}>
                    <span>
                      {t.title}
                      {t.bonus.length > 0 && <small>Enclosure</small>}
                    </span>
                    <span>{n === 4 ? 'Filed' : n ? n + '/4' : 'New'}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        ) : (
          <article className="post-letter ink-page">
            <header>
              <div>
                <small>
                  {rehearsal ? 'Practice · Nothing saved' : writer.place} ·{' '}
                  {history
                    ? 'Correspondence'
                    : finished
                      ? 'Last note'
                      : 'Letter ' + (count + 1) + ' of 4'}
                </small>
                <h3>{story.title}</h3>
              </div>
              {count > 0 && !history && (
                <button data-nav onClick={() => look(true)}>
                  Earlier letters
                </button>
              )}
            </header>
            {history ? (
              <>
                <Transcript {...{ story, trail, writer }} />
                <button className="post-strong" data-nav data-nav-first onClick={back}>
                  Back to letter
                </button>
              </>
            ) : finished ? (
              <>
                <Sheet key={story.id + trail.join('')} line={incoming(story, trail)} />
                <Margin key={story.id} story={story} />
                {story.bonus.map((line, k) =>
                  !enclosureVisible(story, k, bound) ? (
                    <p key={k}>
                      One last page waits for you after you bind the manuscript at the Palace.
                    </p>
                  ) : (
                    <section className="ink-extra" key={k}>
                      <h3>{k ? 'A postscript' : 'Inside the envelope'}</h3>
                      <Sheet line={line} />
                    </section>
                  )
                )}
                <div className="ink-controls">
                  {rehearsal ? (
                    <button className="post-strong" data-nav data-nav-first onClick={back}>
                      End practice
                    </button>
                  ) : (
                    <>
                      {next && (
                        <button
                          className="post-strong"
                          data-nav
                          data-nav-first
                          onClick={() => turn(next)}
                        >
                          Next · {next.title} ›
                        </button>
                      )}
                      <button
                        data-nav
                        data-nav-first={!next || undefined}
                        onClick={() => turn(story, [])}
                      >
                        Try another path
                      </button>
                    </>
                  )}
                </div>
              </>
            ) : (
              <Turn
                key={[story.id, count, rehearsal].join('-')}
                {...{ story, trail, post: send, rehearsal }}
              />
            )}
            {failed && (
              <p role="alert">
                Couldn’t file this reply. Check storage or reopen the desk to pick up changes from
                another tab.
              </p>
            )}
            {!history && !finished && !rehearsal && (
              <button className="ink-rehearse" data-nav onClick={() => turn(story, trail.slice())}>
                Practise from here
              </button>
            )}
          </article>
        )}
        <footer>
          Original Arabic draft · Silent reading ·{' '}
          {rehearsal ? 'Practice stays on this page' : 'Replies stay in the game'}
        </footer>
      </div>
    </div>
  );
}
