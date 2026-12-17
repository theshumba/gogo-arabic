import { useLayoutEffect, useRef, useState } from 'react';
import { Action, Pair } from './Line.jsx';
import { plank, traceMarks, words, touchPlank, markPart } from './plank.js';

const activeRow = (marks) => marks.findIndex((line) => line.some((p) => !p));
const underStick = (word, at, done = false) =>
  traceMarks(word).map((line, i) =>
    line.map(() => done || (at > 0 && ['m', 'l'].includes(words[word][i].letter)))
  );
function Board({ word, marks, trace }) {
  const view = useRef(null),
    pen = useRef(null);
  const row = activeRow(marks);
  useLayoutEffect(() => {
    const g = view.current.getContext?.('2d');
    if (g) plank(g, { word, marks });
  }, [marks, word]);
  function move(e) {
    const last = pen.current;
    if (!trace || !last || last.id !== e.pointerId || row < 0 || row !== last.row) return;
    const b = view.current.getBoundingClientRect();
    const x = (320 * (e.clientX - b.left)) / b.width,
      y = (224 * (e.clientY - b.top)) / b.height;
    if (x < 0 || y < 0 || x > 320 || y > 224) {
      pen.current = null;
      return;
    }
    // Fill gaps made by coalesced events, but stop before the next stroke.
    const u = last.x ?? x,
      v = last.y ?? y;
    const steps = Math.ceil(Math.hypot(x - u, y - v) / 6) || 1;
    trace((current) => {
      let value = current;
      for (let i = 1; i <= steps && activeRow(value) === last.row; i++) {
        value = touchPlank(word, value, u + ((x - u) * i) / steps, v + ((y - v) * i) / steps);
      }
      return value;
    });
    pen.current = { ...last, x, y };
  }
  function begin(e) {
    if (!trace || row < 0 || e.button !== 0 || !e.isPrimary) return;
    pen.current = { id: e.pointerId, row };
    view.current.setPointerCapture?.(e.pointerId);
    move(e);
  }
  function finish(e) {
    if (pen.current?.id === e.pointerId) pen.current = null;
  }
  return (
    <canvas
      ref={view}
      className="mr-mill"
      data-beam={row < 0 ? 'off' : 'on'}
      data-plank={word}
      data-row={row}
      width="320"
      height="224"
      role="img"
      aria-label={
        (row < 0
          ? word
            ? 'Joined ʿayn'
            : 'Alif standing alone'
          : 'Follow ' + words[word][row].name) + ' on the plank above the nine marks.'
      }
      onPointerDown={begin}
      onPointerMove={move}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={finish}
    />
  );
}

export function Trace({ game, help, at, go }) {
  const [cue, word, choices, target, hint] = game.rounds[at];
  const [marks, put] = useState(() => underStick(word, at));
  const [answer, choose] = useState(-1),
    [feedback, tell] = useState('');
  const row = activeRow(marks);
  const part = row < 0 ? null : words[word][row];
  const progress = part ? marks[row].filter(Boolean).length : 0;
  function trace(update) {
    put(update);
    tell('');
    choose(-1);
  }
  function check() {
    if (part) tell('Follow the pale line, or use the button to add it.');
    else if (answer < 0) tell('Choose a line for the word first.');
    else if (answer !== target) tell(hint);
    else go();
  }
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      <Board word={word} marks={marks} trace={trace} />
      <div aria-live="polite">
        {part ? (
          <small>
            {part.name} · {Math.round((100 * progress) / marks[row].length)}%
          </small>
        ) : (
          <Pair row={game.models[word]} help={help} />
        )}
      </div>
      <div className="mr-row">
        {part && (
          <Action first primary data-trace={0} onClick={() => trace(markPart(marks, row))}>
            Follow · {part.name}
          </Action>
        )}
        <Action data-wipe={0} onClick={() => trace(underStick(word, at))}>
          {at ? 'Wipe the first letter' : 'Wipe this plank'}
        </Action>
      </div>
      {!part && (
        <div className="mr-row">
          {choices.map((pair, i) => (
            <Action
              key={i}
              data-reading={i}
              aria-pressed={answer === i}
              onClick={() => {
                choose(i);
                tell('');
              }}
            >
              <Pair row={pair} help={help} />
            </Action>
          ))}
        </div>
      )}
      <Action data-send={0} primary={!part} onClick={check}>
        {game.challenge}
      </Action>
      {feedback && (
        <div role="status" className="mr-inset">
          {feedback}
        </div>
      )}
    </div>
  );
}

export function TwoWords({ game, help }) {
  const [word, pick] = useState(0);
  return (
    <div className="mr-route">
      <Board word={word} marks={underStick(word, 0, true)} />
      <div className="mr-row">
        {game.models.map((pair, i) => (
          <Action key={i} data-plank-word={i} aria-pressed={word === i} onClick={() => pick(i)}>
            <Pair row={pair} help={help} />
          </Action>
        ))}
      </div>
      <small aria-live="polite">
        {word ? 'Follow the curve into the next letter.' : 'Look for a gap after the first letter.'}
      </small>
    </div>
  );
}
