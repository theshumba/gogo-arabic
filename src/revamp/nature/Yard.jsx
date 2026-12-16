import Pocket from './Pocket.jsx';
import { notebook } from './slips.js';
import { benefit, watchBenefit } from './benefits.js';
import Desk from './Desk.jsx';
import { signed, roomCount, request } from './rooms.js';
import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { times, toDate, wares } from '../town/town.js';
import { selectTrail, wildlife, takeAlong } from './wildlife.js';
import { companionCare, trainee, paddockIds } from './companion.js';
import { breeds } from './herd.js';
import { FieldWord } from './FieldWords.jsx';
import { roles, reserves } from './shifts.js';
import { Picture, YardMap } from './YardMap.jsx';
import { atStop, yards, targets } from './yards.js';
import {
  programme,
  seasonIndex,
  chosen,
  current,
  begin,
  station,
  options,
  match,
  help,
  routeFor,
  handIn,
  closeWords,
  closeWord,
  history,
  level,
  origin,
  trialRival,
  trialRule,
  trialPace,
  helpers,
  visitors,
  trialNames,
  won,
  stamp,
  select,
  abandon,
  buy,
  upgraded,
  upgrades,
  ranking,
  applyCare,
  deposit,
  status,
  shiftOf,
} from './keeperJobs.js';
import './yard.css';

const Card = ({ id, show = true }) => <FieldWord id={id} listen={false} explain={show} />;
const visitor = (id) => !!reserves[id];
const promptFor = (run) =>
  routeFor(run)
    .stops.slice(0, run.index)
    .map((x) => x.station);
