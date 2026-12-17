import { useState } from 'react';
import { Nights, Timing, Soup, Signs } from './Mountain.jsx';
import { Sounds, Opposite } from './Sea.jsx';
import { TwoSides, Folds, Books } from './Palace.jsx';
import { Trace } from './Plank.jsx';
import { Weave } from './Loom.jsx';
import { Bearing, Dates, Rocks } from './Camp.jsx';
import { Thread } from './Thread.jsx';
import { Count, Calls } from './Mill.jsx';
import { Scales } from './Scales.jsx';
import { Action, Pair } from './Line.jsx';

export function roundCount(game) {
  return (
    game.puzzles?.length ??
    game.rounds?.length ??
    game.positions?.length ??
    (game.kind === 'tally' ? game.pieces.length : 1)
  );
}
function Options({ name, rows, chosen, pick, help, first }) {
  return (
    <div className="mr-row">
      {rows.map((row, i) => (
        <Action
          key={i}
          {...{ ['data-' + name]: i }}
          aria-pressed={chosen === i}
          first={first && i === 0}
          onClick={() => pick(i)}
        >
          <Pair row={row} help={help} />
        </Action>
      ))}
    </div>
  );
}
function Repair({ game, at, help, go, marks, put }) {
  const [cue, target, hint, witness] = game.puzzles[at];
  const [proof, pick] = useState(-1),
    [feedback, tell] = useState('');
  const word = game.options[marks];
  const draft = cue.map((text, i) => text.replace('…', word?.[i] ?? '___'));
  function check() {
    if (marks !== target) tell(hint);
    else if (game.proof && proof !== witness)
      tell('Keep this reading. Which detail tells you why it fits here?');
    else go();
  }
  return (
    <>
      <div className="mr-inset" aria-live="polite">
        <Pair row={draft} help={help} />
        <small>{game.status[marks]}</small>
      </div>
      <div className="mr-row">
        {game.switches.map((row, i) => (
          <Action
            key={i}
            first={!i}
            data-toggle={i}
            aria-pressed={!!(marks & (1 << i))}
            onClick={() => {
              put(marks ^ (1 << i));
              tell('');
            }}
          >
            {marks & (1 << i) ? 'Lift' : 'Add'}
            <Pair row={row} help={help} />
          </Action>
        ))}
      </div>
      {game.proof && (
        <>
          <strong>Which detail supports that reading?</strong>
          <Options
            name="proof"
            rows={game.proof}
            chosen={proof}
            pick={(i) => {
              pick(i);
              tell('');
            }}
            help={help}
          />
        </>
      )}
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
function Relay({ game, at, help, go }) {
  const [cue, h, r, wrongH, wrongR, ar, en] = game.rounds[at];
  const [hand, take] = useState(-1),
    [route, place] = useState(-1),
    [feedback, tell] = useState(''),
    [sent, deliver] = useState(false);
  function send() {
    if (hand !== h) tell(wrongH);
    else if (route !== r) tell(wrongR);
    else deliver(true);
  }
  if (sent)
    return (
      <>
        <div className="mr-inset" role="status">
          <Pair row={game.hands[h]} help={help} />
          <Pair row={game.routes[r]} help={help} />
          <Pair row={[ar, en]} help={help} />
        </div>
        <Action first primary autoFocus data-relay-next={0} onClick={go}>
          {at + 1 === game.rounds.length ? 'Back to the table' : 'Next turn'}
        </Action>
      </>
    );
  return (
    <>
      <div className="mr-inset">
        <Pair row={cue} help={help} />
      </div>
      <strong>{game.labels?.[0] ?? 'Choose one'}</strong>
      <Options
        first
        name="hand"
        rows={game.hands}
        chosen={hand}
        pick={(i) => {
          take(i);
          tell('');
        }}
        help={help}
      />
      <strong>{game.labels?.[1] ?? 'Pair it with one of these'}</strong>
      <Options
        name="route"
        rows={game.routes}
        chosen={route}
        pick={(i) => {
          place(i);
          tell('');
        }}
        help={help}
      />
      <Action data-send={0} primary disabled={hand < 0 || route < 0} onClick={send}>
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
function Tally({ game, at, help, go }) {
  const [cue, start, goal] = game.pieces[at];
  const [list, carry] = useState(start),
    [feedback, tell] = useState('');
  const sum = ([a, b]) => a + b;
  function adjust(i, n) {
    carry(list.map((v, j) => (i === j ? v + n : v)));
    tell('');
  }
  function check() {
    const miss = list.findIndex((v, i) => v !== goal[i]);
    if (miss < 0) go();
    else if (sum(list) === sum(goal))
      tell('The total fits. Move a mark from one column to the other.');
    else tell((list[miss] < goal[miss] ? 'Too few' : 'Too many') + ' · ' + game.heads[miss][1]);
  }
  return (
    <>
      <div className="mr-inset">
        <Pair row={cue} help={help} />
      </div>
      {list.map((n, i) => (
        <section className="mr-inset" key={i}>
          <div className="mr-row">
            <Pair row={game.heads[i]} help={help} />
            <strong aria-live="polite">{n}</strong>
            <span aria-hidden="true">{(i ? '○' : '┃').repeat(n)}</span>
          </div>
          <div className="mr-row">
            <Action first={!i} data-more={i} onClick={() => adjust(i, 1)} disabled={n >= 12}>
              + <Pair row={game.more[i]} help={help} />
            </Action>
            <Action data-less={i} onClick={() => adjust(i, -1)} disabled={!n}>
              − <Pair row={game.less[i]} help={help} />
            </Action>
          </div>
        </section>
      ))}
      <div className="mr-row" aria-live="polite">
        <Pair row={game.heads[2]} help={help} />
        <strong>{sum(list)}</strong>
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
export function Workshop(props) {
  const { game, at } = props;
  const Play = {
    repair: Repair,
    relay: Relay,
    tally: Tally,
    thread: Thread,
    scales: Scales,
    count: Count,
    calls: Calls,
    bearing: Bearing,
    dates: Dates,
    rocks: Rocks,
    loom: Weave,
    trace: Trace,
    twoSides: TwoSides,
    folds: Folds,
    books: Books,
    shore: Sounds,
    opposite: Opposite,
    shelter: Nights,
    timing: Timing,
    soup: Soup,
    signs: Signs,
  }[game.kind];
  return (
    <>
      <strong>
        Turn {at + 1} of {roundCount(game)}
      </strong>
      <Play {...props} />
    </>
  );
}
