import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { WITNESS, witnessLimit } from './serialLog.js';
import { witness, nextDeposition, fileTestimony } from './tales/witness/index.js';
import * as artwork from './art/witness.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Luay · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Luay’s record</small>
      <Line line={book.concern} meaning={meaning} />
      <Line line={book.response} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>{book.number === 24 ? 'Give your verdict' : 'How does the witness know?'}</h3>
      <div className="ev-before">
        <small>
          {book.number === 24 ? 'The question before you' : 'One claim from the hearing'}
        </small>
        <Line line={book.concern} meaning={meaning} />
      </div>
      <p>
        {book.number === 24
          ? 'Name the person who actually moved the lamp.'
          : 'Classify this claim alone. Is it what the witness saw, heard or inferred, or a gap in their knowledge?'}
      </p>
      <DeskCards
        side={book.connect}
        send={(ar) => send('giveEvidence', ar)}
        meaning={meaning}
        label="Read with Luay"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.statements ?? 0,
    limit = witnessLimit(file);
  if (!limit) return <small>Retell four nights to match the first four statements.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the case file' : 'File the evidence'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextDeposition(file),
    count = file.statements ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Luay
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The case file</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to match four more statements.</p>}
        {Array.from({ length: count }, (_, statements) => {
          const { book, answer, words } = nextDeposition({ ...file, statements });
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
      <h3>Which claim or question belongs with this record?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <details className="ev-before">
        <summary>Look back at the hearing</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => fileTestimony(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Luay"
      />
    </>
  );
}
const tale = {
  id: WITNESS,
  nights: witness,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextDeposition(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'An amber lamp marked where the boat crews should bring their keys. Now it hangs above an empty window. Hear one witness each evening, distinguish observation from inference and give your verdict at the final hearing.',
  closing: 'A new harbour rule',
};
export default function Witness(props) {
  return <Serial {...props} tale={tale} />;
}
