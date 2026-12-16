import { useState, useEffect, useRef } from 'react';
import { stationFor, replayKnobs, nextKnobs, hearthLimit, turnKnob } from './hearth.js';
import { drawStove } from './hearthArt.js';

export function HearthGame({ recipe, finish, cancel, allowed, charge, best }) {
  const canvas = useRef(null);
  const [moves, store] = useState([]);
  const [help, show] = useState(false);
  const station = stationFor(recipe);
  const state = replayKnobs(station, moves);
  const target = station.steps[state.stage];
  const route = help ? nextKnobs(station, state) : null;
  const maxed = moves.length === hearthLimit;
  useEffect(
    () =>
      drawStove(canvas.current.getContext('2d'), recipe, replayKnobs(stationFor(recipe), moves)),
    [recipe, moves]
  );
  const change = (move) => {
    if (!maxed) store([...moves, move]);
  };
  return (
    <>
      <div>
        <small>
          {station.title} · {moves.length} moves{best ? ' · Best ' + best : ''}
        </small>
        <h3>{recipe.name}</h3>
      </div>
      <canvas
        className="hs-meal hs-stove"
        width={128}
        height={86}
        aria-hidden="true"
        ref={canvas}
      />
      <div className="hs-row hs-sides">
        <strong>
          {station.dial} · {state.dial}
        </strong>
        <strong>
          {station.signal} · {state.vessel}
        </strong>
        <span>Steps {state.stage} / 3</span>
      </div>
      {target ? (
        <>
          <div role="status">
            <strong>
              {target.label} · Aim for {target.mark}
            </strong>
            <p>
              {station.signal} follows {station.dial.toLowerCase()} one mark per move.{' '}
              {target.mark % 2 === 0
                ? 'Land both on ' + target.mark + '.'
                : 'Land the square on ' +
                  target.mark +
                  ' with the dial at ' +
                  (target.mark - 1) +
                  ' or ' +
                  (target.mark + 1) +
                  '.'}
            </p>
          </div>
          <div className="hs-stove-controls">
            {station.verbs.map((label, i) => {
              const next = turnKnob(station, state, i - 1);
              const same =
                next.dial === state.dial &&
                next.vessel === state.vessel &&
                next.stage === state.stage;
              return (
                <button
                  key={label}
                  className={route?.[0] === i - 1 ? 'hs-primary' : ''}
                  disabled={same || maxed || (i !== 1 && state.dial === next.dial)}
                  onClick={() => change(i - 1)}
                >
                  {label}
                  <small>{i === 0 ? '−2' : i === 1 ? 'Stay' : '+2'}</small>
                </button>
              );
            })}
          </div>
          {maxed ? (
            <p>That’s 40 moves. Start again with the same ingredients.</p>
          ) : help ? (
            <p>
              Try {station.verbs[route[0] + 1]}. {route.length}{' '}
              {route.length === 1 ? 'move' : 'moves'} to finish.
            </p>
          ) : null}
        </>
      ) : (
        <>
          <p role="status">
            {best && moves.length < best ? 'New best. ' : ''}Ready. Keep the scraps for compost.
          </p>
          <button
            className="hs-primary"
            disabled={!allowed}
            onClick={() => finish({ meal: recipe.name, moves })}
          >
            Finish dish{charge ? ' · ' + charge + ' coins' : ''}
          </button>
        </>
      )}
      <div className="hs-row">
        {!!target && (
          <button aria-pressed={help} onClick={() => show(!help)}>
            {help ? 'Hide hint' : 'Show hint'}
          </button>
        )}
        <button disabled={!moves.length} onClick={() => store(moves.slice(0, -1))}>
          Undo move
        </button>
        <button disabled={!moves.length} onClick={() => store([])}>
          Restart
        </button>
        <button onClick={cancel}>Back to recipe</button>
      </div>
    </>
  );
}
