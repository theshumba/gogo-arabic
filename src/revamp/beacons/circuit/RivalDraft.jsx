import { useMemo, useState } from 'react';
import { athletes, editDraft, teamColours } from '../athletes.js';
import { matchConfig } from '../scoreboard.js';
import { roles, elements } from '../match.js';
import { lanes } from '../court.js';
import { Bio, Head } from '../Lineup.jsx';
import { meetingKey, runDraft, ranking, suitability } from './draft.js';
import { venues, groundAt } from './rules.js';

export default function RivalDraft({ league, course, change, back }) {
  const cfg = useMemo(() => matchConfig(league, course), [league, course]);
  const draft = league.draft;
  const key = meetingKey(cfg);
  const decisions =
    league.meeting?.key === key && Array.isArray(league.meeting.moves)
      ? league.meeting.moves
      : undefined;
  const plan = useMemo(() => runDraft(cfg, decisions), [cfg, decisions]);
  const pool = useMemo(
    () => ranking(cfg, plan.sides[0], plan.taken, plan.history.length),
    [plan, cfg]
  );
  const [filter, role] = useState(-1),
    [query, search] = useState(''),
    [active, select] = useState(null);
  const short = pool.filter(({ id }) => {
    const a = athletes[id];
    return (
      (filter === -1 || a.role === filter) &&
      [a.name, a.job, a.type, a.title].join(' ').toLowerCase().includes(query.trim().toLowerCase())
    );
  });
  const focused = active ?? (plan.complete ? plan.picks[0] : short[0]?.id);
  const show = athletes[focused];
  const fit = show && suitability(cfg, focused, plan.sides[0]);
  function save(moves) {
    change({ ...league, meeting: { key, moves } });
    role(-1);
    search('');
    select(null);
  }
  function apply() {
    const slate = { key, moves: plan.moves };
    change({
      ...league,
      meeting: null,
      draft: editDraft(draft, { slate, picks: plan.picks, bans: plan.bans }),
    });
    back();
  }
  return (
    <>
      <div className="ba-line">
        <strong>Draft with rivals · {venues[groundAt(cfg)][0]}</strong>
        <button onClick={back}>Save for later</button>
      </div>
      <div className="ba-line">
        <span>
          Two bans each. You pick your captain first.{' '}
          {cfg.format === 'open'
            ? 'The other five runners race for themselves.'
            : 'The teams then take turns in pairs.'}
        </span>
        <button disabled={!plan.moves.length} onClick={() => save(plan.moves.slice(0, -1))}>
          Undo turn
        </button>
        <button disabled={!plan.moves.length} onClick={() => save([])}>
          Start over
        </button>
      </div>
      <div className="ba-picks">
        {plan.history.map(({ ban, team, id }, i) => (
          <button
            className={'ba-side-' + team}
            key={id}
            aria-pressed={focused === id}
            onClick={() => select(id)}
          >
            <small>
              {i + 1} · {team === 0 ? 'You' : teamColours[team]} {ban ? 'ban' : 'pick'}
            </small>
            {athletes[id].name}
          </button>
        ))}
      </div>
      <div className="ba-columns">
        <section>
          <div className="ba-line" role="status">
            <h3>
              {plan.complete
                ? 'Teams ready'
                : plan.turn.ban
                  ? 'Ban for both sides'
                  : plan.sides[0].length
                    ? 'Pick a teammate'
                    : 'Pick your captain'}
            </h3>
            {plan.complete ? (
              <button className="ba-main" onClick={apply}>
                Use these teams
              </button>
            ) : (
              <button
                className="ba-main"
                disabled={!show || plan.taken.includes(focused)}
                onClick={() => save([...plan.moves, focused])}
              >
                {plan.turn.ban ? 'Ban' : 'Pick'} {show?.name}
              </button>
            )}
          </div>
          {plan.complete ? (
            <p>
              This line-up replaces the manual picks and bans for this fixture. Changing the venue
              or teams reopens the rival slots in ranked play.
            </p>
          ) : (
            <>
              <div className="ba-line">
                <input
                  type="search"
                  aria-label="Search available runners"
                  placeholder="Name, job or type"
                  value={query}
                  onChange={(e) => {
                    search(e.target.value);
                    select(null);
                  }}
                />
                <select
                  aria-label="Choose a role"
                  value={filter}
                  onChange={(e) => {
                    role(Number(e.target.value));
                    select(null);
                  }}
                >
                  <option value={-1}>All roles</option>
                  {roles.map((role, i) => (
                    <option value={i} key={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
              <small>
                {short.length} available · Recommended for six rounds of surfaces, role mix and
                stamina.
              </small>
              <div className="ba-pool" key={[plan.moves.length, filter, query].join('/')}>
                {short.map(({ id, newRole, opening }) => {
                  const a = athletes[id];
                  return (
                    <button
                      key={id}
                      className="ba-line"
                      aria-pressed={focused === id}
                      onClick={() => select(id)}
                    >
                      <Head id={id} />
                      <span>
                        {a.name} · {a.title}
                        {newRole && plan.sides[0].length > 0 ? ' · New role' : ''}
                        <small>
                          {a.type} · {opening.map((n) => '×' + n).join(' / ')}
                        </small>
                      </span>
                    </button>
                  );
                })}
                {!short.length && <p>Clear the name or choose another role.</p>}
              </div>
            </>
          )}
        </section>
        {show && (
          <section>
            <div className="ba-modes">
              {lanes.map((lane, i) => (
                <div key={lane.name} className="ba-position">
                  <strong>
                    {lane.name} ×{fit.opening[i]}
                  </strong>
                  <small>{elements[fit.surfaces[i]]}</small>
                </div>
              ))}
            </div>
            <Bio id={focused} />
          </section>
        )}
      </div>
    </>
  );
}
