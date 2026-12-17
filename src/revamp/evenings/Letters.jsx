import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { LETTERS, letterLimit } from './serialLog.js';
import { letters } from './tales/letters/index.js';
import { hours, days, nextJob, schedule } from './tales/letters/days.js';
import * as artwork from './art/letters.js';

function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
    </>
  );
}
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} ·{' '}
      {book.number === 24 ? 'You read to Hani' : 'Hani reads a letter from Lamis'}
    </small>
  );
}
function Forecast({ file, book, send, meaning }) {
  const [model, show] = useState(false),
    [wrong, warn] = useState(null);
  const step = Number(Boolean(file.joined));
  const pieces = book.offer.filter((s) => !step || s !== book.strips[0]);
  return (
    <>
      <h3>A practice note in three pieces</h3>
      <p>
        Pick the beginning, then the middle. Hani will add the last piece. Open the whole note to
        copy it if you like.
      </p>
      <Key aria-expanded={model} onClick={() => show(!model)}>
        Whole note
      </Key>
      {model && <Arabic>{book.note.ar}</Arabic>}
      {meaning && <p className="ev-gloss">{book.note.en}</p>}
      {step === 1 && (
        <div className="ev-before">
          <small>Beginning</small>
          <Arabic>{book.strips[0]}</Arabic>
        </div>
      )}
      {wrong === step && (
        <p className="ev-message" role="status">
          That piece comes later. Look at the whole note and start on the right.
        </p>
      )}
      <div
        className="ev-cards"
        role="group"
        aria-label={step ? 'Choose the middle' : 'Choose the beginning'}
      >
        {pieces.map((s, i) => (
          <Key
            key={i}
            first={!i}
            className="ev-end"
            onClick={() => {
              warn(s === book.strips[step] ? null : step);
              send('piece', s);
            }}
          >
            <Arabic>{s}</Arabic>
          </Key>
        ))}
      </div>
    </>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Your note</small>
      <Line line={book.note} meaning={meaning} />
      <small>Find this expression in your note</small>
      <Line line={book.phrase} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, meaning, task, label }) {
  const n = file.marks.length;
  const [choice, pick] = useState(null);
  const b = choice !== null ? letters[choice] : null;
  return (
    <>
      {task?.startsWith('In this note') && (
        <div className="ev-before">
          <small>The whole note</small>
          <Line line={letters[n].note} meaning={meaning} />
        </div>
      )}
      {n > 0 && (
        <div className="ev-actions">
          <Key aria-expanded={!!b} onClick={() => pick(b ? null : n - 1)}>
            Correspondence · {n}
          </Key>
          {b && label}
        </div>
      )}
      {b && (
        <>
          <small>
            Letter {b.number} · {b.title}
          </small>
          <div className="ev-before">
            <Line line={b.heading} meaning={meaning} />
            <Line line={b.note} meaning={meaning} />
          </div>
          <small>One possible reply</small>
          <Line
            line={b.questions[8].choices.find((c) => c.ar === b.questions[8].answer)}
            meaning={meaning}
          />
          <div className="ev-actions">
            {choice > 0 && <Key onClick={() => pick(choice - 1)}>Previous note</Key>}
            {choice + 1 < n && <Key onClick={() => pick(choice + 1)}>Next note</Key>}
          </div>
        </>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const n = file.scheduled ?? 0,
    limit = letterLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {n === limit ? 'View the timetable' : 'Plan a day on the roof'} · {n}/{limit}
    </Key>
  ) : (
    <small>After four letters, find a quiet hour for every job on the roof.</small>
  );
}
function Timetable({ file, meaning }) {
  const n = Math.floor((file.scheduled ?? 0) / 4);
  const [i, set] = useState(null);
  if (!n) return null;
  return (
    <>
      <Key aria-expanded={i !== null} onClick={() => set(i === null ? n - 1 : null)}>
        Finished days · {n}
      </Key>
      {i !== null && (
        <>
          <h3>{days[i].title}</h3>
          {days[i].order.map((job, j) => (
            <div className="ev-before" key={job.id}>
              <Line line={hours[j]} meaning={meaning} />
              <Line line={job} meaning={meaning} />
            </div>
          ))}
          <div className="ev-actions">
            {i > 0 && <Key onClick={() => set(i - 1)}>Earlier day</Key>}
            {i + 1 < n && <Key onClick={() => set(i + 1)}>Later day</Key>}
          </div>
        </>
      )}
    </>
  );
}
function Matching({ file, open, meaning, label, commit }) {
  const work = nextJob(file);
  const [miss, warn] = useState(null),
    [model, show] = useState(false);
  if (!work)
    return (
      <>
        <h3>{file.scheduled === 24 ? 'A quiet afternoon on the roof' : 'A time for every job'}</h3>
        <p>All four jobs have a place. You can check your timetable any time.</p>
        <div className="ev-actions">
          <Key first className="ev-primary" onClick={() => open('overview')}>
            Back to Hani
          </Key>
          {label}
        </div>
        <Timetable file={file} meaning={meaning} />
      </>
    );
  const { i, order, cursor, next, choices, title } = work;
  return (
    <>
      <small>
        {title} · Job {i + 1} of 4
      </small>
      <h3>Which job fits this hour?</h3>
      <p>
        One job per hour, from dawn to late afternoon. Leave room for the other jobs. Check the
        times under each one.
      </p>
      <div className="ev-actions">
        {hours.map((h, j) => (
          <div key={j} aria-current={i === j ? 'step' : undefined}>
            <small>
              {j + 1} · {i === j ? 'Now' : i > j ? 'Done' : 'Later'}
            </small>
            <Line line={h} meaning={meaning} />
          </div>
        ))}
      </div>
      {miss !== null && (
        <p className="ev-message" role="status">
          {miss.when.includes(String(i))
            ? 'That job could go here, but there would be no way to fit every remaining job.'
            : 'That job has to wait. Check when it can start.'}
        </p>
      )}
      <div className="ev-actions">
        {label}
        <Key aria-expanded={model} onClick={() => show(!model)}>
          Show one day
        </Key>
      </div>
      {model &&
        order.map((job, j) => (
          <div className="ev-before" key={job.id}>
            <Line line={hours[j]} meaning={meaning} />
            <Line line={job} meaning={meaning} />
          </div>
        ))}
      <div className="ev-cards">
        {choices.map((job, j) => (
          <Key
            className="ev-end"
            key={job.id}
            first={!j}
            onClick={() => {
              if (job !== next) {
                warn(job);
                return;
              }
              commit((old) => schedule(old, cursor, job.id));
            }}
          >
            <Line line={job} meaning={meaning} />
            <small>Available</small>
            <Line line={job.clue} meaning={meaning} />
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        <Key onClick={() => open('overview')}>Back to Hani</Key>
      </div>
      <Timetable file={file} meaning={meaning} />
    </>
  );
}
const tale = {
  id: LETTERS,
  nights: letters,
  artwork,
  Address,
  Forecast,
  Receipt,
  Ledger,
  MatchingLink,
  Matching,
  interval: 4,
  desk: (file) => Math.min(file.scheduled ?? 0, letterLimit(file) - 1),
  intro:
    'Every time Hani looks at the stars his downstairs neighbour loses sleep. Read Lamis’s letters with him. Practise writing a short note in three pieces, spot what its writer wants and find a fitting reply. The last letter is still sealed.',
  closing: 'Two chairs go upstairs',
};
export default function Letters(props) {
  return <Serial {...props} tale={tale} />;
}
