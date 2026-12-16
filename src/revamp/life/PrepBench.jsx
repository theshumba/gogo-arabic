import { useEffect, useMemo, useRef, useState } from 'react';
import { Quantities } from './Common.jsx';
import { describe } from './workshop.js';
import { bench, cellBounds, cupBounds, drawPrep } from './trayArt.js';
import { prepFor, prepHint, prepMove, ready, replayPrep, stamped, trayLimit } from './trayWork.js';

const position = ({ x, y, w, h }) => ({
  left: (100 * x) / bench.w + '%',
  top: (100 * y) / bench.h + '%',
  width: (100 * w) / bench.w + '%',
  height: (100 * h) / bench.h + '%',
});
const coord = (i) => 'row ' + (1 + Math.floor(i / 4)) + ', column ' + (1 + (i % 4));
const cup = (i) => ['Jug', 'Cup A', 'Cup B'][i];
const empty = [];
function shapeText(points) {
  const left = Math.min(...points.map(([x]) => x)),
    w = 1 + Math.max(...points.map(([x]) => x)) - left;
  const h = 1 + Math.max(...points.map(([, y]) => y));
  if (h === 1 || w === 1)
    return points.length === 1 ? 'One square' : points.length + ' ' + (h === 1 ? 'across' : 'down');
  if (points.length === 4) return 'Two by two';
  const gap = [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
  ].find(([a, b]) => !points.some(([x, y]) => x === a + left && y === b));
  return 'Skip ' + (gap[1] ? 'lower' : 'upper') + ' ' + (gap[0] ? 'right' : 'left');
}

