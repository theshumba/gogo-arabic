import { useRef, useState } from 'react';
import { Ar, Reading } from '../Page.jsx';
import { invite, invitationLine, seat, voices } from '../campCard.js';

// Each try lives inside one open chapter. Escape, page turns and memory mode
// stay in the parent reader. The invitation is the only thing we can keep.
export function Table({ t, chapter }) {
  const [open, show] = useState(false),
    [meaning, translate] = useState(false);
  const [choice, play] = useState(null);
  const response = useRef(null);
  const moment = t.moments[chapter];
  if (!moment) return null;
  function tryTurn(n) {
    play(n);
    requestAnimationFrame(() => response.current?.focus());
  }
  return (
    <section className="ls-strip" aria-label={moment.title}>
      <button data-nav aria-expanded={open} onClick={() => show(!open)}>
        {open ? 'Step back' : 'Take Widad’s place'} · {moment.title}
      </button>
      {open && (
        <>
          <h3>{moment.who}</h3>
          <Reading t={t} line={moment.opening} />
          <p>What would you say or do? Try another turn to see what changes.</p>
          <button data-nav aria-pressed={meaning} onClick={() => translate(!meaning)}>
            {meaning ? 'Cover your lines' : 'Translate your lines'}
          </button>
          <div className="ls-threads">
            {moment.turns.map((option, i) => (
              <button
                data-nav
                key={option.ar}
                aria-pressed={choice === i}
                onClick={() => tryTurn(i)}
              >
                <Ar>{option.ar}</Ar>
                {meaning && <span>{option.en}</span>}
              </button>
            ))}
          </div>
          {choice !== null && (
            <div className="ls-bank" key={choice}>
              <h3 ref={response} tabIndex={-1}>
                {moment.who} replies
              </h3>
              <Reading t={t} line={moment.turns[choice].reply} />
              <p>{moment.turns[choice].after}</p>
              <button
                data-nav
                onClick={(e) => {
                  e.currentTarget
                    .closest('section')
                    ?.querySelector('.ls-threads button[aria-pressed="true"]')
                    ?.focus();
                }}
              >
                Try a different turn
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
export function LastWord({ t }) {
  const [open, show] = useState(false);
  const [kept, keep] = useState(() => seat());
  const [choice, select] = useState(kept);
  const [error, report] = useState(false);
  const line = invitationLine(choice);
  function change() {
    const ok = invite(kept, choice);
    report(!ok);
    if (ok) keep(choice);
  }
  return (
    <section className="ls-strip" aria-label="Tomorrow at the fire">
      <button data-nav aria-expanded={open} onClick={() => show(!open)}>
        {open ? 'Fold the card' : 'Widad’s last word'}
      </button>
      {open && (
        <>
          <h3>Who tells the story tomorrow?</h3>
          <p>One word fits the space. You can ask Burhan to leave it open.</p>
          <div className="ls-threads">
            {voices.map(({ word, name }, i) => (
              <button
                data-nav
                key={word}
                aria-pressed={i + 1 === choice}
                onClick={() => {
                  select(i + 1);
                  report(false);
                }}
              >
                <Ar>{word}</Ar> <span>{name}</span>
              </button>
            ))}
          </div>
          <Reading key={choice} t={t} line={line} />
          {choice !== kept && (
            <button data-nav onClick={change}>
              Turn the card towards Burhan
            </button>
          )}
          {error && (
            <p role="alert">
              The card couldn’t be kept here. Reopen the book to see the last invitation.
            </p>
          )}
          {kept !== 0 && (
            <p role="status">
              At the record tent · {voices[kept - 1].name}. Ask Burhan there what happened.
            </p>
          )}
        </>
      )}
    </section>
  );
}
