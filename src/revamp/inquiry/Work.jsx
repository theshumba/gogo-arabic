import ReadingGuide from '../study/slips/Slip.jsx';
import { useLayoutEffect, useState, useEffect, useRef } from 'react';
import { drawChoice, badgeSize } from './objects.js';
import { Scene } from './Scene.jsx';
import { Line } from '../thread/Reading.jsx';
import { Button } from '../reading/Message.jsx';
import { quiet, playWord, stopWord, voiceFor } from '../shell/sound.js';
import { observe } from './sample.js';
import {
  pieces,
  compareWords,
  optionsFor,
  response,
  rackCount,
  sortedRack,
  unpointed,
} from './catalogue.js';

const messages = {
  try: 'Have another look at the two examples.',
  words: 'The word order or the spelling differs.',
  marks: 'One of the vowel marks points to another reading.',
  ambiguous: 'Put in the mark that tells these readings apart.',
  empty: 'Add your first word.',
};
function ChoicePicture({ id, n }) {
  const el = useRef(null);
  useLayoutEffect(() => {
    const g = el.current.getContext('2d');
    if (!g) return;
    g.clearRect(0, 0, ...badgeSize);
    drawChoice(
      (x, y, w, h, c) => {
        g.fillStyle = c;
        g.fillRect(x, y, w, h);
      },
      id,
      n
    );
  }, [id, n]);
  return (
    <canvas
      ref={el}
      className="iq-picture"
      width={badgeSize[0]}
      height={badgeSize[1]}
      aria-hidden="true"
    />
  );
}
export function useMoment(token, enabled) {
  const [moment] = useState(() => (enabled ? observe(token) : null));
  useEffect(() => {
    function stop() {
      moment?.pause();
      stopWord();
    }
    function hidden() {
      if (document.hidden) stop();
    }
    document.addEventListener('visibilitychange', hidden);
    window.addEventListener('blur', stop);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', hidden);
      window.removeEventListener('blur', stop);
    };
  }, [moment]);
  return moment;
}
export function Fold({ children, label = 'See the meaning', onOpen }) {
  const [open, show] = useState(false);
  return (
    <>
      <Button
        flat
        aria-expanded={open}
        onClick={() => {
          if (!open) onOpen?.();
          show(!open);
        }}
      >
        {open ? 'Fold away' : label}
      </Button>
      {open && children}
    </>
  );
}
export function SortedSlips({ lesson, through, aid }) {
  const n = rackCount(lesson.id);
  const panels = sortedRack(lesson, through);
  const label =
    lesson.id === 'PAT-080'
      ? 'Read the harbour board'
      : lesson.id === 'PAT-089'
        ? 'Read the six questions'
        : 'See your sorted slips';
  return (
    <div className="iq-file">
      <Fold label={label} onOpen={aid}>
        {n > 0 && (
          <p>
            {Math.min(n, through)} of {n} in place. The later slips give you extra practice.
          </p>
        )}
        <div className="iq-sorted">
          {panels.map(({ label, rows }) => (
            <section key={label} className="rr-quote">
              <span className="rr-by">{label}</span>
              {rows.length ? (
                rows.map((t) => (
                  <div key={t.ar} data-filed={t.n}>
                    <Line ar={t.ar} />
                    <span className="rr-english">{t.en}</span>
                  </div>
                ))
              ) : (
                <p>Waiting for a slip</p>
              )}
            </section>
          ))}
        </div>
      </Fold>
    </div>
  );
}
function Marks({ show, aid }) {
  return (
    <Button
      flat
      onClick={() => {
        show(true);
        aid();
      }}
    >
      Uncover the marks
    </Button>
  );
}
function Examples({ example, bins, preview, bare, aid }) {
  const [marks, showMarks] = useState(false);
  const groups = bins.map((_, b) => example.filter(([bin]) => bin === b));
  const n = Math.max(...groups.map((g) => g.length));
  const [turn, change] = useState(0);
  const shown = groups.map((g) => g[turn % g.length]);
  const [translate, show] = useState(false);
  return (
    <>
      <div className="iq-pair" key={turn}>
        {shown.map(([group, ar, en]) => (
          <div key={group} className="rr-quote">
            <span className="rr-by">{bins[group]}</span>
            <Line ar={bare && !marks ? unpointed(ar) : ar} />
            {(!bare || marks) && <ReadingGuide ar={ar} en={en} onHelp={aid} />}
            {translate && <div className="rr-english">{en}</div>}
          </div>
        ))}
      </div>
      <div className="rr-row">
        {bare && !marks && <Marks show={showMarks} aid={aid} />}
        {n > 1 && (
          <Button
            flat
            onClick={() => {
              const next = (turn + 1) % n;
              if (next) preview(next);
              change(next);
            }}
          >
            Change examples · {turn + 1}/{n}
          </Button>
        )}
        <Button flat aria-pressed={translate} onClick={() => show(!translate)}>
          {translate ? 'Hide meanings' : 'Show meanings'}
        </Button>
      </div>
    </>
  );
}
function Slip({ t, moment, byEar, setEar, aid }) {
  const [failed, fail] = useState(false);
  const sound = !quiet() && !failed && voiceFor('', t.ar, 'Arabic narrator');
  const [peek, reveal] = useState(false);
  const hidden = byEar && sound && !peek;
  const [marks, setMarks] = useState(false);
  const seq = useRef(0);
  async function play() {
    moment?.pause();
    const token = ++seq.current;
    // No timer before actual playback. Never start on entering a room.
    const ok = await playWord('', t.ar, 'Arabic narrator', (on, phase) => {
      if (seq.current !== token) return;
      moment?.sound(on);
      if (phase === 'error') fail(true);
    });
    if (!ok && seq.current === token) fail(true);
  }
  return (
    <>
      <div className="rr-quote">
        {hidden ? (
          <p>Listen first. You can uncover the line at any time.</p>
        ) : (
          <Line ar={t.cover && !marks ? t.cover : t.ar} />
        )}
        {failed && <small role="status">The recording did not open. Read the line instead.</small>}
        <div className="rr-row">
          {!!t.cover && !marks && <Marks show={setMarks} aid={aid} />}
          {sound && (
            <Button first={hidden} onClick={play}>
              Hear the line
            </Button>
          )}
          {hidden ? (
            <Button
              flat
              onClick={() => {
                moment?.pause();
                stopWord();
                moment?.preview('line');
                reveal(true);
              }}
            >
              Uncover this line
            </Button>
          ) : (
            <Fold onOpen={aid}>
              <span className="rr-english">{t.en}</span>
            </Fold>
          )}
        </div>
      </div>
      {sound && (
        <Button flat aria-pressed={byEar} onClick={() => setEar(!byEar)}>
          {byEar ? 'Keep the words visible' : 'Cover the next lines'}
        </Button>
      )}
    </>
  );
}
function After({ t, moment, aid, visible, show }) {
  const [marks, setMarks] = useState(false);
  if (!visible)
    return (
      <div className="rr-row">
        <Button
          first
          main
          onClick={() => {
            moment?.preview('note');
            show(true);
          }}
        >
          Open the note
        </Button>
      </div>
    );
  return (
    <div className="rr-quote">
      <Line ar={t.cover && !marks ? t.cover : t.ar} />
      {t.cover && !marks && <Marks show={setMarks} aid={aid} />}
      <Fold onOpen={aid} label="Read the translation">
        <div>{t.en}</div>
      </Fold>
    </div>
  );
}
export function Writer({
  id,
  at,
  t,
  style,
  swap,
  answer,
  hint,
  mistake,
  help,
  model = 'See Tasnim’s line',
}) {
  const [typed, edit] = useState('');
  const [ord, choose] = useState([]);
  const rack = pieces(id, at, t),
    tray = style === 'tray';
  const phrase = tray ? ord.map((i) => rack[i]).join(' ') : typed;
  const first = rack.findIndex((_, i) => !ord.includes(i));
  return (
    <>
      <div className="rr-row rr-follow">
        <div className="rr-switch">
          <Button flat aria-pressed={!tray} onClick={() => swap('type')}>
            Type
          </Button>
          <Button flat aria-pressed={tray} onClick={() => swap('tray')}>
            Word tray
          </Button>
        </div>
        <span className="rr-by">
          Line {t.n} / {t.length}
        </span>
      </div>
      <p className="rr-question">{t.prompt}</p>
      {tray ? (
        <>
          <div className="rr-lineup" dir="rtl" aria-live="polite">
            {phrase ? (
              <bdi className="kt-ar" lang="ar">
                {phrase}
              </bdi>
            ) : (
              <span dir="ltr" className="rr-muted">
                Pick the first word.
              </span>
            )}
          </div>
          <div className="rr-rack" dir="rtl">
            {rack.map((w, i) => (
              <button
                className="rr-chip"
                data-nav
                data-nav-first={first === i || undefined}
                type="button"
                lang="ar"
                key={i}
                disabled={ord.includes(i)}
                onClick={(ev) => {
                  const chip = ev.currentTarget;
                  const available = Array.from(
                    chip.parentNode.querySelectorAll('button:enabled')
                  ).filter((w) => w !== chip);
                  const next = available.find(
                    (w) => chip.compareDocumentPosition(w) & Node.DOCUMENT_POSITION_FOLLOWING
                  );
                  const check = chip.closest('.iq-work').querySelector('.primary');
                  choose([...ord, i]);
                  requestAnimationFrame(() => {
                    (ord.length + 1 === t.ar.split(/\s+/).length
                      ? check
                      : next || available[0] || check
                    )?.focus?.({ preventScroll: true });
                  });
                  hint('');
                }}
              >
                {w}
              </button>
            ))}
          </div>
        </>
      ) : (
        <textarea
          data-nav
          data-nav-first
          aria-label="Write the line"
          className="rr-reply"
          rows={2}
          value={typed}
          dir="rtl"
          lang="ar"
          maxLength={800}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.repeat) {
              e.preventDefault();
              answer(phrase);
            }
          }}
          onChange={(e) => {
            edit(e.target.value);
            hint('');
          }}
        />
      )}
      <div className="rr-row">
        <Button main disabled={!phrase.trim()} onClick={() => answer(phrase)}>
          Check the line
        </Button>
        {tray && (
          <Button
            flat
            disabled={!ord.length}
            onClick={() => {
              choose(ord.slice(0, -1));
              hint('');
            }}
          >
            Undo
          </Button>
        )}
        <Button
          flat
          disabled={!phrase}
          onClick={() => {
            if (tray) choose([]);
            else edit('');
            hint('');
          }}
        >
          Clear
        </Button>
      </div>
      {mistake && (
        <p className="rr-mistake" role="status">
          {messages[mistake]}{' '}
          {mistake === 'words' && 'Compare word ' + compareWords(t.ar, phrase) + '.'}
        </p>
      )}
      <Fold onOpen={help} label={model}>
        <div className="rr-quote">
          <Line ar={t.ar} />
        </div>
      </Fold>
      <small className="rr-note">
        Aim for this draft wording. Other ways of saying it may also work. Only your progress is
        kept.
      </small>
    </>
  );
}
export function Work({ lesson, at, mark, style, swap, byEar, setEar, send, review }) {
  const t = lesson.tasks[at],
    post = t.kind === 'post',
    notice = t.kind === 'notice',
    writing = t.kind === 'ink';
  const [mistake, hint] = useState('');
  const [opened, open] = useState(false);
  const moment = useMoment('desk-' + lesson.id + '-' + at, !mark && !review);
  const aid = () => {
    moment?.finish();
    send('help');
  };
  const answer = (value) => {
    stopWord();
    const result = response(t, value);
    if (result !== 'empty') moment?.finish();
    if (result !== 'right') hint(result);
    if (result !== 'empty') send(result);
  };
  const stops = ['Notice', 'Sort', 'Write', 'Reply'];
  const phase = notice ? 0 : writing ? 2 : post ? 3 : 1;
  return (
    <>
      <div className="iq-setting">
        <Scene room={lesson.room} phase={Math.min(phase, 2)} />
        {post ? (
          <p>A note has come back to the class.</p>
        ) : notice ? (
          <p>{lesson.brief}</p>
        ) : at === 1 ? (
          <div className="rr-quote">
            <span className="rr-by">Tasnim</span>
            <p>{lesson.why}</p>
            {lesson.id === 'PAT-118' && (
              <>
                <span>Teacher</span>
                <Line ar="مُعَلِّمٌ" />
                <span>Learner</span>
                <Line ar="مُتَعَلِّمٌ" />
              </>
            )}
          </div>
        ) : (
          <Fold label="Recall the pattern">
            <p>{lesson.why}</p>
          </Fold>
        )}
        <div className="iq-stages" role="group" aria-label="Four parts of the lesson">
          {stops.map((name, i) => (
            <span
              key={name}
              aria-current={phase === i ? 'step' : undefined}
              className={i < phase ? 'complete' : undefined}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <div className="iq-task">
        {post ? (
          <After t={t} moment={moment} aid={aid} visible={opened} show={open} />
        ) : notice ? (
          <Examples
            bare={lesson.id === 'PAT-120'}
            aid={aid}
            example={lesson.example}
            bins={lesson.bins}
            preview={(n) => moment?.preview(n)}
          />
        ) : null}
        {post && !opened ? null : writing ? (
          <Writer {...{ id: lesson.id, t, style, swap, at, answer, hint, mistake, help: aid }} />
        ) : (
          <>
            {t.kind === 'sort' && (
              <div className="rr-by">
                Slip {t.n} / {t.length}
              </div>
            )}
            <p className="rr-question">{t.prompt}</p>
            {t.kind === 'sort' && <Slip {...{ t, moment, byEar, setEar, aid }} />}
            <div className="rr-answers">
              {optionsFor(lesson.id, at).map((x, i) => (
                <Button
                  key={x}
                  first={
                    !i && !(byEar && t.ar && !quiet() && voiceFor('', t.ar, 'Arabic narrator'))
                  }
                  onClick={() => answer(x)}
                >
                  {t.kind === 'sort' && ['PAT-047', 'PAT-048'].includes(lesson.id) && (
                    <ChoicePicture id={lesson.id} n={i} />
                  )}
                  {x}
                </Button>
              ))}
            </div>
            {mistake && (
              <p className="rr-mistake" role="status">
                {notice ? 'Try another set of examples.' : t.clue}
              </p>
            )}
            {t.kind === 'sort' && t.n > 1 && !!rackCount(lesson.id) && (
              <SortedSlips lesson={lesson} through={t.n - 1} aid={aid} />
            )}
            <Fold label="Ask for a clue" onOpen={aid}>
              <p>{t.clue}</p>
            </Fold>
          </>
        )}
      </div>
    </>
  );
}
