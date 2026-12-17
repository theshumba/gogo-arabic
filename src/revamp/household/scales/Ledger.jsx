import { useState } from 'react';
import { careers } from '../../careers/guilds.js';
import { lanes, neighbours } from '../../town/town.js';
import { guestFor, laneFor, levelIn, wageSources, completeCount, seal } from './archive.js';
import { gifts, progress, memories, lanePaid } from './returning.js';
export const coins = (n) => n + (n === 1 ? ' coin' : ' coins');
export function Lane({ desk, lane }) {
  const level = levelIn(desk, lane);
  return (
    <div className="bs-project">
      <div className="bs-row">
        <strong>{lanes[lane]} Lane</strong>
        <span>{desk.funds[lane]} / 6 marks</span>
      </div>
      <div className="bs-fund" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <span key={i} data-hit={i <= desk.funds[lane]} />
        ))}
      </div>
      <p>
        {level ? gifts.slice(0, level).join(' · ') : 'No shade at the counter yet.'}{' '}
        {level < 3 && progress[level]}
      </p>
    </div>
  );
}
export function Money({ t }) {
  const { price: p } = t;
  const amounts = [
    ['Work', p.base],
    ['Heavy load', p.heavy],
    ['Lane waiting', p.need],
    ['Your speciality', p.tools],
    ['Practice', p.practice],
    ['Goods', t.source?.value],
    ['Meal', t.meal?.value],
    ['To the lane', -t.contribution],
  ];
  return (
    <div className="bs-bill">
      {amounts
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <span key={k}>
            {k} <b>{v}</b>
          </span>
        ))}
      <strong>You keep {coins(t.net)}</strong>
    </div>
  );
}
export function Ledger({ desk, day, choose, open, back }) {
  const [view, set] = useState('Receipts');
  return (
    <section className="bs-book">
      <div className="bs-row">
        <h3>Weigh house book</h3>
        <button onClick={back}>Back to scales</button>
      </div>
      <div className="bs-row">
        {['Receipts', 'All lanes', 'Trade marks'].map((k) => (
          <button key={k} aria-pressed={view === k} onClick={() => set(k)}>
            {k}
          </button>
        ))}
      </div>
      {view === 'Receipts' && (
        <>
          <h4>
            All shifts · {desk.total} orders · {coins(desk.paid + desk.goods - desk.given)} kept
          </h4>
          <p>
            Wages {desk.paid} · Goods and meals {desk.goods} · Gifts to the lanes {desk.given}
          </p>
          <p>
            {desk.receipts.length
              ? 'The last ' + desk.receipts.length + ' receipts appear here.'
              : 'Your first receipt will go here. You can take a job with no coins or goods.'}
          </p>
          <div className="bs-archive">
            {desk.receipts.map((r) => (
              <div key={r.day + '-' + r.job}>
                <strong>
                  Day {r.day} · {neighbours[guestFor(r.day, r.job)].name} ·{' '}
                  {lanes[laneFor(r.day, r.job)]} Lane
                </strong>
                <p>
                  {careers[r.job].title} · {careers[r.job].specs[r.spec]} ·{' '}
                  {coins(r.value + r.meal + r.wage - r.gift)} kept
                </p>
                <small>
                  Wages {r.wage} · {wageSources[r.from]} {r.value} · Meal {r.meal} · Change returned{' '}
                  {r.change} · Gift {r.gift}
                </small>
              </div>
            ))}
          </div>
        </>
      )}
      {view === 'All lanes' && (
        <>
          <h4>{desk.funds.filter((n) => n === 6).length} of 25 lanes have lamps</h4>
          <p>
            Take one order per lane and up to three a day. The town adds a mark each time. You can
            add a coin of your own for one more mark.
          </p>
          <div className="bs-archive">
            {lanes.map((name, i) => (
              <div key={name}>
                <Lane desk={desk} lane={i} />
                {desk.visits[i] > 0 && <p>{memories[i]}</p>}
                {!desk.work && (
                  <button disabled={lanePaid(desk, day, i)} onClick={() => open(i)}>
                    Jobs in {name} Lane
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
      {view === 'Trade marks' && (
        <>
          <h4>{completeCount(desk)} of 126 specialities</h4>
          <p>
            Every trade has three questions. A mark records a paid handover. It does not measure
            your Arabic.
          </p>
          <div className="bs-archive">
            {careers.map((c, job) => (
              <div key={c.title}>
                <strong>
                  {c.title} · {lanes[laneFor(day, job)]} Lane
                </strong>
                <div className="bs-row">
                  {c.specs.map((k, spec) => (
                    <button key={k} disabled={!!desk.work} onClick={() => choose({ job, spec })}>
                      {k}
                      {seal(desk, { job, spec }) ? ' · Done' : ''}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
