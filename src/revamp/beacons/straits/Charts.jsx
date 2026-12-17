import { useState, useRef, useEffect } from 'react';
import { banner, coastChart } from './harbour.js';
import { Post } from '../watch/Post.jsx';
import { chart } from './signals.js';
import { districts, clubs, regions } from './coast.js';
import {
  join,
  bounty,
  launch,
  request,
  prediction,
  reachable,
  invitation,
  weeks,
  pact,
  replaceBoards,
  projects,
  rollover,
  table,
  selectCaptain,
  rank,
  rankNames,
  gestures,
} from './council.js';
import { teamName, leg, openCup, legs } from './cup.js';
import { styles, athletes } from '../athletes.js';
import { houseStyles } from './footwork.js';
import { roles, explainSkill } from './contest.js';
import { elements, scale } from '../match.js';
import { missions, periods, quantity } from './briefing.js';
import SeasonCard from './SeasonCard.jsx';
import { Charters, Steward } from './Dispatch.jsx';
import { Head } from '../Lineup.jsx';

export function Banner({ id }) {
  if (id < 0) return <>Open district</>;
  return (
    <span className="lc-flag">
      <i aria-hidden="true" style={{ backgroundColor: banner[id][2] }} />
      {clubs[id][0]}
    </span>
  );
}
export function Mini({ district }) {
  const node = useRef(null);
  useEffect(() => {
    const d = districts[district];
    const g = node.current.getContext('2d');
    g.drawImage(coastChart(), d.x * 16 - 16, d.y * 16 - 22, 48, 38, 0, 0, 48, 38);
  }, [district]);
  return <canvas className="lc-mini" width="48" height="38" aria-hidden="true" ref={node} />;
}
function Map({ s, choose, intro = false }) {
  const ref = useRef(null);
  useEffect(() => {
    chart(ref.current, s, s.selected);
  }, [s]);
  const tap = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) * 400) / r.width,
      y = ((e.clientY - r.top) * 240) / r.height;
    const delta = (d) => (x - d.x * 16 - 8) ** 2 + (y - d.y * 16) ** 2;
    const pool = intro ? clubs.map((c) => districts[c[3]]) : [...districts];
    choose(pool.sort((a, b) => delta(a) - delta(b))[0].id);
  };
  return (
    <>
      <canvas
        ref={ref}
        width="400"
        height="240"
        className="lc-map"
        onClick={tap}
        role="img"
        aria-label={'Coastal map. ' + districts[s.selected].name + ' selected.'}
      />
      {!intro && (
        <div className="lc-pair">
          <label>
            Go to a district
            <select value={s.selected} onChange={(e) => choose(+e.target.value)}>
              {districts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} · {regions[d.region]}
                </option>
              ))}
            </select>
          </label>
          <button onClick={() => choose(s.news)}>Rescue bounty · {districts[s.news].name}</button>
        </div>
      )}
    </>
  );
}
function Choice({ enabled, change }) {
  return (
    <div className="lc-box">
      <label className="lc-check">
        <input type="checkbox" checked={enabled} onChange={(e) => change(e.target.checked)} />
        Enter district competition
      </label>
      <p>
        {enabled
          ? 'Rival clubs make one move after each job. You can leave competition at any time between runs.'
          : 'Quiet season. Take calls and improve districts while all flags stay in place.'}
      </p>
      <small>
        This is a solo game. All four clubs and their crews live on this device. No players are
        contacted.
      </small>
    </div>
  );
}
export function Harbour({ s, set }) {
  const [club, choose] = useState(0),
    [contest, opt] = useState(false);
  const home = clubs[club][3];
  return (
    <div className="lc-split">
      <div>
        <Map
          intro
          s={{ ...s, news: home, selected: home }}
          choose={(id) => choose(clubs.findIndex((c) => c[3] === id))}
        />
        <p>
          The peaks, gardens and harbours share one coastline. Your first call is at{' '}
          <b>{districts[home].name}</b>. Bring the three supply packs back to the gold diamond.
        </p>
      </div>
      <div>
        <h3>Choose a home club</h3>
        <div className="lc-pair">
          {clubs.map((c, i) => (
            <button key={c[0]} aria-pressed={club === i} onClick={() => choose(i)}>
              <Banner id={i} />
              <small>{districts[c[3]].name}</small>
            </button>
          ))}
        </div>
        <p>{clubs[club][1]}</p>
        <p>
          <b>{houseStyles[club][0]}</b> · {houseStyles[club][1]}
        </p>
        <Choice enabled={contest} change={opt} />
        <button className="relay-primary" onClick={() => set(join(s, club, contest))}>
          Join {clubs[club][0]}
        </button>
      </div>
    </div>
  );
}
export function Brief({ s, set }) {
  const d = districts[s.selected],
    a = s.areas[s.selected];
  const rival = invitation(s, d.id);
  const rescue = d.id === s.news;
  const [project, build] = useState(() =>
    projects.findIndex((_, i) => !a.improvements.includes(i))
  );
  const [duel, ask] = useState(false);
  const match = (mode) => set(launch(s, mode, project));
  const reason = request(s, 'relay');
  const disabled = request(s, 'works', project);
  const prospect = prediction(s);
  return (
    <div className="lc-split">
      <div>
        <Map s={s} choose={(id) => set({ ...s, selected: id, message: '' })} />
        <div className="lc-line">
          <span>Linked routes</span>
          {d.links.map((i) => (
            <button key={i} onClick={() => set({ ...s, selected: i, message: '' })}>
              {districts[i].name}
            </button>
          ))}
        </div>
        {prospect && (
          <div className="lc-box">
            <b>Next club move</b>
            <p>
              {clubs[prospect.club][0]} plan a fixture at {districts[prospect.district].name}. Take
              a job there or sign a truce to keep that route free.
            </p>
            <button onClick={() => set({ ...s, selected: prospect.district, message: '' })}>
              See their route
            </button>
          </div>
        )}
        {!!s.message && (
          <p className="lc-box" role="status">
            {s.message}
          </p>
        )}
        <Post key={d.id} s={s} set={set} id={d.id} />
        <Steward s={s} d={d} />
        <SeasonCard s={s} set={set} compact />
      </div>
      <div>
        <div className="lc-line">
          <h3>{d.name}</h3>
          <b>
            {regions[d.region]} · {elements[d.surface]}
          </b>
        </div>
        <div className="lc-line">
          <Banner id={a.owner} />
          <span>
            {a.strength} hold · {a.level}/3 works
          </span>
          {a.peace > 0 && <b>{quantity(a.peace, 'week')} of truce</b>}
        </div>
        {s.debt !== null && (
          <div className="lc-box">
            <b>Repair due · {districts[s.debt].name}</b>
            <p>Fix the closed lane to return to competition.</p>
            <div className="lc-pair">
              <button onClick={() => set(launch({ ...s, selected: s.debt }, 'redress'))}>
                Run repair duty
              </button>
              <button disabled={s.boards < 2} onClick={() => set(replaceBoards(s))}>
                Send 2 boards
              </button>
            </div>
          </div>
        )}
        <div className="lc-box">
          <b>
            {rescue ? 'Priority rescue' : 'Rescue call'} · {d.landmark}
          </b>
          <p>{d.job}</p>
          <button className="relay-primary" onClick={() => match('aid')}>
            Recover three packs · {bounty(s, d.id)} boards
          </button>
          {a.rescues > 0 && (
            <small>
              {quantity(a.rescues, 'rescue')} here ·{' '}
              {s.ribbons.includes(d.id)
                ? 'Stamped in journal'
                : 'Answer two signals on a clean rescue to collect this stamp.'}
            </small>
          )}
        </div>
        {s.contest && (
          <div className="lc-box">
            <b>Play {clubs[rival][0]}</b>
            {reason && <small>{reason}</small>}
            <div className="lc-pair">
              <button disabled={!!reason} onClick={() => match('relay')}>
                {!reachable(s, d.id) && s.travel ? 'Use pass for relay' : 'District relay'} · +2
              </button>
              <button disabled={!!request(s, 'race')} onClick={() => ask(!duel)}>
                {duel ? 'Decline' : 'Invite a duel'}
              </button>
            </div>
            {duel && (
              <>
                <p>
                  {missions.race[1]} A win adds one hold or earns a pass away from your routes. A
                  loss gives the other club one hold.
                </p>
                <button className="relay-primary" onClick={() => match('race')}>
                  Accept the one-to-one race
                </button>
              </>
            )}
            {!a.peace && (
              <button disabled={!s.favour} onClick={() => set(pact(s))}>
                Three-week truce · 1 favour
              </button>
            )}
          </div>
        )}
        <div className="lc-box">
          <b>Strengthen the {d.works}</b>
          {a.level < 3 ? (
            <>
              <label>
                Choose a facility
                <select value={project} onChange={(e) => build(+e.target.value)}>
                  {projects.map(([name], i) => (
                    <option key={i} value={i} disabled={a.improvements.includes(i)}>
                      {name}
                      {a.improvements.includes(i) ? ' · built' : ''}
                    </option>
                  ))}
                </select>
              </label>
              <p>{projects[project]?.[1]}</p>
              <button disabled={!!disabled} onClick={() => match('works')}>
                Build day · 2 boards
              </button>
              {disabled && <small>{disabled}</small>}
            </>
          ) : (
            <p>All three facilities are ready for the next shift.</p>
          )}
          {!!a.level && (
            <small>Open · {a.improvements.map((i) => projects[i][0]).join(' · ')}</small>
          )}
        </div>
      </div>
    </div>
  );
}

