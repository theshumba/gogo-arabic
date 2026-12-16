import { useCallback, useEffect, useState, useMemo, useRef } from 'react';
import { playWord, quiet, stopWord } from '../shell/sound.js';
import { useSettings, textTiming } from '../shell/settings.js';
import { compareWritten, tiles, contrast } from './shelf.js';
import { meter } from './progress.js';
import { skills } from './starting.js';

// The learner may choose to hear their own reply. The recording never enters the save,
// an external service, a persistent object URL, or automatic assessment.
export function OwnVoice({ stopModel }) {
  const [live, set] = useState(false);
  const [url, change] = useState('');
  const [error, show] = useState('');
  const replay = useRef(null);
  const device = useRef(null),
    source = useRef(null),
    mounted = useRef(false),
    pending = useRef(false);
  const cancel = () => {
    replay.current?.pause();
    if (device.current?.state === 'recording') device.current.stop();
    device.current?.stream.getTracks().forEach((t) => t.stop());
  };
  useEffect(() => {
    mounted.current = true;
    const hidden = () => {
      if (document.hidden) cancel();
    };
    document.addEventListener('visibilitychange', hidden);
    window.addEventListener('pagehide', cancel);
    window.addEventListener('blur', cancel);
    return () => {
      mounted.current = false;
      cancel();
      document.removeEventListener('visibilitychange', hidden);
      window.removeEventListener('pagehide', cancel);
      window.removeEventListener('blur', cancel);
      if (source.current) URL.revokeObjectURL(source.current);
    };
  }, []);
  if (quiet() || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined')
    return null;
  async function start() {
    if (pending.current) return;
    stopModel();
    show('');
    pending.current = true;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current || document.hidden || !document.hasFocus()) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      if (source.current) URL.revokeObjectURL(source.current);
      source.current = null;
      change('');
      const rec = new MediaRecorder(stream);
      const chunks = [];
      device.current = rec;
      rec.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      const timeout = setTimeout(() => {
        if (rec.state === 'recording') rec.stop();
      }, 60000);
      rec.onstop = () => {
        clearTimeout(timeout);
        stream.getTracks().forEach((t) => t.stop());
        if (!mounted.current) return;
        set(false);
        if (!chunks.length) return;
        source.current = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
        change(source.current);
      };
      rec.start();
      set(true);
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      if (mounted.current)
        show('The microphone is unavailable. You can say your answer to yourself.');
    } finally {
      pending.current = false;
    }
  }
  return (
    <div className="own-voice">
      <small>
        Optional. Record up to one minute on this device. The clip goes away when you leave this
        question.
      </small>
      <div className="desk-actions">
        <button className="pbtn" onClick={live ? cancel : start}>
          {live ? 'Stop recording' : url ? 'Try recording again' : 'Record my reply'}
        </button>
        {url && <audio ref={replay} src={url} controls onPlay={stopModel} />}
      </div>
      {error && <p role="status">{error}</p>}
    </div>
  );
}
export function Arabic({ ar, large = true }) {
  const settings = useSettings();
  const { reducedMotion } = settings;
  const t = textTiming(settings);
  return (
    <bdi className={'study-ar' + (large ? ' full' : '')} lang="ar" dir="rtl">
      {ar.split(/\s+/u).map((word, i) => (
        <span key={i} style={{ animationDelay: reducedMotion ? '0ms' : i * t.wordMs + 'ms' }}>
          {i ? ' ' : ''}
          {word}
        </span>
      ))}
    </bdi>
  );
}

