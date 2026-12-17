import { useState } from 'react';
import { logs } from './calls.js';
import { trip } from './service.js';
import { chart, launchPoint, engines } from './pilot.js';
import { districts, clubs } from '../straits/coast.js';
import { invitation, watchInvite, openWatch, weeks, reachable } from '../straits/council.js';
import { Waterway } from './Waterway.jsx';
import { athletes } from '../athletes.js';
import { Post } from './Post.jsx';
import { Spoken } from './Radio.jsx';

export function Board({ s, set, go }) {
  const [col, select] = useState(s.selected % 6),
    [j, preview] = useState(0);
  const l = logs[col],
    ids = trip(col),
    b = chart(col, j, 0, s.season, s.areas[ids[j]].improvements),
    g = launchPoint(b);
  const w = s.watch,
    record = w?.records[col],
    history = w?.history || [];
  const count = w?.records.filter(Boolean).length || 0;
  const visited = w?.answers.filter((v) => v !== -1).length || 0;
  const invite = watchInvite(s, ids[j]);
  const closed = s.week >= weeks;
  const tripName = ids.map((i) => districts[i].name).join(' · ');
  const start = (compete) => set((old) => openWatch(old, col, compete ? ids[j] : -1));
  return (
    <>
      <div className="lc-line">
        <h3>Harbour Watch</h3>
        <b>
          {count} / 6 routes · {visited} / 30 calls
        </b>
      </div>
      {s.message && (
        <p role="status" className="lc-box">
          {s.message}
        </p>
      )}
      <div className="lc-split hw-office">
        <div>
          <div className="hw-tabs">
            {ids.map((id, i) => (
              <button key={id} aria-pressed={j === i} onClick={() => preview(i)}>
                {engines[i]}
              </button>
            ))}
          </div>
          <Waterway b={b} g={g} row={athletes[s.picks[j]].row} label={districts[ids[j]].name} />
          <div className="lc-ink">{tripName}</div>
        </div>
        <div>
          <div className="lc-pair hw-cards">
            {logs.map((t, i) => (
              <button
                key={i}
                aria-pressed={i === col}
                onClick={() => {
                  select(i);
                  preview(0);
                }}
              >
                {t.title}
                {w?.records[i] && <small>Home · {w.records[i].best} beats</small>}
              </button>
            ))}
          </div>
          <p>{l.detail}</p>
          {closed ? (
            <button className="relay-primary" onClick={() => go('Map')}>
              Open the next season on the map
            </button>
          ) : (
            <>
              <button className="relay-primary hw-begin" onClick={() => start(false)}>
                Start rescue · One week
              </button>
              <p>
                Visit all three places. Each pilot brings someone back. Earn{' '}
                {ids.includes(s.news) ? 4 : 3} boards and one favour.
                {!record ? ' A first crossing earns a travel pass.' : ''}
              </p>
              <details className="lc-box">
                <summary>Optional club race · {districts[ids[j]].name}</summary>
                <p>
                  Choose a district above. Both crews help with the rescue. The faster crew can
                  claim the chosen district. All opponents play on this device.
                </p>
                {invite ? (
                  <p>{invite}</p>
                ) : (
                  <>
                    <p>
                      {reachable(s, ids[j])
                        ? 'Home fixture.'
                        : 'Away fixture. Costs one travel pass.'}{' '}
                      Ties leave the flag as it is.
                    </p>
                    <button onClick={() => start(true)}>
                      Race {clubs[invitation(s, ids[j])][0]}
                    </button>
                  </>
                )}
                {!s.contest && <button onClick={() => go('Council')}>Open Council</button>}
              </details>
            </>
          )}
        </div>
      </div>
      {record && ids.map((id) => <Post key={id} id={id} s={s} set={set} />)}
      {record && (
        <details className="lc-box">
          <summary>{l.title} · What the neighbours remember</summary>
          <Spoken speech={l.end} />
          <p>
            {record.journeys} completed · Fastest {record.best} beats · Hand steered{' '}
            {record.manual ?? 'No time yet'}
          </p>
          <p>Supplies sent to the ferry and fields</p>
          <div className="lc-pair">
            {['Rope, rope', 'Rope, screen', 'Screen, rope', 'Screen, screen'].map((p, i) => (
              <span key={p}>
                {p} · {record.clothing & (1 << i) ? 'Delivered' : 'Still to try'}
              </span>
            ))}
          </div>
        </details>
      )}
      {history.length > 0 && (
        <details className="lc-box">
          <summary>Watch book · Last {history.length}</summary>
          {history.map((e) => (
            <details key={e.season + '-' + e.week}>
              <summary>
                {logs[e.col].title} · Year {e.season + 1}, week {e.week + 1} · {e.total} beats
              </summary>
              <p>{e.log}</p>
              <p>
                First readings for these calls ·{' '}
                {e.tally.map((n) => ['Found later', 'Unaided', 'Helped'][n]).join(' · ')}
              </p>
              {e.other > 0 && (
                <p>
                  {clubs[e.opponent][0]} · {e.other} beats
                </p>
              )}
            </details>
          ))}
        </details>
      )}
    </>
  );
}
