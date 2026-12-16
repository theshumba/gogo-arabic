import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { neighbours, lanes, toDate } from '../town/town.js';
import { groceryPrices } from './cooking.js';
import { fittings, nextFixtures, matchesRoute, routeWord, routeBoard } from './stallCalendar.js';
import { frontLot, sourceText, sourceKey } from '../household/labels.js';
import {
  parcelBill,
  supplierPurchase,
  fitMarket,
  inviteNext,
  followRoute,
  deliver,
  signFor,
  dispatch,
  unpack,
} from '../household/market.js';

const meanings = {
  goods: 'Food',
  cooking: 'Cooking',
  rate: 'Price level',
  practice: 'Training',
  handmade: 'Made by hand',
  quality: 'Harvest grade',
  fresh: 'Fresh',
  demand: 'In season',
  request: 'Customer request',
  delivery: 'Delivery',
};
export function PriceNote({ bill }) {
  const rows = Object.entries(meanings).filter(([id]) => bill.parts?.[id] > 0);
  if (!rows.length) return null;
  return (
    <details className="counter-note">
      <summary>Price details · {bill.earned} coins</summary>
      <dl>
        {rows.map(([id, text]) => (
          <div key={id}>
            <dt>{text}</dt>
            <dd>{bill.parts[id]}</dd>
          </div>
        ))}
        {!!bill.cap && (
          <div>
            <dt>Shop purchase limit</dt>
            <dd>−{bill.cap}</dd>
          </div>
        )}
        <div>
          <dt>Total</dt>
          <dd>{bill.earned}</dd>
        </div>
      </dl>
    </details>
  );
}
export function BatchPicker({ title, batches, selected, onPick }) {
  if (batches.length < 2) {
    const source = sourceText(selected);
    return source === 'Pantry' ? null : <small>{source}</small>;
  }
  return (
    <div className="counter-lots">
      <label>
        {title}
        <select
          aria-label={title}
          value={sourceKey(selected)}
          onChange={(e) => onPick(e.target.value)}
        >
          {batches.map((lot) => (
            <option key={sourceKey(lot)} value={sourceKey(lot)}>
              {lot.count} × {sourceText(lot)}
            </option>
          ))}
        </select>
      </label>
      <small>{sourceText(selected)}</small>
    </div>
  );
}
function Guidepost({ vendor, h, pack, i, run }) {
  const [read, reveal] = useState(''),
    [help, show] = useState(false);
  const { choices, answer, previous } = routeWord(vendor, h.day, pack.stop);
  const choose = (id) => {
    if (id !== answer) {
      reveal(id);
      return;
    }
    run(
      followRoute(h, i, id),
      WORDS[id].en +
        ' · ' +
        WORDS[id].tr +
        '. ' +
        (pack.stop + 1 === vendor.walk ? 'You’ve arrived.' : 'Keep going.')
    );
  };
  return (
    <div className="counter-way">
      <small>
        {vendor.laneName} Lane · Stop {pack.stop + 1} of {vendor.walk}
      </small>
      {!!previous.length && <small>Passed {previous.map((k) => WORDS[k].en).join(' · ')}</small>}
      <strong>Which sign means “{WORDS[answer].en}”?</strong>
      <div className="ts-actions">
        {choices.map((k) => (
          <button key={k} className="counter-direction" onClick={() => choose(k)}>
            <bdi lang="ar" dir="rtl">
              {WORDS[k].ar}
            </bdi>
            {help && (
              <small>
                {WORDS[k].tr} · {WORDS[k].en}
              </small>
            )}
          </button>
        ))}
      </div>
      {read && (
        <p role="status">
          {WORDS[read].tr} means {WORDS[read].en}. The parcel is safe. Try another sign.
        </p>
      )}
      <div className="ts-actions">
        <button onClick={() => show(!help)}>{help ? 'Hide readings' : 'Show readings'}</button>
        <button onClick={() => choose(answer)}>Follow in English · {WORDS[answer].en}</button>
      </div>
    </div>
  );
}
function Parcel({ h, i, v, run, premium, Tags }) {
  const [match, read] = useState(false);
  const p = h.market.shipments[i],
    bill = parcelBill(h, p, v, premium);
  const finish = (word, skip) =>
    run(
      deliver(h, i, v.id, word, premium, skip),
      v.name + ' received ' + p.name + '. Earned ' + bill.earned + ' coins and one service mark.'
    );
  return (
    <div className="ts-quote counter-package">
      <strong>
        {p.name} for {v.name}
      </strong>
      <small>{sourceText(frontLot(p))}</small>
      {p.day !== h.day ? (
        <p>The supplier has changed. Take this back home.</p>
      ) : p.stop < v.walk ? (
        <Guidepost key={p.stop} {...{ h, i, run }} vendor={v} pack={p} />
      ) : match ? (
        <Tags
          id={signFor(p)}
          seed={h.day + v.id}
          onPick={(id) => finish(id, false)}
          direct={() => finish(null, true)}
          directLabel="Deliver in English"
          back={() => read(false)}
        />
      ) : (
        <div className="ts-actions">
          <button onClick={() => read(true)}>Hand over · {bill.earned} coins</button>
        </div>
      )}
      <PriceNote bill={bill} />
      <button onClick={() => run(unpack(h, i), p.name + ' is back at home with its label.')}>
        Cancel and return home
      </button>
    </div>
  );
}
function Merchant({ h, v, run, premium, Tags, back }) {
  const m = h.market,
    i = m.shipments.findIndex((p) => p.index === v.index),
    done = m.delivered.includes(v.index);
  const full = m.shipments.length >= (m.fixtures.includes('cart') ? 2 : 1);
  const options = m.trays
    .map((tray, slot) => ({ tray, slot }))
    .filter(({ tray }) => matchesRoute(tray, v) && !frontLot(tray).bought);
  return (
    <section className="ts-rule counter-merchant" data-merchant={v.index}>
      <strong>
        {v.name} · {v.shop}
      </strong>
      <p>
        {v.laneName} Lane · {v.kind === 'crops' ? 'Produce' : 'Meal'} · {v.need}
      </p>
      {done ? (
        <p>Delivered today. The next order arrives tomorrow.</p>
      ) : i >= 0 ? (
        <Parcel key={h.day + '/' + v.index} {...{ h, i, v, run, premium, Tags }} />
      ) : (
        <>
          <small>{v.reason}</small>
          {!options.length ? (
            <button onClick={() => back(v)}>Load {v.need.toLowerCase()} at the counter</button>
          ) : (
            options.map(({ tray, slot }) => {
              const bill = parcelBill(h, tray, v, premium);
              return (
                <div key={tray.name}>
                  <button
                    disabled={full}
                    onClick={() =>
                      run(
                        dispatch(h, slot, v.index),
                        'Packed ' + tray.name + '. Follow the signs or use the English route.'
                      )
                    }
                  >
                    Pack {tray.name} · {bill.earned} coins on delivery
                  </button>
                  <small>{sourceText(frontLot(tray))}</small>
                  <PriceNote bill={bill} />
                </div>
              );
            })
          )}
          {full && <small>Finish the other order or fit the handcart.</small>}
        </>
      )}
      <details className="counter-supplies">
        <summary>Shop with {v.name}</summary>
        <small>
          Three of each per day, at household prices. Use them in the kitchen or at a co-op.
        </small>
        {v.offers.map((name) => {
          const stock = 3 - (m.vendors[v.index + '/' + name] || 0),
            cost = groceryPrices[name];
          return (
            <div className="ts-row" key={name}>
              <span>
                {name} · {stock} left
              </span>
              <button
                disabled={h.coins < cost || stock < 1}
                onClick={() =>
                  run(
                    supplierPurchase(h, v.index, name),
                    'Bought ' + name + ' from ' + v.name + ' for ' + cost + ' coins.'
                  )
                }
              >
                Buy {name} · {cost}
              </button>
            </div>
          );
        })}
      </details>
    </section>
  );
}
export function OrderDesk({ h, first, vendors, run, premium, Tags, back }) {
  const order = first === 1 ? [vendors[1], vendors[0]] : vendors;
  const tomorrow = routeBoard(h.day + 1);
  return (
    <div className="counter-desk">
      <p>
        Load your own produce or cooking on a tray. Pack one portion here. Delivery pays the street
        price, the request and the journey.
      </p>
      <small>
        Unfinished parcels go back home overnight. Tomorrow · {tomorrow.produce} and{' '}
        {tomorrow.dish.toLowerCase()}.
      </small>
      {order.map((v) => (
        <Merchant key={v.index} {...{ h, v, run, premium, Tags, back }} />
      ))}
      <button onClick={() => back()}>Back to trays</button>
    </div>
  );
}
export function ShopFixtures({ h, run, waiting }) {
  const m = h.market,
    plan = nextFixtures(m);
  return (
    <div className="counter-desk">
      <div className="ts-quote">
        <strong>Community fittings · {m.service} service marks</strong>
        <p>
          Help at the neighbour price, meet a customer’s needs or complete a delivery. Each earns
          one mark. Retail purchases earn none.
        </p>
        <small>
          {plan.available
            ? 'Choose a fitting. The community covers its cost.'
            : plan.at
              ? 'Next fitting at ' + plan.at + ' marks.'
              : 'The shop has all four fittings.'}
        </small>
      </div>
      {fittings.map((f) => {
        const ready = m.fixtures.includes(f.id);
        return (
          <div className="ts-rule" key={f.id}>
            <div className="ts-row">
              <strong>{f.name}</strong>
              {ready ? (
                <span>Fitted</span>
              ) : (
                <button
                  disabled={!plan.available}
                  onClick={() =>
                    run(fitMarket(h, f.id), f.name + ' fitted. The whole lane can use it.')
                  }
                >
                  Fit {f.name.toLowerCase()}
                </button>
              )}
            </div>
            <small>{f.use}</small>
          </div>
        );
      })}
      <details>
        <summary>Customers still waiting · {waiting.length}</summary>
        {waiting.map((buyer, i) => (
          <div key={buyer.id} className="ts-rule">
            <strong>
              {buyer.name} · {lanes[buyer.lane]} Lane
            </strong>
            <small>
              First choice · {buyer.request.name}. Also likes {buyer.likes.join(' or ')}
              {buyer.dish ? ' or a dish' : ''}
            </small>
            {i > 0 && m.fixtures.includes('bench') && (
              <button
                onClick={() =>
                  run(inviteNext(h, buyer.id), buyer.name + ' is next. No one has lost their turn.')
                }
              >
                Invite {buyer.name} next
              </button>
            )}
          </div>
        ))}
      </details>
    </div>
  );
}
export function SalesBook({ market: m }) {
  return (
    <details>
      <summary>
        Account book · {m.sold} sales · {m.earned} coins
      </summary>
      <small>
        Six customer places and two deliveries per day. Your last 18 receipts stay here.
      </small>
      {m.records.map((r, i) => (
        <div className="ts-rule" key={i}>
          <div className="ts-row">
            <span>
              {toDate(r.day - 1)} · {neighbours[r.id].name}
            </span>
            <strong>
              {r.name} · {r.earned}
            </strong>
          </div>
          {r.origin && <small>{sourceText(r.origin)}</small>}
          <small>
            {r.vendor !== undefined ? 'Delivery' : 'Shop'}
            {r.service ? ' · Service mark' : ''}
          </small>
          <PriceNote bill={r} />
        </div>
      ))}
    </details>
  );
}
