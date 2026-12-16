import { useState } from 'react';
import { athletes } from '../athletes.js';
import { lanes } from '../court.js';
import { plays } from './captains.js';
import { Signature } from './Handbook.jsx';
import { blankRecord, feedback, ribbonCount, ribbons } from './almanac.js';

export function Yearbook({ league, change, back }) {
  const [query, setQuery] = useState(''),
    [filter, shelf] = useState(0),
    [focus, select] = useState(league.draft.picks[0]);
  const a = athletes[focus],
    row = league.book?.[focus] ?? blankRecord();
  const rows = athletes
    .filter((actor) => {
      const data = league.book?.[actor.id];
      if (filter === 1 && !data?.games) return false;
      if (filter === 2 && !data?.plays) return false;
      if (filter === 3 && data?.games) return false;
      return [actor.name, actor.job, actor.title, plays[actor.id].title]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase());
    })
    .sort(
      (x, y) => ribbonCount(league.book?.[y.id]) - ribbonCount(league.book?.[x.id]) || x.id - y.id
    );
  const blocked = league.draft.bans.includes(focus);
  return (
    <>
      <div className="ba-line">
        <h3>Captain book · {Object.keys(league.book || {}).length} of 200 played</h3>
        <button onClick={back}>Return to teams</button>
      </div>
      <p>
        Both local players add to the book. Watching a match leaves the record alone. Ribbons mark
        what you have achieved and give no advantage on the pitch.
      </p>
      <div className="ba-columns">
        <section>
          <div className="ba-line">
            <input
              aria-label="Find a captain"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name, job or play"
            />
            <select
              value={filter}
              aria-label="Captain record"
              onChange={(e) => shelf(Number(e.target.value))}
            >
              {['All captains', 'Played', 'Play earned', 'Untried'].map((label, i) => (
                <option value={i} key={i}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="ba-pool">
            {rows.map((actor) => {
              const info = league.book?.[actor.id];
              return (
                <button
                  key={actor.id}
                  className="ba-line"
                  aria-pressed={actor.id === focus}
                  onClick={() => select(actor.id)}
                >
                  <span>
                    <b>{actor.name}</b> · {actor.title}
                    <small>
                      {plays[actor.id].title} · {ribbonCount(info)} of {ribbons.length} ribbons
                    </small>
                  </span>
                </button>
              );
            })}
            {!rows.length && <p>Change the filter to see more runners.</p>}
          </div>
        </section>
        <section>
          <div className="ba-line">
            <h3>{a.name}</h3>
            <button disabled={blocked} onClick={() => change(focus)}>
              {blocked ? 'Banned in this draft' : 'Make captain'}
            </button>
          </div>
          <p>{a.history}</p>
          <Signature id={focus} />
          <div className="ba-receipt">
            <div>
              Played <b>{row.games}</b>
            </div>
            <div>
              Won <b>{row.wins}</b>
            </div>
            <div>
              Plays <b>{row.plays}</b>
            </div>
            <div>
              Beacons <b>{row.lights}</b>
            </div>
            <div>
              Best <b>{row.best}</b>
            </div>
            <div>
              Events <b>{row.events}</b>
            </div>
            <div>
              Read <b>{row.reads}</b>
            </div>
            <div>
              Helps <b>{row.helps}</b>
            </div>
          </div>
          {ribbons.map(([label, hint], i) => (
            <div
              className={'ba-line ba-position' + (row.ribbons & (1 << i) ? ' ba-you' : '')}
              key={label}
            >
              <b>{label}</b>
              <span>{row.ribbons & (1 << i) ? 'Earned' : hint}</span>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
export function Analysis({ g, p }) {
  if (!g.meet) return null;
  const review = feedback(g, p),
    total = g.score[p.team],
    fields = g.meet.points[p.team];
  return (
    <>
      <div className="ba-scout">
        <strong>{athletes[p.id].name} · Coach’s notes</strong>
        <p>{review.highlights.join(' ')}</p>
        <small>{review.next}</small>
      </div>
      <b>
        {total} side points · {fields} from events · {total - fields} from beacons
      </b>
      <div className="ba-receipt">
        {lanes.map((l, i) => (
          <div key={l.name}>
            {l.name} <b>{g.meet.lights[p.team][i]}</b>
          </div>
        ))}
      </div>
    </>
  );
}
