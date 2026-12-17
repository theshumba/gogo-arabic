import { useRef, useEffect, useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { Arabic } from '../Practice.jsx';
import Slip from '../slips/Slip.jsx';
import { gloss } from '../slips/words.js';
import { firstAttempt } from '../../shell/active.js';
import { playWord, quiet, stopWord, voiceFor } from '../../shell/sound.js';
export function Btn({ children, light = false, opening = false, ...p }) {
  return (
    <button
      type="button"
      className={light ? 'bp-link' : 'pbtn'}
      data-nav
      data-nav-first={opening || undefined}
      {...p}
    >
      {children}
    </button>
  );
}
export function Script({ pair, expanded = false, plain = false, help, large = false, children }) {
  const [open, set] = useState(expanded);
  const [ar, en] = pair;
  return (
    <div className="bp-script">
      {children}
      <Arabic key={ar} ar={ar} large={large} />
      {open && <p className="bp-gloss">{en}</p>}
      {!plain && (
        <div className="bp-links">
          <Btn
            light
            aria-expanded={open}
            onClick={() => {
              if (!open) help?.();
              set(!open);
            }}
          >
            {open ? 'Fold meaning' : 'Show meaning'}
          </Btn>
          <Slip ar={ar} en={en} onHelp={help} />
        </div>
      )}
    </div>
  );
}
export function Companion({ id, show = true, help }) {
  const [failed, set] = useState(false),
    w = WORDS[id];
  const heard = !!w && !quiet() && voiceFor(id, w.ar)?.text === w.ar;
  const mounted = useRef(null);
  useEffect(() => {
    mounted.current = id;
    set(false);
    return () => {
      mounted.current = null;
      stopWord();
    };
  }, [id]);
  return (
    <div className="bp-object">
      <Arabic key={w.ar} ar={w.ar} large />
      {show && (
        <p>
          {gloss(w.ar)?.tr || w.tr} · {w.en}
        </p>
      )}
      <div className="bp-links">
        {heard && !failed && (
          <Btn
            light
            onClick={async () => {
              if (!show) help?.();
              const ok = await playWord(id, w.ar);
              if (id === mounted.current) set(!ok);
            }}
          >
            Hear the word
          </Btn>
        )}
        <Slip ar={w.ar} en={w.en} initial={0} onHelp={help} />
      </div>
      {failed && <small role="status">The voice didn’t load. Follow the letters here.</small>}
    </div>
  );
}
// This is an optional active reading sample only. Every account is distinct
// and both share one meter. Never credit post, playback, waiting or retries.
export function Accounts({ v, help, practice = false }) {
  const [meter] = useState(() => !practice && firstAttempt('balcony-' + v.n + '-accounts'));
  const [held, mark] = useState(-1);
  useEffect(() => {
    if (!meter) return;
    const pause = () => {
      mark(-1);
      meter.pause();
    };
    window.addEventListener('pagehide', pause);
    window.addEventListener('blur', pause);
    document.addEventListener('visibilitychange', pause);
    return () => {
      window.removeEventListener('pagehide', pause);
      window.removeEventListener('blur', pause);
      document.removeEventListener('visibilitychange', pause);
      meter.pause();
    };
  }, [meter]);
  function release() {
    meter?.release?.();
    mark(-1);
  }
  function hold(i) {
    if (!document.hidden && meter && meter.preview('voice' + i)) mark(i);
  }
  function assist() {
    if (meter) meter.pause();
    help?.();
  }
  return (
    <>
      {[v.first, v.second].map((pair, i) => (
        <article className="bp-statement" key={i}>
          <Script pair={pair} help={assist}>
            <div className="bp-inline">
              <strong>{v.voices[i]}</strong>
              {meter && (
                <button
                  type="button"
                  className="bp-link bp-hold"
                  data-nav
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                    hold(i);
                  }}
                  onBlur={release}
                  onPointerUp={release}
                  onPointerCancel={release}
                  onLostPointerCapture={release}
                  onKeyDown={(e) => {
                    if (['Space', 'Enter'].includes(e.code) && !e.repeat) hold(i);
                  }}
                  onKeyUp={release}
                >
                  {held === i ? 'Reading…' : 'Hold to read'}
                </button>
              )}
            </div>
          </Script>
        </article>
      ))}
      {meter && (
        <small className="bp-hint">
          Optional hold samples up to 2½ seconds per account on the first visit.
        </small>
      )}
      <Btn
        opening
        onClick={() => {
          if (meter) meter.finish();
          help('next');
        }}
      >
        Compare the reports
      </Btn>
    </>
  );
}
