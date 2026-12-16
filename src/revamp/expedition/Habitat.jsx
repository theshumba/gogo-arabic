import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { seasons } from './routes.js';
import { job, flow, solved, suggest } from './habitats.js';
import { Clue, Token } from './FieldWords.jsx';

const directions = ['north', 'east', 'south', 'west'];
const pipe = ['M12 12V0', 'M12 12H24', 'M12 12V24', 'M12 12H0'];
function Water({ task, press, hint }) {
  const { wet } = flow(task, task.tiles);
  return (
    <>
      <p>Turn the pieces to carry water from the arrow on the left to the outlet on the right.</p>
      <div className="ef-puzzle">
        {task.tiles.map((edges, i) => {
          const name = directions.filter((_, n) => edges & (1 << n)).join(' and ');
          const start = i === task.inlet * 3,
            finish = i === task.outlet * 3 + 2;
          return (
            <button
              key={i}
              className={(wet.has(i) ? 'ef-wet ' : '') + (hint === i ? 'ef-suggest' : '')}
              aria-label={
                'Turn channel ' +
                (i + 1) +
                ', ' +
                name +
                (start ? ', inlet' : finish ? ', outlet' : '')
              }
              onClick={() => press(i)}
            >
              {start && <span className="ef-in">→</span>}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d={pipe.filter((_, d) => edges & (1 << d)).join('')}
                  stroke="currentColor"
                  strokeWidth="7"
                  fill="none"
                />
                <rect x="8.5" y="8.5" width="7" height="7" fill="currentColor" />
              </svg>
              {finish && <span className="ef-out">→</span>}
            </button>
          );
        })}
      </div>
    </>
  );
}
function Shelter({ task, press, hint }) {
  return (
    <>
      <p>
        Close all nine panels. A tap flips one panel and its neighbours above, below and on either
        side.
      </p>
      <div className="ef-puzzle">
        {Array.from({ length: 9 }, (_, i) => {
          const on = Boolean(task.tiles & (1 << i));
          return (
            <button
              key={i}
              aria-label={'Panel ' + (i + 1) + (on ? ' closed' : ' open')}
              aria-pressed={on}
              className={hint === i ? 'ef-suggest' : ''}
              onClick={() => press(i)}
            >
              {on ? '✓' : '+'}
            </button>
          );
        })}
      </div>
    </>
  );
}
function Lamps({ task, press, hint }) {
  return (
    <>
      <p>
        Match the three readings from left to right. Each switch raises its own light and the next
        one. The last switch also raises the first. After 5 comes 1.
      </p>
      <Clue tags={task.target.map((n) => 'num_' + (n + 1))} />
      <div className="ef-lamps">
        {task.tiles.map((n, i) => (
          <button
            key={i}
            aria-label={'Lamp ' + (i + 1) + ' at ' + (n + 1)}
            className={hint === i ? 'ef-suggest' : ''}
            onClick={() => press(i)}
          >
            {Array.from({ length: 5 }, (_, j) => (
              <i className={j >= 4 - n ? 'ef-lit' : ''} key={j} />
            ))}
            {n + 1}
          </button>
        ))}
      </div>
    </>
  );
}
function Sort({ task, press, hint }) {
  const [selected, select] = useState(null);
  const [note, tell] = useState('');
  return (
    <>
      <p>Choose a label, then match it to the item on the right.</p>
      <div className="ef-sort">
        {task.terms.map((id, i) => (
          <div key={id}>
            <button
              className={hint === i ? 'ef-suggest' : ''}
              disabled={Boolean(task.tiles & (1 << i))}
              aria-pressed={selected === i}
              onClick={() => {
                select(i);
                tell('');
              }}
            >
              <Token id={id} />
            </button>
            <button
              className={hint === task.labels[i] ? 'ef-suggest' : ''}
              disabled={selected === null || Boolean(task.tiles & (1 << task.labels[i]))}
              onClick={() => {
                if (selected === task.labels[i]) {
                  press({ left: selected, right: i });
                  select(null);
                  tell('');
                } else
                  tell(
                    'That item is ' + WORDS[task.terms[task.labels[i]]].tr + '. Try another match.'
                  );
              }}
            >
              {WORDS[task.terms[task.labels[i]]].en}
            </button>
          </div>
        ))}
      </div>
      {note && <p role="status">{note}</p>}
    </>
  );
}
const puzzles = { flow: Water, shade: Shelter, sort: Sort, lamp: Lamps };
export default function Habitat({ st, board, act, apply }) {
  const task = job(st),
    active = solved(task),
    Puzzle = puzzles[task.kind];
  const [hint, show] = useState(false);
  function press(value) {
    act('adjust', value);
    show(false);
  }
  return (
    <>
      <div className="ex-kicker">
        {seasons[task.season]} · Habitat {st.health[board.world.id] ?? 3}/5
      </div>
      <h3>{task.name}</h3>
      {task.ready !== null ? (
        <>
          <p>{task.finish}</p>
          {st.turn >= task.ready ? (
            <button className="primary" onClick={() => act('collectCare')}>
              Collect provisions and {board.world.resource}
            </button>
          ) : (
            <>
              <p>The keeper will leave provisions and a sample here tomorrow.</p>
              <button
                onClick={() => apply({ type: 'rest' }, 'A new day. Your supplies are ready.')}
              >
                Stay until morning
              </button>
            </>
          )}
        </>
      ) : task.blocked ? (
        <>
          <p>{task.finish}</p>
          <p>
            {task.mask === 15
              ? 'All four seasons are recorded. The keeper has taken over.'
              : 'The next shift begins in ' + (6 - (st.turn % 6)) + ' game days.'}
          </p>
        </>
      ) : (
        <>
          <p>{task.task}</p>
          {task.kind !== 'lamp' && (
            <details>
              <summary>Read the field label</summary>
              <Clue tags={[task.tag]} />
            </details>
          )}
          <Puzzle
            key={task.kind === 'sort' ? task.tiles : task.kind}
            task={task}
            press={press}
            hint={hint ? suggest(task) : -1}
          />
          {active ? (
            <button className="primary" onClick={() => act('restore')}>
              Finish the work
            </button>
          ) : (
            <div className="ex-actions">
              <button aria-pressed={hint} onClick={() => show(!hint)}>
                {hint ? 'Hide clue' : 'Suggest a move'}
              </button>
              <button onClick={() => press('reset')}>Reset puzzle</button>
            </div>
          )}
          {task.bonus && (
            <p>
              Today’s weather has put this job first in the queue. Finish today for an extra fare.
            </p>
          )}
        </>
      )}
    </>
  );
}
