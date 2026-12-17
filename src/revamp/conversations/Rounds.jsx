import { useEffect, useRef, useState } from 'react';
import { mix } from '../study/text.js';
import { Ar, Note } from './Slate.jsx';
import { rounds, reverseTitles } from './rounds.js';

function Scribe({ topic, guide, done }) {
  const [kept, keep] = useState([null, null]),
    [tried, check] = useState(false);
  const [captions, open] = useState(false);
  const flags = kept.map((k, i) => k === topic.sides[i].supported);
  const good = flags.every(Boolean);
  const pane = useRef(null);
  useEffect(() => {
    pane.current
      .querySelector(tried ? '.tc-next' : '[aria-pressed]')
      ?.focus({ preventScroll: true });
  }, [tried]);
  return (
    <section ref={pane}>
      <h3>What may the scribe keep?</h3>
      <p>Keep only the claims the notes support. You can keep both or neither.</p>
      <div className="tc-stack">
        {mix([0, 1], topic.id + 'scribe').map((i) => (
          <section key={i} data-claim={i}>
            <Ar>{topic.sides[i].test.ar}</Ar>
            {captions && <span>{topic.sides[i].test.en}</span>}
            <div className="tc-row">
              {[true, false].map((value) => (
                <button
                  data-nav
                  key={String(value)}
                  disabled={tried}
                  aria-pressed={kept[i] === value}
                  onClick={() => keep(kept.map((k, n) => (n === i ? value : k)))}
                >
                  {value ? 'Keep' : 'Leave out'}
                </button>
              ))}
            </div>
            {tried && !flags[i] && <span>{topic.sides[i].reason}</span>}
          </section>
        ))}
      </div>
      {tried && (
        <p role="status">
          {good
            ? 'The record is fair to both sides.'
            : 'Read the explanation on the slip that needs changing.'}
        </p>
      )}
      <div className="tc-row">
        <button
          data-nav
          disabled={kept.includes(null)}
          className="tc-next"
          onClick={() => {
            if (tried && good) done();
            else {
              if (!good) guide();
              check(!tried);
            }
          }}
        >
          {tried ? (good ? 'Take the floor' : 'Edit the record') : 'Check the record'}
        </button>
        <button
          data-nav
          aria-expanded={captions}
          onClick={() => {
            guide();
            open(!captions);
          }}
        >
          {captions ? 'Hide captions' : 'Compare claims'}
        </button>
      </div>
    </section>
  );
}
export function Rounds({ topic, index, guide, done }) {
  const [step, advance] = useState(0),
    [error, correct] = useState(false);
  const [captions, show] = useState(false),
    [pair, link] = useState(false);
  const cards = rounds(topic, index),
    card = cards[step];
  const pane = useRef(null);
  useEffect(() => {
    const root = pane.current;
    root.closest('.tc-frame').scrollTop = 0;
    root.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [step, pair]);
  return (
    <section ref={pane}>
      {!card ? (
        <Scribe {...{ topic, guide, done }} />
      ) : (
        <div key={step}>
          <small>
            {reverseTitles[topic.kind]} · {step + 1} of {cards.length}
          </small>
          <h3>{card.heading}</h3>
          <Note line={card.prompt} onHelp={guide} />
          {!pair ? (
            <>
              <p>{card.question}</p>
              <div className="tc-stack">
                {card.choices.map(({ n, line }, j) => (
                  <button
                    key={n}
                    data-nav
                    data-nav-first={!j || undefined}
                    onClick={() => {
                      if (n === card.n) link(true);
                      else {
                        guide();
                        correct(true);
                      }
                    }}
                  >
                    <Ar>{line.ar}</Ar>
                    {captions && <span>{line.en}</span>}
                  </button>
                ))}
              </div>
              {error && (
                <div role="status">
                  <strong>That belongs with the other note. Look for the connection here.</strong>
                  <Note line={card.proof} show />
                </div>
              )}
              <button
                data-nav
                aria-expanded={captions}
                onClick={() => {
                  guide();
                  show(!captions);
                }}
              >
                {captions ? 'Hide captions' : 'Compare slips'}
              </button>
            </>
          ) : (
            <>
              <strong role="status">{topic.sides[card.n].name} · Matched</strong>
              <Note line={card.wanted} show />
              <button
                data-nav
                data-nav-first
                className="tc-next"
                onClick={() => {
                  if (step + 1 === cards.length && topic.kind !== 'DEB') done();
                  else {
                    link(false);
                    show(false);
                    correct(false);
                    advance(step + 1);
                  }
                }}
              >
                {step + 1 < cards.length
                  ? cards[step + 1].heading
                  : topic.kind === 'DEB'
                    ? 'Meet the scribe'
                    : 'Give my response'}
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
