import { useState } from 'react';
import { useSettings, textTiming } from '../../shell/settings.js';
import { desk, print, typeset, reading, equal } from './machines.js';

export function Arabic({ text, block = true }) {
  const { reducedMotion, ...settings } = useSettings();
  const { wordMs } = textTiming(settings);
  const Tag = block ? 'div' : 'bdi';
  return (
    <Tag dir="rtl" lang="ar" className={block ? 'ym-line' : 'ym-short'}>
      {text.split(' ').map((word, i) => (
        <span
          key={i}
          style={
            reducedMotion
              ? undefined
              : { animationName: 'ym-say', animationDelay: wordMs * i + 'ms' }
          }
        >
          {word + ' '}
        </span>
      ))}
    </Tag>
  );
}

const grid = ['0', '1', '2', '3'];
function Box({ c, i, n }) {
  if (c === 0)
    return (
      <g>
        <path className="ym-wood" d="M2 13h32l-4 15H7z" />
        <path d="M7 14v-3a11 9 0 0 1 22 0v3" className="ym-wire" />
        {grid.slice(0, n).map((k) => (
          <g key={k} transform={'translate(' + (7 + k * 7) + ' 12)'}>
            <circle r="4" className="ym-gold" />
            <rect x="-1" y="-6" width="3" height="4" className="ym-leaf" />
          </g>
        ))}
        <path d="M6 19h25M8 23h22" className="ym-wire" />
      </g>
    );
  if (c === 2 || c === 6)
    return (
      <g transform={'rotate(' + n * (c === 6 ? 60 : 90) + ' 18 16)'}>
        <circle cx="18" cy="16" r="13" className="ym-wood" />
        <circle cx="18" cy="16" r="10" className="ym-dark" />
        {c === 6 &&
          Array.from({ length: 6 }, (_, j) => (
            <rect
              key={j}
              x="16"
              y="1"
              width="4"
              height="5"
              transform={'rotate(' + j * 60 + ' 18 16)'}
              className="ym-wood"
            />
          ))}
        <path d="M16 23V14h-4l6-8 6 8h-4v9z" className="ym-gold" />
      </g>
    );
  if (c === 4 || c === 7) {
    if (c === 7 && i === 0)
      return (
        <g>
          <rect x="9" width="18" height="30" className="ym-wood" />
          {[0, 1, 2].map((j) => (
            <rect
              key={j}
              x="11"
              y={21 - j * 9}
              width="14"
              height="7"
              className={j === n ? 'ym-gold' : 'ym-dark'}
            />
          ))}
        </g>
      );
    return (
      <g>
        <path d="M11 9v-4l5-3h5l4 3v4" className="ym-wire" />
        <path d="M5 10l6-4h14l6 4v3H5zm4 3h18v12h3v3H6v-3h3z" className="ym-wood" />
        <rect x="12" y="13" width="12" height="11" className={n ? 'ym-gold' : 'ym-dark'} />
        {n > 0 && <path d="M18 12l4 8-4 4-4-4z" className="ym-paper" />}
      </g>
    );
  }
  if (c === 5 || c === 10)
    return (
      <g>
        {c === 10 && (
          <>
            <path className="ym-wire" d="M0 30h36" />
            {n > 0 &&
              [9, 27].map((x) => <circle key={x} cx={x} cy="26" r="3" className="ym-gold" />)}
          </>
        )}
        {n > 0 && (
          <g>
            <rect
              x="5"
              y="3"
              width="26"
              height="21"
              className={['', 'ym-blue', 'ym-leaf', 'ym-orange', 'ym-wood'][n]}
            />
            <path
              className="ym-paper"
              fillRule="evenodd"
              d={
                [
                  '',
                  'M18 5l9 9-9 8-9-8z',
                  'M8 20l10-14 10 14z',
                  'M10 6h16v15H10z M13 9h10v9H13z',
                  'M16 6h4v6h6v4h-6v5h-4v-5h-6v-4h6z',
                ][n]
              }
            />
          </g>
        )}
      </g>
    );
  if (c === 8 && i === 2 && n === 1) return <circle cx="18" cy="16" r="5" className="ym-gold" />;
  if (c === 8 && i === 2)
    return (
      <g transform={'rotate(' + (n - 1) * 90 + ' 18 15)'}>
        <path d="M16 25V12h-6l8-10 8 10h-6v13z" className="ym-gold" />
      </g>
    );
  const capacity = c === 1 ? [8, 5, 3][i] : 4;
  const level = 26 / capacity;
  return (
    <g>
      <rect x="5" y="1" width="26" height="30" className="ym-wood" />
      {Array.from({ length: capacity }, (_, j) => (
        <rect
          key={j}
          x="7"
          y={3 + level * (capacity - j - 1)}
          width="22"
          height={level - 1}
          className={
            j >= (c === 8 && i === 1 ? n + 1 : n)
              ? 'ym-dark'
              : c === 1
                ? 'ym-blue'
                : c === 3
                  ? 'ym-orange'
                  : 'ym-gold'
          }
        />
      ))}
    </g>
  );
}
function label(c, i, n) {
  if (c === 2) return ['Up', 'Right', 'Down', 'Left'][n];
  if (c === 4 || (c === 7 && i > 0)) return n ? 'On' : 'Off';
  if (c === 7) return ['Low', 'Mid', 'High'][n];
  if (c === 8)
    return i === 0 ? 'H ' + n : i === 1 ? 'Lane ' + (n + 1) : ['West', 'Still', 'East'][n];
  if (c === 10 && n === 0) return 'Gap';
  return n;
}
function Record({ d, goal = false }) {
  const { c, s } = d;
  const a = goal ? d.goal : d.current;
  return (
    <div className="ym-tray">
      <div className="ex-kicker">{goal ? 'Pattern' : 'On your bench'}</div>
      {c === 9 ? (
        <Arabic text={typeset(s, a)} />
      ) : (
        <div className="ym-hardware" role="img" aria-label={reading(c, a)}>
          {a.map((n, i) => (
            <div key={i}>
              <svg viewBox="0 0 36 32" aria-hidden="true">
                <Box i={i} n={n} c={c} />
              </svg>
              <span>{label(c, i, n)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default function Workshop({ m, send, help }) {
  const { job, c, s } = m,
    d = desk(c, s, job.log);
  const [hint, set] = useState(null);
  function pull(act, i) {
    set(null);
    send(act, i);
  }
  return (
    <div className="ym-machine">
      <div className="ex-kicker">
        {d.unit} · {job.log.length} {job.log.length === 1 ? 'move' : 'moves'}
      </div>
      <h3>{d.name}</h3>
      <div className="ym-rules">{d.rule}</div>
      <Record d={d} goal />
      {c === 9 && help && <span>{print[s][1]}</span>}
      <div aria-live="polite" aria-atomic="true">
        <Record d={d} />
      </div>
      <div className="ym-levers">
        {d.levers.map(({ label, fn }, i) => (
          <button
            className="primary"
            data-lever={i}
            key={i}
            disabled={d.blocked || equal(fn(d.current), d.current)}
            onClick={() => pull('lever', i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="ex-actions">
        <button disabled={!job.log} onClick={() => pull('undo')}>
          Undo
        </button>
        <button disabled={!job.log} onClick={() => pull('reset')}>
          Reset
        </button>
        {!d.blocked && d.solution && (
          <button
            onClick={() => {
              send('help');
              set(job.log);
            }}
          >
            Next move
          </button>
        )}
      </div>
      {d.blocked ? (
        <p role="status">The paper strip is full. Undo a move or reset the bench to try again.</p>
      ) : hint === job.log && d.solution ? (
        <p role="status">
          Try “{d.levers[d.solution[0]].label}”. You can finish in {d.solution.length}{' '}
          {d.solution.length === 1 ? 'move' : 'moves'}.
        </p>
      ) : null}
    </div>
  );
}
