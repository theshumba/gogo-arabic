import { useState } from 'react';
import { notice } from './season.js';
import { Picture } from './Collection.jsx';
import { label } from './land.js';
import { bearing, numbers, toolNames, seal, report, notebook, readings } from './observations.js';
import { model, playback, controls, plates, hint, instruction, litAt } from './works.js';

function Strip({ text, children }) {
  return (
    <div className="erx-strip">
      <p lang="ar" dir="rtl">
        {text.ar}
      </p>
      <details key={text.ar}>
        <summary>Read in English</summary>
        {text.en}
      </details>
      {children}
    </div>
  );
}
function fieldBook(q) {
  const { r, land } = q;
  const stamps = Array.from({ length: r.read }, (_, read) => {
    const m = readings(land, { ...r, read }).L;
    return m.labels[m.answer];
  });
  return (
    <>
      {stamps.length > 0 && <p>Marks in order · {stamps.join(' then ')}</p>}
      {notebook(land)
        .slice(0, r.depth)
        .map(([find, text], depth) => {
          const tool = readings(land, { ...r, depth }).D.tool;
          return (
            <p key={depth}>
              <b>
                Layer {depth + 1} · {toolNames[tool]}
              </b>
              <br />
              You recorded {find}. {text}
            </p>
          );
        })}
      {!!r.choice && (
        <p>Keeper’s choice · {r.choice === 1 ? 'Raise the path' : 'Shelter seedlings'}</p>
      )}
      {r.returned && <p>{land.profile.after}</p>}
    </>
  );
}
function Target({ m, v }) {
  if (m.kind === 'sequence')
    return (
      <div className="erx-numbers" dir={m.data.fromRight ? 'rtl' : 'ltr'}>
        {m.data.path.map((i, k) => (
          <b key={i} lang="ar" dir="rtl" aria-current={k === v.length ? 'step' : undefined}>
            {numbers[i]}
          </b>
        ))}
      </div>
    );
  if (m.kind !== 'plots' && m.kind !== 'sort') return null;
  const goal = m.data.target;
  return (
    <div className="erx-match">
      Target
      <div aria-label="Target rows">
        {Array.from({ length: 3 }, (_, row) => (
          <div key={row}>
            {Array.from({ length: 3 }, (_, col) => {
              const i = row * 3 + col;
              return (
                <b key={col}>
                  {m.kind === 'plots' ? (litAt(goal, i) ? '◆' : '○') : ['◆', '●', '▴'][goal[i]]}
                </b>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
function Terrace({ q, act, walk }) {
  const [guide, show] = useState(false);
  const { land, r, clue } = q,
    m = model(land, r.day),
    v = playback(m, r.orders).state;
  const choices = controls(m, v),
    symbols = plates(m, v);
  const [name, description, progress] = instruction(m, v);
  const best = guide ? hint(m, v) : null;
  const max = r.orders.length >= 90;
  const sort = m.kind === 'sort';
  return (
    <>
      <h3>{name}</h3>
      <p>{land.profile.objective}.</p>
      <Strip text={clue.C} />
      <p>{description}</p>
      <b>{progress}</b>
      <Target m={m} v={v} />
      <div className="erx-grid" role="group" aria-label="Working plates">
        {symbols.map((symbol, i) => {
          const plate = choices.find((a) => a.i === i);
          const label = plate?.name;
          const index = land.plate[i];
          return (
            <button
              key={i}
              disabled={!plate || max}
              data-cell={i}
              aria-label={'Plate ' + (i + 1) + ' · ' + (label || symbol)}
              aria-pressed={r.at === index}
              className={i === best ? 'primary' : ''}
              onClick={() => walk(index, 'press')}
            >
              <b>{symbol}</b>
              {label && label !== symbol && <small>{label}</small>}
            </button>
          );
        })}
      </div>
      {sort && (
        <small>The top three buttons slide rows left. The next three move columns up.</small>
      )}
      <div className="ex-actions">
        <button onClick={() => show(!guide)} aria-pressed={guide}>
          Guide me
        </button>
        <button onClick={() => act('undo')} disabled={!r.orders}>
          Undo
        </button>
        <button onClick={() => act('reset')} disabled={!r.orders}>
          Reset
        </button>
      </div>
      <p>
        {max
          ? 'The log is full. Undo or reset to make room.'
          : best === -1
            ? 'This trail is cut off. Undo a step.'
            : guide
              ? 'Press the dark plate · ' + (best + 1) + '.'
              : 'Tap a plate or use keys 1 to 9, starting at top left. You can also stand on it and press E.'}
      </p>
    </>
  );
}
function Observe({ q, walk }) {
  const { land, r, here, clue } = q,
    t = clue[here];
  const count = here === 'L' ? r.read : r.stone;
  return (
    <>
      <h3>{label(land, here)}</h3>
      <p>
        {here === 'L'
          ? 'Read both coloured marks in order. Count the pale lines to tell them apart.'
          : 'Two loose stones. Find one in a corner, then move as the inscription directs.'}
      </p>
      <Strip text={t} />
      <b>
        {here === 'L' ? 'Reading' : 'Stone'} {count + 1} of 2
      </b>
      <div className="erx-grid erx-corners">
        {[0, 1, 3, 2].map((i) => (
          <button
            key={i}
            data-marker={i}
            aria-pressed={r.at === t.cells[i]}
            onClick={() => walk(t.cells[i], 'note')}
          >
            {t.labels[i]}
            {r.miss & (1 << i) ? ' · Tried' : ''}
          </button>
        ))}
      </div>
      <small>
        Choose a corner to walk there and inspect it. You can also stand on the mark and press E.
      </small>
    </>
  );
}
function Cut({ q, st, walk, act, rest }) {
  const { r, clue, cost, weather } = q,
    t = clue.D;
  const i = t.cells.indexOf(r.at);
  return (
    <>
      <h3>Layer {r.depth + 1} of 3</h3>
      <Strip text={t} />
      <p>
        {cost
          ? weather.weather + ' · ' + cost + ' of ' + st.supplies + ' provisions to uncover a find.'
          : 'The survey team covers this last dig.'}{' '}
        Choose a square, then a tool. Keys 1 to 9 also select squares.
      </p>
      <div className="erx-grid" aria-label="Survey squares">
        {t.cells.map((cell, k) => (
          <button
            key={cell}
            disabled={!!(r.cuts & (1 << k))}
            aria-pressed={i === k}
            data-cut={k}
            aria-label={t.labels[k]}
            onClick={() => walk(cell)}
          >
            {r.cuts & (1 << k) ? 'Filed' : r.miss & (1 << k) ? 'Clear' : k + 1}
          </button>
        ))}
      </div>
      {st.supplies < cost ? (
        <button onClick={rest}>Rest a day · refill provisions</button>
      ) : (
        <>
          <b>{i < 0 ? 'Choose a square' : t.labels[i]}</b>
          <div className="ex-actions erx-tools">
            {toolNames.map((name, k) => (
              <button
                key={k}
                disabled={i < 0 || !!(r.cuts & (1 << i))}
                onClick={() => act('dig', k)}
              >
                {name}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
function LastWord({ q, act }) {
  const { land, r } = q;
  const file = q.here === 'O';
  const t = file ? report(r) : seal(land, r);
  return (
    <>
      <h3>{file ? 'File the survey' : 'Vault seal ' + (r.latch + 1) + ' of 2'}</h3>
      <Strip text={t} />
      <p>
        {file
          ? 'Which change did the keeper describe?'
          : 'Check your field book for the detail on the seal.'}
      </p>
      <div className="ex-actions">
        {t.labels.map((name, k) => (
          <button key={k} data-seal={k} onClick={() => act(file ? 'file' : 'stamp', k)}>
            {name}
          </button>
        ))}
      </div>
      {!file && (
        <details>
          <summary>Open my notes</summary>
          {fieldBook(q)}
        </details>
      )}
    </>
  );
}
function Restore({ act }) {
  return (
    <>
      <h3>Under the arch</h3>
      <p>
        The seal fits. Inside, the old plan shows two ways to keep boots off the nursery. The crew
        has one free shift.
      </p>
      <button className="ef-option" onClick={() => act('care', 1)}>
        <b dir="rtl" lang="ar">
          نَرْفَعُ الْمَمَرَّ.
        </b>
        <small>Raise the path. Keep crossings open in bad weather and earn two fares.</small>
      </button>
      <button className="ef-option" onClick={() => act('care', 2)}>
        <b dir="rtl" lang="ar">
          نَحْمِي النَّبَاتَاتِ.
        </b>
        <small>
          Shelter the seedlings. Tend habitat, refill provisions and keep an extra sample when you
          file.
        </small>
      </button>
    </>
  );
}
const stops = {
  L: 'Inspect both marks',
  C: 'Bring the terrace back to work',
  D: 'Open the next layer',
  U: 'Trace two loose stones',
  V: 'Read the vault seal',
  O: 'Return to the keeper',
};
export function nextMessage(q) {
  const { r, goal } = q;
  if (goal === 'L' && r.choice) return 'Inspect yesterday’s work';
  if (goal === 'O' && r.depth === 3) return 'File the keeper’s report';
  if (goal === 'V' && r.latch === 2) return 'Choose the restoration';
  return stops[goal] || 'Survey complete';
}
const near = (q) =>
  q.goal &&
  q.here === q.goal &&
  ((!['O', 'V'].includes(q.goal) && !(q.goal === 'L' && q.r.choice)) || q.atPin);
export const walkNeeded = (q) => q.goal && !near(q);
function Season({ q, st, exit, rest, walk, act }) {
  const { land, r, here, weather } = q;
  const job = notice(land, r, weather);
  const at = job.cells.indexOf(r.at);
  const count = r.stamp.toString(2).split('1').length - 1;
  return (
    <>
      <h3>{count === 4 ? 'Four seasons filed' : 'All three layers filed'}</h3>
      <div className="erx-entry">
        <Picture profile={land.profile} />
        <div>{land.profile.after}</div>
      </div>
      <p>
        {weather.season} · {count}/4 seasonal jobs · {weather.health}/5 habitat
      </p>
      {job.done ? (
        <p>
          {count === 4
            ? 'The keeper has stitched all four gold marks into both beds.'
            : 'The next job opens on day ' +
              (st.turn + 7 - (st.turn % 6)) +
              '. Return in another season.'}
        </p>
      ) : (
        <>
          <p>
            Optional keeper’s round · Spend one provision to help at one of the beds behind the
            landmark. Earn a fare and{' '}
            {weather.season === land.site.season ? 'two samples' : 'a sample'}.
          </p>
          {here !== 'L' ? (
            <button className="primary" onClick={() => walk(land.pins.L)}>
              Walk to the beds
            </button>
          ) : !st.supplies ? (
            <button onClick={rest}>Rest a day · refill provisions</button>
          ) : (
            <>
              <Strip text={job} />
              <div className="ex-actions">
                {['West bed', 'East bed'].map((name, i) => (
                  <button key={name} aria-pressed={at === i} onClick={() => walk(job.cells[i])}>
                    {name}
                  </button>
                ))}
              </div>
              {at >= 0 && (
                <>
                  <p>{job.ready ? 'Choose the second task.' : 'Choose the first task.'}</p>
                  <div className="ex-actions">
                    {job.labels.map((name, i) => (
                      <button key={name} onClick={() => act('tend', i)}>
                        {name}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}
      <p>Use Logbook to find this walk again.</p>
      <button onClick={exit}>Return to the field</button>
    </>
  );
}
export function Card(props) {
  const { q, walk, act, rest } = props;
  const { r, land, goal, here } = q;
  if (!goal) return <Season {...props} />;
  if (walkNeeded(q)) {
    return (
      <>
        <h3>{label(land, goal)}</h3>
        {here === 'O' && !r.read && (
          <p>{land.profile.objective}. Start with a pair of readings by the landmark.</p>
        )}
        <Strip text={bearing(land, r.at, goal)} />
        {goal === 'U' && r.depth === 2 && (
          <div className="erx-entry">
            <Picture profile={land.profile} />
            <div>
              You recorded {land.profile.find}. {land.profile.note}
            </div>
          </div>
        )}
        <button className="primary" onClick={() => walk(land.pins[goal])}>
          Walk to {label(land, goal).replace(/^The /, 'the ')}
        </button>
        {here === 'V' && !r.secret && (
          <p>There is a stone face here. The ruined arcade may hold a clue.</p>
        )}
        {here === 'U' && !r.secret && (
          <p>A groove under the lintel matches the second layer of the survey cut.</p>
        )}
        {here === 'D' && !r.work && <p>The survey grid needs a reading from the terrace first.</p>}
        {here === 'C' && !r.work && <p>The terrace is still waiting for its first readings.</p>}
        {here === 'L' && !!r.read && !r.work && <p>{land.profile.objective}.</p>}
      </>
    );
  }
  if (goal === 'C') return <Terrace {...props} />;
  if (goal === 'D') return <Cut {...props} />;
  if (goal === 'L' && r.choice)
    return (
      <>
        <h3>The morning round</h3>
        <Strip
          text={{ ar: 'مَاذَا تَغَيَّرَ مُنْذُ أَمْسِ؟', en: 'What has changed since yesterday?' }}
        />
        <p>
          {r.choice === 1
            ? 'Follow the raised path to its end.'
            : 'Look under the screen for new leaves.'}
        </p>
        <button className="primary" onClick={() => act('inspect')}>
          Inspect the work
        </button>
      </>
    );
  if (goal === 'U' || goal === 'L') return <Observe {...props} />;
  if (goal === 'O' && r.depth < 3)
    return (
      <>
        <h3>Let the ground settle</h3>
        <Strip
          text={{
            ar: 'نَعُودُ غَدًا لِنَرَى النَّتِيجَةَ.',
            en: 'We will return tomorrow to see the result.',
          }}
        />
        <p>
          Visit another district or spend a day at the outpost. The deepest layer will be ready
          after your next inspection.
        </p>
        <button className="primary" onClick={rest}>
          Rest a day
        </button>
      </>
    );
  if (goal === 'V' && r.latch === 2) return <Restore act={act} />;
  return <LastWord {...props} />;
}
export function Journal({ q, st }) {
  const { land, r, weather } = q,
    all = Object.values(st.ranges || {});
  const filed = all.filter((record) => record?.cared).length;
  return (
    <details className="erx-book">
      <summary>
        Field book · {r.depth}/3 layers · {filed} filed
      </summary>
      <h3>{land.profile.name}</h3>
      <p>
        {land.world.faction} · {land.world.type}
        <br />
        {land.profile.objective}.
      </p>
      <p>
        {land.world.flora} · {land.world.fauna}
        <br />
        Habitat {weather.health}/5 · {land.world.resource}
      </p>
      {r.depth >= 2 && <Picture profile={land.profile} />}
      {fieldBook(q)}
    </details>
  );
}
