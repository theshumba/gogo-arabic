import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useRef, useState } from 'react';
import { exerciseFor, independent, questionForm } from './rounds.js';
import { mix, canonical } from '../study/text.js';
import { bankFor, reflect, evidenceOptions } from './table.js';

export const Ar = ({ children }) => (
  <span lang="ar" dir="rtl">
    {children}
  </span>
);
export function Note({ line, show = false, onHelp }) {
  const [caption, toggle] = useState(show),
    [cursor, step] = useState(-1),
    [run, play] = useState(false);
  const words = line.ar.split(/\s+/);
  useEffect(() => {
    if (!run) return;
    const timer = setTimeout(
      () => {
        if (cursor < words.length - 1) step(cursor + 1);
        else play(false);
      },
      /[.،؟!]$/u.test(words[cursor]) ? 1250 : 740
    );
    return () => clearTimeout(timer);
  }, [run, cursor, words]);
  return (
    <div className="tc-note">
      <p className="tc-text" dir="rtl" lang="ar">
        {words.map((w, i) => (
          <span key={i}>
            {i ? ' ' : ''}
            {i === cursor ? <mark>{w}</mark> : w}
          </span>
        ))}
      </p>
      <ReadingGuide
        row={line}
        onHelp={() => {
          play(false);
          onHelp?.();
        }}
      />
      {caption && <p>{line.en}</p>}
      <div className="tc-row">
        <button
          data-nav
          aria-expanded={caption}
          onClick={() => {
            if (!caption) onHelp?.();
            toggle(!caption);
          }}
        >
          {caption ? 'Hide meaning' : 'Show meaning'}
        </button>
        <button
          data-nav
          onClick={() => {
            if (cursor < 0 || cursor === words.length - 1) step(0);
            play(!run);
          }}
        >
          {run ? 'Pause' : cursor >= 0 && cursor !== words.length - 1 ? 'Resume' : 'Pace words'}
        </button>
        {cursor >= 0 && (
          <button
            data-nav
            aria-label="Previous word"
            onClick={() => {
              play(false);
              step(cursor - 1);
            }}
          >
            ‹
          </button>
        )}
        <button
          data-nav
          aria-label="Next word"
          onClick={() => {
            play(false);
            step(cursor === words.length - 1 ? -1 : cursor + 1);
          }}
        >
          ›
        </button>
      </div>
    </div>
  );
}
export function Match({ topic, index, caption, hit, guide, slip }) {
  const [wrong, choose] = useState(null),
    [en, reveal] = useState(false);
  const order = mix([0, 1], topic.id + 'side' + index);
  return (
    <>
      <h3>{caption}</h3>
      <p>Choose the meaning. You can go back to the speaker’s words.</p>
      <div className="tc-stack">
        {order.map((i, n) => (
          <button
            key={i}
            data-nav
            data-nav-first={n === 0 || undefined}
            onClick={() => {
              if (i === index) hit();
              else {
                choose(i);
                guide();
              }
            }}
          >
            <Ar>{topic.sides[i].meaning.ar}</Ar>
            {en && <span>{topic.sides[i].meaning.en}</span>}
          </button>
        ))}
      </div>
      {wrong != null && (
        <p role="status">
          {slip} {topic.sides[index].voice.en}
        </p>
      )}
      <button
        data-nav
        onClick={() => {
          guide();
          reveal(!en);
        }}
      >
        {en ? 'Hide captions' : 'Compare meanings'}
      </button>
    </>
  );
}
export function Assemble({ line, other, seed, label, done, guide }) {
  const { wanted, deck } = bankFor(line, other, seed);
  const [used, update] = useState([]),
    [msg, tell] = useState('');
  const complete = used.length === wanted.length;
  const pane = useRef(null);
  useEffect(() => {
    const root = pane.current;
    if (complete) root?.querySelector('.tc-next')?.focus();
    else if (used.length) root?.querySelector('.tc-pieces button:enabled')?.focus();
  }, [complete, used]);
  function pick(t) {
    if (wanted[used.length] !== t.word) {
      tell('Check which word comes next. Try another tile or ask for the next word.');
      guide();
      return;
    }
    update([...used, t.id]);
    tell('');
  }
  return (
    <div ref={pane}>
      <p>{line.en}</p>
      <div className="tc-answer" dir="rtl" lang="ar" aria-live="polite">
        {wanted.slice(0, used.length).join(' ')} {complete ? '' : '…'}
      </div>
      {complete ? (
        <button data-nav className="tc-next" onClick={done}>
          {label}
        </button>
      ) : (
        <>
          <div className="tc-row tc-pieces" dir="rtl">
            {deck.map((t, i) => (
              <button
                key={t.id}
                lang="ar"
                data-nav
                data-nav-first={i === 0 || undefined}
                disabled={used.includes(t.id)}
                onClick={() => pick(t)}
              >
                {t.word}
              </button>
            ))}
          </div>
          <div className="tc-row">
            <button
              data-nav
              onClick={() => {
                guide();
                tell(wanted[used.length]);
              }}
            >
              Next word
            </button>
            <small>
              {used.length} of {wanted.length} words
            </small>
          </div>
          <p role="status">{wanted.includes(msg) ? <Ar>{msg}</Ar> : msg}</p>
        </>
      )}
    </div>
  );
}
export function Recall({ side, other, id, guide, done }) {
  const { target, gap, choices } = evidenceOptions(side.clue, other.voice, id);
  const [msg, tell] = useState(null),
    [read, show] = useState(false);
  return (
    <>
      <h3>What was actually said?</h3>
      <p>Restore the missing word as it appeared on the note.</p>
      <p dir="rtl" lang="ar">
        {gap}
      </p>
      <div className="tc-row tc-pieces" dir="rtl">
        {choices.map((w, i) => (
          <button
            data-nav
            data-nav-first={i === 0 || undefined}
            key={w}
            lang="ar"
            onClick={() => {
              if (w === target) done();
              else {
                tell('Check the note again. ' + side.clue.en);
                guide();
              }
            }}
          >
            {w}
          </button>
        ))}
      </div>
      {msg && <p role="status">{msg}</p>}
      <button
        data-nav
        aria-expanded={read}
        onClick={() => {
          show(!read);
          guide();
        }}
      >
        {read ? 'Fold the note' : 'Read it again'}
      </button>
      {read && <Note line={side.clue} />}
    </>
  );
}
const starters = [
  'أَرَى',
  'أَنَّ',
  'لِأَنَّ',
  'لَكِنَّ',
  'لَا',
  'لَمْ',
  'إِذَا',
  'فِي',
  'مِنْ',
  'إِلَى',
  'هَذَا',
  'هَذِهِ',
  'هَلْ',
  'مَا',
  'لِمَاذَا',
  'إِذَنْ',
  'أَقْتَرِحُ',
  'أَفْهَمُ',
  'أَمَّا',
  'فَهُوَ',
];
function wordShelf(topic, i, openFloor) {
  const side = topic.sides[i];
  const rows = [
    ...starters,
    ...(topic.id === 'DEB-100'
      ? ['مَنْ', 'أَيْنَ', 'مَتَى', 'كَيْفَ', 'مَاذَا', 'أَيُّ', '؟']
      : []),
    ...(openFloor
      ? [
          'عِنْدِي',
          'أُوَافِقُ',
          'فَقَطْ',
          'وَلَكِنْ',
          'لَوْ',
          'وَأَمَّا',
          'قَالَ',
          'قَالَتْ',
          'ثُمَّ',
          'رُبَّمَا',
          'كَيْفَ',
          'مِثْلَ',
          ...topic.sides.flatMap((s) =>
            [s.voice, s.clue, s.meaning].flatMap((l) => canonical(l.ar).split(' '))
          ),
        ]
      : [side.voice, side.clue, side.meaning, side.reply].flatMap((l) =>
          canonical(l.ar).split(' ')
        )),
  ];
  return [...new Set(rows)];
}
export function Answer({ topic, index, visit, finish, guide, openFloor = false }) {
  const side = topic.sides[index],
    other = topic.sides[1 - index];
  const [path, set] = useState(visit ? 'own' : 'model'),
    [text, edit] = useState(''),
    [shelf, show] = useState(false);
  const [notes, reveal] = useState(false),
    [compare, review] = useState(false);
  const [fair, agree] = useState(false),
    [reason, check] = useState(false);
  const { enough, same, echoed } = reflect(text, side);
  const checkOwn = openFloor && independent(text, topic);
  const exercise = exerciseFor(topic);
  const ask = topic.id === 'DEB-100';
  const validForm = questionForm(text, topic, openFloor);
  const issue = openFloor
    ? exercise.task
    : {
        DEB: 'I answered the objection fairly.',
        MED: 'The neighbour can act on my note.',
        TAL: 'My account keeps the speakers distinct.',
        TEA: 'My explanation fits this pupil.',
      }[topic.kind];
  const reasonLine = openFloor
    ? exercise.second
    : {
        DEB: 'I gave a reason for this position.',
        MED: 'I kept the original meaning.',
        TAL: 'I included a detail from the talk.',
        TEA: 'I gave a usable example.',
      }[topic.kind];
  const pane = useRef(null);
  useEffect(() => {
    if (compare) pane.current?.querySelector('button[aria-pressed]')?.focus();
  }, [compare]);
  function change(s) {
    edit(s);
    agree(false);
    check(false);
  }
  return (
    <section ref={pane}>
      <h3>{openFloor ? exercise.prompt : side.task}</h3>
      {compare ? (
        <>
          <p>My answer</p>
          <p lang="ar" dir="rtl" className="tc-answer">
            {text}
          </p>
          {openFloor ? (
            <>
              <strong>Compare both notes</strong>
              {topic.sides.map((s, i) => (
                <section key={i}>
                  <small>{s.name}</small>
                  <Note line={s.meaning} show />
                </section>
              ))}
              <p>
                You made the final choice. Only you can judge whether your words do the job. The
                game checks no grammar here.
              </p>
            </>
          ) : (
            <>
              <strong>One possible answer</strong>
              <Note line={side.reply} show />
              <p>
                {same ? (
                  'You used the model wording.'
                ) : echoed.length ? (
                  <>
                    You used these words from the speaker’s notes <Ar>{echoed.join(' · ')}</Ar>.
                  </>
                ) : (
                  'You used different words from the notes.'
                )}{' '}
                Only you can judge your argument. The game checks no grammar here.
              </p>
            </>
          )}
          <div className="tc-stack">
            <button data-nav aria-pressed={fair} onClick={() => agree(!fair)}>
              {fair ? 'Yes · ' : ''}
              {issue}
            </button>
            <button data-nav aria-pressed={reason} onClick={() => check(!reason)}>
              {reason ? 'Yes · ' : ''}
              {reasonLine}
            </button>
          </div>
          <div className="tc-row">
            <button
              data-nav
              className="tc-next"
              disabled={!fair || !reason}
              onClick={() => finish(!same)}
            >
              Finish this turn
            </button>
            <button
              data-nav
              onClick={() => {
                review(false);
                guide();
              }}
            >
              Revise
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="tc-row">
            {!openFloor && (
              <>
                <button data-nav aria-pressed={path === 'own'} onClick={() => set('own')}>
                  My own Arabic
                </button>
                <button
                  data-nav
                  aria-pressed={path === 'model'}
                  onClick={() => {
                    if (path !== 'model') guide();
                    set('model');
                  }}
                >
                  Guided reply
                </button>
              </>
            )}
            <button
              data-nav
              aria-expanded={notes}
              onClick={() => {
                guide();
                reveal(!notes);
              }}
            >
              Evidence
            </button>
          </div>
          {notes &&
            (openFloor ? (
              topic.sides.map((s, i) => (
                <section key={i}>
                  <strong>{s.name}</strong>
                  <Note line={s.clue} />
                </section>
              ))
            ) : (
              <Note line={side.clue} />
            ))}
          {path === 'model' ? (
            <Assemble
              line={side.reply}
              other={other.reply}
              seed={topic.id + 'reply' + index}
              label="Give my answer"
              done={() => finish(false)}
              guide={guide}
            />
          ) : (
            <>
              <p>
                {openFloor
                  ? 'Use four different Arabic words or more. Compose a fresh line. There’s no model this time.'
                  : 'Try three or more different Arabic words, then compare.'}{' '}
                Your words stay on this screen and are never saved.
                {ask &&
                  ' End each question with a question mark. You can add ؟ from the word tray.'}
              </p>
              <textarea
                dir="rtl"
                lang="ar"
                aria-label="My reply"
                spellCheck={false}
                autoComplete="off"
                value={text}
                maxLength={720}
                onChange={(e) => change(e.target.value)}
              />
              <div className="tc-row">
                {openFloor && (
                  <small role="status">
                    {checkOwn.copy
                      ? 'That repeats a line in the notes. Make it your own.'
                      : checkOwn.count + ' different words'}
                  </small>
                )}
                <button
                  data-nav
                  className="tc-next"
                  disabled={!validForm || (openFloor ? !checkOwn.ready : !enough)}
                  onClick={() => review(true)}
                >
                  Compare my reply
                </button>
                <button data-nav data-nav-first aria-expanded={shelf} onClick={() => show(!shelf)}>
                  {shelf ? 'Close word tray' : 'Word tray'}
                </button>
                {text && (
                  <button
                    data-nav
                    onClick={() => change(text.trim().split(/\s+/).slice(0, -1).join(' '))}
                  >
                    Undo word
                  </button>
                )}
              </div>
              {shelf && (
                <div className="tc-row tc-pieces" dir="rtl">
                  {wordShelf(topic, index, openFloor).map((w) => (
                    <button
                      data-nav
                      key={w}
                      lang="ar"
                      disabled={text.length + w.length > 719}
                      onClick={() => change((text.trim() + ' ' + w).trim())}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}

export function Inference({ side, kind, guide, done, label }) {
  const [result, decide] = useState(null),
    [open, show] = useState(false);
  const source = {
    TAL: 'Notes from the gallery',
    MED: 'A note someone wants you to pass on',
    TEA: 'Checking the lesson',
    DEB: 'The scribe’s claim',
  };
  function consider(value) {
    const correct = value === side.supported;
    decide(correct);
    if (!correct) guide();
  }
  return (
    <>
      <small>{source[kind]}</small>
      <h3>Can the speaker’s words support this?</h3>
      <Note line={side.test} onHelp={guide} />
      {result === null ? (
        <div className="tc-row">
          <button data-nav data-nav-first onClick={() => consider(true)}>
            The note supports it
          </button>
          <button data-nav onClick={() => consider(false)}>
            It goes too far
          </button>
        </div>
      ) : (
        <>
          <p role="status">
            <strong>
              {result
                ? 'Yes, you read it closely.'
                : side.supported
                  ? 'There is support for this.'
                  : 'That claim goes too far.'}
            </strong>{' '}
            {side.reason}
          </p>
          {result === false && <Note line={side.clue} show />}
          <button data-nav className="tc-next" onClick={result ? done : () => decide(null)}>
            {result ? label || 'Give my response' : 'Try the claim again'}
          </button>
        </>
      )}
      {result !== false && (
        <button
          data-nav
          aria-expanded={open}
          onClick={() => {
            guide();
            show(!open);
          }}
        >
          {open ? 'Close evidence' : 'Look at the evidence'}
        </button>
      )}
      {open && result !== false && <Note line={side.clue} />}
    </>
  );
}
