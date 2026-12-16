import { useState, useEffect, useRef } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { greeting } from '../town/conversation.js';
import { neighbours, lanes } from '../town/town.js';
import { quiet, playWord } from '../shell/sound.js';
import { Tabs, Pick, Pages, Search, Thumbnail, PieceTile, matches } from './Common.jsx';
import { findPiece, designFor, finishes, sites } from './catalog.js';
import { loadArt } from './paint.js';
import { supports } from './suites.js';
import { describe } from './workshop.js';
import {
  amenity,
  surfaces,
  landmarks,
  stopsFor,
  awnings,
  borders,
  porchSides,
} from './streetMap.js';
import {
  parcelAt,
  jobAt,
  homeWord,
  labelsFor,
  gardenAt,
  kitPiece,
  outsideKit,
} from './streetWork.js';
import { helpBook } from './annex.js';
import './streets.css';

export function Vocabulary({ id }) {
  const [failed, mark] = useState(null),
    w = WORDS[id];
  if (!w) return null;
  return (
    <div className="hs-word">
      <bdi dir="rtl" lang="ar">
        {w.ar}
      </bdi>
      <span>
        {w.tr} · {w.en}
      </span>
      {!quiet() && failed !== id && (
        <button
          onClick={async () => {
            if (!(await playWord(id, w.ar))) mark(id);
          }}
        >
          Hear
        </button>
      )}
    </div>
  );
}
function Labels({ order, day, act }) {
  const [chosen, reveal] = useState(null);
  const options = labelsFor(order.word, day + order.origin.i);
  const word = WORDS[order.word];
  return (
    <>
      <p>Which label means {word.en}?</p>
      <div className="hs-row hs-word-choices">
        {options.map((id) => (
          <button
            key={id}
            onClick={() => {
              if (id === order.word) act({ type: 'collectParcel', name: id });
              else reveal(id);
            }}
          >
            <bdi lang="ar" dir="rtl">
              {WORDS[id].ar}
            </bdi>
          </button>
        ))}
      </div>
      {chosen && (
        <>
          <Vocabulary id={chosen} />
          <small>{chosen === order.word ? 'Choose this label above.' : 'Try another label.'}</small>
        </>
      )}
      {chosen !== order.word && <button onClick={() => reveal(order.word)}>Show the word</button>}
    </>
  );
}
function Route({ farm, place, index, act, goTo, navigate, busy, order }) {
  const job = jobAt(farm, place, index);
  if (order) {
    const there = place === order.stop.place;
    return (
      <div className="hs-form hs-ticket">
        <strong>
          {order.collected ? 'Return to ' : 'Collect at '}
          {order.site} · {order.label}
        </strong>
        {order.collected && <Vocabulary id={order.word} />}
        {there && index === order.stop.i && !busy ? (
          order.collected ? (
            <button className="hs-primary" onClick={() => act({ type: 'deliver' })}>
              Deliver parcel · 1 {order.reward}
            </button>
          ) : (
            <Labels key={order.name} order={order} day={farm.day} act={act} />
          )
        ) : (
          <button
            className="hs-primary"
            onClick={() =>
              there ? goTo(order.stop.i) : navigate(order.stop.place, 'Door', order.stop.i)
            }
          >
            {there
              ? busy
                ? 'Hurry to the parcel'
                : 'Walk to ' + order.site
              : 'Go to ' + order.stop.place}
          </button>
        )}
        <details>
          <summary>Parcel details</summary>
          <p>{order.request}</p>
          <button disabled={busy} onClick={() => act({ type: 'dropRound' })}>
            Return without delivery
          </button>
        </details>
      </div>
    );
  }
  if (!job) return null;
  return (
    <div className="hs-form hs-ticket">
      <strong>{job.done ? 'Delivered today' : 'A favour at the ' + job.name.toLowerCase()}</strong>
      <p>{job.done ? job.note : job.request}</p>
      {!job.done &&
        (job.source ? (
          <button onClick={() => act({ type: 'beginRound' })}>
            Fetch from {job.dest} · earn 1 {job.reward}
          </button>
        ) : (
          <p>Open a {job.dest.toLowerCase()} on either street to help here.</p>
        ))}
      {job.entry && (
        <small>
          {job.entry.visits} {job.entry.visits === 1 ? 'delivery' : 'deliveries'} · Last on day{' '}
          {job.entry.day}
        </small>
      )}
    </div>
  );
}
function FaceOfBuilding({ id }) {
  const ref = useRef(null);
  useEffect(() => {
    let on = true;
    loadArt().then((art) => {
      if (!on) return;
      const [name, x, y, w, h] = sites[id];
      const g = ref.current.getContext('2d');
      g.clearRect(0, 0, 96, 80);
      if (art[name]) g.drawImage(art[name], x, y, w, h, (96 - w) / 2, 80 - h, w, h);
    });
    return () => {
      on = false;
    };
  }, [id]);
  return <canvas ref={ref} width="96" height="80" aria-hidden="true" />;
}
function Buildings({ act, b }) {
  const [query, type] = useState('');
  const list = landmarks.filter((n) => matches(n, query));
  return (
    <div className="hs-form">
      <p>
        {b.cell
          ? 'Rebuild here. Your indoor furniture returns to storage. The porch, border and resident stay.'
          : 'Choose a building, a tree or a public well. You can move it later.'}
      </p>
      <Search value={query} set={type} placeholder="Find a building or tree" />
      <Pages data={list} size={6}>
        {(items) => (
          <div className="hs-sites">
            {items.map((name) => (
              <button
                key={name}
                disabled={b.id === name}
                onClick={() => act({ type: b.cell ? 'rebuild' : 'put', name })}
              >
                <FaceOfBuilding id={name} />
                <span>{name}</span>
              </button>
            ))}
          </div>
        )}
      </Pages>
    </div>
  );
}
function Design({ b, act, farm, startMove }) {
  const change = (key) => (value) => act({ type: 'frontage', key, value });
  if (!b.cell || !b.host)
    return !b.cell ? <Buildings {...{ b, act }} /> : <button onClick={startMove}>Move site</button>;
  return (
    <div className="hs-form">
      <Pick
        label="Front"
        options={awnings}
        numeric
        selected={b.cover}
        onChange={change('awning')}
      />
      <Pick label="Trim" options={finishes} numeric selected={b.finish} onChange={change('trim')} />
      <Pick
        label="Paving"
        options={surfaces}
        numeric
        selected={b.walk}
        onChange={change('paving')}
      />
      <Pick
        label="Porch side"
        options={porchSides}
        numeric
        selected={Number(b.facing)}
        onChange={change('side')}
      />
      <div className="hs-row">
        <button onClick={startMove}>Move plot</button>
        <button onClick={() => act({ type: 'clear' })}>Return to park</button>
      </div>
      {b.cell.porch && (
        <small>The porch piece goes back to storage if you return this plot to a park.</small>
      )}
      <details>
        <summary>Change building</summary>
        <Buildings {...{ act, b }} />
      </details>
      <details>
        <summary>Street paving</summary>
        <Pick
          label="Both streets"
          options={surfaces.slice(0, 4)}
          numeric
          selected={farm.exterior}
          onChange={(value) => act({ type: 'style', name: 'exterior', value })}
        />
        <small>Plots with their own paving keep it.</small>
      </details>
    </div>
  );
}
function Border({ farm, place, index, act, b }) {
  const bed = gardenAt(farm, place, index);
  return (
    <div className="hs-form">
      <h3>{borders[bed.k]}</h3>
      <Vocabulary id="zahra" />
      {!b.cell.planted && (
        <Pick
          numeric
          label="Border"
          options={borders}
          selected={bed.k}
          onChange={(value) => act({ type: 'frontage', key: 'border', value })}
        />
      )}
      <p>
        {bed.inSeason ? 'In season. ' : ''}
        {bed.paid
          ? 'This kind of border has been gathered on this street today.'
          : bed.ready
            ? 'Ready to gather.'
            : bed.planted
              ? 'New cuttings take one rest to grow.'
              : bed.wet
                ? 'The soil is damp. Set out cuttings.'
                : 'Water the bed to get it ready.'}
      </p>
      {!bed.planted && !bed.paid && (
        <button
          className="hs-primary"
          onClick={() =>
            act({ type: bed.ready ? 'pickBorder' : bed.wet ? 'preparePatch' : 'tendBorder' })
          }
        >
          {bed.ready
            ? 'Gather ' + bed.count + ' ' + bed.reward
            : bed.wet
              ? 'Plant cuttings'
              : 'Water the border'}
        </button>
      )}
    </div>
  );
}
function Porch({ farm, b, act, navigate, relax }) {
  const c = b.cell.porch,
    d = designFor(findPiece(c?.item)?.s);
  const [query, set] = useState('');
  if (c && d)
    return (
      <div className="hs-form">
        <PieceTile cell={c}>
          {['rest', 'sleep'].includes(d.use) && (
            <button className="hs-primary" onClick={relax}>
              {d.model === 'hammock' ? 'Rest in the hammock' : 'Take a break'}
            </button>
          )}
          {supports(d, 'light') && (
            <button onClick={() => act({ type: 'porchLight' })}>
              {c.off ? 'Light up' : 'Put out light'}
            </button>
          )}
          {['read', 'ornament'].includes(d.use) && (
            <button onClick={() => navigate('Games', 'Word pairs')}>Practise words</button>
          )}
          {d.use === 'water' && (
            <button onClick={() => act({ type: 'water' })}>Water the kitchen beds</button>
          )}
          {['serve', 'tea', 'cook', 'bake'].includes(d.use) && (
            <button onClick={() => navigate('Kitchen', d.use === 'tea' ? 'Drinks' : 'Cookbook')}>
              Prepare refreshments
            </button>
          )}
          {d.rotates && <button onClick={() => act({ type: 'spin' })}>Rotate</button>}
          <button onClick={() => act({ type: 'stow' })}>Pack for storage</button>
        </PieceTile>
        {c.locker && <small>Inside · {describe(c.locker)}</small>}
        <small>For refitting, move this piece to a room.</small>
      </div>
    );
  return (
    <div className="hs-form">
      <strong>Porch furniture</strong>
      <div className="hs-tiles">
        {outsideKit.map((name) => (
          <button key={name} onClick={() => act({ type: 'kit', name })}>
            <Thumbnail cell={{ item: kitPiece(name, b.cell.trim ?? 9) }} />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <details open={farm.packed.length > 0}>
        <summary>Bring out a stored piece · {farm.packed.length}</summary>
        {!!farm.packed.length && (
          <Search value={query} set={set} placeholder="Search packed pieces" />
        )}
        <Pages
          data={farm.packed
            .map((piece, packed) => ({ piece, packed }))
            .filter((v) => matches(v.piece.item, query))}
          size={3}
          empty="Pack a piece indoors, or build one in the workshop."
        >
          {(items) => (
            <div className="hs-form">
              {items.map(({ piece, packed }) => (
                <PieceTile key={packed} cell={piece}>
                  <button onClick={() => act({ type: 'porch', packed })}>Place on porch</button>
                </PieceTile>
              ))}
            </div>
          )}
        </Pages>
      </details>
      <button onClick={() => navigate('Workshop', 'Joinery')}>Make a piece in Joinery</button>
    </div>
  );
}
function People({ b, act, book, talk, onActivity }) {
  const [query, search] = useState('');
  const here = b.host;
  const friends = book.town.friends;
  const list = neighbours.filter((n) => matches(n.name + ' ' + n.job + ' ' + lanes[n.lane], query));
  const met = friends[here.id]?.talk === book.town.day;
  return (
    <div className="hs-form">
      <div className="hs-ticket hs-form">
        <strong>
          {here.name} · {here.job}
        </strong>
        <p>{met ? greeting(book.town, here.id) : here.line}</p>
        <small>
          {lanes[here.lane]} lane · Friendship {friends[here.id]?.points || 0}/20
        </small>
        <div className="hs-row">
          <button disabled={met} onClick={() => talk(here)}>
            {met ? 'Spoken today' : 'Say hello'}
          </button>
          {onActivity && <button onClick={() => onActivity('town')}>Town square</button>}
        </div>
        {b.cell.resident === undefined ? (
          <button onClick={() => act({ type: 'adopt', value: here.id })}>
            Invite back every day
          </button>
        ) : (
          <button onClick={() => act({ type: 'adopt', value: null })}>Return to daily rota</button>
        )}
      </div>
      <Search value={query} set={search} placeholder="Find a neighbour, job or lane" />
      <small>Choose a regular helper for this spot.</small>
      <Pages data={list} size={4}>
        {(items) => (
          <div className="hs-form">
            {items.map((n) => (
              <button
                key={n.id}
                disabled={n.id === b.cell.resident}
                onClick={() => act({ type: 'adopt', value: n.id })}
              >
                {n.name} · {n.job}
              </button>
            ))}
          </div>
        )}
      </Pages>
    </div>
  );
}
function RoomDirectory({ farm, place, index, navigate, goTo, enterDoor, walking }) {
  const [active, choose] = useState('');
  const [query, filter] = useState('');
  const [opened, setOpen] = useState(false);
  const directory = helpBook(farm, place, index);
  const seen = directory.filter((r) => r.completed > 0).length;
  const entries = directory.filter(({ plan, door, words }) =>
    matches(
      [
        plan.item,
        plan.title,
        plan.reward,
        door?.place,
        door?.host.name,
        ...words.flatMap((w) => [WORDS[w].ar, WORDS[w].tr, WORDS[w].en]),
      ].join(' '),
      query
    )
  );
  const selected =
    entries.find((r) => r.plan.item === active) ||
    entries.find((r) => r.door?.place === place && r.door.i === index) ||
    entries[0];
  const { door, plan, completed, progress, words } = selected || {};
  const local = door?.place === place;
  const here = local && door.i === index;
  return (
    <details onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        Work diary · {seen}/{directory.length} rooms helped
      </summary>
      {opened && (
        <div className="hs-form">
          <small>
            Finish three stops in a day for a supply. Matching buildings share the same job.
          </small>
          <Search value={query} set={filter} placeholder="Find a room, supply or learned word" />
          {!selected ? (
            <p>No matching rooms. Try another search.</p>
          ) : (
            <>
              <Pick
                label="Today's work"
                numeric
                selected={entries.indexOf(selected)}
                options={entries.map(({ plan: p }) => p.item + ' · ' + p.reward)}
                onChange={(i) => choose(entries[i].plan.item)}
              />
              <strong>
                {plan.title} · {progress}/3 today
              </strong>
              <p>{progress === 3 ? plan.thanks : plan.note}</p>
              {door ? (
                <button
                  onClick={() => {
                    if (here) enterDoor(place, index);
                    else if (local) goTo(door.i);
                    else navigate(door.place, 'Door', door.i);
                  }}
                >
                  {here ? 'Go inside' : local && walking ? 'Walk over' : 'Visit'} · {door.host.name}{' '}
                  · {door.place} {door.i + 1}
                </button>
              ) : (
                <small>Place a {plan.item.toLowerCase()} on a free plot to open this room.</small>
              )}
              {completed > 0 && <small>Shifts completed · {completed}</small>}
              {words.map((w) => (
                <Vocabulary id={w} key={w} />
              ))}
            </>
          )}
        </div>
      )}
    </details>
  );
}
export default function StreetPanel(props) {
  const {
    place,
    index,
    farm,
    book,
    streetTab,
    showTab,
    action,
    interact,
    walking,
    act,
    busy,
    goTo,
    destination,
    talk,
    relax,
  } = props;
  const map = stopsFor(farm, place);
  const b = map[index],
    cell = b.cell,
    order = parcelAt(farm);
  const tabs = b.host ? ['Visit', 'Design', 'Porch', 'Garden', 'Neighbours'] : ['Visit', 'Design'];
  const page = tabs.includes(streetTab) ? streetTab : 'Visit';
  const met = b.host && book.town.friends[b.host.id]?.talk === book.town.day;
  const choose = (options) => act(options);
  return (
    <div className="hs-form hs-street-info">
      <Pick
        label={walking ? 'Walk to' : 'Plot'}
        options={map.map((d) => d.i + 1 + ' · ' + (d.id || amenity[d.i % 4]))}
        selected={destination ?? index}
        numeric
        onChange={goTo}
      />
      {order && <Route {...props} order={order} />}
      {busy ? (
        <p>On the way. Choose the same spot again to hurry.</p>
      ) : (
        <>
          <Tabs label="Street" options={tabs} chosen={page} pick={showTab} />
          {page === 'Design' ? (
            <Design {...props} b={b} />
          ) : page === 'Porch' ? (
            <Porch {...props} b={b} />
          ) : page === 'Garden' ? (
            <Border {...props} b={b} />
          ) : page === 'Neighbours' ? (
            <People {...props} b={b} />
          ) : (
            <>
              <Vocabulary id={homeWord(b.id)} />
              <div className="hs-row">
                {b.host && (
                  <button className="hs-primary" onClick={() => props.enterDoor(place, index)}>
                    Enter {b.id.toLowerCase()}
                  </button>
                )}
                {cell && !action.edit && (
                  <button className="hs-primary" disabled={action.disabled} onClick={interact}>
                    {action.label}
                  </button>
                )}
                {!cell && (
                  <>
                    <button className="hs-primary" onClick={() => showTab('Design')}>
                      Build here
                    </button>
                    <button
                      onClick={() => {
                        choose({ type: 'parkVisit' });
                        relax();
                      }}
                    >
                      Rest here
                    </button>
                  </>
                )}
                {cell?.porch && <button onClick={() => showTab('Porch')}>Use porch</button>}
                {b.host && (
                  <button
                    onClick={() => {
                      if (!met) talk(b.host);
                      showTab('Neighbours');
                    }}
                  >
                    {met ? 'Visit ' : 'Greet '}
                    {b.host.name}
                  </button>
                )}
              </div>
              {action.note && <small>{action.note}</small>}
              <RoomDirectory {...props} />
              {b.host && !order && <Route {...props} order={order} />}
              {cell && !cell.porch && (
                <button onClick={() => showTab('Porch')}>Add a hammock or furniture</button>
              )}
              <small>
                Tap a place to go there. Tap again or press E to visit. Use arrows or WASD to walk.
              </small>
            </>
          )}
        </>
      )}
    </div>
  );
}
