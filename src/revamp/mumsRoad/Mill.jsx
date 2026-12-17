import { useLayoutEffect, useRef, useState } from 'react';
import { useSettings } from '../shell/settings.js';
import { Action, Pair } from './Line.jsx';
import { mill, beamCount, villageAt, wheelAt } from './mill.js';

// An illustration advances only when the player asks it to. Each round
// can be played from the matching row of buttons, without pointer input.
function Window({ label, count, evening, call, turns = 0, touch, beam = false }) {
  const canvas = useRef(null),
    drag = useRef(null);
  const { reducedMotion } = useSettings();
  useLayoutEffect(() => {
    const g = canvas.current.getContext?.('2d');
    if (!g) return;
    const paint = (turn) => mill(g, { count, evening, call, turn }, turns % 3);
    if (!turns || beam || reducedMotion) {
      paint(beam ? count : 0);
      return;
    }
    const start = performance.now();
    let handle,
      previous = -1;
    function frame(now) {
      const t = Math.max(0, Math.min(8, Math.floor((now - start) / 48)));
      if (t !== previous) {
        paint(t);
        previous = t;
      }
      if (t < 8) handle = requestAnimationFrame(frame);
    }
    frame(start);
    return () => cancelAnimationFrame(handle);
  }, [count, evening, call, turns, reducedMotion, beam]);
  function position(e) {
    const b = canvas.current.getBoundingClientRect();
    return [(320 * (e.clientX - b.left)) / b.width, (224 * (e.clientY - b.top)) / b.height];
  }
  function release() {
    drag.current = null;
  }
  return (
    <canvas
      className="mr-mill"
      data-beam={beam ? 'on' : 'off'}
      ref={canvas}
      width="320"
      height="224"
      role="img"
      aria-label={label}
      onPointerDown={(e) => {
        if (e.button !== 0 || drag.current !== null) return;
        const [x, y] = position(e);
        if (beam && y < 133) return;
        if (beam) {
          e.preventDefault();
          drag.current = e.pointerId;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          e.currentTarget.parentElement
            .querySelector('[data-add="1"]')
            ?.focus({ preventScroll: true });
          touch(x, y);
        }
      }}
      onPointerMove={(e) => {
        if (beam && drag.current === e.pointerId) touch(...position(e));
      }}
      onPointerUp={(e) => {
        if (!beam && e.button === 0) touch(...position(e));
        release();
      }}
      onPointerCancel={release}
      onLostPointerCapture={release}
    />
  );
}
const increments = [-5, -1, 1, 5];
export function Count({ game, at, help, go }) {
  const [cue, from, target, hint, reply] = game.rounds[at];
  const [n, set] = useState(from),
    [feedback, tell] = useState(''),
    [done, finish] = useState(false);
  function choose(now) {
    if (done) return;
    set(Math.max(0, Math.min(30, now)));
    tell('');
  }
  function submit() {
    if (n === target) finish(true);
    else
      tell((n < target ? 'Look farther toward the moon. ' : 'Look closer to the wheat. ') + hint);
  }
  return (
    <div
      className="mr-route"
      onKeyDown={(e) => {
        if (e.altKey || e.metaKey || e.ctrlKey || done) return;
        if (e.code === 'KeyA' || e.code === 'KeyD') {
          e.preventDefault();
          e.stopPropagation();
          choose(n + (e.code === 'KeyA' ? -1 : 1));
        }
      }}
    >
      <Pair row={cue} help={help} />
      <Window
        beam
        count={n}
        evening={at >= 3}
        label={'Mill beam, ' + n + ' of 30 notches lit from left to right.'}
        touch={(x) => choose(beamCount(x))}
      />
      <strong aria-live="polite">
        {n} / 30 ·{' '}
        {n === 0
          ? 'Wheat'
          : n === 30
            ? 'Moon'
            : (n < 5
                ? 'Single marks'
                : n < 10
                  ? '1 full group of five'
                  : Math.floor(n / 5) + ' full groups of five') +
              (n >= 5 && n % 5 ? ' + ' + (n % 5) : '')}
      </strong>
      {done ? (
        <>
          <div className="mr-inset" role="status">
            <Pair row={reply} help={help} />
          </div>
          <Action first primary autoFocus data-count-next={0} onClick={go}>
            {at + 1 === game.rounds.length ? 'Back to Mum’s table' : 'Next question'}
          </Action>
        </>
      ) : (
        <>
          <div className="mr-row" dir="ltr">
            {increments.map((k) => (
              <Action
                key={k}
                data-add={k}
                first={k === 1}
                aria-disabled={n + k < 0 || n + k > 30}
                onClick={() => {
                  if (n + k < 0 || n + k > 30)
                    tell(
                      k < 0
                        ? 'Count a single mark or touch the wheat for zero.'
                        : 'Count a single mark or touch the moon for thirty.'
                    );
                  else choose(n + k);
                }}
              >
                {k > 0 ? '+' + k : '−' + Math.abs(k)}
              </Action>
            ))}
            <Action data-add={0} onClick={() => choose(0)}>
              Wheat · 0
            </Action>
          </div>
          <div className="mr-row">
            <Action primary data-send={0} onClick={submit}>
              {game.challenge}
            </Action>
            <Action onClick={() => tell(feedback === hint ? '' : hint)}>Hint</Action>
          </div>
          {feedback && (
            <div role="status" className="mr-inset">
              {feedback}
            </div>
          )}
        </>
      )}
    </div>
  );
}
const labels = ['Village · left to right', 'Name', 'Load'];
export function Calls({ game, at, help, go }) {
  const [cue, goal, hints, answers] = game.rounds[at];
  const [choices, select] = useState([-1, -1, -1]),
    [feedback, tell] = useState(''),
    [turns, spin] = useState(-1);
  const groups = [game.villages, game.names, game.sacks];
  const village = choices[0],
    sent = turns >= 0;
  function choose(k, i) {
    if (sent) return;
    tell('');
    select(choices.map((prev, j) => (k === j ? i : prev)));
  }
  function touch(x, y) {
    if (sent) {
      if (wheelAt(x, y) && turns < 3) spin(turns + 1);
    } else {
      const i = villageAt(x, y);
      if (i >= 0) choose(0, i);
      else tell('Tap one of the three groups of houses. Or use the village buttons below.');
    }
  }
  function submit() {
    const miss = choices.findIndex((v, i) => v !== goal[i]);
    if (miss < 0) {
      tell('');
      spin(0);
    } else tell(labels[miss] + ' · ' + hints[miss]);
  }
  const sentence = [0, 1].map((k) =>
    groups.map((rows, j) => rows[choices[j]]?.[k] ?? '…').join(' ')
  );
  const signal =
    village < 0
      ? 'No village selected.'
      : game.villages[village][1].replace(/^People of |,$/gu, '') + ' selected.';
  return (
    <div className="mr-route">
      {sent ? (
        <div className="mr-inset">
          <Pair row={sentence} help={help} />
        </div>
      ) : (
        <Pair row={cue} help={help} />
      )}
      <Window
        count={0}
        evening={at >= 3}
        call={village}
        turns={Math.max(0, turns)}
        label={
          'Fig, Palm and Wheat villages from left to right. ' +
          signal +
          (sent ? ' Wheel turns ' + turns + ' of 3.' : '')
        }
        touch={touch}
      />
      {sent ? (
        <div className="mr-route">
          {turns < 3 ? (
            <Action primary autoFocus first data-wheel={0} onClick={() => spin(turns + 1)}>
              Turn the wheel · {turns} / 3
            </Action>
          ) : (
            <Action primary autoFocus first data-call-next={0} onClick={go}>
              {at + 1 === game.rounds.length ? 'Leave the window' : 'Take the next call'}
            </Action>
          )}
          <div role="status" aria-live="polite" className="mr-inset">
            {turns === 0
              ? 'Your voice carries. Tap the wheel on the left or use the button to give the caller time.'
              : answers
                  .slice(0, turns)
                  .map((row, j) => (
                    <div className="mr-stack" key={j}>
                      <strong>{j + 1} / 3</strong>
                      <Pair row={row} help={help} />
                    </div>
                  ))
                  .reverse()}
          </div>
        </div>
      ) : (
        <>
          {groups.map((rows, k) => (
            <div key={k} className="mr-route">
              <strong>{labels[k]}</strong>
              <div className="mr-row">
                {rows.map((row, i) => (
                  <Action
                    key={i}
                    first={k === 0 && i === 0}
                    data-call={k + '-' + i}
                    aria-pressed={choices[k] === i}
                    onClick={() => choose(k, i)}
                  >
                    <Pair row={row} help={help} />
                  </Action>
                ))}
              </div>
            </div>
          ))}
          <div aria-live="polite" className="mr-inset">
            <Pair row={sentence} help={help} />
          </div>
          <Action primary data-send={0} onClick={submit}>
            {game.challenge}
          </Action>
          {feedback && (
            <div role="status" className="mr-inset">
              {feedback}
            </div>
          )}
        </>
      )}
    </div>
  );
}