export function Council({ s, set }) {
  return (
    <div className="lc-split">
      <div>
        <h3>{periods[s.season % 4]} standings</h3>
        <table>
          <thead>
            <tr>
              <th>Club</th>
              <th>Flags</th>
              <th>Links</th>
              <th>Works</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {table(s).map((x) => (
              <tr key={x.name} className={x.club === s.club ? 'lc-mine' : ''}>
                <th>
                  <Banner id={x.club} />
                </th>
                <td>{x.count}</td>
                <td>{x.links}</td>
                <td>{x.works}</td>
                <td>{x.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          A flag is worth three points. Each link between two of your flags adds one. Each building
          in your districts adds another.
        </p>
        <Choice enabled={s.contest} change={(v) => set({ ...s, contest: v, message: '' })} />
        <label>
          Rival level
          <select value={s.rating} onChange={(e) => set({ ...s, rating: +e.target.value })}>
            {styles.map((x, i) => (
              <option key={x} value={i}>
                {x}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <SeasonCard s={s} set={set} />
        <h3>Club styles</h3>
        {clubs.map((c, i) => (
          <p key={i}>
            <b>{c[0]}</b> · {houseStyles[i][1]}
          </p>
        ))}
        <h3>How the coast changes</h3>
        <p>
          One signed result moves the calendar by a week. There are {weeks} weeks in a season.
          Nothing changes while you are away.
        </p>
        <p>
          Take a relay on a route connected to your colours or spend a travel pass. A win gives two
          hold. A duel gives one. Losses give your rival one. Match or exceed the other club’s hold
          to fly your flag.
        </p>
        <p>
          Develop a district to give it more hold and another three beats on supply runs. Facilities
          stay even if the flag changes. Your home port always gives access to the routes around it.
        </p>
        <p>
          Race results are local. You can sign a district truce, or choose a quiet season to stop
          all rival moves. The cup has its own fixtures and never changes a district flag.
        </p>
        <p>
          After the last week you can keep one district outside the four club homes. All facilities,
          route stamps and crew experience carry over.
        </p>
        {s.history.length > 0 && (
          <div className="lc-box">
            <b>Earlier seasons</b>
            {s.history.map((h) => (
              <p key={h.season}>
                Season {h.season + 1} ·{' '}
                {h.compete ? 'Place ' + h.position + ' · ' + h.points + ' points' : 'Quiet season'}
                {h.cup ? ' · Cup winners' : ''}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export function SeasonEnd({ s, set }) {
  const [keep, choose] = useState(-1);
  const canKeep = districts.filter(
    (d) => s.areas[d.id].owner === s.club && !clubs.some((c) => c[3] === d.id)
  );
  const standing = table(s),
    points = standing.find((x) => x.club === s.club).points;
  return (
    <div className="lc-box">
      <h3>{periods[s.season % 4]} complete</h3>
      <SeasonCard s={s} set={set} compact />
      <p>
        {s.contest
          ? 'Your club finished in place ' +
            (1 + standing.filter((x) => x.points > points).length) +
            ' with ' +
            points +
            ' points.'
          : 'The harbour crews are changing shifts.'}{' '}
        Review your season in Council.
      </p>
      {!!canKeep.length && (
        <label>
          Keep one extra district
          <select value={keep} onChange={(e) => choose(+e.target.value)}>
            <option value={-1}>Return all districts</option>
            {canKeep.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      )}
      {s.debt !== null && (
        <div className="lc-box">
          <p>Restore the closed lane at {districts[s.debt].name} before the next cup tie.</p>
          <div className="lc-line">
            <button onClick={() => set(launch({ ...s, selected: s.debt }, 'redress'))}>
              Run repair duty
            </button>
            <button disabled={s.boards < 2} onClick={() => set(replaceBoards(s))}>
              Send 2 boards
            </button>
          </div>
        </div>
      )}
      {leg(s) && <p>There is still an open cup tie. Changing season closes it.</p>}
      <button className="relay-primary" onClick={() => set(rollover(s, keep))}>
        Begin {periods[(s.season + 1) % 4]}
      </button>
    </div>
  );
}

export function Trophy({ s, set }) {
  const next = leg(s);
  return (
    <div className="lc-split">
      <div>
        <h3>The Three Routes Cup</h3>
        <p>
          Eight crews. Win a field relay, a sea relay and an air relay in succession. The cup is
          separate from the calendar. Each round gets harder.
        </p>
        <p>
          On level scores, the crew with more flags goes through. The marked post breaks a second
          tie. The champions take four boards and two favours.
        </p>
        {!s.contest && <p>Enter district competition at the council first.</p>}
        {s.debt !== null && <p>Restore your closed lane first.</p>}
        {!s.cup && (
          <button
            className="relay-primary"
            disabled={!s.contest || s.debt !== null || s.week >= weeks}
            onClick={() => set(openCup(s))}
          >
            Enter the cup
          </button>
        )}
        {next && (
          <div className="lc-box">
            <div className="lc-line">
              <Mini district={next.district} />
              <b>
                {next.name} · {districts[next.district].name}
              </b>
            </div>
            <p>Against {next.opponent}. All facilities and rank bonuses rest during the cup.</p>
            <button
              className="relay-primary"
              disabled={!!request(s, 'cup')}
              onClick={() => set(launch(s, 'cup'))}
            >
              Play {next.name.toLowerCase()}
            </button>
          </div>
        )}
        {s.cup && s.cup.winner !== null && <h3>Champions · {teamName(s.cup.winner)}</h3>}
        <p>{quantity(s.cups, 'cup')} won</p>
      </div>
      <div>
        {s.cup?.rounds.map((matches, i) => (
          <div className="lc-box" key={i}>
            <b>
              {legs[i]} · {districts[s.cup.venues[i]].name}
            </b>
            {matches.map((m) => (
              <p key={m.a}>
                {teamName(m.a)} {m.points[0]} · {m.points[1]} {teamName(m.b)}
                <small>Through · {teamName(m.winner)}</small>
              </p>
            ))}
          </div>
        ))}
        {next && (
          <div className="lc-box">
            <b>Draw</b>
            {s.cup.pair.map((a, i) =>
              i % 2 ? null : (
                <p key={a}>
                  {teamName(a)} · {teamName(s.cup.pair[i + 1])}
                </p>
              )
            )}
          </div>
        )}
        {!s.cup && (
          <p>
            Only your fixtures are played on the course. The other scores use route records and home
            advantage.
          </p>
        )}
      </div>
    </div>
  );
}
export function Roster({ s, set }) {
  const [seat, choose] = useState(0),
    [q, filter] = useState('');
  const owner = athletes[s.picks[seat]],
    surface = (districts[s.selected].surface + (s.season % 4)) % 24;
  const pool = athletes.filter((a) =>
    [a.name, a.title, a.type, a.job, String(a.id + 1)]
      .join(' ')
      .toLowerCase()
      .includes(q.trim().toLowerCase())
  );
  return (
    <div className="lc-split">
      <div>
        <h3>Choose your crew</h3>
        <div className="lc-line">
          {[1, 3, 5].map((i) => (
            <button
              key={i}
              aria-pressed={s.size === i}
              onClick={() => {
                set({ ...s, size: i });
                choose(0);
              }}
            >
              {i === 1 ? 'Solo' : i + ' a side'}
            </button>
          ))}
        </div>
        <p>
          The first seat leads the crew and takes duels. Choose a seat, then select one of the 200
          captains.
        </p>
        <div className="lc-pair">
          {s.picks.slice(0, s.size).map((n, i) => (
            <button key={i} aria-pressed={seat === i} onClick={() => choose(i)}>
              <Head id={n} />
              <span>
                {athletes[n].name}
                <small>
                  {athletes[n].title} · {athletes[n].type}
                </small>
              </span>
            </button>
          ))}
        </div>
        <label>
          Find a name, role, trade or affinity
          <input type="search" value={q} onChange={(e) => filter(e.target.value)} />
        </label>
        <label>
          Seat {seat + 1}
          <select
            value={s.picks[seat]}
            onChange={(e) => {
              set(selectCaptain(s, seat, +e.target.value));
              filter('');
            }}
          >
            {!pool.includes(owner) && <option value={owner.id}>{owner.name}</option>}
            {pool.map((a) => (
              <option key={a.id} value={a.id}>
                {a.id + 1}. {a.name} · {a.type} ×{scale(a.element, surface)} · {a.title}
              </option>
            ))}
          </select>
        </label>
        <small>
          {pool.length} matches · First post at {districts[s.selected].name} · {elements[surface]}
        </small>
      </div>
      <div>
        <h3>
          {owner.name} · {rankNames[rank(s, owner.id)]}
        </h3>
        <p>{owner.history}</p>
        <div className="lc-box">
          <b>Coast role · {owner.title}</b>
          <p>{roles[owner.role]}</p>
          <small>
            {s.xp[owner.id] || 0} XP · At 4 XP ignore one slow patch, at 12 start with two beats of
            route gear, at 24 add two fast beats.
          </small>
        </div>
        {owner.skills.map((skill, i) => (
          <p key={i}>
            <b>{skill.name}</b> · {explainSkill(owner.id, i)}
          </p>
        ))}
        <p>
          The affinity at the marked post sets stamina recovery. A strong match refills one every
          four beats, a neutral one every six, a weak one every eight. Each post also uses affinity
          to compare crews.
        </p>
      </div>
    </div>
  );
}
export function Book({ s, set, go }) {
  return (
    <div className="lc-split">
      <div>
        <h3>Route stamps · {s.ribbons.length}/18</h3>
        <p>
          Finish a rescue and answer two signals correctly without using a closed lane. Each
          district adds a separate print.
        </p>
        <div className="lc-stamps">
          {districts.map((d) => (
            <button
              key={d.id}
              className={s.ribbons.includes(d.id) ? 'lc-signed' : ''}
              onClick={() => {
                set({ ...s, selected: d.id });
                go('Map');
              }}
            >
              <Mini district={d.id} />
              <small>
                {d.name} · {s.ribbons.includes(d.id) ? 'Stamped' : 'Visit'}
              </small>
            </button>
          ))}
        </div>
        <Charters
          s={s}
          visit={(id) => {
            set({ ...s, selected: id });
            go('Map');
          }}
        />
        <h3>Fastest rescues</h3>
        {s.best.map((n, i) => (
          <p key={i}>
            {regions[i]} · {n ? n + ' beats' : 'No time yet'}
          </p>
        ))}
      </div>
      <div>
        <h3>
          {quantity(s.wins, 'win')} · {quantity(s.calls, 'correct signal')}
        </h3>
        {!s.record.length && (
          <p>Completed runs and your notes to the local crew will appear here.</p>
        )}
        {s.record.map((r, i) => (
          <details key={i} className="lc-box">
            <summary>
              {districts[r.district].name} · {r.bracket ? 'Cup' : missions[r.mode][0]} ·{' '}
              {r.winner === 0 ? 'Success' : r.winner === 1 ? 'Missed' : 'Draw'}
            </summary>
            <p>
              {athletes[r.leader].name} · {quantity(r.tick, 'beat')} ·{' '}
              {quantity(r.accurate, 'correct signal')}
            </p>
            <p>
              {gestures[r.gesture]} · {r.clean ? 'Clear lanes' : 'Used a closed lane'}
            </p>
            {r.log.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </details>
        ))}
      </div>
    </div>
  );
}
