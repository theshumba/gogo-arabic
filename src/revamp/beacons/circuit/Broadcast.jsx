import { useMemo, useState } from 'react';
import { gameLength } from '../court.js';
import { athletes, modes } from '../athletes.js';
import { courses } from '../match.js';
import { club, seasonGames } from '../scoreboard.js';
import { topics, landmarks, validWeek, validNote, trail } from './history.js';
import { venues, groundAt } from './rules.js';

export function FixtureList({ year, log = [] }) {
  return (
    <div>
      {Array.from({ length: seasonGames }, (_, week) => {
        const record = log[week];
        const course = (17 * (year * seasonGames + week) + 3) % courses.length;
        return (
          <div className="ba-line ba-fixture" key={week}>
            <span>
              <b>
                {week + 1} · {club(year, week)}
              </b>
              <small>
                {courses[course].name} · {venues[groundAt({ course })][0]}
              </small>
            </span>
            {validWeek(record) ? (
              <span>
                <b>{record.score ? record.score.join(' / ') : 'Left match'}</b>
                <small>
                  {record.points} pts · {modes.find((m) => m[0] === record.format)[1]} ·{' '}
                  {record.events} field pts · {record.signals} read
                </small>
              </span>
            ) : (
              <small>
                {record && [0, 1, 3].includes(record.points) ? record.points + ' pts' : 'To play'}
              </small>
            )}
          </div>
        );
      })}
    </div>
  );
}
export function Track({ frames, at, aim }) {
  const points = trail(frames, aim, at);
  if (points.length < 2) return null;
  return (
    <svg viewBox="0 0 400 240" className="ba-trail" aria-hidden="true">
      <polyline
        points={points.map((p) => p.join(',')).join(' ')}
        fill="none"
        stroke="var(--surface-frame)"
        strokeWidth="4"
      />
      <polyline
        points={points.map((p) => p.join(',')).join(' ')}
        fill="none"
        stroke="var(--ba-white)"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
    </svg>
  );
}
export function Broadcast({ frames, entry, at, aim, jump, saveMark, track, toggle }) {
  const events = useMemo(() => landmarks(frames), [frames]);
  const [topic, choose] = useState(0);
  const past = events.filter((e) => e.at < at).at(-1),
    future = events.find((e) => e.at > at);
  const notes = Array.isArray(entry.notes) ? entry.notes.filter(validNote) : [];
  return (
    <>
      <div className="ba-line">
        <button disabled={!at} onClick={() => jump(at - 1)}>
          Previous beat
        </button>
        <button disabled={!past} onClick={() => jump(past.at)}>
          Previous moment
        </button>
        <button disabled={!future} onClick={() => jump(future.at)}>
          Next moment
        </button>
        <button aria-pressed={track} onClick={() => toggle(!track)}>
          Trace route
        </button>
      </div>
      <label>
        Highlights
        <select value="" onChange={(e) => jump(Number(e.target.value))}>
          <option value="" disabled>
            Jump to an event
          </option>
          {events.map((e, i) => (
            <option key={i} value={e.at}>
              {e.at} · {e.note}
            </option>
          ))}
          <option value={gameLength}>Final score</option>
        </select>
      </label>
      <details className="ba-box">
        <summary>Sportsmanship notes · {notes.length}</summary>
        <p>
          Keep a private note about this play or flag an issue to review together. The last eight
          stay with this replay on this device. No chat or online reports.
        </p>
        <label>
          {athletes[frames[at].people[aim].id].name}
          <select
            aria-label="Feedback"
            value={topic}
            onChange={(e) => choose(Number(e.target.value))}
          >
            {topics.map((text, i) => (
              <option value={i} key={i}>
                {text}
              </option>
            ))}
          </select>
        </label>
        <button onClick={() => saveMark(at, aim, topic)}>Mark beat {at}</button>
        <div className="ba-notes">
          {notes.map((n) => (
            <button
              key={n.at + '/' + n.id}
              onClick={() => jump(n.at, entry.config.picks.indexOf(n.id))}
            >
              {n.at} · {athletes[n.id].name} · {topics[n.topic]}
            </button>
          ))}
        </div>
      </details>
    </>
  );
}
