import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { HOURS, jobLimit } from './serialLog.js';
import { hours } from './tales/hours/index.js';
import { times, places } from './tales/hours/clock.js';
import { nextDuty, assign, schedule } from './tales/hours/timetable.js';
import * as artwork from './art/hours.js';
const place = (b) => places[Math.floor((b.number - 1) / 4)];
function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <small>{line.en}</small>}
    </>
  );
}
function Address({ book, current }) {
  return (
    <div className="ev-kicker">
      {place(book)} · Village time {times[book.number - 1 + Number(current)].digits} am
    </div>
  );
}
function Watch({ tick, meaning }) {
  const time = times[tick],
    src = artwork.paper(tick);
  return (
    <div className="ev-actions">
      {src && (
        <img
          aria-hidden="true"
          alt=""
          src={src}
          width="96"
          height="96"
          style={{ imageRendering: 'pixelated' }}
        />
      )}
      <div aria-live="polite" aria-atomic="true">
        <strong>Your paper clock · {time.digits} am</strong>
        <Line line={time} meaning={meaning} />
      </div>
    </div>
  );
}
const moves = [
  [-12, 'Back 1 hour'],
  [-3, 'Back 15 min'],
  [-1, 'Back 5 min'],
  [1, 'Add 5 min'],
  [3, 'Add 15 min'],
  [12, 'Add 1 hour'],
];
function Forecast({ book, file, send, meaning }) {
  const [tip, show] = useState(false),
    [error, warn] = useState('');
  const { appointment } = book,
    tick = file.hand ?? appointment.start;
  return (
    <>
      <h3>Set Mazin’s paper clock</h3>
      <Line line={appointment} meaning={meaning} />
      <Watch tick={tick} meaning={meaning} />
      <div className="ev-actions" role="group" aria-label="Set the clock">
        {moves.map(([step, name]) => (
          <Key
            first={step === (tick === 24 ? -1 : 1)}
            key={name}
            disabled={tick + step < 0 || tick + step > 24}
            onClick={() => {
              warn('');
              send('turn', step);
            }}
          >
            {name}
          </Key>
        ))}
      </div>
      {error && (
        <p className="ev-message" role="status">
          {error} {appointment.hint}
        </p>
      )}
      <div className="ev-actions">
        <Key
          className="ev-primary"
          onClick={() => {
            if (tick !== appointment.target)
              warn(tick < appointment.target ? 'Too early.' : 'Too late.');
            send('check');
          }}
        >
          Check the time
        </Key>
        <Key aria-expanded={tip} onClick={() => show(!tip)}>
          See the answer
        </Key>
      </div>
      {tip && (
        <div className="ev-before">
          <small>
            {appointment.hint} Aim for {times[appointment.target].digits} am.
          </small>
          <Line line={times[appointment.target]} meaning={meaning} />
        </div>
      )}
    </>
  );
}
function Receipt({ book, meaning }) {
  const line = times[book.appointment.target];
  return (
    <div className="ev-before">
      <small>Your appointment · {line.digits} am</small>
      <Line line={line} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, meaning, label, task }) {
  const [show, toggle] = useState(false),
    [index, select] = useState(null);
  const count = file.marks.length + Number(file.step >= 2);
  if (task) return null;
  const i = index ?? Math.max(0, count - 1),
    book = hours[i];
  return (
    <>
      <div className="ev-actions">
        <Key aria-expanded={show} onClick={() => toggle(!show)}>
          {show
            ? 'Put the clock away'
            : count
              ? 'Paper clock · ' + count + ' appointments'
              : 'Read a paper clock'}
        </Key>
        {show && label}
      </div>
      {show && (
        <aside className="ev-script" aria-label="The paper clock">
          <p>
            Read the short red hand for hours. Each step of the long hand is five minutes. A quarter
            hour is three steps. For “to”, count backwards from the next hour.
          </p>
          {count ? (
            <>
              <small>
                Night {book.number} · {place(book)}
              </small>
              <Line line={book.appointment} meaning={meaning} />
              <Watch tick={book.appointment.target} meaning={meaning} />
              <small>{book.appointment.hint}</small>
              <div className="ev-actions">
                <Key disabled={!i} onClick={() => select(i - 1)}>
                  Previous appointment
                </Key>
                <Key disabled={i === count - 1} onClick={() => select(i + 1)}>
                  Next appointment
                </Key>
              </div>
            </>
          ) : (
            <Watch tick={6} meaning={meaning} />
          )}
        </aside>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.jobs ?? 0,
    capacity = jobLimit(file);
  if (!capacity) return <small>Finish four nights to arrange tomorrow’s work.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === capacity
        ? 'See tomorrow’s timetable'
        : 'Arrange tomorrow · ' + count + ' of ' + capacity + ' jobs'}
    </Key>
  );
}
function Duties({ items, meaning }) {
  return items.map((duty) => (
    <div className="ev-before" key={duty.ar}>
      <small>{duty.time.digits} am</small>
      <Line line={duty} meaning={meaning} />
    </div>
  ));
}
function Matching({ file, label, meaning, open, commit }) {
  const [wrong, warn] = useState(false),
    [show, toggle] = useState(false);
  const next = nextDuty(file),
    count = file.jobs ?? 0;
  const back = (
    <Key first={!next} onClick={() => open('overview')}>
      Back to Khadija
    </Key>
  );
  if (!next)
    return (
      <>
        <h3>Tomorrow’s timetable</h3>
        <p>
          {count === 24
            ? 'All six places can start work on time.'
            : 'Read through night ' + (count + 4) + ' to add another place.'}
        </p>
        <div className="ev-actions">
          {back}
          {label}
        </div>
        {schedule
          .slice(0, count / 4)
          .map((section, i) => (
            <article className="ev-script" key={i}>
              <h3>{places[i]}</h3>
              <Duties items={section.duties} meaning={meaning} />
              <Line line={section} meaning={meaning} />
            </article>
          ))
          .reverse()}
      </>
    );
  const { previous, group, at, active, choices } = next;
  return (
    <>
      <div className="ev-kicker">
        Tomorrow · {places[group]} · Job {at + 1} of 4
      </div>
      {group > 0 && at === 0 && (
        <div className="ev-before">
          <small>{places[group - 1]}</small>
          <Line line={schedule[group - 1]} meaning={meaning} />
        </div>
      )}
      <h3>Which job starts at {active.time.digits} am?</h3>
      <Line line={active.time} meaning={meaning} />
      <p>There’s one job every five minutes. Read the remaining clues before you choose.</p>
      <div className="ev-actions">
        {label}
        <Key aria-expanded={show} onClick={() => toggle(!show)}>
          See the next entry
        </Key>
        {back}
      </div>
      {show && <Duties items={[active]} meaning={meaning} />}
      {wrong && (
        <p role="status" className="ev-message">
          That comes later. A quarter of an hour is three steps on the timetable.
        </p>
      )}
      <div className="ev-grid" role="group" aria-label="Tomorrow’s jobs">
        {choices.map((duty, j) => (
          <Key
            first={j === 0}
            key={duty.ar}
            onClick={() => {
              if (duty !== active) {
                warn(true);
                return;
              }
              commit((log) => assign(log, duty.ar));
            }}
          >
            <Line line={duty} meaning={meaning} />
            <Line line={{ ar: duty.clue, en: duty.guide }} meaning={meaning} />
          </Key>
        ))}
      </div>
      {previous.length > 0 && (
        <>
          <small>Already arranged</small>
          <Duties items={previous} meaning={meaning} />
        </>
      )}
    </>
  );
}
const tale = {
  id: HOURS,
  nights: hours,
  artwork,
  Address,
  Ledger,
  Forecast,
  Receipt,
  MatchingLink,
  Matching,
  interval: 4,
  desk: (file) => {
    const next = nextDuty(file);
    return next ? next.group * 4 + next.at : file.marks.length - 1;
  },
  intro:
    'At six the flag usually goes up. Today the whole village is waiting. A night covers five minutes of Khadija’s morning. Set a separate paper clock on each second page. Take all the time you need.',
  closing: 'Breakfast at eight',
};
export default function Hours(props) {
  return <Serial {...props} tale={tale} />;
}
