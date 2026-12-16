import { useState } from 'react';
import { TeaBook } from './Tea.jsx';
import { neighbours, toDate, lanes, times } from './town.js';
import { portrait } from './portraits.js';
import { studioStory, studioList, guestNote } from './resident.js';
import { planFor, seasonalLine } from './conversation.js';
import { spots, place } from './town.js';
import { eventFor, attendedToday } from './festival.js';

export function RoomLink({ s, go }) {
  const person = neighbours[s.id],
    task = portrait(person),
    history = studioStory(s),
    note = guestNote(s, s.id);
  const event = eventFor(s.day);
  return (
    <div className="ts-room-link">
      <div className="ts-quote">
        <small>
          {times[s.period]} · {planFor(s, s.id, s.period)}
        </small>
        {note && <p>{note}</p>}
        <div className="ts-row">
          <strong>
            {history.reply && !history.read
              ? 'A reply is waiting'
              : history.solved
                ? 'Your workroom visit'
                : history.seen
                  ? 'Clue found · ' + task.errand
                  : 'Workroom · ' + task.errand}
          </strong>
          <button onClick={() => go('Workroom')}>Step inside</button>
        </div>
      </div>
      <div className="ts-row">
        <small>
          {attendedToday(s) ? 'Visited today' : event.fair} · {event.title}
        </small>
        <button onClick={() => go('Calendar')}>Street calendar</button>
      </div>
    </div>
  );
}
export function Schedule({ s, go, update }) {
  const p = neighbours[s.id],
    f = s.friends[p.id];
  return (
    <details>
      <summary>Today’s route · {p.name}</summary>
      {times.map((time, period) => {
        const location = spots[place(p.id, s.day, period)];
        return (
          <div className="ts-row ts-rule" key={time}>
            <div>
              <strong>
                {time} · {location}
              </strong>
              <small>{planFor(s, s.id, period)}</small>
            </div>
            <button
              aria-label={'Find ' + p.name + ' at the ' + location.toLowerCase()}
              onClick={() => {
                update({ ...s, period, civic: { ...s.civic, target: 'person' + p.id } });
                go('Walk');
              }}
            >
              Meet here
            </button>
          </div>
        );
      })}
      {f?.talk != null && <p>“{seasonalLine(s, s.id)}”</p>}
      {f?.errands > 0 && <small>Market deliveries to this friend · {f.errands}</small>}
    </details>
  );
}
export function RoomNotes({ s, go, update }) {
  const [search, write] = useState('');
  const ids = studioList(s);
  const matches = ids.filter((id) => {
    const n = neighbours[id];
    return (n.name + ' ' + lanes[n.lane] + ' ' + n.job + ' ' + portrait(n).errand)
      .toLowerCase()
      .includes(search.trim().toLowerCase());
  });
  return (
    <section>
      <p>
        Personal clues · {ids.length}/500. Finish work together and come back the next day for a
        letter.
      </p>
      <TeaBook {...{ s, go, update }} />
      {ids.length ? (
        <input
          type="search"
          value={search}
          aria-label="Search personal clues"
          placeholder="Name, craft or lane"
          onChange={(e) => write(e.target.value)}
        />
      ) : (
        <button onClick={() => go('Workroom')}>Visit a workroom</button>
      )}
      <div className="ts-list">
        {matches.map((id) => {
          const person = neighbours[id],
            task = portrait(person),
            progress = studioStory(s, id);
          return (
            <section key={id} className="ts-panel">
              <strong>
                {person.name} · {task.errand}
              </strong>
              <p>{progress.read ? task.letter : task.clue}</p>
              <small>
                {progress.solved ? 'Finished on ' + toDate(progress.saved.day) : 'Work in progress'}{' '}
                · {lanes[person.lane]} Lane
              </small>
              <button
                onClick={() => {
                  update({ ...s, id });
                  go('Workroom');
                }}
              >
                {progress.reply && !progress.read ? 'Visit for reply' : 'Visit workroom'}
              </button>
            </section>
          );
        })}
      </div>
    </section>
  );
}
