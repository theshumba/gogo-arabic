import { useLayoutEffect, useState, useRef } from 'react';
import { Action, Pair } from './Line.jsx';
import { shore, nearShore } from './shore.js';
function Water({ hour, tide, selected, choose, game, marks = false }) {
  const view = useRef(null);
  useLayoutEffect(() => {
    const g = view.current.getContext?.('2d');
    if (g) shore(g, { hour, tide, selected });
  }, [hour, tide, selected]);
  function tap(e) {
    if (e.button !== 0) return;
    const b = view.current.getBoundingClientRect();
    const i = nearShore(
      (320 * (e.clientX - b.left)) / b.width,
      (224 * (e.clientY - b.top)) / b.height,
      marks
    );
    if (i >= 0) choose(i);
  }
  return (
    <canvas
      ref={view}
      className="mr-mill"
      data-beam="off"
      data-hear={selected}
      width="320"
      height="224"
      role="img"
      aria-label={
        'The coast at ' +
        ['midday', 'sunset', 'night'][hour] +
        (selected < 0 ? '' : '. ' + (marks ? game.marks[selected - 6] : game.places[selected])[1])
      }
      onPointerUp={tap}
    />
  );
}

export function Sounds({ game, at, help, go }) {
  const [cue, target, hint] = game.rounds[at];
  const [selected, pick] = useState(-1),
    [feedback, tell] = useState('');
  function choose(i) {
    pick(i);
    tell('');
  }
  function check() {
    if (selected !== target) tell(hint);
    else go();
  }
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      <Water hour={Math.floor(at / 2)} tide={Math.floor(at / 2)} {...{ game, selected, choose }} />
      {selected >= 0 && (
        <div className="mr-inset" aria-live="polite">
          <Pair row={game.listen[selected]} help={help} />
        </div>
      )}
      <div className="mr-row">
        {game.places.map((pair, i) => (
          <Action
            first={!i}
            data-listen={i}
            aria-pressed={selected === i}
            key={i}
            onClick={() => choose(i)}
          >
            <Pair row={pair} help={help} />
          </Action>
        ))}
      </div>
      <Action primary data-send={0} onClick={check}>
        {game.challenge}
      </Action>
      {feedback && <div role="status">{feedback}</div>}
    </div>
  );
}

export function Marks({ game, help }) {
  const [selected, pick] = useState(-1),
    [seen, set] = useState(0);
  function choose(i) {
    pick(i);
    set(seen | (1 << (i - 6)));
  }
  return (
    <div className="mr-route">
      <strong>When the tide goes out · {seen === 3 ? 2 : seen ? 1 : 0} of 2</strong>
      <Water hour={1} tide={0} marks {...{ game, selected, choose }} />
      <small>
        Look for a pale stalk halfway up the left foot of the arch. Tap anywhere near it for the
        wheat. The moon is on the other side.
      </small>
      <div className="mr-row">
        {game.marks.map((pair, i) => (
          <Action
            key={i}
            first={!i}
            data-shore-mark={i}
            aria-pressed={selected === i + 6}
            onClick={() => choose(i + 6)}
          >
            {seen & (1 << i) ? 'Found' : i === 0 ? 'Left' : 'Right'}
            <Pair row={pair} help={help} />
          </Action>
        ))}
      </div>
      <div aria-live="polite">
        {selected >= 6 && <Pair row={game.voices[selected - 6]} help={help} />}
        {seen === 3 && (
          <div className="mr-inset">
            <Pair row={game.voices[2]} help={help} />
          </div>
        )}
      </div>
    </div>
  );
}

export function Opposite({ game, at, go, help }) {
  const [cue, words, wordIndex, reasons, why, hint, reply] = game.rounds[at];
  const [word, pick] = useState(0),
    [reason, set] = useState(-1),
    [feedback, tell] = useState(''),
    [given, answer] = useState(false);
  function line(i) {
    return cue.map((s, k) => s.replace('…', words[i][k]));
  }
  function check() {
    if (word === 0) tell('That’s what Mum said. Change the word you picked.');
    else if (word !== wordIndex) tell(hint);
    else if (reason < 0) tell('And how will you make your case?');
    else if (reason !== why) tell('That goes better with Mum’s side. ' + hint);
    else answer(true);
  }
  if (given)
    return (
      <div className="mr-inset">
        <Pair row={line(word)} help={help} />
        <Pair row={reasons[reason]} help={help} />
        <div className="mr-inset" role="status">
          <strong>Mum</strong>
          <Pair row={reply} help={help} />
        </div>
        <Action primary first data-pass={0} autoFocus onClick={go}>
          Carry on
        </Action>
      </div>
    );
  return (
    <div className="mr-route">
      <strong>Mum</strong>
      <Pair row={line(0)} help={help} />
      <strong>My turn</strong>
      <div className="mr-inset" aria-live="polite">
        <Pair row={line(word)} help={help} />
      </div>
      <div className="mr-row">
        {words.map((pair, i) => (
          <Action
            key={i}
            first={!i}
            data-contrary={i}
            aria-pressed={word === i}
            onClick={() => {
              pick(i);
              tell('');
            }}
          >
            <Pair row={pair} help={help} />
          </Action>
        ))}
      </div>
      <strong>Because…</strong>
      <div className="mr-row">
        {reasons.map((pair, i) => (
          <Action
            key={i}
            data-because={i}
            aria-pressed={reason === i}
            onClick={() => {
              set(i);
              tell('');
            }}
          >
            <Pair row={pair} help={help} />
          </Action>
        ))}
      </div>
      <Action primary data-send={0} onClick={check}>
        {game.challenge}
      </Action>
      {feedback && <div role="status">{feedback}</div>}
    </div>
  );
}
