import { useState } from 'react';
import {
  athletes,
  badges,
  ban,
  editDraft,
  modes,
  pick,
  sideCount,
  styles,
  tactics,
  teamColours,
} from './athletes.js';
import { matchConfig, seasonGames, standing } from './scoreboard.js';
import { seasons, weatherRule } from './arena.js';
import { courses, roles } from './match.js';
import { WORDS } from '../../data/opening/learning.js';
const portrait = import.meta.env.BASE_URL + 'assets/opening/people.png';
export function Head({ id }) {
  return (
    <span className="ba-portrait" aria-hidden="true">
      <span
        style={{
          backgroundImage: 'url(' + portrait + ')',
          backgroundPosition: '0 -' + athletes[id].row * 24 + 'px',
        }}
      />
    </span>
  );
}
export function Skills({ id }) {
  const a = athletes[id];
  return (
    <div className="ba-guide">
      <div className="ba-skills">
        {a.skills.map((skill, i) => (
          <div key={skill.name}>
            <strong>
              {i + 1} · {skill.name}
            </strong>
            <p>{skill.detail}</p>
            <small>
              {skill.cost} stamina · Rest {Math.max(5, skill.cd - (a.role === 3 ? 2 : 0))} beats
            </small>
          </div>
        ))}
      </div>
      <p>
        <b>{a.passive[0]}</b> · {a.passive[1]}
      </p>
    </div>
  );
}
export function Bio({ id }) {
  const a = athletes[id];
  return (
    <div className="ba-story">
      <div className="ba-line">
        <Head id={id} />
        <div>
          <strong>{a.name}</strong>
          <small>
            {a.title} · {a.type} · {a.capacity} stamina
          </small>
        </div>
      </div>
      <p>{a.line}</p>
      <p>{a.history}</p>
      <Skills id={id} />
    </div>
  );
}

