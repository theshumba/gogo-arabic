import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useRef, useState } from 'react';
import { canonical, mix } from '../study/text.js';
import { wordGuide, clues, noteWords, sufficient, tileFeedback } from './catalogue.js';
export function Ar({ children }) {
  return (
    <span className="ls-ar" dir="rtl" lang="ar">
      {children}
    </span>
  );
}
export function Reading({ line, t, first = false }) {
  const [caption, show] = useState(false),
    [cursor, select] = useState(-1),
    [run, play] = useState(false);
  const words = line.words || line.ar.split(/\s+/);
  const last = words.length - 1;
  const focus = words[cursor],
    entry = focus && wordGuide(t, focus);
  const done = cursor === last;
  useEffect(() => {
    if (!run) return;
    const timer = setTimeout(
      () => {
        if (done) play(false);
        else select(cursor + 1);
      },
      /[.،؟!]$/u.test(focus) ? 1300 : 760
    );
    return () => clearTimeout(timer);
  }, [cursor, done, focus, run]);
  function seek(n) {
    play(false);
    select(n);
  }
  return (
    <div className="ls-reading">
      <p className="ls-line" dir="rtl" lang="ar">
        {words.map((w, i) => {
          const term = wordGuide(t, w);
          const text = i === cursor ? <mark>{w}</mark> : w;
          return (
            <span key={i}>
              {i ? ' ' : ''}
              {term ? (
                <button
                  type="button"
                  data-nav
                  className="ls-term"
                  aria-pressed={cursor === i}
                  onClick={() => seek(i === cursor ? -1 : i)}
                >
                  {text}
                </button>
              ) : (
                text
              )}
            </span>
          );
        })}
      </p>
      <ReadingGuide row={line} onHelp={() => play(false)} />
      {entry && (
        <p className="ls-gloss" role="status">
          <Ar>{entry.ar}</Ar> <span>{entry.say}</span> · {entry.en}
        </p>
      )}
      {caption && <p className="ls-caption">{line.en}</p>}
      <div className="ls-row">
        <button data-nav aria-expanded={caption} onClick={() => show(!caption)}>
          {caption ? 'Fold caption' : 'Show meaning'}
        </button>
        <button
          data-nav
          data-nav-first={first || undefined}
          onClick={() => {
            if (cursor < 0 || done) select(0);
            play(!run);
          }}
        >
          {run ? 'Pause' : cursor >= 0 && !done ? 'Resume' : 'Pace words'}
        </button>
        {cursor >= 0 && (
          <button data-nav aria-label="Previous word" onClick={() => seek(cursor - 1)}>
            ‹
          </button>
        )}
        <button data-nav aria-label="Next word" onClick={() => seek(done ? -1 : cursor + 1)}>
          ›
        </button>
      </div>
    </div>
  );
}
export function Recall({ line, t, leave }) {
  const [count, reveal] = useState(1);
  const done = count >= line.words.length;
  return (
    <div className="ls-reading">
      <p>
        {done
          ? 'Compare the words you remembered.'
          : 'Recall the rest as you read. Take one word at a time if you need it.'}
      </p>
      <p className="ls-line" dir="rtl" lang="ar" aria-live="polite">
        {line.words.slice(0, count).join(' ')}
        {!done && ' …'}
      </p>
      <small>
        {count} of {line.words.length} words · {t.reader}
      </small>
      <div className="ls-row">
        <button data-nav data-nav-first disabled={done} onClick={() => reveal(count + 1)}>
          Uncover a word
        </button>
        <button data-nav onClick={() => reveal(done ? 1 : line.words.length)}>
          {done ? 'Cover again' : 'Uncover the page'}
        </button>
        <button data-nav onClick={leave}>
          Return to print
        </button>
      </div>
      {done && <p className="ls-caption">{line.en}</p>}
    </div>
  );
}
export function CloseRead({ t, chapter, finish, finishLabel }) {
  const [stage, turn] = useState(chapter.variant ? 'variant' : 'proof'),
    [slip, warn] = useState(false),
    [help, show] = useState(false);
  const { check, lines, variant: v } = chapter;
  const seed = t.id + chapter.index;
  const panes = clues(chapter, seed);
  const root = useRef(null);
  useEffect(() => {
    root.current.closest('.ls-frame').scrollTop = 0;
    root.current.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [stage]);
  function choose(right, next) {
    if (!right) {
      warn(true);
      return;
    }
    warn(false);
    show(false);
    turn(next);
  }
  const passage = lines[check.at];
  return (
    <section ref={root} className="ls-proof">
      {stage === 'variant' && (
        <>
          <small>At the copyist’s desk · Page {v.at + 1}</small>
          <h3>{v.ask}</h3>
          <p lang="ar" className="ls-line" dir="rtl">
            {v.line}
          </p>
          <div className="ls-options">
            {mix([v.answer, v.miss], seed + 'edition').map((word, i) => (
              <button
                key={word}
                data-nav
                data-nav-first={!i || undefined}
                onClick={() => choose(word === v.answer, 'restored')}
              >
                <Ar>{word}</Ar>
              </button>
            ))}
          </div>
          {slip && <p role="status">{v.why}</p>}
          <button data-nav aria-expanded={help} onClick={() => show(!help)}>
            {help ? 'Close the source' : 'Compare the source'}
          </button>
          {help && <Reading line={lines[v.at]} t={t} />}
        </>
      )}
      {stage === 'restored' && (
        <>
          <small>Restored · Page {v.at + 1}</small>
          <p lang="ar" className="ls-line" dir="rtl">
            {v.line.split('…')[0]}
            <strong>{v.answer}</strong>
            {v.line.split('…')[1]}
          </p>
          <p>{v.why}</p>
          <button data-nav data-nav-first className="ls-next" onClick={() => turn('proof')}>
            Find the evidence
          </button>
        </>
      )}
      {stage === 'proof' && (
        <>
          <small>{t.isCircle ? 'At the table' : 'A folded corner'}</small>
          <h3>Which page says this?</h3>
          <p>{passage.en}</p>
          <div className="ls-options">
            {panes.map(({ i, line }, j) => (
              <button
                key={i}
                data-nav
                data-nav-first={!j || undefined}
                onClick={() => choose(i === check.at, 'meaning')}
              >
                <small>Page {i + 1}</small>
                <Ar>{line.ar}</Ar>
                {help && <span>{line.en}</span>}
              </button>
            ))}
          </div>
          {slip && (
            <p role="status">Look for the same details. Compare the pages or turn back a leaf.</p>
          )}
          <button data-nav aria-expanded={help} onClick={() => show(!help)}>
            {help ? 'Fold captions' : 'Compare pages'}
          </button>
        </>
      )}
      {stage === 'meaning' && (
        <>
          <small>{t.reader} asks</small>
          <h3>{check.ask}</h3>
          <div className="ls-options">
            {mix([check.answer, check.miss], seed).map((l, i) => (
              <button
                key={i}
                data-nav
                data-nav-first={!i || undefined}
                onClick={() => choose(l === check.answer, 'write')}
              >
                <Ar>{l.ar}</Ar>
                {help && <span>{l.en}</span>}
              </button>
            ))}
          </div>
          {slip && <p role="status">{check.why}</p>}
          <button data-nav aria-expanded={help} onClick={() => show(!help)}>
            {help ? 'Fold the page' : 'Read the page again'}
          </button>
          {help && <Reading line={passage} t={t} />}
        </>
      )}
      {stage === 'write' && (
        <>
          <h3>{t.isCircle ? 'Pass a slip around the circle' : 'Give the reader your answer'}</h3>
          <p>{check.why}</p>
          <Tiles
            t={t}
            sample={check.answer}
            other={check.miss}
            seed={seed}
            done={finish}
            label={
              finishLabel ||
              (chapter.index < t.chapters.length - 1
                ? t.isCircle
                  ? 'Next evening'
                  : 'Next chapter'
                : 'Meet the next reader')
            }
          />
        </>
      )}
    </section>
  );
}
function Tiles({ t, sample, other, seed, done, label }) {
  const { answer, deck } = noteWords(t, 1, sample, other, seed);
  const [used, record] = useState([]),
    [hint, tell] = useState('');
  const root = useRef(null);
  const complete = used.length === answer.length;
  const remaining = answer[used.length];
  useEffect(() => {
    const b = root.current.querySelector(complete ? '.ls-next' : '.ls-tiles button:enabled');
    if (used.length) b?.focus();
  }, [used, complete]);
  return (
    <section ref={root}>
      <p>{sample.en}</p>
      <div className="ls-writing" dir="rtl" lang="ar" aria-live="polite">
        {answer.slice(0, used.length).join(' ')} {complete ? '' : '…'}
      </div>
      {complete ? (
        <button className="ls-next" data-nav data-nav-first onClick={done}>
          {label}
        </button>
      ) : (
        <>
          <div className="ls-row ls-tiles" dir="rtl">
            {deck.map(({ word, id }, i) => (
              <button
                key={id}
                lang="ar"
                data-nav
                data-nav-first={!i || undefined}
                disabled={used.includes(id)}
                onClick={() => {
                  if (word !== remaining) {
                    tell(tileFeedback(word, remaining));
                    return;
                  }
                  tell('');
                  record([...used, id]);
                }}
              >
                {word}
              </button>
            ))}
          </div>
          <div className="ls-row">
            <button data-nav onClick={() => tell(remaining)}>
              Next word
            </button>
            <small>
              {used.length} of {answer.length} words
            </small>
            {hint && <span role="status">{hint === remaining ? <Ar>{hint}</Ar> : hint}</span>}
          </div>
        </>
      )}
    </section>
  );
}
export function Recommendation({ t, done }) {
  const [choice, pick] = useState(0),
    [manual, set] = useState(false),
    [compare, review] = useState(false);
  const [text, write] = useState(''),
    [words, show] = useState(false),
    [fair, check] = useState(false);
  const { count, enough, copied } = sufficient(text, t);
  const { model, cue } = choice === 1 ? t.yes : t.no;
  const prompt = choice === 1 ? 'Pass it on' : 'Save it for later';
  const starters = [
    'أُحِبُّ',
    'لَا',
    'هَذَا',
    'الْكِتَابَ',
    'أَنَّ',
    'أَنْ',
    'تَقْرَأَ',
    'لِأَنَّ',
    'فِي',
    'مِنْ',
    'عَنْ',
    'هَلْ',
    'أَرَى',
    'الْقِصَّةَ',
    '؟',
  ];
  const bank = [
    ...new Set([
      ...starters,
      ...t.vocabulary.map((v) => v.ar),
      ...t.chapters
        .flatMap((c) => [c.check.answer, c.check.miss])
        .flatMap((l) => canonical(l.ar).split(' ')),
      ...canonical(model.ar).split(' '),
    ]),
  ];
  const root = useRef(null);
  useEffect(() => {
    root.current.closest('.ls-frame').scrollTop = 0;
    root.current.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [choice, manual, compare]);
  function update(s) {
    write(s);
    check(false);
  }
  return (
    <section ref={root}>
      {!choice ? (
        <>
          <h3>Someone is waiting for this copy.</h3>
          <p>Would you give them the book now? Leave a line in Arabic with your choice.</p>
          <div className="ls-options">
            <button data-nav data-nav-first onClick={() => pick(1)}>
              Pass it on
            </button>
            <button data-nav onClick={() => pick(2)}>
              Save it for later
            </button>
          </div>
          <small>
            Only the choice and the way you answered are kept. Private words stay on this screen.
          </small>
        </>
      ) : (
        <>
          <small>{prompt} · Note for the next reader</small>
          <h3>{cue}</h3>
          {!compare && (
            <div className="ls-row">
              <button data-nav aria-pressed={!manual} onClick={() => set(false)}>
                Follow a model
              </button>
              <button data-nav aria-pressed={manual} onClick={() => set(true)}>
                My own Arabic
              </button>
            </div>
          )}
          {!manual ? (
            <Tiles
              key={choice}
              t={t}
              sample={model}
              other={choice === 1 ? t.no.model : t.yes.model}
              seed={t.id + choice}
              done={() => done(choice, false)}
              label="Leave the slip"
            />
          ) : compare ? (
            <>
              <p>Your note</p>
              <div className="ls-writing" lang="ar" dir="rtl">
                {text}
              </div>
              <p>
                {copied ? 'You wrote the model wording.' : 'Compare your note with this example.'}
              </p>
              <Ar>{model.ar}</Ar>
              <p>{model.en}</p>
              <p>
                You decide whether your meaning comes through. The game can count words. It cannot
                judge your advice.
              </p>
              <div className="ls-row">
                <button data-nav data-nav-first aria-pressed={fair} onClick={() => check(!fair)}>
                  {fair ? 'Yes · ' : ''}I gave a reason or a useful hint.
                </button>
                <button data-nav onClick={() => review(false)}>
                  Revise
                </button>
                <button
                  data-nav
                  disabled={!fair}
                  className="ls-next"
                  onClick={() => done(choice, !copied)}
                >
                  Leave the slip
                </button>
              </div>
            </>
          ) : (
            <>
              <p>
                Write at least {Math.max(3, t.grade || 4)} different Arabic words. Try a longer note
                of up to 49 words when ready.
              </p>
              <textarea
                dir="rtl"
                lang="ar"
                aria-label="My note"
                autoComplete="off"
                spellCheck={false}
                maxLength={840}
                value={text}
                onChange={(e) => update(e.target.value)}
              />
              <div className="ls-row">
                <small>{count} different words</small>
                <button
                  data-nav
                  className="ls-next"
                  disabled={!enough}
                  onClick={() => review(true)}
                >
                  Read back
                </button>
                <button data-nav data-nav-first aria-expanded={words} onClick={() => show(!words)}>
                  {words ? 'Fold word tray' : 'Word tray'}
                </button>
                {text && (
                  <button
                    data-nav
                    onClick={() => update(text.trim().split(/\s+/).slice(0, -1).join(' '))}
                  >
                    Undo word
                  </button>
                )}
              </div>
              {words && (
                <div className="ls-row ls-tiles" dir="rtl">
                  {bank.map((w) => (
                    <button
                      key={w}
                      data-nav
                      lang="ar"
                      disabled={text.length + w.length > 839}
                      onClick={() => update((text.trim() + ' ' + w).trim())}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
          {!compare && (
            <button data-nav onClick={() => pick(0)}>
              Change my choice
            </button>
          )}
        </>
      )}
    </section>
  );
}
