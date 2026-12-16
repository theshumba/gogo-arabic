import { useState, useRef, useEffect } from 'react';
import { useMenuPad } from '../../vault/deckInput.js';
import { toDate } from '../../town/town.js';
import { selectTrail } from '../wildlife.js';
import { paddockIds, traits, companionCare } from '../companion.js';
import { breeds, chores } from '../herd.js';
import { sites } from '../field.js';
import { FieldWord } from '../FieldWords.jsx';
import { places } from './places.js';
import { Picture } from './Picture.jsx';
import Walk from './Walk.jsx';
import Lesson, { Lessons } from './Lesson.jsx';
import { openLesson, readLesson, closeLesson } from './school.js';
import { assignment, watchName, chapters } from './journey.js';
import {
  ledger,
  recommended,
  available,
  start,
  lock,
  history,
  resumed,
  result,
  abandon,
  instructions,
  kin,
  progress,
  ribbons,
  record,
  season,
  placeOfDay,
  natures,
  familyMarks,
  standby,
  replay,
  district,
} from './league.js';
import './league.css';

const species = (k) => breeds[k].adult;
const medals = ['', 'One ribbon', 'Two ribbons', 'Three ribbons'];
const role = (i) => (i === 7 ? 'Local final' : i >= 8 ? 'Watch ' + (i - 7) : species(i));
const titles = [
  'Visitor',
  'Path finder',
  'Steady companion',
  'Travelling helper',
  'League veteran',
];
function nameOf(i, entry) {
  return role(i) + ' · ' + entry.name;
}
function stamp(r) {
  return r ? ribbons(r) + '/3' : 'Open';
}
function Cover({ id, day, period, level, position, partner, watch, goal, route, finished }) {
  const m = places[id];
  return (
    <Picture
      view={{
        id,
        watch,
        level,
        season: season(day),
        period,
        dir: 'up',
        row: 0,
        keeper: 11 + id * 4,
        finished,
        route,
        helper: partner?.id,
        coat: partner?.coat,
        head: m.stall > m.start ? 'left' : 'right',
        position: position ?? m.start,
        companion: partner ? m.stall : null,
        goal,
      }}
    />
  );
}
function Team({ s, day, partner, openPaddock }) {
  if (!partner) return null;
  const { kind, member, marks, trait } = partner;
  const p = s.pastures?.[kind],
    animal = p?.herd?.[member],
    h = history(s, kind, member),
    family = kin(p, animal);
  const names = breeds[kind].names;
  return (
    <section className="cc-team">
      <div className="cc-strip">
        <strong>
          {partner.name} · {species(kind)}
        </strong>
        <span>{partner.capacity} steps per break</span>
      </div>
      <p>
        {breeds[kind].coats[partner.coat]} · {traits[trait]} ·{' '}
        {partner.local ? 'Local volunteer' : titles[h.rank]}
      </p>
      <p>
        {natures[trait]} {marks.map((i) => familyMarks[i][1]).join(' ')}
      </p>
      {animal ? (
        <>
          <p>
            {animal.trust} trust · {h.wins} walks in {h.sites.length} districts ·{' '}
            {2 - (day === h.day ? h.today : 0)} left today.
          </p>
          <p>{chores.map(([c], i) => c + ' ' + h.seasons[i]).join(' · ')}</p>
          {!!family.parents.length && (
            <p>
              Family · {family.parents.map((x) => names[x.id]).join(' and ')}.{' '}
              {family.inherited
                ? 'Coat from ' + names[family.inherited.id] + '.'
                : 'A different natural coat.'}
              {family.born != null && ' Born in ' + chores[family.born][0] + '.'}{' '}
              {partner.birth && 'Home season adds three steps.'}
            </p>
          )}
          <p>
            The first walk in a new district adds one trust and one bond. One, three, six and ten
            districts each add a step per break. A trained adult gains two more.
          </p>
        </>
      ) : (
        <p>
          Each season brings a new visiting team. Your own adults can work after six trust and a
          care round. Two jobs each per day, then a day break.
        </p>
      )}
      {!!partner.rule && <p role="status">{partner.rule}</p>}
      <button onClick={openPaddock}>
        {companionCare(s, partner.id)
          ? 'Visit ' + breeds[kind].home
          : 'Meet the ' + partner.id + ' on Trails'}
      </button>
    </section>
  );
}
function Journal({ s, id, day, period, show, select }) {
  const p = progress(s),
    c = chapters[id],
    local = p.districts[id];
  const [pick, choose] = useState(Math.max(0, local.rows.findIndex(Boolean)));
  const row = record(s, id, pick),
    [step, seek] = useState(0);
  const trace = replay(id, row);
  const position = trace.length ? trace[Math.min(step, trace.length - 1)] : undefined;
  return (
    <>
      <div className="cc-strip">
        <strong>Travelling atlas · {p.rank}</strong>
        <button onClick={() => show('gate')}>Back to jobs</button>
      </div>
      <div className="cc-stats">
        <span>{p.stars}/396 ribbons</span>
        <span>{p.visits}/132 walks</span>
        <span>{p.watches}/36 watches</span>
        <span>{p.finals}/12 finals</span>
      </div>
      {p.next && (
        <p>
          Next rank · {p.next[1]} at {p.next[0]} ribbons.
        </p>
      )}
      {p.finals === 12 && (
        <p>
          All twelve final pages are bound. The village copy is in Huda’s schoolroom. Amal carries
          the other on the ferry.
        </p>
      )}
      <div className="cc-split">
        <div>
          <Cover
            {...{ id, day, period, level: local.level, position }}
            route={trace.slice(1, step + 1)}
            watch={!!local.watches}
            finished={local.final}
          />
          {!!trace.length && (
            <label className="cc-range">
              Best route · Step {step}/{trace.length - 1}
              <input
                type="range"
                min="0"
                max={trace.length - 1}
                value={step}
                onChange={(e) => seek(Number(e.target.value))}
              />
            </label>
          )}
        </div>
        <div className="cc-orders">
          <strong>
            {places[id].name} · {local.stars}/33
          </strong>
          <select
            aria-label="Album route"
            value={pick}
            onChange={(e) => {
              choose(Number(e.target.value));
              seek(0);
            }}
          >
            {local.rows.map((row, i) => (
              <option key={i} value={i}>
                {assignment(id, i).name} · {stamp(row)}
              </option>
            ))}
          </select>
          {row ? (
            <>
              <p>{assignment(id, pick).done}</p>
              <p>
                {medals[ribbons(row)]}. {row.plays} visits since {toDate(row.day)}. Best ·{' '}
                {row.best} moves with {row.who}.
              </p>
              <p>
                First reads · {row.words}/{assignment(id, pick).route.length}.{' '}
                {row.beat ? 'Matched the local pace.' : 'Local pace still open.'}{' '}
                {row.extra ? 'Extra task done.' : 'Try the extra task.'}
              </p>
              {local.final && local.watches === 3 && <p className="cc-story">{c.ending}</p>}
            </>
          ) : (
            <p>Walk this route to add its story.</p>
          )}
          <button onClick={() => select(id, pick)}>{row ? 'Walk again' : 'Open route'}</button>
          <details>
            <summary>Seven signs</summary>
            <ol>
              {c.signs.map((k) => (
                <li key={k}>
                  <FieldWord id={k} />
                </li>
              ))}
            </ol>
          </details>
        </div>
      </div>
      <div className="cc-places">
        {places.map((m) => (
          <button
            key={m.id}
            aria-pressed={m.id === id}
            onClick={() => select(m.id, undefined, 'book')}
          >
            <span>
              {m.id + 1} · {m.name}
            </span>
            <small>
              {p.districts[m.id].total}/11 walks · {p.districts[m.id].stars}/33 ribbons
            </small>
          </button>
        ))}
      </div>
    </>
  );
}
function Receipt({ s, run, day, period, select, show }) {
  const { order, m, pace } = instructions(run),
    score = result(run),
    local = district(s, m.id),
    c = chapters[m.id],
    entry = ledger(s).recent;
  const next = recommended(s, m.id, day),
    task = assignment(m.id, next);
  return (
    <>
      <div className="cc-strip">
        <strong>
          {order.name} · {medals[score.stars]}
        </strong>
        <span>
          {m.name} · {local.total}/11
        </span>
      </div>
      <div className="cc-split">
        <Cover
          id={m.id}
          day={day}
          period={period}
          level={local.level}
          watch={local.watches > 0}
          finished
        />
        <section className="cc-orders">
          <p className="cc-story" role="status">
            {order.done}
          </p>
          <strong>
            {score.score} moves · {c.rival} {pace}
          </strong>
          <p>
            {score.beat ? 'You matched the local pace.' : 'Try a shorter route next time.'}{' '}
            {score.extra ? 'Extra ribbon earned.' : 'You can return for the extra ribbon.'} First
            reads · {run.correct}/{order.route.length}.
          </p>
          <p>
            {entry?.first
              ? 'At ' +
                sites[m.home] +
                (run.index >= 8
                  ? ', the crew adds shade and clears up to two disturbance marks.'
                  : run.index === 7
                    ? ', the crew adds shade and garden compost.'
                    : ', the crew brings garden compost.')
              : 'Your best ribbons stay in the album.'}{' '}
            {entry?.bonus && 'The daily crew clears one disturbance and brings extra compost.'}{' '}
            {entry?.first && 'Shade stops at four and compost at nine.'}
          </p>
          {local.final && local.watches === 3 && <p>{c.ending}</p>}
          <button className="fg-gold" onClick={() => select(m.id, next)}>
            Next · {task.name}
          </button>
          <div className="cc-buttons">
            <button onClick={() => select(m.id, run.index)}>Replay</button>
            <button onClick={() => show('book')}>Atlas</button>
            <button onClick={() => select((m.id + 1) % places.length)}>Next place</button>
          </div>
        </section>
      </div>
    </>
  );
}
export default function Circuit({ state: s, save, go, house, advanceDay }) {
  const { day, period } = house.book.town;
  const r = resumed(s),
    plan = ledger(s),
    daily = placeOfDay(day),
    lesson = readLesson(s);
  const student =
    plan.student && s.pastures?.[plan.student.kind]?.herd?.[plan.student.member]
      ? plan.student
      : null;
  const initial = r?.id ?? places[plan.district]?.id ?? daily;
  const [id, visit] = useState(initial),
    [index, pick] = useState(
      () => r?.index ?? lesson?.kind ?? student?.kind ?? recommended(s, initial, day)
    );
  const [member, choose] = useState(lesson?.member ?? student?.member ?? null),
    [kind, type] = useState(0);
  const [section, show] = useState(r ? 'walk' : 'gate'),
    [done, result] = useState(null),
    [warn, tell] = useState('');
  const active = !!r && section === 'walk';
  const ref = useRef(null);
  const c = chapters[id],
    m = places[id],
    local = district(s, id),
    order = assignment(id, index);
  const watch = index >= 8,
    roleId = index < 7 ? index : kind;
  const options = watch ? [] : available(s, roleId, day),
    partner = options.find((a) => a.member === member) ?? options[0];
  function select(next, i, page = 'gate') {
    visit(next);
    pick(i ?? recommended(s, next, day));
    show(page);
    choose(null);
    tell('');
  }
  function exit() {
    if (section === 'gate') go('Trials');
    else show('gate');
  }
  useMenuPad(ref, !active && !lesson, exit);
  useEffect(() => {
    if (!ref.current) return;
    if (section === 'walk' || section === 'receipt')
      ref.current.scrollIntoView?.({ block: 'start' });
    else if (ref.current.closest('.fg-book')) ref.current.closest('.fg-book').scrollTop = 0;
  }, [section, id]);
  function launch() {
    const next = start(s, id, index, roleId, partner?.member ?? -1, day, period);
    if (next === s) {
      tell('Choose an available helper or another job.');
      return;
    }
    save(next);
    show('walk');
    tell('');
  }
  function paddock() {
    if (!companionCare(s, paddockIds[roleId])) {
      if (s.reserve.cup) {
        tell('Finish your shore cup to switch trails.');
        return;
      }
      save(selectTrail(s, paddockIds[roleId]));
      go('Trails');
      return;
    }
    save({ ...s, pastureKind: roleId });
    go('Paddock');
  }
  const gate = lock(s, id, index, day);
  const params = { s, id, day, period, select, show };
  const next = recommended(s, id, day);
  return (
    <div ref={ref} className="cc-panel">
      {lesson ? (
        <Lesson {...{ s, save, day, period, go, lesson }} close={() => save(closeLesson(s))} />
      ) : active ? (
        <Walk
          {...{ r, save, day, go }}
          state={s}
          home={() => show('gate')}
          receipt={(run) => {
            result(run);
            show('receipt');
          }}
        />
      ) : section === 'receipt' && done ? (
        <Receipt {...params} run={done} />
      ) : section === 'book' ? (
        <Journal key={id} {...params} />
      ) : (
        <>
          <div className="cc-strip">
            <strong>Keepers’ league · {toDate(day)}</strong>
            <button aria-pressed={id === daily} onClick={() => select(daily)}>
              Today’s place
            </button>
            <button onClick={() => show('book')}>Travelling atlas</button>
          </div>
          {r && (
            <div className="cc-resume">
              <div>
                <strong>On foot · {assignment(r.id, r.index).name}</strong>
                <br />
                {places[r.id].name} · Stage {r.leg + 1}
              </div>
              <button
                className="fg-gold"
                onClick={() => {
                  select(r.id, r.index, 'walk');
                }}
              >
                Resume walk
              </button>
              <button
                onClick={() => {
                  if (warn === 'End this walk?') {
                    save(abandon(s));
                    tell('');
                  } else tell('End this walk?');
                }}
              >
                {warn === 'End this walk?' ? 'Yes, end it' : 'Leave job'}
              </button>
            </div>
          )}
          <div className="cc-split">
            <section>
              <div className="cc-nav">
                <button aria-label="Previous place" onClick={() => select((id + 11) % 12)}>
                  ←
                </button>
                <select
                  aria-label="League place"
                  value={id}
                  onChange={(e) => select(Number(e.target.value))}
                >
                  {places.map((k) => (
                    <option key={k.id} value={k.id}>
                      {k.id + 1} · {k.name}
                    </option>
                  ))}
                </select>
                <button aria-label="Next place" onClick={() => select((id + 1) % 12)}>
                  →
                </button>
              </div>
              <Cover
                id={id}
                day={day}
                period={period}
                level={local.level}
                partner={partner}
                watch={!!local.watches}
                goal={watch ? null : order.route[0]}
                finished={local.final}
              />
              <div className="cc-stats">
                <span>{local.service}/7 jobs</span>
                <span>{local.watches}/3 watches</span>
                <span>{local.final ? 'Final won' : '1 final'}</span>
                <span>{local.stars}/33 ribbons</span>
              </div>
            </section>
            <section className="cc-orders">
              <strong>
                {c.rival} · {c.craft}
              </strong>
              <p>{c.problem}</p>
              <select
                aria-label="League job"
                value={index}
                onChange={(e) => select(id, Number(e.target.value))}
              >
                <optgroup label="Partner jobs">
                  {c.projects.slice(0, 7).map((item, i) => (
                    <option key={i} value={i}>
                      {nameOf(i, item)} · {stamp(local.rows[i])}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={'Observe the ' + m.watch}>
                  {c.watch.map((item, i) => (
                    <option key={i} value={i + 8}>
                      {nameOf(i + 8, assignment(id, i + 8))} · {stamp(local.rows[i + 8])}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Team final">
                  <option value={7}>
                    {order.index === 7 ? order.name : c.projects[7].name} · {stamp(local.rows[7])}
                  </option>
                </optgroup>
              </select>
              <p className="cc-story">{order.brief}</p>
              {watch ? (
                <div>
                  <strong>{watchName(id)} watch · </strong>
                  <FieldWord id={order.word} />
                </div>
              ) : (
                <div className="cc-crew">
                  {index === 7 && (
                    <select
                      aria-label="Final team"
                      value={kind}
                      onChange={(e) => {
                        type(Number(e.target.value));
                        choose(null);
                      }}
                    >
                      {paddockIds.map((k, i) => (
                        <option key={k} value={i}>
                          {species(i)}
                        </option>
                      ))}
                    </select>
                  )}
                  <select
                    aria-label="Walking partner"
                    value={partner.member}
                    onChange={(e) => choose(Number(e.target.value))}
                  >
                    {options.map((a) => (
                      <option key={a.member} value={a.member}>
                        {a.name} ·{' '}
                        {a.local ? 'visiting ' + a.id : a.rule ? 'at home' : traits[a.trait]}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              {gate || partner?.rule ? (
                <p role="status">{gate || partner.rule}</p>
              ) : (
                !r && (
                  <button className="fg-gold" onClick={launch}>
                    {watch ? 'Start wildlife watch' : 'Walk with ' + partner.name}
                  </button>
                )
              )}
              {!!warn && <p role="status">{warn}</p>}
              <div className="cc-buttons">
                {next !== index && <button onClick={() => select(id, next)}>Suggested</button>}
                <button onClick={() => select(id, watch ? 0 : Math.min(10, 8 + local.watches))}>
                  {watch ? 'Partner jobs' : watchName(id) + ' watch'}
                </button>
                {index !== 7 && <button onClick={() => select(id, 7)}>Final</button>}
              </div>
              <small>
                {watch
                  ? 'Read three compass clues. Observe from the marked trail.'
                  : order.route.length +
                    ' signs. Walk, read a sign and choose a quiet place to rest.'}{' '}
                No timer.
              </small>
            </section>
          </div>
          <details className="cc-more">
            <summary>How the league works</summary>
            <p>
              Choose any place and tap a partner job. Use the numbered mats or move one tile at a
              time. Read Arabic at each sign, with translations on request. Your keeper walks
              against a local route record.
            </p>
            <p>
              Finish three partner jobs and a watch here to enter the final. Each watch has two
              follow-ups. Return another day or finish another partner job. Complete a place to earn
              all 33 ribbons, even across several attempts.
            </p>
            <p>
              First jobs add garden compost at {sites[m.home]}. New watches add shade and clear
              disturbance. Place bunting appears after a final. Today’s crew at {places[daily].name}{' '}
              {plan.daily === day
                ? 'has already helped.'
                : 'will bring extra compost and clear one disturbance.'}
            </p>
            <p>
              {standby[season(day)]} breaks cost one move this season. Your own partners can gain
              favourite places from both parents. Seasonal bonuses use the household date.
            </p>
          </details>
          {!!partner && <Team s={s} day={day} partner={partner} openPaddock={paddock} />}
          {!!partner && !partner.local && (
            <Lessons
              s={s}
              kind={roleId}
              member={partner.member}
              day={day}
              study={(i) => save(openLesson(s, roleId, partner.member, i, day))}
            />
          )}
          <div className="cc-buttons">
            <button onClick={() => go('Trials')}>Yard trials</button>
            <button onClick={() => go('Trails')}>Explore Trails</button>
            <button
              disabled={!!r}
              onClick={() => {
                if (advanceDay(s)) tell('A new household day has begun.');
              }}
            >
              Next household day
            </button>
          </div>
          <small>Original league stories in draft. Arabic signs use the village wordbook.</small>
        </>
      )}
    </div>
  );
}
