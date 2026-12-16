import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { threadChoice } from './thread/book.js';
import { makers } from './thread/makers.js';
import { cards } from './thread/patterns.js';
import { origins, loadout } from './profile.js';
import { CardWord } from './delivery.jsx';
import { Inventory, listStock } from './Cabinet.jsx';
import { waypoints, merchantWord, districts, region } from './quays.js';
import { commissionFor, jobs } from './commissions.js';
import { journey, usable, limits, stage, tripScore } from './journey.js';
import { lights } from './quayArt.js';
import { greetings } from './greetings.js';

export const good = (id) => WORDS[merchantWord(id)].en;
export const home = (id) => origins[id].name;
export const label = (stop) => (stop.kind === 'stall' ? home(stop.id) : stop.name);
export const chapters = { gather: 'Collect', work: 'Make', dispatch: 'Choose', deliver: 'Deliver' };
export function Progress({ work }) {
  const count = Object.keys(work.records).length;
  const letters = Object.values(work.records).reduce((n, r) => n + 1 + Number(r.mask === 3), 0);
  return (
    <small>
      {count} / {jobs.length} stalls helped · {letters} / {jobs.length * 2} replies
    </small>
  );
}
function Notes({ work }) {
  const neighbours = jobs.filter((j) => work.contacts & (1 << j.id));
  return (
    <details className="wc-detail">
      <summary>
        Stall keepers · {neighbours.length} / {jobs.length}
      </summary>
      <p>
        Greet a family at their counter to hear a story and earn a guided step before making an
        order.
      </p>
      {neighbours.map((j) => (
        <article key={j.id} className="wc-mail">
          <h3>{home(j.id)}</h3>
          <CardWord id={j.word} />
          <p>{greetings[j.id]}</p>
        </article>
      ))}
    </details>
  );
}
function Book({ work }) {
  if (!Object.keys(work.records).length) return null;
  return (
    <details className="wc-detail">
      <summary>Letters from the harbour</summary>
      {jobs
        .filter((j) => work.records[j.id])
        .map((j) => {
          const r = work.records[j.id];
          return (
            <article key={j.id} className="wc-mail">
              <h3>{j.title}</h3>
              <CardWord id={j.word} />
              <small>
                {r.visits} delivered · Personal best {r.best}
              </small>
              {j.choices.map((option, i) => (
                <div key={i}>
                  <b>
                    {option.label} · {home(option.to)}
                  </b>
                  <p>
                    {r.mask & (1 << i) ? option.letter : 'Deliver here to receive their reply.'}
                  </p>
                </div>
              ))}
            </article>
          );
        })}
    </details>
  );
}
export function HarbourDesk({ p, first, start, saveWork, tools }) {
  const w = p.work,
    a = w.active;
  const [selected, choose] = useState(first ?? w.next ?? p.origin),
    [confirm, ask] = useState(false);
  const id = a?.id ?? selected,
    job = commissionFor(id),
    canStart = !a || usable(a);
  const cap = limits(p);
  const sewn = threadChoice(p);
  function leave() {
    if (saveWork(journey(p, w, { kind: 'leave' }))) ask(false);
  }
  return (
    <>
      <div className="wc-line">
        <h2>Harbour commissions</h2>
        <Progress work={w} />
      </div>
      {!a && (
        <label>
          Start at a family stall
          <select value={id} onChange={(e) => choose(+e.target.value)}>
            {waypoints.map((d) => (
              <optgroup key={d.i} label={d.title}>
                {d.people.map((n) => (
                  <option key={n} value={n}>
                    {home(n)} · {good(n)}
                    {w.records[n] ? ' · helped' : ''}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      )}
      {sewn && (
        <div className="wc-thread-wearing">
          <b>
            {cards[sewn.id].name} · {makers[sewn.id].name}
          </b>
          <p>Greet the {home(sewn.id)} and read the label to earn two free steps and an offcut.</p>
          {!a && id !== sewn.id && (
            <button onClick={() => choose(sewn.id)}>Start at their stall</button>
          )}
        </div>
      )}
      <div className="wc-detail">
        <small>
          {districts[job.region]} · {home(id)}
        </small>
        <h3>{job.title}</h3>
        <CardWord id={job.word} />
        <p>{job.brief}</p>
        {a && (
          <p>
            {canStart
              ? chapters[stage(a)] + ' · ' + a.steps + ' steps saved'
              : 'This route has a damaged entry. Set it aside to take another commission.'}
          </p>
        )}
        <div className="wc-line">
          <button
            className="wc-main"
            data-task=""
            disabled={!loadout(p).ok || !canStart}
            onClick={() => start(id)}
          >
            {a ? 'Resume commission' : 'Start commission'}
          </button>
          {a ? (
            <button onClick={() => ask(!confirm)}>Set aside</button>
          ) : (
            <button onClick={tools}>Choose tools</button>
          )}
        </div>
        {a && confirm && (
          <div className="wc-message">
            <p>
              Return the unfinished order? Letters, parts and materials will stay. This order will
              start again.
            </p>
            <button onClick={leave}>Return order</button>{' '}
            <button onClick={() => ask(false)}>Keep it</button>
          </div>
        )}
      </div>
      <p>
        Find two supplies by their Arabic labels. Make the order at the{' '}
        {waypoints[job.region].bench.toLowerCase()} and choose who gets it. Their reply opens the
        next stop.
      </p>
      <div className="wc-line">
        <label>
          Time of day
          <select value={w.light} onChange={(e) => saveWork({ ...w, light: +e.target.value })}>
            {lights.map((time, i) => (
              <option key={time} value={i}>
                {time}
              </option>
            ))}
          </select>
        </label>
        <span>
          {cap.carry} {cap.carry === 1 ? 'slot' : 'slots'} · {cap.energy} energy
        </span>
      </div>
      <h3>Workshop materials</h3>
      <Inventory work={w} />
      <small>
        Travel saves at each stop. Try on anything here. Choose Wear outfit to keep your look
        elsewhere.
      </small>
      <Notes work={w} />
      <Book work={w} />
    </>
  );
}

export function Receipt({ record, work, start, back, tools }) {
  const { trip: t, gain } = record;
  const job = commissionFor(t.id),
    ending = job.choices[t.choice];
  return (
    <section className="wc-receipt">
      <div className="wc-line">
        <h1>Delivery made</h1>
        <button onClick={back}>Back to wardrobe</button>
      </div>
      <div className="wc-detail">
        <small>
          {job.title} · {ending.label}
        </small>
        <h2>A reply from {home(ending.to)}</h2>
        <CardWord id={job.word} />
        <p>{ending.letter}</p>
        <b>Received · {listStock(gain)}</b>
        <Inventory work={work} />
        <button onClick={tools}>Improve an aid</button>
      </div>
      <small>
        {t.steps} steps · {t.rests} breaks · {t.tools} tool uses · {t.scuffs} scuffs
      </small>
      <p>
        Route score {tripScore(t)} · Best {work.records[t.id].best}
      </p>
      <Progress work={work} />
      <div className="wc-detail">
        <small>{districts[region(ending.to)]} · Next commission</small>
        <h3>{commissionFor(ending.to).title}</h3>
        <p>{commissionFor(ending.to).brief}</p>
        <div className="wc-line">
          <button className="wc-main" data-task="" onClick={() => start(ending.to)}>
            Help {home(ending.to)}
          </button>
          <button onClick={() => start(t.id)}>Try the other address</button>
        </div>
      </div>
      <Notes work={work} />
      <Book work={work} />
    </section>
  );
}
