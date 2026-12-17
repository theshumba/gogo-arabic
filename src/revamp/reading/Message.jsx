import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Line } from '../thread/Reading.jsx';
import { OwnVoice, LetterTray } from '../study/Practice.jsx';
import { stopWord, quiet } from '../shell/sound.js';
import { flag } from './log.js';
import { orderForLetter, resultFor, trayFor, accepts } from './compose.js';
import { inkClock } from './clock.js';

function useInk(enabled) {
  const [clock] = useState(() => inkClock(enabled));
  useEffect(() => {
    const stop = () => {
      clock.pause();
      stopWord();
    };
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('blur', stop);
    window.addEventListener('pagehide', stop);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', hide);
      window.removeEventListener('blur', stop);
      window.removeEventListener('pagehide', stop);
    };
  }, [clock]);
  return clock;
}
export function Button({ children, main, flat, first, ...props }) {
  return (
    <button
      type="button"
      data-nav
      data-nav-first={first || undefined}
      className={flat ? 'rr-flat' : 'pbtn' + (main ? ' primary' : '')}
      {...props}
    >
      {children}
    </button>
  );
}
export function Quotation({ row, translate }) {
  return (
    <div className="rr-quote">
      {row.name && <div className="rr-by">{row.name}</div>}
      <Line ar={row.ar} />
      {translate && <div className="rr-english">{row.en}</div>}
    </div>
  );
}
export function Evidence({ page, change }) {
  const { l, bits, f, phase } = page;
  const [translate, set] = useState(!!(bits & flag.help));
  const [wrong, correct] = useState(null);
  const clock = useInk(!(bits & (flag.slip | flag.help)));
  const papers = useRef(null);
  const options = orderForLetter(l);
  function open() {
    clock.note();
    change('open', f.open);
  }
  function help() {
    clock.pause();
    if (!translate) change('help');
    set(!translate);
  }
  function choose(i) {
    change('reply', i, clock.finish());
    if (i) correct(i);
  }
  useEffect(() => {
    if (!f.open) return;
    const current =
      papers.current?.querySelector('[data-open-next]') ||
      papers.current?.querySelector('.rr-question');
    if (current) {
      current.scrollIntoView?.({ block: 'nearest' });
      current.focus({ preventScroll: true });
    }
  }, [f.open]);
  return (
    <section ref={papers} className="rr-reading">
      {f.open > 0 && (
        <div className="rr-row">
          <span className="rr-muted">
            Notes {f.open} / {l.lines.length}
          </span>
          <Button flat onClick={help}>
            {translate ? 'Hide meanings' : 'Show meanings'}
          </Button>
        </div>
      )}
      {l.lines.slice(0, f.open).map((r, i) => (
        <Quotation row={r} translate={translate} key={i} />
      ))}
      {f.open > 0 && (
        <ReadingGuide
          row={l.lines[f.open - 1]}
          onHelp={() => {
            clock.pause();
            if (!(bits & flag.help)) change('help');
          }}
        />
      )}
      {phase === 'read' ? (
        <Button main first data-open-next onClick={open}>
          {f.open ? 'Next note' : 'Open first note'} · {l.lines[f.open].name}
        </Button>
      ) : (
        <>
          <p tabIndex={-1} className="rr-question">
            {l.ask}
          </p>
          <div className="rr-answers">
            {options.map((i) => (
              <Button key={i} data-pick={i} onClick={() => choose(i)}>
                <Line ar={l.replies[i].ar} />
                {translate && <span className="rr-english">{l.replies[i].en}</span>}
              </Button>
            ))}
          </div>
          {wrong != null && (
            <div role="status" className="rr-mistake">
              That says “{l.replies[wrong].en}” Read the notes again. You can change your answer.
            </div>
          )}
        </>
      )}
    </section>
  );
}
export function Compose({ page, change, style, onStyle }) {
  const { l, bits } = page;
  const field = useRef(null);
  const [keys, toggle] = useState(false);
  const [text, setText] = useState('');
  const [picked, setPicked] = useState([]);
  const [reason, report] = useState('');
  const [compare, show] = useState(!!(bits & flag.model));
  const [speaking, record] = useState(false);
  const clock = useInk(!(bits & (flag.started | flag.revised)));
  const tray = useMemo(() => trayFor(l), [l]);
  const words = (a) => a.map((i) => tray[i]).join(' ');
  const answer = style === 'tray' ? words(picked) : text;
  function revise(next) {
    if (!(bits & flag.started)) change('draft');
    report('');
    clock.edit(next);
  }
  function hand(t) {
    revise(t);
    setText(t);
  }
  function select(next) {
    revise(words(next));
    setPicked(next);
  }
  function press(c) {
    const box = field.current;
    let a = box.selectionStart ?? text.length,
      b = box.selectionEnd ?? a;
    if (c == null && b === a) a = Math.max(0, a - 1);
    const v = c ?? '';
    hand(text.slice(0, a) + v + text.slice(b));
    requestAnimationFrame(() => {
      if (field.current) {
        box.focus();
        box.setSelectionRange(a + v.length, a + v.length);
      }
    });
  }
  function assist() {
    clock.pause();
    if (!compare) change('model');
    show(!compare);
  }
  function send() {
    if (!answer.trim()) return;
    const outcome = resultFor(l, answer);
    if (!accepts(outcome))
      report(
        l.distinction && ['marks', 'distinction'].includes(outcome)
          ? l.distinction.clue
          : outcome === 'marks'
            ? 'The letters match. Check the vowel marks, or try without them.'
            : 'This differs from the example. Another way of saying it may also be good. Try the word tray or compare the example.'
      );
    change('send', { answer, mode: style }, clock.finish());
  }
  return (
    <section className="rr-compose">
      <div className="rr-confirm">You found the detail</div>
      <Quotation row={l.replies[0]} translate />
      <div className="rr-row">
        <h3>Write to {l.to}</h3>
        <div className="rr-switch">
          {['tray', 'type'].map((s) => (
            <Button
              key={s}
              flat
              aria-pressed={style === s}
              onClick={() => {
                if (s === style) return;
                clock.pause();
                report('');
                if (s === 'tray') change('tray');
                onStyle(s);
              }}
            >
              {s === 'tray' ? 'Word tray' : 'Type'}
            </Button>
          ))}
        </div>
      </div>
      <p className="rr-sense">{l.report.en}</p>
      {style === 'tray' ? (
        <>
          <div dir="rtl" aria-label="Your message" className="rr-lineup">
            {picked.map((i, j) => (
              <button
                lang="ar"
                data-nav
                key={i}
                className="rr-chip"
                onClick={() => select(picked.filter((_, k) => k !== j))}
              >
                {tray[i]}
              </button>
            ))}
            {!picked.length && (
              <span className="rr-muted" dir="ltr">
                Pick the words in order. Tap one here to return it.
              </span>
            )}
          </div>
          <div dir="rtl" className="rr-rack">
            {tray.map((token, i) => (
              <button
                key={i}
                className="rr-chip"
                data-nav
                data-chip={i}
                disabled={picked.includes(i)}
                lang="ar"
                onClick={() => select([...picked, i])}
              >
                {token}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <textarea
            data-nav
            lang="ar"
            dir="rtl"
            className="rr-reply"
            aria-label="Your message"
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            maxLength={600}
            spellCheck="false"
            rows="2"
            value={text}
            ref={field}
            onChange={(e) => hand(e.target.value)}
          />
          <div className="rr-row">
            <small>
              {l.distinction
                ? l.distinction.prompt || 'Mark the person in the verb.'
                : 'Short vowels are optional.'}
            </small>
            <Button flat onClick={() => toggle(!keys)}>
              {keys ? 'Hide keys' : 'Arabic keys'}
            </Button>
          </div>
          {keys && <LetterTray press={press} />}
        </>
      )}
      {reason && (
        <p role="status" className="rr-mistake">
          {reason}
        </p>
      )}
      <div className="rr-row rr-follow">
        <Button main disabled={!answer.trim()} onClick={send}>
          Deliver message
        </Button>
        <Button flat onClick={assist}>
          {compare ? 'Fold example' : 'See example'}
        </Button>
      </div>
      {compare && <Quotation row={l.report} />}
      {!quiet() && (
        <Button
          flat
          onClick={() => {
            clock.pause();
            record(!speaking);
          }}
        >
          {speaking ? 'Put microphone away' : 'Try saying it privately'}
        </Button>
      )}
      {speaking && <OwnVoice stopModel={stopWord} />}
      <small className="rr-note">
        Only the outcome is saved. Your text and voice stay here until you leave this question.
      </small>
    </section>
  );
}
export function Delivered({ page, change }) {
  const { f, l, bits, book } = page;
  const last = book.letters.length === f.turn + 1;
  return (
    <div className="rr-received">
      <div className="rr-by">Delivered to {l.to}</div>
      <Quotation row={l.report} translate />
      <p>{l.result}</p>
      <div className="rr-row">
        <Button main first onClick={() => change('next')}>
          {last || f.turn + 1 === book.find ? 'Finish the case' : 'Next message'}
        </Button>
        <span className="rr-muted">
          {bits & (flag.help | flag.slip | flag.model | flag.revised) ||
          (bits & flag.offered && bits & flag.typed)
            ? 'With help or another try'
            : bits & flag.tiles
              ? 'Word tray'
              : 'Typed on first try'}
        </span>
      </div>
    </div>
  );
}
