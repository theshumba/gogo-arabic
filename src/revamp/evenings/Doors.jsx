import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { DOORS, roomLimit } from './serialLog.js';
import { doors, household } from './tales/doors/index.js';
import { rooms } from './tales/doors/house.js';
import { entry, record, yourLead, path } from './tales/doors/ledger.js';
import * as artwork from './art/doors.js';
function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <small>{line.en}</small>}
    </>
  );
}
function Address({ book }) {
  const i = book.room,
    door = household[i];
  return (
    <div className="ev-kicker">
      Door {i + 1} · {rooms[i]} · {door.stud.en} ·{' '}
      <bdi lang="ar" dir="rtl">
        {door.stud.ar}
      </bdi>
    </div>
  );
}
function Forecast({ send, meaning, book }) {
  return (
    <>
      <h3>Where should Husna look?</h3>
      <p>Pick one lead. Husna will write what she finds in your notebook.</p>
      <div className="ev-grid" role="group" aria-label="Investigate">
        {book.traces.map((c, i) => (
          <Key first={!i} key={i} onClick={() => send('trace', i)}>
            <Line line={c} meaning={meaning} />
          </Key>
        ))}
      </div>
    </>
  );
}
function Receipt({ file, book, meaning }) {
  const lead = yourLead(file, book);
  if (!lead) return null;
  return (
    <div className="ev-before">
      <small>Your lead · Night {book.number}</small>
      <Line line={lead} meaning={meaning} />
      <Line line={{ ar: lead.after, en: lead.meaning }} meaning={meaning} />
    </div>
  );
}
function OtherLead({ file, book, meaning }) {
  const [show, toggle] = useState(false);
  const other = book.traces[1 - Number(file.traces[book.number - 1])];
  return (
    <>
      <Key aria-expanded={show} onClick={() => toggle((v) => !v)}>
        {show ? 'Fold away the other lead' : 'What if I had chosen the other lead?'}
      </Key>
      {show && (
        <div className="ev-before">
          <small>The other lead · Night {book.number}</small>
          <Line line={other} meaning={meaning} />
          <Line line={{ ar: other.after, en: other.meaning }} meaning={meaning} />
        </div>
      )}
    </>
  );
}
function Ledger({ file, meaning, label, task }) {
  const [visible, toggle] = useState(false),
    [which, set] = useState(null);
  const heard = file.traces?.length ?? 0;
  if (task || !heard) return null;
  const book = doors[which ?? heard - 1],
    person = household[book.room];
  return (
    <>
      <div className="ev-actions">
        <Key aria-expanded={visible} onClick={() => toggle((v) => !v)}>
          {visible
            ? 'Close the notebook'
            : 'Husna’s notebook · ' + heard + (heard === 1 ? ' lead' : ' leads')}
        </Key>
        {visible && label}
      </div>
      {visible && (
        <aside className="ev-script" aria-label="Your leads">
          <Address book={book} />
          <Line line={person.name} meaning={meaning} />
          <Line line={person.kin} meaning={meaning} />
          <Line line={person.work} meaning={meaning} />
          <Receipt book={book} file={file} meaning={meaning} />
          {file.mapped === 28 && (
            <OtherLead key={book.id} file={file} book={book} meaning={meaning} />
          )}
          <div className="ev-actions">
            <Key disabled={book.number === 1} onClick={() => set(book.number - 2)}>
              Earlier lead
            </Key>
            <Key disabled={book.number === heard} onClick={() => set(book.number)}>
              Later lead
            </Key>
          </div>
          <div className="ev-grid" role="group" aria-label="First visit to each room">
            {household
              .filter((_, i) => i * 3 < heard)
              .map((c, i) => (
                <Key key={i} aria-pressed={which === i * 3} onClick={() => set(i * 3)}>
                  Door {i + 1} · {c.name.en}
                </Key>
              ))}
          </div>
        </aside>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const at = file.mapped ?? 0,
    capacity = roomLimit(file);
  if (!capacity) return <small>Finish three nights to start a record of the house.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {at === 28
        ? 'Read the trail of the key'
        : at === capacity
          ? 'Visit the house book'
          : 'House book · ' + at + ' of ' + capacity + ' entries'}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const [error, warn] = useState(false),
    [hint, toggle] = useState(false);
  const next = entry(file),
    at = file.mapped ?? 0;
  const back = (
    <Key first={!next} onClick={() => open('overview')}>
      Back to Husna
    </Key>
  );
  if (!next) {
    return (
      <>
        <h3>{at === 28 ? 'The trail of the key' : 'Your house book'}</h3>
        <p>
          {at === 28
            ? 'The key came back to Salwa. You can now compare both leads for each night in Husna’s notebook.'
            : at === 21
              ? 'All seven rooms are in the book. Finish night 24 to follow the key.'
              : 'Read to night ' + (at + 3) + ' to add another room.'}
        </p>
        <div className="ev-actions">
          {back}
          {label}
        </div>
        {household.slice(0, Math.floor(at / 3)).map((person, i) => (
          <div className="ev-before" key={i}>
            <small>
              Door {i + 1} · {person.stud.en}
            </small>
            <Line line={person.name} meaning={meaning} />
            <Line line={person.kin} meaning={meaning} />
            <Line line={at === 28 ? path[i] : person.work} meaning={meaning} />
          </div>
        ))}
      </>
    );
  }
  const { book, task, prompt, answer, choices, room, slot } = next;
  const person = household[room];
  return (
    <>
      <div className="ev-kicker">
        {slot === 3
          ? 'The trail of the key · ' + (room + 1) + ' of 7'
          : 'House book · Night ' + book.number + ' · Entry ' + (slot + 1) + ' of 3'}
      </div>
      <h3>{task}</h3>
      <Line line={prompt} meaning={meaning} />
      <div className="ev-actions">
        {label}
        <Key aria-expanded={hint} onClick={() => toggle((v) => !v)}>
          Check the notebook
        </Key>
        {back}
      </div>
      {hint && (
        <div className="ev-before">
          <small>
            Door {room + 1} · {rooms[room]} · {person.stud.en}
          </small>
          <Line line={next.hint} meaning={meaning} />
          {slot !== 2 && slot !== 3 && <Line line={person.name} meaning={meaning} />}
          {slot === 3 && <Line line={person.relation} meaning={meaning} />}
        </div>
      )}
      {error && (
        <p className="ev-message" role="status">
          {slot === 2
            ? 'That was the other lead. Check the one you chose.'
            : 'The entry belongs elsewhere. There is a clue in the notebook.'}
        </p>
      )}
      <div className="ev-grid" role="group" aria-label="House book entries">
        {choices.map((c, i) => (
          <Key
            first={i === 0}
            key={c.ar}
            onClick={() => {
              if (c.ar !== answer) {
                warn(true);
                return;
              }
              commit((log) => record(log, c.ar));
            }}
          >
            <Line line={c} meaning={meaning} />
          </Key>
        ))}
      </div>
    </>
  );
}
const tale = {
  id: DOORS,
  nights: doors,
  artwork,
  Address,
  Ledger,
  Forecast,
  Receipt,
  Matching,
  MatchingLink,
  interval: 3,
  desk: (file) => {
    const next = entry(file);
    return next ? next.room * 3 : file.marks.length - 1;
  },
  intro:
    'Seven relatives, seven doors and no key for the orchard. Follow a lead on the second page of each night. Use the brass studs to tell the doors apart.',
  closing: 'An eighth place for Husna',
};
export default function Doors(props) {
  return <Serial {...props} tale={tale} />;
}
