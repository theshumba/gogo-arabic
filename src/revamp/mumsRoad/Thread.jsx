import { useLayoutEffect, useState, useRef } from 'react';
import { Action, Pair } from './Line.jsx';
import { breakfast, cell, clothWidth, clothHeight, stitch } from './cloth.js';

const increments = [-1, -clothWidth, clothWidth, 1];
const keySteps = ['KeyA', 'KeyW', 'KeyS', 'KeyD'];
export function Thread({ game, help, at, go }) {
  const [cue, goal, hint] = game.rounds[at];
  const [path, move] = useState([goal[0]]),
    [feedback, tell] = useState(''),
    [guide, tip] = useState(false);
  const canvas = useRef(null),
    drag = useRef(null);
  const n = path.length - 1,
    limit = goal.length - 1,
    here = path[n];
  const position =
    'Column ' + ((here % clothWidth) + 1) + ' · Row ' + (Math.floor(here / clothWidth) + 1);
  const where = game.names[here];
  useLayoutEffect(() => {
    const g = canvas.current.getContext?.('2d');
    if (g) breakfast(g, path);
  }, [path]);
  function reset(route) {
    move(route);
    tell('');
    tip(false);
  }
  function step(id) {
    const next = stitch(path, id, limit);
    if (next.path !== path) reset(next.path);
    if (next.note) tell(next.note);
  }
  function take(event) {
    const box = canvas.current.getBoundingClientRect();
    step(
      cell(
        (320 * (event.clientX - box.left)) / box.width,
        (224 * (event.clientY - box.top)) / box.height
      )
    );
  }
  function check() {
    if (n === limit && path.every((id, i) => id === goal[i])) go();
    else if (!path.every((id, i) => id === goal[i])) {
      const miss = path.findIndex((id, i) => id !== goal[i]);
      tell('Mum tugs the thread at step ' + miss + '. ' + hint);
      tip(true);
    } else
      tell(
        n === 0
          ? 'Start from the gold knot. ' + hint
          : 'Keep going. ' + (limit - n) + ' more to go.'
      );
  }
  const correct = path.every((id, i) => id === goal[i]);
  const next = correct && n < limit ? increments.indexOf(goal[n + 1] - here) : -1;
  return (
    <>
      <div
        className="mr-route"
        onKeyDown={(e) => {
          const i = keySteps.indexOf(e.code);
          if (i >= 0 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            e.stopPropagation();
            if (!e.repeat && valid(here, i)) step(here + increments[i]);
          }
        }}
      >
        <Pair row={cue} help={help} />
        <canvas
          ref={canvas}
          className="mr-cloth"
          width="320"
          height="224"
          aria-label={'Mum’s checked cloth, ' + position + (where ? ' at ' + where[1] : '')}
          onPointerDown={(e) => {
            if (e.button !== 0 || drag.current !== null) return;
            e.preventDefault();
            e.currentTarget
              .closest('.mr-route')
              .querySelector('[data-step]')
              ?.focus({ preventScroll: true });
            drag.current = e.pointerId;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            take(e);
          }}
          onPointerMove={(e) => {
            if (drag.current === e.pointerId) take(e);
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          onPointerUp={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
        />
        <div className="mr-row" aria-live="polite">
          <strong>
            {n} / {limit}
          </strong>
          {where ? <Pair row={where} help={help} /> : <small>{position}</small>}
        </div>
        <div className="mr-row">
          {game.directions.map(([, label], i) => (
            <Action
              key={i}
              first={i === 1}
              data-step={i}
              aria-label={label}
              aria-disabled={!valid(here, i)}
              onClick={() => {
                if (valid(here, i)) step(here + increments[i]);
                else tell('You’re at the hem. Choose a different direction.');
              }}
            >
              {['←', '↑', '↓', '→'][i]}
              {help ? ' ' + label : ''}
            </Action>
          ))}
          <Action disabled={!n} data-back-stitch onClick={() => reset(path.slice(0, -1))}>
            Undo
          </Action>
        </div>
        <div className="mr-row">
          <Action data-send={0} primary onClick={check}>
            {game.challenge}
          </Action>
          <Action
            aria-pressed={guide}
            onClick={() => {
              tip(!guide);
              tell('');
            }}
          >
            {guide ? 'Fold hint' : 'Hint'}
          </Action>
          <Action disabled={!n} onClick={() => reset(path.slice(0, 1))}>
            Restart
          </Action>
        </div>
        {(feedback || guide) && (
          <div role="status" className="mr-inset">
            {feedback || hint}
            {guide && !correct && (
              <Action
                data-unpick
                onClick={() =>
                  reset(
                    path.slice(
                      0,
                      path.findIndex((id, i) => id !== goal[i])
                    )
                  )
                }
              >
                Keep the good stitches
              </Action>
            )}
            {guide && next >= 0 && <Pair row={game.directions[next]} help />}
          </div>
        )}
      </div>
    </>
  );
}
function valid(id, i) {
  const x = id % clothWidth;
  return [x > 0, id >= clothWidth, id < clothWidth * (clothHeight - 1), x < clothWidth - 1][i];
}
