import { useEffect, useState, useRef } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { useSettings, textTiming } from '../shell/settings.js';
import { quiet, playWord, stopWord, voiceFor } from '../shell/sound.js';
import { firstAttempt } from '../shell/active.js';
import { orderFor } from './journal.js';

// Show the actual word from the letter with its marks. A companion word may
// have its own exact V4 recording, kept distinct from the new unvoiced line.
const unmark = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u064b-\u0652\u0670،.؟]/gu, '')
    .normalize('NFC');
const cards = new Map();
for (const [id, w] of Object.entries(WORDS))
  if (w.ar && w.en) {
    const k = unmark(w.ar);
    if (!cards.has(k)) cards.set(k, { id, ...w });
  }
function assists(ar) {
  const all = ar
    .split(' ')
    .map((t) => unmark(t))
    .flatMap((k) => [cards.get(k) || cards.get(k.replace(/^ال/, ''))])
    .filter(Boolean);
  return [...new Set(all)].slice(0, 3);
}
export function Line({ ar }) {
  const settings = useSettings();
  const { wordMs } = textTiming(settings);
  return (
    <bdi className="kt-ar" lang="ar" dir="rtl">
      {ar.split(/\s+/).map((w, i) => (
        <span
          className={settings.reducedMotion ? '' : 'reply-word'}
          style={{ animationDelay: wordMs * i + 'ms' }}
          key={i}
        >
          {i ? ' ' : ''}
          {w}
        </span>
      ))}
    </bdi>
  );
}
function Companion({ c }) {
  const [failed, fail] = useState(false);
  const canSpeak = !quiet() && voiceFor(c.id, c.ar);
  return (
    <div className="kt-companion">
      <bdi lang="ar" dir="rtl">
        {c.ar}
      </bdi>{' '}
      <span>{c.en}</span>
      {canSpeak && !failed && (
        <button
          data-nav
          className="kt-link"
          onClick={async () => fail(!(await playWord(c.id, c.ar)))}
        >
          Hear this word
        </button>
      )}
      {failed && <small role="status">Use the written word. The recording did not open.</small>}
    </div>
  );
}
export function Reading({ v, act }) {
  const { at, s, r } = v;
  const { ar, answer } = at.reading;
  const [open, show] = useState(false);
  const [miss, wrong] = useState('');
  const [help, explain] = useState(false);
  const [changed, swap] = useState(0);
  const [attempt] = useState(() => firstAttempt('knots-' + s.id + '-' + r.step));
  const options = orderFor(s, r.step);
  useEffect(() => {
    const stop = () => {
      attempt.pause();
      stopWord();
    };
    const hide = () => {
      if (document.hidden) stop();
    };
    window.addEventListener('blur', stop);
    document.addEventListener('visibilitychange', hide);
    return () => {
      stop();
      window.removeEventListener('blur', stop);
      document.removeEventListener('visibilitychange', hide);
    };
  }, [attempt]);
  const repeat = useRef(null);
  useEffect(() => {
    if (open) repeat.current?.focus({ preventScroll: true });
  }, [open]);
  function select(value) {
    stopWord();
    attempt.finish();
    if (value !== answer) wrong(value);
    act('answer', value);
  }
  if (!open)
    return (
      <button
        type="button"
        data-nav
        data-nav-first
        className="pbtn primary"
        onClick={() => {
          show(true);
          attempt.preview('text');
        }}
      >
        {r.step ? 'Read the reply' : 'Read the line'}
      </button>
    );
  return (
    <div className="kt-reading">
      <div className="kt-paper">
        <Line ar={ar} key={changed} />
      </div>
      <div className="kt-inline">
        <button ref={repeat} className="kt-link" data-nav onClick={() => swap(changed + 1)}>
          Read again
        </button>
        <button
          className="kt-link"
          data-nav
          onClick={() => {
            if (!help) {
              attempt.pause();
              act('assist');
            }
            explain(!help);
          }}
        >
          {help ? 'Fold the translation' : 'Help with Arabic'}
        </button>
      </div>
      {help && (
        <aside className="kt-gloss">
          {assists(ar).map((c) => (
            <Companion c={c} key={c.id} />
          ))}
          <p>{answer}</p>
          <small>Use this meaning to carry on. The thread will remember the help.</small>
        </aside>
      )}
      <p role="status">
        {miss
          ? 'That changes the meaning. Compare the line again, or ask for help.'
          : 'What does the line mean?'}
      </p>
      <div className="kt-choices">
        {options.map((x) => (
          <button data-nav className="pbtn" key={x} onClick={() => select(x)}>
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