// Single key caps, including isolated marks. Never read a row as an Arabic word.
const layout = [
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'],
  ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
  ['ئ', 'ء', 'ؤ', 'ر', 'ل', 'ى', 'ة', 'و', 'ز', 'ظ'],
  ['أ', 'إ', 'آ', 'ٱ', 'َ', 'ُ', 'ِ', 'ّ', 'ْ', 'ً', 'ٌ', 'ٍ', 'ٰ'],
];
export function LetterTray({ press }) {
  return (
    <section aria-label="Letter tray" className="letter-tray">
      {layout.map((line, k) => (
        <div key={k} dir="ltr">
          {line.map((c, i) => (
            <button type="button" key={i} className="desk-key" onClick={() => press(c)} lang="ar">
              {/\p{M}/u.test(c) ? '◌' + c : c}
            </button>
          ))}
        </div>
      ))}
      <div>
        <button className="desk-key" onClick={() => press(' ')}>
          Space
        </button>
        <button className="desk-key" onClick={() => press(null)}>
          Erase
        </button>
      </div>
    </section>
  );
}
function Compose({ card, show, onCheck, clock, seed, useTray, help }) {
  const field = useRef();
  const [style, setStyle] = useState(useTray ? 'Keys' : 'Type');
  const [text, setText] = useState('');
  const [picked, select] = useState([]);
  const { rack, join } = useMemo(() => tiles(card, seed), [card, seed]);
  const guided = style === 'Pieces';
  const answer = guided ? picked.map((t) => t.text).join(join) : text;
  const press = (char) => {
    const input = field.current;
    const start = input.selectionStart ?? text.length;
    const end = input.selectionEnd ?? start;
    const at = char === null && start === end ? Math.max(0, start - 1) : start;
    const inserted = char || '';
    if (text.length + inserted.length - (end - at) > 480) return;
    const next = text.slice(0, at) + inserted + text.slice(end);
    clock.key();
    setText(next);
    requestAnimationFrame(() => {
      if (input.isConnected) input.setSelectionRange(at + inserted.length, at + inserted.length);
    });
  };
  return (
    <>
      <div className="desk-actions">
        {['Type', 'Keys', 'Pieces'].map((k) => (
          <button
            key={k}
            className="pbtn"
            aria-pressed={style === k}
            onClick={() => {
              if (k === 'Pieces') help();
              setStyle(k);
            }}
          >
            {k}
          </button>
        ))}
      </div>
      {guided ? (
        <div>
          <div className="study-anvil" aria-live="polite">
            <Arabic ar={answer || ' '} />
          </div>
          <div className="desk-actions" dir="rtl">
            {rack.map((t) => (
              <button
                key={t.i}
                disabled={picked.includes(t)}
                className="pbtn"
                onClick={() => {
                  clock.key();
                  select([...picked, t]);
                }}
              >
                <bdi lang="ar" dir="rtl">
                  {t.text}
                </bdi>
              </button>
            ))}
          </div>
          <button
            className="desk-inline"
            disabled={!picked.length}
            onClick={() => select(picked.slice(0, -1))}
          >
            Take the last piece back
          </button>
        </div>
      ) : (
        <>
          <textarea
            lang="ar"
            dir="rtl"
            aria-label="Your Arabic"
            ref={field}
            rows={2}
            autoComplete="off"
            autoCorrect="off"
            spellCheck="false"
            inputMode={style === 'Keys' ? 'none' : 'text'}
            maxLength={480}
            value={text}
            onPaste={help}
            onChange={(e) => {
              clock.key();
              setText(e.target.value);
            }}
          />
          {style === 'Keys' && <LetterTray press={press} />}
        </>
      )}
      <div className="desk-actions">
        <button
          disabled={!answer.trim()}
          className="pbtn primary"
          onClick={() => onCheck(compareWritten(answer, card.ar), answer, guided)}
        >
          Compare
        </button>
        <button className="desk-inline" onClick={show}>
          Show the model
        </button>
      </div>
    </>
  );
}

