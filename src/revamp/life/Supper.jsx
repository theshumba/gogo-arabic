import { useEffect, useMemo, useRef, useState } from 'react';
import { useSettings } from '../shell/settings.js';
import { Line } from '../thread/Reading.jsx';
import { Pick, Quantities } from './Common.jsx';
import { byRecipe } from './catalog.js';
import { describe } from './workshop.js';
import {
  makeService,
  readService,
  instruction,
  nextMove,
  cookVersion,
  moveLimit,
  tryMove,
  checked,
  progressText,
  serviceScore,
} from './windowCook.js';
import { drawWindow, stations, kitchenSize } from './windowArt.js';
import './supper.css';

const empty = [];
export function ReturnToSupper({ farm, resume }) {
  const [pick, select] = useState('');
  const keys = Object.keys(farm.windowDrafts || {}).reverse();
  const name = keys.includes(pick) ? pick : keys[0];
  if (!name) return null;
  const board = makeService(byRecipe[name]),
    { task, value } = readService(board, farm.windowDrafts[name].moves);
  return (
    <div className="hs-plate-note">
      {keys.length > 1 && (
        <Pick label="Unfinished suppers" options={keys} selected={name} onChange={select} />
      )}
      <button className="hs-primary" onClick={() => resume(board.recipe)}>
        Resume supper · {name} · {progressText(task, value)}
      </button>
    </div>
  );
}

