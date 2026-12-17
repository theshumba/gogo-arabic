import { useState } from 'react';
import { Action, Pair, Arabic } from './Line.jsx';

function Message({ feedback }) {
  return feedback ? (
    <div role="status" className="mr-inset">
      {feedback}
    </div>
  ) : null;
}

function Pass({ row, go, help }) {
  return (
    <div className="mr-inset">
      <div role="status">
        <Pair row={row} help={help} />
      </div>
      <Action primary first autoFocus data-pass={0} onClick={go}>
        Carry on
      </Action>
    </div>
  );
}

export function Nights({ game, go, help, at }) {
  const [cue, start, target, hint, reply, where] = game.rounds[at];
  const [counts, set] = useState(start),
    [found, find] = useState(false),
    [feedback, tell] = useState(''),
    [sent, send] = useState(false);
  if (sent) return <Pass row={reply} {...{ go, help }} />;
  function shift(index, by) {
    set(counts.map((n, i) => (i === index ? n + by : n)));
    tell('');
  }
  function search(k) {
    if (k === where) {
      find(true);
      shift(0, 1);
    } else
      tell(
        k === 0
          ? 'No stones in the bedding. What has Mum been holding?'
          : 'The sill is empty until morning.'
      );
  }
  function check() {
    if (where != null && !found) tell('Find the missing stone before you finish the count.');
    else if (counts.some((n, i) => n !== target[i])) tell(hint);
    else send(true);
  }
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      {where != null && !found && (
        <div className="mr-row">
          {game.search.map((row, i) => (
            <Action key={i} data-search-place={i} first={i === 0} onClick={() => search(i)}>
              <Pair row={row} help={help} />
            </Action>
          ))}
        </div>
      )}
      {game.marks.map((row, i) => {
        const n = counts[i];
        return (
          <div key={i} className="mr-row">
            <Pair row={row} help={help} />
            <div className="mr-row">
              <Action
                data-adjust={i + '-down'}
                aria-label={'Remove · ' + row[1]}
                onClick={() => shift(i, -1)}
                disabled={!n}
              >
                −
              </Action>
              <strong aria-live="polite">{n}</strong>
              <Action
                data-adjust={i + '-up'}
                first={i === 0 && where == null}
                aria-label={'Add · ' + row[1]}
                onClick={() => shift(i, 1)}
                disabled={n === 11}
              >
                +
              </Action>
              <span aria-hidden="true">{['○', '┃', '◇'][i].repeat(n)}</span>
            </div>
          </div>
        );
      })}
      <Action data-send={0} primary onClick={check}>
        {game.challenge}
      </Action>
      <Message feedback={feedback} />
    </div>
  );
}

export function Timing({ game, at, help, go }) {
  const [cue, lines, target, hints, reply] = game.rounds[at];
  const [choice, pick] = useState(null),
    [feedback, tell] = useState(''),
    [sent, send] = useState(false);
  if (sent)
    return (
      <>
        <div className="mr-route">
          <Pair row={lines[choice]} help={help} />
        </div>
        <Pass row={reply} {...{ go, help }} />
      </>
    );
  function check() {
    if (choice === null) tell('Try the words, a movement or a little silence.');
    else if (choice !== target) tell(hints[choice]);
    else send(true);
  }
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      <div className="mr-row">
        {game.moves.map((row, i) => (
          <Action
            first={!i}
            data-act={i}
            aria-pressed={i === choice}
            key={i}
            onClick={() => {
              pick(i);
              tell('');
            }}
          >
            <Pair row={row} help={help} />
          </Action>
        ))}
      </div>
      {choice != null && (
        <div className="mr-inset" aria-live="polite">
          <Pair row={lines[choice]} help={help} />
        </div>
      )}
      <Action data-send={0} primary onClick={check}>
        {game.challenge}
      </Action>
      <Message feedback={feedback} />
    </div>
  );
}