export function Uniforms({ config, active, choose }) {
  const n = sideCount(config.format);
  const open = config.format === 'open';
  return (
    <div className={'ba-rowers ba-' + config.format}>
      {config.picks.map((id, i) => {
        const team = Math.floor(i / n);
        return (
          <button
            key={i}
            className={'ba-side-' + team}
            aria-pressed={i === active}
            aria-label={
              'Inspect ' + athletes[id].name + ' · ' + teamColours[team] + ' ' + ((i % n) + 1)
            }
            onClick={() => choose(i)}
          >
            <Head id={id} />
            <small>{open ? teamColours[i] : athletes[id].name.split(' ')[0]}</small>
          </button>
        );
      })}
    </div>
  );
}
export function Draft({ league, course, change, back }) {
  const [filter, setFilter] = useState(-1),
    [query, search] = useState(''),
    [seat, select] = useState(0),
    [starred, toggle] = useState(false);
  const d = league.draft,
    cfg = matchConfig(league, course);
  const [focus, setFocus] = useState(cfg.picks[0]);
  const focusName = athletes[focus].name;
  const pool = athletes.filter(
    (a) =>
      (filter === -1 || a.role === filter) &&
      (!starred || league.favourites.includes(a.id)) &&
      [a.name, a.job, a.title, a.type].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  );
  const dirty = cfg.ranked && seat >= sideCount(cfg.format);
  const inUse = cfg.picks.indexOf(focus),
    banned = d.bans.includes(focus);
  const marked = league.favourites.includes(focus);
  const save = (draft) => change({ ...league, draft });
  const changeSeat = (i) => {
    select(i);
    setFocus(cfg.picks[i]);
  };
  return (
    <>
      <div className="ba-line">
        <h3>Pick the teams</h3>
        <button onClick={back}>Done</button>
      </div>
      <p>
        Pick a place in the line, then a runner. You control the first runner in gold. A ban takes a
        runner out of both teams.
      </p>
      <Uniforms config={cfg} active={seat} choose={changeSeat} />
      <div className="ba-line">
        <button
          disabled={!!cfg.ranked}
          onClick={() => save(editDraft(d, { shuffle: true, seed: d.seed + 1 }))}
        >
          Fill around captain
        </button>
        <strong>Bans {d.bans.length}/4</strong>
        {d.bans.map((id) => (
          <button key={id} onClick={() => save(ban(d, id))}>
            Restore {athletes[id].name}
          </button>
        ))}
      </div>
      {cfg.ranked && <p>The league chooses its own rivals from the remaining runners.</p>}
      <div className="ba-columns">
        <section>
          <div className="ba-line">
            <input
              aria-label="Find a runner"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="Name, job or type"
              type="search"
            />
            <select
              aria-label="Role"
              value={filter}
              onChange={(e) => setFilter(Number(e.target.value))}
            >
              <option value={-1}>All roles</option>
              {roles.map((name, i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
            <button aria-pressed={starred} onClick={() => toggle(!starred)}>
              Favourites
            </button>
          </div>
          <small>
            {pool.length} of {athletes.length} runners
          </small>
          <div className="ba-pool" key={[filter, query, starred].join()}>
            {pool.map((a) => (
              <button
                className="ba-line"
                aria-pressed={focus === a.id}
                onClick={() => setFocus(a.id)}
                key={a.id}
              >
                <Head id={a.id} />
                <span>
                  {a.name}
                  <small>
                    {a.title} · {a.type}
                    {d.bans.includes(a.id)
                      ? ' · Banned'
                      : cfg.picks.includes(a.id)
                        ? ' · Picked'
                        : ''}
                  </small>
                </span>
              </button>
            ))}
            {!pool.length && <p>Try another role or clear the name.</p>}
          </div>
        </section>
        <section>
          <div className="ba-line">
            <button
              className="ba-main"
              disabled={banned || dirty || seat === inUse}
              onClick={() => save(pick(d, seat, focus))}
            >
              {dirty
                ? 'League pick'
                : seat === inUse
                  ? 'In this place'
                  : (inUse >= 0 ? 'Swap with ' : 'Replace ') + athletes[cfg.picks[seat]].name}
            </button>
            <button
              disabled={!banned && d.bans.length === 4}
              onClick={() => {
                if (inUse === seat) select(0);
                save(ban(d, focus));
              }}
            >
              {banned ? 'Lift ban' : 'Ban ' + focusName}
            </button>
            <button
              aria-pressed={marked}
              onClick={() =>
                change({
                  ...league,
                  favourites: marked
                    ? league.favourites.filter((id) => id !== focus)
                    : [...league.favourites, focus],
                })
              }
            >
              {marked ? 'Saved' : 'Save favourite'}
            </button>
          </div>
          <Bio id={focus} />
        </section>
      </div>
    </>
  );
}
export function Lobby({ league, course, change, show, start, calmDefault }) {
  const d = league.draft,
    cfg = matchConfig(league, course);
  const [spot, focus] = useState(0);
  const runner = athletes[cfg.picks[spot] ?? cfg.picks[0]];
  const mode = d.watching ? 2 : d.ranked ? 1 : 0;
  function save(patch) {
    focus(0);
    change({ ...league, draft: editDraft(d, patch) });
  }
  return (
    <>
      <div className="ba-line ba-season">
        <strong>
          {seasons[league.year % 4]} · Season {league.year + 1}
        </strong>
        <span>
          {standing(league.ranking)} · {league.ranking} rating
        </span>
        <button onClick={() => show('table')}>Standings</button>
        <button onClick={() => show('tapes')}>Replays · {league.results.length}</button>
      </div>
      <div className="ba-columns">
        <section>
          <div className="ba-modes">
            {['Practice', 'Ranked', 'Watch bots'].map((name, i) => (
              <button
                key={name}
                aria-pressed={mode === i}
                onClick={() => save({ ranked: i === 1, watching: i === 2 })}
              >
                {name}
              </button>
            ))}
          </div>
          {cfg.ranked ? (
            <h3>
              {courses[cfg.course].name} · {cfg.opponent}
            </h3>
          ) : (
            <label>
              Pitch
              <select value={cfg.course} onChange={(e) => save({ route: Number(e.target.value) })}>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <small>
            {courses[cfg.course].weather} · {weatherRule[courses[cfg.course].weather]}
          </small>
          <p>
            Light a tower by staying in its ring. Your colour scores while it stays lit. The double
            lane changes every 30 beats.
          </p>
          <div className="ba-modes">
            {modes.map(([id, label]) => (
              <button key={id} aria-pressed={id === d.format} onClick={() => save({ format: id })}>
                {label}
              </button>
            ))}
          </div>
          <p>{modes.find(([id]) => id === d.format)[2]}</p>
          <label>
            Opposition
            <select
              disabled={cfg.ranked}
              value={cfg.difficulty}
              onChange={(e) => save({ difficulty: Number(e.target.value) })}
            >
              {styles.map((name, i) => (
                <option value={i} key={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          {!cfg.watching && (
            <>
              <label>
                Starting badge
                <select value={d.badge} onChange={(e) => save({ badge: Number(e.target.value) })}>
                  {badges.map((badge, i) => (
                    <option value={i} key={badge.name}>
                      {badge.name}
                    </option>
                  ))}
                </select>
              </label>
              <small>{badges[d.badge].detail}</small>
              {d.format !== 'open' && (
                <>
                  <label>
                    Team plan
                    <select
                      value={d.tactic ?? 0}
                      onChange={(e) => save({ tactic: Number(e.target.value) })}
                    >
                      {tactics.map(([name], i) => (
                        <option key={name} value={i}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <small>{tactics[d.tactic]?.[1] ?? tactics[0][1]}</small>
                </>
              )}
            </>
          )}
          <div className="ba-line">
            <label>
              <input
                type="checkbox"
                checked={d.calm ?? calmDefault}
                onChange={(e) => save({ calm: e.target.checked })}
              />{' '}
              Calm turns
            </label>
            <span className="ba-lang" lang="ar" dir="rtl">
              {WORDS.fariq.ar}
            </span>
          </div>
          <small>
            {d.calm
              ? 'Each order advances four beats. There is no timer.'
              : 'Live play lasts 48 seconds. Pause any time.'}
          </small>
          {cfg.ranked && (
            <p>
              Fixture {league.week + 1} of {seasonGames}. Leaving counts as a loss. Closing saves
              your place.
            </p>
          )}
          <button className="ba-main ba-start" onClick={start}>
            {cfg.watching ? 'Watch fixture' : 'Start arena'}
          </button>
        </section>
        <section>
          <div className="ba-line">
            <strong>{cfg.watching ? 'On the field' : 'Your team runs in gold'}</strong>
            <button onClick={() => show('draft')}>Draft and bans</button>
          </div>
          <Uniforms config={cfg} active={spot} choose={focus} />
          <div className="ba-line">
            <b>{runner.name}</b>
            <small>
              {runner.type} · {runner.title}
            </small>
          </div>
          <p>{runner.history}</p>
          <Skills id={runner.id} />
        </section>
      </div>
    </>
  );
}
