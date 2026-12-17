import { useState, useRef } from 'react';
import ReadingGuide from '../study/slips/Slip.jsx';
import { matterById } from './docket.js';
import { trailFor } from './table.js';
import { Line } from '../thread/Reading.jsx';
import { Button } from '../reading/Message.jsx';
import { Fold } from './Work.jsx';
import { benchMail } from './greenThread.js';

function Postcard({ letter }) {
  const [pick, guess] = useState(null);
  const { id, ar, en, options } = letter;
  const open = !options.length || pick === id;
  return (
    <div data-letter={id} className="iq-letter">
      <div className="rr-quote">
        <Line ar={ar} />
        <ReadingGuide ar={ar} en={en} />
        <Fold>
          <p>{en}</p>
        </Fold>
      </div>
      {options.length ? (
        <>
          <p className="rr-question">Which hearing did this letter come from?</p>
          <div className="iq-options">
            {options.map((k) => (
              <Button key={k} disabled={open} aria-pressed={pick === k} onClick={() => guess(k)}>
                {matterById[k].title}
              </Button>
            ))}
          </div>
          <div aria-live="polite">
            {open ? (
              <p className="rr-quote">
                <strong>{matterById[id].title}</strong>
                <br />
                {trailFor(id)}
              </p>
            ) : pick ? (
              <p className="rr-mistake">
                Try the clue on the envelope, then look for a file that fits.
              </p>
            ) : null}
          </div>
          {!open && (
            <Fold label="Clue on the envelope">
              <p>{trailFor(id)}</p>
            </Fold>
          )}
        </>
      ) : (
        <p className="rr-by">From Sadiqa · The small council room</p>
      )}
    </div>
  );
}
export default function ThreadPost({ log }) {
  const letters = benchMail(log);
  const [at, change] = useState(-1);
  const heading = useRef(null);
  const label = useRef(null);
  function turn(n) {
    change(n);
    requestAnimationFrame(() => {
      const target = n < 0 ? label.current : heading.current;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: n < 0 ? 'nearest' : 'start' });
    });
  }
  if (!letters.length) return null;
  return (
    <section className="iq-thread" aria-label="Letters in the shade">
      <button
        data-nav
        type="button"
        className="pbtn"
        ref={label}
        aria-expanded={at >= 0}
        onClick={() => turn(at < 0 ? 0 : -1)}
      >
        Letters in the shade <span>· {letters.length} / 48</span>
      </button>
      {at >= 0 && (
        <>
          <h3 ref={heading} tabIndex={-1}>
            The green thread{' '}
            <span>
              · {at + 1} / {letters.length}
            </span>
          </h3>
          {at === 0 && (
            <p>
              Umm Marwan passes you a bundle tied in green. Each hearing you finish leaves a
              different letter here, shaped by what you sent back.
            </p>
          )}
          <Postcard key={letters[at].id} letter={letters[at]} />
          <div className="rr-row">
            {at >= 8 && (
              <Button flat onClick={() => turn(at - 8)}>
                Back eight
              </Button>
            )}
            {at > 0 && (
              <Button flat onClick={() => turn(at - 1)}>
                Previous letter
              </Button>
            )}
            {at + 1 < letters.length ? (
              <Button onClick={() => turn(at + 1)}>Next letter</Button>
            ) : (
              <Button onClick={() => turn(-1)}>Tie the bundle</Button>
            )}
            {at + 8 < letters.length && (
              <Button flat onClick={() => turn(at + 8)}>
                Ahead eight
              </Button>
            )}
          </div>
          {letters.length === 1 && <p>Finish one more hearing to get a letter from the road.</p>}
        </>
      )}
    </section>
  );
}
