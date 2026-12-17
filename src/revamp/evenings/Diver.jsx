import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { DIVER, diverLimit } from './serialLog.js';
import { diver, nextTide, markTide } from './tales/diver/index.js';
import * as artwork from './art/diver.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Salwa · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Salwa’s field note</small>
      <Line line={book.concern} meaning={meaning} />
      <Line line={book.response} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Which heading fits?</h3>
      <div className="ev-before">
        <small>One entry in the notebook</small>
        <Line line={book.concern} meaning={meaning} />
      </div>
      <p>
        Sort the entry by its outcome. If the object went back to its owner, that is the outcome to
        use.
      </p>
      <DeskCards
        side={book.connect}
        send={(ar) => send('noteDive', ar)}
        meaning={meaning}
        label="Read with Salwa"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.soundings ?? 0,
    limit = diverLimit(file);
  if (!limit) return <small>Retell four nights to match the first four finds.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the shore register' : 'Match the finds'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextTide(file),
    count = file.soundings ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Salwa
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The shore register</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to match four more finds.</p>}
        {Array.from({ length: count }, (_, soundings) => {
          const { book, answer, words } = nextTide({ ...file, soundings });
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
      <small>Find {cursor + 1}/24</small>
      <h3>Which entry gave rise to this field note?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <details className="ev-before">
        <summary>Look back at the dive</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => markTide(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Salwa"
      />
    </>
  );
}
const tale = {
  id: DIVER,
  nights: diver,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextTide(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Salwa has four headings for her notes and three empty baskets. Read what she brought up, what she left and what she did with each discovery. Every four nights restore a page of the shore register.',
  closing: 'A dry notebook',
};
export default function Diver(props) {
  return <Serial {...props} tale={tale} />;
}