function Note({ text }) {
  return (
    <p className="y-note" role="status">
      {text}
    </p>
  );
}
function Header({ house, t, running, advanceDay }) {
  const [asking, ask] = useState(false);
  function advance() {
    advanceDay();
    ask(false);
  }
  return (
    <>
      <div className="fg-row">
        <strong>
          {toDate(t.day)} · {times[t.period]} · {t.coins} coins
        </strong>
        {!running && (
          <div className="y-inline">
            <button onClick={() => house.change('town', { ...t, period: (t.period + 1) % 3 })}>
              Change light
            </button>
            <button onClick={() => ask(!asking)} aria-expanded={asking}>
              Next day
            </button>
          </div>
        )}
      </div>
      {!running && asking && (
        <div className="fg-caption">
          <p>
            The farm, town, shop and keeper move forward together. The animals rest safely between
            visits.
          </p>
          <div className="fg-actions">
            <button onClick={advance}>Start {toDate(t.day + 1)}</button>
            <button onClick={() => ask(false)}>Stay today</button>
          </div>
        </div>
      )}
    </>
  );
}
function Progress({ run }) {
  const data = routeFor(run),
    race = run.round != null;
  const i = run.index;
  const rival = race ? trialRival(run.id, run.round) : null;
  const pace = race ? trialPace(run) : null;
  return (
    <>
      <div className="fg-row">
        <b>{data.name}</b>
        <span>
          {i === data.stops.length
            ? 'Keeper’s desk'
            : 'Stop ' + (i + 1) + ' of ' + data.stops.length}
        </span>
      </div>
      <progress max={data.stops.length} value={i} aria-label="Stops complete" />
      {race && (
        <p className="fg-caption">
          {pace.used} turns · {rival.name} finishes in {pace.rivalTurns}.{' '}
          {pace.margin < 0 ? 'Finish for practice or try again.' : pace.margin + ' left.'}
          <small>
            One turn per step. A wrong slip costs three.{' '}
            {run.bench ? 'Your bench forgives one slip.' : ''}{' '}
            {run.prepared ? 'Desk bonus included.' : ''} Take all the time you need.
          </small>
        </p>
      )}
    </>
  );
}
function ReturnCard({ t, s, run, finish, assist }) {
  const [message, say] = useState('');
  const id = run.id,
    word = closeWord(run);
  return (
    <div className="y-pair">
      <div>
        <Picture {...{ t, s, id, run }} inside here={promptFor(run)} />
        <p>
          {visitor(id)
            ? 'The keeper makes the record from the observation room. Wild visitors stay on the other side of the rail.'
            : 'The keeper files the work slip and settles your partner for a rest.'}
        </p>
      </div>
      <div>
        <Progress run={run} />
        <h3>Sign the ledger</h3>
        <p>
          “I have the route. Which of your slips says <strong>{WORDS[word].en}</strong>?”
        </p>
        <div className="fg-actions">
          {closeWords(run).map((k) => (
            <button
              key={k}
              onClick={() => {
                if (k !== word) say(WORDS[k].tr + ' means ' + WORDS[k].en + '. Pick another slip.');
                finish(k);
              }}
            >
              <Card id={k} show={run.assisted} />
            </button>
          ))}
        </div>
        {!run.assisted && <button onClick={assist}>Show meanings</button>}
        <Note text={message} />
      </div>
    </div>
  );
}
function Playing({ t, s, run, update, save }) {
  const [busy, moving] = useState(false),
    [message, notice] = useState(''),
    [asking, ask] = useState(false);
  const task = station(run);
  const goal = task && targets[task.station];
  const near = atStop(yards[run.id], run.pos);
  const correctPlace = task && task.station === near;
  function assist() {
    update(help(t));
  }
  function finish(k) {
    const next = handIn(t, k);
    if (next === t) return;
    const ok = update(next);
    if (ok && k === closeWord(run)) {
      const cared = applyCare(s, run);
      if (cared !== s) save(cared);
    }
  }
  if (!task) return <ReturnCard {...{ t, s, run, finish, assist }} />;
  return (
    <>
      <div className="y-small-target">
        <span>
          Stop {run.index + 1}/{routeFor(run).stops.length} · Find
        </span>
        <Card id={goal[1]} show={run.assisted} />
        {!run.assisted && !correctPlace && (
          <button onClick={assist} disabled={busy}>
            Hint
          </button>
        )}
      </div>
      <div className="y-pair">
        <YardMap {...{ t, s, run, update, busy, moving, notice }} />
        <div>
          <Progress run={run} />
          <div className="fg-caption">
            <span>Find this place</span>
            <div className="y-word">
              <Card id={goal[1]} show={run.assisted} />
            </div>
            {busy ? (
              <p>On the path.</p>
            ) : correctPlace ? (
              <>
                <b>{goal[0]} reached.</b>
                <p>
                  Hand over the slip for <strong>{WORDS[task.word].en}</strong>.
                </p>
                <div className="fg-actions">
                  {options(run).map((w) => (
                    <button
                      key={w}
                      onClick={() => {
                        const next = match(t, w);
                        if (next === t) return;
                        notice(
                          w === task.word
                            ? 'Accepted · ' + WORDS[w].tr + ' · ' + WORDS[w].en
                            : WORDS[w].tr + ' means ' + WORDS[w].en + '. Try again.'
                        );
                        update(next);
                      }}
                    >
                      <Card id={w} show={run.assisted} />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                {near && (
                  <small>
                    Here · <Card id={targets[near][1]} />
                  </small>
                )}
                <p>Tap the matching place or choose it in the list.</p>
              </>
            )}
            {!run.assisted && (
              <button onClick={assist} disabled={busy}>
                {correctPlace ? 'Show meanings' : 'Show where'}
              </button>
            )}
            {run.assisted && !correctPlace && (
              <small>The keeper marked your next stop in gold.</small>
            )}
          </div>
          <Note text={message} />
          <p>{routeFor(run).reason}</p>
          <button disabled={busy} onClick={() => ask(!asking)}>
            Leave route
          </button>
          {asking && (
            <div className="fg-actions">
              <button onClick={() => update(abandon(t))}>Set this route aside</button>
              <button onClick={() => ask(false)}>Keep going</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
function LinkToTrail({ id, s, save, go }) {
  return (
    <button
      disabled={!!s.reserve.cup}
      onClick={() => {
        save(selectTrail(s, id));
        go('Trails');
      }}
    >
      Follow {wildlife[id].name.toLowerCase()} tracks
    </button>
  );
}
function PickAnimal({ t, s, id, update }) {
  return (
    <div className="fg-row">
      <select
        aria-label="Keeper assignment"
        value={id}
        onChange={(e) => update(select(t, e.target.value))}
      >
        {[helpers, visitors].map((set, j) => (
          <optgroup key={j} label={j ? 'Return watches' : 'Domestic partners'}>
            {set.map((k) => (
              <option key={k} value={k}>
                {wildlife[k].name} · {programme[k].title} · {level(t, k)}/3
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <b>{ranking(t, s).rank}</b>
    </div>
  );
}
function PartnerStatus({ s, id }) {
  const pet = companionCare(s, id),
    adult = trainee(s, id);
  if (!pet)
    return (
      <p>
        {origin(id)} · {s.reserve.book[id] ? 'Recorded' : 'First sighting needed'}
      </p>
    );
  return (
    <p>
      {adult ? breeds[paddockIds.indexOf(id)].names[adult.id] + ' · ' : ''}
      Bond {pet.bond}/30 · {pet.needs.some(Boolean) ? 'Waiting for care' : 'Rested'}
      {adult && <small>Trusted paddock partner · Two extra turns at trials.</small>}
    </p>
  );
}
function Work({ t, s, save, id, update, go }) {
  const next = shiftOf(t, id),
    permission = status(t, s, id);
  const wild = visitor(id),
    count = level(t, id);
  const active = history(t, id);
  function open(panel) {
    if (!wild && companionCare(s, id)) {
      const next = takeAlong(s, id);
      save(panel === 'Paddock' ? { ...next, pastureKind: paddockIds.indexOf(id) } : next);
    }
    go(panel);
  }
  return (
    <div>
      <strong>
        {programme[id].title} · {wildlife[id].name}
      </strong>
      <PartnerStatus {...{ s, id }} />
      <progress aria-label="Shifts towards badge" max={3} value={count} />
      <small>
        {count === 3
          ? 'Badge earned · ' + programme[id].badge
          : count + '/3 days towards ' + programme[id].badge}
      </small>
      <p>
        {count === 3
          ? wild
            ? 'Local patrol'
            : 'While travelling together'
          : 'Unlock on day three'}{' '}
        · {benefit[id] ?? watchBenefit}
      </p>
      {(!wild || count < 3) && (
        <>
          <h3>{next.name}</h3>
          <p>{next.reason}</p>
        </>
      )}
      {permission ? (
        <div className="fg-caption">
          <p>{permission}</p>
          {(wild || !companionCare(s, id)) && count !== 3 && (
            <LinkToTrail {...{ s, save, id, go }} />
          )}
          {s.reserve.cup && <p>Finish your active cup at the shore first.</p>}
        </div>
      ) : (
        <>
          <button className="fg-gold" onClick={() => update(begin(t, s, id))}>
            {wild ? 'Start watch' : 'Start shift'}
          </button>
          <p>{deposit(t, id)} coins for the work. One shift per partner per household day.</p>
        </>
      )}
      {count > 0 && (
        <small>
          Completed {active.count} · Last visit {toDate(active.day)}
        </small>
      )}
      {!wild && (
        <div className="fg-actions">
          {companionCare(s, id) && (
            <>
              <button onClick={() => open('Sanctuary')}>Companion care</button>
              <button onClick={() => open('Paddock')}>Family paddock</button>
            </>
          )}
          <button onClick={() => go('Trials')}>Field trials</button>
        </div>
      )}
      {wild && (
        <p>
          Observe from the hide. The keeper and patrol handle every rescue. No handling or feeding
          of wildlife.
        </p>
      )}
    </div>
  );
}
function Trials({ s, t, id, go, save, update }) {
  return (
    <div>
      <b>
        {programme[id].title} · {wildlife[id].name}
      </b>
      <PartnerStatus {...{ s, id }} />
      {signed(s, id, t.day) && !visitor(id) && (
        <small>Supply order complete · Two extra turns today.</small>
      )}
      {visitor(id) ? (
        <p>Only the seven domestic partners enter field trials. Pick one above.</p>
      ) : (
        <>
          <p>
            Walk the route with a local rival in pink. Each step costs a turn. Match their time or
            finish ahead to earn a badge. There is no entry fee.
          </p>
          {trialNames.map((name, i) => {
            const rule = trialRule(t, s, id, i),
              score = stamp(t, id, i),
              rival = trialRival(id, i);
            const sample = {
              id,
              round: i,
              season: seasonIndex(t),
              index: 0,
              expert: !!trainee(s, id),
              prepared: signed(s, id, t.day),
              misses: 0,
              steps: 0,
            };
            return (
              <article className="y-line" key={name}>
                <div className="fg-row">
                  <strong>
                    {name}
                    {won(t, id, i) ? ' · Won' : ''}
                  </strong>
                  {!rule && (
                    <button onClick={() => update(begin(t, s, id, i))}>Enter {name}</button>
                  )}
                </div>
                <small>
                  {rival.name} · {trialPace(sample).rivalTurns} turns
                </small>
                {score && (
                  <p>
                    Best · {score.used} turns ·{' '}
                    {score.margin < 0 ? -score.margin + ' behind' : score.margin + ' ahead'}
                    {score.assisted ? ' · Guided' : ''}
                  </p>
                )}
                {rule && <p>{rule}</p>}
              </article>
            );
          })}
        </>
      )}
      <div className="fg-actions">
        <button onClick={() => go('Yard')}>Keeper’s yard</button>
        {!visitor(id) && companionCare(s, id) && (
          <button
            onClick={() => {
              save(takeAlong(s, id));
              go('Sanctuary');
            }}
          >
            Care for partner
          </button>
        )}
      </div>
    </div>
  );
}
function Passport({ t, s, update }) {
  const rank = ranking(t, s);
  return (
    <>
      <h3>{rank.rank}</h3>
      {rank.next && (
        <div className="fg-caption">
          {rank.next.title} · {rank.next.ask}. {rank.next.count}/{rank.next.target}
        </div>
      )}
      <p>
        {roomCount(s)}/12 rooms helped · {rank.work}/7 working partners · {rank.protectedSites}/5
        watches · {rank.trials}/21 trial wins · {rank.surveyed}/24 protected survey areas
      </p>
      <div className="fg-notes">
        {Object.keys(programme).map((k) => (
          <article key={k}>
            <strong>{programme[k].badge}</strong>
            <span>
              {wildlife[k].name} · {level(t, k) === 3 ? 'Earned' : level(t, k) + '/3'}
            </span>
            {s.reserve.rooms?.[k]?.visits > 0 && (
              <small>Desk visits · {s.reserve.rooms[k].visits}</small>
            )}
            {roles[k] && (
              <small>{trialNames.filter((_, i) => won(t, k, i)).length}/3 trials won</small>
            )}
            <button onClick={() => update(select(t, k))} disabled={chosen(t) === k}>
              {chosen(t) === k ? 'Selected' : 'Choose ' + wildlife[k].name.toLowerCase()}
            </button>
          </article>
        ))}
      </div>
      <h3>Yard workshop</h3>
      {upgrades.map((item, i) => (
        <div className="y-line" key={i}>
          <div className="fg-row">
            <strong>{item.name}</strong>
            <button
              disabled={upgraded(t, i) || t.coins < item.cost}
              onClick={() => update(buy(t, i))}
            >
              {upgraded(t, i) ? 'Installed' : 'Build · ' + item.cost + ' coins'}
            </button>
          </div>
          <Card id={item.word} />
          <p>{item.hint}</p>
        </div>
      ))}
    </>
  );
}
function Completion({ t, id }) {
  const last = t.keepers?.last;
  if (!last || last.id !== id || last.finished !== t.day) return null;
  const route = routeFor(last);
  return (
    <div className="fg-caption y-complete" role="status">
      <b>
        {route.name} ·{' '}
        {last.round == null ? 'Signed off' : last.margin < 0 ? 'Practice finish' : 'Trial won'}
      </b>
      <p>{route.ending}</p>
      {last.round == null ? (
        <p>
          {last.paid} coins added to the household purse
          {last.gifts.map((i, j) => (
            <span key={j}> · {WORDS[wares[i]].en} for town</span>
          ))}
        </p>
      ) : (
        <p>
          {last.used} turns · {Math.abs(last.margin)} {last.margin >= 0 ? 'ahead' : 'behind'} ·{' '}
          {trialRival(id, last.round).name}
        </p>
      )}
      <small>
        {last.assisted ? 'Guided route' : 'No hints'} · {last.misses} corrections
      </small>
    </div>
  );
}

export default function Yard({ state: s, save, go, house, tab = 'Yard', advanceDay }) {
  const t = house.book.town;
  const run = current(t);
  const id = run?.id ?? chosen(t);
  const update = (next) => house.change('town', next);
  const [inside, view] = useState(false),
    [show, chart] = useState(false);
  const [study, reading] = useState(false);
  const { due } = notebook(t);
  const trials = tab === 'Trials';
  const room = inside === id;
  const close = () => view(false);
  const job = request(s, id, t.day);
  const here = room ? ['food', 'wash', 'home'].slice(0, job.record.index) : [];

  return (
    <section className="y-guide">
      <Header {...{ house, t, running: !!run, advanceDay }} />
      {run ? (
        <Playing key={run.id + ':' + run.day} {...{ s, t, save, update, run }} />
      ) : (
        <>
          <PickAnimal {...{ t, s, id, update }} />
          <div className="y-pair">
            <div>
              <Picture {...{ s, t, id, here }} inside={room} />
              <div className="fg-row">
                <strong>{yards[id].name}</strong>
                <button onClick={() => view(room ? false : id)}>
                  {room ? 'Outside' : 'Inside'}
                </button>
              </div>
              {!room && (
                <small>
                  Inside · {job.info.title} ·{' '}
                  {job.record.index === 3
                    ? 'Done today'
                    : visitor(id)
                      ? 'Help protect the bank'
                      : 'Help the keeper and earn two trial turns'}
                </small>
              )}
              <Completion {...{ t, id }} />
              <div className="fg-actions">
                <button
                  onClick={() => {
                    chart(!show);
                    reading(false);
                  }}
                  aria-expanded={show}
                >
                  {show ? 'Close record' : 'Badges and workshop'}
                </button>
                <button
                  onClick={() => {
                    reading(!study);
                    chart(false);
                  }}
                  aria-expanded={study}
                >
                  {study ? 'Close slips' : 'Read slips' + (due.length ? ' · ' + due.length : '')}
                </button>
              </div>
              {show && <Passport {...{ t, s, update }} />}
              {study && <Pocket {...{ t, update }} />}
            </div>
            {room ? (
              <Desk {...{ s, save, t, id, go, close }} />
            ) : trials ? (
              <Trials {...{ t, s, id, save, go, update }} />
            ) : (
              <Work {...{ t, s, id, save, go, update }} />
            )}
          </div>
        </>
      )}
      <small className="y-credit">
        The keeper’s stories are drafts. Arabic cards come from the game’s word book. No live
        opponents or timed reading.
      </small>
    </section>
  );
}
