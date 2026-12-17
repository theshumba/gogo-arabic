import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { DRIFTS, driftsLimit } from './serialLog.js';
import { drifts, nextTrail, traceTrail } from './tales/drifts/index.js';
import * as artwork from './art/drifts.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Mahdi · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>The map restored</small>
      <Line line={book.original} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>What did the wind take?</h3>
      <div className="ev-before">
        <Line line={book.blown} meaning={meaning} />
      </div>
      <small>Put one mark back. Previous takes you back to the full list on page one.</small>
      <DeskCards
        side={book.connect}
        send={(ar) => send('restoreMark', ar)}
        meaning={meaning}
        label="Ask about the wind"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.routes ?? 0,
    limit = driftsLimit(file);
  if (!limit) return <small>Retell four nights to follow the drawings both ways.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read your maps' : 'Walk the rim'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextTrail(file),
    count = file.routes ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Mahdi
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The way out and the way back</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to open four more routes.</p>}
        {Array.from({ length: count }, (_, routes) => {
          const { book, answer, prompt } = nextTrail({ ...file, routes });
          return (
            <div key={book.id}>
              <small>
                Night {book.number} · {book.title}
              </small>
              <Receipt book={book} meaning={meaning} />
              <Line line={prompt} meaning={meaning} />
              <Line line={answer} meaning={meaning} />
            </div>
          );
        })}
      </>
    );
  const { book, cursor } = job;
  return (
    <>
      <small>
        Route {cursor + 1}/24 · Night {book.number} · {book.title}
      </small>
      <h3>Which way round?</h3>
      {nav}
      <Line line={job.prompt} meaning={meaning} />
      <details className="ev-before">
        <summary>Look at the original</summary>
        <Line line={book.pages[0]} meaning={meaning} />
      </details>
      <p>Follow Mahdi’s instruction. Choose a path through the three marks.</p>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => traceTrail(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Mahdi"
      >
        <Receipt book={book} meaning={meaning} />
      </DeskCards>
    </>
  );
}
const tale = {
  id: DRIFTS,
  nights: drifts,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextTrail(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Somebody at the old market owes Mahdi’s grandmother half a loaf. Draw a way there in the sand, three marks each night. Watch for the word that means “then”. When the wind takes one mark, put it back. After four nights practise going both ways.',
  closing: 'A way home by starlight',
};
export default function Drifts(props) {
  return <Serial {...props} tale={tale} />;
}
