import { useEffect, useState, useMemo, useRef } from 'react';
import { folded, beads, trayOf, compare } from './paper.js';
import { gloss } from './words.js';
import { useSettings, textTiming } from '../../shell/settings.js';
import { readStart } from '../starting.js';
import { quiet, stopWord, voiceFor, playWord } from '../../shell/sound.js';
import './slip.css';

// No save write, timer credit or changes to the answer in the parent story.
// The parent may mark help and pause its own evidence clock before opening.
const modes = ['Letters', 'Short lines', 'From memory'];
function Tap({ children, ...props }) {
  return (
    <button type="button" data-nav {...props}>
      {children}
    </button>
  );
}
function Strip({ words, focus, pick, covered = false }) {
  const settings = useSettings();
  const { wordMs } = textTiming(settings);
  return (
    <div className="sl-words" lang="ar" dir="rtl">
      {words.map((w, i) => {
        const style = settings.reducedMotion
          ? undefined
          : { animationName: 'sl-arrive', animationDelay: i * wordMs + 'ms' };
        if (covered) return <span key={i} className="sl-blank" aria-hidden="true"></span>;
        return pick && beads(w).length ? (
          <Tap style={style} key={i} aria-pressed={i === focus} onClick={() => pick(i)}>
            {w}
          </Tap>
        ) : (
          <span style={style} key={i}>
            {w + ' '}
          </span>
        );
      })}
    </div>
  );
}
function Detail({ word, letters }) {
  const [letter, focus] = useState(0);
  const [failed, fail] = useState(false);
  const parts = beads(word),
    at = parts[letter] || parts[0],
    sense = gloss(word);
  const voice = !quiet() && sense?.id && voiceFor(sense.id, sense.text);
  if (!at) return null;
  return (
    <>
      {letters && (
        <>
          <div dir="rtl" lang="ar" className="sl-joined" aria-label={word}>
            {parts.map((p, i) => (
              <span key={i} className={i === letter ? 'sl-current' : ''}>
                {p.glyph}
              </span>
            ))}
          </div>
          <div className="sl-beads" dir="rtl" lang="ar">
            {parts.map(({ glyph }, i) => (
              <Tap key={i} aria-pressed={i === letter} onClick={() => focus(i)}>
                {glyph}
              </Tap>
            ))}
          </div>
          <div className="sl-tiny" role="status">
            Letter {letter + 1} of {parts.length} · {at.name}
            {at.marks.length ? ' · ' + at.marks.join(' · ') : ''}
          </div>
        </>
      )}
      {sense ? (
        <div className="sl-sense" dir="ltr">
          <bdi lang="ar" dir="rtl">
            {word}
          </bdi>
          <span>
            {sense.tr && <small>{sense.tr} · </small>}
            {sense.en}
          </span>
          {voice && voice.text === sense.text && (
            <Tap
              disabled={failed}
              onClick={async () => fail(!(await playWord(sense.id, sense.text)))}
            >
              {failed ? 'Read instead' : 'Hear word'}
            </Tap>
          )}
        </div>
      ) : !letters ? (
        <div className="sl-tiny">No separate meaning here. Read the words around it.</div>
      ) : null}
    </>
  );
}
function Trace({ words, letters }) {
  const [i, select] = useState(() =>
    Math.max(
      0,
      words.findIndex((w) => beads(w).length)
    )
  );
  function touch(k) {
    stopWord();
    select(k);
  }
  return (
    <>
      <div className="sl-tiny">
        {letters
          ? 'Start on the right. Pick a word, then a letter.'
          : 'Take one small line at a time. Touch a word to look it up.'}
      </div>
      <Strip words={words} focus={i} pick={touch} />
      <Detail key={i} word={words[i]} letters={letters} />
    </>
  );
}
function Recall({ words }) {
  const plan = trayOf(words);
  const [turn, action] = useState('read'),
    [chosen, pick] = useState([]);
  if (!plan) return <Trace words={words} letters />;
  const { letters, slots, tray } = plan,
    values = chosen.map((i) => tray[i]),
    report = compare(values, plan);
  const ready = turn === 'read' || turn === 'look' || report.complete;
  const noun = letters ? 'letters' : 'words';
  const mismatch = report.wrong !== undefined;
  function clear() {
    pick([]);
    action('read');
  }
  return (
    <>
      <div className="sl-tiny">
        {turn === 'read'
          ? 'Read it once, then put the ' + noun + ' back in the same order.'
          : report.complete
            ? 'The ' + noun + ' are back in their places.'
            : turn === 'look'
              ? 'Take another look. Your choices are still here.'
              : 'Start at the right. Put the ' + noun + ' back.'}
      </div>
      <Strip key={String(ready)} words={words} covered={!ready} />
      {turn !== 'read' && !report.complete && (
        <>
          <div dir="rtl" lang="ar" aria-live="polite" className="sl-answer">
            {values.map((w, i) => (
              <span key={i} className={report.wrong === i ? 'sl-miss' : ''}>
                {w}
                {letters ? '' : ' '}
              </span>
            ))}
          </div>
          <div className="sl-tray" dir="rtl" lang="ar">
            {tray.map((word, i) => (
              <Tap
                key={i}
                disabled={chosen.includes(i) || turn === 'look' || mismatch}
                onClick={() => pick([...chosen, i])}
              >
                {word}
              </Tap>
            ))}
          </div>
          <div className="sl-tiny" role="status">
            {mismatch
              ? report.sameBase
                ? 'The letters fit. Compare the marks.'
                : 'Check ' +
                  (letters ? 'letter ' : 'word ') +
                  (report.wrong + 1) +
                  ' from the right.'
              : values.length + ' of ' + slots.length}
          </div>
        </>
      )}
      <div className="sl-row">
        {report.complete ? (
          <Tap onClick={clear}>Try the line again</Tap>
        ) : turn === 'read' ? (
          <Tap onClick={() => action('build')}>Cover my line</Tap>
        ) : (
          <>
            <Tap onClick={() => action(turn === 'look' ? 'build' : 'look')}>
              {turn === 'look' ? 'Cover again' : 'Look back'}
            </Tap>
            <Tap disabled={!chosen.length} onClick={() => pick(chosen.slice(0, -1))}>
              Take one back
            </Tap>
          </>
        )}
      </div>
    </>
  );
}
function Paper({ ar, en, initial, close }) {
  const groups = useMemo(() => folded(ar), [ar]);
  const [step, setStep] = useState(0),
    [mode, read] = useState(() => initial ?? readStart()?.read ?? 0),
    [explain, show] = useState(false);
  const line = groups[step];
  useEffect(() => () => stopWord(), [step, mode]);
  if (!line) return null;
  return (
    <div className="sl-paper" role="region" aria-label="Reading guide" dir="ltr" lang="en">
      <div className="sl-row sl-top">
        {modes.map((label, i) => (
          <Tap key={i} aria-pressed={mode === i} onClick={() => read(i)}>
            {label}
          </Tap>
        ))}
      </div>
      <div key={step + '.' + mode}>
        {mode === 2 ? <Recall words={line} /> : <Trace words={line} letters={mode === 0} />}
      </div>
      {groups.length > 1 && (
        <div className="sl-row sl-route">
          <Tap disabled={!step} onClick={() => setStep(step - 1)} aria-label="Previous part">
            ←
          </Tap>
          <span>
            Part {step + 1} of {groups.length}
          </span>
          <Tap
            disabled={step + 1 === groups.length}
            onClick={() => setStep(step + 1)}
            aria-label="Next part"
          >
            →
          </Tap>
        </div>
      )}
      {explain && en && (
        <div className="sl-english">
          <strong>Whole passage</strong> · {en}
        </div>
      )}
      <div className="sl-row">
        {en && (
          <Tap aria-pressed={explain} onClick={() => show(!explain)}>
            {explain ? 'Hide whole meaning' : 'Whole meaning'}
          </Tap>
        )}
        <Tap onClick={close}>Back to my place</Tap>
      </div>
    </div>
  );
}
function OpenSlip({ onHelp, ar, en, initial }) {
  const [open, toggle] = useState(false);
  const tab = useRef(null),
    paper = useRef(null);
  useEffect(() => {
    if (open) {
      const el = paper.current;
      if (!el) return;
      if (el.showModal && !el.open) el.showModal();
      else el.setAttribute('open', '');
      el.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true });
      return () => {
        if (el.open) el.close?.();
      };
    }
  }, [open]);
  function close() {
    paper.current?.close?.();
    toggle(false);
    tab.current?.focus({ preventScroll: true });
    tab.current?.scrollIntoView?.({ block: 'nearest' });
  }
  return (
    <div
      className="sl-strip"
      lang="en"
      dir="ltr"
      onKeyDown={(e) => {
        if (open && ['Escape', 'KeyX'].includes(e.code)) {
          e.stopPropagation();
          e.preventDefault();
          close();
        }
      }}
    >
      <button
        type="button"
        data-nav
        className="sl-tab"
        ref={tab}
        aria-expanded={open}
        onClick={() => {
          if (open) {
            close();
            return;
          }
          onHelp?.();
          stopWord();
          toggle(true);
        }}
      >
        <svg
          viewBox="0 0 16 18"
          aria-hidden="true"
          shapeRendering="crispEdges"
          width="16"
          height="18"
        >
          <path fill="currentColor" d="M1 1h14v15h-3v-2H9v-2H7v2H4v2H1z" />
          <path className="sl-ink" d="M4 4h8v2H4zm2 4h6v2H6z" />
        </svg>
        {open ? 'Fold the guide' : 'Read in steps'}
      </button>
      {open && (
        <dialog
          className="sl-lamp"
          aria-label="Read in steps"
          ref={paper}
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (['Escape', 'KeyX'].includes(e.code)) {
              e.preventDefault();
              close();
              return;
            }
            const back = ['ArrowLeft', 'ArrowUp'].includes(e.code);
            if (back || ['ArrowRight', 'ArrowDown'].includes(e.code)) {
              const list = Array.from(e.currentTarget.querySelectorAll('button:not(:disabled)'));
              if (!list.length) return;
              e.preventDefault();
              list[
                (Math.max(0, list.indexOf(e.target)) + (back ? -1 : 1) + list.length) % list.length
              ].focus();
            } else if (['Enter', 'Space', 'KeyZ'].includes(e.code)) {
              e.preventDefault();
              if (!e.repeat) e.target.closest?.('button')?.click();
            }
          }}
        >
          <Paper ar={ar} en={en} initial={initial} close={close} />
        </dialog>
      )}
    </div>
  );
}
export default function Slip({
  row,
  ar = typeof row === 'string' ? row : row?.ar,
  en = row?.en,
  onHelp,
  initial,
}) {
  if (typeof ar !== 'string' || !/[ء-غف-يٱ]/u.test(ar)) return null;
  return (
    <OpenSlip
      key={ar}
      ar={ar}
      en={typeof en === 'string' ? en : ''}
      onHelp={onHelp}
      initial={initial}
    />
  );
}
