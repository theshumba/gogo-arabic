import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { ISLAND, islandLimit } from './serialLog.js';
import { island, nextTicket, pinTicket } from './tales/island/index.js';
import * as artwork from './art/island.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Mays · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>A claim from the island</small>
      <Line line={book.concern} meaning={meaning} />
      <Line line={book.response} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Which owner describes this find?</h3>
      <div className="ev-before">
        <small>First sight</small>
        <Line line={book.pages[0]} meaning={meaning} />
      </div>
      <p>
        Read the first page for a clue. Choose the matching claim. Look for another detail before
        you give anything back.
      </p>
      <DeskCards
        side={book.connect}
        send={(ar) => send('matchOwner', ar)}
        meaning={meaning}
        label="Read with Mays"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.claims ?? 0,
    limit = islandLimit(file);
  if (!limit) return <small>Retell four nights to match the first four finds.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the ticket book' : 'Hang the tickets'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextTicket(file),
    count = file.claims ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Mays
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The ticket book</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to match four more finds.</p>}
        {Array.from({ length: count }, (_, claims) => {
          const { book, answer, words } = nextTicket({ ...file, claims });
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
      <small>Claim {cursor + 1}/24</small>
      <h3>Which ticket confirms this claim?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <details className="ev-before">
        <summary>Look back at the discovery</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => pinTicket(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Mays"
      />
    </>
  );
}
const tale = {
  id: ISLAND,
  nights: island,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextTicket(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Mays has three things to find. Everyone on the island has lost something too. Read for a clue that connects a claim with a find. Every four nights hang the tickets with the details their owners recognised.',
  closing: 'A place on the list',
};
export default function Island(props) {
  return <Serial {...props} tale={tale} />;
}
