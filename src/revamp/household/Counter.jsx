import { readPerks } from '../careers/links.js';
import { useEffect, useState, useRef } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { voiceFor, quiet, playWord, stopWord } from '../shell/sound.js';
import {
  customer,
  stock,
  reprice,
  ringUp,
  changeSign,
  signFor,
  isProduct,
  receiptFor,
  faceLot,
  queue,
  serveDirect,
  helpsCustomer,
  redemption,
  withdrawBatch,
  evaluate,
  marketDrafts,
  companies,
  quote,
  share,
  supply,
} from './market.js';
import { frontLot, pantryBatches, portions, sourceKey, sourceText } from './labels.js';
import { ShopWindow } from '../life/ShopWindow.jsx';
import { OrderDesk, SalesBook, ShopFixtures, PriceNote, BatchPicker } from '../life/ShopDesks.jsx';
import { routeBoard, localVendors, matchesRoute, nextFixtures } from '../life/stallCalendar.js';
import { neighbours, lanes } from '../town/town.js';
import './counter.css';

const label = (id) => marketDrafts[id] || WORDS[id];
const pool = [
  'tamr',
  'jazar',
  'qamh',
  'tamatim',
  'khubz',
  'daqiq',
  'asal',
  'fruitFig',
  'halib',
  'basal',
  'batatis',
  'adas',
  'ful',
  'tabaq',
  'salla',
];
function optionsFor(id, seed) {
  const offset = (Math.max(0, pool.indexOf(id)) * 3 + seed * 5) % pool.length;
  const options = [...pool.slice(offset), ...pool.slice(0, offset)]
    .filter((k) => k !== id)
    .slice(0, 2);
  options.splice((seed + pool.indexOf(id) * 2) % 3, 0, id);
  return options;
}
function Tags({ id, seed, onPick, back, direct, directLabel }) {
  const [help, show] = useState(false);
  const [miss, set] = useState('');
  useEffect(() => () => stopWord(), []);
  return (
    <div className="ts-quote counter-tags">
      <strong>Which tag means {label(id).en}?</strong>
      <div className="ts-actions">
        {optionsFor(id, seed).map((k) => {
          const w = label(k);
          return (
            <div key={k}>
              <button
                className="counter-word"
                onClick={() =>
                  k === id ? onPick(k) : set(w.tr + ' means ' + w.en + '. Try again.')
                }
              >
                <bdi lang="ar" dir="rtl">
                  {w.ar}
                </bdi>
                {help && (
                  <small>
                    {w.tr} · {w.en}
                  </small>
                )}
              </button>
              {!quiet() && !marketDrafts[k] && voiceFor(k, w.ar) && (
                <button
                  className="counter-voice"
                  aria-label={'Listen to ' + w.ar}
                  onClick={() => playWord(k, w.ar)}
                >
                  Hear
                </button>
              )}
            </div>
          );
        })}
      </div>
      {miss && <p role="status">{miss}</p>}
      <div className="ts-actions">
        <button onClick={() => show(!help)}>{help ? 'Hide help' : 'Help'}</button>
        {direct && <button onClick={direct}>{directLabel}</button>}
        <button onClick={back}>Back</button>
      </div>
    </div>
  );
}
const colours = ['Rose', 'Turquoise', 'Saffron', 'Indigo'];
function Sign({ h, commit }) {
  const [name, setName] = useState(h.market.name);
  const [colour, setColour] = useState(h.market.colour);
  return (
    <details>
      <summary>Paint your sign</summary>
      <div className="ts-actions">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={26}
          aria-label="Shop name"
        />
        <select
          aria-label="Sign colour"
          value={colour}
          onChange={(e) => setColour(Number(e.target.value))}
        >
          {colours.map((text, i) => (
            <option key={text} value={i}>
              {text}
            </option>
          ))}
        </select>
        <button
          disabled={!name.trim()}
          onClick={(e) => {
            commit(changeSign(h, name, colour));
            e.currentTarget.closest('details').open = false;
          }}
        >
          Hang sign
        </button>
      </div>
    </details>
  );
}
function Customer({ visitor, orders }) {
  return visitor ? (
    <div className="counter-buyer">
      <strong>{visitor.name}</strong> · {visitor.job} · {lanes[visitor.lane]} Lane
      <small>
        {visitor.request.line} · <strong>{visitor.request.name}</strong>
      </small>
      <small>
        Also likes {visitor.likes.join(' or ').toLowerCase()}
        {visitor.dish ? ' or a cooked dish' : ''}.{' '}
        {visitor.loyal ? 'Regular customer.' : 'Street price always welcome.'}
      </small>
      <small>
        {orders.season} favourites · {orders.produce} and {orders.dish.toLowerCase()}
      </small>
    </div>
  ) : (
    <p>All six served. Bring more stock or finish a local order before tomorrow.</p>
  );
}
function StockShelf({ h, goods, selected, choose, run, onActivity, focus }) {
  const [key, set] = useState('');
  const m = h.market;
  const batches = selected ? pantryBatches(h.farm, selected.kind, selected.name) : [];
  const lot = batches.find((p) => sourceKey(p) === key) || batches[0];
  const at = selected
    ? m.trays.findIndex((t) => t.kind === selected.kind && t.name === selected.name)
    : -1;
  const room = at !== -1 || m.trays.length < 6;
  const amount = Math.min(3, lot?.count || 0);
  const guest = customer(h);
  const groups = new Map();
  for (const good of goods) {
    const match = guest ? evaluate(good, guest) : {};
    const title = match.personal
      ? 'First choice'
      : match.favourite || match.dish || match.wanted
        ? 'Also welcome today'
        : good.kind === 'dishes'
          ? 'Prepared dishes'
          : 'Pantry';
    if (!groups.has(title)) groups.set(title, []);
    groups.get(title).push(good);
  }
  const option = (t) => (
    <option key={t.key} value={t.key}>
      {t.name} × {t.n}
    </option>
  );
  function load(n) {
    if (!lot) return;
    const next = stock(h, selected.kind, selected.name, 1, sourceKey(lot), n);
    if (run(next, selected.name + ' × ' + n + ' on display.'))
      focus(at === -1 ? m.trays.length : at);
  }
  return (
    <div className="counter-stock">
      <div className="ts-actions">
        {selected && (
          <>
            <select
              aria-label="Stock from home"
              value={selected.key}
              onChange={(e) => {
                choose(e.target.value);
                set('');
              }}
            >
              {['First choice', 'Also welcome today', 'Prepared dishes', 'Pantry'].map((title) =>
                groups.has(title) ? (
                  <optgroup key={title} label={title}>
                    {groups.get(title).map(option)}
                  </optgroup>
                ) : null
              )}
            </select>
            <button disabled={!room || !lot} onClick={() => load(1)}>
              Fill tray
            </button>
            {m.fixtures.includes('weigh') && amount > 1 && (
              <button disabled={!room} onClick={() => load(amount)}>
                Weigh {amount}
              </button>
            )}
          </>
        )}
        <button onClick={() => onActivity('homestead')}>Go home</button>
      </div>
      {selected ? (
        <BatchPicker title="Lot from home" {...{ batches }} selected={lot} onPick={set} />
      ) : (
        <small>Your shelves are empty. Bring a harvest or dish from home.</small>
      )}
      {!room && <small>Six trays full. Choose an existing product or take one back.</small>}
      {!m.trays.length && selected && (
        <small>Start with one tray of {selected.name}. Take it back any time.</small>
      )}
    </div>
  );
}
function Tray({ h, t, i, visitor, premium, run, serve, orders, vendors, focused, focus }) {
  const deal = evaluate(t, visitor),
    bill = receiptFor(t, premium, visitor),
    lot = frontLot(t);
  const destination = vendors.find(
    (v) =>
      !lot.bought &&
      matchesRoute(t, v) &&
      !h.market.delivered.includes(v.index) &&
      !h.market.shipments.some((s) => s.index === v.index)
  );
  const caption =
    visitor && !deal.available
      ? 'Try the street price for this visitor.'
      : lot.bought
        ? 'Retail stock · Returns up to its shop cost.'
        : deal.personal
          ? 'Their first choice.'
          : deal.wanted
            ? 'In season today.'
            : deal.favourite
              ? 'Customer favourite.'
              : deal.dish
                ? 'Asked for a prepared dish.'
                : '';
  return (
    <section className={'ts-rule counter-tray' + (focused ? ' counter-focus' : '')} data-shelf={i}>
      <div className="ts-row">
        <strong>
          {i + 1}. {t.name} × {t.count}
        </strong>
        <div className="ts-actions">
          <select
            value={t.rate}
            aria-label={'Price for ' + t.name}
            onChange={(e) => {
              focus(i);
              run(reprice(h, i, Number(e.target.value)), '');
            }}
          >
            {['Neighbour', 'Street', 'Special'].map((name, k) => (
              <option key={k} value={k}>
                {name} · {receiptFor({ ...t, rate: k }, premium, visitor).earned}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              run(stock(h, t.kind, t.name, -1), t.name + ' went back to the kitchen.');
              focus(-1);
            }}
          >
            Take back
          </button>
          <button disabled={!deal.available} onClick={() => serve(i)}>
            Serve · {bill.earned}
          </button>
        </div>
      </div>
      <BatchPicker
        title={'Front lot for ' + t.name}
        batches={portions(t)}
        selected={lot}
        onPick={(key) => {
          focus(i);
          run(faceLot(h, i, key), 'Moved that lot to the front.');
        }}
      />
      {(caption || (visitor && deal.available && helpsCustomer(t, visitor))) && (
        <small>
          {caption}
          {visitor && deal.available && helpsCustomer(t, visitor) ? ' Earns a service mark.' : ''}
        </small>
      )}
      <div className="ts-actions">
        <PriceNote bill={bill} />
        {destination && (
          <button onClick={() => orders(destination.index)}>Order for {destination.name}</button>
        )}
      </div>
    </section>
  );
}
export function Counter({ house, go, onActivity }) {
  const [premium] = useState(() => readPerks().shopPremium);
  const { book: h, commit } = house,
    m = h.market;
  const [slot, pick] = useState(null),
    [focus, highlight] = useState(-1);
  const [note, say] = useState(''),
    [product, choose] = useState(''),
    [desk, setDesk] = useState('Trays');
  const [first, select] = useState(0);
  const panel = useRef(null);
  const goods = ['dishes', 'crops'].flatMap((kind) =>
    Object.entries(h.farm[kind])
      .filter(([name, n]) => n > 0 && isProduct(kind, name))
      .map(([name, n]) => ({ name, n, kind, key: kind + '/' + name }))
  );
  const selected = goods.find((t) => t.key === product) || goods[0];
  const visitor = customer(h),
    item = m.trays[slot],
    vendors = localVendors(h.day);
  const waiting = queue(h),
    plan = nextFixtures(m);
  const bill = item && visitor ? receiptFor(item, premium, visitor) : null;
  function run(next, msg) {
    if (next === h) {
      say('That stock is unavailable. Choose another tray.');
      return false;
    }
    const good = commit(next);
    say(good ? msg : 'This visit cannot be saved. Your last save is unchanged.');
    return good;
  }
  function scroll(selector) {
    requestAnimationFrame(() =>
      panel.current
        ?.querySelector(selector)
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    );
  }
  function tab(next) {
    pick(null);
    setDesk(next);
    say('');
  }
  function seeTray(index) {
    tab('Trays');
    highlight(index);
    scroll('[data-shelf="' + index + '"]');
  }
  function orders(index) {
    tab('Local orders');
    select(index);
    scroll('[data-merchant="' + index + '"]');
  }
  function loadFor(vendor) {
    tab('Trays');
    if (!vendor) return;
    const found = goods.find(
      (g) => matchesRoute(g, vendor) && pantryBatches(h.farm, g.kind, g.name).some((p) => !p.bought)
    );
    if (found) {
      choose(found.key);
      say('Choose Fill tray to offer ' + found.name + ' to ' + vendor.name + '.');
      scroll('.counter-stock');
      return;
    }
    const matching = m.trays.findIndex(
      (t) => matchesRoute(t, vendor) && portions(t).some((p) => !p.bought)
    );
    if (matching >= 0) {
      seeTray(matching);
      say('Choose a home-grown lot from the tray.');
    } else
      say(
        'Bring ' +
          vendor.need.toLowerCase() +
          ' from home for ' +
          vendor.name +
          '. The request stays open today.'
      );
  }
  function finish(word, skip = false) {
    const next = skip ? serveDirect(h, slot, premium) : ringUp(h, slot, word, premium);
    if (
      run(
        next,
        visitor.name +
          ' took the ' +
          item.name +
          ' for ' +
          bill.earned +
          ' coins.' +
          (item.rate === 0 && !frontLot(item).bought
            ? ' A friendship point for the neighbour price.'
            : '') +
          (next.market.service > m.service ? ' One service mark.' : '')
      )
    ) {
      pick(null);
      highlight(-1);
    }
  }
  return (
    <div ref={panel} className="counter-home">
      <div className={'counter-sign shade-' + m.colour}>
        <strong dir="auto">{m.name}</strong>
        <span>
          {m.served} of 6 served · {m.service} marks
        </span>
      </div>
      <ShopWindow {...{ h, waiting, vendors, focus }} tray={seeTray} visit={orders} />
      <div className="counter-tabs">
        {['Trays', 'Local orders', 'Fittings'].map((title, i) => (
          <button key={title} aria-pressed={desk === title} onClick={() => tab(title)}>
            {title}
            {i === 1 && m.shipments.length
              ? ' · ' + m.shipments.length
              : i === 2 && plan.available
                ? ' · ' + plan.available
                : ''}
          </button>
        ))}
      </div>
      {note && (
        <p role="status" className="ts-quote">
          {note}
        </p>
      )}
      {m.returns.length > 0 && <small>Returned overnight · {m.returns.join(' · ')}</small>}
      {desk === 'Local orders' ? (
        <OrderDesk {...{ h, vendors, first, run, premium, Tags }} back={loadFor} />
      ) : desk === 'Fittings' ? (
        <ShopFixtures {...{ h, run, waiting }} />
      ) : (
        <>
          <Customer visitor={visitor} orders={routeBoard(h.day)} />
          {!!premium && <small>Market training adds {premium} coins on eligible goods.</small>}
          {item && visitor ? (
            <div className="counter-pay">
              <strong>
                {item.name} · {bill.earned} coins
              </strong>
              <small>{sourceText(frontLot(item))}</small>
              <Tags
                key={m.sold}
                id={signFor(item)}
                seed={h.day * 3 + m.sold}
                onPick={finish}
                direct={() => finish(null, true)}
                directLabel="Complete sale in English"
                back={() => pick(null)}
              />
            </div>
          ) : (
            <>
              <StockShelf {...{ h, goods, selected, choose, run, onActivity }} focus={highlight} />
              {m.trays.map((t, i) => (
                <Tray
                  key={t.kind + t.name}
                  {...{ h, t, i, visitor, premium, run, orders, vendors }}
                  focused={focus === i}
                  focus={highlight}
                  serve={(index) => {
                    say('');
                    highlight(index);
                    pick(index);
                    scroll('.counter-pay');
                  }}
                />
              ))}
              <Sign {...{ h, commit }} />
              <SalesBook market={m} />
              <div className="ts-row">
                <button onClick={() => go('Exchange')}>Visit the co-ops</button>
                <button onClick={() => go('Brass scales')}>Brass scales</button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
function History({ prices }) {
  const high = Math.max(...prices);
  return (
    <div className="counter-history" aria-label={'Daily prices in coins, ' + prices.join(', ')}>
      {prices.map((v, i) => (
        <div key={i} style={{ height: Math.round((v / high) * 90) + '%' }}>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );
}

export function Exchange({ house, onActivity, go }) {
  const { book: h, commit } = house;
  const [selected, set] = useState(companies[0].id);
  const [packing, pack] = useState(false);
  const [batch, select] = useState('');
  const c = companies.find((r) => r.id === selected);
  const { id } = c;
  const owned = h.market.shares[id] || 0;
  const load = h.market.work[id] || 0;
  const n = h.farm.crops[c.in] || 0;
  const today = quote(h, id);
  const contributions = h.market.deposits[id] || [];
  const operator = neighbours[20 * (companies.indexOf(c) + 1) + 2];
  const lots = pantryBatches(h.farm, 'crops', c.in),
    chosen = lots.find((v) => sourceKey(v) === batch) || lots[0];
  const send = (word) => {
    commit(supply(h, id, word, chosen ? sourceKey(chosen) : ''));
    pack(false);
  };
  const series = [today, ...h.market.closes.map((r) => r[id]).filter(Number.isSafeInteger)]
    .slice(0, 7)
    .reverse();
  return (
    <>
      <div className="ts-row">
        <h3>Village share exchange</h3>
        <button onClick={() => go('Brass scales', { item: c.out })}>
          {h.market.scales.work ? 'Finish weighing' : 'Jobs for ' + c.out}
        </button>
      </div>
      {h.market.kept.length > 0 && (
        <div className="ts-quote">
          Delivered to your pantry this morning ·{' '}
          {h.market.kept.map((r) => r.count + ' ' + r.item).join(' · ')}
          {h.market.kept.map((r, i) =>
            r.sources?.length ? (
              <small key={i}>
                {r.item} · {r.sources.map(sourceText).join(' · ')}
              </small>
            ) : null
          )}
        </div>
      )}
      <div className="counter-firms">
        {companies.map((f) => (
          <button
            key={f.id}
            aria-pressed={id === f.id}
            onClick={() => {
              set(f.id);
              pack(false);
              select('');
            }}
          >
            {f.name}
            <small>
              {quote(h, f.id)} coins · {h.market.shares[f.id] || 0} held
            </small>
          </button>
        ))}
      </div>
      <div className="ts-row">
        <strong>
          {c.name} · {operator.name}
        </strong>
        <span>
          {owned} of 3 shares · Join today for {today} coins each
        </span>
      </div>
      <History prices={series} />
      <small>
        Daily joining cost, oldest first. Orders, the harvest season and completed batches set
        tomorrow’s contribution. Redeem a share for exactly what you put in.
      </small>
      <p>{c.line}</p>
      {!!owned && (
        <small>
          Contributions held · {contributions.join(' · ')} coins. The newest comes back first.
        </small>
      )}
      <div className="ts-actions">
        <button
          disabled={h.coins < today || owned >= 3 || !!load}
          onClick={() => commit(share(h, id, 1))}
        >
          Buy a share · {today}
        </button>
        <button disabled={!owned || !!load} onClick={() => commit(share(h, id, -1))}>
          Sell a share · {redemption(h, id) || today}
        </button>
      </div>
      <p>
        One share lets you send one {c.in} per day. Each batch brings two {c.out} tomorrow. Only the
        work earns goods.
      </p>
      <div className="ts-row">
        <strong>
          {n} {c.in} at home
        </strong>
        <span>
          {load} of {owned} batches sent
        </span>
      </div>
      {chosen && (
        <BatchPicker
          title="Batch from home"
          batches={lots}
          selected={chosen}
          onPick={(k) => {
            select(k);
            pack(false);
          }}
        />
      )}
      {packing ? (
        <Tags
          key={id}
          id={c.word}
          seed={h.day + owned + load}
          onPick={send}
          direct={() => send(c.word)}
          directLabel="Send in English"
          back={() => pack(false)}
        />
      ) : (
        <div className="ts-actions">
          <button disabled={!n || load >= owned} onClick={() => pack(true)}>
            Send {c.in}
          </button>
          <button onClick={() => onActivity('homestead')}>Go home</button>
        </div>
      )}
      {load > 0 && (
        <div className="ts-quote">
          <p>Shares are held here until delivery. You can bring an unfinished batch home.</p>
          <small>{h.market.supplies[id].map(sourceText).join(' · ')}</small>
          <button
            onClick={() => {
              commit(withdrawBatch(h, id));
              pack(false);
            }}
          >
            Cancel last batch
          </button>
        </div>
      )}
    </>
  );
}
