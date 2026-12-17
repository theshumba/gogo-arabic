import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { useHousehold } from '../household/useHousehold.js';
import Balance from '../household/scales/Balance.jsx';
import { callback as laneMessage } from '../household/scales/returning.js';
import { Counter, Exchange } from '../household/Counter.jsx';
import {
  neighbours,
  lanes,
  times,
  spots,
  toDate,
  fairs,
  place,
  wares,
  prices,
  trade,
  visit,
  order,
  serve,
  nextDay,
} from './town.js';
import Street from './Street.jsx';
import Conversation from './table/Conversation.jsx';
import { draft } from './table/shared.js';
import { desk, openPages, page } from './table/table.js';
import { Orders } from './Orders.jsx';
import Workroom from './Workroom.jsx';
import { RoomLink, Schedule } from './RoomNotes.jsx';
import { greeting, planFor } from './conversation.js';
import { Calendar, FairNotice } from './Calendar.jsx';
import { studioList, studioStory } from './resident.js';
import Pairs from './Pairs.jsx';
import './town.css';
import Walk from './Walk.jsx';
import { Pin, Birthday, Post, Invitation, Project, FamilyBook, selectStreet } from './Journal.jsx';
import { links, bond, give, savedPins, stage, mailDue } from './society.js';

function Label({ i }) {
  const word = WORDS[wares[i]];
  return (
    <span>
      <bdi dir="rtl" lang="ar">
        {word.ar}
      </bdi>{' '}
      {word.tr} · {word.en}
    </span>
  );
}