export default function Practice({
  card,
  book,
  mode,
  seed,
  start,
  round,
  assisted,
  onResult,
  onLeave,
  onNext,
  onStar,
  starred,
  finished,
}) {
  const clock = useMemo(() => meter(), []);
  const [support, setSupport] = useState(false);
  const [paced, pace] = useState(null);
  const [helped, help] = useState(!!assisted);
  const [played, setPlayed] = useState(0);
  const [ended, complete] = useState(false);
  const [error, warn] = useState(false);
  const [report, setReport] = useState(null);
  const answers = useMemo(() => contrast(card, book, seed), [card, book, seed]);
  const silent = quiet();
  const transcript = mode === 'read' || support || error || report;
  const words = card.ar.split(/\s+/);
  const shown = paced && !report && !support ? words.slice(0, paced).join(' ') : card.ar;
  const playId = useRef(0);
  const active = useRef(false);
  const done = useRef(false);
  const stop = useCallback(() => {
    clock.pause();
    stopWord();
    playId.current++;
  }, [clock]);
  useEffect(() => {
    active.current = true;
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('pagehide', stop);
    window.addEventListener('blur', stop);
    return () => {
      active.current = false;
      document.removeEventListener('visibilitychange', hide);
      window.removeEventListener('pagehide', stop);
      window.removeEventListener('blur', stop);
      stop();
    };
  }, [stop]);
  async function listen() {
    if (!card.voice || silent) return;
    const { id, ar, speaker } = card.voice;
    stop();
    if (!report && mode === 'listen') {
      if (played >= 2) help(true);
      complete(false);
      setPlayed((t) => t + 1);
    }
    const request = playId.current;
    const ok = await playWord(id, ar, speaker, (on, event) => {
      if (!active.current) return;
      if (request !== playId.current) return;
      clock.audio(on);
      if (event === 'ended') complete(true);
    });
    if (!ok && active.current && request === playId.current) {
      help(true);
      warn(true);
    }
  }
  function show() {
    setSupport(true);
    help(true);
  }
  function submit(status, message, answer = '') {
    if (done.current) return;
    done.current = true;
    stop();
    const mark = status === 2 && (helped || support || error) ? 1 : status;
    setReport({ message, answer, mark });
    onResult(
      mark,
      clock.finish(),
      mode === 'listen' && (support || error || !ended) ? 'read' : mode
    );
  }
  const hold = {
    onPointerDown: (e) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      clock.read(true);
    },
    onPointerUp: () => clock.read(false),
    onPointerCancel: () => clock.pause(),
    onKeyDown: (e) => {
      if (!e.repeat && ['Enter', 'Space'].includes(e.code)) clock.read(true);
    },
    onKeyUp: () => clock.read(false),
    onBlur: () => clock.read(false),
  };
  const voiceOK = !!card.voice && !silent && !error;
  const canAnswer = mode !== 'listen' || ended || support || error;
  return (
    <>
      <div className="desk-line">
        <span>
          {skills[mode][0]} · {round}
        </span>
        <button className="desk-inline" onClick={onLeave}>
          Put away
        </button>
      </div>
      <h3>{book.title}</h3>
      <div className="study-paper">
        {transcript && <Arabic ar={shown} />}
        {(mode === 'write' || mode === 'speak' || support || report) && <p>{card.en}</p>}
        {(report || support) && card.tr && <div className="study-note">{card.tr}</div>}
        {!report && mode === 'listen' && !support && !error && (
          <p>
            What did you hear? The first two plays are unaided. Take another or ask to see the words
            whenever you like.
          </p>
        )}
        {!report && mode === 'speak' && (
          <p>Say this in Arabic in your own words. Then compare it with one possible answer.</p>
        )}
        {error && <p>Recording unavailable. Use the written version for practice.</p>}
        <div className="desk-actions">
          {voiceOK && (mode === 'listen' || report || support || mode === 'read') && (
            <button
              className="pbtn"
              onClick={() => {
                if (mode === 'read' && !report) help(true);
                listen();
              }}
            >
              {played ? 'Listen again' : 'Listen'}
            </button>
          )}
          {!report && mode === 'read' && words.length > 1 && (
            <button
              className="desk-inline"
              {...hold}
              onClick={() => pace((i) => (!i ? 1 : i < words.length ? i + 1 : null))}
            >
              {!paced ? 'Read word by word' : paced < words.length ? 'Next word' : 'Show the line'}
            </button>
          )}
          {!report && mode === 'listen' && !support && !error && (
            <button className="desk-inline" onClick={show}>
              Read instead
            </button>
          )}
          {!report && mode === 'read' && !support && (
            <button className="desk-inline" onClick={show}>
              Show meaning
            </button>
          )}
          {report && (
            <button className="desk-inline" onClick={onStar}>
              {starred ? 'Unmark this page' : 'Keep this page'}
            </button>
          )}
        </div>
      </div>
      {report && mode === 'listen' && (error || support) && (
        <small>Saved as reading practice. Listening is still open.</small>
      )}
      {report ? (
        <div>
          <p role="status">{report.message}</p>
          {report.answer && (
            <div className="study-answer">
              Your answer{' '}
              <bdi lang="ar" dir="rtl">
                {report.answer}
              </bdi>
            </div>
          )}
          <p>
            {
              [
                'We’ll bring this back.',
                'Practised with help.',
                'Matched without help.',
                'Self-reported speaking practice. No clip saved or grade given.',
              ][report.mark]
            }
          </p>
          <div className="desk-actions">
            <button className="pbtn primary" autoFocus onClick={onNext}>
              {finished ? 'Finish' : 'Next'}
            </button>
          </div>
        </div>
      ) : (
        <>
          {mode === 'write' && (
            <Compose
              card={card}
              seed={seed}
              clock={clock}
              useTray={!start.write}
              help={() => help(true)}
              show={show}
              onCheck={(result, answer, guided) =>
                submit(
                  result === 'exact' ? (guided ? 1 : 2) : result === 'letters' ? 1 : 0,
                  result === 'exact'
                    ? 'The letters and marks match.'
                    : result === 'letters'
                      ? 'The letters match. Compare the vowel marks.'
                      : 'Compare the two versions. There may be other ways to say this.',
                  answer
                )
              }
            />
          )}
          {mode === 'speak' && (
            <>
              <OwnVoice stopModel={stop} />
              <div className="desk-actions">
                {!support ? (
                  <button className="pbtn" onClick={show}>
                    Compare with a model
                  </button>
                ) : null}
                <button
                  className="pbtn primary"
                  onClick={() => submit(3, 'Compare your reply with the model.')}
                >
                  I tried aloud
                </button>
                <button
                  className="desk-inline"
                  onClick={() => submit(0, 'Come back to this when you feel ready.')}
                >
                  Try later
                </button>
              </div>
            </>
          )}
          {(mode === 'read' || mode === 'listen') && canAnswer && (
            <div className="study-answers">
              <p>Which meaning fits?</p>
              {answers.map((a) => (
                <button
                  key={a.uid}
                  className="pbtn"
                  onClick={() =>
                    submit(
                      a === card ? 2 : 0,
                      a === card
                        ? 'That’s the meaning.'
                        : 'Read this alongside the answer you chose.',
                      a === card ? '' : a.en
                    )
                  }
                >
                  {a.en}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
