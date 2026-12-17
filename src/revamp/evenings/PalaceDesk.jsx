import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';

// Create these parts once per book, outside the render loop. Each challenge
// gets a new key so a hint for the previous visitor can't reveal the next one.
export function palaceDesk({
  volume,
  artwork,
  challenge,
  recordName,
  action,
  desk,
  complete,
  ask,
  recall,
  subject,
  intro,
  closing,
}) {
  const { nights, next, record, id, teller, field, limit } = volume;
  function Address({ book }) {
    return (
      <small>
        {artwork.composition(book.number, false).landmarks[0].name} · {teller} · {book.number}/24
      </small>
    );
  }
  function Receipt({ book, meaning }) {
    return (
      <div className="ev-before">
        <small>{recordName}</small>
        <Line line={book.concern} meaning={meaning} />
        <Line line={book.response} meaning={meaning} />
      </div>
    );
  }
  function Forecast({ book, meaning, send }) {
    const [question, headline, advice] = challenge(book.number);
    return (
      <>
        <h3>{question}</h3>
        <div className="ev-before">
          <small>{headline}</small>
          <Line line={book.concern} meaning={meaning} />
        </div>
        <p>{advice}</p>
        <DeskCards
          key={book.id}
          side={book.connect}
          send={(ar) => send(action, ar)}
          meaning={meaning}
          label={'Read with ' + teller}
        />
      </>
    );
  }
  function MatchingLink({ file, open }) {
    const count = file[field] ?? 0,
      end = limit(file);
    if (!end) return <small>Retell four nights to match the first four {subject}.</small>;
    return (
      <Key onClick={() => open('matching')}>
        {count === end ? complete : desk} · {count}/{end}
      </Key>
    );
  }
  function Matching({ file, open, commit, label, meaning }) {
    const job = next(file),
      count = file[field] ?? 0;
    const nav = (
      <div className="ev-actions">
        <Key first={!job} onClick={() => open('overview')}>
          Back to {teller}
        </Key>
        {label}
      </div>
    );
    if (!job)
      return (
        <>
          <h3>{recordName}</h3>
          {nav}
          {count < 24 && (
            <p>
              Retell night {count + 4} to match four more {subject}.
            </p>
          )}
          {Array.from({ length: count }, (_, cursor) => {
            const { book, answer, words } = next({ ...file, [field]: cursor });
            return (
              <div key={book.id}>
                <small>
                  Night {book.number} · {book.title}
                </small>
                <Line line={words} meaning={meaning} />
                <Line line={answer} meaning={meaning} />
              </div>
            );
          })}
        </>
      );
    const { book, cursor } = job;
    return (
      <>
        <small>Record {cursor + 1}/24</small>
        <h3>{ask}</h3>
        {nav}
        <Line line={job.words} meaning={meaning} />
        <details key={book.id} className="ev-before">
          <summary>{recall}</summary>
          {book.pages.map((page, i) => (
            <Line key={i} line={page} meaning={meaning} />
          ))}
        </details>
        <DeskCards
          key={cursor}
          side={job}
          send={(ar) => {
            if (ar === job.answer.ar) commit((log) => record(log, cursor, ar));
          }}
          meaning={meaning}
          label={'Ask ' + teller}
        />
      </>
    );
  }
  const tale = {
    id,
    nights,
    artwork,
    Address,
    Receipt,
    Forecast,
    Matching,
    MatchingLink,
    interval: 4,
    desk: (file) => (next(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
    intro,
    closing,
  };
  return function PalaceSerial(props) {
    return <Serial {...props} tale={tale} />;
  };
}
