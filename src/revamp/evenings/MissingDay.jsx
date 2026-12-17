import { useState } from 'react';
import Serial from './Serial.jsx';
import { Arabic, Key } from './Leaf.jsx';
import { DAY, dayLimit } from './serialLog.js';
import { dates, relative, missingDay } from './tales/missingDay/index.js';
import { nextLine, addLine, excerpts } from './tales/missingDay/timeline.js';
import * as artwork from './art/missingDay.js';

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
      {artwork.composition(book.number, false).landmarks[0].name} · Farah reads from an old green
      book
    </small>
  );
}
function Example({ book, meaning }) {
  return (
    <>
      <small>
        {book.who} · Spoken on day {book.spoken}
      </small>
      <Line line={book.quote} meaning={meaning} />
    </>
  );
}
const when = (n) => relative[n + 2];
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <Example book={book} meaning={meaning} />
      <small>
        {book.word.en} · From day {book.spoken} to day {book.target}
      </small>
      <Line line={dates[book.target - 13]} meaning={meaning} />
    </div>
  );
}
function Glossary() {
  const [open, show] = useState(false);
  return (
    <>
      <Key aria-expanded={open} onClick={() => show(!open)}>
        Time words
      </Key>
      {open && (
        <div className="ev-before">
          {relative.map((w, i) => (
            <div key={i}>
              <small>{w.en}</small>
              <Arabic>{w.ar}</Arabic>
            </div>
          ))}
          <p>
            Yesterday moves back one day. Tomorrow moves forward one. Where you start depends on the
            speaker.
          </p>
        </div>
      )}
    </>
  );
}
function Forecast({ book, meaning, send }) {
  const [miss, warn] = useState(null);
  const [hint, reveal] = useState(false);
  return (
    <>
      <h3>Which day does the speaker mean?</h3>
      <p>
        Try an example from Farah. Start on the day they speak. Move back or ahead if their words
        tell you to.
      </p>
      <Example book={book} meaning={meaning} />
      <div className="ev-cards" role="group" aria-label="Date the example">
        {dates.map((d, i) => (
          <Key
            key={d.en}
            first={i === 0}
            className="ev-end"
            onClick={() => {
              warn(i + 13);
              send('date', i + 13);
            }}
          >
            <small>Day {i + 13}</small>
            <Line line={d} meaning={meaning} />
          </Key>
        ))}
      </div>
      {miss !== null && (
        <p role="status" className="ev-message">
          Day {miss} is too {miss > book.target ? 'late' : 'early'}. Start on day {book.spoken} and
          read the time phrase again.
        </p>
      )}
      <div className="ev-actions">
        <Key aria-expanded={hint} onClick={() => reveal(!hint)}>
          Show the time phrase
        </Key>
      </div>
      {hint && (
        <div className="ev-before">
          <Line line={book.word} meaning />
          <p>
            Start on day {book.spoken}. {when(book.target - book.spoken).en} means day {book.target}
            .
          </p>
        </div>
      )}
      <Glossary />
    </>
  );
}
function Ledger({ file, meaning, task }) {
  const through = file.marks.length + Number(file.step >= 2);
  const [n, select] = useState(null);
  if (!through) return <Glossary />;
  const example = task?.startsWith('Farah’s example') || task?.startsWith('Change the date');
  const book = missingDay[through - 1];
  return (
    <>
      {example && (
        <div className="ev-before">
          <Example book={book} meaning={meaning} />
          {task.startsWith('Change') && (
            <p>
              Keep the event on day {book.target}. Imagine today has changed to day {book.from}.
            </p>
          )}
        </div>
      )}
      <div className="ev-actions">
        <Key aria-expanded={n !== null} onClick={() => select(n === null ? through - 1 : null)}>
          Farah’s dates · {through}
        </Key>
      </div>
      {n !== null && (
        <>
          <small>
            Night {n + 1} · {missingDay[n].title}
          </small>
          <Receipt book={missingDay[n]} meaning={meaning} />
          <div className="ev-actions">
            {n > 0 && <Key onClick={() => select(n - 1)}>Previous example</Key>}
            {n + 1 < through && <Key onClick={() => select(n + 1)}>Next example</Key>}
          </div>
          <Glossary />
        </>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const n = file.lined ?? 0,
    limit = dayLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {n === limit ? 'Read Huda’s record' : 'Order Huda’s record'} · {n}/{limit}
    </Key>
  ) : (
    <small>After four nights, help Huda put her account in order.</small>
  );
}
function Kept({ file, meaning }) {
  const through = Math.floor((file.lined ?? 0) / 4);
  const [n, set] = useState(null);
  if (!through) return null;
  return (
    <>
      <Key aria-expanded={n !== null} onClick={() => set(n === null ? through - 1 : null)}>
        Huda’s pages · {through} of 6
      </Key>
      {n !== null && (
        <>
          <h3>{excerpts[n].title}</h3>
          {excerpts[n].events.slice(0, 4).map((e) => (
            <div className="ev-before" key={e.id}>
              <Line line={e} meaning={meaning} />
            </div>
          ))}
          <small>Huda’s note in the margin</small>
          <Line line={excerpts[n].answer} meaning={meaning} />
          <div className="ev-actions">
            {n > 0 && <Key onClick={() => set(n - 1)}>Previous note</Key>}
            {n + 1 < through && <Key onClick={() => set(n + 1)}>Next note</Key>}
          </div>
        </>
      )}
    </>
  );
}
function Matching({ file, meaning, label, commit, open }) {
  const work = nextLine(file);
  const [miss, warn] = useState(null),
    [show, reveal] = useState(false),
    [hint, help] = useState(false);
  const n = file.lined ?? 0;
  if (!work)
    return (
      <>
        <h3>
          {n === 24 ? 'The first entry at the Library door' : 'Huda has added a note in the margin'}
        </h3>
        <small>Huda · Page {n / 4} of 6</small>
        <Line line={excerpts[n / 4 - 1].answer} meaning={meaning} />
        <div className="ev-actions">
          <Key first className="ev-primary" onClick={() => open('overview')}>
            Back to Farah
          </Key>
          {label}
        </div>
        <Kept file={file} meaning={meaning} />
      </>
    );
  const { next, choices, position, events, cursor } = work;
  const before = events[position - 1],
    passage = miss ?? next;
  return (
    <>
      <small>
        {work.title} · Line {position + 1} of 4
      </small>
      <h3>{position ? 'What comes next?' : 'Which happened first?'}</h3>
      <p>Choose four true lines in order. One extra line changes a detail. Leave it out.</p>
      {before && (
        <div className="ev-before">
          <small>Last line</small>
          <Line line={before} meaning={meaning} />
        </div>
      )}
      {miss && (
        <p className="ev-message" role="status">
          {miss.id % 5 === 4
            ? 'A detail in that line changed. Leave it out.'
            : 'That comes later. Find the event before it.'}{' '}
          Check night {miss.night}, page {miss.page}.
        </p>
      )}
      <div className="ev-actions">
        {label}
        <Key aria-expanded={show} onClick={() => reveal(!show)}>
          {miss ? 'Check that line' : 'Read a clue'}
        </Key>
        <Key aria-expanded={hint} onClick={() => help(!hint)}>
          Show next line
        </Key>
      </div>
      {show && (
        <div className="ev-before">
          <small>
            Night {passage.night} · Page {passage.page}
          </small>
          <Line line={passage.source} meaning={meaning} />
        </div>
      )}
      {hint && (
        <div className="ev-before">
          <small>Put this line next</small>
          <Line line={next} meaning={meaning} />
        </div>
      )}
      <div className="ev-cards">
        {choices.map((event, j) => (
          <Key
            key={event.id}
            first={j === 0}
            className="ev-end"
            onClick={() => {
              if (event.id !== next.id) {
                warn(event);
                reveal(false);
                return;
              }
              commit((old) => addLine(old, cursor, event.id));
            }}
          >
            <Line line={event} meaning={meaning} />
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        <Key onClick={() => open('overview')}>Back to Farah</Key>
      </div>
      <Kept file={file} meaning={meaning} />
    </>
  );
}
const tale = {
  id: DAY,
  nights: missingDay,
  artwork,
  Address,
  Forecast,
  Ledger,
  Receipt,
  MatchingLink,
  Matching,
  interval: 4,
  desk: (file) => (nextLine(file)?.next.night ?? file.lined ?? 1) - 1,
  intro:
    'Before Huda kept the Library register, she missed a lesson in the rain. Farah reads the first account of that day. On the second page of each night, try one of her examples about time. You can look up the words as you go.',
  closing: 'The reader who came early',
};
export default function MissingDay(props) {
  return <Serial {...props} tale={tale} />;
}
