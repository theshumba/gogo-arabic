import { useLayoutEffect, useRef, useState } from 'react';
import { Button, Quotation } from '../reading/Message.jsx';
import { Line } from '../thread/Reading.jsx';
import { SmallScene } from './Model.jsx';
import { trips, landings, volumes, rounds, checkRound } from './fields/rounds.js';

// The six postscript runs can be replayed from a finished investigation.
// This is a loose practice game. It does not spend a letter, day or coin.
export default function River() {
  const [open, show] = useState(false);
  const [index, turn] = useState(0);
  const [picks, pack] = useState([]);
  const [help, hint] = useState(false);
  const [answer, mark] = useState(null);
  const round = rounds[index],
    route = trips[round.trip];
  const done = answer === '';
  const end = index + 1 === rounds.length;
  const title = useRef(null);
  const response = useRef(null);
  useLayoutEffect(() => {
    if (open) {
      title.current
        ?.closest('.iq-river')
        ?.querySelector('[data-volume]')
        ?.focus({ preventScroll: true });
      title.current?.scrollIntoView({ block: 'start' });
    }
  }, [open, index]);
  useLayoutEffect(() => {
    if (answer !== null) {
      const area = response.current;
      const target =
        area?.querySelector('button') || area?.closest('.iq-task')?.querySelector('[data-volume]');
      target?.focus({ preventScroll: true });
      area?.scrollIntoView({ block: 'nearest' });
    }
  }, [answer]);
  function edit(p) {
    mark(null);
    pack(p);
  }
  function next() {
    edit([]);
    hint(false);
    turn(end ? 0 : index + 1);
  }
  return (
    <section className="iq-first iq-river">
      <Button flat aria-expanded={open} onClick={() => show(!open)}>
        {open ? 'Put down the basket' : 'Carry the river books'}
      </Button>
      {open && (
        <>
          <h3 ref={title} tabIndex={-1}>
            {round.name}{' '}
            <span>
              · {index + 1} / {rounds.length}
            </span>
          </h3>
          <div className="iq-work">
            <div className="iq-setting">
              <SmallScene id="INQ-06" part={5} position={round.trip} />
              <div className="iq-stops" dir="rtl" aria-label="Delivery order">
                {route.map((place, i) => (
                  <div key={place} dir="ltr">
                    <span>
                      {i + 1} · {landings[place]}
                    </span>
                    {picks[i] === undefined ? (
                      <span className="iq-empty">?</span>
                    ) : (
                      <Line ar={volumes[picks[i]][0]} />
                    )}
                  </div>
                ))}
              </div>
              <p>Start on the right. Pack in delivery order.</p>
            </div>
            <article className="iq-task">
              <Quotation key={index} row={{ ar: round.request, en: round.en }} translate={help} />
              <Button flat aria-expanded={help} onClick={() => hint(!help)}>
                {help ? 'Hide the meanings' : 'Show the meanings'}
              </Button>
              {!done && (
                <>
                  <div className="iq-sack" role="group" aria-label="Choose a book">
                    {volumes.map(([ar, en], i) => (
                      <Button
                        key={ar}
                        data-volume={i}
                        aria-pressed={picks.includes(i)}
                        onClick={() =>
                          edit(picks.includes(i) ? picks.filter((k) => k !== i) : [...picks, i])
                        }
                      >
                        <Line ar={ar} />
                        {help && <span>{en}</span>}
                        <span>
                          {picks.includes(i) ? 'Lift out · ' + (picks.indexOf(i) + 1) : 'Pack'}
                        </span>
                      </Button>
                    ))}
                  </div>
                  <div className="rr-row">
                    <Button
                      main
                      disabled={picks.length !== 3}
                      onClick={() => mark(checkRound(round, picks))}
                    >
                      Take the basket
                    </Button>
                    <Button
                      flat
                      disabled={!picks.length}
                      onClick={(e) => {
                        e.currentTarget
                          .closest('.iq-task')
                          ?.querySelector('[data-volume]')
                          ?.focus({ preventScroll: true });
                        edit([]);
                      }}
                    >
                      Unpack
                    </Button>
                  </div>
                </>
              )}
              {answer !== null && (
                <div ref={response} role="status" tabIndex={-1}>
                  <p className={done ? 'rr-quote' : 'rr-mistake'}>{done ? round.after : answer}</p>
                  {done && (
                    <Button main onClick={next}>
                      {end ? 'Another six rounds' : 'Next crossing'}
                    </Button>
                  )}
                </div>
              )}
              <p className="rr-by">Practice · Leave the file to reset the basket.</p>
            </article>
          </div>
        </>
      )}
    </section>
  );
}