export function PrepBench({
  recipe,
  act,
  record,
  best,
  finish,
  cancel,
  allowed,
  charge,
  preferred,
  label,
  auto,
  origin,
  need,
  stock,
  missing,
}) {
  const board = useMemo(() => prepFor(recipe), [recipe]);
  const moves = record?.moves || empty;
  const state = useMemo(() => replayPrep(board, moves), [board, moves]);
  const canvas = useRef(null);
  const [source, select] = useState(-1);
  const [rotation, spin] = useState(0);
  const [help, guide] = useState(false);
  const [over, preview] = useState(-1);
  const [notice, tell] = useState('');
  const tray = board.kind === 'tray',
    done = ready(board, state);
  const full = moves.length >= trayLimit && !done;
  const route = useMemo(() => prepHint(board, state), [board, state]);
  const stuck = !route || route.length > trayLimit - moves.length;
  const suggestion = help && !stuck && !done ? route[0] : null;
  const turn = tray && suggestion ? suggestion[1] : rotation;
  const aim = suggestion?.[0] ?? over;
  const next = tray && aim >= 0 ? prepMove(board, state, [aim, turn]) : null;
  const target = suggestion
    ? tray || source !== suggestion[0]
      ? suggestion[0]
      : suggestion[1]
    : -1;
  const shape = tray ? stamped(board, state, turn) : empty;
  const previewCells = next?.pieces.at(-1) || empty;
  const displaySource = source >= 0 ? source : !tray && suggestion ? suggestion[0] : -1;
  useEffect(() => {
    drawPrep(canvas.current.getContext('2d'), recipe, board, state, {
      turn,
      preview: previewCells,
      hint: help,
      source: displaySource,
    });
  }, [recipe, board, state, turn, previewCells, help, displaySource]);
  useEffect(() => {
    canvas.current?.scrollIntoView({ block: 'center', inline: 'nearest' });
  }, []);
  function reset() {
    spin(0);
    select(-1);
    preview(-1);
    tell('');
  }
  function save(list) {
    if (
      act({
        type: 'prep',
        name: recipe.name,
        draft: { moves: list, preferred, label, groceries: auto },
      })
    )
      reset();
  }
  function choose(i) {
    if (done || full) return;
    if (!tray) {
      if (source === i) {
        select(-1);
        tell('');
        return;
      }
      if (source < 0) {
        if (!state[i]) {
          tell('Choose a vessel with a drink in it first.');
          return;
        }
        select(i);
        if (suggestion && i !== suggestion[0]) guide(false);
        tell('');
        return;
      }
    }
    const move = tray ? [i, turn] : [source, i];
    if (!prepMove(board, state, move)) {
      tell(
        tray
          ? 'The shape needs more space. Turn it or try another square.'
          : 'That one is full. Pick another destination.'
      );
      return;
    }
    save([...moves, move]);
  }
  function rotate() {
    guide(false);
    spin((turn + 1) % 4);
    tell('');
    preview(-1);
  }
  function key(e, i) {
    if (tray && e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      rotate();
      return;
    }
    const cols = tray ? 4 : 3;
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
    if (!delta) return;
    e.preventDefault();
    e.stopPropagation();
    const parent = e.currentTarget.parentElement;
    for (let a = i + delta; a >= 0 && a < (tray ? 12 : 3); a += delta) {
      if (Math.abs(delta) === 1 && Math.floor(a / cols) !== Math.floor(i / cols)) return;
      const hit = parent.querySelector('[data-cell="' + a + '"]');
      if (hit && !hit.disabled) {
        hit.focus();
        return;
      }
    }
  }
  const prompt = done
    ? allowed
      ? 'Ready. Finish to use the ingredients.'
      : 'Keep this board and go back for the missing ingredients.'
    : stuck
      ? tray
        ? 'This shape won’t fit. Undo a placement and try another spot.'
        : 'No route left here. Undo a pour or start again.'
      : notice ||
        (suggestion
          ? tray
            ? 'Place the dark square at ' + coord(suggestion[0]) + '.'
            : source === suggestion[0]
              ? 'Now tap ' + cup(suggestion[1]) + ' to pour.'
              : 'Tap ' + cup(suggestion[0]) + ', then ' + cup(suggestion[1]) + '.'
          : tray
            ? 'Turn the shape on the right. Tap the floured square where its dark mark goes.'
            : source >= 0
              ? 'Now tap a destination. Tap ' + cup(source) + ' again to cancel.'
              : 'Tap a source, then a destination. Pour until one empties or the other fills.');
  return (
    <div
      className="hs-form hs-prep"
      onKeyDown={(e) => {
        if (e.key === 'Enter' && tray && e.target.hasAttribute('data-cell')) {
          const panel = e.currentTarget;
          requestAnimationFrame(() => {
            if (!panel.isConnected || !e.target.disabled) return;
            const next =
              panel.querySelector('[data-guide], .hs-hit:not(:disabled)') ||
              panel.querySelector('button.hs-primary');
            next?.focus({ preventScroll: true });
          });
        }
      }}
    >
      <div>
        <small>
          {tray
            ? 'Shape ' +
              Math.min(board.stamps.length, moves.length + 1) +
              ' of ' +
              board.stamps.length
            : moves.length + ' pours · Shortest ' + board.shortest}
          {best ? (tray ? ' · Baked before' : ' · Best ' + best) : ''}
        </small>
        <h3>{recipe.name}</h3>
        {origin && <p>{origin}</p>}
      </div>
      {!done && tray && (
        <div className="hs-row hs-sides">
          <strong>{shapeText(shape)}</strong>
          <button onClick={rotate} disabled={shape.length === 1}>
            Turn shape
          </button>
        </div>
      )}
      {!tray && <strong>Match the dotted lines in all three.</strong>}
      <div className="hs-prep-board">
        <canvas aria-hidden="true" ref={canvas} width={bench.w} height={bench.h} />
        {Array.from({ length: tray ? 12 : 3 }, (_, i) => {
          const filled = tray && state.slots[i];
          const name = tray
            ? (filled < 0 ? 'Folded edge' : filled ? 'Filled' : 'Place at') + ' ' + coord(i)
            : cup(i) + ' · ' + state[i] + ' of ' + board.cap[i] + ' · aim for ' + board.target[i];
          return (
            <button
              key={i}
              aria-label={name}
              disabled={!!filled || done || full}
              data-cell={i}
              data-guide={i === target || undefined}
              style={position(tray ? cellBounds(i) : cupBounds(i))}
              className="hs-hit"
              onPointerEnter={(e) => {
                if (tray && e.pointerType === 'mouse') preview(i);
              }}
              onPointerLeave={() => preview(-1)}
              onFocus={() => {
                if (tray) preview(i);
              }}
              onBlur={() => preview(-1)}
              onKeyDown={(e) => key(e, i)}
              onClick={() => choose(i)}
            />
          );
        })}
      </div>
      {!tray && (
        <div className="hs-cup-row">
          {state.map((n, i) => (
            <button
              key={i}
              disabled={done || full}
              aria-pressed={source === i}
              onClick={() => choose(i)}
            >
              <strong>
                {cup(i)} · {n}/{board.cap[i]}
              </strong>
              <small>{n === board.target[i] ? 'Matched' : 'Aim for ' + board.target[i]}</small>
            </button>
          ))}
        </div>
      )}
      <div role="status">{prompt}</div>
      <div className="hs-row">
        {done ? (
          <button
            className="hs-primary"
            disabled={!allowed}
            onClick={() => finish({ meal: recipe.name, moves })}
          >
            {tray ? 'Finish baking' : 'Serve drink'}
            {charge ? ' · ' + charge + ' coins' : ''}
          </button>
        ) : (
          <>
            <button
              aria-pressed={help}
              disabled={stuck}
              onClick={() => {
                guide(!help);
                reset();
              }}
            >
              {help ? 'Hide hints' : 'Show hints'}
            </button>
          </>
        )}
        <button disabled={!moves.length} onClick={() => save(moves.slice(0, -1))}>
          {tray ? 'Lift last shape' : 'Undo pour'}
        </button>
        <button disabled={!moves.length} onClick={() => save([])}>
          Start again
        </button>
        <button onClick={cancel}>Back to recipe</button>
      </div>
      <details className="hs-prep-receipt">
        <summary>Ingredients for one serving</summary>
        <Quantities {...{ stock, need }} />
        {charge > 0 ? (
          <p>
            {allowed ? 'Buy at finish' : 'Missing'} · {describe(missing)} · {charge} coins
          </p>
        ) : (
          <p>All in your pantry.</p>
        )}
      </details>
      {!done && (
        <p>
          {moves.length ? 'You can resume later. ' : 'No time limit. '}Ingredients
          {charge ? ' and ' + charge + ' coins' : ''} stay with you until the final step.
        </p>
      )}
    </div>
  );
}
