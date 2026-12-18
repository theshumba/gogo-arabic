import { useLayoutEffect, useRef, useState } from 'react';
import { Button, Quotation } from '../reading/Message.jsx';
import { Line } from '../thread/Reading.jsx';
import { useSettings } from '../shell/settings.js';
import {
  orders,
  orderAt,
  hintFor,
  isPairing,
  answerTo,
  motions,
  weigh,
  heavier,
  lighter,
  possibilities,
  discrepancy,
} from './fields/weigh.js';
import { counterSize, marketScale } from './fields/goods.js';

const side = (picks, i) =>
  picks
    .filter((_, k) => k % 2 === i)
    .map((n) => n + 1)
    .join(' · ');
const names = (picks) =>
  'Left ' + (side(picks, 0) || 'empty') + ' / Right ' + (side(picks, 1) || 'empty');

function ScaleView({ count, picked, result, attempt }) {
  const ref = useRef(null);
  const { reducedMotion } = useSettings();
  useLayoutEffect(() => {
    const ctx = ref.current.getContext('2d');
    if (!ctx) return;
    const plot = (x, y, w, h, c) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    };
    const draw = (angle) => marketScale(plot, count, picked, angle);
    if (reducedMotion || !result) {
      draw(result?.tip || 0);
      return;
    }
    let frame;
    const start = performance.now();
    const swing = (now) => {
      const t = Math.max(0, (now - start) / 1000);
      // A damped beam settles against its stop, or rocks gently to level.
      if (t >= 0.64) {
        draw(result.tip);
        return;
      }
      const residual = Math.exp(-8 * t);
      draw(
        result.tip === 0
          ? 0.4 * residual * Math.sin(t * 18)
          : result.tip * (1 - residual * (Math.cos(t * 14) + 0.57 * Math.sin(t * 14)))
      );
      frame = requestAnimationFrame(swing);
    };
    swing(start);
    return () => cancelAnimationFrame(frame);
  }, [count, picked, reducedMotion, result, attempt]);
  return <canvas ref={ref} width={counterSize[0]} height={counterSize[1]} aria-hidden="true" />;
}
const issues = {
  sign: 'The bag fits. Read the clue and check which pan went down. It was the heavier side.',
  unproved: 'More than one answer still fits. Compare another pair to rule one out.',
};
function Notes({ past, translation }) {
  if (!past.length) return null;
  return (
    <div className="iq-ledger">
      <strong>Your weighings</strong>
      {past.map(({ picks, tip }, i) => (
        <div key={i}>
          <small>{names(picks)}</small>
          <Line ar={motions[tip + 1].ar} />
          {translation && <small>{motions[tip + 1].en}</small>}
        </div>
      ))}
    </div>
  );
}

