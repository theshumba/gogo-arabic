import { readPerks } from '../careers/links.js';
import { useEffect, useState } from 'react';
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
  priceTag,
  evaluate,
  marketDrafts,
  companies,
  quote,
  share,
  supply,
} from './market.js';
import { neighbours, toDate, lanes } from '../town/town.js';
import Street from '../town/Street.jsx';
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
  const offset = (pool.indexOf(id) * 3 + seed * 5) % pool.length;
  const options = [...pool.slice(offset), ...pool.slice(0, offset)]
    .filter((k) => k !== id)
    .slice(0, 2);
  options.splice((seed + pool.indexOf(id) * 2) % 3, 0, id);
  return options;
}
function Tags({ id, seed, onPick, back }) {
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
export function Counter({ house, go, onActivity }) {
  const [premium] = useState(() => readPerks().shopPremium);
  const { book: h, commit } = house;
  const { market: m } = h;
  const [slot, pick] = useState(null);
  const [note, say] = useState('');
  const [product, choose] = useState('');
  const goods = ['dishes', 'crops'].flatMap((kind) =>
    Object.entries(h.farm[kind])
      .filter(([name, n]) => n > 0 && isProduct(kind, name))
      .map(([name, n]) => ({ name, n, kind, key: kind + '/' + name }))
  );
  const selected = goods.find((t) => t.key === product) || goods[0];
  const visitor = customer(h);
  const item = m.trays[slot];
  const stocked =
    selected && m.trays.some((t) => t.kind === selected.kind && t.name === selected.name);
  return (
    <>
      <div className={'counter-sign shade-' + m.colour}>
        <strong dir="auto">{m.name}</strong>
        <span>{m.served} of 6 served</span>
      </div>
      {visitor && (
        <div className="counter-street">
          <Street s={{ ...h.town, id: visitor.id }} />
        </div>
      )}
      {visitor ? (
        <div>
          <strong>{visitor.name}</strong> · {visitor.job} · {lanes[visitor.lane]} Lane
          <p>
            Looking for {visitor.likes.join(' or ').toLowerCase()}
            {visitor.dish ? ' or a cooked dish' : ''}.{' '}
            {visitor.loyal
              ? 'A friend will pay your top price.'
              : 'Every visitor accepts the middle price.'}
          </p>
        </div>
      ) : (
        <p>The shutters are down. Six neighbours will call again tomorrow.</p>
      )}
      {!!premium && <p>Market training adds {premium} coins to each sale.</p>}
      {note && (
        <p className="ts-quote" role="status">
          {note}
        </p>
      )}
      {item && visitor ? (
        <Tags
          key={m.sold}
          id={signFor(item)}
          seed={h.day * 3 + m.sold}
          onPick={(k) => {
            const amount = priceTag(item, premium);
            commit(ringUp(h, slot, k, premium));
            pick(null);
            say(
              visitor.name +
                ' took the ' +
                item.name +
                ' for ' +
                amount +
                ' coins.' +
                (item.rate === 0 ? ' A friendship point for the neighbour price.' : '')
            );
          }}
          back={() => pick(null)}
        />
      ) : (
        <>
          <div className="ts-actions">
            {selected && (
              <>
                <select
                  aria-label="Stock from home"
                  value={selected.key}
                  onChange={(e) => choose(e.target.value)}
                >
                  {goods.map((t) => (
                    <option key={t.key} value={t.key}>
                      {t.name} × {t.n}
                    </option>
                  ))}
                </select>
                <button
                  disabled={m.trays.length === 6 && !stocked}
                  onClick={() => {
                    commit(stock(h, selected.kind, selected.name));
                    say(selected.name + ' is on display.');
                  }}
                >
                  Fill tray
                </button>
              </>
            )}
            <button onClick={() => onActivity('homestead')}>Go home</button>
          </div>
          {!selected && <p>Your shelves are empty. Bring a harvest or dish from home.</p>}
          {!m.trays.length && selected && (
            <p>Start with one tray of {selected.name}. You can take it back any time.</p>
          )}
          {m.trays.map((t, i) => {
            const deal = evaluate(t, visitor);
            return (
              <div key={t.kind + t.name} className="ts-rule">
                <div className="ts-row">
                  <strong>
                    {t.name} × {t.count}
                  </strong>
                  <div className="ts-actions">
                    <select
                      value={t.rate}
                      aria-label={'Price for ' + t.name}
                      onChange={(e) => commit(reprice(h, i, Number(e.target.value)))}
                    >
                      {['Neighbour', 'Street', 'Special'].map((name, k) => (
                        <option key={k} value={k}>
                          {name} · {priceTag({ ...t, rate: k }, premium)}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => {
                        commit(stock(h, t.kind, t.name, -1));
                        say(t.name + ' went back to the kitchen.');
                      }}
                    >
                      Take back
                    </button>
                    <button
                      disabled={!deal.available}
                      onClick={() => {
                        say('');
                        pick(i);
                      }}
                    >
                      Serve · {priceTag(t, premium)}
                    </button>
                  </div>
                </div>
                {visitor && !deal.available && (
                  <small>Try the street price for this visitor.</small>
                )}
              </div>
            );
          })}
          <Sign h={h} commit={commit} />
          <details>
            <summary>
              Account book · {m.sold} sales · {m.earned} coins
            </summary>
            <small>
              Six trays. Six customers per day. The neighbour price earns friendship. Special prices
              suit favourite goods.
            </small>
            {m.records.map((r, i) => (
              <div className="ts-row ts-rule" key={i}>
                <span>
                  {toDate(r.day - 1)} · {neighbours[r.id].name}
                </span>
                <strong>
                  {r.name} · {r.earned}
                </strong>
              </div>
            ))}
          </details>
          <button onClick={() => go('Exchange')}>Visit the co-ops</button>
        </>
      )}
    </>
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

export function Exchange({ house, onActivity }) {
  const { book: h, commit } = house;
  const [selected, set] = useState(companies[0].id);
  const [packing, pack] = useState(false);
  const c = companies.find((r) => r.id === selected);
  const { id } = c;
  const owned = h.market.shares[id] || 0;
  const load = h.market.work[id] || 0;
  const n = h.farm.crops[c.in] || 0;
  const today = quote(h, id);
  const series = [today, ...h.market.closes.map((r) => r[id]).filter(Number.isSafeInteger)]
    .slice(0, 7)
    .reverse();
  return (
    <>
      <h3>Village share exchange</h3>
      {h.market.kept.length > 0 && (
        <div className="ts-quote">
          Delivered to your pantry this morning ·{' '}
          {h.market.kept.map((r) => r.count + ' ' + r.item).join(' · ')}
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
        <strong>{c.name}</strong>
        <span>
          {owned} of 3 shares · {today} coins each
        </span>
      </div>
      <History prices={series} />
      <small>
        Daily price, oldest first. Local orders, harvest season and completed batches set the next
        price. It can fall.
      </small>
      <p>{c.line}</p>
      <div className="ts-actions">
        <button
          disabled={h.coins < today || owned >= 3 || !!load}
          onClick={() => commit(share(h, id, 1))}
        >
          Buy a share · {today}
        </button>
        <button disabled={!owned || !!load} onClick={() => commit(share(h, id, -1))}>
          Sell a share · {today}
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
      {packing ? (
        <Tags
          key={id}
          id={c.word}
          seed={h.day + owned + load}
          onPick={(word) => {
            commit(supply(h, id, word));
            pack(false);
          }}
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
      {load > 0 && <p>Shares are held here until the morning delivery.</p>}
    </>
  );
}