function Picture({ board, state, choose, guide }) {
  const ref = useRef(null);
  const [width, height] = kitchenSize;
  const reduced = useSettings().reducedMotion;
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    let frame = 0;
    const paint = () => drawWindow(ctx, board, state, frame++ % 12, guide);
    paint();
    if (reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!document.hidden) paint();
    }, 340);
    return () => clearInterval(id);
  }, [board, state, guide, reduced]);
  return (
    <div className="hs-supper-screen">
      <canvas width={width} height={height} ref={ref} aria-hidden="true" />
      {state.task &&
        stations(state.task).map(([x, y, w, h], i) => (
          <button
            key={i}
            type="button"
            tabIndex={-1}
            aria-label={'On the counter · ' + state.task.choices[i]}
            title={state.task.choices[i]}
            style={{
              left: ((x - w) / width) * 100 + '%',
              top: ((y - h) / height) * 100 + '%',
              width: ((2 * w) / width) * 100 + '%',
              height: ((2 * h) / height) * 100 + '%',
            }}
            data-tile={i}
            onClick={() => choose(i)}
          />
        ))}
    </div>
  );
}
function label(task, value, i) {
  const name = task.choices[i];
  switch (task.kind) {
    case 'gather':
      return (
        i + 1 + ' · ' + name + (value[i] > 0 ? ' (' + value[i] + '/' + task.goal[i] + ')' : '')
      );
    case 'turn':
      return name + (checked(task, value, i) ? ' · dot' : ' · lines');
    case 'cool':
    case 'fire':
      return name + ' · ' + value[i];
    case 'slice':
      return (checked(task, value, i) ? 'Lift ' : 'Mark ') + (i + 1);
    case 'share':
      return name + ' · ' + value[i];
    default:
      return name;
  }
}
export function Supper({
  recipe,
  record,
  tables,
  act,
  stock,
  best,
  finish,
  cancel,
  charge,
  allowed,
  origin,
  preferred,
  auto,
  label: lotLabel,
  need,
  missing,
}) {
  const board = useMemo(() => makeService(recipe), [recipe]);
  const moves = record?.moves || empty;
  const state = useMemo(() => readService(board, moves), [board, moves]);
  const { task, step, value, done } = state;
  const [meaning, show] = useState(false);
  const [table, selectTable] = useState(0);
  const spot = tables[table] || tables[0];
  const [hints, mark] = useState(false);
  const [feedback, say] = useState('');
  const top = useRef(null);
  const forward = useRef(null);
  const help = task && instruction(task, value);
  const guide = hints && task ? nextMove(task, value) : null;
  const full = moves.length >= moveLimit && !done;
  const write = (changed, message = '') => {
    const after = readService(board, changed);
    if (!after) return;
    if (
      act({
        type: 'windowCook',
        name: recipe.name,
        draft: { v: cookVersion, moves: changed, preferred, label: lotLabel, groceries: auto },
      })
    ) {
      say(message);
      mark(false);
      if (after.step !== step) forward.current = true;
    }
  };
  const choose = (i) => {
    if (!task || full) return;
    if (tryMove(task, value, i) === null) {
      say(help.miss);
      return;
    }
    write([...moves, i]);
  };
  useEffect(() => {
    const node = top.current;
    const frame = () => node.scrollIntoView({ block: 'start', inline: 'nearest' });
    frame();
    window.addEventListener('resize', frame);
    if (forward.current) node.focus({ preventScroll: true });
    forward.current = false;
    return () => window.removeEventListener('resize', frame);
  }, [step]);
  return (
    <section
      className="hs-form hs-window-service"
      aria-label="Supper by the window"
      onKeyDown={(e) => {
        if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
        if (e.key === 'Backspace' && moves.length) {
          e.preventDefault();
          write(moves.slice(0, -1));
          return;
        }
        if (!/^[0-9]$/.test(e.key) || !task) return;
        const i = e.key === '0' ? 9 : Number(e.key) - 1;
        if (i < task.choices.length) {
          e.preventDefault();
          choose(i);
        }
      }}
    >
      <div className="hs-supper-view">
        <div ref={top} tabIndex={-1} className="hs-supper-title">
          <small>
            Supper by the window · {done ? 'Ready' : step + 1 + ' of 6'} · {moves.length} moves
          </small>
          <h3>{recipe.name}</h3>
          <progress aria-label="Supper" max={6} value={step} />
        </div>
        <Picture {...{ board, state, choose, guide }} />
        {task ? (
          <>
            <div className="hs-supper-ar" key={step + '-' + (task.kind === 'place' ? value : 0)}>
              <Line ar={task.ar + ' ' + help.ar} />
              {meaning && (
                <p>
                  {task.label} · {help.en}
                </p>
              )}
            </div>
            <div className="hs-row">
              <button aria-pressed={meaning} onClick={() => show(!meaning)}>
                {meaning ? 'Hide meaning' : 'Show meaning'}
              </button>
              <button aria-pressed={hints} onClick={() => mark(!hints)}>
                {hints ? 'Hide next move' : 'Hint for one move'}
              </button>
            </div>
          </>
        ) : (
          <div className="hs-supper-ar">
            <Line ar="الْمَائِدَةُ جَاهِزَةٌ. تَفَضَّلُوا." />
            <p>The table is ready. Come and eat.</p>
          </div>
        )}
      </div>
      <div className="hs-supper-work">
        {task && (
          <>
            <p>{help.action}</p>
            <div className="hs-supper-state" role="status">
              <strong>{help.state}</strong>
              {feedback && <p>{feedback}</p>}
              {guide != null && <p>Next · {label(task, value, guide)}</p>}
              {full && <p>The page is full. Undo a move or retry just this step.</p>}
            </div>
            <div className="hs-supper-moves" data-count={task.choices.length}>
              {task.choices.map((name, i) => (
                <button
                  type="button"
                  key={name}
                  data-move={i}
                  data-next={guide === i || undefined}
                  disabled={full}
                  aria-keyshortcuts={String((i + 1) % 10)}
                  onClick={() => choose(i)}
                >
                  {label(task, value, i)}
                </button>
              ))}
            </div>
          </>
        )}
        {done && (
          <>
            <p>
              Shortest route · {serviceScore(board)}
              {best ? ' · Your best ' + best : ''}
            </p>
            {origin && <small>From your harvest · {origin}</small>}
            <small>{describe(need)}</small>
            {charge > 0 && (
              <p>
                Missing sides · {describe(missing)} · {charge} coins
              </p>
            )}
            {allowed ? (
              <>
                {spot &&
                  (tables.length > 1 ? (
                    <Pick
                      numeric
                      label="Serve at"
                      options={tables.map((t) => t.label)}
                      selected={tables.indexOf(spot)}
                      onChange={selectTable}
                    />
                  ) : (
                    <small>{spot.label}</small>
                  ))}
                {spot && (
                  <button
                    className="hs-primary"
                    onClick={() =>
                      finish({
                        meal: recipe.name,
                        moves,
                        atTable: { place: spot.place, i: spot.i },
                      })
                    }
                  >
                    Serve at home{charge ? ' · ' + charge + ' coins' : ''}
                  </button>
                )}
                <button onClick={() => finish({ meal: recipe.name, moves })}>
                  Finish supper · Keep on shelf{charge ? ' · ' + charge + ' coins' : ''}
                </button>
              </>
            ) : (
              <p>Keep this supper. Go back to the recipe for the missing supplies.</p>
            )}
          </>
        )}
        <div className="hs-row">
          <button disabled={!moves.length} onClick={() => write(moves.slice(0, -1))}>
            Undo move
          </button>
          {task && (
            <button
              disabled={state.begin === moves.length}
              onClick={() => write(moves.slice(0, state.begin))}
            >
              Retry step
            </button>
          )}
          <button onClick={cancel}>{moves.length ? 'Keep and go back' : 'Back to recipe'}</button>
        </div>
        <details className="hs-prep-receipt">
          <summary>Recipe and controls</summary>
          <p>
            {board.plan
              .slice(1, 5)
              .map((t) => t.label)
              .join(' · ')}
          </p>
          <Quantities need={need} stock={stock} />
          <p>
            Tap the picture or the names below. Keys 1 to 9 choose a move, 0 chooses the tenth.
            Backspace undoes one move.
          </p>
          <p>
            Every move is saved. The ingredients and coins stay with you until you finish. You can
            resume from the cookbook.
          </p>
          <small>Cooking puzzle · Draft Arabic</small>
          {moves.length > 0 && <button onClick={() => write([])}>Start the recipe again</button>}
        </details>
      </div>
    </section>
  );
}
