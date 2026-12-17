import { useState } from 'react';
import { Action, Pair } from './Line.jsx';

export function Scales({ game, help, at, go }) {
  const [cue, left, right, count, hint] = game.rounds[at];
  const last = game.rounds[at - 1];
  const [pans, put] = useState(last ? [last[1], last[2]] : [null, null]);
  const [dates, add] = useState(0),
    [side, select] = useState(0),
    [note, tell] = useState('');
  const measure = (i) => (game.measures[pans[i]] || 0) + (i === 0 ? dates * 2 : 0);
  const low = Math.sign(measure(1) - measure(0)) + 1;
  const ready = !pans.includes(null);
  function load(i) {
    if (pans[1 - side] === i) {
      tell('That piece is already in the other pan. Swap the pans to move it.');
      return;
    }
    put(pans.map((p, n) => (side === n ? i : p)));
    select(1 - side);
    tell('');
  }
  function check() {
    if (pans[0] !== left || pans[1] !== right || dates !== count) tell(hint);
    else go();
  }
  return (
    <>
      <Pair row={cue} help={help} />
      <div className="mr-pans">
        {pans.map((id, i) => (
          <Action
            key={i}
            disabled={at === 4}
            first={at !== 4 && !i}
            data-pan={i}
            aria-pressed={side === i}
            onClick={() => {
              select(i);
              tell('');
            }}
          >
            <Pair row={game.sides[i]} help={help} />
            {id === null ? <span>Empty</span> : <Pair row={game.loads[id]} help={help} />}
            {!i && dates > 0 && (
              <span>
                + {dates} {dates === 1 ? 'date' : 'dates'}
              </span>
            )}
          </Action>
        ))}
      </div>
      <div aria-live="polite" className="mr-inset">
        {ready ? (
          <Pair key={low} row={game.response[low]} help={help} />
        ) : (
          <span>Choose a load for each pan.</span>
        )}
      </div>
      {at < 4 ? (
        <>
          <strong>Put on the {side === 0 ? 'left' : 'right'}</strong>
          <div className="mr-row">
            {game.loads
              .slice(
                ...[
                  [0, 2],
                  [2, 4],
                  [2, 4],
                  [4, 6],
                ][at]
              )
              .map((pair) => {
                const id = game.loads.indexOf(pair);
                return (
                  <Action key={id} data-load={id} onClick={() => load(id)}>
                    <Pair row={pair} help={help} />
                  </Action>
                );
              })}
            <Action
              disabled={!ready}
              data-swap={0}
              onClick={() => {
                put([pans[1], pans[0]]);
                tell('');
              }}
            >
              Swap pans
            </Action>
          </div>
        </>
      ) : (
        <div className="mr-row">
          <Action
            first
            data-date={0}
            disabled={dates >= 4}
            onClick={() => {
              add(dates + 1);
              tell('');
            }}
          >
            Add a date on the left
          </Action>
          <Action
            disabled={!dates}
            onClick={() => {
              add(dates - 1);
              tell('');
            }}
          >
            Take one back
          </Action>
        </div>
      )}
      <Action primary data-send={0} onClick={check}>
        {game.challenge}
      </Action>
      {note && (
        <div role="status" className="mr-inset">
          {note}
        </div>
      )}
      {at > 0 && <small>In Sakina’s record · {game.evidence[at - 1]}</small>}
    </>
  );
}
