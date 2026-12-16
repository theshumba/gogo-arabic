import { useState } from 'react';
import { jobs } from './occupations.js';
import { activePin, eligible, exhibitions, pinLevel } from './exhibitions.js';
import { book } from './work.js';
import { commissions } from './commissions.js';
import { guilds } from './guilds.js';
export const metals = ['Unstamped', 'Bronze', 'Silver', 'Gold'];

export function Stamp({ id, tier }) {
  const { stamp } = exhibitions[id];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={'cr-stamp cr-stamp-' + tier}
      shapeRendering="crispEdges"
    >
      <path d="M3 0h10v1h2v2h1v10h-1v2h-2v1H3v-1H1v-2H0V3h1V1h2z" fill="var(--surface-frame)" />
      <path d="M3 1h10v1h1v1h1v10h-1v1h-1v1H3v-1H2v-1H1V3h1V2h1z" fill="currentColor" />
      <path d="M3 2h10v1H3zM2 3h1v10H2z" fill="var(--surface-panel-light)" />
      <path d="M3 13h10v1H3zM13 3h1v10h-1z" fill="var(--accent-dark)" />
      {stamp.map((mask, y) => (
        <path
          key={y}
          fill="var(--surface-frame-deep)"
          d={Array.from({ length: 8 }, (_, x) =>
            mask & (128 >> x) ? 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z' : ''
          ).join('')}
        />
      ))}
    </svg>
  );
}
export function ExhibitLink({ state, job, b, go }) {
  const item = exhibitions[job.index];
  const pin = activePin(state);
  return (
    <div className="cr-stack">
      <button className="cr-exhibit-link" onClick={() => go('Exhibitions')}>
        <Stamp id={job.index} tier={pinLevel(b)} />
        <span>
          <strong>{item.title}</strong>
          <small>
            {b.showcase.filter(Boolean).length}/3 ·{' '}
            {eligible(b) ? 'Enter exhibition' : 'View exhibition'}
          </small>
        </span>
      </button>
      {pin && (
        <small>
          Pinned · {pin.title} · +{pin.tier} {pin.effect}
        </small>
      )}
    </div>
  );
}
export function Exhibition({ state, job, go, switchSpecialism, act }) {
  const [id, choose] = useState(job.index);
  const selected = jobs[id],
    entry = exhibitions[id],
    b = book({ ...state, career: id });
  const tier = pinLevel(b),
    ready = eligible(b);
  const active = state.pin === id;
  const pin = activePin(state);
  const total = jobs.filter((j) => pinLevel(state.books[j.index])).length;
  const progress = b.completed.filter(Boolean).length;
  function enter(spec) {
    switchSpecialism(id, spec, ready);
    go('Commissions');
  }
  return (
    <div className="cr-stack">
      <div className="cr-row cr-ends">
        <h3>Guild exhibition</h3>
        <small>
          {total} / {jobs.length} stamps
        </small>
      </div>
      <p>
        Finish one standard job in each specialism and earn 12 XP in a trade to enter its
        exhibition. Show all three skills on advanced boards to win the stamp.
      </p>
      <div className="cr-grid" role="group" aria-label="Exhibits">
        {jobs.map((j) => {
          const level = pinLevel(state.books[j.index]);
          return (
            <button
              key={j.index}
              aria-label={j.title + ' · ' + exhibitions[j.index].title + ' · ' + metals[level]}
              aria-pressed={id === j.index}
              title={j.title + ' · ' + exhibitions[j.index].title}
              data-pinned={state.pin === j.index}
              onClick={() => choose(j.index)}
            >
              <Stamp id={j.index} tier={level} />
            </button>
          );
        })}
      </div>
      <section className="cr-ticket cr-stack">
        <div className="cr-row cr-display">
          <Stamp id={id} tier={tier} />
          <div>
            <small>
              {guilds[selected.district]} · {selected.title}
            </small>
            <h3>{entry.title}</h3>
            <strong>
              {metals[tier]} · +{tier || 1} {entry.effect}
              {!tier ? ' at bronze' : ''}
            </strong>
          </div>
        </div>
        {!!tier && <p>{entry.story}</p>}
        {ready ? (
          <p>
            Earn all three exhibition seals. Your lowest seal sets the stamp grade. Improve a seal
            at any time.
          </p>
        ) : (
          <p>
            {progress}/3 specialisms · {Math.min(b.earned, 12)}/12 XP earned. Pick a task to start a
            standard job.
          </p>
        )}
        {selected.specs.map((word, k) => {
          const done = ready ? b.showcase[k] : b.completed[k];
          return (
            <button
              key={word}
              className="cr-exhibit-task"
              data-done={!!done}
              onClick={() => enter(k)}
            >
              <strong>
                {word} · {ready ? metals[done] : done ? 'Done' : 'Start'}
              </strong>
              <small>{commissions[id][k].brief}</small>
            </button>
          );
        })}
        {!!tier && (
          <button className="cr-primary" onClick={() => act('pin', active ? null : id)}>
            {active
              ? 'Unpin stamp'
              : pin
                ? 'Replace ' + pin.title + ' with this stamp'
                : 'Pin this stamp'}
          </button>
        )}
      </section>
      <p>
        Pin one stamp at a time to help all trades. Silver doubles its bonus and gold triples it.
        Replaying a job keeps your best medal.
      </p>
      {pin && (
        <strong>
          Currently pinned · {pin.title} · +{pin.tier} {pin.effect}
        </strong>
      )}
    </div>
  );
}
