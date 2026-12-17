import BasketLine from './baskets/BasketLine.jsx';
import { send } from './baskets/dispatch.js';
import { reached, stocked } from './baskets/ledger.js';
import { readOperator } from './baskets/crew.js';
import Voyage, { resume } from './routes/Voyage.jsx';
import { voyage } from './routes/legs.js';
import Album from './quarters/Album.jsx';
import Quarter from './quarters/Quarter.jsx';
import Market from './market/Market.jsx';
import { marketMove } from './market/year.js';
import { revise, record } from './quarters/local.js';
import { memories } from './quarters/memories.js';
import { Tile } from './quarters/Tasks.jsx';
import Port from './ports/Port.jsx';
import { portMove } from './ports/ledger.js';
import { invitation } from './ports/Errand.jsx';
import { readPerks } from '../careers/links.js';
import { routeMilestones, noteMilestones } from '../progress/trades.js';
import { useState, useRef, useEffect } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import {
  chart,
  worlds,
  siteFor,
  loadState,
  move,
  effort,
  transit,
  saveKey,
  travel,
  travelDays,
  arrivalSupplies,
  surveyed,
  countMarks,
  totalMarks,
  weatherAt,
} from './routes.js';
import { masterTable } from './quarters/catalogue.js';
import { clusters } from './regions.js';
import { terrain, startWalk, here, step, routeTo, advance, directions } from './walk.js';
import { paint } from './map.js';
import './expedition.css';
import Field from './Field.jsx';
import { Collection } from './ranges/Collection.jsx';
import { rangeMove } from './ranges/log.js';
import { postMove } from './editions/trails.js';
import { roundMove } from './rounds/day.js';
import { insideMove } from './inside/visit.js';
import { Chronicle } from './FieldCards.jsx';
import { fieldMove, guides, links } from './fieldProgress.js';

