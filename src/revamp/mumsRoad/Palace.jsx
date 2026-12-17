import { useState } from 'react';
import { Action, Pair } from './Line.jsx';
export function TwoSides({ game, at, help, go, marks, put }) {
  const [mum, seen, ...reply] = game.rounds[at];
  const [feedback, tell] = useState(''),
    [which, pick] = useState(-1);
  function send() {
    if (which < 0) return tell('Would you like to add, leave room or keep both?');
    put([...(marks || []), which]);
    go();
  }
  return (
    <div className="mr-route">
      <strong>Mum’s side</strong>
      <Pair row={mum} help={help} />
      <div className="mr-inset">
        <strong>What I saw</strong>
        <Pair row={seen} help={help} />
      </div>
      <div className="mr-row">
        {game.sides.map((row, i) => (
          <Action
            first={!i}
            key={i}
            data-side={i}
            aria-pressed={which === i}
            onClick={() => {
              pick(i);
              tell('');
            }}
          >
            <Pair row={row} help={help} />
          </Action>
        ))}
      </div>
      {which >= 0 && (
        <div className="mr-inset" aria-live="polite">
          <strong>Mum</strong>
          <Pair row={reply[which]} help={help} />
        </div>
      )}
      <Action primary data-send={0} onClick={send}>
        {game.challenge}
      </Action>
      {feedback && <div role="status">{feedback}</div>}
    </div>
  );
}
export function MyEnvelope({ game, marks, help }) {
  return (
    <div className="mr-route">
      <strong>On my side</strong>
      {marks.map((i, j) => (
        <div className="mr-inset" key={j}>
          {i === 2 && <Pair row={game.rounds[j][0]} help={help} />}
          {i !== 1 ? (
            <Pair row={game.rounds[j][1]} help={help} />
          ) : (
            <small>Room for another line</small>
          )}
        </div>
      ))}
    </div>
  );
}

function Sent({ reply, go, help }) {
  return (
    <div role="status" className="mr-inset">
      <Pair row={reply} help={help} />
      <Action primary first data-pass={0} autoFocus onClick={go}>
        Carry on
      </Action>
    </div>
  );
}
export function Folds({ game, at, go, help }) {
  const [cue, goal, hint, reply] = game.rounds[at];
  const [reading, point] = useState(-1),
    [said, show] = useState(false),
    [message, set] = useState('');
  if (said) return <Sent {...{ reply, go, help }} />;
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      <div className="mr-row">
        {game.sides.map((row, i) => (
          <Action
            first={!i}
            key={i}
            data-fold={i}
            aria-pressed={reading === i}
            onClick={() => {
              point(i);
              set('');
            }}
          >
            <Pair row={row} help={help} />
          </Action>
        ))}
      </div>
      <Action data-send={0} primary onClick={() => (reading === goal ? show(true) : set(hint))}>
        {game.challenge}
      </Action>
      {message && <div role="status">{message}</div>}
    </div>
  );
}
export function Books({ game, at, help, go }) {
  const [cue, loaf, count, reply] = game.rounds[at];
  const [left, setLeft] = useState(0),
    [right, setRight] = useState(0),
    [sent, show] = useState(false),
    [message, say] = useState('');
  const used = left + right + loaf * 2;
  function amount(side) {
    const n = side ? left : right,
      set = side ? setLeft : setRight;
    return (
      <div className="mr-inset" key={side}>
        <Pair row={game.scale[2 + side]} help={help} />
        <div className="mr-row">
          <Action
            first={!side}
            data-finger={side}
            disabled={n >= 6}
            onClick={() => {
              set(n + 1);
              say('');
            }}
          >
            Add
          </Action>
          <strong>{n}</strong>
          <Action
            data-narrow={side}
            disabled={!n}
            onClick={() => {
              set(n - 1);
              say('');
            }}
          >
            Take one off
          </Action>
        </div>
      </div>
    );
  }
  function check() {
    if (left !== right) say('The loaves are off centre. Leave an equal gap on each side.');
    else if (used < count) say('Your books are too close together. Widen both gaps.');
    else if (used > count) say('The books are too far apart. Move both closer.');
    else show(true);
  }
  if (sent) return <Sent {...{ reply, go, help }} />;
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      <div className="mr-inset" aria-live="polite">
        <strong>
          <Pair row={game.scale[0]} help={help} /> · {loaf}
        </strong>
        <span dir="ltr">
          {left} + {loaf} + {loaf} + {right} = {used}
        </span>
        <strong>
          <Pair row={game.scale[1]} help={help} /> · {count}
        </strong>
      </div>
      <div className="mr-row">
        {amount(1)}
        {amount(0)}
      </div>
      <Action primary data-send={0} onClick={check}>
        {game.challenge}
      </Action>
      {message && <div role="status">{message}</div>}
    </div>
  );
}
