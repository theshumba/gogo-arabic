import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { PROMISE, promiseLimit } from './serialLog.js';
import { promise, nextPledge, keepWord } from './tales/promise/index.js';
import * as artwork from './art/promise.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Imad · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Whose word was given?</small>
      <Line line={book.pledge} meaning={meaning} />
      <Line line={book.words} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Who made this promise?</h3>
      <div className="ev-before">
        <Line line={book.pages[1]} meaning={meaning} />
      </div>
      <p>Pick the person who gave their word.</p>
      <DeskCards
        side={book.connect}
        send={(ar) => send('findGiver', ar)}
        meaning={meaning}
        label="Read the names"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.bridges ?? 0,
    limit = promiseLimit(file);
  if (!limit) return <small>Retell four nights to match the first four promises.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the bridge book' : 'Match the promises'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextPledge(file),
    count = file.bridges ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Imad
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>Imad’s bridge book</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to match four more promises.</p>}
        {Array.from({ length: count }, (_, bridges) => {
          const { book, answer, words } = nextPledge({ ...file, bridges });
          return (
            <div key={book.id}>
              <small>
                Night {book.number} · {book.title}
              </small>
              <Line line={answer} meaning={meaning} />
              <Line line={words} meaning={meaning} />
            </div>
          );
        })}
      </>
    );
  const { book, cursor } = job;
  return (
    <>
      <small>Promise {cursor + 1}/24</small>
      <h3>Who promised whom?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <details className="ev-before">
        <summary>Read that night again</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => keepWord(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Imad"
      />
    </>
  );
}
const tale = {
  id: PROMISE,
  nights: promise,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextPledge(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Everyone in the village has been promised a bridge by somebody. Who promised first? Keep track of who gave their word and to whom. After four nights, match each promise to the two people it joins.',
  closing: 'The first line in the book',
};
export default function BridgeTale(props) {
  return <Serial {...props} tale={tale} />;
}
