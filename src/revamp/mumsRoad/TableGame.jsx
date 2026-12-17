import { useState, useRef, useLayoutEffect } from 'react';
import { Marks } from './Sea.jsx';
import { MyEnvelope } from './Palace.jsx';
import { TwoWords } from './Plank.jsx';
import { Studio } from './Loom.jsx';
import { roundCount, Workshop } from './Exercises.jsx';
import { Action, Pair, Arabic } from './Line.jsx';
import { games, checkLayout, listen } from './games.js';

function Arrange({ game, help, finish }) {
  const [choices, put] = useState(game.initial),
    [report, share] = useState(null);
  function move(i, k) {
    const values = choices.slice();
    values[i] = k;
    put(values);
    share(null);
  }
  function tryNow() {
    const rows = checkLayout(game, choices);
    if (rows.every((r) => r.ok)) finish();
    else share(rows);
  }
  return (
    <>
      {game.pieces.map(([item, ...locations], i) => (
        <section className="mr-inset" key={i}>
          <Pair row={item} help={help} />
          <div className="mr-row">
            {locations.map((option, k) => (
              <Action
                key={k}
                data-set-piece={i + '-' + k}
                first={!i && !k}
                aria-pressed={choices[i] === k}
                onClick={() => move(i, k)}
              >
                <Pair row={option} help={help} />
              </Action>
            ))}
          </div>
        </section>
      ))}
      <Action primary data-test-layout onClick={tryNow}>
        {game.challenge}
      </Action>
      {report && (
        <div role="status" className="mr-inset">
          {report.map((row, i) => (
            <span key={i}>
              {row.ok ? 'Ready' : 'Move'} · {row.feedback}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
function Echo({ game, help, at, go }) {
  const [row, put] = useState([]),
    [miss, mark] = useState(null),
    [covered, hide] = useState(false);
  const [cue, line] = game.rounds[at];
  const draft = row.map((i) => game.pieces[i][0]).join(' ');
  function change(next) {
    put(next);
    mark(null);
  }
  function test() {
    const err = listen(game, at, row);
    if (err === -1) go();
    else mark(err);
  }
  return (
    <>
      <strong>
        Turn {at + 1} of {game.rounds.length}
      </strong>
      <div className="mr-inset">
        <Pair row={cue} help={help} />
        {!covered && <Arabic text={line.map((i) => game.pieces[i][0]).join(' ')} />}
        <Action first onClick={() => hide(!covered)}>
          {covered ? 'Show the rhythm' : 'Hide the rhythm'}
        </Action>
      </div>
      <strong>
        My turn · {row.length} of {line.length}
      </strong>
      {draft && <Arabic instant text={draft} />}
      <div dir="rtl" className="mr-row">
        {game.pieces.map((p, i) => (
          <Action
            key={i}
            data-echo={i}
            onClick={() => change([...row, i])}
            disabled={row.length === line.length}
          >
            <Pair row={p} help={help} />
          </Action>
        ))}
      </div>
      {miss !== null && (
        <div className="mr-inset" role="status">
          Try part {miss + 1} again. <Pair row={game.pieces[line[miss]]} help={help} />
          <Action onClick={() => change(row.slice(0, miss))}>Keep the start</Action>
        </div>
      )}
      <div className="mr-row">
        <Action primary data-echo-test onClick={test} disabled={row.length !== line.length}>
          Give my turn
        </Action>
        <Action disabled={!row.length} onClick={() => change(row.slice(0, -1))}>
          Take one back
        </Action>
      </div>
    </>
  );
}
export function TableGame({ story, help, explain, home, Form, draw }) {
  const game = games[story.id];
  const [at, set] = useState(0);
  const section = useRef(null);
  useLayoutEffect(() => {
    const el = section.current;
    const first = el.querySelector('[data-nav-first],button:enabled');
    first?.focus({ preventScroll: true });
    el.querySelector('strong')?.scrollIntoView?.({ block: 'nearest' });
  }, [at]);
  const go = () => set(at + 1);
  const [marks, put] = useState(game.initial);
  const done = at === roundCount(game);
  return (
    <section className="mr-stack" ref={section}>
      <strong>{game.title}</strong>
      {done ? (
        <div className="mr-inset">
          <Pair row={game.ending} help={help} />
          {game.kind === 'shore' && <Marks {...{ game, help }} />}
          {game.kind === 'twoSides' && <MyEnvelope {...{ game, marks, help }} />}
          {game.kind === 'trace' && <TwoWords {...{ game, help }} />}
          {game.kind === 'loom' && <Studio {...{ game, help }} />}
          {game.draw && (
            <Action first primary onClick={draw}>
              Draw my mark
            </Action>
          )}
          {game.kind === 'letter' && <Pair row={story.board.at(-1).slice(2)} help={help} />}
          <Action
            data-replay
            first={!game.draw && !['loom', 'shore'].includes(game.kind)}
            onClick={() => {
              put(game.initial);
              set(0);
            }}
          >
            Play again
          </Action>
        </div>
      ) : (
        <>
          <p>{game.intro}</p>
          {[
            'repair',
            'relay',
            'tally',
            'thread',
            'scales',
            'count',
            'calls',
            'bearing',
            'dates',
            'rocks',
            'loom',
            'trace',
            'twoSides',
            'folds',
            'books',
            'shore',
            'opposite',
            'shelter',
            'timing',
            'soup',
            'signs',
          ].includes(game.kind) ? (
            <Workshop key={at} {...{ game, help, go, at, marks, put }} />
          ) : game.kind === 'arrange' ? (
            <Arrange game={game} help={help} finish={go} />
          ) : game.kind === 'echo' ? (
            <Echo key={at} {...{ help, game, at, go }} />
          ) : (
            <>
              <strong>{game.positions[at]}</strong>
              <Form key={at} option={story.board[at].slice(2)} choose={go} cancel={home} line />
              {story.board.slice(0, at).map((r, i) => (
                <div className="mr-inset" key={i}>
                  <strong>{game.positions[i]}</strong>
                  <Pair row={r.slice(2)} help={help} />
                </div>
              ))}
            </>
          )}
        </>
      )}
      <div className="mr-row">
        <Action aria-pressed={help} onClick={() => explain(!help)}>
          {help ? 'Fold meaning' : 'Show meaning'}
        </Action>
        <Action onClick={home}>Back to Mum</Action>
      </div>
    </section>
  );
}
