import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { careers } from '../../careers/guilds.js';
import { lanes } from '../../town/town.js';
import { routeBoard } from '../../life/stallCalendar.js';
import { Listen } from '../../expedition/FieldWords.jsx';
import { connectFieldPad } from '../../expedition/fieldPad.js';
import { stopWord } from '../../shell/sound.js';
import { useSettings, textTiming } from '../../shell/settings.js';
import { notices } from './notices.js';
import { weights, laneFor } from './archive.js';
import { adjust, recommend, readTrade, ticket } from './shift.js';
import { Ledger, Lane, Money, coins } from './Ledger.jsx';
import { memories } from './returning.js';
import Arcade from './arcade.jsx';
import './brass.css';

function Question({ text }) {
  const settings = useSettings(),
    { wordMs } = textTiming(settings);
  return (
    <div className="bs-ar" lang="ar" dir="rtl">
      {text.split(' ').map((v, i) => (
        <span
          key={i}
          style={
            settings.reducedMotion
              ? undefined
              : { animationName: 'bs-open', animationDelay: wordMs * i + 'ms' }
          }
        >
          {i ? ' ' : ''}
          {v}
        </span>
      ))}
    </div>
  );
}
function Stock({ t, send }) {
  const board = routeBoard(t.day);
  function source(k, label, options) {
    const key = t.work[k];
    return (
      <label>
        {label}
        <select value={key} onChange={(e) => send(k, { key: e.target.value })}>
          {!options.some((o) => o.key === key) && (
            <option value={key} disabled>
              Choose a replacement
            </option>
          )}
          {options.map((o) => (
            <option key={o.key} value={o.key}>
              {o.label}
              {o.value ? ' · ' + coins(o.value) : ''}
              {o.extra ? ' · In demand' : ''}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <div className="bs-stock">
      {source('source', 'One packet · ' + t.goods, t.bundles)}
      {t.bundles.length === 1 && (
        <small>
          There is no matching stock in your bag, workshop, shop or kitchen. Their own packet pays
          you the same wage.
        </small>
      )}
      {(t.food.length > 1 || t.work.meal) &&
        source('meal', 'Add one lunch from home or your shop', t.food)}
      {t.missing && (
        <p role="alert">The item you put aside has moved. Choose another one or use their stock.</p>
      )}
      <p>
        Today’s market · {board.produce} and {board.dish}. A home portion in demand gets one extra
        coin. Prices already include it.
      </p>
      {t.work.tied && <small>A change of goods starts the count again.</small>}
    </div>
  );
}
function Prices({ t, desk, send }) {
  return (
    <>
      <Money t={t} />
      <Lane desk={desk} lane={t.lane} />
      {!t.work?.tied && t.work && desk.funds[t.lane] < 5 && (
        <button className="bs-gift" aria-pressed={!!t.contribution} onClick={() => send('gift')}>
          {t.contribution ? 'Giving 1 coin · Undo' : 'Give 1 coin to the lane'}
        </button>
      )}
      <details>
        <summary>Where does the money go?</summary>
        <p>
          The neighbour pays for the packet and the work separately. Nothing leaves your bag, shelf
          or tray until you hand over the change. Keep your whole wage or give one coin to the lane.
        </p>
        <p>
          Two coins for the work. A load of ten or more adds one. A lane without a delivery in the
          two previous days adds one. Your active speciality adds one more. A workshop endorsement
          or rank three in its skill adds one on that job.
        </p>
        <p>
          Supplies you provide earn the posted amount. Retail purchases never earn a premium. Each
          handover also sends a mark from the town towards shade, water and lamps. A coin of your
          own adds one more mark.
        </p>
      </details>
    </>
  );
}
function Read({ t, send }) {
  const [hint, hints] = useState(false),
    [feedback, tell] = useState('');
  const pick = (id) => {
    stopWord();
    if (id === t.answer) send('tag', { word: id });
    else tell(WORDS[id].tr + ' means ' + WORDS[id].en + '. Try another label.');
  };
  return (
    <>
      <div className="bs-row">
        <strong>1 · Pick a label</strong>
        <button className="bs-link" aria-pressed={hint} onClick={() => hints(!hint)}>
          {hint ? 'Hide meanings' : 'Show meanings'}
        </button>
      </div>
      <Question text={t.ar} />
      {hint && <p>{t.en}</p>}
      <div className="bs-options">
        {t.words.map((id) => (
          <div key={id}>
            <button data-label={id} onClick={() => pick(id)}>
              <bdi lang="ar" dir="rtl">
                {WORDS[id].ar}
              </bdi>
              <small>{WORDS[id].tr}</small>
              {hint && <small>{WORDS[id].en}</small>}
            </button>
            <Listen id={id} />
          </div>
        ))}
      </div>
      <p role="status">{feedback}</p>
      <details>
        <summary>Show me this word</summary>
        <p>{t.en}</p>
        <p>
          <bdi dir="rtl" lang="ar">
            {WORDS[t.answer].ar}
          </bdi>{' '}
          · {WORDS[t.answer].tr} · {WORDS[t.answer].en}
        </p>
        <button onClick={() => pick(t.answer)}>Use the model label</button>
      </details>
    </>
  );
}
function Weigh({ t, send }) {
  const even = t.picked === t.target;
  return (
    <>
      <strong>2 · Balance the pans</strong>
      <p>Put weights on the right. Tap a weight again to take it off.</p>
      <div className="bs-handles" role="group" aria-label="Brass weights">
        {weights.map((w, slot) => (
          <button
            key={w}
            aria-label={'Weight ' + w}
            data-slot={slot}
            aria-pressed={!!(t.work.mask & (1 << slot))}
            onClick={() => send('weight', { slot })}
          >
            {w}
          </button>
        ))}
      </div>
      <p className="bs-hint" role="status">
        Right pan · {t.picked} ·{' '}
        {even
          ? 'Both pans are level.'
          : t.picked < t.target
            ? 'The parcel is heavier. Add weight.'
            : 'The weights are heavier. Take some off.'}
      </p>
      <div className="bs-row">
        <button className="bs-primary" disabled={!even || t.missing} onClick={() => send('tie')}>
          Tie parcel
        </button>
        <button disabled={!t.work.mask} onClick={() => send('reset')}>
          Lift all
        </button>
      </div>
      <details>
        <summary>Show the reading</summary>
        <p>
          The parcel weighs {t.target}. Try to make that total on the right. You can leave some
          weights off.
        </p>
      </details>
    </>
  );
}
function Change({ t, send }) {
  const paid = t.work.change;
  return (
    <>
      <strong>3 · Give the right change</strong>
      <p>
        {t.person.name} gives you {coins(t.tender)}. The bill is {coins(t.total)}. Count the coins
        to give back.
      </p>
      <div className="bs-row">
        {[1, 2, 5].map((n) => (
          <button
            key={n}
            disabled={n + paid > 10}
            onClick={() => send('count', { value: paid + n })}
          >
            +{n}
          </button>
        ))}
        <button disabled={!paid} onClick={() => send('count', { value: 0 })}>
          Clear
        </button>
      </div>
      <p className="bs-hint" role="status">
        {coins(paid)} ·{' '}
        {paid < t.change
          ? 'Still short.'
          : paid === t.change
            ? 'Exact change.'
            : 'Too much. Clear the coins and try again.'}
      </p>
      <div className="bs-row">
        <button
          className="bs-primary"
          disabled={t.missing || paid !== t.change}
          onClick={() => send('hand')}
        >
          Hand over · Keep {coins(t.net)}
        </button>
        <button onClick={() => send('untie')}>Untie</button>
      </div>
      <details>
        <summary>Work it out with me</summary>
        <p>
          {t.tender} less {t.total} leaves {coins(t.change)} for {t.person.name}.{' '}
          {t.contribution ? 'Your own gift comes out of your wage after you give change.' : ''}
        </p>
      </details>
    </>
  );
}
function startAt(h, trade, entry) {
  if (!h.market.scales.work && entry?.item) {
    for (const [job, c] of careers.entries()) {
      const spec = notices[c.title].findIndex(([item]) => item === entry.item);
      if (spec >= 0) return { job, spec };
    }
  }
  return recommend(h, trade, entry?.lane ?? null);
}
export default function Balance({ house, go, update, bench }) {
  const { book: h, commit } = house,
    desk = h.market.scales;
  const { reducedMotion } = useSettings();
  const [trade] = useState(() => readTrade());
  const [pick, select] = useState(() => startAt(h, trade, bench));
  const [book, read] = useState(false),
    [result, paid] = useState(null);
  const panel = useRef(null);
  const t = useMemo(() => ticket(h, desk.work || pick, trade), [h, desk.work, pick, trade]);
  const work = t.work;
  const stage = book
    ? 'log'
    : result
      ? 'sent'
      : !work
        ? 'post'
        : !work.tag
          ? 'read'
          : !work.tied
            ? 'weight'
            : 'change';
  useEffect(() => () => stopWord(), []);
  useEffect(() => connectFieldPad(panel.current), []);
  useLayoutEffect(() => {
    const pane = panel.current;
    pane.focus({ preventScroll: true });
    if (window.matchMedia('(max-width:900px)').matches) pane.scrollIntoView({ block: 'start' });
    else pane.closest('.ts-book')?.scrollTo(0, 0);
  }, [stage]);
  function choose(p) {
    stopWord();
    select(p);
    read(false);
    paid(null);
  }
  function send(type, params = {}) {
    const { day, job, spec } = t;
    const next = adjust(h, { day, job, spec, type, ...params }, trade);
    if (next === h) return;
    stopWord();
    if (type === 'hand') paid({ ...t, mask: t.work.mask });
    commit(next);
  }
  function visit() {
    update({ ...h.town, id: t.person.id });
    go('Visit');
  }
  function onKey(e) {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('select,summary'))
      return;
    if (e.code === 'KeyE' && e.target === panel.current) {
      panel.current.querySelector('.bs-task button:not(:disabled), .bs-book button')?.focus();
      e.preventDefault();
    }
    const slot = weights.indexOf(Number(e.key));
    if (stage === 'weight' && slot !== -1) {
      e.preventDefault();
      send('weight', { slot });
    }
  }
  const view = result ? { ...result, level: t.level } : t;
  return (
    <div
      ref={panel}
      className="bs"
      role="group"
      aria-label="Brass scales"
      tabIndex={-1}
      onKeyDown={onKey}
    >
      <div className="bs-row bs-head">
        <strong>Brass scales · {t.left} of 3 jobs left today</strong>
        <div className="bs-row">
          {!book && (
            <button
              className="bs-link"
              onClick={() => {
                stopWord();
                read(true);
              }}
            >
              Weigh house book
            </button>
          )}
          <button className="bs-link" onClick={() => go('Market')}>
            Back to market
          </button>
        </div>
      </div>
      {book ? (
        <Ledger
          desk={desk}
          day={h.day}
          choose={choose}
          open={(lane) => choose(recommend(h, trade, lane))}
          back={() => read(false)}
        />
      ) : (
        <div className="bs-floor">
          <div className="bs-scene">
            <Arcade t={view} h={h} still={reducedMotion} closed={!!result} />
            <div className="bs-name">
              <strong>
                {t.person.name} · {t.street} Lane
              </strong>
              <span>
                {t.title} · {t.role}
              </span>
            </div>
          </div>
          <div className="bs-task">
            {result ? (
              <div>
                <h3 role="status">Parcel delivered</h3>
                <p>
                  {coins(result.net)} added to your purse. You gave {coins(result.change)} in
                  change. {result.contribution ? 'One coin from your wage went to the lane.' : ''}
                </p>
                <p>{memories[t.lane]}</p>
                <div className="bs-row">
                  {t.left > 0 ? (
                    <button className="bs-primary" onClick={() => choose(recommend(h, trade))}>
                      Find another job
                    </button>
                  ) : (
                    <strong>That was the last job today.</strong>
                  )}
                  <button onClick={visit}>Visit {t.person.name}</button>
                </div>
              </div>
            ) : !work ? (
              <div>
                <h3>Take a shift</h3>
                <p>
                  Find the word, weigh a packet and count out the change. The customer can bring
                  everything you need.
                </p>
                <div className="bs-post">
                  <label>
                    Trade
                    <select
                      value={t.job}
                      onChange={(e) => choose({ job: +e.target.value, spec: 0 })}
                    >
                      {careers.map((c, j) => (
                        <option value={j} key={j}>
                          {c.title} · {lanes[laneFor(h.day, j)]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Speciality
                    <select
                      value={t.spec}
                      onChange={(e) => choose({ job: t.job, spec: +e.target.value })}
                    >
                      {careers[t.job].specs.map((s, i) => (
                        <option key={i} value={i}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <p>
                  {t.goods} · {coins(t.price.wage)} for your work{t.mark ? ' · Done before' : ''}
                </p>
                {t.left ? (
                  t.can ? (
                    <button className="bs-primary" onClick={() => send('accept')}>
                      Take job
                    </button>
                  ) : (
                    <>
                      <p>Someone in this lane has already had a turn.</p>
                      <button className="bs-primary" onClick={() => choose(recommend(h, trade))}>
                        Find another job
                      </button>
                    </>
                  )
                ) : (
                  <p>The book is full. Take another shift after you start a new day.</p>
                )}
                {trade && (
                  <button
                    className="bs-link"
                    onClick={() => choose({ job: trade.job, spec: trade.spec })}
                  >
                    My trade · {careers[trade.job].title}
                  </button>
                )}
              </div>
            ) : (
              <>
                {stage === 'read' ? (
                  <Read t={t} send={send} />
                ) : stage === 'weight' ? (
                  <Weigh t={t} send={send} />
                ) : (
                  <Change t={t} send={send} />
                )}
                <Stock t={t} send={send} />
                <p>Leave any time. The order stays here until the next day.</p>
                <button className="bs-link" onClick={() => send('leave')}>
                  Put the job back
                </button>
              </>
            )}
          </div>
          <aside className="bs-side">
            {result ? (
              <>
                <Money t={result} />
                <Lane desk={desk} lane={t.lane} />
              </>
            ) : (
              <Prices {...{ t, desk, send }} />
            )}
            <p>
              {t.completeCount} of 126 specialities served. Each job earns a mark for the lane and
              one point towards friendship, up to twenty.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