// The bags and the pencil marks belong to the current visit. Replaying
// never changes the ending, the learner record or the player's money.
export default function Scale() {
  const [open, show] = useState(false),
    [round, turn] = useState(0);
  const [past, note] = useState([]),
    [picked, put] = useState([]);
  const [mode, stage] = useState('pans'),
    [guess, point] = useState(-1);
  const [reply, tell] = useState(''),
    [translation, help] = useState(false);
  const [hint, showHint] = useState(null);
  const outer = useRef(null),
    order = orderAt(round);
  const which = round % orders.length;
  const weighing = mode === 'pans',
    done = reply === 'done',
    result = weighing ? null : past.at(-1);
  const left = possibilities(order, past).length;
  const previous = past.length > 0 ? possibilities(order, past.slice(0, -1)).length : left;
  const ids = Array.from({ length: order.count }, (_, i) => i);
  function edit(next) {
    tell('');
    showHint(null);
    put(next);
  }
  function select(n) {
    if (done) return;
    if (!weighing) {
      point(n);
      tell('');
      return;
    }
    if (picked.includes(n)) edit(picked.filter((k) => k !== n));
    else if (picked.length < 6) edit([...picked, n]);
  }
  function compare() {
    const observation = weigh(order, picked);
    if (!observation) return;
    note([...past, observation]);
    stage('answer');
    point(-1);
    showHint(null);
    tell('');
  }
  function again() {
    stage('pans');
    point(-1);
    edit([]);
  }
  function next() {
    again();
    turn(round + 1);
    note([]);
    help(false);
  }
  useLayoutEffect(() => {
    if (!open) return;
    const box = outer.current;
    const dest = done
      ? '[data-next-bag]'
      : reply === 'sign'
        ? '[data-weight]'
        : reply === 'unproved'
          ? '[data-compare]'
          : '[data-bag]';
    box.querySelector(dest)?.focus({ preventScroll: true });
    const area = done || reply ? box.querySelector('[data-feedback]') : box.querySelector('h3');
    area?.scrollIntoView({ block: done || reply ? 'nearest' : 'start' });
  }, [open, round, mode, done, reply]);
  return (
    <section className="iq-first iq-river iq-scale" ref={outer}>
      <Button flat aria-expanded={open} onClick={() => show(!open)}>
        {open ? 'Close the little door' : 'Weigh bags with Iman'}
      </Button>
      {open && (
        <>
          <h3>
            {order.title}{' '}
            <span>
              · {which + 1} / {orders.length}
            </span>
          </h3>
          <div className="iq-work">
            <div className="iq-setting">
              <ScaleView
                count={order.count}
                picked={picked}
                result={result}
                attempt={past.length}
              />
              <small className="iq-placement" aria-live="polite">
                {names(picked)}
              </small>
              {result && (
                <div role="status">
                  <Quotation row={motions[result.tip + 1]} translate={translation} />
                </div>
              )}
              <Quotation row={order} translate={translation} />
              <Button flat aria-expanded={translation} onClick={() => help(!translation)}>
                {translation ? 'Fold the meanings' : 'Show the meanings'}
              </Button>
            </div>
            <article className="iq-task">
              {!done && (
                <>
                  <p className="rr-question">
                    {weighing
                      ? picked.length === 6
                        ? 'Both pans are full.'
                        : picked.length % 2
                          ? 'Next bag goes on the right.'
                          : picked.length
                            ? picked.length + 2 > order.count
                              ? 'The two pans are ready.'
                              : 'Weigh now or add a pair.'
                            : 'Pick two bags. The first goes on the left, the second on the right.'
                      : 'Which bag is different?'}
                  </p>
                  <div
                    className="iq-bags"
                    role="group"
                    aria-label={weighing ? 'Fill the pans' : 'Choose the odd bag'}
                  >
                    {ids.map((n) => {
                      const index = picked.indexOf(n);
                      const active = weighing ? index >= 0 : n === guess;
                      const label = index >= 0 ? (index % 2 ? 'Right' : 'Left') : 'Bench';
                      return (
                        <Button
                          key={n}
                          flat
                          data-bag={n}
                          aria-pressed={active}
                          aria-label={'Bag ' + (n + 1) + (label ? ' · ' + label : '')}
                          disabled={weighing && picked.length === 6 && !active}
                          onClick={() => select(n)}
                        >
                          {n + 1}
                          <small>{label}</small>
                        </Button>
                      );
                    })}
                  </div>
                  {weighing ? (
                    <>
                      <div className="rr-row">
                        <Button main disabled={!isPairing(picked, order.count)} onClick={compare}>
                          Weigh
                        </Button>
                        <Button
                          flat
                          disabled={!picked.length}
                          onClick={() => edit(picked.slice(0, -1))}
                        >
                          Undo
                        </Button>
                        <Button flat disabled={!picked.length} onClick={() => edit([])}>
                          Clear pans
                        </Button>
                      </div>
                      <Button
                        flat
                        onClick={() => showHint(hint === null ? hintFor(order, past) : null)}
                        aria-expanded={hint !== null}
                      >
                        {hint === null ? 'Suggest a comparison' : 'Fold suggestion'}
                      </Button>
                      {hint !== null && (
                        <div className="rr-quote" role="status">
                          {hint.length > 0 ? (
                            <>
                              <p>{names(hint)}</p>
                              <Button onClick={() => edit(hint)}>Place those bags</Button>
                            </>
                          ) : (
                            <>
                              <p>You have enough information.</p>
                              <Button
                                onClick={() => {
                                  put(past.at(-1).picks);
                                  stage('answer');
                                  showHint(null);
                                }}
                              >
                                Give my answer
                              </Button>
                            </>
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="rr-switch" role="group" aria-label="How does it differ?">
                        {[lighter, heavier].map((item, j) => (
                          <Button
                            key={j}
                            data-weight={j}
                            flat
                            disabled={guess < 0}
                            onClick={() => tell(answerTo(order, past, guess, j ? 1 : -1))}
                          >
                            <Line ar={item.ar} />
                            {translation && <small>{item.en}</small>}
                          </Button>
                        ))}
                      </div>
                      <p className="rr-by">
                        {guess < 0
                          ? 'Pick a bag, then say if it is lighter or heavier.'
                          : 'Bag ' + (guess + 1) + ' · lighter or heavier?'}
                      </p>
                      {left === previous && (
                        <p>This repeats what you know. Try a bag from the bench.</p>
                      )}
                    </>
                  )}
                </>
              )}
              {reply && (
                <div data-feedback role="status">
                  {done ? (
                    <>
                      <p className="rr-quote">
                        Bag {guess + 1} · {order.change > 0 ? 'Heavier' : 'Lighter'} · {past.length}{' '}
                        {past.length === 1 ? 'weighing' : 'weighings'}
                      </p>
                      <p>{order.after}</p>
                      <Button main data-next-bag onClick={next}>
                        {which === orders.length - 1 ? 'Another market day' : 'Next customer'}
                      </Button>
                    </>
                  ) : (
                    <p className="rr-mistake">
                      {reply === 'other' ? discrepancy(order, past, guess) : issues[reply]}
                    </p>
                  )}
                </div>
              )}
              {!weighing && !done && (
                <Button data-compare main={left > 1} onClick={again}>
                  Compare again
                </Button>
              )}
              {past.length > 0 && <Notes past={past} translation={translation} />}
              <p className="rr-by">
                Practice · Only one bag differs. Show enough evidence for just one answer. Leaving
                the file resets the scale.
              </p>
            </article>
          </div>
        </>
      )}
    </section>
  );
}
