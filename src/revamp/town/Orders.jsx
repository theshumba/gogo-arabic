import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { neighbours, lanes, times, spots, place, wares, prices } from './town.js';
import { Word } from './Journal.jsx';
import { receipt, request, supply, takeOrder, packed, deliver } from './barter.js';

const summary = (ticket) =>
  ticket.coins + ' coins' + (wares[ticket.goods] ? ' and ' + WORDS[wares[ticket.goods]].en : '');
export function Orders({ s, update, go }) {
  const lane = neighbours[s.id].lane;
  return (
    <>
      <div className="ts-row">
        <h3>Neighbour orders</h3>
        <button onClick={() => go('Market')}>Market stalls</button>
      </div>
      <p>
        One delivery each morning, noon and evening across town. Your bag stays yours until you hand
        it over.
      </p>
      <label className="ts-row">
        Orders in
        <select
          aria-label="Order lane"
          value={lane}
          onChange={(e) => update({ ...s, id: 20 * Number(e.target.value) })}
        >
          {lanes.map((name, i) => (
            <option key={i} value={i}>
              {name} Lane
            </option>
          ))}
        </select>
      </label>
      {times.map((time, period) => {
        const closed = receipt(s, period);
        if (closed)
          return (
            <div key={time} className="ts-quote">
              <strong>
                {time} · Delivered to {neighbours[closed.id].name}
              </strong>
              <small>Received {summary(closed)}.</small>
            </div>
          );
        const q = request(s, period),
          client = q.person;
        return (
          <div key={time} className="ts-panel">
            <div className="ts-row">
              <strong>
                {time} · {client.name}
              </strong>
              <small>
                {client.job} · {spots[place(client.id, s.day, period)]}
              </small>
            </div>
            <p>“{q.why}”</p>
            {q.items.map((i) => (
              <div className="ts-row" key={i}>
                <Word id={wares[i]} />
                <small>{s.inventory[i] ? 'In bag' : 'Need 1 · ' + prices[i] + ' coins'}</small>
              </div>
            ))}
            <p>
              Payment · {q.payment} coins including {q.fee} for delivery
              {q.fee === 4 ? ' with your workroom bonus' : ''}.
            </p>
            {q.cost ? (
              <>
                <button disabled={s.coins < q.cost} onClick={() => update(supply(s, period))}>
                  Buy missing goods · {q.cost} coins
                </button>
                {s.coins < q.cost && (
                  <small>Sell at the stalls or help at the fair for coins.</small>
                )}
              </>
            ) : (
              <button
                onClick={() => {
                  update(takeOrder(s, period));
                  go('Walk');
                }}
              >
                Deliver to {client.name}
              </button>
            )}
          </div>
        );
      })}
    </>
  );
}
export function Handover({ s, id, pos, update, go }) {
  const [labels, choose] = useState([]),
    [show, reveal] = useState(false),
    [note, say] = useState('');
  const paid = receipt(s);
  if (paid?.id === id)
    return (
      <div className="ts-quote">
        <p>“{request(s).thanks}”</p>
        <p role="status">Received {summary(paid)}.</p>
        <button onClick={() => go('Orders')}>Neighbour orders</button>
      </div>
    );
  if (!packed(s, id)) return null;
  const q = request(s);
  const options = [...q.items, q.offer].sort(
    (a, b) => ((a + id + s.day) % 8) - ((b + id + s.day) % 8)
  );
  function pay(goods) {
    const next = deliver(s, id, pos, labels, goods);
    if (next !== s) update(next);
  }
  return (
    <section className="ts-quote ts-delivery">
      <strong>Order for {q.person.name}</strong>
      <p>Choose the labels for {q.items.map((i) => WORDS[wares[i]].en).join(' and ')}.</p>
      {q.cost ? (
        <button onClick={() => go('Orders')}>Refill the bag</button>
      ) : (
        <>
          <div className="ts-sample">
            {options.map((i) => {
              const word = wares[i];
              return (
                <button
                  key={i}
                  aria-pressed={labels.includes(word)}
                  onClick={() => {
                    if (!q.items.includes(i)) {
                      say(WORDS[word].tr + ' means ' + WORDS[word].en + '. Keep this one.');
                      return;
                    }
                    choose(
                      labels.includes(word) ? labels.filter((v) => v !== word) : [...labels, word]
                    );
                    say('');
                  }}
                >
                  <Word id={word} reveal={show || labels.includes(word)} />
                </button>
              );
            })}
          </div>
          {labels.length === 2 ? (
            <div className="ts-actions">
              <button onClick={() => pay(false)}>Hand over · {q.payment} coins</button>
              <button onClick={() => pay(true)}>
                Swap · {q.payment - prices[q.offer]} coins and <Word id={wares[q.offer]} />
              </button>
              <small>Swap for a second friendship point.</small>
            </div>
          ) : (
            <>
              <button onClick={() => reveal(!show)}>{show ? 'Hide labels' : 'Show labels'}</button>
              <small role="status">{note || labels.length + ' of 2 packed'}</small>
            </>
          )}
        </>
      )}
    </section>
  );
}
