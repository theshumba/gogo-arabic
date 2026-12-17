import { useState } from 'react';
import { Action, Pair } from './Line.jsx';

// The two girls face one another. The left of the road is fixed in
// the world. What is at a person's left shoulder changes with a turn.
export function Bearing({ game, at, help, go }) {
  const [cue, start, aim, goal, face, hand] = game.rounds[at];
  const [heading, set] = useState(start),
    [arm, carry] = useState(-1),
    [feedback, tell] = useState('');
  function turn(i) {
    set((heading + (i ? 1 : 3)) % 4);
    tell('');
  }
  function check() {
    if (heading !== aim) tell(face);
    else if (arm !== goal) tell(hand);
    else go();
  }
  const sides = [(heading + 3) % 4, (heading + 1) % 4];
  return (
    <>
      <div className="mr-inset">
        <Pair row={cue} help={help} />
      </div>
      <div className="mr-route">
        <div className="mr-inset" aria-live="polite">
          <strong>Facing · {['↑', '→', '↓', '←'][heading]}</strong>
          <Pair row={game.sides[heading]} help={help} />
        </div>
        <div className="mr-pans">
          {game.turns.map((row, i) => (
            <Action key={i} first={!i} data-bear={i} onClick={() => turn(i)}>
              <Pair row={row} help={help} />
            </Action>
          ))}
        </div>
      </div>
      <strong>Tuck the loaf under one arm</strong>
      <div className="mr-pans" dir="ltr">
        {sides.map((k, i) => (
          <Action
            key={i}
            data-loaf={i}
            aria-pressed={arm === i}
            onClick={() => {
              carry(i);
              tell('');
            }}
          >
            <Pair row={game.choices[i]} help={help} />
            <Pair row={game.sides[k]} help={help} />
            {arm === i && <strong>Loaf</strong>}
          </Action>
        ))}
      </div>
      <Action data-send={0} primary onClick={check}>
        {game.challenge}
      </Action>
      {feedback && (
        <div role="status" className="mr-inset">
          {feedback}
        </div>
      )}
    </>
  );
}
export function Dates({ game, at, help, go }) {
  const [cue, target, hint, why] = game.rounds[at];
  const [choice, take] = useState(-1),
    [feedback, tell] = useState(''),
    [done, finish] = useState(false);
  const won = game.rounds.slice(0, at).filter(([, answer]) => answer === 0).length;
  const onPlate = won + (choice === 0 ? 1 : 0);
  function check() {
    if (choice < 0) tell('Whose question is this? Take one date or leave the plate alone.');
    else if (choice !== target) tell(hint);
    else {
      tell('');
      finish(true);
    }
  }
  return (
    <>
      <div className="mr-inset">
        <Pair row={cue} help={help} />
      </div>
      <div className="mr-pans" aria-live="polite">
        <div className="mr-inset">
          <strong>Mum · {3 - onPlate}</strong>
          <span aria-hidden="true">{'● '.repeat(3 - onPlate)}</span>
        </div>
        <div className="mr-inset">
          <strong>Me · {onPlate}</strong>
          <span aria-hidden="true">{'● '.repeat(onPlate)}</span>
        </div>
      </div>
      {done ? (
        <>
          <div role="status" className="mr-inset">
            <Pair row={why} help={help} />
          </div>
          <Action data-pass={0} primary first autoFocus onClick={go}>
            {at === game.rounds.length - 1 ? 'Share the last date' : 'Listen to Mum'}
          </Action>
        </>
      ) : (
        <>
          <div className="mr-row">
            {game.choices.map((row, i) => (
              <Action
                key={i}
                data-take={i}
                first={!i}
                aria-pressed={choice === i}
                onClick={() => {
                  take(i);
                  tell('');
                }}
              >
                <Pair row={row} help={help} />
              </Action>
            ))}
          </div>
          <Action data-send={0} primary onClick={check}>
            {game.challenge}
          </Action>
          {feedback && (
            <div className="mr-inset" role="status">
              {feedback}
            </div>
          )}
        </>
      )}
    </>
  );
}
export function Rocks({ game, at, help, go }) {
  const [cue, phrases, echoes, wanted, hint] = game.rounds[at];
  const [voice, choose] = useState(-1),
    [word, reorder] = useState(0),
    [echo, call] = useState(null);
  const heard = echo !== null && echo === wanted;
  function send() {
    if (voice < 0) call(-2);
    else call(voice === 0 ? -1 : word);
  }
  function turn() {
    reorder(1 - word);
    call(null);
  }
  return (
    <>
      <div className="mr-inset">
        <Pair row={cue} help={help} />
      </div>
      <div className="mr-row">
        {game.voices.map((p, i) => (
          <Action
            data-voice={i}
            first={!i}
            key={i}
            aria-pressed={voice === i}
            onClick={() => {
              choose(i);
              call(null);
            }}
          >
            <Pair row={p} help={help} />
          </Action>
        ))}
      </div>
      <div className="mr-inset" aria-live="polite">
        <strong>Order {word + 1} of 2</strong>
        <Pair row={phrases[word]} help={help} />
        <Action data-order={0} onClick={turn}>
          {word ? 'Restore the first words' : 'Try another order'}
        </Action>
      </div>
      <Action data-send={0} primary onClick={send}>
        {game.challenge}
      </Action>
      {echo !== null && (
        <div role="status" className="mr-inset">
          {echo === -2 ? (
            'Choose a voice first.'
          ) : (
            <>
              <strong>What came back</strong>
              <Pair row={echo === -1 ? game.silence : echoes[echo]} help={help} />
              {heard ? (
                <Action data-pass={0} primary autoFocus onClick={go}>
                  {at === game.rounds.length - 1 ? 'Go back with Sakina' : 'Next call'}
                </Action>
              ) : (
                <small>{voice === 0 ? 'The hush of the Library doesn’t carry.' : hint}</small>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}
