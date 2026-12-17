import { useLayoutEffect, useRef, useState } from 'react';
import { useSettings, textTiming } from '../../shell/settings.js';
import { packet } from './packet.js';
import { filed, postage } from './post.js';
import { view } from './arcade.js';

export function Message({ ar, clue }) {
  const settings = useSettings(),
    { wordMs } = textTiming(settings);
  const start = clue ? ar.indexOf(clue) : -1;
  let cursor = 0;
  return (
    <div className="ff-ar" lang="ar" dir="rtl">
      {ar.split(' ').map((word, i) => {
        const marked = start >= 0 && cursor >= start && cursor < start + clue.length;
        cursor += word.length + 1;
        return (
          <span
            key={i}
            style={
              settings.reducedMotion
                ? undefined
                : { animationDelay: i * wordMs + 'ms', animationName: 'ff-word' }
            }
          >
            {i ? ' ' : ''}
            {marked ? <u>{word}</u> : word}
          </span>
        );
      })}
    </div>
  );
}
export function Envelope({ panel, outcome }) {
  const ref = useRef(null),
    before = useRef(filed(outcome));
  const read = filed(outcome),
    { reducedMotion } = useSettings();
  useLayoutEffect(() => {
    const ctx = ref.current.getContext('2d');
    const opening = !before.current && read && !reducedMotion;
    const start = performance.now();
    let frame;
    function draw(t) {
      const x = opening ? Math.max(0, Math.min(1, (t - start) / 660)) : 1;
      packet(ctx, panel, read ? x * x * (3 - 2 * x) : 0);
      if (x < 1) frame = requestAnimationFrame(draw);
      else before.current = read;
    }
    draw(start);
    return () => cancelAnimationFrame(frame);
  }, [read, panel, reducedMotion]);
  return (
    <canvas
      ref={ref}
      className="ff-picture"
      width={view[0]}
      height={view[1]}
      role="img"
      aria-label={
        read
          ? 'A print of your finished repair slides out of the workshop envelope.'
          : 'An envelope tied to the rope above the water, with the mark of the workshop in its wax.'
      }
    />
  );
}
export default function Post({ id, outcome, send, another, waiting }) {
  const { ar, phrase, en, question, choices, right } = postage(id);
  const done = filed(outcome);
  const [miss, setMiss] = useState(-1);
  const answered = outcome === 'alone';
  const message = useRef(null);
  useLayoutEffect(() => {
    message.current.focus({ preventScroll: true });
    message.current.scrollIntoView({ block: 'nearest' });
  }, [done]);
  const choose = (n) => {
    setMiss(n === right ? -1 : n);
    send('reply' + n);
  };
  return (
    <section ref={message} tabIndex={-1} className="ff-post" aria-label="A note from the customer">
      <h3>{done ? 'Note filed' : 'A note for you'}</h3>
      <Message ar={ar} clue={outcome ? phrase : undefined} />
      {(done || outcome === 'meaning') && <p>{en}</p>}
      <p>{question}</p>
      {done ? (
        <p role="status">
          <b>{choices[right]}</b> · {answered ? 'Read on your own' : 'Read with help'}
        </p>
      ) : (
        <>
          <div className="ff-buttons">
            {choices.map((label, n) => (
              <button key={n} onClick={() => choose(n)}>
                <kbd aria-hidden="true">{n + 1}</kbd>
                {label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="ff-guidance">
            {miss !== -1
              ? choices[miss] + ' doesn’t fit. Try the underlined words.'
              : outcome
                ? 'The answer is in the underlined words.'
                : 'Find the new detail in the note.'}
          </p>
          {!outcome && (
            <button className="ff-text" onClick={() => send('clue')}>
              Underline a clue
            </button>
          )}
          {outcome !== 'meaning' && (
            <button className="ff-text" onClick={() => send('meaning')}>
              Read in English
            </button>
          )}
        </>
      )}
      <div className="ff-options">
        {done && waiting && (
          <button className="op-primary" onClick={another}>
            Next unread note
          </button>
        )}
        <button onClick={() => send('post')}>Back to the repair</button>
      </div>
    </section>
  );
}
