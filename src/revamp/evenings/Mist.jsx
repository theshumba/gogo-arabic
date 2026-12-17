import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { MIST, mistLimit } from './serialLog.js';
import { mist, nextMountainPost, deliverLetter } from './tales/mist/index.js';
import * as artwork from './art/mist.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Adila · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>One view, read both ways</small>
      <Line line={book.written.statement} meaning={meaning} />
      <Line line={book.reverse.statement} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Read it the other way round</h3>
      <div className="ev-before">
        <Line line={book.written.statement} meaning={meaning} />
      </div>
      <p>Keep both things where they are. Say where the second one is.</p>
      <Line line={book.reverse.blank} meaning={meaning} />
      <DeskCards
        side={book.connect}
        send={(ar) => send('swapView', ar)}
        meaning={meaning}
        label="Change places with Adila"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.mail ?? 0,
    limit = mistLimit(file);
  if (!limit) return <small>Retell four nights to sort the first bag of post.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the delivered letters' : 'Sort the post'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextMountainPost(file),
    count = file.mail ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Adila
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>Post for both villages</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to send four more letters.</p>}
        {Array.from({ length: count }, (_, mail) => {
          const { book, answer, words } = nextMountainPost({ ...file, mail });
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
      <small>
        Letter {cursor + 1}/24 · Night {book.number} · {book.title}
      </small>
      <h3>Who should get this letter?</h3>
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
          if (ar === job.answer.ar) commit((log) => deliverLetter(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Adila"
      />
    </>
  );
}
const tale = {
  id: MIST,
  nights: mist,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextMountainPost(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'To the people below, the upper village is a bedtime story. To the people above, so is the lower one. Follow a red basket through the cloud. Describe the same view from both sides, then return the letters to the right people.',
  closing: 'Two homes and one basket',
};
export default function Mist(props) {
  return <Serial {...props} tale={tale} />;
}
