import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { VOYAGES, voyagesLimit } from './serialLog.js';
import { voyages, nextContradiction, enterChange } from './tales/voyages/index.js';
import * as artwork from './art/voyages.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Zaki · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Zaki’s first and second accounts</small>
      <Line line={book.response} meaning={meaning} />
      <Line line={book.concern} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>What changed?</h3>
      <div className="ev-before">
        <small>Now Zaki says</small>
        <Line line={book.concern} meaning={meaning} />
      </div>
      <p>Compare that with what you read on the first page. Which detail has changed?</p>
      <DeskCards
        side={book.connect}
        send={(ar) => send('callBluff', ar)}
        meaning={meaning}
        label="Read with Zaki"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.crossings ?? 0,
    limit = voyagesLimit(file);
  if (!limit) return <small>Retell four nights to match the first four pairs.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the two accounts' : 'Match the details'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextContradiction(file),
    count = file.crossings ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Zaki
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The two accounts</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to match four more pairs.</p>}
        {Array.from({ length: count }, (_, crossings) => {
          const { book, answer, words } = nextContradiction({ ...file, crossings });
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
      <small>Pair {cursor + 1}/24</small>
      <h3>Which claim contradicts this first account?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <details className="ev-before">
        <summary>Look back at the story</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => enterChange(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Zaki"
      />
    </>
  );
}
const tale = {
  id: VOYAGES,
  nights: voyages,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextContradiction(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Zaki has eleven voyages to tell and a short memory. Read for clues. When he tells it again, catch the change in number, time, colour or place. Every four nights pair up the contradictions.',
  closing: 'A question from the back',
};
export default function Voyages(props) {
  return <Serial {...props} tale={tale} />;
}
