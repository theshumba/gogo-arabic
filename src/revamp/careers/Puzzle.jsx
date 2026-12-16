import { useEffect, useRef } from 'react';
import { fieldNotes, readNotes } from './notes.js';
import { eligible, exhibitions, pinLevel } from './exhibitions.js';
import { metals, Stamp } from './Exhibition.jsx';
import { districtReport } from './district.js';
import { adjacent, connected } from './puzzles.js';
import { Tabs, count } from './Atelier.jsx';
import { grade } from './fieldwork.js';
import { finales, resourceActions } from './skills.js';
import { domains } from './practice.js';

const symbols = ['square', 'diamond', 'circle', 'bars', 'triangle', 'frame'];
// Pixel marks use both shape and colour so a colour difference is never
// needed to find a changed stamp or to match an inlay.
const icons = [
  'M3 3h10v10H3z',
  'M8 1l7 7-7 7-7-7z',
  'M5 1h6v2h2v2h2v6h-2v2h-2v2H5v-2H3v-2H1V5h2V3h2z',
  'M2 2h4v12H2zm8 0h4v12h-4z',
  'M8 1l7 13H1z',
  'M1 1h14v14H1zM4 4v8h8V4z',
];
function Mark({ n }) {
  return (
    <svg
      className={'cr-mark mark-' + n}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d={icons[n]} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
const arrows = ['North', 'East', 'South', 'West'];
function Pipe({ mask }) {
  return (
    <svg className="cr-pipe" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      {[0, 1, 2, 3].map((k) =>
        mask & (1 << k) ? (
          <path
            key={k}
            d="M8 0h8v16H8z"
            transform={'rotate(' + 90 * k + ' 12 12)'}
            fill="currentColor"
          />
        ) : null
      )}
      <path d="M7 7h10v10H7z" fill="currentColor" />
      <path d="M10 10h4v4h-4z" fill="var(--surface-panel-light)" />
    </svg>
  );
}
function Sequence({ p, button }) {
  const agenda = p.kind === 'agenda';
  return (
    <>
      {agenda ? (
        <ul className="cr-clues">
          {p.clues.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      ) : (
        <p>Put these steps in order, from preparation to finish.</p>
      )}
      <ol className="cr-strip">
        {p.order.map((_, k) => (
          <li key={k} className={k === p.chosen.length ? 'cr-next' : ''}>
            {k + 1} · {p.labels[p.chosen[k]] || '…'}
          </li>
        ))}
      </ol>
      <div className="cr-two">
        {p.labels.map((label, i) => button(i, label, label, p.chosen.includes(i)))}
      </div>
    </>
  );
}
function Weights({ p, button }) {
  return (
    <>
      <p>
        Select complete boxes for exactly{' '}
        <strong>
          {p.target} {p.noun}
        </strong>
        . Tap a chosen box to take it out.
      </p>
      <div className="cr-scale">
        <strong>
          {p.total} / {p.target} {p.noun}
        </strong>
        <progress aria-label="Current load" max={p.target} value={Math.min(p.total, p.target)} />
      </div>
      <div className="cr-loads" style={{ '--cr-size': p.size / 2 }}>
        {p.weights.map((amount, i) =>
          button(
            i,
            'Box ' + (i + 1) + ' · ' + amount,
            <>
              <span className="cr-box-mark" aria-hidden="true">
                {amount}
              </span>
              <small>{p.chosen.includes(i) ? 'Remove' : 'Add'}</small>
            </>,
            false,
            p.chosen.includes(i)
          )
        )}
      </div>
    </>
  );
}
function Queue({ p, button }) {
  return (
    <>
      <p>Read the number on the {p.noun}. Choose the range it belongs to.</p>
      <div className="cr-lot">
        <small>
          {p.noun} · {p.chosen.length + 1} / {p.lots.length}
        </small>
        <strong>{p.lots[p.chosen.length]}</strong>
      </div>
      <div className="cr-bins">
        {p.lanes.map((word, i) =>
          button(
            i,
            word + ' · ' + p.limits[i].join(' to '),
            <>
              <strong>{word}</strong>
              <span>{p.limits[i].join(' to ')}</span>
              <small>{p.chosen.filter((k) => k === i).length} here</small>
            </>
          )
        )}
      </div>
    </>
  );
}
function Fabric({ p, button }) {
  return (
    <>
      <p>
        Tap a row to shift it left. Match the pattern on the left. Each row locks when it matches.
      </p>
      <div className="cr-fabric">
        {p.fabric.map((row, i) => {
          const goal = p.target[i],
            done = row.every((v, k) => v === goal[k]);
          const label = (list) => list.map((v) => symbols[v]).join(', ');
          return (
            <div key={i} className="cr-row cr-thread">
              <div className="cr-sample">
                {goal.map((n, j) => (
                  <Mark key={j} n={n} />
                ))}
              </div>
              {button(
                i,
                'Row ' + (i + 1) + ' · target ' + label(goal) + ' · current ' + label(row),
                <>
                  <span aria-hidden="true">{done ? '=' : '‹'}</span>
                  {row.map((n, j) => (
                    <Mark key={j} n={n} />
                  ))}
                </>,
                done,
                done
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
function Inspection({ p, button }) {
  return (
    <>
      <p>
        Find {p.faults.length} changed marks. Each {p.noun} shows the original on the left and the
        copy on the right.
      </p>
      <div className="cr-inspect" style={{ '--cr-size': p.n }}>
        {p.after.map((n, i) => {
          const fixed = p.chosen.includes(i);
          return button(
            i,
            p.noun + ' ' + (i + 1) + ' · ' + symbols[p.before[i]] + ' and ' + symbols[n],
            <>
              <Mark n={p.before[i]} />
              <Mark n={fixed ? p.before[i] : n} />
            </>,
            fixed,
            fixed
          );
        })}
      </div>
      <small>
        {p.chosen.length} / {p.faults.length} matched
      </small>
    </>
  );
}
function Channels({ p, button }) {
  const active = connected(p);
  return (
    <>
      <p>
        Turn each piece clockwise. Join the left edge of the first tile to the right edge of the
        last.
      </p>
      <div className="cr-source">
        <strong>{p.source} →</strong>
      </div>
      <div className="cr-field cr-flow" style={{ '--cr-size': 4 }}>
        {p.pipes.map((mask, i) =>
          button(
            i,
            'Turn tile ' + (i + 1) + ' · ' + arrows.filter((_, d) => mask & (1 << d)).join(' and '),
            <Pipe mask={mask} />,
            false,
            active.includes(i)
          )
        )}
      </div>
      <div className="cr-source cr-sink">
        <strong>→ {p.sink}</strong>
      </div>
    </>
  );
}
function Trails({ p, button }) {
  const possible = adjacent(p.position, p.n);
  return (
    <>
      <p>
        Follow the open squares. Visit <strong>A · {p.via}</strong> before{' '}
        <strong>B · {p.end}</strong>.
      </p>
      <div className="cr-field cr-route" style={{ '--cr-size': p.n }}>
        {Array.from({ length: p.size }, (_, i) => {
          const closed = p.blocked.includes(i),
            here = i === p.position,
            available = possible.includes(i) && !closed;
          const status = closed
            ? 'Closed'
            : here
              ? 'Here'
              : i === p.checkpoint
                ? p.via
                : i === p.size - 1
                  ? p.end
                  : available
                    ? 'Step'
                    : 'Path';
          return button(
            i,
            status + ' · row ' + (1 + Math.floor(i / p.n)) + ' column ' + (1 + (i % p.n)),
            closed ? (
              <span className="cr-block" aria-hidden="true" />
            ) : here ? (
              <span className="cr-cursor">
                <Mark n={1} />
              </span>
            ) : i === p.checkpoint ? (
              <strong>A</strong>
            ) : i === p.size - 1 ? (
              <strong>B</strong>
            ) : available ? (
              '·'
            ) : (
              ''
            ),
            !available,
            here,
            closed ? 'cr-rock' : ''
          );
        })}
      </div>
      <small>
        {p.visited ? p.via + ' visited. Continue to ' + p.end + '.' : 'First stop · ' + p.via}
      </small>
    </>
  );
}
const boards = {
  steps: Sequence,
  agenda: Sequence,
  weigh: Weights,
  sort: Queue,
  weave: Fabric,
  flow: Channels,
  path: Trails,
  inspect: Inspection,
};
export function Puzzle({ station, act, s }) {
  const { puzzle: p, hint, maximumMoves } = station;
  const Board = boards[p.kind];
  const surface = useRef(null),
    refocus = useRef(false);
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    const grid = surface.current;
    if (!grid || (grid.contains(document.activeElement) && !document.activeElement.disabled))
      return;
    grid.querySelector('button:not(:disabled)')?.focus();
  }, [p.moves, s.energy]);
  function keys(event) {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const i = Number(event.currentTarget.dataset.cell);
    const direction = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(event.key);
    if (direction < 0) return;
    event.preventDefault();
    if (p.kind === 'path') {
      const target = adjacent(p.position, p.n)[direction];
      if (target !== null && !p.blocked.includes(target)) {
        refocus.current = true;
        act('move', target);
      }
      return;
    }
    const cols =
      p.kind === 'weave'
        ? 1
        : getComputedStyle(event.currentTarget.parentElement).gridTemplateColumns.split(' ').length;
    const jump = [-cols, 1, cols, -1][direction];
    for (let k = i + jump; k >= 0 && k < p.size; k += jump) {
      const el = surface.current.querySelector('[data-cell="' + k + '"]');
      if (el && !el.disabled) {
        el.focus();
        break;
      }
    }
  }
  function button(i, label, content = label, disabled = false, pressed, style = '') {
    return (
      <button
        key={i}
        data-cell={i}
        aria-label={label + (hint === i ? ' · Suggested move' : '')}
        aria-pressed={pressed}
        disabled={disabled}
        className={style + (hint === i ? ' cr-lit' : '')}
        onKeyDown={keys}
        onClick={(e) => {
          refocus.current = e.detail === 0;
          act('move', i);
        }}
      >
        {content}
      </button>
    );
  }
  if (!s.energy)
    return (
      <div className="cr-stack">
        <h3>Time for a break</h3>
        <p>The work stays where you left it.</p>
        <button className="cr-primary" onClick={() => act('rest')}>
          Rest and begin another shift
        </button>
      </div>
    );
  if (p.moves >= maximumMoves)
    return <button onClick={() => act('resetProject')}>Return to the start of this job</button>;
  return (
    <div
      ref={surface}
      className="cr-stack"
      role="group"
      aria-label={
        p.kind === 'path'
          ? 'Use arrow keys to walk'
          : 'Choose a tile with the arrow keys, then press Enter'
      }
    >
      <Board p={p} button={button} />
    </div>
  );
}

export function Powers({ station, act, s }) {
  const { info, job, cost, run } = station;
  const why = !info.gate
    ? 'Finish three commissions in this specialism or train eight points.'
    : finales[job.district];
  return (
    <div className="cr-powers">
      <div>
        <button
          disabled={!s.energy || run.boost || info.power < cost}
          onClick={() => act('signature')}
        >
          {job.signature} · {run.boost ? 'Used' : cost}
        </button>
        <small>{resourceActions[job.resource]}</small>
      </div>
      <div>
        <button
          disabled={!info.gate || run.ultimate || info.power < info.ultimateCost}
          onClick={() => act('ultimate')}
        >
          {job.ultimate} · {run.ultimate ? 'Ready' : info.gate ? info.ultimateCost : 'Locked'}
        </button>
        <small>{why}</small>
      </div>
    </div>
  );
}

export function Fieldwork({ state, station, act, s, job, b, receipt, advance, go }) {
  const { info, puzzle: p, run, hint } = station;
  const score = grade(p, run, info);
  const completed = receipt && receipt.spec === b.focus;
  const project = districtReport(state, job.district);
  const contribution = project.tasks.find((t) => t.job.index === job.index && t.spec === b.focus);
  const exhibit = exhibitions[job.index],
    tier = pinLevel(b);
  const next = b.showcase.findIndex((n) => !n);
  return (
    <div className="cr-stack">
      <Tabs {...{ job, b, act }} />
      {completed ? (
        <div className="cr-stack cr-ticket">
          <small>
            {p.name} · Job {info.personal}
          </small>
          <h3 role="status">
            {metals[receipt.stars]} seal{b.exhibit ? ' · Exhibition' : ''}
          </h3>
          <p>
            {p.brief} · {count(receipt.moves, 'move')}
          </p>
          <strong>
            +{receipt.tokens} tokens · +{receipt.xp} career XP
          </strong>
          {receipt.helping > 0 && (
            <p>
              {job.partner} earned {receipt.helping} XP.
            </p>
          )}
          {b.exhibit ? (
            <>
              {!receipt.goalMet && <p>The exhibition condition for gold is still open.</p>}
              <button className="cr-exhibit-link" onClick={() => go('Exhibitions')}>
                <Stamp id={job.index} tier={tier} />
                <span>
                  {exhibit.title}
                  <small>
                    {tier
                      ? metals[tier] + ' · View stamp'
                      : b.showcase.filter(Boolean).length + '/3 seals · View exhibition'}
                  </small>
                </span>
              </button>
              {next !== -1 && (
                <button onClick={() => act('focus', next)}>Show {job.specs[next]}</button>
              )}
            </>
          ) : (
            <>
              <p>
                {info.personal === 1 && info.tier < 4
                  ? 'Finish another commission to earn +1 ' + domains[info.studied][2] + '.'
                  : 'Your best result stays on this trade’s record.'}
              </p>
              {contribution && (
                <button onClick={() => go('Projects')}>
                  {project.title} · {project.total}/7 ·{' '}
                  {project.complete ? 'Now open' : 'View project'}
                </button>
              )}
              {eligible(b) && (
                <button onClick={() => go('Exhibitions')}>Enter the exhibition</button>
              )}
            </>
          )}
          <div className="cr-row">
            <button className="cr-primary" onClick={advance}>
              Next commission
            </button>
            {s.spare > 0 && <button onClick={() => go('Skills')}>Train skills</button>}
          </div>
        </div>
      ) : (
        <>
          <div className="cr-row cr-ends">
            <small>
              {info.level} · Job {info.personal + 1}
            </small>
            <small>
              {p.moves} moves · Aim for {score.limit}
            </small>
          </div>
          {b.exhibit && (
            <div className="cr-annotation">
              <strong>{exhibit.title} · Exhibition</strong>
              <p>For gold · {station.goal.goal} Finish for 2 extra tokens.</p>
            </div>
          )}
          <h3>{p.brief}</h3>
          <details className="cr-pocket">
            <summary>
              {job.resource} · {job.signature} / {job.ultimate}
            </summary>
            <Powers {...{ station, act, s }} />
          </details>
          {info.annotated && (
            <p className="cr-annotation">
              <strong>{fieldNotes[p.kind][0]} · </strong>
              {readNotes(p)}
            </p>
          )}
          <Puzzle {...{ station, act, s }} />
          <div className="cr-row cr-ends">
            <button disabled={hint !== null || !s.energy} onClick={() => act('clue')}>
              Show a move
            </button>
            <small>
              {run.hints} clues · {p.misses} corrections
            </small>
            <button disabled={!p.moves} onClick={() => act('resetProject')}>
              Start over
            </button>
          </div>
          <p role="status">
            {hint !== null
              ? 'Choose the highlighted action.'
              : p.feedback || 'Finishing uses 1 energy. Corrections cost 1 energy each.'}
          </p>
          <details>
            <summary>How to earn gold</summary>
            <p>
              {p.kind === 'path'
                ? 'Focus a square and use arrow keys to walk.'
                : 'Use the arrow keys to move between choices and Enter to select one.'}
            </p>
            <p>
              Make {score.limit} valid moves or fewer, with up to {count(score.free, 'correction')}{' '}
              and {count(score.allowed, 'clue')}. Missing a target still earns credit. Restarting
              keeps your clue count.
            </p>
          </details>
          {eligible(b) && (
            <button onClick={() => act('exhibit', !b.exhibit)}>
              {b.exhibit ? 'Resume standard commissions' : 'Try the exhibition board'}
            </button>
          )}
        </>
      )}
    </div>
  );
}
