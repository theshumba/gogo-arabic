import { useState } from 'react';
import { seasons } from '../routes.js';
import { Token } from '../FieldWords.jsx';
import './rounds.css';

function Pack({ labels, deliver, request, commit }) {
  const [ids, pick] = useState([]),
    [show, hint] = useState(false),
    [error, tell] = useState('');
  function choose(id) {
    const next = ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id].slice(-2);
    tell('');
    pick(next);
  }
  return (
    <>
      <p>{request}</p>
      <div className="ed-kit">
        {labels.map((id) => (
          <button key={id} aria-pressed={ids.includes(id)} onClick={() => choose(id)}>
            <Token id={id} show={show} />
          </button>
        ))}
      </div>
      <div className="ex-actions">
        <button
          disabled={ids.length !== 2}
          className="primary"
          onClick={() => {
            if (!commit(ids))
              tell('Compare both labels with the request. You can replace either one.');
          }}
        >
          {deliver} · {ids.length}/2
        </button>
        <button className="ex-link" aria-pressed={show} onClick={() => hint(!show)}>
          {show ? 'Hide meanings' : 'Show meanings'}
        </button>
      </div>
      {error && <p role="status">{error}</p>}
    </>
  );
}
function Weather({ q, send }) {
  return (
    <>
      <div className="ex-kicker">
        {q.keeper.name} · {q.keeper.trade}
      </div>
      <h3>{q.task.title}</h3>
      <p>{q.task.request}</p>
      <div className="ed-forecast">
        <div>
          Today · {q.today.weather} · {q.today.temperature}°C · {q.today.humidity}% humidity
        </div>
        <div>
          Tomorrow · {q.tomorrow.weather} · {q.tomorrow.temperature}°C · {q.tomorrow.humidity}%
          humidity
        </div>
      </div>
      <Pack
        labels={q.kitLabels}
        deliver="Pack two items"
        request={q.request}
        commit={(ids) => send('pack', ids, 'Kit ready. Take it to the work yard.')}
      />
      <p>
        <small>
          {q.aid
            ? 'Your earlier work eases the order.'
            : 'A restored spring or habitat helps the next order.'}{' '}
          Once packed, your job stays with you through a change of weather.
        </small>
      </p>
    </>
  );
}
function Work({ q, send }) {
  const [help, toggle] = useState(false);
  const { task, tool: t } = q;
  const hinted = help && !t.solved ? t.hint() : null;
  const mark = (k) => (hinted === k ? 'ed-guide' : '');
  const change = (k) => send('adjust', k);
  const nav = (
    <div className="ed-keys">
      {t.choices.map((label, i) => (
        <button
          key={i}
          className={mark(i)}
          disabled={!t.solved && t.move(i) === t.value}
          onClick={() => change(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
  return (
    <>
      <div className="ex-kicker">
        {q.observed.season} · {q.observed.weather} · {['Light', 'Standard', 'Detailed'][q.level]}
      </div>
      <h3>{task.title}</h3>
      <p>{task.request}</p>
      {task.kind === 'measure' && (
        <>
          <div className="ed-jars">
            {t.jars.map(([size, amount], i) => (
              <div key={i}>
                <strong>
                  {i ? 'B' : 'A'} · {amount}/{size}
                </strong>
                <div className="ed-level">
                  {Array.from({ length: size }, (_, k) => (
                    <i key={k} className={k < amount ? 'ed-wet' : ''} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p>Leave exactly {t.target} in either jar. Pouring stops when a jar fills or empties.</p>
          {nav}
        </>
      )}
      {task.kind === 'balance' && (
        <>
          <p>
            Move parcels from the shelf into the case until both carry {t.target}. Tap again to put
            one back.
          </p>
          <div className="ed-forecast">
            Shelf · {t.target * 2 - t.left} &nbsp; Case · {t.left}
          </div>
          <div className="ed-grid">
            {t.choices.map((weight, i) => (
              <button
                key={i}
                className={mark(i)}
                aria-pressed={!!(t.value & (1 << i))}
                onClick={() => change(i)}
              >
                {weight}
                <small>{t.value & (1 << i) ? 'Case' : 'Shelf'}</small>
              </button>
            ))}
          </div>
        </>
      )}
      {task.kind === 'clock' && (
        <>
          <p>
            Start at {t.start}:00. Book the second slot {t.a} {t.a === 1 ? 'hour' : 'hours'} later.
            Wait {t.b} more {t.b === 1 ? 'hour' : 'hours'} for the third slot.
          </p>
          <div className="ed-grid">
            {t.choices.map((time, i) => (
              <button
                key={i}
                className={mark(i)}
                disabled={t.blocked.includes(i)}
                aria-pressed={!!(t.value & (1 << i))}
                onClick={() => change(i)}
              >
                {time}:00
                <small>
                  {t.blocked.includes(i) ? 'Busy' : t.value & (1 << i) ? 'Booked' : 'Free'}
                </small>
              </button>
            ))}
          </div>
        </>
      )}
      {task.kind === 'route' && (
        <>
          <p>
            Pass every flag, then finish. Move one square at a time without crossing your line. Dark
            blocks are closed.
          </p>
          <div className="ed-grid ed-path">
            {t.choices.map((i) => {
              const done = t.value.includes(i),
                at = t.value.at(-1) === i,
                blocked = t.blocked.includes(i);
              const text = blocked
                ? '×'
                : at
                  ? 'Here'
                  : done
                    ? t.value.indexOf(i) + 1
                    : i === t.end
                      ? 'End'
                      : t.points.includes(i)
                        ? 'Flag'
                        : '·';
              return (
                <button
                  key={i}
                  className={(blocked ? 'ed-closed ' : '') + mark(i)}
                  disabled={t.move(i) === t.value}
                  aria-label={'Square ' + (i + 1) + ' ' + text}
                  aria-pressed={done}
                  onClick={() => change(i)}
                >
                  {text}
                </button>
              );
            })}
          </div>
          <button className={mark(-1)} disabled={t.value.length < 2} onClick={() => change(-1)}>
            Undo step
          </button>
        </>
      )}
      {task.kind === 'frame' && (
        <>
          <p>
            Slide the frame over {t.target} solid circles. You have {t.current} inside it now.
          </p>
          <div className="ed-picture" aria-label={'Counted ' + t.current + ' of ' + t.target}>
            {t.cells.map((k, i) => (
              <span key={i} className={t.region.includes(i) ? 'ed-target' : ''}>
                {k === 1 ? '●' : k === 2 ? '○' : '·'}
              </span>
            ))}
          </div>
          {nav}
        </>
      )}
      {t.solved ? (
        <button
          className="primary"
          onClick={() => send('approve', null, 'Work signed off. Take the record to market.')}
        >
          Sign the record
        </button>
      ) : (
        <div className="ex-actions">
          <button className="ex-link" aria-pressed={help} onClick={() => toggle(!help)}>
            {help ? 'Hide guide' : 'Highlight my next move'}
          </button>
          <button className="ex-link" onClick={() => send('reset')}>
            Start over
          </button>
        </div>
      )}
    </>
  );
}
function Exchange({ q, send }) {
  const extra = q.observed.weather === 'Meteor shower' || q.observed.season === q.site.season;
  return (
    <>
      <div className="ex-kicker">
        {q.buyer.name} · {q.buyer.trade}
      </div>
      <h3>{q.task.title}</h3>
      <p>Decide how to use the day’s work. Both choices take one day and include a meal.</p>
      {extra && (
        <p>
          {q.observed.weather === 'Meteor shower' ? 'Mineral fall' : 'Peak season'} · extra sample
        </p>
      )}
      <button
        className="ef-option"
        onClick={() => send('submit', 1, 'A new day. The crew has set a place for you.')}
      >
        Support the habitat<small>Up to two care points, one spare and help on later orders.</small>
      </button>
      <button
        className="ef-option"
        onClick={() => send('submit', 2, 'Two fares earned. Your meal is ready.')}
      >
        Run a market stall<small>Two fares and up to one care point.</small>
      </button>
    </>
  );
}
function Meal({ q, send }) {
  return (
    <>
      <div className="ex-kicker">{q.cook.name} · today’s kitchen</div>
      <h3>{q.meal}</h3>
      <p>{q.task.change}</p>
      <Pack
        labels={q.pantry}
        request={'Pick the two ingredients for ' + q.meal.toLowerCase() + '.'}
        deliver="Share the meal"
        commit={(ids) => send('deliver', ids, 'Supplies full. A sample for each meal collected.')}
      />
    </>
  );
}

export default function Rounds({ q, board, here, walk, send }) {
  const { goal, total } = q;
  const target = board.buildings[goal]?.pin;
  const reached = here?.round === goal;
  return (
    <>
      {reached && goal === 0 ? (
        <Weather q={q} send={send} />
      ) : reached && goal === 1 ? (
        <Work q={q} send={send} />
      ) : reached && goal === 2 ? (
        <Exchange q={q} send={send} />
      ) : reached && goal === 3 ? (
        <Meal q={q} send={send} />
      ) : (
        <>
          <div className="ex-kicker">{q.world.type} · neighbourhood</div>
          <h3>{q.task.title}</h3>
          <p>{q.finished ? q.task.change : q.task.request}</p>
          {target ? (
            <button className="ef-option" onClick={() => walk(target)}>
              Go to {target.name}
              <small>
                {
                  [
                    'Choose supplies for today’s weather',
                    'Use your kit at the work yard',
                    'File your order at the market',
                    'Join the crew for a meal',
                  ][goal]
                }
              </small>
            </button>
          ) : (
            <p>
              {total === 4
                ? 'The crew have all four seasonal records.'
                : 'Another job opens with the next unrecorded season. Each season lasts six days.'}
            </p>
          )}
        </>
      )}
      <div className="ef-companion">
        <strong>Local conditions · {q.condition}/5</strong>
        <div>
          {q.world.flora} · {q.world.fauna} · {q.world.resource}
        </div>
        <small>
          {q.today.weather} today, {q.tomorrow.weather.toLowerCase()} tomorrow.{' '}
          {q.aid ? 'Local support active.' : ''}
        </small>
        <div className="er-route-book">
          {seasons.map((s, i) => (
            <span
              key={i}
              className={q.mask & (1 << i) ? 'er-done' : ''}
              aria-current={s === q.today.season ? 'step' : undefined}
            >
              {q.mask & (1 << i) ? '✓ ' : ''}
              {s}
            </span>
          ))}
        </div>
        <small>
          {total}/4 seasonal orders ·{' '}
          {total === 4
            ? 'Extra fitting and sample earned.'
            : 'Finish all four for a spare and sample.'}
        </small>
      </div>
    </>
  );
}
