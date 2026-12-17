import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { APPRENTICE, apprenticeLimit } from './serialLog.js';
import { apprentice, nextListener, helpVisitor } from './tales/apprentice/index.js';
import * as artwork from './art/apprentice.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Anwar · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>The whole request</small>
      <Line line={book.want} meaning={meaning} />
      <Line line={book.decline} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>{book.asks ? 'What do they want?' : 'What did they turn down?'}</h3>
      <div className="ev-before">
        <Line line={book.pages[1]} meaning={meaning} />
      </div>
      <p>Complete this part of the request.</p>
      <Line
        line={
          book.asks
            ? { ar: 'أُرِيدُ …', en: 'I want …' }
            : { ar: 'لَا أُرِيدُ …', en: 'I don’t want …' }
        }
        meaning={meaning}
      />
      <DeskCards
        side={book.connect}
        send={(ar) => send('hearVisitor', ar)}
        meaning={meaning}
        label="Read with Hisham"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.gestures ?? 0,
    limit = apprenticeLimit(file);
  if (!limit) return <small>Retell four nights to help the first four visitors.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the visitors’ book' : 'Help the visitors'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextListener(file),
    count = file.gestures ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Anwar
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The visitors’ book</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to help four more visitors.</p>}
        {Array.from({ length: count }, (_, gestures) => {
          const { book, answer, words } = nextListener({ ...file, gestures });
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
      <small>Visit {cursor + 1}/24</small>
      <h3>How can you help without speaking?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <Line line={book.decline} meaning={meaning} />
      <details className="ev-before">
        <summary>Read that night again</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => helpVisitor(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Anwar"
      />
    </>
  );
}
const tale = {
  id: APPRENTICE,
  nights: apprentice,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextListener(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'A young apprentice thinks he can supply both halves of every sentence. His teacher gives him a year to listen. Hear what each visitor wants and what they turn down. After four nights, help without speaking.',
  closing: 'The key changes hands',
};
export default function Apprentice(props) {
  return <Serial {...props} tale={tale} />;
}