export function Soup({ game, at, help, go }) {
  const [cue, target, amount, wrong, how, reply] = game.rounds[at];
  const [choice, pick] = useState(null),
    [n, count] = useState(0),
    [feedback, tell] = useState(''),
    [sent, send] = useState(false);
  if (sent)
    return (
      <>
        <div className="mr-inset">
          <strong>Described so far</strong>
          <Arabic
            text={game.rounds
              .slice(0, at + 1)
              .map(([, i]) => game.ingredients[i][0])
              .join('، ')}
          />
        </div>
        <Pass row={reply} {...{ go, help }} />
      </>
    );
  function check() {
    if (choice == null) tell('What does the sound or movement stand for?');
    else if (choice !== target) tell(wrong);
    else if (n !== amount) tell(how);
    else send(true);
  }
  function measure(size) {
    count(size);
    tell('');
  }
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      <div className="mr-row">
        {game.ingredients.map((row, i) => (
          <Action
            key={i}
            data-sense={i}
            aria-pressed={choice === i}
            first={i === 0}
            onClick={() => {
              pick(i);
              measure(0);
            }}
          >
            <Pair row={row} help={help} />
          </Action>
        ))}
      </div>
      {choice != null && (
        <div>
          <Pair row={game.sizes[target]} help={help} />
          <div className="mr-row">
            <Action data-take-away={0} onClick={() => measure(n - 1)} disabled={!n}>
              Take back
            </Action>
            <strong aria-live="polite">{n}</strong>
            <Action data-measure={0} onClick={() => measure(n + 1)} disabled={n >= 6}>
              {['Tip', 'Fold', 'Scoop', 'Pour', 'Squeeze'][target]}
            </Action>
            <span aria-hidden="true">{'○'.repeat(n)}</span>
          </div>
        </div>
      )}
      <Action data-send={0} primary onClick={check}>
        {game.challenge}
      </Action>
      <Message feedback={feedback} />
    </div>
  );
}

export function Signs({ game, at, help, go }) {
  const [cue, target, clue, aim, reply] = game.rounds[at];
  const [label, spin] = useState(at % 2 ? 2 : 1),
    [arrow, point] = useState(-1),
    [nails, fixNail] = useState(-1),
    [feedback, tell] = useState(''),
    [sent, send] = useState(false);
  if (sent)
    return (
      <>
        <Pair row={game.options[target][0]} help={help} />
        <Pair row={game.arrows[target]} help={help} />
        <Pass row={reply} {...{ go, help }} />
      </>
    );
  function check() {
    if (label !== 0) tell(clue);
    else if (arrow !== target) tell(aim);
    else if (at === 3 && nails !== 1) tell('This board is thicker than the others.');
    else send(true);
  }
  function rotate(dir) {
    spin((label + dir + 3) % 3);
    tell('');
  }
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      <div className="mr-inset">
        <div className="mr-row">
          <Action data-spin={0} aria-label="Previous name" first onClick={() => rotate(-1)}>
            ←
          </Action>
          <div aria-live="polite">
            <Pair row={game.options[target][label]} help={help} />
          </div>
          <Action data-spin={1} aria-label="Next name" onClick={() => rotate(1)}>
            →
          </Action>
        </div>
      </div>
      <strong>Point the board</strong>
      <div className="mr-row">
        {game.arrows.map((row, i) => (
          <Action
            key={i}
            data-point={i}
            aria-pressed={i === arrow}
            onClick={() => {
              point(i);
              tell('');
            }}
          >
            <Pair row={row} help={help} />
          </Action>
        ))}
      </div>
      {at === 3 && (
        <div className="mr-row">
          {game.nails.map((row, i) => (
            <Action
              key={i}
              data-nail={i}
              aria-pressed={i === nails}
              onClick={() => {
                fixNail(i);
                tell('');
              }}
            >
              <Pair row={row} help={help} />
            </Action>
          ))}
        </div>
      )}
      <Action data-send={0} primary onClick={check}>
        {game.challenge}
      </Action>
      <Message feedback={feedback} />
    </div>
  );
}