const quantity = (n, noun) => n + ' ' + noun + (n === 1 ? '' : 's');
function download(kind) {
  const a = document.createElement('a');
  const url = URL.createObjectURL(
    new Blob([masterTable(kind)], { type: 'text/csv;charset=utf-8' })
  );
  a.href = url;
  a.download = 'GoGo-' + kind + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function Chart({ site, state, pick, selected, walk, aim }) {
  const ref = useRef(null);
  useEffect(() => paint(ref.current, site, state, walk), [site, state, walk]);
  const mask = surveyed(state, site);
  return (
    <div className={walk ? 'ex-chart ex-walking' : 'ex-chart'}>
      <canvas
        ref={ref}
        onClick={
          walk
            ? (event) => {
                const box = event.currentTarget.getBoundingClientRect();
                aim({
                  x: Math.floor(((event.clientX - box.left) * 20) / box.width),
                  y: Math.floor(((event.clientY - box.top) * 12) / box.height),
                });
              }
            : undefined
        }
        width={320}
        height={192}
        aria-label={'Chart of ' + site.name}
      />
      {chart(site).map((p) => (
        <button
          key={p.i}
          className="ex-pin"
          aria-label={walk ? 'Walk to ' + p.kind : undefined}
          aria-pressed={walk ? walk.x === p.x && walk.y === p.y : selected === p.i}
          style={{ left: (p.x + 0.5) * 5 + '%', top: ((p.y + 0.5) * 100) / 12 + '%' }}
          onClick={() => (walk ? aim(p) : pick(p.i))}
        >
          {walk ? (
            mask & (1 << p.i) ? (
              '✓'
            ) : (
              p.i + 1
            )
          ) : (
            <>
              {mask & (1 << p.i) ? '✓ ' : ''}
              {p.kind}
            </>
          )}
        </button>
      ))}
    </div>
  );
}
const activities = {
  range: rangeMove,
  quarter: revise,
  year: marketMove,
  postcard: postMove,
  round: roundMove,
  room: insideMove,
  port: portMove,
};
const sections = [
  'Chart',
  'Field',
  'Quarter',
  'Port',
  'Basket line',
  'Post road',
  'Travel',
  'Logbook',
];
export default function Expedition({ entry, onSection, onClose, onActivity, sound, trail }) {
  const [walk, walkTo] = useState(null);
  const actions = useRef(null);
  const [st, set] = useState(loadState);
  const [crew] = useState(() => readOperator());
  const [perks] = useState(() => readPerks());
  const [page, show] = useState(sections.includes(entry) ? entry : 'Chart');
  useEffect(() => onSection?.(page), [page, onSection]);
  const [arriveInField, setFieldArrival] = useState(false);
  const [piloting, pilot] = useState(false);
  const [arriveInQuarter, setQuarterArrival] = useState(false);
  const [arrivalTask, openTask] = useState('');
  const [selected, pick] = useState(0),
    [selectedWorld, choose] = useState(siteFor(st.site).world);
  const [search, find] = useState(''),
    [group, filter] = useState(String(worlds[selectedWorld].c));
  const [siteId, mark] = useState(st.site),
    [mode, setMode] = useState(0),
    [note, tell] = useState('');
  const [collect, gather] = useState(true),
    [help, hint] = useState(false);
  const [saved, save] = useState(true);
  const site = siteFor(st.site),
    w = worlds[site.world],
    mask = surveyed(st, site),
    marks = countMarks(mask);
  const dest = siteFor(siteId),
    route = transit(st, dest, mode, perks),
    target = worlds[selectedWorld],
    point = chart(site)[selected];
  const forecast = weatherAt(w, site, st.turn),
    cost = effort(st, point, perks),
    ecology = st.health[w.id] ?? 3;
  const board = terrain(site);
  const nearby = walk && here(board, walk);
  const waiting = walk && !walk.open;
  useEffect(() => {
    if (page !== 'Chart' || !walk?.path.length) return;
    const timer = setTimeout(() => walkTo(advance), 115);
    return () => clearTimeout(timer);
  }, [walk, page]);
  function approach(next) {
    if (next && (!walk || walk.open || actions.current?.contains(document.activeElement))) {
      panel.current?.focus({ preventScroll: true });
      requestAnimationFrame(() =>
        panel.current?.querySelector('.ex-chart')?.scrollIntoView({ block: 'nearest' })
      );
    }
    walkTo(next);
    hint(false);
    tell('');
  }
  function interact() {
    if (!nearby || walk.path.length) return;
    pick(nearby.i);
    walkTo({ ...walk, open: true, blocked: false });
    requestAnimationFrame(() => {
      const node = actions.current;
      if (!node) return;
      node.focus({ preventScroll: true });
      node.scrollIntoView({ block: 'nearest' });
    });
  }
  function aim(tile) {
    if (tile.x === walk.x && tile.y === walk.y && nearby) interact();
    else approach(routeTo(board, walk, tile));
  }
  function onKey(event) {
    if (page !== 'Chart' || !walk || event.altKey || event.metaKey || event.ctrlKey) return;
    const d = directions.find((d) => d.keys.includes(event.code));
    if (!d && event.code !== 'KeyE') return;
    event.preventDefault();
    event.stopPropagation();
    if (d) {
      if (!panel.current?.contains(document.activeElement))
        panel.current?.focus({ preventScroll: true });
      approach(step(board, walk, d));
    } else interact();
  }
  // A tapped button may disappear when an encounter begins. Keep keys routed
  // to this modal while its walking mode is visible, including after a survey.
  useEffect(() => {
    if (!walk || page !== 'Chart') return;
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });
  const isDone = Boolean(mask & (1 << point.i));
  const panel = useRef(null);
  useEffect(() => {
    panel.current?.focus();
    const close = (e) => {
      if (e.code === 'Escape') onClose();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [onClose]);
  function change(action) {
    const activity = activities[action.type];
    const result =
      action.type === 'basket'
        ? send(st, action, crew)
        : action.type === 'voyage'
          ? voyage(st, action, perks)
          : activity
            ? activity(st, action)
            : action.type === 'field'
              ? fieldMove(st, action, trail)
              : move(st, action, perks);
    if (result === st) return;
    const next =
      result.site !== st.site
        ? {
            ...result,
            below: null,
            backcountry: null,
            ...(result.year ? { year: { ...result.year, visiting: null } } : {}),
          }
        : result;
    if (next.site !== st.site) {
      if (action.act === 'sail') openTask('');
      chooseSite(siteFor(next.site));
      filter(String(worlds[siteFor(next.site).world].c));
      find('');
      walkTo(null);
      pick(0);
    }
    set(next);
    try {
      localStorage.setItem(saveKey, JSON.stringify(next));
      noteMilestones(routeMilestones(next));
      save(true);
    } catch {
      save(false);
    }
    return next;
  }
  function answer(id) {
    if (id !== point.right) {
      tell('That means ' + WORDS[id].en + '. Try another word.');
      return;
    }
    const next = change({ type: 'survey', index: point.i, answer: id, collect });
    if (!next) return;
    const gained = next.samples - st.samples;
    tell(
      point.kind +
        ' mapped. ' +
        (gained
          ? 'Collected ' + quantity(gained, 'sample') + ' of ' + w.resource + '.'
          : 'Left the habitat intact. Earned a fare.')
    );
    hint(false);
  }
  function chooseSite(s) {
    pilot(false);
    choose(s.world);
    mark(s.id);
    setMode(0);
    tell('');
  }
  function go() {
    if (dest.id !== st.site && !change({ type: 'travel', site: dest.id, mode })) return;
    finishTrip();
  }
  function finishTrip() {
    pilot(false);
    walkTo(null);
    pick(0);
    hint(false);
    tell('');
    show(arriveInQuarter ? 'Quarter' : arriveInField ? 'Field' : 'Chart');
    setQuarterArrival(false);
    setFieldArrival(false);
  }
  function resumePilot() {
    const saved = st.pilot;
    const site = siteFor(saved.dest);
    if (site.id !== saved.dest) return;
    chooseSite(site);
    filter(String(worlds[site.world].c));
    find('');
    setMode(saved.mode);
    setQuarterArrival(saved.quarter === true);
    setFieldArrival(saved.field === true);
    show('Travel');
    pilot(true);
  }
  function plot(target, task = 'Story') {
    setQuarterArrival(task === 'Quarter');
    openTask(task);
    if (target.id === st.site) {
      walkTo(null);
      show(task === 'Quarter' ? 'Quarter' : 'Field');
      return;
    }
    walkTo(null);
    chooseSite(target);
    filter(String(worlds[target.world].c));
    find('');
    setFieldArrival(true);
    show('Travel');
    panel.current?.querySelector('.ex-scroll')?.scrollTo(0, 0);
  }
  const filtered = worlds.filter(
    (d) =>
      (!group || String(d.c) === group) &&
      (!search ||
        [
          d.name,
          memories[d.id].name,
          memories[d.id].host,
          d.type,
          d.resource,
          d.fauna,
          d.faction,
          ...d.sites.map((s) => s.name),
        ]
          .join(' ')
          .toLowerCase()
          .includes(search.toLowerCase()))
  );
  return (
    <div className="ex-atlas" role="dialog" aria-label="Expeditions" tabIndex={-1} ref={panel}>
      <div className="ex-scroll">
        <div className="ex-paper">
          <div className="ex-heading">
            <h2>Expeditions</h2>
            <nav>
              {sections.map((b) => (
                <button
                  key={b}
                  aria-pressed={page === b}
                  onClick={() => {
                    if (b === 'Field' || b === 'Quarter' || b === 'Port') walkTo(null);
                    openTask('');
                    show(b);
                    pilot(false);
                    setFieldArrival(false);
                    setQuarterArrival(false);
                    tell('');
                  }}
                >
                  {b}
                </button>
              ))}
            </nav>
            <button onClick={onClose}>Back to story</button>
          </div>
          <div className="ex-line">
            Day {st.turn + 1} · {forecast.season} · {st.supplies}/6 provisions ·{' '}
            {quantity(st.fares, 'fare')} · {quantity(st.samples, 'sample')}
          </div>
          {!saved && (
            <p role="alert">
              Your browser could not save this trip. Progress will last until this panel closes.
            </p>
          )}
          {page === 'Basket line' && (
            <BasketLine
              st={st}
              crew={crew}
              change={change}
              key={st.site}
              close={() => show('Chart')}
              travel={() => show('Travel')}
            />
          )}
          {page === 'Quarter' && st.year?.visiting === w.id && (
            <Market
              key={site.id}
              st={st}
              change={change}
              go={(target) => plot(target, 'Quarter')}
            />
          )}
          {page === 'Quarter' && st.year?.visiting !== w.id && (
            <Quarter
              key={site.id}
              st={st}
              change={change}
              go={(target) => plot(target, 'Quarter')}
              back={() => show('Field')}
            />
          )}
          {page === 'Port' && (
            <Port
              key={w.c}
              st={st}
              change={change}
              go={plot}
              onActivity={onActivity}
              sound={sound}
            />
          )}
          {page === 'Field' && (
            <Field
              key={site.id}
              arrivalTask={arrivalTask}
              openPort={() => show('Port')}
              site={site}
              st={st}
              change={change}
              go={plot}
              onActivity={onActivity}
              sound={sound}
              trail={trail}
            />
          )}
          {page === 'Post road' && <Chronicle st={st} go={plot} />}
          {page === 'Chart' && (
            <div className="ex-grid">
              <section>
                <div className="ex-kicker">
                  {w.cluster} · {w.activity}
                </div>
                <h3>{w.name}</h3>
                <p>
                  {site.name} · {forecast.temperature} °C · {forecast.weather} · {forecast.event}
                </p>
                <Chart
                  walk={walk}
                  aim={aim}
                  state={st}
                  site={site}
                  selected={selected}
                  pick={(i) => {
                    pick(i);
                    tell('');
                    hint(false);
                  }}
                />
                {walk ? (
                  <div className="ex-foot">
                    <div className="ex-pad" role="group" aria-label="Walking directions">
                      {directions.map((d) => (
                        <button
                          key={d.name}
                          aria-label={'Move ' + d.name.toLowerCase()}
                          onClick={() => approach(step(board, walk, d))}
                        >
                          {d.icon}
                        </button>
                      ))}
                    </div>
                    <div className="ex-foot-info">
                      <div role="status">
                        {walk.blocked
                          ? 'Path blocked. Try another way.'
                          : walk.path.length
                            ? 'Following the trail…'
                            : nearby
                              ? nearby.kind + ' · ' + nearby.title
                              : 'Tap a marker or use arrows / WASD.'}
                      </div>
                      <div className="ex-actions">
                        <button
                          className="primary"
                          disabled={!nearby || !!walk.path.length}
                          onClick={interact}
                        >
                          Interact (E)
                        </button>
                        <button onClick={() => approach(null)}>Map view</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="ex-actions">
                    <button className="primary" onClick={() => show('Field')}>
                      Explore on foot
                    </button>
                    <button onClick={() => show('Quarter')}>Visit {memories[w.id].name}</button>
                    <button onClick={() => show('Port')}>{invitation(w.c)}</button>
                    <button onClick={() => approach(startWalk(site, st.position))}>
                      Trace on chart
                    </button>
                  </div>
                )}
                <p>
                  {marks}/5 mapped · Habitat {ecology}/5 · {w.fauna} · {w.flora}
                </p>
                <p>{site.mechanic}</p>
              </section>
              <section className="ex-side" tabIndex={-1} ref={actions}>
                {waiting ? (
                  <>
                    <div className="ex-kicker">On foot</div>
                    <h3>Follow the gold paths</h3>
                    <p>Pick a stop to walk there. Use Interact or press E when you arrive.</p>
                    <div className="ex-stops">
                      {board.pins.map((p) => (
                        <button key={p.i} aria-pressed={nearby?.i === p.i} onClick={() => aim(p)}>
                          {p.i + 1} · {p.kind} {mask & (1 << p.i) ? '✓' : ''}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="ex-kicker">
                      {point.kind} · {quantity(cost, 'provision')}
                      {perks.surveyRange > 0 ? ' · Reduced hazard cost' : ''}
                    </div>
                    <h3>{point.title}</h3>
                    {isDone ? (
                      <p>
                        {marks === 5
                          ? 'The whole chart is complete. Choose Travel to start a fresh route.'
                          : 'Already mapped. Choose another landmark on the chart.'}
                      </p>
                    ) : selected === 4 && marks < 3 ? (
                      <p>
                        Map three other landmarks to reveal the vault. You still need {3 - marks}.
                      </p>
                    ) : cost > st.supplies ? (
                      <p>Rest to replenish your provisions before setting out.</p>
                    ) : (
                      <>
                        <p>{point.question}</p>
                        <div className="ex-actions">
                          {point.options.map((id) => (
                            <button className="ex-word" key={id} onClick={() => answer(id)}>
                              <bdi dir="rtl" lang="ar">
                                {WORDS[id].ar}
                              </bdi>
                              <small>{WORDS[id].tr}</small>
                              {help && <small>{WORDS[id].en}</small>}
                            </button>
                          ))}
                        </div>
                        <button className="ex-link" onClick={() => hint(!help)}>
                          {help ? 'Hide meanings' : 'Show meanings'}
                        </button>
                        <p>After a correct answer</p>
                        <div className="ex-actions">
                          <button
                            disabled={ecology <= 1}
                            aria-pressed={collect && ecology > 1}
                            onClick={() => gather(true)}
                          >
                            Take a sample
                          </button>
                          <button
                            aria-pressed={!collect || ecology <= 1}
                            onClick={() => gather(false)}
                          >
                            Protect for a fare
                          </button>
                        </div>
                        {ecology <= 1 && (
                          <p>The habitat needs time to recover. Samples are paused.</p>
                        )}
                      </>
                    )}
                    <p role="status">{note}</p>
                    <div className="ex-actions">
                      <button
                        onClick={() => {
                          change({ type: 'rest' });
                          tell('Rested one day. Provisions full.');
                        }}
                      >
                        Rest a day
                      </button>
                      {isDone && onActivity && (
                        <button onClick={() => onActivity(guides[point.i])}>
                          Open {links[point.i]}
                        </button>
                      )}
                      {isDone && (!walk || marks === 5) && (
                        <button
                          className="primary"
                          onClick={() => {
                            if (marks === 5) show('Travel');
                            else pick(chart(site).find((p) => !(mask & (1 << p.i))).i);
                            tell('');
                          }}
                        >
                          {marks === 5 ? 'Travel' : 'Next landmark'}
                        </button>
                      )}
                      {walk && marks < 5 && (
                        <button onClick={() => approach({ ...walk, open: false })}>
                          Keep walking
                        </button>
                      )}
                    </div>
                  </>
                )}
              </section>
            </div>
          )}
          {page === 'Travel' && (
            <div className="ex-grid">
              <section>
                <h3>Find a world</h3>
                {!piloting && resume(st) && (
                  <button className="ef-option" onClick={resumePilot}>
                    Continue {travel[st.pilot.mode][0].toLowerCase()} to{' '}
                    {worlds[siteFor(st.pilot.dest).world].name}
                  </button>
                )}
                <div className="ex-actions">
                  <select
                    value={group}
                    aria-label="Cluster"
                    onChange={(e) => {
                      filter(e.target.value);
                      find('');
                      chooseSite(worlds[Number(e.target.value) * 25].sites[0]);
                    }}
                  >
                    <option value="">All clusters</option>
                    {clusters.map(([name], i) => (
                      <option value={i} key={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="search"
                    aria-label="Search all worlds"
                    placeholder="World, quarter, keeper or animal"
                    value={search}
                    onChange={(e) => {
                      find(e.target.value);
                      filter('');
                    }}
                  />
                </div>
                <p>
                  {filtered.length} of 300 worlds · {target.cluster}
                </p>
                <div className="ex-list">
                  {filtered.map((d) => (
                    <button
                      key={d.id}
                      aria-pressed={target === d}
                      onClick={() => chooseSite(d.sites[0])}
                    >
                      <span>{d.name}</span>
                      <small>{d.type}</small>
                    </button>
                  ))}
                  {!filtered.length && <p>Try a different name or animal.</p>}
                </div>
              </section>
              {piloting && !route.why && siteId !== st.site ? (
                <Voyage
                  key={dest.id + '-' + mode}
                  st={st}
                  mode={mode}
                  dest={dest}
                  route={route}
                  send={(action) =>
                    change({ ...action, quarter: arriveInQuarter, field: arriveInField })
                  }
                  back={() => pilot(false)}
                  land={finishTrip}
                />
              ) : (
                <section className="ex-side">
                  <div className="ex-kicker">{target.faction}</div>
                  <h3>{target.name}</h3>
                  <p>
                    {target.activity} · {target.fauna} · {target.resource}
                  </p>
                  <p>
                    {target.scale} · {target.gravity} g · {target.day} h days ·{' '}
                    {target.population.toLocaleString('en-GB')} people · {target.climate}
                  </p>
                  <label>
                    Biome
                    <select value={siteId} onChange={(e) => chooseSite(siteFor(e.target.value))}>
                      {target.sites.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} · {countMarks(surveyed(st, s))}/5
                        </option>
                      ))}
                    </select>
                  </label>
                  <p>
                    Risk {target.hazard}/5 · {target.hazardName} · {dest.humidity}% humidity
                  </p>
                  <p>{dest.mechanic}</p>
                  <div className="eq-sign">
                    <Tile world={target} />
                    <div>
                      {memories[target.id].name}
                      <small>
                        {memories[target.id].host} ·{' '}
                        {record(st, target).stage === 5 ? 'Memory recovered' : 'Town quarter'}
                      </small>
                    </div>
                  </div>
                  {siteId === st.site ? (
                    <button onClick={() => show('Quarter')}>
                      Walk to {memories[target.id].name}
                    </button>
                  ) : (
                    <button
                      aria-pressed={arriveInQuarter}
                      onClick={() => setQuarterArrival(!arriveInQuarter)}
                    >
                      {arriveInQuarter
                        ? 'Meeting the keeper on arrival'
                        : 'Meet the keeper on arrival'}
                    </button>
                  )}
                  {siteId !== st.site && (
                    <>
                      <label>
                        Travel by
                        <select value={mode} onChange={(e) => setMode(Number(e.target.value))}>
                          {travel.map(([name], i) => {
                            const { cost } = transit(st, dest, i, perks);
                            return (
                              <option key={name} value={i}>
                                {name} · {cost ? cost + ' fare' + (cost === 1 ? '' : 's') : 'Free'}
                              </option>
                            );
                          })}
                        </select>
                      </label>
                      <p>
                        {mode === 0 && stocked(st, target.c) && (
                          <span>The basket line has stocked this caravan. </span>
                        )}
                        {reached(st, target) && (
                          <span>Basket line · a fare off this destination. </span>
                        )}
                        {perks.travelDiscount > 0 && (
                          <span>Riding · save up to {perks.travelDiscount} fares. </span>
                        )}
                        {route.why ||
                          travelDays(mode) +
                            ' ' +
                            (mode ? 'day' : 'days') +
                            ' · Arrive with ' +
                            arrivalSupplies(mode, st, target) +
                            ' provisions.'}
                      </p>
                      <p>
                        {weatherAt(target, dest, st.turn).weather} at departure ·{' '}
                        {weatherAt(target, dest, st.turn + travelDays(mode)).weather} on arrival
                      </p>
                    </>
                  )}
                  <button
                    className="primary"
                    onClick={go}
                    disabled={siteId !== st.site && !!route.why}
                  >
                    {siteId === st.site ? 'View current chart' : 'Go to ' + target.name}
                  </button>
                  {siteId !== st.site && !route.why && (
                    <button className="ef-option" onClick={() => pilot(true)}>
                      Pilot this route
                      <small>
                        {travel[mode][0]} · Four signals. Earn a sample on the first successful run
                        to this world by this mode.
                      </small>
                    </button>
                  )}
                </section>
              )}
            </div>
          )}
          {page === 'Logbook' && (
            <div className="ex-grid">
              <section>
                <h3>Your journeys</h3>
                <Collection st={st} go={(target) => plot(target, '')} />
                <Album st={st} go={(target) => plot(target, 'Quarter')} />
                <p>
                  {quantity(
                    new Set(Object.keys(st.visited).map((k) => siteFor(k).world)).size,
                    'world'
                  )}{' '}
                  · {quantity(Object.keys(st.visited).length, 'site')} ·{' '}
                  {quantity(totalMarks(st), 'landmark')}
                </p>
                <div className="ex-list">
                  {Object.keys(st.visited)
                    .reverse()
                    .map((id) => {
                      const s = siteFor(id);
                      return (
                        <button
                          key={id}
                          onClick={() => {
                            chooseSite(s);
                            filter(String(worlds[s.world].c));
                            find('');
                            show('Travel');
                          }}
                        >
                          {worlds[s.world].name}
                          <small>
                            {s.name} · {countMarks(surveyed(st, s))}/5
                          </small>
                        </button>
                      );
                    })}
                </div>
              </section>
              <section className="ex-side">
                <h3>{st.ship ? 'Ship launched' : 'The shipyard'}</h3>
                <p>
                  {st.ship
                    ? 'Your ship can travel anywhere for free in one day. Select it under Travel.'
                    : 'Collect six samples to build your own ship. Protect a habitat to restore its condition and earn a fare.'}
                </p>
                {!st.ship && (
                  <button disabled={st.samples < 6} onClick={() => change({ type: 'build' })}>
                    Build ship · 6 samples
                  </button>
                )}
                <p>
                  Each six days bring a change of season. A jump gate needs two days after arrival
                  to recharge. Rest, survey or use another route.
                </p>
                <p>
                  These seeded charts use fictional climates. Animal entries name real species or
                  groups, including those kept in sheltered stations.
                </p>
                <div className="ex-actions">
                  <button onClick={() => download('worlds')}>Worlds CSV</button>
                  <button onClick={() => download('biomes')}>Biomes CSV</button>
                  <button onClick={() => download('routes')}>Travel CSV</button>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