function Directory({ s, update, go }) {
  const [q, search] = useState('');
  const [filter, setFilter] = useState('This lane');
  const p = neighbours[s.id];
  const pins = new Set(savedPins(s));
  const ready = new Set(openPages(s).due);
  const visible = neighbours.filter((n) => {
    if (
      q &&
      !n.name.toLowerCase().includes(q.toLowerCase()) &&
      !n.job.toLowerCase().includes(q.toLowerCase())
    )
      return false;
    switch (filter) {
      case 'This lane':
        return p.lane === n.lane;
      case 'Birthdays':
        return n.birthday === s.day % 28;
      case 'Met':
        return Number.isInteger(s.friends[n.id]?.talk);
      case 'Conversations':
        return page(s, n.id).asked != null;
      case 'Waiting at a table':
        return ready.has(n.id);
      case 'Pinned':
        return pins.has(n.id);
      case 'Open requests':
        return ['carry', 'tomorrow'].includes(stage(s, n.id));
      case 'New replies': {
        const story = studioStory(s, n.id);
        return mailDue(s, n.id) || stage(s, n.id) === 'reply' || (story.reply && !story.read);
      }
      case 'Friends':
        return s.friends[n.id]?.points >= 5;
      default:
        return true;
    }
  });
  return (
    <>
      <div className="ts-row">
        <select
          aria-label="Choose lane"
          value={p.lane}
          onChange={(e) => {
            update({ ...s, id: Number(e.target.value) * 20 });
            setFilter('This lane');
            search('');
          }}
        >
          {lanes.map((lane, i) => (
            <option value={i} key={lane}>
              {lane} Lane
            </option>
          ))}
        </select>
        <select aria-label="Show" value={filter} onChange={(e) => setFilter(e.target.value)}>
          {[
            'This lane',
            'All',
            'Birthdays',
            'Met',
            'Pinned',
            'Conversations',
            'Waiting at a table',
            'Open requests',
            'New replies',
            'Friends',
          ].map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </div>
      <div className="ts-row">
        <input
          placeholder="Name or work"
          aria-label="Find a neighbour"
          value={q}
          onChange={(e) => {
            search(e.target.value);
            setFilter('All');
          }}
        />
        <span>
          {visible.length} of {neighbours.length}
        </span>
      </div>
      <div className="ts-list">
        {visible.map((n) => (
          <div key={n.id} className="ts-row ts-rule">
            <div>
              <strong>{n.name}</strong> · {n.job}
              <small>
                {lanes[n.lane]} Lane · {spots[place(n.id, s.day, s.period)]} ·{' '}
                {s.friends[n.id]?.points || 0}/20
              </small>
              <small>{planFor(s, n.id, s.period)}</small>
            </div>
            <button
              onClick={() => {
                if (['Conversations', 'Waiting at a table'].includes(filter)) {
                  update(visit({ ...s, id: n.id }));
                  go('Conversation');
                } else {
                  update({ ...s, id: n.id });
                  go('Visit');
                }
              }}
            >
              Visit
            </button>
          </div>
        ))}
        {!visible.length && <p>Try another name or choose All.</p>}
      </div>
    </>
  );
}

function Visit({ s, update, go, house }) {
  const fromShop = laneMessage(s, house.book.market.scales);
  const p = neighbours[s.id],
    info = s.friends[p.id] || {};
  const today = p.birthday === s.day % 28;
  const here = spots[place(p.id, s.day, s.period)];
  const due = openPages(s).due;
  const writing = draft(s);
  const [note, say] = useState('');
  const met = info.talk === s.day,
    given = info.gift === s.day;
  const points = info.points || 0;
  const design = s.designs[p.lane] || {};
  function decorate(id, value) {
    update({ ...s, designs: { ...s.designs, [p.lane]: { ...design, [id]: Number(value) } } });
  }
  return (
    <>
      <div className="ts-row">
        <strong>
          {lanes[p.lane]} Lane · {here}
        </strong>
        <div className="ts-actions">
          <button
            onClick={() => {
              update(selectStreet(s, p.id));
              go('Walk');
            }}
          >
            Walk this lane
          </button>
          <button onClick={() => go('Photo')}>Photo mode</button>
        </div>
      </div>
      <Street
        s={s}
        choose={(id) => {
          say('');
          update({ ...s, id });
        }}
      />
      <div className="ts-row">
        <button
          aria-label="Previous neighbour"
          onClick={() => {
            say('');
            update({ ...s, id: (s.id + 499) % 500 });
          }}
        >
          Prev
        </button>
        <strong>
          {p.name} · {p.job}
        </strong>
        <button
          aria-label="Next neighbour"
          onClick={() => {
            say('');
            update({ ...s, id: (s.id + 1) % 500 });
          }}
        >
          Next
        </button>
      </div>
      {fromShop && (
        <div className="ts-quote">
          <p>{fromShop}</p>
          <button onClick={() => go('Brass scales', { lane: p.lane })}>
            Work in {lanes[p.lane]} Lane
          </button>
        </div>
      )}
      <p className="ts-quote" role="status">
        {note ||
          (given
            ? '“I set your gift by the door so I wouldn’t forget to take it home.”'
            : met
              ? '“' + greeting(s, p.id) + '”'
              : points > 0
                ? '“Come in! I was hoping to see you again.”'
                : 'Say hello. Tap another neighbour in the street to visit them.')}
      </p>
      <div className="ts-row">
        <button
          disabled={met}
          onClick={() => {
            update(visit(s));
            say(
              '“' +
                (info.gift != null && !given ? 'I remember what you brought me. ' : '') +
                greeting(s, p.id) +
                '”'
            );
          }}
        >
          {met ? 'Spoken today' : 'Say hello'}
        </button>
        <span>
          {bond(s, p.id)} · {points}/20
        </span>
        <Pin s={s} id={p.id} update={update} />
      </div>
      <div className="ts-row">
        <button
          onClick={() => {
            update(visit(s));
            go('Conversation');
          }}
        >
          Sit and talk
        </button>
        <span>{desk(s).prompt}</span>
        {writing && (
          <button
            onClick={() => {
              const id = writing.stage === 'call' ? writing.partner : writing.editor;
              update(visit({ ...s, id }));
              go('Conversation', writing.stage === 'call' ? null : 3);
            }}
          >
            Continue the shared page
          </button>
        )}
        {due.length > 0 && (
          <button
            onClick={() => {
              update(visit({ ...s, id: due[0] }));
              go('Conversation');
            }}
          >
            Waiting at a table · {due.length}
          </button>
        )}
      </div>
      <RoomLink s={s} go={go} />
      <Project s={s} id={p.id} update={update} go={go} />
      <Birthday s={s} id={p.id} update={update} />
      <p>
        Favourite gift · <Label i={p.like} /> · {s.inventory[p.like]} in bag
      </p>
      <div className="ts-row">
        <button
          disabled={given}
          onClick={() => {
            if (!s.inventory[p.like]) return go('Market');
            update(give(s));
            say('“You remembered my favourite. Thank you!”');
          }}
        >
          {given ? 'Gift given' : s.inventory[p.like] ? 'Give gift' : 'Find at market'}
        </button>
        <span>
          {today ? 'Birthday today · double gift points' : 'Birthday · ' + toDate(p.birthday)}
        </span>
      </div>
      <Schedule {...{ s, go, update }} />
      <Invitation s={s} id={p.id} update={update} go={go} />
      {Number.isInteger(info.talk) && (
        <details>
          <summary>{p.name.split(' ')[1]} family story</summary>
          <FamilyBook s={s} update={update} go={go} single />
        </details>
      )}
      <details>
        <summary>Decorate {lanes[p.lane]} Lane</summary>
        <div className="ts-row">
          <label>
            Frontage{' '}
            <select
              value={design.style ?? p.lane % 3}
              onChange={(e) => decorate('style', e.target.value)}
            >
              {['Blue tiles', 'Arches', 'Towers'].map((t, i) => (
                <option key={t} value={i}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label>
            Border{' '}
            <select
              value={design.trim ?? p.lane % 3}
              onChange={(e) => decorate('trim', e.target.value)}
            >
              {['Flowers', 'Pots', 'Dates'].map((t, i) => (
                <option key={t} value={i}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
      </details>
    </>
  );
}

function Market({ s, update, go, house }) {
  const p = neighbours[s.id];
  const [message, say] = useState('');
  const items = [p.like, ...wares.map((_, i) => i).filter((i) => p.like !== i)];
  return (
    <>
      <div className="ts-row ts-quote">
        <span>
          {house.book.market.scales.work
            ? 'The packet is still here.'
            : 'Weigh a packet and earn a wage.'}
        </span>
        <button onClick={() => go('Brass scales')}>Brass scales</button>
      </div>
      <p>Buy or sell for the same price. Serve at the fair to earn more.</p>
      <div className="ts-row">
        <button onClick={() => go('Orders')}>Neighbour orders</button>
        <button onClick={() => go('Visit')}>Visit {p.name}</button>
        <span role="status">{message}</span>
      </div>
      {items.map((i) => (
        <div key={i} className="ts-row ts-rule">
          <div>
            <Label i={i} />
            <small>
              {s.inventory[i]} in bag {p.like === i ? '· Favourite' : ''}
            </small>
          </div>
          <div className="ts-actions">
            {[true, false].map((buy) => (
              <button
                key={String(buy)}
                disabled={buy ? s.coins < prices[i] : !s.inventory[i]}
                onClick={() => {
                  update(trade(s, i, buy));
                  say((buy ? 'Bought ' : 'Sold ') + WORDS[wares[i]].en + '.');
                }}
              >
                {buy ? 'Buy' : 'Sell'} · {prices[i]}
              </button>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function Fair({ s, update, go }) {
  const [note, say] = useState('');
  const [hint, reveal] = useState(false);
  const season = Math.floor(s.day / 7) % 4;
  const [cards, showCards] = useState(false);
  const item = order(s);
  const word = WORDS[wares[item]];
  return (
    <>
      <div className="ts-row">
        <h3>{fairs[season]}</h3>
        <div className="ts-actions">
          <button aria-pressed={!cards} onClick={() => showCards(false)}>
            Your stall
          </button>
          <button aria-pressed={cards} onClick={() => showCards(true)}>
            Card pairs
          </button>
        </div>
      </div>
      <FairNotice {...{ s, go }} />
      {cards ? (
        <Pairs s={s} update={update} />
      ) : (
        <>
          <p>
            Match each order to the right basket. The guild provides the goods and pays two coins
            per order.
          </p>
          <p>
            {s.score}/5 served · {s.stamps.length}/4 seasonal stamps
          </p>
          {s.score === 5 ? (
            <p className="ts-quote">Stall closed. Your stamp is in the book. Come back tomorrow.</p>
          ) : (
            <>
              <div className="ts-row ts-quote">
                <strong>Order {s.score + 1}</strong>
                {season % 2 ? (
                  <strong>{word.en}</strong>
                ) : (
                  <bdi dir="rtl" lang="ar">
                    {word.ar}
                  </bdi>
                )}
                <button onClick={() => reveal(!hint)}>Help</button>
              </div>
              {hint && <Label i={item} />}
              <div className="ts-wares">
                {wares.map((id, i) => (
                  <button
                    key={id}
                    onClick={() => {
                      const next = serve(s, i);
                      if (next === s) {
                        say(WORDS[id].tr + ' means ' + WORDS[id].en + '. Try again.');
                        return;
                      }
                      update(next);
                      say('Served ' + word.en + '. Earned 2 coins.');
                      reveal(false);
                    }}
                  >
                    {season % 2 ? (
                      <bdi dir="rtl" lang="ar">
                        {WORDS[id].ar}
                      </bdi>
                    ) : (
                      WORDS[id].en
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
          <p role="status">{note}</p>
        </>
      )}
      <h3>Stamp book</h3>
      <small>
        Each season lasts seven town days. Serve five orders in one day to collect its stamp.
      </small>
      <div className="ts-wares">
        {fairs.map((name, i) => (
          <span key={name} className={s.stamps.includes(i) ? 'ts-quote' : ''}>
            {name} · {s.stamps.includes(i) ? 'Collected' : 'Open'}
          </span>
        ))}
      </div>
    </>
  );
}

const tabs = {
  Visit,
  Walk,
  Neighbours: Directory,
  Post,
  Market,
  Fair,
  'My shop': Counter,
  Exchange,
};
export default function Town({ onClose, sound, onActivity, entry, onSection }) {
  const house = useHousehold(),
    s = house.book.town;
  const [tab, change] = useState(() =>
    Object.hasOwn(tabs, entry) || entry === 'Brass scales' ? entry : 'Visit'
  );
  const [bench, initialVisit] = useState(null);
  const atScale = tab === 'Brass scales';
  const book = useRef(null);
  const speaking = tab === 'Conversation';
  const [tray, seat] = useState(null);
  const inside = speaking || tab === 'Workroom' || tab === 'Trail';
  const Current = atScale
    ? Balance
    : tab === 'Calendar'
      ? Calendar
      : tab === 'Orders'
        ? Orders
        : tabs[tab];
  const post = links(s);
  const count =
    post.reply.length +
    post.letters.length +
    studioList(s).filter((id) => {
      const note = studioStory(s, id);
      return note.reply && !note.read;
    }).length;
  const pageKey = [
    s.day,
    tab,
    inside
      ? s.period + '/' + s.id
      : tab === 'Walk'
        ? s.period + '/' + neighbours[s.id].lane
        : tab === 'Visit'
          ? s.id
          : '',
  ].join('-');
  function update(next) {
    house.change('town', next);
  }
  function go(next, initial = null) {
    if (next === 'Conversation') seat(initial);
    if (next === 'Brass scales') initialVisit(initial);
    change(next);
    onSection?.(
      next === 'Calendar'
        ? 'Fair'
        : next === 'Orders'
          ? 'Market'
          : next === 'Workroom' || next === 'Trail' || next === 'Conversation'
            ? 'Visit'
            : next
    );
    book.current.scrollTop = 0;
    sound?.shot('page');
  }
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [onClose]);
  return (
    <section role="dialog" aria-modal="true" aria-label="Town square" className="ts">
      <div
        className={'ts-book' + (tab === 'Walk' || inside || atScale ? ' ts-wide' : '')}
        ref={book}
      >
        {!inside && (
          <header className="ts-row">
            <h2>Town square</h2>
            <button onClick={onClose}>Back to game</button>
          </header>
        )}
        {house.warning && <p role="alert">{house.warning}</p>}
        {speaking ? (
          <Conversation key={pageKey} initial={tray} {...{ s, update, go }} />
        ) : inside ? (
          <Workroom key={pageKey} {...{ s, update, go }} secret={tab === 'Trail'} />
        ) : tab === 'Photo' ? (
          <>
            <Street s={s} photo />
            <div className="ts-row">
              <button onClick={() => go('Visit')}>Leave photo mode</button>
              <select
                aria-label="Light"
                value={s.period}
                onChange={(e) => update({ ...s, period: Number(e.target.value) })}
              >
                {times.map((t, i) => (
                  <option key={t} value={i}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <>
            <div className="ts-row">
              <strong>
                {toDate(s.day)} · {s.coins} coins
              </strong>
              <div className="ts-actions">
                <button onClick={() => update({ ...s, period: (s.period + 1) % 3 })}>
                  {times[s.period]} ›
                </button>
                <button onClick={() => update(nextDay(s))}>Next day</button>
              </div>
            </div>
            <nav>
              {Object.keys(tabs).map((t) => (
                <button
                  key={t}
                  aria-label={t}
                  aria-pressed={
                    tab === t ||
                    ((tab === 'Orders' || atScale) && t === 'Market') ||
                    (tab === 'Calendar' && t === 'Fair')
                  }
                  onClick={() => {
                    if (t === 'Walk' && tab !== 'Walk') update(selectStreet(s, s.id));
                    go(t);
                  }}
                >
                  {t}
                  {t === 'Post' && count > 0 ? ' · ' + count : ''}
                </button>
              ))}
            </nav>
            <Current
              key={pageKey}
              s={s}
              update={update}
              go={go}
              house={house}
              bench={bench}
              onActivity={onActivity}
            />
          </>
        )}
      </div>
    </section>
  );
}
