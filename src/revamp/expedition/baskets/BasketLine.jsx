import { useEffect, useMemo, useRef, useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { useSettings, textTiming } from '../../shell/settings.js';
import { stopWord } from '../../shell/sound.js';
import { Listen } from '../FieldWords.jsx';
import { connectFieldPad } from '../fieldPad.js';
import { worlds, siteFor } from '../routes.js';
import { basket, pull, packMove } from './dispatch.js';
import { workSkills, packSkills } from './crew.js';
import { best, hubCounts } from './ledger.js';
import { Waybill } from './Waybill.jsx';
import Carriage from './Carriage.jsx';
import './line.css';
const heights = ['Upper', 'Middle', 'Lower'];
const lines = ['الطَّابِقُ الْعُلْوِيُّ', 'الطَّابِقُ الْأَوْسَطُ', 'الطَّابِقُ السُّفْلِيُّ'];
const names = { wind: 'Headwind', spring: 'Cooling stop', mail: 'Lost letter' };
const stages = [
  'Choose a crossing',
  'First parcel',
  'Choose a crossing',
  'Second parcel',
  'Last crossing',
  'Choose a window',
  'At the window',
];
const mistake = {
  1: 'Check which parcel should travel first.',
  3: 'Look at the second label again.',
  5: 'The right parcels have reached the wrong floor.',
};
function Note({ order, help, flip, settings }) {
  const words = (order.ar + ' ' + order.gate[0]).split(' '),
    { wordMs } = textTiming(settings);
  return (
    <div className="wl-note">
      <div className="wl-across">
        <strong>{order.who}</strong>
        <button className="ex-link" aria-pressed={help} onClick={flip}>
          {help ? 'Hide meanings' : 'Show meanings'}
        </button>
      </div>
      <div className="wl-ar" lang="ar" dir="rtl">
        {words.map((word, i) => (
          <span
            key={i}
            style={
              settings.reducedMotion
                ? undefined
                : { animationDelay: wordMs * i + 'ms', animationName: 'wl-word' }
            }
          >
            {i ? ' ' : ''}
            {word}
          </span>
        ))}
      </div>
      {help && (
        <p>
          {order.translation} {order.gate[1]}
        </p>
      )}
    </div>
  );
}
function Manifest({ run, help }) {
  return (
    <div className="wl-loads">
      {[run.first, run.second].map((word, i) => (
        <div key={i}>
          <small>{i === 0 ? 'First parcel' : 'Second parcel'}</small>
          {word ? (
            <>
              <bdi dir="rtl" lang="ar">
                {WORDS[word].ar}
              </bdi>
              {help && <span>{WORDS[word].en}</span>}
            </>
          ) : (
            <span>Stop {i ? 4 : 2}</span>
          )}
        </div>
      ))}
      <div>
        <small>Lost letter</small>
        {run.state.mail ? 'In the basket' : 'One extra fare'}
      </div>
    </div>
  );
}
function Receipt({ st, run, again, travel, crew, change }) {
  const row = st.wires?.pending?.[st.site]?.receipt;
  const rewards = Object.entries({
    fares: 'fares',
    supplies: 'provisions',
    samples: 'samples',
    care: 'care',
  })
    .filter(([key]) => Number.isInteger(row?.[key]) && row[key] > 0 && row[key] <= 9)
    .map(
      ([key, name]) =>
        '+' + row[key] + ' ' + (row[key] === 1 && name.endsWith('s') ? name.slice(0, -1) : name)
    );
  return (
    <section className="wl-receipt">
      <div className="ex-kicker">
        {run.order.time} · {run.state.pulls <= run.goal ? 'Express delivery' : 'Delivered'}
      </div>
      <h3 role="status">{run.order.who}</h3>
      <p>{run.order.ending}</p>
      <strong>
        {rewards.length
          ? rewards.join(' · ')
          : 'Practice delivery. Your best time stays in the book.'}
      </strong>
      <p>
        Travel to {worlds[run.order.world].name} now costs up to one fare less.{' '}
        {run.score & 64 ? 'The letter is home.' : 'Try collecting the lost letter next time.'}
      </p>
      <Waybill st={st} crew={crew} order={run.order} change={change} />
      <div className="ex-actions">
        <button className="primary" onClick={travel}>
          Choose a destination
        </button>
        <button onClick={again}>Today’s order</button>
      </div>
    </section>
  );
}
export default function BasketLine({ st, change, crew, close, travel }) {
  const area = useRef(null);
  const settings = useSettings();
  const run = useMemo(() => basket(st, crew), [st, crew]);
  const { order, state, k, steps, done, goal, score, bad } = run;
  const world = worlds[order.world],
    site = siteFor(st.site);
  const counts = hubCounts(st, world);
  const [focus, point] = useState(state.level),
    [help, show] = useState(false),
    [motor, power] = useState(false);
  const [aid, equip] = useState(-1),
    [message, tell] = useState('');
  const active = crew.kit.find((t) => t.slot === aid);
  useEffect(() => {
    const pane = area.current;
    pane?.focus({ preventScroll: true });
    if (window.matchMedia('(max-width:900px)').matches) pane?.scrollIntoView({ block: 'start' });
    else pane?.closest('.ex-scroll')?.scrollTo(0, 0);
    return () => stopWord();
  }, []);
  useEffect(() => connectFieldPad(area.current), []);
  const forecast = (level) => pull(order, crew, state, k, packMove(level, motor, aid));
  function act(act, code) {
    stopWord();
    const next = change({ type: 'basket', act, index: k, code });
    if (!next) return;
    const moved = basket(next, crew);
    point(moved.state.level);
    equip(-1);
    tell('');
    if (act === 'restart') power(false);
    area.current?.focus({ preventScroll: true });
  }
  function move(level) {
    if (k === 6) return;
    const choice = forecast(level);
    if (choice.why) {
      tell(choice.why);
      return;
    }
    act('pull', packMove(level, motor, aid));
  }
  function onKey(e) {
    if (e.repeat || e.altKey || e.metaKey || e.ctrlKey || e.target.matches('select,input')) return;
    if (e.target.closest('.wl-return') || (e.target !== area.current && e.code !== 'KeyE')) return;
    const next = () => power((v) => !v);
    const keys = {
      ArrowUp: () => point(Math.max(0, focus - 1)),
      ArrowDown: () => point(Math.min(2, focus + 1)),
      ArrowRight: next,
      KeyM: next,
      ArrowLeft: () => act('undo'),
      KeyE: () => (done ? travel() : k === 6 ? act('undo') : move(focus)),
      KeyH: () => show(!help),
    };
    const hit = keys[e.code];
    if (hit) {
      e.preventDefault();
      tell('');
      hit();
    }
  }
  const row = order.grid[k];
  const first = k === 0 && !score;
  let tip =
    k === 6
      ? mistake[bad]
      : k === 5
        ? 'Use the last sentence to find the right window.'
        : k % 2
          ? 'Pick a label from the order. The two parcels must arrive in sequence.'
          : 'Move one floor at a time. Check which label you need at the next stop.';
  if (first) tip = 'Pick the floor to cross on. The first parcel is one stop further.';
  const landing = k < 6 && k % 2 === 0 ? order.grid[k + 1] : null;
  const available = crew.kit.filter((tool) => !(state.used & (1 << tool.slot)));
  return (
    <div
      className="wl"
      ref={area}
      role="group"
      aria-label="Basket line"
      tabIndex={-1}
      onKeyDown={onKey}
    >
      <div className="wl-view">
        <div className="wl-head wl-across">
          <div>
            <div className="ex-kicker">
              {world.cluster} · {order.time} · {order.forecast}
            </div>
            <h3>{world.name} · Basket line</h3>
          </div>
          <button onClick={close}>To chart</button>
        </div>
        <div className="wl-picture">
          <Carriage
            order={order}
            steps={steps}
            focus={focus}
            still={settings.reducedMotion}
            done={done}
            move={move}
          />
          <div className="wl-readings">
            <span>
              Pulls <b>{state.pulls}</b> / {goal}
            </span>
            <span>
              Charge <b>{state.charge}</b> / {crew.battery}
            </span>
            <span>
              Heat <b>{state.heat}</b> / {crew.limit}
            </span>
          </div>
        </div>
        <section className="wl-book">
          <Manifest run={run} help={help} />
          {run.changed && <p>Your equipment or job changed. A new basket is ready.</p>}
          <details>
            <summary>How to deliver</summary>
            <p>
              Read the request. Choose a crossing, take one parcel and repeat. At the last crossing
              look for the right floor. Each pull stays level or moves one floor. “Next” shows what
              is on that floor at the following stop.
            </p>
            <p>
              The crank restores charge and cools the line. The motor is faster. Lifting costs more.
              Wind adds pulls. Blue drops cool the motor. A green envelope is a lost letter. If you
              miss a parcel or a window, undo a pull.
            </p>
            <p>
              {order.hot
                ? 'In this weather the motor heats faster. '
                : order.gust
                  ? 'The wind is especially strong today. '
                  : ''}
              There is no countdown. Finish in {goal} pulls or fewer for a sample. Return the letter
              for a fare. Earn each award once per season here.
            </p>
            <p>
              Up and down choose a floor. E pulls. Right changes power. Left undoes a pull. On a
              controller use A to pull and the shoulder buttons to visit controls.
            </p>
          </details>
          <details>
            <summary>{crew.title} · Your aids and skills</summary>
            <p>
              {crew.domain
                ? crew.role + ' · Mastery ' + crew.rank + ' · ' + workSkills[crew.domain]
                : 'Choose a trade and speciality in Careers to bring a work skill.'}
            </p>
            <p>
              Wear an aid in Wardrobe and service it at the harbour. The rollers supply power to
              your aids. They do not wear them out. Changing jobs or equipment starts a new basket.
            </p>
            <p>
              {crew.packing} delivery routes mastered. Cranking adds up to {crew.charge} charge and
              releases {crew.release} heat.{' '}
              {crew.breeze ? 'Free headwind crossings at departure · ' + crew.breeze + '.' : ''}
            </p>
          </details>
          <details>
            <summary>
              {site.name} · {counts.done} of {counts.total} orders in {world.name}
            </summary>
            <p>
              Each place gets a new order with the season. Your current ticket stays open until you
              deliver or start over. The first delivery takes one day and brings a fare, provisions
              and care for the land.
            </p>
            <p>
              {counts.letters} letters home · {counts.fast} express deliveries.{' '}
              {score
                ? 'Your best here this season is ' + best(score) + ' pulls.'
                : 'No delivery yet at this stop this season.'}
            </p>
            {k > 0 && (
              <button onClick={() => act('restart')}>
                {done ? 'Open today’s ticket' : 'Start over today'}
              </button>
            )}
          </details>
        </section>
      </div>
      <div className="wl-job">
        <div className="wl-ticket">
          <Note
            order={order}
            key={order.ar + order.level}
            help={help}
            flip={() => show(!help)}
            settings={settings}
          />
        </div>
        <section className="wl-controls">
          {done ? (
            <Receipt {...{ st, run, travel, crew, change }} again={() => act('restart')} />
          ) : (
            <>
              <div className="wl-across">
                <strong>
                  {k < 6 ? k + 1 + ' / 6 · ' : ''}
                  {stages[k]}
                </strong>
                {k > 0 && (
                  <button className="ex-link" onClick={() => act('undo')}>
                    Undo pull
                  </button>
                )}
              </div>
              <p role="status">{message || tip}</p>
              {k < 6 && (
                <>
                  <div className="wl-drive" role="group" aria-label="Power">
                    {[false, true].map((v) => (
                      <button
                        key={String(v)}
                        aria-pressed={motor === v}
                        onClick={() => {
                          power(v);
                          tell('');
                        }}
                      >
                        {v ? 'Motor' : 'Hand crank'}
                      </button>
                    ))}
                  </div>
                  <div className="wl-options">
                    {row.map(({ mark, word }, i) => {
                      const result = forecast(i);
                      const distant = Math.abs(state.level - i) > 1;
                      const ahead = landing?.[i]?.word;
                      const text = word ? WORDS[word] : null;
                      return (
                        <div key={i} className="wl-station">
                          <button
                            data-height={i}
                            className={focus === i ? 'wl-point' : ''}
                            aria-disabled={!!result.why}
                            onFocus={() => point(i)}
                            onPointerEnter={() => point(i)}
                            onClick={() => move(i)}
                          >
                            <span className="wl-floor">{heights[i]}</span>
                            <span className="wl-choice">
                              {text ? (
                                <>
                                  <bdi lang="ar" dir="rtl">
                                    {text.ar}
                                  </bdi>
                                  <small>
                                    {text.tr}
                                    {help ? ' · ' + text.en : ''}
                                  </small>
                                </>
                              ) : k === 5 ? (
                                <bdi lang="ar" dir="rtl">
                                  {lines[i]}
                                </bdi>
                              ) : (
                                names[mark] || 'Clear line'
                              )}
                            </span>
                            <small className="wl-cost">
                              {distant
                                ? 'Out of reach'
                                : result.why
                                  ? 'Stalled'
                                  : result.pulls - state.pulls === 1
                                    ? '1 pull'
                                    : result.pulls - state.pulls + ' pulls'}
                            </small>
                          </button>
                          {text && <Listen id={word} />}
                          {landing && (
                            <small className="wl-next">
                              Next ·{' '}
                              {ahead ? (
                                <>
                                  <bdi lang="ar" dir="rtl">
                                    {WORDS[ahead].ar}
                                  </bdi>
                                  {help && ' ' + WORDS[ahead].en}
                                </>
                              ) : (
                                heights[i]
                              )}
                            </small>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {available.length > 0 && (
                    <div className="wl-gear">
                      <label>
                        Use an aid
                        <select
                          value={aid}
                          onChange={(e) => {
                            equip(+e.target.value);
                            tell('');
                          }}
                        >
                          <option value="-1">Keep stowed</option>
                          {available.map((t) => (
                            <option key={t.uid} value={t.slot}>
                              {t.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <small>
                        {active
                          ? packSkills[active.effect] +
                            ' Uses ' +
                            Math.ceil(active.cost / 2) +
                            ' charge.'
                          : 'Once per aid on this trip.'}
                      </small>
                    </div>
                  )}
                </>
              )}
              {k === 6 && bad !== null && (
                <button onClick={() => act('restart')}>Start over</button>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
